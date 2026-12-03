const HexMapRenderer = (() => {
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

  const HEX_R = 16;
  const ORIGIN_X = 50;
  const ORIGIN_Y = 45;

  const FULL_W = 2420;
  const FULL_H = 2940;

  let viewBox = { x: 1180, y: 1220, w: 920, h: 980 };
  let isPanning = false;
  let panStart = { x: 0, y: 0 };

  function hexCenter(q, r) {
    const x = ORIGIN_X + q * (HEX_R * 1.72) + (r % 2) * (HEX_R * 0.86);
    const y = ORIGIN_Y + r * (HEX_R * 1.38);
    return { x, y };
  }

  function polyPoints(cx, cy, radius) {
    const pts = [];
    for (let i = 0; i < 6; i++) {
      const angle = (Math.PI / 180) * (60 * i - 30);
      pts.push(`${(cx + radius * Math.cos(angle)).toFixed(1)},${(cy + radius * Math.sin(angle)).toFixed(1)}`);
    }
    return pts.join(" ");
  }

  function applyViewBox(svg) {
    if (!svg) return;
    svg.setAttribute("viewBox", `${viewBox.x.toFixed(1)} ${viewBox.y.toFixed(1)} ${viewBox.w.toFixed(1)} ${viewBox.h.toFixed(1)}`);
  }

  function zoomBy(factor) {
    const svg = document.getElementById("hexMapSvg");
    const cx = viewBox.x + viewBox.w / 2;
    const cy = viewBox.y + viewBox.h / 2;
    const nw = Math.max(220, Math.min(2800, viewBox.w * factor));
    const nh = Math.max(240, Math.min(3200, viewBox.h * factor));
    viewBox = { x: cx - nw / 2, y: cy - nh / 2, w: nw, h: nh };
    applyViewBox(svg);
  }

  function focusOnHex(hex) {
    const svg = document.getElementById("hexMapSvg");
    if (!hex) return;
    const { x, y } = hexCenter(hex.q, hex.r);
    const nw = 560;
    const nh = 600;
    viewBox = { x: x - nw / 2, y: y - nh / 2, w: nw, h: nh };
    applyViewBox(svg);
  }

  function resetView() {
    const svg = document.getElementById("hexMapSvg");
    viewBox = { x: 0, y: 0, w: FULL_W, h: FULL_H };
    applyViewBox(svg);
  }

  function initPanAndWheel() {
    const svg = document.getElementById("hexMapSvg");
    if (!svg) return;

    svg.addEventListener("wheel", (e) => {
      e.preventDefault();
      zoomBy(e.deltaY > 0 ? 1.12 : 0.88);
    }, { passive: false });

    svg.addEventListener("pointerdown", (e) => {
      if (e.target.closest(".hex-tile") || e.target.closest(".zulu-sprite-node")) return;
      isPanning = true;
      panStart = { x: e.clientX, y: e.clientY };
    });

    window.addEventListener("pointermove", (e) => {
      if (!isPanning) return;
      const rect = svg.getBoundingClientRect();
      const scaleX = viewBox.w / Math.max(1, rect.width);
      const scaleY = viewBox.h / Math.max(1, rect.height);
      viewBox.x -= (e.clientX - panStart.x) * scaleX;
      viewBox.y -= (e.clientY - panStart.y) * scaleY;
      panStart = { x: e.clientX, y: e.clientY };
      applyViewBox(svg);
    });

    window.addEventListener("pointerup", () => {
      isPanning = false;
    });
  }

  function getHexDisplayName(hex, currentYear) {
    if (!hex.dynamicPort) return hex.name;
    if (currentYear < 1898) return "Island of Moz. (1507–1898)";
    if (currentYear < 1975) return "Lourenço Marques (1898–1975)";
    return "Maputo (1975–present)";
  }

  function render(hexes, selectedHexId, corridors, activePlantings, visibleZuluSprites, currentYear, onSelectHex, onClickZuluSprite) {
    const svg = document.getElementById("hexMapSvg");
    if (!svg) return;
    applyViewBox(svg);

    const frag = document.createDocumentFragment();
    const sorted = [...hexes].sort((a, b) => a.r - b.r || a.q - b.q);

    sorted.forEach((hex) => {
      const meta = ELEV_META[hex.elev] || ELEV_META[2];
      const { x, y } = hexCenter(hex.q, hex.r);
      const topY = y - meta.height;
      const dispName = getHexDisplayName(hex, currentYear);

      const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
      g.setAttribute("class", "hex-tile");
      g.addEventListener("click", () => onSelectHex(hex.id));

      const basePoly = document.createElementNS("http://www.w3.org/2000/svg", "polygon");
      basePoly.setAttribute("points", polyPoints(x, y, HEX_R));
      basePoly.setAttribute("fill", hex.explored ? meta.sideColor : "#9c8d77");
      basePoly.setAttribute("stroke", "#5a4632");
      basePoly.setAttribute("stroke-width", "0.65");
      g.appendChild(basePoly);

      const topPoly = document.createElementNS("http://www.w3.org/2000/svg", "polygon");
      topPoly.setAttribute("points", polyPoints(x, topY, HEX_R));
      topPoly.setAttribute("fill", hex.explored ? meta.topColor : "#cbbda6");
      topPoly.setAttribute("stroke", hex.id === selectedHexId ? "#a67c1e" : "#6e553a");
      topPoly.setAttribute("stroke-width", hex.id === selectedHexId ? "2.4" : "0.65");
      g.appendChild(topPoly);

      if (hex.river && hex.explored) {
        const riverLine = document.createElementNS("http://www.w3.org/2000/svg", "path");
        riverLine.setAttribute("d", `M ${x - 10},${topY - 1} Q ${x},${topY + 3} ${x + 10},${topY + 1}`);
        riverLine.setAttribute("fill", "none");
        riverLine.setAttribute("stroke", "#2b8cbe");
        riverLine.setAttribute("stroke-width", "2.2");
        riverLine.setAttribute("stroke-linecap", "round");
        g.appendChild(riverLine);
      }

      const activeCrop = activePlantings.find((p) => p.hexId === hex.id);
      const hasSpriteHere = visibleZuluSprites.some((s) => s.q === hex.q && s.r === hex.r);
      const icons = [];
      if (hex.town) icons.push("🏛️");
      if (hex.dam) icons.push("💧");
      if (activeCrop) icons.push(activeCrop.icon || "🌾");

      if (icons.length > 0) {
        const iconText = document.createElementNS("http://www.w3.org/2000/svg", "text");
        iconText.setAttribute("x", hasSpriteHere ? x - 5 : x);
        iconText.setAttribute("y", topY - 2);
        iconText.setAttribute("text-anchor", "middle");
        iconText.setAttribute("font-size", "8.5");
        iconText.textContent = icons.join("");
        g.appendChild(iconText);
      }

      if (hex.isNamedLandmark || hex.town) {
        const label = document.createElementNS("http://www.w3.org/2000/svg", "text");
        label.setAttribute("x", x);
        label.setAttribute("y", topY + 7.5);
        label.setAttribute("text-anchor", "middle");
        label.setAttribute("font-size", "5.2");
        label.setAttribute("font-weight", "700");
        label.setAttribute("fill", "#1f160e");
        label.setAttribute("class", "hex-label");
        label.textContent = (hex.town || dispName).slice(0, 18);
        g.appendChild(label);
      }

      frag.appendChild(g);
    });

    const dbn = hexCenter(66, 66);
    const pmb = hexCenter(53, 61);
    const el  = hexCenter(60, 114);
    const moz = hexCenter(76, 12);

    corridors.forEach((c) => {
      if (!c.built) return;
      const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
      line.setAttribute("stroke", "#8b3a1e");
      line.setAttribute("stroke-width", "3.2");
      line.setAttribute("stroke-dasharray", "6 3");
      if (c.id === "dbn_pmb") {
        line.setAttribute("x1", dbn.x); line.setAttribute("y1", dbn.y - 6);
        line.setAttribute("x2", pmb.x); line.setAttribute("y2", pmb.y - 20);
      } else if (c.id === "pmb_jhb") {
        line.setAttribute("x1", pmb.x); line.setAttribute("y1", pmb.y - 20);
        line.setAttribute("x2", 120);   line.setAttribute("y2", 620);
      } else if (c.id === "dbn_el") {
        line.setAttribute("x1", dbn.x); line.setAttribute("y1", dbn.y - 6);
        line.setAttribute("x2", el.x);  line.setAttribute("y2", el.y - 6);
      } else if (c.id === "dbn_moz") {
        line.setAttribute("x1", dbn.x); line.setAttribute("y1", dbn.y - 6);
        line.setAttribute("x2", moz.x); line.setAttribute("y2", moz.y - 6);
      }
      frag.appendChild(line);
    });

    visibleZuluSprites.forEach((sprite) => {
      const targetHex = hexes.find((h) => h.q === sprite.q && h.r === sprite.r);
      if (!targetHex || !targetHex.explored) return;

      const meta = ELEV_META[targetHex.elev] || ELEV_META[2];
      const { x, y } = hexCenter(targetHex.q, targetHex.r);
      const sx = x + 6;
      const sy = y - meta.height - 4;

      const sg = document.createElementNS("http://www.w3.org/2000/svg", "g");
      sg.setAttribute("class", "zulu-sprite-node");
      sg.setAttribute("role", "button");
      sg.setAttribute("tabindex", "0");
      sg.addEventListener("click", (e) => {
        e.stopPropagation();
        if (typeof onClickZuluSprite === "function") {
          onClickZuluSprite(sprite);
        }
      });

      const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      circle.setAttribute("cx", sx);
      circle.setAttribute("cy", sy);
      circle.setAttribute("r", "7.5");
      circle.setAttribute("fill", sprite.accentColor || "#7c2d12");
      circle.setAttribute("stroke", "#fde68a");
      circle.setAttribute("stroke-width", "1.6");
      sg.appendChild(circle);

      const badgeText = document.createElementNS("http://www.w3.org/2000/svg", "text");
      badgeText.setAttribute("x", sx);
      badgeText.setAttribute("y", sy + 3);
      badgeText.setAttribute("text-anchor", "middle");
      badgeText.setAttribute("font-size", "8.5");
      badgeText.textContent = sprite.badge || "🛡️";
      sg.appendChild(badgeText);

      const titleTag = document.createElementNS("http://www.w3.org/2000/svg", "title");
      titleTag.textContent = `${sprite.name} — ${sprite.eraLabel} (Click to interact)`;
      sg.appendChild(titleTag);

      frag.appendChild(sg);
    });

    svg.innerHTML = "";
    svg.appendChild(frag);
  }

  return { render, ELEV_META, zoomBy, focusOnHex, resetView, initPanAndWheel, getHexDisplayName, hexCenter };
})();

