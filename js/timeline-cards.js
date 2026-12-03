const TimelineCardsManager = (() => {
  const START_YEAR = 1824;
  let turnMonths = 0;
  let lastCardIndex = -1;
  const answeredCards = new Set();

  function getTurnMonths() {
    return turnMonths;
  }

  function getCalendarInfo() {
    const year = START_YEAR + Math.floor(turnMonths / 12);
    const monthIndex = turnMonths % 12;
    const season = KZN_GAME_DATA.KZN_SEASONS[monthIndex];
    return { year, monthIndex, season };
  }

  function formatDate() {
    const months = [
      "January", "February", "March", "April", "May", "June",
      "July", "August", "September", "October", "November", "December"
    ];
    const { year, monthIndex } = getCalendarInfo();
    return `${months[monthIndex]} ${year}`;
  }

  function getActiveCardIndex() {
    let idx = 0;
    for (let i = 0; i < KZN_GAME_DATA.TIMELINE_CARDS.length; i++) {
      if (turnMonths >= KZN_GAME_DATA.TIMELINE_CARDS[i].minMonth) {
        idx = i;
      }
    }
    return idx;
  }

  function getActiveCard() {
    return KZN_GAME_DATA.TIMELINE_CARDS[getActiveCardIndex()];
  }

  function renderCard(onChoiceSelected) {
    const container = document.getElementById("activityCardContainer");
    const dateEl = document.getElementById("timelineDateDisplay");
    const slider = document.getElementById("timelineSlider");
    if (dateEl) dateEl.textContent = formatDate();
    if (slider) slider.value = String(turnMonths);
    if (!container) return;

    const cardIdx = getActiveCardIndex();
    const card = KZN_GAME_DATA.TIMELINE_CARDS[cardIdx];
    const isAnswered = answeredCards.has(cardIdx);

    if (cardIdx !== lastCardIndex) {
      lastCardIndex = cardIdx;
      LanMastery.record("timelineAndEvents", 5, `Reached ${card.title}`);
    }

    container.innerHTML = `
      <span class="card-tag">${card.tag}</span>
      <h3 style="margin:0.15rem 0 0.35rem;font-size:0.98rem;">${card.title}</h3>
      <p style="margin:0 0 0.45rem;font-size:0.81rem;">${card.desc}</p>
      <div style="font-size:0.76rem;padding:0.35rem 0.5rem;border-radius:4px;background:var(--bg-panel);border:1px solid var(--border-subtle);margin-bottom:0.5rem;">
        <strong>${card.effectText}</strong>
      </div>
      <div id="cardChoicesRow" style="display:flex;flex-direction:column;gap:0.4rem;"></div>
    `;

    const choicesRow = container.querySelector("#cardChoicesRow");
    card.choices.forEach((choice, cIdx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = cIdx === 0 ? "btn-primary" : "btn-secondary";
      btn.textContent = isAnswered ? `✓ Decision Recorded: ${choice.label}` : choice.label;
      btn.disabled = isAnswered;
      btn.addEventListener("click", () => {
        if (answeredCards.has(cardIdx)) return;
        answeredCards.add(cardIdx);
        LanMastery.record("timelineAndEvents", choice.points || 10, `${card.title}: ${choice.label}`);
        onChoiceSelected(choice, card);
        renderCard(onChoiceSelected);
      });
      choicesRow.appendChild(btn);
    });
  }

  function advanceMonths(delta, onTick) {
    turnMonths = Math.max(0, Math.min(1200, turnMonths + delta));
    onTick(delta);
  }

  function setTurnMonths(newMonths, onTick) {
    const clamped = Math.max(0, Math.min(1200, Number(newMonths) || 0));
    const delta = Math.max(1, clamped - turnMonths);
    turnMonths = clamped;
    onTick(delta);
  }

  function init(onTick) {
    const slider = document.getElementById("timelineSlider");
    if (slider) {
      slider.addEventListener("input", (e) => {
        setTurnMonths(e.target.value, onTick);
      });
    }
  }

  return {
    getTurnMonths,
    getCalendarInfo,
    formatDate,
    getActiveCard,
    renderCard,
    advanceMonths,
    setTurnMonths,
    init
  };
})();