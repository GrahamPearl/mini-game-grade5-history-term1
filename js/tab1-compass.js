const KznTab1Compass = (() => {
  const FEATURE_DATA = {
    "indian-ocean": {
      title: "Indian Ocean Coast (East of Durban)",
      concept: "Eight Compass Directions & Oceans",
      bullets: [
        "Lies <strong>EAST</strong> of Durban and KwaZulu-Natal.",
        "Warm <strong>Agulhas Current</strong> brings warm water south.",
        "Supports fishing, trade routes, and coastal weather."
      ],
      artwork: `<svg viewBox="0 0 400 150"><rect width="400" height="150" fill="#0b6e99"/><path d="M0,95 Q100,75 200,95 T400,95 L400,150 L0,150 Z" fill="#29a3cc"/><text x="200" y="55" text-anchor="middle" fill="#fff" font-size="22" font-weight="bold">INDIAN OCEAN (EAST)</text></svg>`,
      quiz: {
        question: "Which compass direction is the Indian Ocean from Durban?",
        options: ["East (E)", "West (W)"],
        correct: 0
      }
    },
    "port-natal-lagoon": {
      title: "Pre-Urban Port Natal Lagoon",
      concept: "Safe Natural Harbour & Sandbar",
      bullets: [
        "Sheltered lagoon before modern city docks and cranes existed.",
        "Surrounded by <strong>mangroves</strong>, reed beds, and sandy banks.",
        "Ships crossed a shallow <strong>sandbar</strong> carefully at high tide."
      ],
      artwork: `<svg viewBox="0 0 400 150"><rect width="400" height="150" fill="#5d9c52"/><ellipse cx="180" cy="82" rx="115" ry="45" fill="#1d8db8"/><path d="M275,55 Q315,82 285,112" fill="none" stroke="#ebd488" stroke-width="8"/><text x="180" y="88" text-anchor="middle" fill="#fff" font-size="16" font-weight="bold">PORT NATAL LAGOON</text></svg>`,
      quiz: {
        question: "Before modern harbour walls, what did ships cross near the lagoon entrance?",
        options: ["A shallow sandbar", "A high mountain pass"],
        correct: 0
      }
    },
    "bluff-headland": {
      title: "The Bluff (Forest Headland)",
      concept: "Coastal Landforms & Shelter",
      bullets: [
        "Steep, tree-covered ridge protecting the southern side of the bay.",
        "Helped shelter boats from strong ocean swells.",
        "Covered in dense coastal bush in pre-urban times."
      ],
      artwork: `<svg viewBox="0 0 400 150"><rect width="400" height="150" fill="#87ceeb"/><path d="M0,150 L0,90 Q140,45 270,115 L400,115 L400,150 Z" fill="#3b7a38"/><rect x="0" y="125" width="400" height="25" fill="#1376a3"/></svg>`,
      quiz: {
        question: "How did the forested Bluff help boats near Port Natal?",
        options: ["Sheltered against ocean waves", "Blocked all sunlight forever"],
        correct: 0
      }
    },
    "uthukela-mouth": {
      title: "uThukela River Mouth (North Coast)",
      concept: "Rivers Meeting the Sea",
      bullets: [
        "Major river flowing from the interior to the <strong>Indian Ocean</strong>.",
        "Carries fresh water and silt down to the coast.",
        "Marks a key landmark north of Durban toward Richards Bay."
      ],
      artwork: `<svg viewBox="0 0 400 150"><rect width="400" height="150" fill="#63a355"/><path d="M0,70 Q150,78 270,75 L400,75" fill="none" stroke="#38bdf8" stroke-width="14"/><rect x="275" y="0" width="125" height="150" fill="#0e7490"/></svg>`,
      quiz: {
        question: "Where does a river mouth meet?",
        options: ["The sea or ocean", "A dry desert peak"],
        correct: 0
      }
    },
    "richards-bay": {
      title: "Richards Bay & Northern Coast",
      concept: "Northern KZN Coastal Lagoon",
      bullets: [
        "Northern coastal bay and wetland area along the KZN shoreline.",
        "Rich birdlife, estuaries, and coastal dunes.",
        "Shows how KZN's coastline continues north past Durban."
      ],
      artwork: `<svg viewBox="0 0 400 150"><rect width="400" height="150" fill="#4f9446"/><ellipse cx="190" cy="80" rx="100" ry="38" fill="#1c8bb5"/><rect x="285" y="0" width="115" height="150" fill="#0c6b91"/></svg>`,
      quiz: {
        question: "Richards Bay lies in which direction from Durban along the KZN coast?",
        options: ["North (N / NE)", "South (S / SW)"],
        correct: 0
      }
    },
    "whale-dolphin-zone": {
      title: "Indian Ocean Whales & Dolphins",
      concept: "KZN Marine Life",
      bullets: [
        "<strong>Humpback whales</strong> migrate past KZN waters.",
        "<strong>Bottlenose and spinner dolphins</strong> ride ocean swells near the coast.",
        "Healthy oceans and clean rivers protect coastal wildlife."
      ],
      artwork: `<svg viewBox="0 0 400 150"><rect width="400" height="150" fill="#085f87"/><path d="M70,92 Q130,45 195,88 Q230,105 265,86" fill="none" stroke="#e0f2fe" stroke-width="8" stroke-linecap="round"/><circle cx="315" cy="65" r="10" fill="#bae6fd"/></svg>`,
      quiz: {
        question: "Which sea mammals are commonly spotted off the KZN coast?",
        options: ["Whales and dolphins", "Penguins on icebergs"],
        correct: 0
      }
    },
    "british-1824": {
      title: "1824 British Arrivals at Port Natal",
      concept: "Historical Settlement (1824)",
      bullets: [
        "Early British traders and settlers arrived around <strong>Port Natal (1824)</strong>.",
        "Built simple timber and thatch shelters near the sheltered lagoon.",
        "Interacted with local Zulu leadership and coastal communities."
      ],
      artwork: `<svg viewBox="0 0 400 150"><rect width="400" height="150" fill="#78b366"/><polygon points="80,105 120,72 160,105" fill="#b45309"/><rect x="90" y="105" width="60" height="25" fill="#fde68a"/><rect x="240" y="0" width="160" height="150" fill="#1275a1"/></svg>`,
      quiz: {
        question: "Around which year did early British settlers establish a post at Port Natal?",
        options: ["1824", "1994"],
        correct: 0
      }
    },
    "indian-1860": {
      title: "1860 Indian Migrants (SS Truro)",
      concept: "Historical Arrival (1860)",
      bullets: [
        "In <strong>1860</strong>, the <em>SS Truro</em> brought Indian migrants to Natal.",
        "Many worked in sugar farming, market gardening, railways, and trades.",
        "Shaped KZN's food, music, language, and communities."
      ],
      artwork: `<svg viewBox="0 0 400 150"><rect width="400" height="150" fill="#0d6e9a"/><path d="M120,95 L250,95 L232,115 L138,115 Z" fill="#7c2d12"/><rect x="165" y="65" width="45" height="30" fill="#fff7ed"/><line x1="188" y1="35" x2="188" y2="65" stroke="#1e293b" stroke-width="3"/></svg>`,
      quiz: {
        question: "Which ship arrived in Natal in 1860 carrying Indian migrants?",
        options: ["SS Truro", "Titanic"],
        correct: 0
      }
    },
    "zulu-umuzi": {
      title: "Zulu Coastal Homesteads (Umuzi)",
      concept: "Zulu Communities Between Eastern Cape & Mozambique",
      bullets: [
        "Zulu communities lived across KZN between the <strong>Eastern Cape</strong> border and <strong>Mozambique</strong>.",
        "Traditional <strong>Umuzi</strong> homesteads had a central cattle enclosure (<em>isibaya</em>) and beehive/rounded huts.",
        "Farming, cattle herding, and coastal gathering supported daily life."
      ],
      artwork: `<svg viewBox="0 0 400 150"><rect width="400" height="150" fill="#6aa856"/><path d="M110,115 Q150,62 190,115 Z" fill="#d97706"/><path d="M210,115 Q245,70 280,115 Z" fill="#b45309"/><circle cx="195" cy="122" r="14" fill="none" stroke="#5c4033" stroke-width="3"/></svg>`,
      quiz: {
        question: "Where were Zulu communities established in Southern Africa?",
        options: ["Across KZN between the Eastern Cape and Mozambique", "Only in the Sahara Desert"],
        correct: 0
      }
    }
  };

  // Grid positions: x in [0..3], y in [0..3]
  const COORD_TO_SVG = {
    "0,0": [100, 68], "1,0": [300, 68], "2,0": [500, 68], "3,0": [700, 68],
    "0,1": [100, 202], "1,1": [300, 202], "2,1": [500, 202], "3,1": [700, 202],
    "0,2": [100, 338], "1,2": [300, 338], "2,2": [500, 338], "3,2": [700, 338],
    "0,3": [100, 472], "1,3": [300, 472], "2,3": [500, 472], "3,3": [700, 472]
  };

  let ship = { x: 3, y: 3 };
  let britishOffloaded = false;
  let indianOffloaded = false;

  function gridLabel(x, y) {
    const col = ["A", "B", "C", "D"][x] || "A";
    const row = ["1", "2", "3", "4"][y] || "1";
    return `${col}${row}`;
  }

  function renderShip() {
    const marker = document.getElementById("shipMarker");
    const pos = COORD_TO_SVG[`${ship.x},${ship.y}`] || [530, 395];
    if (marker) marker.setAttribute("transform", `translate(${pos[0]}, ${pos[1]})`);

    const coordEl = document.getElementById("shipCoordsText");
    if (coordEl) coordEl.textContent = gridLabel(ship.x, ship.y);

    const inLagoon = (ship.x === 2 && ship.y === 3);
    const bBtn = document.getElementById("offloadBritishBtn");
    const iBtn = document.getElementById("offloadIndianBtn");
    if (bBtn) bBtn.disabled = !inLagoon || britishOffloaded;
    if (iBtn) iBtn.disabled = !inLagoon || !britishOffloaded || indianOffloaded;

    const count = (britishOffloaded ? 1 : 0) + (indianOffloaded ? 1 : 0);
    const offEl = document.getElementById("offloadStatusText");
    if (offEl) offEl.textContent = `${count} / 2 Groups`;

    const pEl = document.getElementById("tab1PointsText");
    if (pEl) pEl.textContent = KznMasteryLan.getTabPoints("tab1");
  }

  function moveShip(dir) {
    const deltas = {
      N: [0, -1], S: [0, 1], W: [-1, 0], E: [1, 0],
      NW: [-1, -1], NE: [1, -1], SW: [-1, 1], SE: [1, 1]
    };
    const [dx, dy] = deltas[dir] || [0, 0];
    const nx = Math.max(0, Math.min(3, ship.x + dx));
    const ny = Math.max(0, Math.min(3, ship.y + dy));
    ship = { x: nx, y: ny };

    const fb = document.getElementById("voyageFeedback");
    const badge = document.getElementById("voyagePhaseBadge");
    if (ship.x === 2 && ship.y === 3) {
      KznMasteryLan.awardTask("tab1_reach_lagoon", "tab1", 15, "Safe Harbour Navigation");
      if (badge) badge.textContent = "Phase 2: Off-load";
      if (fb) fb.textContent = "Safe water inside Port Natal Lagoon! Use the Off-load buttons to welcome migrants.";
    } else if (fb) {
      fb.textContent = `Sailed ${dir} to grid ${gridLabel(ship.x, ship.y)}. Aim for grid C4 (Port Natal Lagoon) to off-load.`;
    }
    renderShip();
  }

  function offloadGroup(group) {
    const fb = document.getElementById("voyageFeedback");
    const badge = document.getElementById("voyagePhaseBadge");
    if (group === "british" && !britishOffloaded) {
      britishOffloaded = true;
      KznMasteryLan.awardTask("tab1_offload_british", "tab1", 15, "1824 British Settlement");
      if (fb) fb.textContent = "British settlers (1824) off-loaded near the sheltered lagoon. Next, off-load Indian migrants (1860).";
    } else if (group === "indian" && britishOffloaded && !indianOffloaded) {
      indianOffloaded = true;
      KznMasteryLan.awardTask("tab1_offload_indian", "tab1", 15, "1860 SS Truro Migrants");
      if (badge) badge.textContent = "Phase 3: Explore Coast";
      if (fb) fb.textContent = "Indian migrants (1860) off-loaded! Sail North (N / NE) to explore rivers, marine life, and Zulu Umuzi pins.";
    }
    renderShip();
  }

  function init() {
    document.querySelectorAll(".dir-btn").forEach((btn) => {
      btn.addEventListener("click", () => moveShip(btn.dataset.dir));
    });
    document.getElementById("offloadBritishBtn")?.addEventListener("click", () => offloadGroup("british"));
    document.getElementById("offloadIndianBtn")?.addEventListener("click", () => offloadGroup("indian"));

    document.querySelectorAll("[data-modal]").forEach((el) => {
      el.addEventListener("click", () => {
        const key = el.dataset.modal;
        const data = FEATURE_DATA[key];
        if (!data || typeof window.openFeatureModal !== "function") return;
        window.openFeatureModal(data, () => {
          KznMasteryLan.awardTask(`tab1_modal_${key}`, "tab1", 10, data.concept);
          renderShip();
        });
      });
    });

    renderShip();
  }

  return { init, renderShip, FEATURE_DATA };
})();