(() => {
  "use strict";

  const THEMES = [
    { id: "dark", name: "PandaCE Dark", meta: "Soft graphite", colors: ["#181b21", "#1f232b", "#5b8def", "#9ece8a"] },
    { id: "white", name: "PandaCE Light", meta: "Clean daylight", colors: ["#e7ebf2", "#f7f8fb", "#3f72d8", "#2f8f5b"] },
    { id: "midnight", name: "Midnight", meta: "Deep blue focus", colors: ["#0c1320", "#131d30", "#6ea8ff", "#9be3a1"] },
    { id: "nord", name: "Nord", meta: "Arctic calm", colors: ["#2b313c", "#323a47", "#88c0d0", "#a3be8c"] },
    { id: "dracula", name: "Dracula", meta: "Vivid contrast", colors: ["#242632", "#2d3040", "#bd93f9", "#50fa7b"] },
    { id: "catppuccin", name: "Catppuccin", meta: "Mocha pastel", colors: ["#181825", "#232336", "#89b4fa", "#a6e3a1"] },
    { id: "rosepine", name: "Rosé Pine", meta: "Warm dusk", colors: ["#161420", "#1f1d2e", "#c4a7e7", "#f6c177"] },
    { id: "monokai", name: "Monokai", meta: "Classic editor", colors: ["#1f201b", "#2a2b25", "#a6e22e", "#f92672"] },
    { id: "github-dark", name: "GitHub Dark", meta: "Cool contrast", colors: ["#0d1117", "#161b22", "#58a6ff", "#7ee787"] },
    { id: "one-dark", name: "One Dark", meta: "Atom classic", colors: ["#1b1f24", "#282c34", "#61afef", "#98c379"] },
    { id: "solarized", name: "Solarized Dark", meta: "Balanced teal", colors: ["#00232c", "#073642", "#268bd2", "#2aa198"] },
  ];

  const DEFAULT_KEYBINDINGS = {
    newFile: "Ctrl+N",
    newFileDialog: "Ctrl+Alt+N",
    openFile: "Ctrl+O",
    save: "Ctrl+S",
    saveAs: "Ctrl+Shift+S",
    closeTab: "Ctrl+W",
    find: "Ctrl+F",
    toggleSidebar: "Ctrl+B",
    settings: "Ctrl+,",
    toggleComment: "Ctrl+/",
    moveLineUp: "Alt+ArrowUp",
    moveLineDown: "Alt+ArrowDown",
    copyLineUp: "Shift+Alt+ArrowUp",
    copyLineDown: "Shift+Alt+ArrowDown",
    zoomIn: "Ctrl+=",
    zoomOut: "Ctrl+-",
    commandPalette: "Ctrl+P",
    togglePanel: "Ctrl+J",
    goLine: "Ctrl+G",
    runFile: "Ctrl+F5",
  };
  const KB_LABELS = {
    newFile: "New Text File",
    newFileDialog: "New File Dialog",
    openFile: "Open File",
    save: "Save",
    saveAs: "Save As",
    closeTab: "Close Editor",
    find: "Find",
    toggleSidebar: "Toggle Explorer",
    settings: "Open Settings",
    toggleComment: "Toggle Line Comment",
    moveLineUp: "Move Line Up",
    moveLineDown: "Move Line Down",
    copyLineUp: "Copy Line Up",
    copyLineDown: "Copy Line Down",
    zoomIn: "Zoom In",
    zoomOut: "Zoom Out",
    commandPalette: "Command Palette",
    togglePanel: "Toggle Panel",
    goLine: "Go to Line",
    runFile: "Run Active File",
  };

  const $ = (id) => document.getElementById(id);
  const html = document.documentElement;
  const setTheme = $("set-theme");
  const themeGrid = $("theme-grid");
  const setFontSize = $("set-font-size");
  const setFontFamily = $("set-font-family");
  const setTabSize = $("set-tab-size");
  const setWordWrap = $("set-word-wrap");
  const setWordWrapSelect = $("set-word-wrap-select");
  const setLineNumbers = $("set-line-numbers");
  const setMinimap = $("set-minimap");
  const setFormatOnSave = $("set-format-on-save");
  const setAutoSave = $("set-auto-save");
  const keybindingsList = $("keybindings-list");
  const btnKbReset = $("btn-kb-reset");
  let recordingKbId = null;
  let keybindings = loadKeybindings();

  function loadSettings() {
    try { return JSON.parse(localStorage.getItem("pandace_settings") || "{}"); }
    catch { return {}; }
  }
  function saveSettings(s) {
    localStorage.setItem("pandace_settings", JSON.stringify(s));
    persistUserConfigToDisk();
  }
  function loadKeybindings() {
    try { return { ...DEFAULT_KEYBINDINGS, ...JSON.parse(localStorage.getItem("pandace_keybindings") || "{}") }; }
    catch { return { ...DEFAULT_KEYBINDINGS }; }
  }
  function saveKeybindings() {
    localStorage.setItem("pandace_keybindings", JSON.stringify(keybindings));
    persistUserConfigToDisk();
  }
  function persistUserConfigToDisk() {
    if (!window.__TAURI__?.core?.invoke) return;
    window.__TAURI__.core.invoke("save_user_config", {
      config: { settings: loadSettings(), keybindings: loadKeybindings() },
    }).catch((error) => console.error("Could not save PandaCE settings:", error));
  }
  async function hydrateUserConfig() {
    try {
      const config = await window.__TAURI__?.core?.invoke?.("load_user_config");
      if (config?.settings && typeof config.settings === "object") {
        localStorage.setItem("pandace_settings", JSON.stringify(config.settings));
      }
      if (config?.keybindings && typeof config.keybindings === "object") {
        localStorage.setItem("pandace_keybindings", JSON.stringify(config.keybindings));
      }
    } catch (error) {
      console.error("Could not load PandaCE settings:", error);
    }
  }
  function normalizeTheme(theme) {
    return THEMES.some((t) => t.id === theme) ? theme : "dark";
  }
  function applyTheme(theme) {
    html.setAttribute("data-theme", normalizeTheme(theme));
  }

  function renderThemeCards(selected) {
    themeGrid.innerHTML = "";
    for (const t of THEMES) {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "theme-card" + (t.id === selected ? " selected" : "");
      card.dataset.theme = t.id;
      card.innerHTML = `
        <div class="theme-preview" aria-hidden="true">
          <div class="tp-side" style="background:${t.colors[0]}"></div>
          <div class="tp-main" style="background:${t.colors[1]}">
            <div class="tp-line mid" style="background:${t.colors[2]}"></div>
            <div class="tp-line" style="background:${t.colors[3]}"></div>
            <div class="tp-line short" style="background:${t.colors[2]};opacity:.45"></div>
          </div>
        </div>
        <span class="theme-card-name">${t.name}</span>
        <span class="theme-card-meta">${t.meta}</span>`;
      card.addEventListener("click", () => {
        setTheme.value = t.id;
        onChange();
      });
      themeGrid.appendChild(card);
    }
  }

  function readForm() {
    const prev = loadSettings();
    const wrap = setWordWrapSelect ? setWordWrapSelect.value === "on" : setWordWrap.checked;
    return {
      ...prev,
      theme: normalizeTheme(setTheme.value),
      fontSize: Math.min(24, Math.max(11, Number(setFontSize.value) || 13)),
      fontFamily: (setFontFamily.value || "JetBrains Mono, monospace").trim(),
      tabSize: [2, 4, 8].includes(Number(setTabSize.value)) ? Number(setTabSize.value) : 4,
      wordWrap: wrap,
      lineNumbers: setLineNumbers.checked,
      minimap: setMinimap.checked,
      formatOnSave: setFormatOnSave.checked,
      autoSave: setAutoSave.value === "afterDelay" ? "afterDelay" : "off",
    };
  }

  function syncForm(s) {
    const theme = normalizeTheme(s.theme);
    setTheme.value = theme;
    setFontSize.value = String(Math.min(24, Math.max(11, Number(s.fontSize) || 13)));
    setFontFamily.value = s.fontFamily || "JetBrains Mono, monospace";
    setTabSize.value = String([2, 4, 8].includes(Number(s.tabSize)) ? Number(s.tabSize) : 4);
    setWordWrap.checked = Boolean(s.wordWrap);
    if (setWordWrapSelect) setWordWrapSelect.value = s.wordWrap ? "on" : "off";
    setLineNumbers.checked = s.lineNumbers !== false;
    setMinimap.checked = s.minimap !== false;
    setFormatOnSave.checked = Boolean(s.formatOnSave);
    setAutoSave.value = s.autoSave === "afterDelay" ? "afterDelay" : "off";
    applyTheme(theme);
    renderThemeCards(theme);
  }

  function onChange() {
    const s = readForm();
    syncForm(s);
    saveSettings(s);
  }

  function eventToCombo(e) {
    const parts = [];
    if (e.ctrlKey || e.metaKey) parts.push("Ctrl");
    if (e.shiftKey) parts.push("Shift");
    if (e.altKey) parts.push("Alt");
    let k = e.key;
    if (k === "Control" || k === "Shift" || k === "Alt" || k === "Meta") return null;
    if (k.length === 1) k = k.toUpperCase();
    parts.push(k);
    return parts.join("+");
  }

  function renderKeybindings() {
    keybindingsList.innerHTML = "";
    for (const [id, label] of Object.entries(KB_LABELS)) {
      const row = document.createElement("div");
      row.className = "kb-row";
      const lbl = document.createElement("span");
      lbl.className = "kb-label";
      lbl.textContent = label;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "kb-btn" + (recordingKbId === id ? " recording" : "");
      btn.textContent = recordingKbId === id ? "Press keys..." : (keybindings[id] || "Unbound");
      btn.addEventListener("click", () => {
        recordingKbId = recordingKbId === id ? null : id;
        renderKeybindings();
      });
      row.appendChild(lbl);
      row.appendChild(btn);
      keybindingsList.appendChild(row);
    }
  }

  function bindSettingsNav() {
    const cats = Array.from(document.querySelectorAll("[data-cat]"));
    const sections = Array.from(document.querySelectorAll(".settings-section"));
    const search = $("settings-search");
    let activeCat = "commonly";
    function applyFilter() {
      const q = ((search && search.value) || "").trim().toLowerCase();
      cats.forEach((c) => c.classList.toggle("active", c.dataset.cat === activeCat));
      sections.forEach((sec) => {
        const inCat = (sec.dataset.section || "").split(/\s+/).includes(activeCat) || activeCat === "commonly";
        let match = inCat;
        if (q) {
          match = sec.textContent.toLowerCase().includes(q);
        }
        sec.style.display = match ? "" : "none";
        if (q) {
          sec.querySelectorAll("[data-search]").forEach((item) => {
            const hay = (item.dataset.search || item.textContent).toLowerCase();
            item.style.display = hay.includes(q) ? "" : "none";
          });
        } else {
          sec.querySelectorAll("[data-search]").forEach((item) => { item.style.display = ""; });
        }
      });
    }
    cats.forEach((c) => c.addEventListener("click", () => { activeCat = c.dataset.cat; applyFilter(); }));
    search?.addEventListener("input", applyFilter);
    applyFilter();
  }

  document.addEventListener("keydown", (e) => {
    if (!recordingKbId) return;
    e.preventDefault();
    if (e.key === "Escape") { recordingKbId = null; renderKeybindings(); return; }
    const combo = eventToCombo(e);
    if (combo) {
      keybindings[recordingKbId] = combo;
      recordingKbId = null;
      saveKeybindings();
      renderKeybindings();
    }
  });

  [setFontSize, setFontFamily, setTabSize, setWordWrap, setWordWrapSelect, setLineNumbers, setMinimap, setFormatOnSave, setAutoSave].forEach((n) => {
    n.addEventListener("change", onChange);
    n.addEventListener("input", onChange);
  });
  btnKbReset.addEventListener("click", () => {
    keybindings = { ...DEFAULT_KEYBINDINGS };
    recordingKbId = null;
    saveKeybindings();
    renderKeybindings();
  });

  function bindWindowControls() {
    const w = window.__TAURI__ && window.__TAURI__.window && window.__TAURI__.window.getCurrentWindow
      ? window.__TAURI__.window.getCurrentWindow()
      : null;
    if (!w) return;
    $("win-minimize")?.addEventListener("click", () => w.minimize());
    $("win-maximize")?.addEventListener("click", () => w.toggleMaximize());
    $("win-close")?.addEventListener("click", () => w.close());
  }

  window.addEventListener("storage", (e) => {
    if (e.key === "pandace_settings") syncForm(loadSettings());
    if (e.key === "pandace_keybindings") { keybindings = loadKeybindings(); renderKeybindings(); }
  });

  async function showVersion() {
    const el = $("settings-version");
    if (!el) return;
    try {
      const v = window.__TAURI__?.app?.getVersion ? await window.__TAURI__.app.getVersion() : null;
      el.textContent = v ? `v${v}` : "v2.0.0";
    } catch {
      el.textContent = "v2.0.0";
    }
  }

  async function bootSettings() {
    await hydrateUserConfig();
    keybindings = loadKeybindings();
    bindWindowControls();
    bindSettingsNav();
    syncForm(loadSettings());
    renderKeybindings();
    showVersion();
  }
  bootSettings();
})();
