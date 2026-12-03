const KznTab4RiverFlow = (() => {
  const RIVERS = {
    umngeni: {
      name: "uMngeni River",
      fact: "The <strong>uMngeni River</strong> flows past Midmar and Inanda dams before reaching the Indian Ocean north of Durban."
    },
    uthukela: {
      name: "uThukela River",
      fact: "The <strong>uThukela River</strong> is KZN's largest river system, fed by mountain tributaries before flowing to the Indian Ocean."
    },
    umhlathuze: {
      name: "uMhlathuze River",
      fact: "The <strong>uMhlathuze River</strong> flows through northern KZN toward the coastal estuary near Richards Bay."
    }
  };

  const TARGET_ORDER = ["SOURCE", "TRIBUTARY", "DAM", "MOUTH"];
  let selectedRiver = "umngeni";
  let placed = [];

  function renderSlots() {
    const slots = document.querySelectorAll("#riverSlots .river-slot");
    slots.forEach((slot, idx) => {
      if (placed[idx]) {
        slot.textContent = `${idx + 1}. ${placed[idx]} 💧`;
        slot.classList.add("filled");
      } else {
        slot.textContent = `${idx + 1}. [ ? ]`;
        slot.classList.remove("filled");
      }
    });

    const badge = document.getElementById("tab4ScoreBadge");
    if (badge) {
      badge.textContent = `${placed.length} / 4 Stages • ${KznMasteryLan.getTabPoints("tab4")} pts`;
    }
  }

  function chooseWord(word) {
    const fb = document.getElementById("riverFeedback");
    const nextIdx = placed.length;
    if (nextIdx >= TARGET_ORDER.length) return;

    if (word === TARGET_ORDER[nextIdx]) {
      placed.push(word);
      KznMasteryLan.awardTask(`tab4_${selectedRiver}_${word}`, "tab4", 5, `River Stage: ${word}`);
      renderSlots();
      if (placed.length === TARGET_ORDER.length && fb) {
        fb.textContent = `Complete! ${RIVERS[selectedRiver].name} flows cleanly from SOURCE to MOUTH.`;
      } else if (fb) {
        fb.textContent = `Good! Placed ${word}. Next stage: ${TARGET_ORDER[placed.length]}.`;
      }
    } else if (fb) {
      fb.textContent = `Expected ${TARGET_ORDER[nextIdx]} next—water moves downhill from SOURCE toward MOUTH.`;
    }
  }

  function selectRiver(key) {
    selectedRiver = key;
    placed = [];
    document.querySelectorAll(".river-pick").forEach((b) => {
      b.classList.toggle("active", b.dataset.river === key);
    });
    const promptEl = document.getElementById("riverPrompt");
    const factEl = document.getElementById("riverFactText");
    if (promptEl) {
      promptEl.innerHTML = `Build the flow of the <strong>${RIVERS[key].name}</strong> in order: <strong>SOURCE → TRIBUTARY → DAM → MOUTH</strong>.`;
    }
    if (factEl) factEl.innerHTML = RIVERS[key].fact;
    renderSlots();
  }

  function init() {
    document.querySelectorAll(".river-pick").forEach((btn) => {
      btn.addEventListener("click", () => selectRiver(btn.dataset.river));
    });
    document.querySelectorAll(".river-word-btn").forEach((btn) => {
      btn.addEventListener("click", () => chooseWord(btn.dataset.word));
    });
    document.getElementById("resetRiverBtn")?.addEventListener("click", () => {
      placed = [];
      renderSlots();
    });
    renderSlots();
  }

  return { init };
})();