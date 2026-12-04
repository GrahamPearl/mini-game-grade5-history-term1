const LanMastery = (() => {
  const PROFILE_KEY = "kzn_game_learner_profile_v1";
  const QUEUE_KEY = "kzn_game_lan_sync_queue_v1";

  const mastery = {
    compassAndTerrain: 0,
    seasonalCropsAndCatchments: 0,
    townsAndCorridors: 0,
    timelineAndEvents: 0,
    completedTopics: []
  };

  const esc = (s) => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  function getProfile() {
    try {
      return JSON.parse(localStorage.getItem(PROFILE_KEY)) || { name: "", classSection: "" };
    } catch (_) {
      return { name: "", classSection: "" };
    }
  }

  function saveProfile(name, classSection) {
    const profile = {
      name: (name || "").trim(),
      classSection: (classSection || "").trim(),
      updatedAt: new Date().toISOString()
    };
    try { localStorage.setItem(PROFILE_KEY, JSON.stringify(profile)); } catch (_) {}
    renderSummary();
    return profile;
  }

  function record(category, points, topicLabel) {
    if (Object.prototype.hasOwnProperty.call(mastery, category)) {
      mastery[category] = Math.min(100, mastery[category] + points);
    }
    if (topicLabel && !mastery.completedTopics.includes(topicLabel)) {
      mastery.completedTopics.push(topicLabel);
    }
    renderSummary();
  }

  function getTotalScore() {
    return (
      mastery.compassAndTerrain +
      mastery.seasonalCropsAndCatchments +
      mastery.townsAndCorridors +
      mastery.timelineAndEvents
    );
  }

  function renderSummary() {
    const box = document.getElementById("masterySummaryBox");
    if (!box) return;
    const p = getProfile();
    box.innerHTML = `
      <strong>Learner:</strong> ${esc(p.name) || "Not entered"} (${esc(p.classSection) || "No class"})<br/>
      <strong>CAPS Mastery Score:</strong> ${getTotalScore()} / 400 pts<br/>
      • Compass &amp; Sloping Terrain: ${mastery.compassAndTerrain}/100<br/>
      • Seasonal Crops &amp; Water Catchments: ${mastery.seasonalCropsAndCatchments}/100<br/>
      • Towns &amp; Trade Corridors: ${mastery.townsAndCorridors}/100<br/>
      • 1824–1920s Historical Events: ${mastery.timelineAndEvents}/100
    `;
  }

  function buildJsonPayload(gameSnapshot, triggerType) {
    const profile = getProfile();
    return {
      schema: "caps-social-sciences-kzn-lan-v1",
      exportedAt: new Date().toISOString(),
      trigger: triggerType || "manual_export",
      learner: {
        name: profile.name || "Anonymous Learner",
        classSection: profile.classSection || "Unassigned"
      },
      masteryBreakdown: {
        totalScore: getTotalScore(),
        maxScore: 400,
        compassAndTerrain: mastery.compassAndTerrain,
        seasonalCropsAndCatchments: mastery.seasonalCropsAndCatchments,
        townsAndCorridors: mastery.townsAndCorridors,
        timelineAndEvents: mastery.timelineAndEvents,
        completedTopics: mastery.completedTopics
      },
      simulationState: gameSnapshot
    };
  }

  function saveOfflineSnapshot(triggerType, gameSnapshot) {
    const payload = buildJsonPayload(gameSnapshot, triggerType);
    try {
      const existing = JSON.parse(localStorage.getItem(QUEUE_KEY)) || [];
      existing.push(payload);
      localStorage.setItem(QUEUE_KEY, JSON.stringify(existing.slice(-50)));
    } catch (_) {}
    return payload;
  }

  function getQueueCount() {
    try {
      return (JSON.parse(localStorage.getItem(QUEUE_KEY)) || []).length;
    } catch (_) {
      return 0;
    }
  }

  function init() {
    const p = getProfile();
    const nameInput = document.getElementById("learnerNameInput");
    const classInput = document.getElementById("learnerClassInput");
    const saveBtn = document.getElementById("saveLearnerBtn");
    if (nameInput) nameInput.value = p.name || "";
    if (classInput) classInput.value = p.classSection || "";
    if (saveBtn) {
      saveBtn.addEventListener("click", () => {
        saveProfile(nameInput ? nameInput.value : "", classInput ? classInput.value : "");
      });
    }
    renderSummary();
  }

  return { init, record, getTotalScore, buildJsonPayload, saveOfflineSnapshot, getQueueCount };
})();
