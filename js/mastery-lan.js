const LAN_QUEUE_KEY = "kzn_lan_mastery_queue_v1";

const KznMasteryLan = (() => {
  const state = {
    pointsByTab: { tab1: 0, tab2: 0, tab3: 0, tab4: 0 },
    masteredConcepts: new Set(),
    completedTasks: new Set()
  };

  function awardTask(taskId, tabKey, points, conceptLabel) {
    if (state.completedTasks.has(taskId)) return false;
    state.completedTasks.add(taskId);
    state.pointsByTab[tabKey] = (state.pointsByTab[tabKey] || 0) + points;
    if (conceptLabel) state.masteredConcepts.add(conceptLabel);
    updatePointsHud();
    persistSnapshot("task_completed");
    return true;
  }

  function getTotalPoints() {
    return Object.values(state.pointsByTab).reduce((a, b) => a + b, 0);
  }

  function getTabPoints(tabKey) {
    return state.pointsByTab[tabKey] || 0;
  }

  function updatePointsHud() {
    const el = document.getElementById("totalPointsDisplay");
    if (el) el.textContent = `${getTotalPoints()} pts`;
  }

  function buildTeacherPayload(eventType = "snapshot") {
    const learnerName = (document.getElementById("learnerNameInput")?.value || "Learner").trim();
    const classRoom = (document.getElementById("classRoomInput")?.value || "Grade 5").trim();
    const total = getTotalPoints();
    const maxPoints = 140;
    const masteryPercent = Math.min(100, Math.round((total / maxPoints) * 100));

    return {
      schemaVersion: "1.0-lan-offline",
      eventType,
      exportedAt: new Date().toISOString(),
      transport: "local_lan_offline_queue",
      learner: {
        name: learnerName,
        classRoom,
        curriculum: "CAPS Grade 5 Social Sciences (Geography & History)",
        region: "Durban to Richards Bay, KwaZulu-Natal"
      },
      masterySummary: {
        totalPoints: total,
        maxReferencePoints: maxPoints,
        masteryPercent,
        pointsByTab: { ...state.pointsByTab },
        masteredConcepts: Array.from(state.masteredConcepts),
        completedTaskCount: state.completedTasks.size
      }
    };
  }

  function persistSnapshot(eventType = "snapshot") {
    const payload = buildTeacherPayload(eventType);
    try {
      const existing = JSON.parse(localStorage.getItem(LAN_QUEUE_KEY) || "[]");
      existing.push(payload);
      localStorage.setItem(LAN_QUEUE_KEY, JSON.stringify(existing.slice(-200)));
    } catch (_) {
      // Ignore storage quota errors in restricted frames
    }
    return payload;
  }

  function getQueuedRecords() {
    try {
      return JSON.parse(localStorage.getItem(LAN_QUEUE_KEY) || "[]");
    } catch (_) {
      return [];
    }
  }

  return { awardTask, getTotalPoints, getTabPoints, updatePointsHud, buildTeacherPayload, persistSnapshot, getQueuedRecords };
})();