export class HexMap {
  constructor(options = {}) {
    this.rows = options.rows || 84;
    this.cols = options.cols || 120;
    this.hexSizeKm = options.hexSizeKm || 5;
    this.landmarks = options.landmarks || {};
    this.showElevationMeters = options.showElevationMeters ?? true;
    this.container = null;
    this.tiles = new Map();
    this.pan = { x: 0, y: 0 };
    this.zoom = 1;
    this.renderer = HexMapRenderer;
  }

  attach(container) {
    this.container = container;
    this.renderer.initPanAndWheel();
  }

  setTiles(hexList = []) {
    this.tiles.clear();
    hexList.forEach((h) => {
      if (typeof h.row === "number" && typeof h.col === "number") {
        this.tiles.set(`${h.row},${h.col}`, h);
      } else if (typeof h.q === "number" && typeof h.r === "number") {
        this.tiles.set(`${h.r},${h.q}`, h);
      }
    });
  }

  isInBounds(row, col) {
    return row >= 0 && row < this.rows && col >= 0 && col < this.cols;
  }

  getTile(row, col) {
    return this.tiles.get(`${row},${col}`) || null;
  }

  getHexDistance(a, b) {
    const r1 = a.row ?? a.r ?? 0;
    const c1 = a.col ?? a.q ?? 0;
    const r2 = b.row ?? b.r ?? 0;
    const c2 = b.col ?? b.q ?? 0;

    // Convert odd-r offset coordinates to cube coordinates
    const x1 = c1 - ((r1 - (r1 & 1)) / 2);
    const z1 = r1;
    const y1 = -x1 - z1;

    const x2 = c2 - ((r2 - (r2 & 1)) / 2);
    const z2 = r2;
    const y2 = -x2 - z2;

    return Math.max(Math.abs(x1 - x2), Math.abs(y1 - y2), Math.abs(z1 - z2));
  }

  setViewport(pan, zoom) {
    this.pan = pan || this.pan;
    this.zoom = zoom || this.zoom;
  }

  setShowElevationMeters(enabled) {
    this.showElevationMeters = Boolean(enabled);
  }

  render(state = {}) {
    if (Array.isArray(state.hexes)) {
      this.setTiles(state.hexes);
      this.renderer.render(
        state.hexes,
        state.selectedHexId ?? null,
        state.corridors ?? [],
        state.activePlantings ?? [],
        state.visibleZuluSprites ?? [],
        state.year ?? 1824,
        state.onSelectHex ?? (() => {}),
        state.onClickZuluSprite ?? null
      );
    }
  }
}

export { HexMapRenderer };
export default HexMap;