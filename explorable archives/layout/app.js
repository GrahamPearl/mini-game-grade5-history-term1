/* =========================================================================
   APPLICATION ENGINE: MAP INTERACTION, TIMELINE SYNC & SOURCE INQUIRY
   ========================================================================= */
(function () {
  const state = {
    timelineIdx: 0,
    selectedSiteId: "port-natal",
    selectedPerspective: "zulu",
    discoveredArtifacts: new Set(),
    questionIdx: 0,
    answeredQuestions: new Map(),
    viewBox: { x: 0, y: 0, w: 820, h: 680 },
    isDragging: false,
    dragStart: { x: 0, y: 0 }
  };

  const FACTION_COLORS = {
    zulu: "#8b3a1e",
    british: "#2c5e4f",
    afrikaans: "#a67c1e",
    conflict: "#9e2a2b"
  };

  // DOM References
  const svgEl = document.getElementById("natal-map-svg");
  const viewportEl = document.getElementById("map-viewport");
  const sliderEl = document.getElementById("timeline-slider");

  function init() {
    renderMap();
    bindNavigationEvents();
    selectTimelineMilestone(0);
    renderQuestion();
  }

  /* -----------------------------------------------------------------------
     1. INTERACTIVE MAP RENDERING, PAN & ZOOM
     ----------------------------------------------------------------------- */
  function renderMap() {
    let html = NATAL_SVG.renderTerrainBase();

    NATAL_ARCHIVE.sites.forEach((site) => {
      const isSelected = site.id === state.selectedSiteId;
      const fill = FACTION_COLORS[site.faction] || "#8b3a1e";
      const radius = isSelected ? 13 : 9.5;

      html += `
        <g class="map-node" data-site-id="${site.id}" transform="translate(${site.x}, ${site.y})">
          ${isSelected ? `<circle r="21" fill="none" stroke="${fill}" stroke-width="2.5" opacity="0.65" />` : ""}
          <circle r="${radius}" fill="${fill}" stroke="#fffdf8" stroke-width="2.5" />
          <circle r="3.2" fill="#fffdf8" />
          <g class="hex-label" transform="translate(0, -17)">
            <rect x="-78" y="-13" width="156" height="17" rx="4" fill="var(--bg-panel)" stroke="var(--border-strong)" stroke-width="1" opacity="0.94" />
            <text text-anchor="middle" y="-1" font-size="10.5" font-weight="700" fill="var(--text-main)">
              ${site.name.split("(")[0].trim()}
            </text>
          </g>
        </g>
      `;
    });

    viewportEl.innerHTML = html;

    viewportEl.querySelectorAll(".map-node").forEach((node) => {
      node.addEventListener("click", (e) => {
        e.stopPropagation();
        selectSite(node.getAttribute("data-site-id"));
      });
    });
  }

  function updateViewBox() {
    const { x, y, w, h } = state.viewBox;
    svgEl.setAttribute("viewBox", `${x} ${y} ${w} ${h}`);
  }

  function zoomMap(factor) {
    const { x, y, w, h } = state.viewBox;
    const nw = Math.max(320, Math.min(820, w * factor));
    const nh = Math.max(265, Math.min(680, h * factor));
    state.viewBox = {
      x: x + (w - nw) / 2,
      y: y + (h - nh) / 2,
      w: nw,
      h: nh
    };
    updateViewBox();
  }

  /* -----------------------------------------------------------------------
     2. TIMELINE & SITE SELECTION
     ----------------------------------------------------------------------- */
  function selectTimelineMilestone(index) {
    state.timelineIdx = Math.max(0, Math.min(NATAL_ARCHIVE.timeline.length - 1, index));
    const item = NATAL_ARCHIVE.timeline[state.timelineIdx];
    sliderEl.value = state.timelineIdx;

    document.getElementById("timeline-year-label").textContent = item.year;
    document.getElementById("timeline-event-title").textContent = item.title;
    document.getElementById("timeline-step-count").textContent = `Milestone ${state.timelineIdx + 1} of ${NATAL_ARCHIVE.timeline.length}`;
    document.getElementById("hud-era").textContent = item.era;
    document.getElementById("hud-monarch").textContent = item.monarch;

    selectSite(item.siteId);
  }

  function selectSite(siteId) {
    state.selectedSiteId = siteId;
    const site = NATAL_ARCHIVE.sites.find((s) => s.id === siteId) || NATAL_ARCHIVE.sites[0];

    document.getElementById("loc-category-tag").textContent = site.category;
    document.getElementById("loc-title").textContent = site.name;
    document.getElementById("loc-coords").textContent = `${site.coords} • Active Era: ${site.activeYears}`;

    renderPerspective(site);
    renderArtifactsForSite(site);
    renderVisualPlate(site);
    renderMap();
  }

  function renderPerspective(site) {
    const pData = site.perspectives[state.selectedPerspective];
    document.getElementById("perspective-content").innerHTML = `
      <h3 class="font-archival" style="margin:0 0 0.45rem; font-size:0.98rem; color:var(--accent-primary);">${pData.heading}</h3>
      <p style="margin:0; font-size:0.86rem;">${pData.body}</p>
    `;
    document.getElementById("primary-quote-box").innerHTML = `
      “${pData.quote}”
      <footer>— ${pData.citation}</footer>
    `;
  }

  /* -----------------------------------------------------------------------
     3. ARTIFACT VAULT & VISUAL ARCHIVE
     ----------------------------------------------------------------------- */
  function renderArtifactsForSite(site) {
    const container = document.getElementById("artifact-list");
    const siteArtifacts = NATAL_ARCHIVE.artifacts.filter((a) => site.artifactIds.includes(a.id));

    container.innerHTML = siteArtifacts.map((art) => {
      const isDiscovered = state.discoveredArtifacts.has(art.id);
      return `
        <div class="corridor-item" style="flex-direction:column; align-items:stretch;">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem;">
            <strong>${art.title}</strong>
            <span class="card-tag" style="margin:0;">${art.year}</span>
          </div>
          <span class="text-muted-theme" style="font-size:0.76rem;">${art.origin} &bull; ${art.repository}</span>
          <p style="margin:0.35rem 0; font-size:0.82rem;">${art.summary}</p>
          <button type="button" class="${isDiscovered ? "btn-secondary" : "btn-primary"}" data-art-id="${art.id}">
            ${isDiscovered ? "Logged in Dossier (Inspect Again)" : "Examine & Log Artifact"}
          </button>
        </div>
      `;
    }).join("");

    container.querySelectorAll("button[data-art-id]").forEach((btn) => {
      btn.addEventListener("click", () => inspectArtifact(btn.getAttribute("data-art-id")));
    });
  }

  function inspectArtifact(artId) {
    const art = NATAL_ARCHIVE.artifacts.find((a) => a.id === artId);
    if (!art) return;

    state.discoveredArtifacts.add(art.id);
    const total = NATAL_ARCHIVE.artifacts.length;
    const count = state.discoveredArtifacts.size;
    document.getElementById("hud-artifacts").textContent = `${count} / ${total}`;
    document.getElementById("tab-art-count").textContent = count;

    const currentSite = NATAL_ARCHIVE.sites.find((s) => s.id === state.selectedSiteId);
    renderArtifactsForSite(currentSite);

    openModal(
      `Artifact Dossier: ${art.title}`,
      `
        <p><span class="card-tag">${art.year}</span> <strong>${art.origin}</strong></p>
        <p style="font-size:0.88rem;">${art.summary}</p>
        <div class="panel-sub" style="padding:0.65rem; font-size:0.82rem;">
          <strong>Archival Repository:</strong> ${art.repository}<br/>
          <strong>Historical Significance:</strong> Logged (${count} of ${total} artifacts discovered across KwaZulu-Natal).
        </div>
      `
    );
  }

  function renderVisualPlate(site) {
    document.getElementById("visual-caption-title").textContent = site.visualTitle;
    document.getElementById("visual-medium-badge").textContent = site.visualBadge;
    document.getElementById("visual-svg-stage").innerHTML = NATAL_SVG.getVisualPlate(site.visualId);
    document.getElementById("visual-historiography-note").textContent = site.visualNote;
  }

  /* -----------------------------------------------------------------------
     4. GRADE 10–12 SOURCE-BASED ANALYSIS QUIZ
     ----------------------------------------------------------------------- */
  function renderQuestion() {
    const q = NATAL_ARCHIVE.questions[state.questionIdx];
    const total = NATAL_ARCHIVE.questions.length;
    const savedAnswer = state.answeredQuestions.get(state.questionIdx);

    document.getElementById("inquiry-prompt").textContent = q.prompt;
    document.getElementById("inquiry-counter").textContent = `Question ${state.questionIdx + 1} of ${total}`;

    const optionsEl = document.getElementById("inquiry-options");
    optionsEl.innerHTML = q.options.map((opt, idx) => {
      const isChosen = savedAnswer === idx;
      return `
        <button type="button" class="labour-option ${isChosen ? "active" : ""}" data-opt-idx="${idx}">
          <span>${opt}</span>
        </button>
      `;
    }).join("");

    const feedbackEl = document.getElementById("inquiry-feedback");
    if (savedAnswer !== undefined) {
      const isCorrect = savedAnswer === q.correct;
      feedbackEl.hidden = false;
      feedbackEl.style.borderLeftColor = isCorrect ? "var(--success)" : "var(--danger)";
      feedbackEl.textContent = isCorrect ? q.explanation : `Not quite — review the archival sources and try again. Hint: ${q.explanation}`;
    } else {
      feedbackEl.hidden = true;
    }

    optionsEl.querySelectorAll("button").forEach((btn) => {
      btn.addEventListener("click", () => {
        const chosen = Number(btn.getAttribute("data-opt-idx"));
        state.answeredQuestions.set(state.questionIdx, chosen);
        updateQuizScore();
        renderQuestion();
      });
    });
  }

  function updateQuizScore() {
    let score = 0;
    NATAL_ARCHIVE.questions.forEach((q, idx) => {
      if (state.answeredQuestions.get(idx) === q.correct) score++;
    });
    document.getElementById("hud-score").textContent = `${score} / ${NATAL_ARCHIVE.questions.length}`;
  }

  /* -----------------------------------------------------------------------
     5. UI CONTROLS, MODALS & EVENT LISTENERS
     ----------------------------------------------------------------------- */
  function openModal(title, htmlBody) {
    document.getElementById("modal-title").textContent = title;
    document.getElementById("modal-body").innerHTML = htmlBody;
    document.getElementById("archive-modal").hidden = false;
  }

  function bindNavigationEvents() {
    // Timeline controls
    sliderEl.addEventListener("input", (e) => selectTimelineMilestone(Number(e.target.value)));
    document.getElementById("btn-prev-year").addEventListener("click", () => selectTimelineMilestone(state.timelineIdx - 1));
    document.getElementById("btn-next-year").addEventListener("click", () => selectTimelineMilestone(state.timelineIdx + 1));

    // Sub-tabs
    document.querySelectorAll(".sub-tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".sub-tab-btn").forEach((b) => b.classList.remove("active"));
        document.querySelectorAll(".sub-panel").forEach((p) => p.classList.remove("active"));
        btn.classList.add("active");
        document.getElementById(btn.getAttribute("data-tab")).classList.add("active");
      });
    });

    // Tri-perspective switcher
    document.querySelectorAll(".persp-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".persp-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.selectedPerspective = btn.getAttribute("data-persp");
        const site = NATAL_ARCHIVE.sites.find((s) => s.id === state.selectedSiteId);
        renderPerspective(site);
      });
    });

    // Map Compass & Zoom
    document.querySelectorAll("[data-pan]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const [dx, dy] = btn.getAttribute("data-pan").split(",").map(Number);
        state.viewBox.x = Math.max(-120, Math.min(260, state.viewBox.x - dx));
        state.viewBox.y = Math.max(-120, Math.min(240, state.viewBox.y - dy));
        updateViewBox();
      });
    });
    document.getElementById("btn-reset-view").addEventListener("click", () => {
      state.viewBox = { x: 0, y: 0, w: 820, h: 680 };
      updateViewBox();
    });
    document.getElementById("btn-zoom-in").addEventListener("click", () => zoomMap(0.82));
    document.getElementById("btn-zoom-out").addEventListener("click", () => zoomMap(1.22));

    // Drag-to-pan on SVG map
    svgEl.addEventListener("mousedown", (e) => {
      state.isDragging = true;
      state.dragStart = { x: e.clientX, y: e.clientY };
    });
    window.addEventListener("mousemove", (e) => {
      if (!state.isDragging) return;
      const scale = state.viewBox.w / svgEl.clientWidth;
      state.viewBox.x -= (e.clientX - state.dragStart.x) * scale;
      state.viewBox.y -= (e.clientY - state.dragStart.y) * scale;
      state.dragStart = { x: e.clientX, y: e.clientY };
      updateViewBox();
    });
    window.addEventListener("mouseup", () => { state.isDragging = false; });

    // Theme & Label toggles
    document.getElementById("btn-toggle-theme").addEventListener("click", (e) => {
      const html = document.documentElement;
      const next = html.getAttribute("data-theme") === "modern" ? "sepia" : "modern";
      html.setAttribute("data-theme", next);
      e.target.textContent = `Theme: ${next === "modern" ? "Modern" : "Sepia"}`;
    });
    document.getElementById("btn-toggle-labels").addEventListener("click", (e) => {
      const current = document.body.getAttribute("data-show-labels") === "true";
      document.body.setAttribute("data-show-labels", String(!current));
      e.target.textContent = `Labels: ${!current ? "ON" : "OFF"}`;
    });

    // Quiz navigation
    document.getElementById("btn-prev-q").addEventListener("click", () => {
      state.questionIdx = (state.questionIdx - 1 + NATAL_ARCHIVE.questions.length) % NATAL_ARCHIVE.questions.length;
      renderQuestion();
    });
    document.getElementById("btn-next-q").addEventListener("click", () => {
      state.questionIdx = (state.questionIdx + 1) % NATAL_ARCHIVE.questions.length;
      renderQuestion();
    });

    // Bibliography & Modal close
    document.getElementById("btn-open-sources").addEventListener("click", () => {
      const listHtml = NATAL_ARCHIVE.bibliography.map((b) => `
        <div class="panel-sub" style="padding:0.6rem; margin-bottom:0.5rem;">
          <strong style="font-size:0.86rem;">${b.title}</strong><br/>
          <span class="text-muted-theme" style="font-size:0.78rem;">${b.author} &bull; <em>${b.type}</em></span>
        </div>
      `).join("");
      openModal("Trusted Primary & Secondary Sources (1824–1839)", listHtml);
    });
    document.getElementById("btn-close-modal").addEventListener("click", () => {
      document.getElementById("archive-modal").hidden = true;
    });
  }

  init();
})();