const KznTab3CoastPeak = (() => {
  const STEPS = [
    {
      term: "COASTAL PLAIN",
      pos: [250, 222],
      prompt: "<strong>Step 1:</strong> Which landform is the <strong>LOW</strong> strip next to the sea?",
      checkId: "chk-step-1",
      checkText: "✅ Step 1: Coastal Plain (low land near sea)"
    },
    {
      term: "ESCARPMENT",
      pos: [425, 145],
      prompt: "<strong>Step 2:</strong> Which landform is the <strong>STEEP</strong> slope climbing inland?",
      checkId: "chk-step-2",
      checkText: "✅ Step 2: Escarpment (steep cliff slope)"
    },
    {
      term: "PLATEAU",
      pos: [645, 78],
      prompt: "<strong>Step 3:</strong> Which landform is the <strong>HIGH</strong>, wide inland surface at the top?",
      checkId: "chk-step-3",
      checkText: "✅ Step 3: Plateau (high inland tableland)"
    }
  ];

  let currentStep = 0;

  function renderStep() {
    const promptEl = document.getElementById("climbPrompt");
    const marker = document.getElementById("climberMarker");
    if (currentStep < STEPS.length) {
      const s = STEPS[currentStep];
      if (promptEl) promptEl.innerHTML = s.prompt;
      if (marker) marker.setAttribute("transform", `translate(${s.pos[0]}, ${s.pos[1]})`);
    } else {
      if (promptEl) promptEl.innerHTML = "<strong>Summit Reached!</strong> You climbed from Sea Level to the Plateau.";
      if (marker) marker.setAttribute("transform", "translate(700, 78)");
    }

    const badge = document.getElementById("tab3ScoreBadge");
    if (badge) {
      badge.textContent = `${currentStep} / 3 Steps • ${KznMasteryLan.getTabPoints("tab3")} pts`;
    }
  }

  function pickTerm(term) {
    const fb = document.getElementById("climbFeedback");
    if (currentStep >= STEPS.length) {
      if (fb) fb.textContent = "All 3 elevation steps completed!";
      return;
    }

    const expected = STEPS[currentStep];
    if (term === expected.term) {
      KznMasteryLan.awardTask(`tab3_step_${currentStep + 1}`, "tab3", 10, expected.term);
      const chk = document.getElementById(expected.checkId);
      if (chk) chk.textContent = expected.checkText;
      currentStep += 1;
      if (fb) fb.textContent = `Correct! ${expected.term} locked in (+10 pts).`;
      renderStep();
    } else if (fb) {
      fb.textContent = `Try again—check whether the landform is low, steep, or high.`;
    }
  }

  function init() {
    document.querySelectorAll(".climb-choice").forEach((btn) => {
      btn.addEventListener("click", () => pickTerm(btn.dataset.term));
    });
    renderStep();
  }

  return { init, renderStep };
})();