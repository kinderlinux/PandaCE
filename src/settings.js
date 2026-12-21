(() => {
  "use strict";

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
  };

  const $ = (id) => document.getElementById(id);
  const html = document.documentElement;
  const setTheme = $("set-theme");
  const setFontSize = $("set-font-size");
  const setTabSize = $("set-tab-size");
  const setWordWrap = $("set-word-wrap");
  const setLineNumbers = $("set-line-numbers");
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
  }
  function loadKeybindings() {
    try { return { ...DEFAULT_KEYBINDINGS, ...JSON.parse(localStorage.getItem("pandace_keybindings") || "{}") }; }
    catch { return { ...DEFAULT_KEYBINDINGS }; }
  }
  function saveKeybindings() {
    localStorage.setItem("pandace_keybindings", JSON.stringify(keybindings));
  }

  function applyTheme(theme) {
    html.setAttribute("data-theme", theme === "white" ? "white" : "dark");
  }

  function readForm() {
    return {
      theme: setTheme.value === "white" ? "white" : "dark",
      fontSize: Math.min(24, Math.max(11, Number(setFontSize.value) || 13)),
      tabSize: [2, 4, 8].includes(Number(setTabSize.value)) ? Number(setTabSize.value) : 4,
      wordWrap: setWordWrap.checked,
      lineNumbers: setLineNumbers.checked,
    };
  }

  function syncForm(s) {
    const theme = s.theme === "white" ? "white" : "dark";
    setTheme.value = theme;
    setFontSize.value = String(Math.min(24, Math.max(11, Number(s.fontSize) || 13)));
    setTabSize.value = String([2, 4, 8].includes(Number(s.tabSize)) ? Number(s.tabSize) : 4);
    setWordWrap.checked = Boolean(s.wordWrap);
    setLineNumbers.checked = s.lineNumbers !== false;
    applyTheme(theme);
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

  [setTheme, setFontSize, setTabSize, setWordWrap, setLineNumbers].forEach((n) => {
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

  bindWindowControls();
  syncForm(loadSettings());
  renderKeybindings();
})();
