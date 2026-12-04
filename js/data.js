/**
 * Port Natal & KZN Chronicles — world data (classic script, no ES modules).
 * Grid: 84 columns (q) x 120 rows (r), odd-r offset hexes, ~5 km per hex near Durban.
 * North is UP (smaller r), East is RIGHT (larger q).
 */
const KZN_GAME_DATA = (() => {
  const HEX_SCALE_KM = 5;
  const COLS = 84;
  const ROWS = 120;

  // Calibration anchors:
  // Durban (Port Natal) (66,66) ~22 m; Hillcrest (59,63) ~35 km inland, ~680 m;
  // Pietermaritzburg (53,61) ~14 hexes inland, ~636 m.
  const DURBAN_POS = { q: 66, r: 66 };
  const HILLCREST_POS = { q: 59, r: 63 };
  const PMB_POS = { q: 53, r: 61 };
  const RICHARDS_BAY_POS = { q: 71, r: 46 };
  const EAST_LONDON_POS = { q: 60, r: 114 };
  const MOZ_PORT_POS = { q: 76, r: 12 };

  /* ---------- hex helpers (odd-r offset <-> cube) ---------- */
  function toCube(q, r) {
    const x = q - ((r - (r & 1)) >> 1);
    return { x, y: -x - r, z: r };
  }
  function fromCube(c) {
    return { q: c.x + ((c.z - (c.z & 1)) >> 1), r: c.z };
  }
  function cubeRound(fx, fy, fz) {
    let rx = Math.round(fx), ry = Math.round(fy), rz = Math.round(fz);
    const dx = Math.abs(rx - fx), dy = Math.abs(ry - fy), dz = Math.abs(rz - fz);
    if (dx > dy && dx > dz) rx = -ry - rz;
    else if (dy > dz) ry = -rx - rz;
    else rz = -rx - ry;
    return { x: rx, y: ry, z: rz };
  }
  function hexDistance(a, b) {
    const A = toCube(a.q, a.r), B = toCube(b.q, b.r);
    return Math.max(Math.abs(A.x - B.x), Math.abs(A.y - B.y), Math.abs(A.z - B.z));
  }
  function hexLine(a, b) {
    const A = toCube(a.q, a.r), B = toCube(b.q, b.r);
    const n = Math.max(1, hexDistance(a, b));
    const out = [];
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      out.push(fromCube(cubeRound(
        A.x + (B.x - A.x) * t + 1e-6,
        A.y + (B.y - A.y) * t + 1e-6,
        A.z + (B.z - A.z) * t - 2e-6
      )));
    }
    return out;
  }

  /* ---------- seasons & crops ---------- */
  const KZN_SEASONS = [
    { month: 0,  name: "Mid-Summer (Hot & Wet)",    rainFactor: 1.35, droughtRisk: false, summary: "Peak summer rainfall; rivers run high and sugar cane thrives." },
    { month: 1,  name: "Late Summer (Humid & Wet)", rainFactor: 1.30, droughtRisk: false, summary: "Warm coastal rains; strong growth for tropical & summer crops." },
    { month: 2,  name: "Early Autumn (Warm)",       rainFactor: 1.15, droughtRisk: false, summary: "Rains ease; good soil moisture for late-summer harvests." },
    { month: 3,  name: "Autumn (Mild & Clearing)",  rainFactor: 1.00, droughtRisk: false, summary: "Mild days; ideal for planting cool-season market vegetables." },
    { month: 4,  name: "Late Autumn (Dry Start)",   rainFactor: 0.85, droughtRisk: true,  summary: "Dry winter onset; river hexes and dams protect yields." },
    { month: 5,  name: "Early Winter (Dry & Cool)", rainFactor: 0.70, droughtRisk: true,  summary: "Low coastal rainfall; dams & catchments prevent dry-spell loss." },
    { month: 6,  name: "Mid-Winter (Dry & Sunny)",  rainFactor: 0.65, droughtRisk: true,  summary: "Driest KZN month; winter vegetables need river or dam water." },
    { month: 7,  name: "Late Winter (Dry Winds)",   rainFactor: 0.75, droughtRisk: true,  summary: "Dry berg winds; stored catchment water keeps farms productive." },
    { month: 8,  name: "Early Spring (First Rains)",rainFactor: 1.05, droughtRisk: false, summary: "Spring rains return; prime planting window for maize & cane." },
    { month: 9,  name: "Spring (Warm & Showery)",   rainFactor: 1.20, droughtRisk: false, summary: "Warmth and steady showers boost young shoots." },
    { month: 10, name: "Late Spring (Wet)",         rainFactor: 1.25, droughtRisk: false, summary: "Strong coastal rains; high fertility along river valleys." },
    { month: 11, name: "Early Summer (Hot & Rainy)",rainFactor: 1.35, droughtRisk: false, summary: "Hot summer rains; fast growth across Coastal Plain & Midlands." }
  ];

  // maxElev = highest elevation tier (see TIER_NAMES) where the crop grows well
  const CROPS = [
    { id: "sugarcane", name: "Sugarcane", icon: "🎋", idealPlantMonths: [8, 9, 10, 11], idealHarvestMonths: [4, 5, 6, 7], growthMonths: 8, baseYield: 38, waterNeed: "High", maxElev: 4,
      note: "Best planted Sep–Dec (spring rains) and harvested May–Aug in dry weather. Likes the warm, humid coast and low hills." },
    { id: "maize", name: "Maize (Mealies)", icon: "🌽", idealPlantMonths: [9, 10, 11], idealHarvestMonths: [2, 3, 4], growthMonths: 4, baseYield: 26, waterNeed: "Medium", maxElev: 5,
      note: "Best planted Oct–Dec for summer rain and harvested Mar–May in Autumn. Grows from the coast up into the Midlands." },
    { id: "market_veg", name: "Market Vegetables & Herbs", icon: "🥬", idealPlantMonths: [2, 3, 4, 5], idealHarvestMonths: [5, 6, 7, 8], growthMonths: 3, baseYield: 22, waterNeed: "Medium", maxElev: 5,
      note: "Thrives in mild KZN Autumn/Winter (plant Mar–Jun) when irrigated by rivers or dams." },
    { id: "subtropical_fruit", name: "Bananas & Subtropical Fruit", icon: "🍌", idealPlantMonths: [8, 9, 10], idealHarvestMonths: [1, 2, 3], growthMonths: 5, baseYield: 30, waterNeed: "High", maxElev: 3,
      note: "Loves the warm humid KZN coast; plant Sep–Nov and harvest Feb–Apr. Too cold higher up." }
  ];

  const TIER_NAMES = {
    0: "Deep Indian Ocean", 1: "Shallow Coastal Waters", 2: "Lower Coastal Plain (20–120 m)",
    3: "Upper Coastal Terrace (120–320 m)", 4: "Lower Escarpment / Valley of 1000 Hills (320–650 m)",
    5: "Upper Escarpment / Midlands (650–1,050 m)", 6: "Highland Foothills (1,050–1,450 m)",
    7: "Highland Plateau / Drakensberg (1,450 m +)"
  };

  /* ---------- Zulu communities (sprites on the map) ---------- */
  const ZULU_TRIBES = [
    {
      id: "zulu_royal_house", name: "Zulu Royal House & Amabutho", badge: "🛡️", accentColor: "#7c2d12", startQ: 54, startR: 42,
      observe: "Amabutho were age-regiments who served the king as soldiers and workers. Large cattle kraals stood at the heart of the royal homestead, because cattle were a sign of wealth.",
      movements: [
        { month: 0,   q: 54, r: 42, eraLabel: "1824 • kwaBulawayo (Shaka's Heartland)", summary: "Centred near the uMhlathuze / kwaBulawayo heartland as Port Natal traders arrive." },
        { month: 24,  q: 64, r: 54, eraLabel: "1826 • kwaDukuza & Lower Coast", summary: "Royal focus shifts southward toward kwaDukuza near the coastal plain and trade routes." },
        { month: 60,  q: 51, r: 39, eraLabel: "1829 • uMgungundlovu (Dingane's Capital)", summary: "Established in the eMakhosini / White Mfolozi basin north of the uThukela." },
        { month: 240, q: 53, r: 37, eraLabel: "1844–1878 • KwaNodwengu & oNdini", summary: "Centred around oNdini under Mpande and Cetshwayo as regional trade and frontier pressures grow." },
        { month: 672, q: 56, r: 40, eraLabel: "1880s–1920s • Post-1879 Resettlement", summary: "Following the 1879 war and subdivisions, communities regroup across northern KZN valleys." }
      ],
      questions: [
        { prompt: "Where was the Zulu royal settlement of kwaDukuza located relative to the uMhlathuze heartland in the mid-1820s?",
          options: ["Southward along the lower coastal/Thukela plain", "Far out in the Indian Ocean", "Across the Buffalo River near East London"],
          correctIndex: 0, points: 15, category: "compassAndTerrain",
          explanation: "Shaka moved the royal centre south to kwaDukuza (Stanger) during the 1820s." },
        { prompt: "Which major river lies between Port Natal (Durban) and the Zulu royal heartland around oNdini and uMgungundlovu?",
          options: ["The uThukela River", "The Buffalo River", "The Orange River"],
          correctIndex: 0, points: 15, category: "timelineAndEvents",
          explanation: "The uThukela River forms a major geographical boundary north of Durban toward the Zulu heartland." }
      ]
    },
    {
      id: "thukela_coastal_zulu", name: "Lower uThukela & Coastal Zulu", badge: "🌿", accentColor: "#14532d", startQ: 65, startR: 51,
      observe: "Families here grow maize, sorghum (amabele) and pumpkins and keep cattle. The uThukela floodplain gives rich soil, and the coast gives trade contact with ships.",
      movements: [
        { month: 0,   q: 65, r: 51, eraLabel: "1824 • Lower uThukela & Coast", summary: "Farming, cattle herding, and coastal exchange near the lower uThukela mouth." },
        { month: 168, q: 63, r: 53, eraLabel: "1838 • Thukela Frontier Shifts", summary: "Communities navigate frontier movements as Voortrekker wagons enter the interior." },
        { month: 432, q: 65, r: 58, eraLabel: "1860+ • Coastal Sugar & Trade Zone", summary: "Adapt to expanding coastal trade and sugarcane estates while maintaining mixed farming." },
        { month: 888, q: 64, r: 51, eraLabel: "1898–1920s • Lower Thukela Valleys", summary: "Settled along fertile river terraces and coastal ridges linking northern and central KZN." }
      ],
      questions: [
        { prompt: "Why were river valleys like the uThukela and uMngeni vital for coastal Zulu homesteads?",
          options: ["Fertile alluvial soil and reliable water for crops, grazing, and seasonal rain changes", "They blocked all rainfall from reaching the coast", "They prevented any contact with inland travelers"],
          correctIndex: 0, points: 15, category: "seasonalCropsAndCatchments",
          explanation: "River valleys provided fertile soil, water, and grazing across KZN's wet summer and dry winter seasons." }
      ]
    },
    {
      id: "umngeni_hills_zulu", name: "uMngeni & 1000 Hills Zulu", badge: "⛰️", accentColor: "#78350f", startQ: 57, startR: 63,
      observe: "Steep slopes are used for grazing cattle and goats, while fields are made on gentler ground near streams. Paths follow ridges because they stay drier than the valleys.",
      movements: [
        { month: 0,   q: 57, r: 63, eraLabel: "1824 • uMngeni & Escarpment Hills", summary: "Steep hills and river bends along the uMngeni between the coast and Midlands." },
        { month: 180, q: 54, r: 61, eraLabel: "1839 • Midlands & uMngeni Valley", summary: "Shifts slightly up-valley as inland routes connect Port Natal and Pietermaritzburg." },
        { month: 540, q: 59, r: 63, eraLabel: "1869 • Escarpment & Hillcrest Ridges", summary: "Active along elevated ridges and valleys overlooking the coastal plain." },
        { month: 960, q: 56, r: 65, eraLabel: "1904–1920s • Valley & Terrace Settlements", summary: "Balances hillside grazing and catchment water use near growing wagon and rail links." }
      ],
      questions: [
        { prompt: "How does elevation change as you travel inland from Durban (Port Natal) into the uMngeni / Midlands area?",
          options: ["Elevation rises steeply from the coastal plain up through hills/escarpment tiers", "Elevation drops below sea level all the way inland", "The land stays completely flat at 0 m"],
          correctIndex: 0, points: 15, category: "compassAndTerrain",
          explanation: "KZN slopes upward from the Indian Ocean coast through hills and escarpment ridges toward the interior." }
      ]
    },
    {
      id: "phongolo_northern_zulu", name: "Phongolo & Northern Frontier Clans", badge: "🏹", accentColor: "#312e81", startQ: 56, startR: 28,
      observe: "River floodplains give rich soil for crops, and trade paths run north toward Delagoa Bay, where goods such as ivory and cattle were exchanged.",
      movements: [
        { month: 0,   q: 56, r: 28, eraLabel: "1824 • uPhongolo River Basin", summary: "Northern river valley settlements linking interior grazing and northern trade paths." },
        { month: 300, q: 58, r: 25, eraLabel: "1849 • Northern Maputaland & Phongolo", summary: "Moves along northern river corridors amid regional diplomacy and trade." },
        { month: 780, q: 56, r: 30, eraLabel: "1889 • Northern KZN & Border Shifts", summary: "Adjusts along the northern frontier as colonial boundaries and coastal ports expand." }
      ],
      questions: [
        { prompt: "In 1898, which northern port became the capital of Portuguese East Africa (later Maputo in 1975)?",
          options: ["Lourenço Marques", "East London", "Port Elizabeth"],
          correctIndex: 0, points: 15, category: "timelineAndEvents",
          explanation: "Lourenço Marques became capital in 1898 (replacing the Island of Mozambique) and later became Maputo in 1975." }
      ]
    }
  ];

  /* ---------- named places (real KZN / regional geography) ---------- */
  // realKm = approximate real-world road distance from Durban (shown to learners)
  const LANDMARKS = {
    [`${MOZ_PORT_POS.q}_${MOZ_PORT_POS.r}`]: { name: "Delagoa Bay Port", dynamicPort: true, river: "Maputo River", explored: false, targetTown: "Lourenço Marques", fixedMeters: 15 },
    "58_10": { name: "Maputo River Basin", river: "Maputo River", explored: false },
    "24_8":  { name: "Lebombo Ridge", river: null, explored: false },
    "70_26": { name: "Kosi & Maputaland", river: "uPhongolo", explored: false },
    "52_28": { name: "Phongolo Valley", river: "uPhongolo", explored: false },
    [`${RICHARDS_BAY_POS.q}_${RICHARDS_BAY_POS.r}`]: { name: "Richards Bay", river: "uMhlathuze", explored: false, targetTown: "Richards Bay", fixedMeters: 15, realKm: 180 },
    "55_45": { name: "uMhlathuze Valley", river: "uMhlathuze", explored: false },
    "65_51": { name: "Lower uThukela", river: "uThukela", explored: false },
    "42_50": { name: "Upper uThukela", river: "uThukela", explored: false },
    "14_48": { name: "Drakensberg Amphitheatre", river: "uThukela", explored: false, fixedMeters: 1960 },
    "66_63": { name: "uMngeni Estuary", river: "uMngeni", explored: true, fixedMeters: 12 },
    "64_65": { name: "Berea Ridge", river: null, explored: true, fixedMeters: 115 },
    [`${DURBAN_POS.q}_${DURBAN_POS.r}`]: { name: "Durban (Port Natal)", river: "uMngeni", explored: true, targetTown: "Durban", fixedMeters: 22 },
    "62_64": { name: "Kloof Gorge", river: null, explored: false, fixedMeters: 440 },
    [`${HILLCREST_POS.q}_${HILLCREST_POS.r}`]: { name: "Hillcrest", river: null, explored: false, targetTown: "Hillcrest", fixedMeters: 680, realKm: 35 },
    "56_62": { name: "Valley of 1000 Hills", river: "uMngeni", explored: false, fixedMeters: 520 },
    [`${PMB_POS.q}_${PMB_POS.r}`]: { name: "Pietermaritzburg", river: "uMngeni", explored: false, targetTown: "Pietermaritzburg", fixedMeters: 636, realKm: 80 },
    "45_59": { name: "Howick Falls & Midmar", river: "uMngeni", explored: false, fixedMeters: 980 },
    "61_84": { name: "Port Shepstone", river: "uMzimkhulu", explored: false, targetTown: "Port Shepstone", fixedMeters: 25, realKm: 120 },
    "44_83": { name: "Ixopo Midlands", river: "uMzimkhulu", explored: false, fixedMeters: 860 },
    [`${EAST_LONDON_POS.q}_${EAST_LONDON_POS.r}`]: { name: "East London", river: "Buffalo River", explored: false, targetTown: "East London", fixedMeters: 45, realKm: 660 },
    "48_112": { name: "King William's Town", river: "Buffalo River", explored: false, fixedMeters: 390 }
  };

  /* ---------- coastline: runs SW from Maputo to East London ---------- */
  const COAST_ANCHORS = [
    [0, 80.5], [12, 76.8], [26, 71.8], [46, 71.8], [51, 70.6],
    [66, 66.8], [84, 61.8], [114, 60.8], [119, 60.5]
  ];
  function getCoastCol(r) {
    let base = COAST_ANCHORS[COAST_ANCHORS.length - 1][1];
    for (let i = 0; i < COAST_ANCHORS.length - 1; i++) {
      const [r0, q0] = COAST_ANCHORS[i], [r1, q1] = COAST_ANCHORS[i + 1];
      if (r >= r0 && r <= r1) { base = q0 + (q1 - q0) * ((r - r0) / (r1 - r0)); break; }
    }
    return base + Math.sin(r * 0.35) * 0.3 + Math.cos(r * 0.17) * 0.25;
  }

  function tierFromMeters(m) {
    if (m >= 1450) return 7;
    if (m >= 1050) return 6;
    if (m >= 650) return 5;
    if (m >= 320) return 4;
    if (m >= 120) return 3;
    return 2;
  }

  function computeTopography(q, r, lm) {
    const coastQ = getCoastCol(r);
    const distFromCoast = coastQ - q;
    const ridgeNoise = Math.sin(q * 0.22 + r * 0.16) * 0.45 + Math.cos(r * 0.14 - q * 0.12) * 0.35;

    // Named places are always land (their coastal position is part of the real geography)
    if (lm && typeof lm.fixedMeters === "number") {
      return { elev: tierFromMeters(lm.fixedMeters), meters: lm.fixedMeters, isOcean: false };
    }
    if (distFromCoast < -4.5) return { elev: 0, meters: 0, isOcean: true };
    if (distFromCoast < 0) return { elev: 1, meters: 0, isOcean: true };

    const eff = Math.max(0, distFromCoast + ridgeNoise);
    let meters;
    if (eff <= 4.0) meters = 20 + eff * 30;
    else if (eff <= 8.5) meters = 140 + (eff - 4.0) * 138;
    else if (eff <= 24.0) meters = 760 + (eff - 8.5) * 44.5;
    else meters = Math.min(1980, 1450 + (eff - 24.0) * 24);
    const roundedM = Math.max(15, Math.round(meters));
    return { elev: tierFromMeters(roundedM), meters: roundedM, isOcean: false };
  }

  /* ---------- rivers: waypoint polylines flowing West -> East to the coast ---------- */
  const RIVER_PATHS = [
    { name: "Maputo River",  pts: [[44, 8], [58, 10], [70, 12], [76, 12]] },
    { name: "uPhongolo",     pts: [[30, 27], [52, 28], [66, 26], [70, 26]] },
    { name: "uMhlathuze",    pts: [[32, 44], [55, 45], [66, 46], [71, 46]] },
    { name: "uThukela",      pts: [[14, 48], [28, 49], [42, 50], [55, 50], [65, 51], [70, 51]] },
    { name: "uMngeni",       pts: [[40, 58], [45, 59], [53, 61], [56, 62], [61, 62], [66, 63]] },
    { name: "uMzimkhulu",    pts: [[36, 82], [44, 83], [52, 83], [61, 84]] },
    { name: "Buffalo River", pts: [[34, 109], [48, 112], [60, 114]] }
  ];
  const RIVER_HEXES = {};
  RIVER_PATHS.forEach((rv) => {
    for (let i = 0; i < rv.pts.length - 1; i++) {
      hexLine({ q: rv.pts[i][0], r: rv.pts[i][1] }, { q: rv.pts[i + 1][0], r: rv.pts[i + 1][1] })
        .forEach((h) => { RIVER_HEXES[`${h.q}_${h.r}`] = rv.name; });
    }
  });

  const HEXES = [];
  for (let r = 0; r < ROWS; r++) {
    for (let q = 0; q < COLS; q++) {
      const key = `${q}_${r}`;
      const lm = LANDMARKS[key];
      const topo = computeTopography(q, r, lm);
      const river = lm && lm.river !== undefined ? lm.river : (topo.isOcean ? null : (RIVER_HEXES[key] || null));
      const defaultExplored = topo.isOcean || (Math.abs(q - DURBAN_POS.q) <= 2 && Math.abs(r - DURBAN_POS.r) <= 2);
      HEXES.push({
        id: `h_${q}_${r}`, q, r,
        name: (lm && lm.name) || `Sector (${q},${r})`,
        isNamedLandmark: Boolean(lm && lm.name),
        dynamicPort: Boolean(lm && lm.dynamicPort),
        elev: topo.elev, meters: topo.meters, isOcean: topo.isOcean,
        river,
        explored: lm && lm.explored !== undefined ? lm.explored || topo.isOcean : defaultExplored,
        town: null, townLevel: 0, dam: false,
        targetTown: (lm && lm.targetTown) || null,
        realKm: (lm && lm.realKm) || null
      });
    }
  }

  /* ---------- labour (with historical context) ---------- */
  const LABOUR_GROUPS = [
    { id: "family_coop", label: "Smallholder & Zulu Neighbour Co-op", wageCost: 12, yieldBonus: 1.0, wellbeingDelta: +4, minMonth: 0,
      desc: "Low cost, fair crop-sharing with local Zulu growers; boosts community trust." },
    { id: "indian_contract", label: "Indentured Indian Sugar & Market Crew (1860+)", wageCost: 22, yieldBonus: 1.3, wellbeingDelta: 0, minMonth: 432,
      desc: "From 1860, contract workers from India grew sugarcane & vegetables; strong harvest bonus." },
    { id: "mixed_public_works", label: "Combined Zulu & Indian Estate Teams (1860+)", wageCost: 30, yieldBonus: 1.5, wellbeingDelta: +2, minMonth: 432,
      desc: "High output with fair rations & housing; best yield along dam-fed rivers." },
    { id: "heavy_quota", label: "Overworked Long-Shift Quota", wageCost: 15, yieldBonus: 1.25, wellbeingDelta: -8, minMonth: 0,
      desc: "Cheap short-term harvest, but lowers social well-being and risks unrest." }
  ];

  /* ---------- trade corridors (route = waypoint hexes for the map line) ---------- */
  const CORRIDORS = [
    { id: "dbn_pmb", title: "Durban ↔ Pietermaritzburg Wagon Road (~67 km / ~14 hexes)", cost: 40, popBonus: 120, points: 25,
      requiresTowns: ["Durban", "Pietermaritzburg"], built: false,
      route: [[66, 66], [59, 63], [53, 61]] },
    { id: "pmb_jhb", title: "Pietermaritzburg ↔ Johannesburg / Pretoria Route", cost: 65, popBonus: 200, points: 35,
      requiresCorridor: "dbn_pmb", built: false,
      route: [[53, 61], [43, 52], [40, 45], [30, 38], [2, 22]] },
    { id: "dbn_el", title: "Durban ↔ Eastern Cape (East London) Coastal Road", cost: 55, popBonus: 160, points: 30,
      requiresTowns: ["Durban"], built: false,
      route: [[66, 66], [61, 84], [60, 114]] },
    { id: "dbn_moz", title: "Durban ↔ Richards Bay ↔ Mozambique Coastal Link", cost: 60, popBonus: 180, points: 35,
      requiresTowns: ["Durban"], built: false,
      route: [[66, 66], [70, 51], [71, 46], [70, 26], [76, 12]] }
  ];

  /* ---------- timeline cards ---------- */
  const TIMELINE_CARDS = [
    { minMonth: 0, tag: "1824 • Port Natal Trading Post",
      title: "Farewell & Fynn Settle at Port Natal",
      desc: "In 1824 British traders Francis Farewell and Henry Fynn set up a trading post on the Bay of Natal, with King Shaka's permission. Each hex is ~5 km across (Hillcrest to Durban is 35 km = 7 hexes). Far to the north, Portugal rules from the Island of Mozambique (capital 1507–1898).",
      effectText: "Active Rule: Establish Durban first (+20 pts). Inland roads locked until Durban is built.",
      blockRoads: true, cropMultiplier: 1.0,
      choices: [
        { label: "Build Durban Harbour Post (+15 Funds)", funds: 15, wellbeing: 3, points: 10 },
        { label: "Trade Peacefully with Zulu Envoys (+6 Well-being)", funds: 5, wellbeing: 6, points: 12 }
      ] },
    { minMonth: 168, tag: "1838 • Boer Trekkers & Pietermaritzburg",
      title: "Afrikaner Boers Found Pietermaritzburg",
      desc: "Voortrekker wagons climb the sloping escarpment onto the Midlands hills along the uMngeni River.",
      effectText: "Active Rule: Pietermaritzburg can now be founded inland on the escarpment.",
      blockRoads: false, cropMultiplier: 1.1,
      choices: [
        { label: "Survey Pietermaritzburg Plots (+120 Pop)", funds: -10, wellbeing: 2, pop: 120, points: 15 },
        { label: "Build Early Furrow & Catchment (+15 Water)", funds: -5, wellbeing: 4, water: 15, points: 15 }
      ] },
    { minMonth: 432, tag: "1860 • SS Truro & Sugar Estates",
      title: "Indentured Workers Arrive from India",
      desc: "In November 1860 the SS Truro lands the first indentured (contract) workers from India at Durban to grow sugarcane and market crops along KZN's coastal rivers. Their labour built the sugar industry, but conditions were often hard.",
      effectText: "Active Rule: Sugarcane & market crops gain +25% bonus on river and dam-fed hexes.",
      blockRoads: false, cropMultiplier: 1.1, waterBonusCrops: ["sugarcane", "market_veg"], waterBonus: 1.25,
      choices: [
        { label: "Provide Fair Rations & Gardens (+6 Well-being)", funds: -12, wellbeing: 6, points: 18 },
        { label: "Expand Coastal Sugar Mills (+25 Funds)", funds: 25, wellbeing: -2, points: 14 }
      ] },
    { minMonth: 660, tag: "1879 • Historical Conflict & KZN Weather",
      title: "Anglo-Zulu War Tensions & Summer Floods",
      desc: "In January 1879 British forces cross the uThukela into Zululand (Isandlwana, Ulundi). Conflict and heavy summer rains disrupt wagon transport.",
      effectText: "Active Rule: Road construction is paused during conflict/floods; dams store extra rainwater (+20 Water).",
      blockRoads: true, cropMultiplier: 1.2,
      choices: [
        { label: "Protect Town Supplies & Peace Talks (+5 Well-being)", funds: -15, wellbeing: 5, points: 20 },
        { label: "Store Floodwater in Catchments (+20 Water)", funds: 5, wellbeing: 2, water: 20, points: 18 }
      ] },
    { minMonth: 888, tag: "1898 • Lourenço Marques Capital Shift & Rand Trade",
      title: "Lourenço Marques (1898–1975) & Witwatersrand Links",
      desc: "In 1898 Lourenço Marques becomes capital of Portuguese East Africa (later Maputo in 1975), boosting coastal trade with Durban and the gold-rich Rand.",
      effectText: "Active Rule: Northern Mozambique corridor & Rand routes generate high town growth.",
      blockRoads: false, cropMultiplier: 1.2,
      choices: [
        { label: "Expand Durban–Lourenço Marques Steamship & Road Trade (+30 Funds)", funds: 30, wellbeing: 3, points: 22 },
        { label: "Link Eastern Cape Coastal Mail (+150 Pop)", funds: -10, wellbeing: 4, pop: 150, points: 18 }
      ] },
    { minMonth: 1164, tag: "Early 1920s • Modern KZN & Catchment Dams",
      title: "Growing Port Cities & Water Catchments (1920s)",
      desc: "Durban, Pietermaritzburg, East London, and Lourenço Marques anchor regional trade supported by river dams.",
      effectText: "Active Rule: Final era scoring bonus! Export your Teacher LAN JSON report.",
      blockRoads: false, cropMultiplier: 1.3,
      choices: [
        { label: "Invest in Municipal Waterworks & Schools (+8 Well-being)", funds: -20, wellbeing: 8, water: 20, points: 25 },
        { label: "Celebrate Centenary Harvest (+40 Crops)", funds: 15, wellbeing: 4, crops: 40, points: 25 }
      ] }
  ];

  return {
    HEX_SCALE_KM, COLS, ROWS,
    DURBAN_POS, HILLCREST_POS, PMB_POS, RICHARDS_BAY_POS, EAST_LONDON_POS, MOZ_PORT_POS,
    KZN_SEASONS, CROPS, TIER_NAMES, ZULU_TRIBES, HEXES, LABOUR_GROUPS, CORRIDORS, TIMELINE_CARDS,
    hexDistance, hexLine
  };
})();
