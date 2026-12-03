const KznTab2GridPhoto = (() => {
  const CIRCLES = {
    c1: {
      id: "c1",
      label: "Circle ① • Grid C1 (North Coast)",
      clue: "Tap the photo that shows a wide coastal bay and calm northern KZN waters.",
      correctId: "bay",
      choices: [
        { id: "bay", title: "Northern Coastal Bay", svg: `<svg viewBox="0 0 120 80"><rect width="120" height="80" fill="#0ea5e9"/><path d="M0,55 Q60,35 120,55 L120,80 L0,80 Z" fill="#38bdf8"/><circle cx="92" cy="22" r="10" fill="#fde047"/></svg>` },
        { id: "river", title: "Winding River Valley", svg: `<svg viewBox="0 0 120 80"><rect width="120" height="80" fill="#65a30d"/><path d="M10,10 Q70,40 35,75" fill="none" stroke="#38bdf8" stroke-width="8"/></svg>` },
        { id: "cliff", title: "Steep Escarpment Slope", svg: `<svg viewBox="0 0 120 80"><rect width="120" height="80" fill="#bae6fd"/><polygon points="0,80 55,18 120,80" fill="#78716c"/></svg>` }
      ]
    },
    b2: {
      id: "b2",
      label: "Circle ② • Grid B2 (River Corridor)",
      clue: "Tap the photo showing a river flowing through green hills.",
      correctId: "river",
      choices: [
        { id: "river", title: "Winding River Valley", svg: `<svg viewBox="0 0 120 80"><rect width="120" height="80" fill="#65a30d"/><path d="M10,10 Q70,40 35,75" fill="none" stroke="#38bdf8" stroke-width="8"/></svg>` },
        { id: "bay", title: "Northern Coastal Bay", svg: `<svg viewBox="0 0 120 80"><rect width="120" height="80" fill="#0ea5e9"/><path d="M0,55 Q60,35 120,55 L120,80 L0,80 Z" fill="#38bdf8"/></svg>` },
        { id: "sand", title: "Coastal Sand Dunes", svg: `<svg viewBox="0 0 120 80"><rect width="120" height="80" fill="#7dd3fc"/><path d="M0,75 Q45,35 120,65 L120,80 L0,80 Z" fill="#eab308"/></svg>` }
      ]
    },
    c3: {
      id: "c3",
      label: "Circle ③ • Grid C3 (Sandy Coast & Surf)",
      clue: "Which photo matches sandy beaches and rolling surf along the coast?",
      correctId: "sand",
      choices: [
        { id: "sand", title: "Coastal Sand Dunes & Surf", svg: `<svg viewBox="0 0 120 80"><rect width="120" height="80" fill="#7dd3fc"/><rect x="0" y="55" width="120" height="25" fill="#0284c7"/><path d="M0,55 Q50,35 120,55 Z" fill="#facc15"/></svg>` },
        { id: "cliff", title: "Steep Escarpment Slope", svg: `<svg viewBox="0 0 120 80"><rect width="120" height="80" fill="#bae6fd"/><polygon points="0,80 55,18 120,80" fill="#78716c"/></svg>` },
        { id: "river", title: "Winding River Valley", svg: `<svg viewBox="0 0 120 80"><rect width="120" height="80" fill="#65a30d"/><path d="M10,10 Q70,40 35,75" fill="none" stroke="#38bdf8" stroke-width="8"/></svg>` }
      ]
    },
    a2: {
      id: "a2",
      label: "Circle ④ • Grid A2 (Inland Rise)",
      clue: "Which photo shows rising hills and slopes inland from the coast?",
      correctId: "cliff",
      choices: [
        { id: "cliff", title: "Steep Escarpment Slope", svg: `<svg viewBox="0 0 120 80"><rect width="120" height="80" fill="#bae6fd"/><polygon points="0,80 55,18 120,80" fill="#78716c"/></svg>` },
        { id: "bay", title: "Northern Coastal Bay", svg: `<svg viewBox="0 0 120 80"><rect width="120" height="80" fill="#0ea5e9"/><path d="M0,55 Q60,35 120,55 L120,80 L0,80 Z" fill="#38bdf8"/></svg>` },
        { id: "sand", title: "Coastal Sand Dunes & Surf", svg: `<svg viewBox="0 0 120 80"><rect width="120" height="80" fill="#7dd3fc"/><path d="M0,55 Q50,35 120,55 Z" fill="#facc15"/></svg>` }
      ]
    },
    b4: {
      id: "b4",
      label: "Circle ⑤ • Grid B4 (Low Coastal Plain)",
      clue: "Which photo shows flat green coastal land near sea level?",
      correctId: "plain",
      choices: [
        { id: "plain", title: "Low Coastal Plain", svg: `<svg viewBox="0 0 120 80"><rect width="120" height="80" fill="#bae6fd"/><rect x="0" y="48" width="120" height="32" fill="#4ade80"/></svg>` },
        { id: "cliff", title: "Steep Escarpment Slope", svg: `<svg viewBox="0 0 120 80"><rect width="120" height="80" fill="#bae6fd"/><polygon points="0,80 55,18 120,80" fill="#78716c"/></svg>` },
        { id: "bay", title: "Northern Coastal Bay", svg: `<svg viewBox="0 0 120 80"><rect width="120" height="80" fill="#0ea5e9"/><path d="M0,55 Q60,35 120,55 L120,80 L0,80 Z" fill="#38bdf8"/></svg>` }
      ]
    }
  };

  let activeCircleId = "c1";
  const matchedSet = new Set();

  function renderChoices() {
    const circle = CIRCLES[activeCircleId];
    const promptEl = document.getElementById("circlePrompt");
    const gridEl = document.getElementById("photoChoicesGrid");
    if (!circle || !gridEl) return;

    if (promptEl) {
      promptEl.innerHTML = `<strong>${circle.label}:</strong> ${circle.clue}`;
    }

    gridEl.innerHTML = "";
    circle.choices.forEach((choice) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "photo-choice-card";
      btn.innerHTML = `<span class="choice-thumb">${choice.svg}</span><span class="map-label">${choice.title}</span>`;
      btn.addEventListener("click", () => handleChoice(circle, choice.id));
      gridEl.appendChild(btn);
    });
  }

  function handleChoice(circle, chosenId) {
    const fb = document.getElementById("circleFeedback");
    if (chosenId === circle.correctId) {
      matchedSet.add(circle.id);
      document.getElementById(`circle-${circle.id}`)?.classList.add("matched");
      KznMasteryLan.awardTask(`tab2_circle_${circle.id}`, "tab2", 10, `Map Photo Circle ${circle.label}`);
      if (fb) fb.textContent = `Matched ${circle.label}! +10 mastery points.`;
      updateBadge();
    } else if (fb) {
      fb.textContent = `Not that photo for ${circle.label}—look at the shape and landscape clue and try again.`;
    }
  }

  function updateBadge() {
    const badge = document.getElementById("tab2ScoreBadge");
    if (badge) {
      badge.textContent = `${matchedSet.size} / 5 Matched • ${KznMasteryLan.getTabPoints("tab2")} pts`;
    }
  }

  function init() {
    document.querySelectorAll(".photo-circle").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCircleId = btn.dataset.circle;
        renderChoices();
      });
    });
    renderChoices();
    updateBadge();
  }

  return { init, updateBadge };
})();