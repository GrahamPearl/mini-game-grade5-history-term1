/**
 * Hex map renderer — classic script (works when index.html is opened straight
 * from disk; ES modules are blocked on file:// in Chrome/Edge).
 * Draws only the hexes near the viewport, so panning stays fast on school PCs.
 */
const HexMapRenderer = (() => {
  "use strict";
  const SVG_NS = "http://www.w3.org/2000/svg";

  const ELEV_META = {
    0: { topColor: "#3b73a8", sideColor: "#264e75", height: 2 },
    1: { topColor: "#5b9bd5", sideColor: "#3b73a8", height: 3 },
    2: { topColor: "#7db863", sideColor: "#568a40", height: 6 },
    3: { topColor: "#9cc267", sideColor: "#709443", height: 10 },
    4: { topColor: "#c4ab68", sideColor: "#917c44", height: 15 },
    5: { topColor: "#b69462", sideColor: "#876a40", height: 20 },
    6: { topColor: "#9c886b", sideColor: "#6e5f49", height: 25 },
    7: { topColor: "#85745c", sideColor: "#594c3b", height: 31 }
  };
  const FOG_TOP = "#cbbda6", FOG_SIDE = "#9c8d77", FOG_HEIGHT = 8;

  const HEX_R = 16, ORIGIN_X = 50, ORIGIN_Y = 45;
  const COL_W = HEX_R * 1.72, ROW_H = HEX_R * 1.38, ODD_SHIFT = HEX_R * 0.86;
  const DEFAULT_ASPECT = 0.68;
  const VX = [], VY = [];
  for (let i = 0; i < 6; i++) {
    const a = (Math.PI / 180) * (60 * i - 30);
    VX.push(HEX_R * Math.cos(a)); VY.push(HEX_R * Math.sin(a));
  }

  let cols = 84, rows = 120;
  let svg = null;
  const layers = {};
  let view = { cx: 1750, cy: 1460, w: 900 };
  let last = null;
  let drawnBox = null, drawnLite = null;
  let labelHexes = [];
  let isPanning = false, dragMoved = false, downPos = { x: 0, y: 0 }, panStart = { x: 0, y: 0 };

  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

  function hexCenter(q, r) {
    return { x: ORIGIN_X + q * COL_W + (r % 2) * ODD_SHIFT, y: ORIGIN_Y + r * ROW_H };
  }
  function bounds() {
    return {
      minX: ORIGIN_X - HEX_R - 30, maxX: ORIGIN_X + (cols - 1) * COL_W + ODD_SHIFT + HEX_R + 30,
      minY: ORIGIN_Y - HEX_R - 50, maxY: ORIGIN_Y + (rows - 1) * ROW_H + HEX_R + 30
    };
  }
  function poly(cx, cy) {
    let s = "";
    for (let i = 0; i < 6; i++) s += (i ? " " : "") + (cx + VX[i]).toFixed(1) + "," + (cy + VY[i]).toFixed(1);
    return s;
  }
  // 10-point wall so each hex looks like a raised block
  function wall(cx, cy, h) {
    const idx = [4, 3, 2, 1, 0];
    let top = "", bot = "";
    idx.forEach((i) => { top += (cx + VX[i]).toFixed(1) + "," + (cy + VY[i]).toFixed(1) + " "; });
    idx.slice().reverse().forEach((i) => { bot += (cx + VX[i]).toFixed(1) + "," + (cy + h + VY[i]).toFixed(1) + " "; });
    return top + bot.trim();
  }
  function elevHeight(hex) {
    return hex.explored ? (ELEV_META[hex.elev] || ELEV_META[2]).height : FOG_HEIGHT;
  }

  function aspect() {
    if (!svg) return DEFAULT_ASPECT;
    const w = svg.clientWidth, h = svg.clientHeight;
    return (w > 20 && h > 20) ? h / w : DEFAULT_ASPECT;
  }
  function maxWidth() {
    const b = bounds();
    return Math.max(b.maxX - b.minX, (b.maxY - b.minY) / aspect()) * 1.04;
  }
  function currentBox() {
    const h = view.w * aspect();
    return { x: view.cx - view.w / 2, y: view.cy - h / 2, w: view.w, h };
  }
  function contains(outer, inner) {
    return inner.x >= outer.x && inner.y >= outer.y &&
      inner.x + inner.w <= outer.x + outer.w && inner.y + inner.h <= outer.y + outer.h;
  }

  function ensureLayers() {
    if (!svg || layers.tiles) return;
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    ["tiles", "routes", "selection", "sprites", "labels"].forEach((name) => {
      const g = document.createElementNS(SVG_NS, "g");
      g.setAttribute("id", "layer-" + name);
      if (name === "labels" || name === "selection" || name === "routes") g.setAttribute("pointer-events", "none");
      svg.appendChild(g);
      layers[name] = g;
    });
  }

  function applyView() {
    if (!svg) return;
    const b = bounds();
    view.w = clamp(view.w, 240, maxWidth());
    view.cx = clamp(view.cx, b.minX, b.maxX);
    view.cy = clamp(view.cy, b.minY, b.maxY);
    const box = currentBox();
    svg.setAttribute("viewBox", `${box.x.toFixed(1)} ${box.y.toFixed(1)} ${box.w.toFixed(1)} ${box.h.toFixed(1)}`);
    const lite = box.w > 1500;
    if (!drawnBox || lite !== drawnLite || !contains(drawnBox, box)) drawTiles();
    drawLabels();
  }

  /* ---------- tiles (only those near the viewport) ---------- */
  function drawTiles() {
    if (!last || !layers.tiles) return;
    const hexes = last.hexes, year = last.year;
    const box = currentBox();
    const m = 0.35 * Math.max(box.w, box.h);
    const x0 = box.x - m, y0 = box.y - m, x1 = box.x + box.w + m, y1 = box.y + box.h + m;
    drawnBox = { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
    const lite = box.w > 1500;
    drawnLite = lite;

    const rMin = clamp(Math.floor((y0 - ORIGIN_Y) / ROW_H) - 1, 0, rows - 1);
    const rMax = clamp(Math.ceil((y1 - ORIGIN_Y) / ROW_H) + 1, 0, rows - 1);
    const qMin = clamp(Math.floor((x0 - ORIGIN_X - ODD_SHIFT) / COL_W) - 1, 0, cols - 1);
    const qMax = clamp(Math.ceil((x1 - ORIGIN_X) / COL_W) + 1, 0, cols - 1);
    const plantByHex = new Map((last.plantings || []).map((p) => [p.hexId, p]));
    const spriteHexes = new Set((last.sprites || []).map((s) => s.q + "_" + s.r));

    const out = [];
    for (let r = rMin; r <= rMax; r++) {
      for (let q = qMin; q <= qMax; q++) {
        const hex = hexes[r * cols + q];
        if (!hex || hex.q !== q || hex.r !== r) continue;
        const meta = ELEV_META[hex.elev] || ELEV_META[2];
        const { x, y } = hexCenter(q, r);
        const h = elevHeight(hex);
        const topY = y - h;
        const top = hex.explored ? meta.topColor : FOG_TOP;
        const side = hex.explored ? meta.sideColor : FOG_SIDE;
        out.push(`<g class="hex-tile" data-hex="${hex.id}">`);
        if (!lite) out.push(`<polygon points="${wall(x, topY, h)}" fill="${side}" stroke="#5a4632" stroke-width="0.5"/>`);
        out.push(`<polygon points="${poly(x, topY)}" fill="${top}" stroke="#6e553a" stroke-width="${lite ? 0.35 : 0.65}"/>`);

        if (hex.river && hex.explored) {
          out.push(`<path d="M ${(x - 10).toFixed(1)},${(topY - 1).toFixed(1)} Q ${x.toFixed(1)},${(topY + 4).toFixed(1)} ${(x + 10).toFixed(1)},${(topY + 1).toFixed(1)}" fill="none" stroke="#2b8cbe" stroke-width="${lite ? 2.8 : 2.4}" stroke-linecap="round"/>`);
        }
        const icons = [];
        if (hex.town) icons.push("🏛️");
        if (hex.dam) icons.push("💧");
        const pl = plantByHex.get(hex.id);
        if (pl) icons.push(pl.icon || "🌾");
        if (icons.length && (!lite || hex.town)) {
          const shift = spriteHexes.has(q + "_" + r) ? -5 : 0;
          out.push(`<text x="${(x + shift).toFixed(1)}" y="${(topY + 3).toFixed(1)}" text-anchor="middle" font-size="10">${icons.join("")}</text>`);
        }
        out.push("</g>");
      }
    }
    layers.tiles.innerHTML = out.join("");
  }

  /* ---------- labels: constant on-screen size, drawn on top ---------- */
  function drawLabels() {
    if (!layers.labels) return;
    if (!last) { layers.labels.innerHTML = ""; return; }
    const box = currentBox();
    const px = (svg && svg.clientWidth) || 900;
    const fs = clamp(11.5 * box.w / px, 6, 46);
    const mg = 40;
    const out = [];
    labelHexes.forEach((hex) => {
      const { x, y } = hexCenter(hex.q, hex.r);
      if (x < box.x - mg || x > box.x + box.w + mg || y < box.y - mg || y > box.y + box.h + mg) return;
      const major = Boolean(hex.town || hex.targetTown);
      if (box.w > 1300 && !major) return;
      const text = hex.town || getHexDisplayName(hex, last.year);
      const ly = y - elevHeight(hex) + HEX_R + fs * 0.75;
      out.push(`<text class="hex-label" x="${x.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle" font-size="${fs.toFixed(1)}" font-weight="700" fill="#1f160e" stroke="rgba(255,250,236,0.93)" stroke-width="${(fs * 0.3).toFixed(1)}" paint-order="stroke" stroke-linejoin="round">${esc(String(text).slice(0, 24))}</text>`);
    });
    layers.labels.innerHTML = out.join("");
  }

  function getHexDisplayName(hex, year) {
    if (!hex.dynamicPort) return hex.name;
    if (year < 1898) return "Delagoa Bay (Portuguese port)";
    if (year < 1975) return "Lourenço Marques";
    return "Maputo";
  }

  /* ---------- corridors, selection, sprites ---------- */
  function drawRoutes() {
    const out = [];
    (last.corridors || []).forEach((c) => {
      if (!c.built || !c.route) return;
      const pts = c.route.map(([q, r]) => {
        const p = hexCenter(q, r);
        return `${p.x.toFixed(1)},${(p.y - 8).toFixed(1)}`;
      }).join(" ");
      out.push(`<polyline points="${pts}" fill="none" stroke="#fff7e0" stroke-opacity="0.8" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`);
      out.push(`<polyline points="${pts}" fill="none" stroke="#8b3a1e" stroke-width="3.4" stroke-dasharray="7 4" stroke-linecap="round" stroke-linejoin="round"/>`);
    });
    layers.routes.innerHTML = out.join("");
  }

  function drawSelection() {
    const hex = last.hexes.find((h) => h.id === last.selectedHexId);
    if (!hex) { layers.selection.innerHTML = ""; return; }
    const { x, y } = hexCenter(hex.q, hex.r);
    layers.selection.innerHTML =
      `<polygon points="${poly(x, y - elevHeight(hex))}" fill="rgba(255,230,120,0.25)" stroke="#c8961e" stroke-width="3.2"/>`;
  }

  function drawSprites() {
    const out = [];
    (last.sprites || []).forEach((s) => {
      const hex = last.hexes[s.r * cols + s.q];
      if (!hex) return;
      const { x, y } = hexCenter(s.q, s.r);
      const sx = x + 6, sy = y - elevHeight(hex) - 4;
      out.push(`<g class="zulu-sprite-node" data-sprite="${esc(s.id)}" role="button" tabindex="0">` +
        `<circle cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" r="9.5" fill="${esc(s.accentColor || "#7c2d12")}" stroke="#fde68a" stroke-width="1.8"/>` +
        `<text x="${sx.toFixed(1)}" y="${(sy + 3.6).toFixed(1)}" text-anchor="middle" font-size="10">${s.badge || "🛡️"}</text>` +
        `<title>${esc(s.name)} — ${esc(s.eraLabel)} (click to meet this group)</title></g>`);
    });
    layers.sprites.innerHTML = out.join("");
  }

  /* ---------- public: render ---------- */
  function render(hexes, selectedHexId, corridors, plantings, sprites, year, onSelectHex, onClickSprite) {
    if (!svg) { svg = document.getElementById("hexMapSvg"); if (!svg) return; }
    ensureLayers();
    if (typeof KZN_GAME_DATA !== "undefined") { cols = KZN_GAME_DATA.COLS; rows = KZN_GAME_DATA.ROWS; }
    last = { hexes, selectedHexId, corridors, plantings, sprites, year, onSelectHex, onClickSprite };
    labelHexes = hexes.filter((h) => (h.isNamedLandmark && h.explored) || h.town);
    drawnBox = null;
    drawRoutes();
    drawSelection();
    drawSprites();
    applyView();
  }

  /* ---------- public: camera ---------- */
  function zoomBy(factor, fx = 0.5, fy = 0.5) {
    const b = currentBox();
    const px = b.x + fx * b.w, py = b.y + fy * b.h;
    view.w = clamp(view.w * factor, 240, maxWidth());
    const nh = view.w * aspect();
    view.cx = px - fx * view.w + view.w / 2;
    view.cy = py - fy * nh + nh / 2;
    applyView();
  }
  function panByFraction(fx, fy) {
    view.cx += fx * view.w;
    view.cy += fy * view.w * aspect();
    applyView();
  }
  function centerOnHex(hex, width) {
    if (!hex) return;
    const { x, y } = hexCenter(hex.q, hex.r);
    view.cx = x; view.cy = y;
    if (width) view.w = width;
    applyView();
  }
  function focusOnHex(hex) { centerOnHex(hex, 520); }
  function resetView() {
    const b = bounds();
    view.cx = (b.minX + b.maxX) / 2; view.cy = (b.minY + b.maxY) / 2; view.w = maxWidth();
    applyView();
  }
  function setStartView(hex) {
    if (!hex) return;
    const { x, y } = hexCenter(hex.q, hex.r);
    view.cx = x - 100; view.cy = y - 60; view.w = 900;
  }

  /* ---------- public: input (pan / wheel / click) ---------- */
  function initPanAndWheel() {
    svg = document.getElementById("hexMapSvg");
    if (!svg) return;
    ensureLayers();

    svg.addEventListener("wheel", (e) => {
      e.preventDefault();
      const rect = svg.getBoundingClientRect();
      zoomBy(e.deltaY > 0 ? 1.12 : 0.88,
        rect.width ? (e.clientX - rect.left) / rect.width : 0.5,
        rect.height ? (e.clientY - rect.top) / rect.height : 0.5);
    }, { passive: false });

    svg.addEventListener("pointerdown", (e) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      isPanning = true; dragMoved = false;
      downPos = { x: e.clientX, y: e.clientY };
      panStart = { x: e.clientX, y: e.clientY };
    });
    window.addEventListener("pointermove", (e) => {
      if (!isPanning) return;
      if (!dragMoved && Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y) < 6) return;
      dragMoved = true;
      const rect = svg.getBoundingClientRect();
      const scale = view.w / Math.max(1, rect.width);
      view.cx -= (e.clientX - panStart.x) * scale;
      view.cy -= (e.clientY - panStart.y) * scale;
      panStart = { x: e.clientX, y: e.clientY };
      applyView();
    });
    const stop = () => { isPanning = false; };
    window.addEventListener("pointerup", stop);
    window.addEventListener("pointercancel", stop);
    window.addEventListener("resize", () => applyView());

    svg.addEventListener("click", (e) => {
      if (dragMoved) { dragMoved = false; return; }
      if (!last) return;
      const spriteEl = e.target.closest && e.target.closest("[data-sprite]");
      if (spriteEl) {
        const s = (last.sprites || []).find((sp) => sp.id === spriteEl.getAttribute("data-sprite"));
        if (s && typeof last.onClickSprite === "function") last.onClickSprite(s);
        return;
      }
      const tile = e.target.closest && e.target.closest("[data-hex]");
      if (tile && typeof last.onSelectHex === "function") last.onSelectHex(tile.getAttribute("data-hex"));
    });
    svg.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      const spriteEl = e.target.closest && e.target.closest("[data-sprite]");
      if (!spriteEl || !last) return;
      const s = (last.sprites || []).find((sp) => sp.id === spriteEl.getAttribute("data-sprite"));
      if (s && typeof last.onClickSprite === "function") { e.preventDefault(); last.onClickSprite(s); }
    });
  }

  return { render, zoomBy, panByFraction, centerOnHex, focusOnHex, resetView, setStartView,
           initPanAndWheel, getHexDisplayName, hexCenter, ELEV_META };
})();
