/**
 * Port Natal & KZN Chronicles — game controller (classic script).
 * Wires the HUD, hex map, timeline, crops, towns, dams, corridors,
 * Zulu community encounters and the Teacher LAN report together.
 */
const PortNatalGame = (() => {
  "use strict";

  const D = KZN_GAME_DATA;
  const R = HexMapRenderer;
  const T = TimelineCardsManager;
  const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const MON3 = MONTHS.map((m) => m.slice(0, 3));
  const COMPASS = {
    N:  { dx: 0,  dy: -1, name: "North",      note: "North leads toward Richards Bay, Zululand and Maputaland." },
    NE: { dx: 1,  dy: -1, name: "North-East", note: "North-East is the northern coast and the Indian Ocean." },
    E:  { dx: 1,  dy: 0,  name: "East",       note: "East is the Indian Ocean: the coast is the lowest land." },
    SE: { dx: 1,  dy: 1,  name: "South-East", note: "South-East is open ocean off the South Coast." },
    S:  { dx: 0,  dy: 1,  name: "South",      note: "South leads toward Port Shepstone and the Eastern Cape." },
    SW: { dx: -1, dy: 1,  name: "South-West", note: "South-West climbs inland toward the southern Midlands." },
    W:  { dx: -1, dy: 0,  name: "West",       note: "West climbs inland and uphill to the Midlands and Drakensberg." },
    NW: { dx: -1, dy: -1, name: "North-West", note: "North-West climbs toward Pietermaritzburg and the Midlands." }
  };
  const DIR8 = ["East", "North-East", "North", "North-West", "West", "South-West", "South", "South-East"];
  const TOWN_FACTS = {
    "Durban": "Traders settled Port Natal in 1824; the town was named Durban in 1835 after Sir Benjamin D'Urban, governor of the Cape.",
    "Pietermaritzburg": "Founded by Voortrekkers in 1838 and named after their leaders Piet Retief and Gert Maritz. It lies about 640 m above sea level.",
    "Hillcrest": "Sits on a ridge about 680 m above the sea, roughly 35 km inland, at the edge of the Valley of 1000 Hills.",
    "Richards Bay": "A sheltered lagoon harbour at the uMhlathuze mouth, named after Admiral Sir Frederick Richards in 1879.",
    "Port Shepstone": "Grew at the mouth of the uMzimkhulu River and is named after Sir Theophilus Shepstone.",
    "East London": "A river port at the Buffalo River mouth in the Eastern Cape, settled in the 1840s."
  };

  const hexById = new Map(D.HEXES.map((h) => [h.id, h]));
  const getHex = (q, r) => (q >= 0 && q < D.COLS && r >= 0 && r < D.ROWS ? D.HEXES[r * D.COLS + q] : null);
  const $ = (id) => document.getElementById(id);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  const durbanHex = getHex(D.DURBAN_POS.q, D.DURBAN_POS.r);
  const state = {
    funds: 150, crops: 40, water: 35, pop: 150, wellbeing: 75,
    selectedHexId: durbanHex.id,
    plantings: [], nextPlantingId: 1,
    corridors: D.CORRIDORS.map((c) => ({ ...c, built: false })),
    selectedCropId: D.CROPS[0].id, selectedLabourId: D.LABOUR_GROUPS[0].id,
    dams: 0, harvests: 0, scouted: 0,
    usedDirs: new Set(), seenTiers: new Set(),
    done: new Set(), answered: new Set(),
    activeSprite: null, lastPayload: null, theme: "sepia", labels: true
  };

  /* ---------- helpers ---------- */
  const selectedHex = () => hexById.get(state.selectedHexId);
  const townCount = () => D.HEXES.filter((h) => h.town).length;
  const townNames = () => D.HEXES.filter((h) => h.town).map((h) => h.town);
  const builtCount = () => state.corridors.filter((c) => c.built).length;
  const currentYear = () => T.getCalendarInfo().year;
  const hexName = (h) => R.getHexDisplayName(h, currentYear());

  function hexesWithin(c, radius) {
    const out = [];
    for (let r = c.r - radius; r <= c.r + radius; r++) {
      for (let q = c.q - radius - 1; q <= c.q + radius + 1; q++) {
        const h = getHex(q, r);
        if (h && D.hexDistance(h, c) <= radius) out.push(h);
      }
    }
    return out;
  }
  function nearWater(hex) {
    if (hexesWithin(hex, 1).some((h) => h.river && !h.isOcean)) return true;
    return hexesWithin(hex, 2).some((h) => h.dam);
  }
  function compassFrom(a, b) {
    const pa = R.hexCenter(a.q, a.r), pb = R.hexCenter(b.q, b.r);
    const deg = (Math.atan2(-(pb.y - pa.y), pb.x - pa.x) * 180 / Math.PI + 360) % 360;
    return DIR8[Math.round(deg / 45) % 8];
  }
  function rangeText(months) {
    const a = months[0], b = months[months.length - 1];
    return a === b ? MON3[a] : `${MON3[a]}–${MON3[b]}`;
  }
  function cardIndexForMonth(m) {
    let idx = 0;
    D.TIMELINE_CARDS.forEach((c, i) => { if (m >= c.minMonth) idx = i; });
    return idx;
  }
  function say(html, tone) {
    const el = $("actionFeedback");
    if (!el) return;
    el.innerHTML = html;
    el.style.borderLeftColor = tone === "warn" ? "var(--danger)" : tone === "good" ? "var(--success)" : "var(--accent-secondary)";
  }
  const record = (cat, pts, label) => LanMastery.record(cat, pts, label);

  /* ---------- HUD & panels ---------- */
  function updateHud() {
    $("hudFunds").textContent = Math.round(state.funds);
    $("hudCrops").textContent = Math.round(state.crops);
    $("hudWater").textContent = Math.round(state.water);
    $("hudPop").textContent = Math.round(state.pop);
    $("hudWellbeing").textContent = Math.round(state.wellbeing) + "%";
    $("hudSeason").textContent = T.getCalendarInfo().season.name.split(" (")[0];
    $("hudSelectedHex").textContent = hexName(selectedHex());
  }

  function renderInspector() {
    const hex = selectedHex(), dbn = durbanHex;
    const lines = [`<strong>${esc(hexName(hex))}</strong> <span class="text-muted-theme">(sector ${hex.q},${hex.r})</span>`];
    const steps = D.hexDistance(hex, dbn);
    if (hex.isOcean) {
      lines.push("🌊 Indian Ocean — ships sail here, but you cannot farm or build.");
    } else if (!hex.explored) {
      lines.push("❓ Unexplored. Scout this hex to reveal its height, rivers and name.");
      lines.push(`🧭 ${steps ? compassFrom(dbn, hex) + " of Durban" : "Durban"} • about ${steps} hexes (~${steps * D.HEX_SCALE_KM} km on the map)`);
    } else {
      lines.push(`⛰️ Elevation: <strong>${hex.meters} m</strong> — ${D.TIER_NAMES[hex.elev]}`);
      if (hex.river) lines.push(`🌊 River: ${esc(hex.river)}`);
      if (steps) {
        const dist = hex.realKm ? `real distance from Durban about ${hex.realKm} km by road` : `about ${steps} hexes (~${steps * D.HEX_SCALE_KM} km on the map)`;
        lines.push(`🧭 ${compassFrom(dbn, hex)} of Durban • ${dist}`);
      } else lines.push("🏠 This is your base at Port Natal, on the coastal plain.");
      if (hex.town) lines.push(`🏛️ Town: ${esc(hex.town)} (size ${hex.townLevel}/3)`);
      if (hex.dam) lines.push("💧 Dam / catchment built here.");
      const pl = state.plantings.find((p) => p.hexId === hex.id);
      if (pl) lines.push(`${D.CROPS.find((c) => c.id === pl.cropId).icon} Crop growing here.`);
      if (hex.targetTown && TOWN_FACTS[hex.targetTown]) lines.push(`<em>${esc(TOWN_FACTS[hex.targetTown])}</em>`);
      if (!state.seenTiers.has(hex.elev) && !hex.isOcean) {
        state.seenTiers.add(hex.elev);
        record("compassAndTerrain", 3, `Studied terrain: ${D.TIER_NAMES[hex.elev]}`);
      }
    }
    $("hexInspectorText").innerHTML = lines.join("<br/>");

    const scout = $("scoutHexBtn"), found = $("foundTownBtn"), dam = $("buildDamBtn");
    scout.disabled = hex.isOcean;
    found.disabled = hex.isOcean || !hex.explored;
    found.textContent = hex.town ? "🏛️ Expand Town (Cost: 35 Funds)" : "🏛️ Found Town on Hex (Cost: 35 Funds)";
    dam.disabled = !(hex.river && hex.explored && !hex.dam && !hex.isOcean);
  }

  function renderCrops() {
    const season = T.getCalendarInfo().season, month = T.getCalendarInfo().monthIndex;
    const crop = D.CROPS.find((c) => c.id === state.selectedCropId);
    const hex = selectedHex();

    $("cropSelectorGrid").innerHTML = D.CROPS.map((c) =>
      `<button type="button" class="crop-chip ${c.id === crop.id ? "active" : ""}" data-crop="${c.id}">${c.icon} <strong>${esc(c.name)}</strong><br/><span class="text-muted-theme">Water: ${c.waterNeed} • ${c.growthMonths} months</span></button>`).join("");

    const ideal = crop.idealPlantMonths.includes(month);
    let site = "Select an explored land hex to plant on.";
    if (hex.explored && !hex.isOcean) {
      site = hex.elev <= crop.maxElev
        ? `✅ This hex (${hex.meters} m) suits ${esc(crop.name)}.`
        : `⛔ Too high (${hex.meters} m) for ${esc(crop.name)}. Try lower, warmer land.`;
      site += nearWater(hex) ? " 💧 Water is close by." : " ⚠️ No river or dam nearby: yields drop and dry months drain catchment water.";
    }
    $("cropSeasonForecast").innerHTML =
      `<strong>${MONTHS[month]} ${currentYear()}: ${season.name}</strong><br/>${season.summary}<br/>` +
      `Rain: ${Math.round(season.rainFactor * 100)}% of normal${season.droughtRisk ? " • ⚠️ dry-spell risk" : ""}<br/>` +
      `${crop.icon} Plant ${rangeText(crop.idealPlantMonths)}, harvest ${rangeText(crop.idealHarvestMonths)}. ` +
      `${ideal ? "✅ Good month to plant." : "⚠️ Not the best month to plant (lower yield)."}<br/>${site}`;

    const m = T.getTurnMonths();
    $("labourGroupList").innerHTML = D.LABOUR_GROUPS.map((g) => {
      const locked = m < g.minMonth;
      return `<button type="button" class="labour-option ${g.id === state.selectedLabourId ? "active" : ""}" data-labour="${g.id}" ${locked ? "disabled" : ""}>` +
        `<span><strong>${esc(g.label)}</strong><br/><small>${locked ? "Not available until 1860." : esc(g.desc)}</small></span><span>${g.wageCost} F</span></button>`;
    }).join("");

    const list = state.plantings.map((p) => {
      const c = D.CROPS.find((x) => x.id === p.cropId), h = hexById.get(p.hexId);
      const left = p.ripeAt - m;
      const status = left <= 0 ? "✅ Ripe!" : `ripe in ${left} month${left === 1 ? "" : "s"}`;
      return `<div style="display:flex;justify-content:space-between;align-items:center;gap:0.4rem;margin-top:0.3rem;">` +
        `<span>${c.icon} ${esc(c.name)} at ${esc(hexName(h))} — ${status}</span>` +
        (left <= 0 ? `<button type="button" class="btn-gold" data-harvest="${p.id}">Harvest</button>` : "") + `</div>`;
    }).join("");
    $("activePlantingsList").innerHTML = state.plantings.length ? `<strong>Your plantings:</strong>${list}` : `<span class="text-muted-theme">No crops planted yet.</span>`;
  }

  function corridorBlock(c) {
    if (c.built) return "";
    const idx = cardIndexForMonth(T.getTurnMonths());
    const card = D.TIMELINE_CARDS[idx];
    const names = townNames();
    if (card.blockRoads && !(idx === 0 && names.includes("Durban"))) {
      return idx === 0 ? "Found Durban first." : "Roads paused (conflict / floods).";
    }
    if (c.requiresTowns) {
      const missing = c.requiresTowns.filter((t) => !names.includes(t));
      if (missing.length) return `Needs town: ${missing.join(", ")}.`;
    }
    if (c.requiresCorridor && !state.corridors.find((x) => x.id === c.requiresCorridor).built) return "Build the Durban–Pietermaritzburg road first.";
    if (state.funds < c.cost) return `Needs ${c.cost} funds.`;
    return "";
  }
  function renderCorridors() {
    $("corridorList").innerHTML = state.corridors.map((c) => {
      const why = corridorBlock(c);
      return `<div class="corridor-item"><span><strong>${esc(c.title)}</strong><br/><small>Cost ${c.cost} funds • +${c.popBonus} pop • +${c.points} pts${why ? " • 🔒 " + esc(why) : ""}</small></span>` +
        `<button type="button" class="${c.built ? "btn-secondary" : "btn-primary"}" data-corridor="${c.id}" ${c.built || why ? "disabled" : ""}>${c.built ? "Built ✓" : "Build"}</button></div>`;
    }).join("");
  }

  /* ---------- map ---------- */
  function sprites() {
    const m = T.getTurnMonths();
    return D.ZULU_TRIBES.map((t) => {
      let mv = t.movements[0];
      t.movements.forEach((x) => { if (m >= x.month) mv = x; });
      return { id: t.id, name: t.name, badge: t.badge, accentColor: t.accentColor, q: mv.q, r: mv.r, eraLabel: mv.eraLabel, summary: mv.summary };
    });
  }
  function renderMap() {
    const plantings = state.plantings.map((p) => {
      const c = D.CROPS.find((x) => x.id === p.cropId);
      return { hexId: p.hexId, icon: p.ripeAt <= T.getTurnMonths() ? c.icon : "🌱" };
    });
    R.render(D.HEXES, state.selectedHexId, state.corridors, plantings, sprites(), currentYear(), selectHex, openZuluModal);
  }
  function renderAll() {
    updateHud();
    T.renderCard(onCardChoice);
    renderInspector();
    renderCrops();
    renderCorridors();
    renderMap();
  }

  function selectHex(id) {
    if (!hexById.has(id)) return;
    state.selectedHexId = id;
    updateHud(); renderInspector(); renderCrops(); renderMap();
  }

  /* ---------- actions ---------- */
  function spend(cost) {
    if (state.funds < cost) { say(`You need ${cost} funds for that. Harvest and sell crops, or wait for trade income.`, "warn"); return false; }
    state.funds -= cost;
    return true;
  }

  function scout() {
    const hex = selectedHex();
    if (hex.isOcean) return;
    if (hexesWithin(hex, 2).every((h) => h.explored)) { say("Everything around here has already been explored."); return; }
    const reachable = hexesWithin(hex, 3).some((h) => h.explored && !h.isOcean);
    if (!reachable) { say("Too far! Scout hexes close to land you have already explored (within 3 hexes).", "warn"); return; }
    if (!spend(10)) return;
    let n = 0;
    hexesWithin(hex, 2).forEach((h) => { if (!h.explored) { h.explored = true; n++; } });
    state.scouted += n;
    record("compassAndTerrain", 3, "Scouted new land");
    const names = hexesWithin(hex, 2).filter((h) => h.isNamedLandmark && !h.isOcean).map((h) => hexName(h));
    say(`🔭 Your scouts revealed <strong>${n}</strong> new hexes${names.length ? ", including " + esc(names.slice(0, 3).join(", ")) : ""}.`, "good");
    updateHud(); renderInspector(); renderCrops(); renderMap();
  }

  function foundTown() {
    const hex = selectedHex();
    if (hex.isOcean || !hex.explored) return;
    if (hex.town) {
      if (hex.townLevel >= 3) { say("This town is already at its largest size.", "warn"); return; }
      if (!spend(35)) return;
      hex.townLevel++; state.pop += 60;
      record("townsAndCorridors", 5, `Expanded ${hex.town}`);
      say(`🏛️ ${esc(hex.town)} grew (size ${hex.townLevel}/3). Population +60.`, "good");
    } else {
      const isDurban = hex.id === durbanHex.id;
      if (hex.dynamicPort) { say("This is a Portuguese colonial port (Delagoa Bay). You cannot found a settlement here, but you can link to it with a trade corridor.", "warn"); return; }
      if (!isDurban && !townNames().includes("Durban")) { say("Establish Durban at Port Natal first!", "warn"); return; }
      if (hex.targetTown === "Pietermaritzburg" && T.getTurnMonths() < 168) { say("Pietermaritzburg was founded by the Boer Trekkers in 1838. Advance the timeline to 1838 first.", "warn"); return; }
      if (!spend(35)) return;
      hex.town = hex.targetTown || `Farm Village ${state.nextPlantingId + townCount()}`;
      hex.townLevel = 1; state.pop += 80;
      record("townsAndCorridors", isDurban ? 20 : (hex.targetTown ? 15 : 8), `Founded ${hex.town}`);
      const fact = TOWN_FACTS[hex.targetTown];
      say(`🏛️ You founded <strong>${esc(hex.town)}</strong>! Population +80.${fact ? "<br/><em>" + esc(fact) + "</em>" : ""}`, "good");
    }
    updateHud(); renderAll();
  }

  function buildDam() {
    const hex = selectedHex();
    if (!(hex.river && hex.explored && !hex.dam)) return;
    if (!spend(25)) return;
    hex.dam = true; state.dams++; state.water = clamp(state.water + 15, 0, 100); state.wellbeing = clamp(state.wellbeing + 1, 0, 100);
    record("seasonalCropsAndCatchments", state.dams === 1 ? 12 : 6, `Built dam on the ${hex.river}`);
    say(`💧 A dam on the <strong>${esc(hex.river)}</strong> stores rain from wet summer months for the dry winter. Catchment water +15, and farms within 2 hexes are watered.`, "good");
    renderAll();
  }

  function plant() {
    const hex = selectedHex(), crop = D.CROPS.find((c) => c.id === state.selectedCropId);
    const group = D.LABOUR_GROUPS.find((g) => g.id === state.selectedLabourId);
    if (hex.isOcean || !hex.explored) { say("Select an explored land hex to plant on.", "warn"); return; }
    if (hex.town) { say("That hex is covered by a town. Choose farmland.", "warn"); return; }
    if (state.plantings.some((p) => p.hexId === hex.id)) { say("Something is already growing on this hex.", "warn"); return; }
    if (hex.elev > crop.maxElev) { say(`${esc(crop.name)} does not grow well this high (${hex.meters} m). Try lower land.`, "warn"); return; }
    if (T.getTurnMonths() < group.minMonth) { say("That labour group is not available yet.", "warn"); return; }
    if (!spend(group.wageCost)) return;
    const month = T.getCalendarInfo().monthIndex, ideal = crop.idealPlantMonths.includes(month);
    state.wellbeing = clamp(state.wellbeing + group.wellbeingDelta, 0, 100);
    state.plantings.push({ id: state.nextPlantingId++, hexId: hex.id, cropId: crop.id, labourId: group.id, ripeAt: T.getTurnMonths() + crop.growthMonths, ideal, dry: false });
    record("seasonalCropsAndCatchments", ideal ? 8 : 2, `Planted ${crop.name} (${ideal ? "right season" : "off season"})`);
    let msg = `🌱 Planted ${crop.icon} ${esc(crop.name)}. ${ideal ? "✅ Good planting month!" : "⚠️ Not the ideal month, so the harvest will be smaller."}`;
    if (group.wellbeingDelta < 0) msg += `<br/>⚠️ Overworking people lowers well-being (${group.wellbeingDelta}). In history, harsh working conditions caused hardship and unrest.`;
    say(msg, ideal ? "good" : "info");
    renderAll();
  }

  function harvest(id) {
    const i = state.plantings.findIndex((p) => p.id === id);
    if (i < 0) return;
    const p = state.plantings[i];
    if (p.ripeAt > T.getTurnMonths()) return;
    const crop = D.CROPS.find((c) => c.id === p.cropId), hex = hexById.get(p.hexId);
    const group = D.LABOUR_GROUPS.find((g) => g.id === p.labourId);
    const card = D.TIMELINE_CARDS[cardIndexForMonth(T.getTurnMonths())];
    const watered = nearWater(hex);
    let f = (p.ideal ? 1 : 0.6) * (watered ? 1 : (crop.waterNeed === "High" ? 0.6 : 0.8)) * group.yieldBonus * (card.cropMultiplier || 1) * (p.dry ? 0.6 : 1);
    if (watered && card.waterBonusCrops && card.waterBonusCrops.includes(crop.id)) f *= card.waterBonus;
    const yieldAmt = Math.max(1, Math.round(crop.baseYield * f));
    const sold = Math.round(yieldAmt * 0.5);
    state.crops += yieldAmt; state.funds += sold; state.harvests++;
    state.plantings.splice(i, 1);
    record("seasonalCropsAndCatchments", 6, `Harvested ${crop.name}`);
    say(`🌾 Harvest: <strong>+${yieldAmt} crops</strong> stored and <strong>+${sold} funds</strong> from market sales.<br/>` +
      `${p.ideal ? "✅ Planted in season" : "⚠️ Planted off-season"} • ${watered ? "💧 watered" : "⚠️ little water"}${p.dry ? " • 🥀 dry spell hurt the crop" : ""} • labour ×${group.yieldBonus}.`, "good");
    renderAll();
  }

  function buildCorridor(id) {
    const c = state.corridors.find((x) => x.id === id);
    if (!c || c.built || corridorBlock(c)) return;
    if (!spend(c.cost)) return;
    c.built = true; state.pop += c.popBonus;
    c.route.forEach(([q, r]) => hexesWithin({ q, r }, 1).forEach((h) => { h.explored = true; }));
    D.hexLine({ q: c.route[0][0], r: c.route[0][1] }, { q: c.route[c.route.length - 1][0], r: c.route[c.route.length - 1][1] }).forEach((p) => {
      const h = getHex(p.q, p.r); if (h) h.explored = true;
    });
    record("townsAndCorridors", c.points, `Built corridor: ${c.title}`);
    say(`🛤️ <strong>${esc(c.title)}</strong> is open! Population +${c.popBonus}. Surveying the route revealed the land along it, and trade now brings extra funds each month.`, "good");
    renderAll();
  }

  /* ---------- timeline ---------- */
  function onCardChoice(choice) {
    state.funds += choice.funds || 0;
    state.wellbeing = clamp(state.wellbeing + (choice.wellbeing || 0), 0, 100);
    state.pop += choice.pop || 0;
    state.water = clamp(state.water + (choice.water || 0), 0, 100);
    state.crops += choice.crops || 0;
    state.funds = Math.max(0, state.funds);
    say(`📜 You chose: <strong>${esc(choice.label)}</strong>`, "good");
    updateHud();
  }

  function tickMonth(m, msgs) {
    const season = D.KZN_SEASONS[m % 12];
    const card = D.TIMELINE_CARDS[cardIndexForMonth(m)];
    const towns = townCount();
    if (towns > 0) state.funds += (2 + 2 * towns + 3 * builtCount()) * (state.wellbeing < 25 ? 0.5 : 1);
    if (towns > 0 && state.wellbeing >= 50) state.pop += towns;

    const need = Math.ceil(state.pop / 60);
    if (state.crops >= need) state.crops -= need;
    else { state.crops = 0; state.wellbeing = clamp(state.wellbeing - 3, 0, 100); msgs.add("🍽️ Food ran out and people went hungry. Plant and harvest crops!"); }

    if (season.droughtRisk) {
      let draw = Math.ceil(state.pop / 150);
      state.plantings.forEach((p) => {
        if (p.ripeAt > m && !nearWater(hexById.get(p.hexId))) draw += 1;
      });
      state.water -= draw;
      if (state.water < 0) {
        state.water = 0; state.wellbeing = clamp(state.wellbeing - 2, 0, 100);
        state.plantings.forEach((p) => { if (p.ripeAt > m && !nearWater(hexById.get(p.hexId))) p.dry = true; });
        msgs.add("🥀 The dry winter emptied your catchments. Dams and river farms cope best.");
      }
    } else {
      state.water = clamp(state.water + 2 + 3 * state.dams, 0, 100);
    }
    state.plantings.forEach((p) => {
      if (p.ripeAt === m) { const c = D.CROPS.find((x) => x.id === p.cropId); msgs.add(`${c.icon} Your ${c.name} is ripe — go to the Crops tab to harvest.`); }
    });
    if (state.wellbeing < 25) msgs.add("⚠️ Well-being is very low: unrest is cutting your trade income.");
    if (card.blockRoads && cardIndexForMonth(m) === 3 && m % 12 === 0) msgs.add("⚔️ Anglo-Zulu War and floods are disrupting the roads.");
  }

  function onTick(delta) {
    const msgs = new Set();
    const end = T.getTurnMonths();
    for (let m = end - delta + 1; m <= end; m++) tickMonth(m, msgs);
    state.funds = Math.round(state.funds * 10) / 10;
    const list = Array.from(msgs).slice(-3);
    if (end >= 1200) list.push("🏁 You reached the 1920s! Open <strong>Teacher LAN Report</strong> to save your results.");
    if (list.length) say(list.join("<br/>"), list.some((x) => x.indexOf("⚠️") >= 0 || x.indexOf("🥀") >= 0 || x.indexOf("🍽️") >= 0) ? "warn" : "info");
    else say(`📅 It is now ${T.formatDate()}.`);
    renderAll();
  }

  /* ---------- Zulu community encounters ---------- */
  function openZuluModal(sprite) {
    state.activeSprite = sprite;
    $("zuluEraBadge").textContent = sprite.eraLabel;
    $("zuluModalTitle").textContent = sprite.name;
    $("zuluModalContext").textContent = sprite.summary;
    $("zuluModalStatus").textContent = "";
    renderQuestion();
    $("zuluSpriteModal").hidden = false;
  }
  function closeZuluModal() { $("zuluSpriteModal").hidden = true; state.activeSprite = null; }

  function renderQuestion(note) {
    const tribe = D.ZULU_TRIBES.find((t) => t.id === state.activeSprite.id);
    const idx = tribe.questions.findIndex((_, i) => !state.answered.has(tribe.id + "#" + i));
    const qEl = $("zuluQuestionText"), opts = $("zuluQuestionOptions");
    opts.innerHTML = "";
    if (idx < 0) { qEl.textContent = "You have answered every question for this group. Well done!"; return; }
    const q = tribe.questions[idx];
    qEl.textContent = q.prompt;
    q.options.forEach((label, oi) => {
      const b = document.createElement("button");
      b.type = "button"; b.className = "btn-secondary"; b.style.textAlign = "left"; b.textContent = label;
      b.addEventListener("click", () => {
        if (oi === q.correctIndex) {
          state.answered.add(tribe.id + "#" + idx);
          record(q.category || "timelineAndEvents", q.points, `Quiz: ${tribe.name}`);
          $("zuluModalStatus").textContent = `✅ Correct! +${q.points} pts. ${q.explanation}`;
          Array.from(opts.children).forEach((x) => { x.disabled = true; });
          if (tribe.questions.some((_, i) => !state.answered.has(tribe.id + "#" + i))) {
            const next = document.createElement("button");
            next.type = "button"; next.className = "btn-primary"; next.textContent = "Next question ▶";
            next.addEventListener("click", () => { $("zuluModalStatus").textContent = ""; renderQuestion(); });
            opts.appendChild(next);
          }
        } else {
          b.disabled = true;
          $("zuluModalStatus").textContent = "Not quite — try another answer.";
        }
      });
      opts.appendChild(b);
    });
  }

  function zuluActivity(kind) {
    const s = state.activeSprite; if (!s) return;
    const tribe = D.ZULU_TRIBES.find((t) => t.id === s.id);
    const key = `${s.id}|${s.eraLabel}|${kind}`, status = $("zuluModalStatus");
    if (state.done.has(key)) { status.textContent = "You already did this with this group in this era. Move the timeline forward to meet them again."; return; }
    if (kind === "trade") {
      if (state.crops < 10) { status.textContent = "You need at least 10 crops to trade."; return; }
      state.done.add(key); state.crops -= 10; state.funds += 18; state.wellbeing = clamp(state.wellbeing + 3, 0, 100);
      record("townsAndCorridors", 4, `Traded with ${tribe.name}`);
      status.textContent = "🏺 Fair trade: you gave 10 crops and received cattle hides and beadwork worth 18 funds. Well-being +3.";
    } else if (kind === "envoy") {
      if (!spend(5)) { status.textContent = "You need 5 funds for a gift to the envoy."; return; }
      state.done.add(key); state.wellbeing = clamp(state.wellbeing + 4, 0, 100);
      record("timelineAndEvents", 3, `Diplomacy with ${tribe.name}`);
      status.textContent = "🕊️ Safe passage agreed with a small gift. Respectful diplomacy keeps trade and travel peaceful. Well-being +4.";
    } else {
      state.done.add(key);
      record("timelineAndEvents", 3, `Observed ${tribe.name}`);
      status.textContent = "👀 " + tribe.observe;
    }
    updateHud();
  }

  /* ---------- LAN report ---------- */
  function snapshot() {
    return {
      date: T.formatDate(), funds: Math.round(state.funds), crops: Math.round(state.crops), water: Math.round(state.water),
      population: Math.round(state.pop), wellbeing: Math.round(state.wellbeing),
      towns: townNames(), dams: state.dams, corridorsBuilt: state.corridors.filter((c) => c.built).map((c) => c.id),
      harvests: state.harvests, hexesScouted: state.scouted
    };
  }
  function openLan() {
    state.lastPayload = LanMastery.saveOfflineSnapshot("manual_export", snapshot());
    $("lanJsonPreview").textContent = JSON.stringify(state.lastPayload, null, 2);
    $("lanModal").hidden = false;
  }
  function downloadLan() {
    const payload = state.lastPayload || LanMastery.buildJsonPayload(snapshot(), "manual_export");
    const name = (payload.learner.name || "learner").replace(/[^\w\-]+/g, "_").slice(0, 40);
    const url = URL.createObjectURL(new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" }));
    const a = document.createElement("a");
    a.href = url; a.download = `kzn_mastery_${name}.json`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  function copyLan() {
    const text = $("lanJsonPreview").textContent;
    const fallback = () => { const ta = document.createElement("textarea"); ta.value = text; document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); } catch (_) {} ta.remove(); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).catch(fallback); else fallback();
    say("📋 Report copied.");
  }

  function readAloud() {
    if (!("speechSynthesis" in window)) { say("Read Aloud is not supported in this browser.", "warn"); return; }
    if (window.speechSynthesis.speaking) { window.speechSynthesis.cancel(); return; }
    const c = T.getActiveCard();
    const u = new SpeechSynthesisUtterance(`${c.title}. ${c.desc} ${c.effectText}. ${$("actionFeedback").textContent}`);
    u.lang = "en-ZA"; u.rate = 0.95;
    window.speechSynthesis.speak(u);
  }

  /* ---------- wiring ---------- */
  function wire() {
    document.querySelectorAll(".sub-tab-btn").forEach((btn) => btn.addEventListener("click", () => {
      document.querySelectorAll(".sub-tab-btn").forEach((b) => b.classList.toggle("active", b === btn));
      document.querySelectorAll(".sub-panel").forEach((p) => p.classList.toggle("active", p.id === "subpanel-" + btn.dataset.subtab));
    }));

    document.querySelectorAll(".compass-overlay button").forEach((btn) => btn.addEventListener("click", () => {
      const dir = btn.dataset.dir;
      if (dir === "CENTER") { R.centerOnHex(durbanHex, 900); say("🧭 Centred on Durban (Port Natal)."); return; }
      const d = COMPASS[dir]; if (!d) return;
      R.panByFraction(d.dx * 0.2, d.dy * 0.2);
      if (!state.usedDirs.has(dir)) { state.usedDirs.add(dir); record("compassAndTerrain", 2, `Used compass: ${d.name}`); }
      say(`🧭 Moving <strong>${d.name}</strong>. ${d.note}`);
    }));

    $("zoomInBtn").addEventListener("click", () => R.zoomBy(0.8));
    $("zoomOutBtn").addEventListener("click", () => R.zoomBy(1.25));
    $("zoomFocusHexBtn").addEventListener("click", () => R.focusOnHex(selectedHex()));
    $("zoomResetBtn").addEventListener("click", () => R.resetView());

    $("scoutHexBtn").addEventListener("click", scout);
    $("foundTownBtn").addEventListener("click", foundTown);
    $("buildDamBtn").addEventListener("click", buildDam);
    $("plantCropBtn").addEventListener("click", plant);

    $("cropSelectorGrid").addEventListener("click", (e) => { const b = e.target.closest("[data-crop]"); if (b) { state.selectedCropId = b.dataset.crop; renderCrops(); } });
    $("labourGroupList").addEventListener("click", (e) => { const b = e.target.closest("[data-labour]"); if (b && !b.disabled) { state.selectedLabourId = b.dataset.labour; renderCrops(); } });
    $("activePlantingsList").addEventListener("click", (e) => { const b = e.target.closest("[data-harvest]"); if (b) harvest(Number(b.dataset.harvest)); });
    $("corridorList").addEventListener("click", (e) => { const b = e.target.closest("[data-corridor]"); if (b && !b.disabled) buildCorridor(b.dataset.corridor); });

    $("nextMonthBtn").addEventListener("click", () => T.advanceMonths(1, onTick));
    $("nextYearBtn").addEventListener("click", () => T.advanceMonths(12, onTick));
    T.init(onTick);

    $("zuluTradeBtn").addEventListener("click", () => zuluActivity("trade"));
    $("zuluEnvoyBtn").addEventListener("click", () => zuluActivity("envoy"));
    $("zuluObserveBtn").addEventListener("click", () => zuluActivity("observe"));
    $("closeZuluModalBtn").addEventListener("click", closeZuluModal);
    $("zuluSpriteModal").addEventListener("click", (e) => { if (e.target.id === "zuluSpriteModal") closeZuluModal(); });

    $("exportLanBtn").addEventListener("click", openLan);
    $("closeLanModalBtn").addEventListener("click", () => { $("lanModal").hidden = true; });
    $("lanModal").addEventListener("click", (e) => { if (e.target.id === "lanModal") $("lanModal").hidden = true; });
    $("copyLanJsonBtn").addEventListener("click", copyLan);
    $("downloadLanJsonBtn").addEventListener("click", downloadLan);
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") { $("lanModal").hidden = true; closeZuluModal(); } });

    $("themeToggleBtn").addEventListener("click", () => {
      state.theme = state.theme === "sepia" ? "modern" : "sepia";
      document.documentElement.setAttribute("data-theme", state.theme);
      $("themeToggleBtn").textContent = "Theme: " + (state.theme === "sepia" ? "Sepia" : "Modern");
    });
    $("labelsToggleBtn").addEventListener("click", () => {
      state.labels = !state.labels;
      document.body.setAttribute("data-show-labels", String(state.labels));
      $("labelsToggleBtn").textContent = "Labels: " + (state.labels ? "ON" : "OFF");
    });
    $("readAloudBtn").addEventListener("click", readAloud);
  }

  function init() {
    try {
      LanMastery.init();
      R.initPanAndWheel();
      R.setStartView(durbanHex);
      wire();
      renderAll();
      say("Welcome to Port Natal, 1824! Click a hex to inspect it, then <strong>found Durban</strong>. Drag the map to pan, scroll to zoom.");
    } catch (err) {
      console.error(err);
      const el = $("actionFeedback");
      if (el) { el.textContent = "Game failed to start: " + err.message; el.style.borderLeftColor = "var(--danger)"; }
    }
  }

  return { init, state };
})();

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", PortNatalGame.init);
else PortNatalGame.init();
