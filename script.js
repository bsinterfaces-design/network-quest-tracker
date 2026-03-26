(() => {
  const STORAGE_KEY = "networkQuestProgress.v2";
  const LEGACY_KEYS = ["networkQuestProgress.v1"];
  const roadmapData = Array.isArray(window.ROADMAP_DATA) ? window.ROADMAP_DATA : [];

  const ui = {
    root: document.getElementById("roadmap"),
    tasksDone: document.getElementById("tasks-done"),
    completionRate: document.getElementById("completion-rate"),
    xpEarned: document.getElementById("xp-earned"),
    bonusEarned: document.getElementById("bonus-earned"),
    currentLevel: document.getElementById("current-level"),
    nextLevel: document.getElementById("next-level"),
    xpProgressFill: document.getElementById("xp-progress-fill"),
    xpProgressBar: document.getElementById("xp-progressbar"),
    resetButton: document.getElementById("reset-progress"),
    hideFinishedButton: document.getElementById("collapse-all"),
    hideDoneButton: document.getElementById("toggle-done"),
    jumpNextButton: document.getElementById("jump-next"),
    searchInput: document.getElementById("search-input"),
    filterSummary: document.getElementById("filter-summary"),
  };

  const fallbackLevels = [
    { number: 1, title: "Cable Goblin", xp: 0 },
    { number: 2, title: "Packet Peasant", xp: 150 },
    { number: 3, title: "IP Survivor", xp: 350 },
    { number: 4, title: "Router Goblin", xp: 650 },
    { number: 5, title: "Network Apprentice", xp: 1000 },
    { number: 6, title: "Subnet Demon", xp: 1400 },
    { number: 7, title: "DNS Warlock", xp: 1800 },
    { number: 8, title: "Traffic Wizard", xp: 2300 },
  ];

  const state = loadState();
  const levelTable = extractLevels(roadmapData);
  const sectionRegistry = [];
  const xpByTaskId = new Map();

  let hideFinished = Boolean(state.ui.hideFinishedSections);
  let hideDoneTasks = Boolean(state.ui.hideDoneTasks);
  let searchQuery = String(state.ui.search || "");

  if (!roadmapData.length || !ui.root) {
    if (ui.root) {
      ui.root.innerHTML = "<p class=\"text-row\">Could not load roadmap data.</p>";
    }
    return;
  }

  if (ui.searchInput) {
    ui.searchInput.value = searchQuery;
  }

  renderAll();
  bindEvents();
  refreshUI();

  function renderAll() {
    sectionRegistry.length = 0;
    xpByTaskId.clear();
    ui.root.innerHTML = "";

    roadmapData.forEach((section, sectionIndex) => {
      const card = document.createElement("article");
      card.className = "section-card";

      const head = document.createElement("header");
      head.className = "section-head";

      const mainRow = document.createElement("div");
      mainRow.className = "section-main";

      const title = document.createElement("h2");
      title.className = "section-title";
      title.textContent = section.title;

      const metaWrap = document.createElement("div");
      metaWrap.className = "section-meta-wrap";

      const meta = document.createElement("p");
      meta.className = "section-meta";
      meta.textContent = "0/0 tasks";

      const miniTrack = document.createElement("div");
      miniTrack.className = "section-mini-track";

      const miniFill = document.createElement("div");
      miniFill.className = "section-mini-fill";
      miniTrack.appendChild(miniFill);

      metaWrap.append(meta, miniTrack);
      mainRow.append(title, metaWrap);

      const controls = document.createElement("div");
      controls.className = "section-controls";

      const toggleButton = document.createElement("button");
      toggleButton.type = "button";
      toggleButton.className = "section-toggle";
      toggleButton.textContent = "Collapse";

      controls.appendChild(toggleButton);
      head.append(mainRow, controls);

      const body = document.createElement("div");
      body.className = "section-body";

      const rows = [];
      const taskIds = [];

      section.items.forEach((item, itemIndex) => {
        if (item.type === "task") {
          const taskId = `s${sectionIndex}-t${itemIndex}`;
          taskIds.push(taskId);
          xpByTaskId.set(taskId, Number(item.xp) || 0);

          const taskRow = createTaskRow(item, taskId);
          rows.push(taskRow);
          body.appendChild(taskRow.element);
          return;
        }

        if (item.type === "bullet") {
          const bulletRow = createBulletRow(item);
          rows.push(bulletRow);
          body.appendChild(bulletRow.element);
          return;
        }

        if (item.type === "text") {
          const textRow = createTextRow(item.text);
          rows.push(textRow);
          body.appendChild(textRow.element);
        }
      });

      card.append(head, body);
      ui.root.appendChild(card);

      const entry = {
        index: sectionIndex,
        card,
        body,
        meta,
        miniFill,
        toggleButton,
        rows,
        taskIds,
        completeBonus: Number(section.completeBonus) || 0,
      };

      toggleButton.addEventListener("click", () => {
        const collapsed = !card.classList.contains("collapsed");
        setSectionCollapsed(entry, collapsed);
        persistUiState();
      });

      const shouldCollapse = Boolean(state.ui.collapsedSections[String(sectionIndex)]);
      setSectionCollapsed(entry, shouldCollapse);

      sectionRegistry.push(entry);
    });
  }

  function createTaskRow(item, taskId) {
    const row = document.createElement("div");
    row.className = "task-row";
    row.style.setProperty("--indent", String(Number(item.indent) || 0));

    const label = document.createElement("label");
    label.className = "task-label";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.dataset.taskId = taskId;
    checkbox.checked = Boolean(state.tasks[taskId]);

    const text = document.createElement("span");
    text.className = "task-text";
    text.innerHTML = formatInline(item.text);

    label.append(checkbox, text);

    const xpValue = Number(item.xp) || 0;
    if (xpValue > 0) {
      const xp = document.createElement("span");
      xp.className = "task-xp";
      xp.textContent = `+${xpValue} XP`;
      label.appendChild(xp);
    }

    row.appendChild(label);

    const searchParts = [item.text];

    if (Array.isArray(item.details) && item.details.length) {
      const details = document.createElement("ul");
      details.className = "task-details";
      details.style.setProperty("--indent", String(Number(item.indent) || 0));

      item.details.forEach((detail) => {
        searchParts.push(detail);
        const li = document.createElement("li");
        li.innerHTML = formatInline(detail);
        details.appendChild(li);
      });

      row.appendChild(details);
    }

    row.classList.toggle("done", checkbox.checked);
    checkbox.addEventListener("change", onTaskToggle);

    return {
      element: row,
      searchText: normalizeSearch(searchParts.join(" ")),
      isTask: true,
      taskId,
    };
  }

  function createBulletRow(item) {
    const row = document.createElement("div");
    row.className = "bullet-row";
    row.style.setProperty("--indent", String(Number(item.indent) || 0));
    row.innerHTML = formatInline(item.text);

    return {
      element: row,
      searchText: normalizeSearch(item.text),
      isTask: false,
      taskId: "",
    };
  }

  function createTextRow(text) {
    if (text.trim() === "---") {
      return {
        element: document.createElement("hr"),
        searchText: "",
        isTask: false,
        taskId: "",
      };
    }

    const row = document.createElement("p");
    row.className = "text-row";
    row.innerHTML = formatInline(text);

    return {
      element: row,
      searchText: normalizeSearch(text),
      isTask: false,
      taskId: "",
    };
  }

  function bindEvents() {
    ui.resetButton?.addEventListener("click", () => {
      const ok = window.confirm("Reset all saved checklist progress?");
      if (!ok) {
        return;
      }

      state.tasks = {};
      saveState();

      document.querySelectorAll("input[data-task-id]").forEach((checkbox) => {
        checkbox.checked = false;
        checkbox.closest(".task-row")?.classList.remove("done");
      });

      refreshUI();
    });

    ui.hideFinishedButton?.addEventListener("click", () => {
      hideFinished = !hideFinished;
      persistUiState();
      refreshSections();
      updateActionLabels();
    });

    ui.hideDoneButton?.addEventListener("click", () => {
      hideDoneTasks = !hideDoneTasks;
      persistUiState();
      refreshSections();
      updateActionLabels();
    });

    ui.jumpNextButton?.addEventListener("click", jumpToNextTask);

    ui.searchInput?.addEventListener("input", () => {
      searchQuery = ui.searchInput.value || "";
      persistUiState();
      refreshSections();
    });

    ui.searchInput?.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && ui.searchInput.value) {
        ui.searchInput.value = "";
        searchQuery = "";
        persistUiState();
        refreshSections();
      }
    });

    updateActionLabels();
  }

  function onTaskToggle(event) {
    const checkbox = event.currentTarget;
    const taskId = checkbox.dataset.taskId;

    if (!taskId) {
      return;
    }

    if (checkbox.checked) {
      state.tasks[taskId] = true;
    } else {
      delete state.tasks[taskId];
    }

    checkbox.closest(".task-row")?.classList.toggle("done", checkbox.checked);
    saveState();
    refreshUI();
  }

  function refreshUI() {
    const stats = computeStats();

    ui.tasksDone.textContent = `${stats.completedTasks} / ${stats.totalTasks}`;
    ui.completionRate.textContent = `${stats.completionPercent}%`;
    ui.xpEarned.textContent = String(stats.taskXp + stats.bonusXp);
    ui.bonusEarned.textContent = String(stats.bonusXp);

    applyLevelStats(stats.taskXp + stats.bonusXp);
    refreshSections();
  }

  function refreshSections() {
    const query = normalizeSearch(searchQuery);
    let visibleSections = 0;
    let visibleOpenTasks = 0;

    sectionRegistry.forEach((section) => {
      const total = section.taskIds.length;
      const done = section.taskIds.reduce((count, taskId) => count + (state.tasks[taskId] ? 1 : 0), 0);

      section.meta.textContent = `${done}/${total} tasks`;
      const progress = total ? Math.round((done / total) * 100) : 0;
      section.miniFill.style.width = `${progress}%`;

      let visibleRows = 0;

      section.rows.forEach((row) => {
        const matchesQuery = !query || row.searchText.includes(query);
        const hiddenByDoneFilter = hideDoneTasks && row.isTask && Boolean(state.tasks[row.taskId]);
        const show = matchesQuery && !hiddenByDoneFilter;

        row.element.style.display = show ? "" : "none";

        if (show) {
          visibleRows += 1;
          if (row.isTask && !state.tasks[row.taskId]) {
            visibleOpenTasks += 1;
          }
        }
      });

      const complete = total > 0 && done === total;
      section.card.classList.toggle("finished", complete);

      const hiddenByFinished = hideFinished && complete;
      const hiddenByFilter = visibleRows === 0;
      const hidden = hiddenByFinished || hiddenByFilter;

      section.card.style.display = hidden ? "none" : "";
      if (!hidden) {
        visibleSections += 1;
      }
    });

    updateFilterSummary({
      query,
      visibleSections,
      visibleOpenTasks,
      totalSections: sectionRegistry.length,
    });
  }

  function computeStats() {
    let totalTasks = 0;
    let completedTasks = 0;
    let taskXp = 0;
    let bonusXp = 0;

    sectionRegistry.forEach((section) => {
      totalTasks += section.taskIds.length;

      const doneInSection = section.taskIds.reduce((count, taskId) => {
        if (!state.tasks[taskId]) {
          return count;
        }

        taskXp += xpByTaskId.get(taskId) || 0;
        completedTasks += 1;
        return count + 1;
      }, 0);

      if (section.taskIds.length > 0 && doneInSection === section.taskIds.length) {
        bonusXp += section.completeBonus;
      }
    });

    const completionPercent = totalTasks ? Math.round((completedTasks / totalTasks) * 100) : 0;

    return {
      totalTasks,
      completedTasks,
      completionPercent,
      taskXp,
      bonusXp,
    };
  }

  function applyLevelStats(totalXp) {
    const levels = levelTable.length ? levelTable : fallbackLevels;
    let current = levels[0];
    let next = null;

    for (let i = 0; i < levels.length; i += 1) {
      if (totalXp >= levels[i].xp) {
        current = levels[i];
      } else {
        next = levels[i];
        break;
      }
    }

    if (!next) {
      const last = levels[levels.length - 1];
      ui.currentLevel.textContent = `Level ${last.number}: ${last.title}`;
      ui.nextLevel.textContent = "Max level reached";
      ui.xpProgressFill.style.width = "100%";
      ui.xpProgressBar.setAttribute("aria-valuenow", "100");
      return;
    }

    const span = Math.max(next.xp - current.xp, 1);
    const progress = Math.min(100, Math.max(0, Math.round(((totalXp - current.xp) / span) * 100)));

    ui.currentLevel.textContent = `Level ${current.number}: ${current.title}`;
    ui.nextLevel.textContent = `Next: Level ${next.number} at ${next.xp} XP`;
    ui.xpProgressFill.style.width = `${progress}%`;
    ui.xpProgressBar.setAttribute("aria-valuenow", String(progress));
  }

  function updateFilterSummary({ query, visibleSections, visibleOpenTasks, totalSections }) {
    if (!ui.filterSummary) {
      return;
    }

    if (!visibleSections) {
      ui.filterSummary.textContent = "No sections match the current filters.";
      return;
    }

    const pieces = [`${visibleSections}/${totalSections} sections visible`];
    pieces.push(`${visibleOpenTasks} open tasks shown`);

    if (query) {
      pieces.push(`filter: "${searchQuery.trim()}"`);
    }

    ui.filterSummary.textContent = pieces.join(" - ");
  }

  function updateActionLabels() {
    if (ui.hideFinishedButton) {
      ui.hideFinishedButton.textContent = hideFinished ? "Show finished sections" : "Hide finished sections";
    }

    if (ui.hideDoneButton) {
      ui.hideDoneButton.textContent = hideDoneTasks ? "Show done tasks" : "Hide done tasks";
    }
  }

  function jumpToNextTask() {
    const checkboxes = Array.from(document.querySelectorAll("input[data-task-id]"));
    const nextVisible = checkboxes.find((checkbox) => !checkbox.checked && checkbox.offsetParent !== null);

    if (nextVisible) {
      nextVisible.scrollIntoView({ behavior: "smooth", block: "center" });
      nextVisible.focus({ preventScroll: true });
      return;
    }

    const firstHiddenUnchecked = checkboxes.find((checkbox) => !checkbox.checked);
    if (!firstHiddenUnchecked) {
      if (ui.filterSummary) {
        ui.filterSummary.textContent = "All tasks complete. Nice run.";
      }
      return;
    }

    const sectionCard = firstHiddenUnchecked.closest(".section-card");
    const entry = sectionRegistry.find((section) => section.card === sectionCard);
    if (entry && entry.card.classList.contains("collapsed")) {
      setSectionCollapsed(entry, false);
      persistUiState();
    }

    if (hideFinished || hideDoneTasks || searchQuery) {
      hideFinished = false;
      hideDoneTasks = false;
      searchQuery = "";
      if (ui.searchInput) {
        ui.searchInput.value = "";
      }
      persistUiState();
      updateActionLabels();
      refreshSections();
    }

    firstHiddenUnchecked.scrollIntoView({ behavior: "smooth", block: "center" });
    firstHiddenUnchecked.focus({ preventScroll: true });
  }

  function setSectionCollapsed(entry, collapsed) {
    entry.card.classList.toggle("collapsed", collapsed);
    entry.toggleButton.textContent = collapsed ? "Expand" : "Collapse";
    entry.toggleButton.setAttribute("aria-expanded", String(!collapsed));

    if (collapsed) {
      state.ui.collapsedSections[String(entry.index)] = true;
    } else {
      delete state.ui.collapsedSections[String(entry.index)];
    }
  }

  function persistUiState() {
    state.ui.hideFinishedSections = hideFinished;
    state.ui.hideDoneTasks = hideDoneTasks;
    state.ui.search = searchQuery;
    saveState();
  }

  function extractLevels(sections) {
    const levelSection = sections.find((section) => section.title.trim().toLowerCase() === "levels");
    if (!levelSection) {
      return [];
    }

    return levelSection.items
      .filter((item) => item.type === "task")
      .map((item) => parseLevel(item.text))
      .filter(Boolean)
      .sort((a, b) => a.xp - b.xp);
  }

  function parseLevel(text) {
    const plain = stripMarkdown(text).replace(/[\u2013\u2014]/g, "-");
    const match = plain.match(/Level\s*(\d+)\s*[-:]?\s*(.*?)\s*(?:->|\u2192)\s*(\d+)\s*XP/i);

    if (!match) {
      return null;
    }

    return {
      number: Number(match[1]),
      title: match[2].trim(),
      xp: Number(match[3]),
    };
  }

  function loadState() {
    const keys = [STORAGE_KEY, ...LEGACY_KEYS];

    for (let i = 0; i < keys.length; i += 1) {
      const raw = safeStorageGet(keys[i]);
      if (!raw) {
        continue;
      }

      try {
        const parsed = JSON.parse(raw);
        return normalizeState(parsed);
      } catch {
        continue;
      }
    }

    return normalizeState(null);
  }

  function normalizeState(raw) {
    const tasks = {};
    if (raw && typeof raw === "object" && raw.tasks && typeof raw.tasks === "object") {
      Object.keys(raw.tasks).forEach((key) => {
        if (raw.tasks[key]) {
          tasks[key] = true;
        }
      });
    }

    const uiState = raw && typeof raw === "object" && raw.ui && typeof raw.ui === "object" ? raw.ui : {};
    const collapsedSections = {};

    if (uiState.collapsedSections && typeof uiState.collapsedSections === "object") {
      Object.keys(uiState.collapsedSections).forEach((key) => {
        if (uiState.collapsedSections[key]) {
          collapsedSections[key] = true;
        }
      });
    }

    return {
      tasks,
      ui: {
        hideFinishedSections: Boolean(uiState.hideFinishedSections),
        hideDoneTasks: Boolean(uiState.hideDoneTasks),
        search: typeof uiState.search === "string" ? uiState.search : "",
        collapsedSections,
      },
    };
  }

  function saveState() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage failures (for example if storage is blocked).
    }
  }

  function safeStorageGet(key) {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return "";
    }
  }

  function normalizeSearch(value) {
    return stripMarkdown(String(value || "")).toLowerCase().replace(/\s+/g, " ").trim();
  }

  function stripMarkdown(text) {
    return String(text || "")
      .replace(/\*\*(.*?)\*\*/g, "$1")
      .replace(/`([^`]+)`/g, "$1")
      .trim();
  }

  function formatInline(text) {
    let html = escapeHtml(String(text || ""));

    html = html.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
    html = html.replace(/`([^`]+)`/g, "<code>$1</code>");
    html = html.replace(/(https?:\/\/[^\s<]+)/g, '<a href="$1" target="_blank" rel="noopener noreferrer">$1</a>');

    return html;
  }

  function escapeHtml(value) {
    return value
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/\"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }
})();