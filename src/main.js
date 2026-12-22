(() => {
  "use strict";

  const invoke = (cmd, args) => {
    if (window.__TAURI__ && window.__TAURI__.core && window.__TAURI__.core.invoke) {
      return window.__TAURI__.core.invoke(cmd, args);
    }
    return Promise.reject("Tauri API unavailable");
  };

  const LANG_MAP = {
    rs: "Rust",
    py: "Python",
    js: "JavaScript",
    ts: "TypeScript",
    html: "HTML",
    css: "CSS",
    json: "JSON",
    toml: "TOML",
    yaml: "YAML",
    yml: "YAML",
    md: "Markdown",
    sh: "Shell",
    c: "C",
    cpp: "C++",
    h: "C/C++ Header",
    java: "Java",
    go: "Go",
    rb: "Ruby",
    php: "PHP",
    lua: "Lua",
    asm: "Assembly",
    s: "Assembly",
  };

  const EXT_ICON_MAP = {
    py: "assets/fileicons/python.svg",
    rs: "assets/fileicons/rust.svg",
    js: "assets/fileicons/javascript.svg",
    ts: "assets/fileicons/typescript.svg",
    html: "assets/fileicons/html.svg",
    css: "assets/fileicons/css.svg",
    json: "assets/fileicons/json.svg",
    md: "assets/fileicons/markdown.svg",
    c: "assets/fileicons/c.svg",
    h: "assets/fileicons/c.svg",
    cpp: "assets/fileicons/cpp.svg",
    java: "assets/fileicons/java.svg",
    go: "assets/fileicons/go.svg",
    php: "assets/fileicons/php.svg",
    rb: "assets/fileicons/ruby.svg",
    sh: "assets/fileicons/bash.svg",
    yaml: "assets/fileicons/yaml.svg",
    yml: "assets/fileicons/yaml.svg",
    toml: "assets/fileicons/toml.svg",
    lua: "assets/fileicons/lua.svg",
  };

  const TEMPLATES = [
    { name: "Plain Text", filename: "untitled.txt", ext: "txt", lang: "Plain Text", icon: null, content: "Hello, world!\n" },
    { name: "Python", filename: "untitled.py", ext: "py", lang: "Python", icon: "assets/fileicons/python.svg", content: '# Hello, world!\ndef main():\n    print("Hello, world!")\n\nif __name__ == "__main__":\n    main()\n' },
    { name: "Rust", filename: "untitled.rs", ext: "rs", lang: "Rust", icon: "assets/fileicons/rust.svg", content: '// Hello, world!\nfn main() {\n    println!("Hello, world!");\n}\n' },
    { name: "JavaScript", filename: "untitled.js", ext: "js", lang: "JavaScript", icon: "assets/fileicons/javascript.svg", content: '// Hello, world!\nconsole.log("Hello, world!");\n' },
    { name: "TypeScript", filename: "untitled.ts", ext: "ts", lang: "TypeScript", icon: "assets/fileicons/typescript.svg", content: '// Hello, world!\nconst message: string = "Hello, world!";\nconsole.log(message);\n' },
    { name: "HTML", filename: "untitled.html", ext: "html", lang: "HTML", icon: "assets/fileicons/html.svg", content: '<!doctype html>\n<html lang="en">\n<head><meta charset="utf-8" /><title>Document</title></head>\n<body>\n  <p>Hello, world!</p>\n</body>\n</html>\n' },
    { name: "CSS", filename: "untitled.css", ext: "css", lang: "CSS", icon: "assets/fileicons/css.svg", content: '/* Hello, world! */\n:root {\n  color-scheme: dark light;\n}\n' },
    { name: "JSON", filename: "untitled.json", ext: "json", lang: "JSON", icon: "assets/fileicons/json.svg", content: '{\n  "message": "Hello, world!"\n}\n' },
    { name: "TOML", filename: "untitled.toml", ext: "toml", lang: "TOML", icon: "assets/fileicons/toml.svg", content: '# Hello, world!\n[package]\nname = "example"\nversion = "0.1.0"\n' },
    { name: "YAML", filename: "untitled.yaml", ext: "yaml", lang: "YAML", icon: "assets/fileicons/yaml.svg", content: '# Hello, world!\nname: example\nversion: 1.0\n' },
    { name: "Markdown", filename: "untitled.md", ext: "md", lang: "Markdown", icon: "assets/fileicons/markdown.svg", content: '# Hello, world!\n\nWrite here.\n' },
    { name: "C", filename: "untitled.c", ext: "c", lang: "C", icon: "assets/fileicons/c.svg", content: '// Hello, world!\n#include <stdio.h>\n\nint main(void) {\n    printf("Hello, world!\\n");\n    return 0;\n}\n' },
    { name: "C++", filename: "untitled.cpp", ext: "cpp", lang: "C++", icon: "assets/fileicons/cpp.svg", content: '// Hello, world!\n#include <iostream>\n\nint main() {\n    std::cout << "Hello, world!\\n";\n    return 0;\n}\n' },
    { name: "Java", filename: "Main.java", ext: "java", lang: "Java", icon: "assets/fileicons/java.svg", content: '// Hello, world!\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println("Hello, world!");\n    }\n}\n' },
    { name: "Go", filename: "main.go", ext: "go", lang: "Go", icon: "assets/fileicons/go.svg", content: '// Hello, world!\npackage main\n\nimport "fmt"\n\nfunc main() {\n    fmt.Println("Hello, world!")\n}\n' },
    { name: "PHP", filename: "untitled.php", ext: "php", lang: "PHP", icon: "assets/fileicons/php.svg", content: '<?php\n// Hello, world!\necho "Hello, world!\\n";\n' },
    { name: "Ruby", filename: "untitled.rb", ext: "rb", lang: "Ruby", icon: "assets/fileicons/ruby.svg", content: '# Hello, world!\nputs "Hello, world!"\n' },
    { name: "Bash", filename: "untitled.sh", ext: "sh", lang: "Shell", icon: "assets/fileicons/bash.svg", content: '#!/usr/bin/env bash\n# Hello, world!\necho "Hello, world!"\n' },
    { name: "Lua", filename: "untitled.lua", ext: "lua", lang: "Lua", icon: "assets/fileicons/lua.svg", content: '-- Hello, world!\nprint("Hello, world!")\n' },
    { name: "ASM", filename: "untitled.asm", ext: "asm", lang: "Assembly", icon: null, content: '; Hello, world!\nsection .text\n    global _start\n_start:\n    ret\n' },
  ];

  const KEYWORDS = new Set([
    "fn", "let", "mut", "pub", "struct", "enum", "impl", "trait", "for", "while",
    "loop", "if", "else", "match", "return", "use", "mod", "crate", "where", "as",
    "const", "static", "async", "await", "move", "def", "class", "import", "from",
    "try", "except", "finally", "with", "lambda", "pass", "break", "continue",
    "function", "var", "new", "this", "typeof", "export", "default", "interface",
    "type", "extends", "implements", "switch", "case", "throw", "catch", "true",
    "false", "null", "None", "nil", "True", "False", "int", "float", "double",
    "char", "void", "bool", "string", "package", "func", "defer", "go", "select",
    "end", "do", "elsif", "unless", "echo", "public", "private", "protected",
    "mov", "jmp", "call", "ret", "push", "pop", "eax", "rax", "ebx", "rbx",
    "local", "then", "elseif", "section", "global",
  ]);

  const state = {
    tabs: [],
    activeId: null,
    nextTabId: 1,
    folderPath: null,
    workingDir: null,
    expandedDirs: new Set(),
    dirCache: new Map(),
    theme: "dark",
    findMatches: [],
    findIndex: -1,
    panelOpen: false,
    panelTab: "terminal",
    sidebarView: "explorer",
  };
  let terminalStartPromise = null;
  let terminalOutputListening = false;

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
  };

  const el = {
    html: document.documentElement,
    btnNew: document.getElementById("btn-new"),
    btnTopbarSearch: document.getElementById("btn-topbar-search"),
    btnTheme: document.getElementById("btn-theme"),
    btnUpdate: document.getElementById("btn-update"),
    updateLabel: document.getElementById("update-label"),
    updatePercent: document.getElementById("update-percent"),
    themeLabel: document.getElementById("theme-label"),
    actExplorer: document.getElementById("act-explorer"),
    actSettings: document.getElementById("act-settings"),
    sidebar: document.getElementById("sidebar"),
    sidebarTitle: document.getElementById("sidebar-title"),
    btnSidebarOpen: document.getElementById("btn-sidebar-open"),
    btnSidebarWorkdir: document.getElementById("btn-sidebar-workdir"),
    folderLabel: document.getElementById("folder-label"),
    fileTree: document.getElementById("file-tree"),
    viewExplorer: document.getElementById("view-explorer"),
    outlineList: document.getElementById("outline-list"),
    tabBar: document.getElementById("tab-bar"),
    breadcrumbs: document.getElementById("breadcrumbs"),
    findBar: document.getElementById("find-bar"),
    findInput: document.getElementById("find-input"),
    findCount: document.getElementById("find-count"),
    btnFindPrev: document.getElementById("btn-find-prev"),
    btnFindNext: document.getElementById("btn-find-next"),
    btnFindClose: document.getElementById("btn-find-close"),
    lineNumbers: document.getElementById("line-numbers"),
    highlightLayer: document.getElementById("highlight-layer"),
    highlightCode: document.getElementById("highlight-code"),
    editorEmpty: document.getElementById("editor-empty-state"),
    editor: document.getElementById("editor-input"),
    minimap: document.getElementById("minimap"),
    minimapContent: document.getElementById("minimap-content"),
    bottomPanel: document.getElementById("bottom-panel"),
    btnPanelClose: document.getElementById("btn-panel-close"),
    terminalOutput: document.getElementById("terminal-output"),
    terminalInput: document.getElementById("terminal-input"),
    outputText: document.getElementById("output-text"),
    debugText: document.getElementById("debug-text"),
    problemsList: document.getElementById("problems-list"),
    problemsCount: document.getElementById("problems-count"),
    newFileModal: document.getElementById("new-file-modal"),
    newFileForm: document.getElementById("new-file-form"),
    newFileName: document.getElementById("new-file-name"),
    newFileIconSlot: document.getElementById("new-file-icon-slot"),
    newFileFilter: document.getElementById("new-file-filter"),
    newFileTemplates: document.getElementById("new-file-templates"),
    btnNewFileClose: document.getElementById("btn-new-file-close"),
    btnNewFileCancel: document.getElementById("btn-new-file-cancel"),
    winMinimize: document.getElementById("win-minimize"),
    winMaximize: document.getElementById("win-maximize"),
    winClose: document.getElementById("win-close"),
    btnToggleSidebar: document.getElementById("btn-toggle-sidebar"),
    btnTogglePanel: document.getElementById("btn-toggle-panel"),
    btnCommandPalette: document.getElementById("btn-command-palette"),
    commandPalette: document.getElementById("command-palette"),
    commandPaletteInput: document.getElementById("command-palette-input"),
    commandPaletteList: document.getElementById("command-palette-list"),
    statusCursor: document.getElementById("status-cursor"),
    statusMessage: document.getElementById("status-message"),
    statusIndent: document.getElementById("status-indent"),
    statusLang: document.getElementById("status-lang"),
    statusEol: document.getElementById("status-eol"),
  };

  function getExt(path) {
    if (!path) return "";
    const base = path.split(/[/\\]/).pop() || "";
    const idx = base.lastIndexOf(".");
    return idx >= 0 ? base.slice(idx + 1).toLowerCase() : "";
  }

  function getBaseName(path) {
    if (!path) return "Untitled";
    return path.split(/[/\\]/).pop() || path;
  }

  function detectLang(nameOrPath) {
    return LANG_MAP[getExt(nameOrPath)] || "Plain Text";
  }

  function createUiIconEl(name, extraClass = "") {
    const span = document.createElement("span");
    span.className = extraClass ? `ui-icon ${extraClass}` : "ui-icon";
    span.style.setProperty("--icon-url", `url('assets/icons/svg/${name}.svg')`);
    span.setAttribute("aria-hidden", "true");
    return span;
  }

  function createFileIconEl(nameOrPath, isDir = false) {
    if (isDir) {
      return createUiIconEl("folder", "tree-icon");
    }
    const ext = getExt(nameOrPath);
    const mapped = EXT_ICON_MAP[ext];
    if (mapped) {
      const img = document.createElement("img");
      img.alt = "";
      img.setAttribute("aria-hidden", "true");
      img.className = "file-icon tree-icon";
      img.src = mapped;
      return img;
    }
    return createUiIconEl("file", "tree-icon");
  }

  function activeTab() {
    return state.tabs.find((t) => t.id === state.activeId) || null;
  }

  function setWorkingDir(dir) {
    state.workingDir = dir || null;
    if (state.workingDir && terminalStartPromise) {
      terminalStartPromise.then(() => changeTerminalDirectory(state.workingDir)).catch(() => {});
    }
  }

  function setStatus(message, isError = false) {
    if (el.statusMessage) {
      el.statusMessage.textContent = message || "Ready";
      el.statusMessage.classList.toggle("status-error", Boolean(isError));
      el.statusMessage.title = message || "Ready";
    }
    if (isError && message) console.error(message);
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function highlightText(text, lang) {
    if (lang === "Plain Text") {
      return escapeHtml(text);
    }
    const tokenRe =
      /(\/\/[^\n]*|#[^\n]*|--[^\n]*|\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`|\b\d+(?:\.\d+)?\b|\b[A-Za-z_][A-Za-z0-9_]*\b)/g;

    let out = "";
    let last = 0;
    let m;
    while ((m = tokenRe.exec(text)) !== null) {
      out += escapeHtml(text.slice(last, m.index));
      const tok = m[0];
      if (
        tok.startsWith("//") ||
        tok.startsWith("/*") ||
        (tok.startsWith("--") && lang === "Lua") ||
        (tok.startsWith("#") && (lang === "Python" || lang === "Shell" || lang === "TOML" || lang === "YAML" || lang === "Ruby" || lang === "PHP"))
      ) {
        out += `<span class="tok-cmt">${escapeHtml(tok)}</span>`;
      } else if (tok.startsWith('"') || tok.startsWith("'") || tok.startsWith("`")) {
        out += `<span class="tok-str">${escapeHtml(tok)}</span>`;
      } else if (/^\d/.test(tok)) {
        out += `<span class="tok-num">${escapeHtml(tok)}</span>`;
      } else if (KEYWORDS.has(tok)) {
        out += `<span class="tok-kw">${escapeHtml(tok)}</span>`;
      } else if (/^[A-Z][A-Za-z0-9_]*$/.test(tok)) {
        out += `<span class="tok-type">${escapeHtml(tok)}</span>`;
      } else {
        out += escapeHtml(tok);
      }
      last = tokenRe.lastIndex;
    }
    out += escapeHtml(text.slice(last));
    return out;
  }

  function syncHighlightAndLines() {
    const tab = activeTab();
    const text = el.editor.value;
    el.editorEmpty?.classList.toggle("hidden", Boolean(text || tab?.path));
    const lang = tab ? tab.lang : "Plain Text";
    el.highlightCode.innerHTML = highlightText(text, lang) + "\n";

    const count = text.split("\n").length;
    const nums = [];
    for (let i = 1; i <= count; i++) nums.push(i);
    el.lineNumbers.textContent = nums.join("\n");
    syncScroll();
    updateStatusBar();
    updateMinimap();
  }

  function syncScroll() {
    el.highlightLayer.scrollTop = el.editor.scrollTop;
    el.highlightLayer.scrollLeft = el.editor.scrollLeft;
    el.lineNumbers.scrollTop = el.editor.scrollTop;
  }

  function renderTabs() {
    el.tabBar.innerHTML = "";
    for (const tab of state.tabs) {
      const btn = document.createElement("div");
      btn.className = "tab" + (tab.id === state.activeId ? " active" : "");
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", tab.id === state.activeId ? "true" : "false");
      btn.title = tab.path || tab.name;

      btn.appendChild(createFileIconEl(tab.path || tab.name, false));

      const label = document.createElement("span");
      label.className = "tab-label";
      label.textContent = tab.name;
      btn.appendChild(label);

      if (tab.dirty) {
        const dot = document.createElement("span");
        dot.className = "tab-dirty";
        dot.textContent = "●";
        dot.title = "Modified";
        btn.appendChild(dot);
      }

      const closeBtn = document.createElement("button");
      closeBtn.type = "button";
      closeBtn.className = "tab-close";
      closeBtn.setAttribute("aria-label", `Close ${tab.name}`);
      closeBtn.appendChild(createUiIconEl("close"));
      closeBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        closeTab(tab.id);
      });
      btn.appendChild(closeBtn);

      btn.addEventListener("click", () => switchTab(tab.id));
      el.tabBar.appendChild(btn);
    }
    updateWindowTitle();
  }

  function createTab({ name = "Untitled", path = null, content = "", lang = null, dirty = false } = {}) {
    const tab = {
      id: state.nextTabId++,
      name,
      path,
      content,
      dirty,
      lang: lang || detectLang(path || name),
    };
    state.tabs.push(tab);
    switchTab(tab.id);
    return tab;
  }

  function switchTab(id) {
    const cur = activeTab();
    if (cur) cur.content = el.editor.value;
    state.activeId = id;
    const next = activeTab();
    el.editor.value = next ? next.content : "";
    renderTabs();
    syncHighlightAndLines();
    renderTree();
    updateWindowTitle();
    updateBreadcrumbs();
    updateOutline();
    updateStatusBar();
  }

  async function closeTab(id) {
    const idx = state.tabs.findIndex((t) => t.id === id);
    if (idx === -1) return;
    const closing = state.tabs[idx];
    if (closing.dirty && !window.confirm(`Discard unsaved changes to ${closing.name}?`)) return;
    state.tabs.splice(idx, 1);
    if (state.tabs.length === 0) {
      createTab();
      return;
    }
    if (state.activeId === id) {
      const next = state.tabs[Math.min(idx, state.tabs.length - 1)];
      state.activeId = next.id;
      el.editor.value = next.content;
    }
    renderTabs();
    syncHighlightAndLines();
    updateBreadcrumbs();
    updateOutline();
  }

  async function openFilePath(path) {
    const existing = state.tabs.find((t) => t.path === path);
    if (existing) {
      switchTab(existing.id);
      return;
    }
    try {
      const content = await invoke("read_file", { path });
      createTab({ name: getBaseName(path), path, content });
      setStatus(`Opened ${getBaseName(path)}`);
    } catch (err) {
      setStatus(String(err), true);
    }
  }

  async function openFileDialog() {
    try {
      const path = await invoke("pick_file");
      if (path) await openFilePath(path);
    } catch (err) {
      setStatus(String(err), true);
    }
  }

  async function openFolderDialog() {
    try {
      const folder = await invoke("pick_folder");
      if (!folder) return;
      state.folderPath = folder;
      setWorkingDir(folder);
      state.expandedDirs.clear();
      state.dirCache.clear();
      state.expandedDirs.add(folder);
      el.folderLabel.textContent = getBaseName(folder);
      el.folderLabel.title = folder;
      await loadDir(folder);
      renderTree();
      setStatus(`Opened folder ${getBaseName(folder)}`);
    } catch (err) {
      setStatus(String(err), true);
    }
  }

  async function setWorkingDirDialog() {
    try {
      const folder = await invoke("pick_folder");
      if (!folder) return;
      setWorkingDir(folder);
      setStatus(`Working directory: ${getBaseName(folder)}`);
    } catch (err) {
      setStatus(String(err), true);
    }
  }

  async function loadDir(dirPath) {
    try {
      const items = await invoke("list_dir", { path: dirPath });
      state.dirCache.set(dirPath, items);
    } catch (err) {
      setStatus(String(err), true);
    }
  }

  function renderTreeNodes(dirPath, depth, container) {
    const items = state.dirCache.get(dirPath) || [];
    const active = activeTab();
    for (const item of items) {
      const row = document.createElement("button");
      row.type = "button";
      row.className = "tree-row" + (active && active.path === item.path ? " active" : "");
      row.style.paddingLeft = `${8 + depth * 14}px`;
      row.setAttribute("role", "treeitem");
      row.title = item.path;

      const glyph = document.createElement("span");
      glyph.className = "tree-glyph";
      glyph.setAttribute("aria-hidden", "true");
      if (item.is_dir) {
        const expanded = state.expandedDirs.has(item.path);
        glyph.textContent = expanded ? "▾" : "▸";
        row.setAttribute("aria-expanded", expanded ? "true" : "false");
      } else {
        glyph.textContent = "";
      }

      row.appendChild(glyph);
      row.appendChild(createFileIconEl(item.name, item.is_dir));

      const name = document.createElement("span");
      name.textContent = item.name;
      row.appendChild(name);

      row.addEventListener("click", async () => {
        if (item.is_dir) {
          if (state.expandedDirs.has(item.path)) {
            state.expandedDirs.delete(item.path);
          } else {
            state.expandedDirs.add(item.path);
            if (!state.dirCache.has(item.path)) {
              await loadDir(item.path);
            }
          }
          renderTree();
        } else {
          await openFilePath(item.path);
        }
      });

      container.appendChild(row);
      if (item.is_dir && state.expandedDirs.has(item.path)) {
        renderTreeNodes(item.path, depth + 1, container);
      }
    }
  }

  function renderTree() {
    el.fileTree.innerHTML = "";
    if (!state.folderPath) return;
    renderTreeNodes(state.folderPath, 0, el.fileTree);
  }

  async function saveActive(forceSaveAs = false) {
    const tab = activeTab();
    if (!tab) return;
    let targetPath = tab.path;
    if (!targetPath || forceSaveAs) {
      try {
        targetPath = await invoke("save_dialog", {
          defaultName: tab.name,
          defaultDir: state.workingDir,
        });
      } catch (err) {
        setStatus(String(err), true);
        return;
      }
      if (!targetPath) return;
    }
    try {
      const saveSettings = loadSettings();
      const content = saveSettings.formatOnSave
        ? el.editor.value.replace(/[ \t]+$/gm, "")
        : el.editor.value;
      if (content !== el.editor.value) el.editor.value = content;
      await invoke("write_file", { path: targetPath, content });
      tab.path = targetPath;
      tab.name = getBaseName(targetPath);
      tab.content = content;
      tab.lang = detectLang(targetPath);
      tab.dirty = false;
      renderTabs();
      syncHighlightAndLines();
      setStatus(`Saved ${tab.name}`);
    } catch (err) {
      setStatus(String(err), true);
    }
  }

  let autoSaveTimer = null;
  function scheduleAutoSave() {
    clearTimeout(autoSaveTimer);
    if (loadSettings().autoSave !== "afterDelay") return;
    autoSaveTimer = setTimeout(() => {
      const tab = activeTab();
      if (!tab?.dirty || !tab.path) return;
      saveActive(false);
    }, 1000);
  }

  const THEME_NAMES = { dark: "PandaCE Dark", white: "PandaCE Light", midnight: "Midnight", nord: "Nord", dracula: "Dracula", catppuccin: "Catppuccin", rosepine: "Rosé Pine", monokai: "Monokai", "github-dark": "GitHub Dark", "one-dark": "One Dark", solarized: "Solarized Dark" };
  function normalizeTheme(theme) {
    return Object.prototype.hasOwnProperty.call(THEME_NAMES, theme) ? theme : "dark";
  }

  function applySettings(s, persist = true) {
    state.theme = normalizeTheme(s.theme);
    el.html.setAttribute("data-theme", state.theme);
    el.themeLabel.textContent = THEME_NAMES[state.theme] || "Dark";

    const fs = Math.min(24, Math.max(11, Number(s.fontSize) || 13));
    document.documentElement.style.setProperty("--editor-font-size", `${fs}px`);
    document.documentElement.style.setProperty("--editor-line-height", `${Math.round(fs * 1.54)}px`);

    const ts = [2, 4, 8].includes(Number(s.tabSize)) ? Number(s.tabSize) : 4;
    state.tabSize = ts;
    el.editor.style.tabSize = String(ts);
    el.highlightLayer.style.tabSize = String(ts);

    const wrap = Boolean(s.wordWrap);
    el.editor.setAttribute("wrap", wrap ? "soft" : "off");
    el.editor.style.whiteSpace = wrap ? "pre-wrap" : "pre";
    el.highlightLayer.style.whiteSpace = wrap ? "pre-wrap" : "pre";

    const lineNums = s.lineNumbers !== false;
    el.lineNumbers.classList.toggle("hidden", !lineNums);

    const minimap = s.minimap !== false;
    el.minimap?.classList.toggle("hidden", !minimap);

    if (s.fontFamily) {
      document.documentElement.style.setProperty("--font-mono", s.fontFamily);
    }

    if (persist) {
      try {
        const prev = loadSettings();
        localStorage.setItem("pandace_settings", JSON.stringify({
          ...prev,
          theme: state.theme,
          fontSize: fs,
          tabSize: ts,
          wordWrap: wrap,
          lineNumbers: lineNums,
          minimap,
          fontFamily: s.fontFamily || prev.fontFamily || "",
        }));
        persistUserConfigToDisk();
      } catch {}
    }
    updateStatusBar();
  }

  function loadSettings() {
    try {
      const raw = localStorage.getItem("pandace_settings");
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  function persistUserConfigToDisk() {
    if (!window.__TAURI__?.core?.invoke) return;
    invoke("save_user_config", {
      config: { settings: loadSettings(), keybindings: loadKeybindings() },
    }).catch((error) => console.error("Could not save PandaCE settings:", error));
  }

  async function hydrateUserConfig() {
    try {
      const config = await invoke("load_user_config");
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

  async function openSettingsWindow() {
    try {
      await invoke("open_settings_window");
    } catch (err) {
      setStatus(String(err), true);
    }
  }

  let pendingUpdate = null;

  function setUpdateLabel(text, show = true) {
    if (el.updateLabel) {
      el.updateLabel.textContent = text || "";
      el.updateLabel.classList.toggle("hidden", !show || !text);
    }
    el.btnUpdate?.classList.toggle("has-update", !!show && !!text);
  }

  function setUpdatePercent(text, show = true) {
    if (!el.updatePercent) return;
    el.updatePercent.textContent = text || "";
    el.updatePercent.classList.toggle("hidden", !show || !text);
  }

  async function checkForUpdates(opts = {}) {
    const silent = !!opts.silent;
    const updater = (window.__TAURI__ && window.__TAURI__.updater) || window.__TAURI_PLUGIN_UPDATER__;
    const proc = (window.__TAURI__ && window.__TAURI__.process) || window.__TAURI_PLUGIN_PROCESS__;
    if (!updater || typeof updater.check !== "function") {
      if (!silent) alert("Güncelleme özelliği bu derlemede hazır değil.");
      return;
    }
    try {
      if (!silent) { setUpdateLabel("Denetleniyor..."); setUpdatePercent(""); }
      const update = await updater.check();
      if (!update) {
        pendingUpdate = null;
        setUpdateLabel("");
        setUpdatePercent("");
        if (!silent) alert("Güncelsiniz. Yeni sürüm yok.");
        return;
      }
      pendingUpdate = update;
      setUpdateLabel(`v${update.version} hazır`);
      setUpdatePercent("");
      if (silent) return;

      const ok = confirm(`Yeni sürüm bulundu: ${update.version}\n\nŞimdi indirip kurulsun mu?`);
      if (!ok) return;
      await installPendingUpdate(proc);
    } catch (err) {
      setUpdateLabel("");
      setUpdatePercent("");
      if (!silent) alert("Güncelleme kontrolü başarısız: " + String(err));
    }
  }

  async function installPendingUpdate(proc) {
    const updaterProc = proc || (window.__TAURI__ && window.__TAURI__.process) || window.__TAURI_PLUGIN_PROCESS__;
    const update = pendingUpdate || await ((window.__TAURI__ && window.__TAURI__.updater) || window.__TAURI_PLUGIN_UPDATER__ || {}).check?.();
    if (!update) return;
    let downloaded = 0;
    let total = 0;
    setUpdateLabel("İndiriliyor...");
    setUpdatePercent("%0");
    await update.downloadAndInstall((event) => {
      const e = event || {};
      const name = e.event || e.type || "";
      const data = e.data || {};
      if (name === "Started") {
        total = data.contentLength || data.content_length || 0;
        downloaded = 0;
        setUpdateLabel("İndiriliyor...");
        setUpdatePercent("%0");
      } else if (name === "Progress") {
        downloaded += data.chunkLength || data.chunk_length || 0;
        if (total > 0) {
          const pct = Math.min(100, Math.floor((downloaded / total) * 100));
          setUpdateLabel("İndiriliyor...");
          setUpdatePercent(`%${pct}`);
        } else {
          const mb = (downloaded / (1024 * 1024)).toFixed(1);
          setUpdateLabel("İndiriliyor...");
          setUpdatePercent(`${mb} MB`);
        }
      } else if (name === "Finished") {
        setUpdateLabel("Kuruluyor...");
        setUpdatePercent("%100");
      }
    });
    setUpdateLabel("Yeniden başlatılıyor...");
    setUpdatePercent("");
    if (updaterProc && typeof updaterProc.relaunch === "function") {
      await updaterProc.relaunch();
    } else {
      alert("Güncelleme indirildi. Uygulamayı yeniden başlatın.");
      setUpdateLabel("Yeniden başlatın");
      setUpdatePercent("");
    }
  }

  function updateWindowTitle() {
    const tab = activeTab();
    const name = tab ? (tab.name || "Untitled") : "Untitled";
    const dirty = tab && tab.dirty ? "● " : "";
    const title = `${dirty}${name} - PandaCE`;
    if (el.windowTitle) el.windowTitle.textContent = title;
    document.title = title;
    if (window.__TAURI__ && window.__TAURI__.window && window.__TAURI__.window.getCurrentWindow) {
      window.__TAURI__.window.getCurrentWindow().setTitle(title).catch(() => {});
    }
  }

  function toggleTheme() {
    const next = state.theme === "white" ? "dark" : "white";
    applySettings({ ...loadSettings(), theme: next });
  }

  function toggleSidebar(force) {
    const shouldShow = typeof force === "boolean" ? force : el.sidebar.classList.contains("hidden");
    el.sidebar.classList.toggle("hidden", !shouldShow);
    const isOpen = shouldShow;
    el.btnToggleSidebar?.setAttribute("aria-pressed", isOpen ? "true" : "false");
    el.actExplorer?.classList.toggle("active", isOpen);
    el.actExplorer?.setAttribute("aria-pressed", isOpen ? "true" : "false");
  }

  function openFind() {
    el.findBar.classList.remove("hidden");
    el.btnTopbarSearch?.setAttribute("aria-expanded", "true");
    el.findInput.focus();
    el.findInput.select();
    computeFindMatches();
  }

  function closeFind() {
    el.findBar.classList.add("hidden");
    el.btnTopbarSearch?.setAttribute("aria-expanded", "false");
    el.editor.focus();
  }

  function computeFindMatches() {
    const query = el.findInput.value.toLowerCase();
    state.findMatches = [];
    state.findIndex = -1;
    if (!query) {
      el.findCount.textContent = "0/0";
      return;
    }
    const text = el.editor.value.toLowerCase();
    let idx = 0;
    while ((idx = text.indexOf(query, idx)) !== -1) {
      state.findMatches.push([idx, idx + query.length]);
      idx += Math.max(1, query.length);
    }
    if (state.findMatches.length > 0) {
      state.findIndex = 0;
      selectCurrentMatch();
    } else {
      el.findCount.textContent = "0/0";
    }
  }

  function selectCurrentMatch() {
    if (state.findMatches.length === 0 || state.findIndex < 0) return;
    const [start, end] = state.findMatches[state.findIndex];
    el.editor.focus();
    el.editor.setSelectionRange(start, end);
    el.findCount.textContent = `${state.findIndex + 1}/${state.findMatches.length}`;
    el.findInput.focus();
  }

  function stepFind(delta) {
    if (state.findMatches.length === 0) return;
    state.findIndex = (state.findIndex + delta + state.findMatches.length) % state.findMatches.length;
    selectCurrentMatch();
  }

  let selectedNewFileTpl = TEMPLATES[0];

  function updateNewFileIcon() {
    el.newFileIconSlot.innerHTML = "";
    const name = el.newFileName.value.trim() || selectedNewFileTpl.filename;
    el.newFileIconSlot.appendChild(createFileIconEl(name, false));
  }

  function renderNewFileTemplates(filter = "") {
    const q = filter.trim().toLowerCase();
    el.newFileTemplates.innerHTML = "";
    for (const tpl of TEMPLATES) {
      if (q && !tpl.name.toLowerCase().includes(q) && !tpl.ext.toLowerCase().includes(q)) {
        continue;
      }
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "dialog-tpl-item" + (tpl === selectedNewFileTpl ? " selected" : "");
      btn.setAttribute("role", "option");
      btn.setAttribute("aria-selected", tpl === selectedNewFileTpl ? "true" : "false");

      if (tpl.icon) {
        const icon = document.createElement("img");
        icon.alt = "";
        icon.setAttribute("aria-hidden", "true");
        icon.className = "file-icon";
        icon.src = tpl.icon;
        btn.appendChild(icon);
      } else {
        btn.appendChild(createUiIconEl("file"));
      }

      const text = document.createElement("div");
      text.className = "dialog-tpl-text";
      const name = document.createElement("span");
      name.className = "dialog-tpl-name";
      name.textContent = tpl.name;
      const ext = document.createElement("span");
      ext.className = "dialog-tpl-ext";
      ext.textContent = `.${tpl.ext}`;
      text.appendChild(name);
      text.appendChild(ext);
      btn.appendChild(text);

      btn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        selectedNewFileTpl = tpl;
        const current = el.newFileName.value.trim();
        const dot = current.lastIndexOf(".");
        const stem = dot > 0 ? current.slice(0, dot) : (current || "untitled");
        el.newFileName.value = tpl.filename.startsWith("untitled.") ? `${stem}.${tpl.ext}` : tpl.filename;
        updateNewFileIcon();
        renderNewFileTemplates(el.newFileFilter.value);
        el.newFileName.focus();
      });

      el.newFileTemplates.appendChild(btn);
    }
  }

  function openNewFileModal() {
    selectedNewFileTpl = TEMPLATES[0];
    el.newFileName.value = selectedNewFileTpl.filename;
    el.newFileFilter.value = "";
    updateNewFileIcon();
    renderNewFileTemplates("");
    el.newFileModal.classList.remove("hidden");
    el.btnNew.setAttribute("aria-expanded", "true");
    el.newFileName.focus();
    const dot = el.newFileName.value.lastIndexOf(".");
    el.newFileName.setSelectionRange(0, dot > 0 ? dot : el.newFileName.value.length);
  }

  function closeNewFileModal() {
    el.newFileModal.classList.add("hidden");
    el.btnNew.setAttribute("aria-expanded", "false");
    el.editor.focus();
  }

  // Event bindings
  el.btnNew.addEventListener("click", (e) => {
    e.stopPropagation();
    if (el.newFileModal.classList.contains("hidden")) {
      openNewFileModal();
    } else {
      closeNewFileModal();
    }
  });
  el.btnNewFileClose.addEventListener("click", closeNewFileModal);
  el.btnNewFileCancel.addEventListener("click", closeNewFileModal);
  document.addEventListener("click", (e) => {
    if (
      !el.newFileModal.classList.contains("hidden") &&
      !el.newFileModal.contains(e.target) &&
      !el.btnNew.contains(e.target)
    ) {
      closeNewFileModal();
    }
  });
  el.newFileName.addEventListener("input", updateNewFileIcon);
  el.newFileFilter.addEventListener("input", () => renderNewFileTemplates(el.newFileFilter.value));
  el.newFileForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const tpl = selectedNewFileTpl || TEMPLATES[0];
    const rawName = el.newFileName.value.trim();
    const filename = rawName || tpl.filename;
    const content = tpl.content || "";
    createTab({
      name: filename,
      path: null,
      content,
      lang: detectLang(filename),
      dirty: content.length > 0,
    });
    closeNewFileModal();
  });
  el.actSettings.addEventListener("click", openSettingsWindow);

  function loadKeybindings() {
    try {
      const saved = JSON.parse(localStorage.getItem("pandace_keybindings") || "{}");
      return { ...DEFAULT_KEYBINDINGS, ...saved };
    } catch {
      return { ...DEFAULT_KEYBINDINGS };
    }
  }

  let keybindings = loadKeybindings();
  let recordingKbId = null;

  function saveKeybindings() {
    try {
      localStorage.setItem("pandace_keybindings", JSON.stringify(keybindings));
    } catch {}
    persistUserConfigToDisk();
    document.querySelectorAll("[data-kb]").forEach((node) => {
      const id = node.getAttribute("data-kb");
      if (keybindings[id]) node.textContent = keybindings[id];
    });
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

  function renderKeybindings() { /* settings UI lives in settings window */ }

  function closeAllMenus() {
    document.querySelectorAll(".menu-dropdown").forEach((m) => m.classList.add("hidden"));
    document.querySelectorAll(".menu-trigger").forEach((t) => t.setAttribute("aria-expanded", "false"));
  }

  function getLineBounds(text, pos) {
    const start = text.lastIndexOf("\n", Math.max(0, pos - 1)) + 1;
    let end = text.indexOf("\n", pos);
    if (end === -1) end = text.length;
    return [start, end];
  }

  function toggleLineComment() {
    const tab = activeTab();
    const text = el.editor.value;
    const [start, end] = getLineBounds(text, el.editor.selectionStart);
    const line = text.slice(start, end);
    const lang = tab ? tab.lang : "Plain Text";
    const prefix = ["Python", "Shell", "Ruby", "YAML", "TOML"].includes(lang) ? "# " : (lang === "Lua" ? "-- " : (lang === "Assembly" ? "; " : "// "));
    const next = line.startsWith(prefix) ? line.slice(prefix.length) : prefix + line;
    el.editor.value = text.slice(0, start) + next + text.slice(end);
    el.editor.selectionStart = el.editor.selectionEnd = start + next.length;
    el.editor.dispatchEvent(new Event("input"));
  }

  function moveOrCopyLine(dir, copy) {
    const text = el.editor.value;
    const lines = text.split("\n");
    const pos = el.editor.selectionStart;
    const idx = text.slice(0, pos).split("\n").length - 1;
    if (copy) {
      lines.splice(dir < 0 ? idx : idx + 1, 0, lines[idx]);
    } else {
      const target = idx + dir;
      if (target < 0 || target >= lines.length) return;
      [lines[idx], lines[target]] = [lines[target], lines[idx]];
    }
    el.editor.value = lines.join("\n");
    el.editor.dispatchEvent(new Event("input"));
  }

  function runCommand(cmd) {
    closeAllMenus();
    switch (cmd) {
      case "newFile": createTab(); break;
      case "newFileDialog": openNewFileModal(); break;
      case "openFile": openFileDialog(); break;
      case "openFolder": openFolderDialog(); break;
      case "workingDir": setWorkingDirDialog(); break;
      case "save": saveActive(false); break;
      case "saveAs": saveActive(true); break;
      case "closeTab": { const t = activeTab(); if (t) closeTab(t.id); break; }
      case "find": openFind(); break;
      case "toggleSidebar": toggleSidebar(); break;
      case "togglePanel": togglePanel(); break;
      case "commandPalette":
      case "quickOpen": openCommandPalette(); break;
      case "goLine": {
        const v = prompt("Go to line:", "1");
        if (v) { const ln = Math.max(1, Number(v)||1); const pos = (el.editor.value||"").split("\n").slice(0, ln-1).join("\n").length + (ln>1?1:0); el.editor.focus(); el.editor.selectionStart = el.editor.selectionEnd = pos; syncEditor(); }
        break;
      }
      case "runFile": runActiveFile(); break;
      case "toggleTheme": toggleTheme(); break;
      case "settings": openSettingsWindow(); break;
      case "checkUpdates": checkForUpdates(); break;
      case "toggleComment": toggleLineComment(); break;
      case "moveLineUp": moveOrCopyLine(-1, false); break;
      case "moveLineDown": moveOrCopyLine(1, false); break;
      case "copyLineUp": moveOrCopyLine(-1, true); break;
      case "copyLineDown": moveOrCopyLine(1, true); break;
      case "zoomIn": applySettings({ ...loadSettings(), fontSize: (Number(loadSettings().fontSize) || 13) + 1 }); break;
      case "zoomOut": applySettings({ ...loadSettings(), fontSize: (Number(loadSettings().fontSize) || 13) - 1 }); break;
      case "undo": document.execCommand("undo"); break;
      case "redo": document.execCommand("redo"); break;
      case "cut": document.execCommand("cut"); break;
      case "copy": document.execCommand("copy"); break;
      case "paste": document.execCommand("paste"); break;
      case "selectAll": el.editor.focus(); el.editor.select(); break;
      default: break;
    }
  }

  document.querySelectorAll(".menu-trigger").forEach((trigger) => {
    trigger.addEventListener("click", (e) => {
      e.stopPropagation();
      const name = trigger.getAttribute("data-menu");
      const panel = document.querySelector(`[data-menu-panel="${name}"]`);
      const wasHidden = panel.classList.contains("hidden");
      closeAllMenus();
      if (wasHidden) {
        panel.classList.remove("hidden");
        trigger.setAttribute("aria-expanded", "true");
      }
    });
  });
  document.querySelectorAll(".menu-action").forEach((btn) => {
    btn.addEventListener("click", () => runCommand(btn.getAttribute("data-cmd")));
  });
  document.addEventListener("click", closeAllMenus);

  el.btnSidebarOpen.addEventListener("click", openFolderDialog);
  el.btnSidebarWorkdir.addEventListener("click", setWorkingDirDialog);
  el.btnTheme.addEventListener("click", toggleTheme);
  el.btnUpdate?.addEventListener("click", async () => {
    if (pendingUpdate) {
      const ok = confirm(`Yeni sürüm hazır: ${pendingUpdate.version}\n\nŞimdi indirip kurulsun mu?`);
      if (!ok) return;
      try { await installPendingUpdate(); } catch (err) { setUpdateLabel("Hata"); setUpdatePercent(""); alert("Güncelleme başarısız: " + String(err)); }
      return;
    }
    checkForUpdates();
  });
  el.actExplorer.addEventListener("click", toggleSidebar);

  el.findInput.addEventListener("input", computeFindMatches);
  el.findInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      stepFind(e.shiftKey ? -1 : 1);
    } else if (e.key === "Escape") {
      e.preventDefault();
      closeFind();
    }
  });
  el.btnFindNext.addEventListener("click", () => stepFind(1));
  el.btnFindPrev.addEventListener("click", () => stepFind(-1));
  el.btnFindClose.addEventListener("click", closeFind);

  el.editor.addEventListener("input", () => {
    const tab = activeTab();
    if (tab) {
      tab.content = el.editor.value;
      if (!tab.dirty) {
        tab.dirty = true;
        renderTabs();
      }
    }
    syncHighlightAndLines();
    scheduleAutoSave();
  });

  el.editor.addEventListener("scroll", syncScroll);
  el.editor.addEventListener("click", updateStatusBar);
  el.editor.addEventListener("keyup", updateStatusBar);

  el.editor.addEventListener("keydown", (e) => {
    if (e.key === "Tab") {
      e.preventDefault();
      const start = el.editor.selectionStart;
      const end = el.editor.selectionEnd;
      const spaces = " ".repeat(state.tabSize || 4);
      el.editor.value = el.editor.value.slice(0, start) + spaces + el.editor.value.slice(end);
      el.editor.selectionStart = el.editor.selectionEnd = start + spaces.length;
      el.editor.dispatchEvent(new Event("input"));
    }
  });

  document.addEventListener("keydown", (e) => {
    if (recordingKbId) {
      e.preventDefault();
      if (e.key === "Escape") {
        recordingKbId = null;
        renderKeybindings();
        return;
      }
      const combo = eventToCombo(e);
      if (combo) {
        keybindings[recordingKbId] = combo;
        recordingKbId = null;
        saveKeybindings();
        renderKeybindings();
      }
      return;
    }
    if (e.key === "Escape") {
      if (el.commandPalette && !el.commandPalette.classList.contains("hidden")) {
        e.preventDefault();
        closeCommandPalette();
        return;
      }
      closeAllMenus();
      if (!el.newFileModal.classList.contains("hidden")) {
        e.preventDefault();
        closeNewFileModal();
        return;
      }
      if (!el.findBar.classList.contains("hidden")) {
        e.preventDefault();
        closeFind();
        return;
      }
    }
    const tag = ((e.target && e.target.tagName) || "").toLowerCase();
    const inField = (tag === "input" || tag === "textarea" || tag === "select") && e.target !== el.editor;
    if (inField) return;
    const combo = eventToCombo(e);
    if (!combo) return;
    for (const [cmd, binding] of Object.entries(keybindings)) {
      if (binding === combo) {
        e.preventDefault();
        runCommand(cmd);
        return;
      }
    }
  });

  function bindWindowControls() {
    const w = window.__TAURI__ && window.__TAURI__.window && window.__TAURI__.window.getCurrentWindow
      ? window.__TAURI__.window.getCurrentWindow()
      : null;
    if (!w) return;
    el.winMinimize?.addEventListener("click", () => w.minimize());
    el.winMaximize?.addEventListener("click", () => w.toggleMaximize());
    el.winClose?.addEventListener("click", () => w.close());
  }

  window.addEventListener("storage", (e) => {
    if (e.key === "pandace_settings") {
      applySettings(loadSettings(), false);
    }
    if (e.key === "pandace_keybindings") {
      keybindings = loadKeybindings();
    }
  });

  function updateStatusBar() {
    const tab = activeTab();
    const text = el.editor.value || "";
    const pos = el.editor.selectionStart || 0;
    const before = text.slice(0, pos);
    const ln = before.split("\n").length;
    const col = (before.split("\n").pop() || "").length + 1;
    if (el.statusCursor) el.statusCursor.textContent = `Ln ${ln}, Col ${col}`;
    if (el.statusIndent) el.statusIndent.textContent = `Spaces: ${state.tabSize || 4}`;
    if (el.statusEol) el.statusEol.textContent = "LF";
    if (el.statusLang) el.statusLang.textContent = tab ? tab.lang : "Plain Text";
  }

  function updateBreadcrumbs() {
    const tab = activeTab();
    if (!el.breadcrumbs) return;
    el.breadcrumbs.innerHTML = "";
    const parts = (tab && tab.path ? tab.path : (tab ? tab.name : "")).split(/[/\\]/).filter(Boolean);
    if (!parts.length) {
      const s = document.createElement("span");
      s.className = "breadcrumb muted-note";
      s.textContent = "No file open";
      el.breadcrumbs.appendChild(s);
      return;
    }
    parts.forEach((p, i) => {
      if (i > 0) { const sep = document.createElement("span"); sep.className = "breadcrumb-sep"; sep.textContent = "›"; el.breadcrumbs.appendChild(sep); }
      const b = document.createElement("span");
      b.className = "breadcrumb" + (i === parts.length - 1 ? " active" : "");
      b.textContent = p;
      el.breadcrumbs.appendChild(b);
    });
  }

  function updateMinimap() {
    if (!el.minimapContent) return;
    const show = loadSettings().minimap !== false;
    el.minimap?.classList.toggle("hidden", !show);
    const text = (el.editor.value || "").split("\n").slice(0, 400);
    el.minimapContent.textContent = text.map((l) => l.slice(0, 120)).join("\n");
  }

  function updateOutline() {
    if (!el.outlineList) return;
    const tab = activeTab();
    const text = el.editor.value || "";
    const lang = tab ? tab.lang : "";
    const items = [];
    const lines = text.split("\n");
    for (let i = 0; i < lines.length; i++) {
      const l = lines[i];
      let m = l.match(/^\s*(?:export\s+)?(?:async\s+)?function\s+([A-Za-z0-9_$]+)/) ||
              l.match(/^\s*(?:export\s+)?class\s+([A-Za-z0-9_$]+)/) ||
              l.match(/^\s*(?:pub\s+)?(?:async\s+)?fn\s+([A-Za-z0-9_]+)/) ||
              l.match(/^\s*def\s+([A-Za-z0-9_]+)/) ||
              l.match(/^\s*(?:const|let|var)\s+([A-Za-z0-9_$]+)\s*=\s*(?:async\s*)?\(/);
      if (m) items.push({ name: m[1], line: i + 1 });
      if (items.length > 60) break;
    }
    el.outlineList.innerHTML = "";
    if (!items.length) { el.outlineList.innerHTML = '<span class="muted-note">No symbols</span>'; return; }
    items.forEach((it) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "outline-item";
      b.textContent = it.name;
      b.addEventListener("click", () => {
        const pos = (el.editor.value || "").split("\n").slice(0, it.line - 1).join("\n").length + (it.line > 1 ? 1 : 0);
        el.editor.focus();
        el.editor.selectionStart = el.editor.selectionEnd = pos;
        syncEditor();
      });
      el.outlineList.appendChild(b);
    });
  }

  function setSidebarView(view) {
    if (view !== "explorer") return;
    state.sidebarView = view;
    el.viewExplorer?.classList.remove("hidden");
    el.actExplorer?.classList.add("active");
    el.actExplorer?.setAttribute("aria-pressed", "true");
    if (el.sidebarTitle) el.sidebarTitle.textContent = "EXPLORER";
    if (el.sidebar.classList.contains("hidden")) toggleSidebar(true);
    if (view === "scm") refreshScm();
  }

  function togglePanel(force) {
    if (!el.bottomPanel) return;
    const open = typeof force === "boolean" ? force : el.bottomPanel.classList.contains("hidden");
    el.bottomPanel.classList.toggle("hidden", !open);
    state.panelOpen = open;
  }

  function openPanelTab(name) {
    if (!el.bottomPanel) return;
    state.panelTab = name;
    document.querySelectorAll("[data-panel-tab]").forEach((b) => b.classList.toggle("active", b.dataset.panelTab === name));
    ["problems","output","debug","terminal"].forEach((n) => {
      const pane = document.getElementById(`panel-${n}`);
      pane?.classList.toggle("hidden", n !== name);
    });
    togglePanel(true);
    if (name === "terminal") requestAnimationFrame(() => { resizeTerminal(); el.terminalInput?.focus(); });
  }

  function appendTerminal(text) {
    if (!el.terminalOutput) return;
    const clean = String(text ?? "").replace(/\x1b\][^\x07]*(?:\x07|\x1b\\)/g, "").replace(/\x1b\[[0-?]*[ -/]*[@-~]/g, "");
    el.terminalOutput.textContent += clean;
    el.terminalOutput.scrollTop = el.terminalOutput.scrollHeight;
  }

  async function startTerminal() {
    const events = window.__TAURI__?.event;
    if (events?.listen && !terminalOutputListening) {
      await events.listen("terminal-output", (event) => appendTerminal(event.payload));
      terminalOutputListening = true;
    }
    await invoke("terminal_start", { cwd: state.workingDir || state.folderPath || null });
    resizeTerminal();
  }

  async function terminalWrite(data) {
    if (!terminalStartPromise) terminalStartPromise = startTerminal();
    await terminalStartPromise;
    try {
      await invoke("terminal_write", { data });
    } catch (error) {
      terminalStartPromise = startTerminal();
      await terminalStartPromise;
      await invoke("terminal_write", { data });
    }
  }

  function resizeTerminal() {
    if (!el.terminalOutput || !window.__TAURI__?.core?.invoke) return;
    const style = getComputedStyle(el.terminalOutput);
    const fontSize = parseFloat(style.fontSize) || 12;
    const lineHeight = parseFloat(style.lineHeight) || fontSize * 1.55;
    const cols = Math.max(20, Math.floor((el.terminalOutput.clientWidth - 28) / (fontSize * 0.62)));
    const rows = Math.max(5, Math.floor(el.terminalOutput.clientHeight / lineHeight));
    invoke("terminal_resize", { cols, rows }).catch(() => {});
  }

  function changeTerminalDirectory(dir) {
    if (!dir) return Promise.resolve();
    const command = navigator.platform.toLowerCase().includes("win")
      ? `cd /d "${dir.replace(/"/g, '""')}"\n`
      : `cd -- '${dir.replace(/'/g, "'\\''")}'\n`;
    return terminalWrite(command);
  }

  async function runActiveFile() {
    const tab = activeTab();
    if (!tab) return;
    const file = tab.path || tab.name;
    const ext = getExt(file);
    const win = navigator.platform.toLowerCase().includes("win");
    const cmdMap = win
      ? { py: `py -3 "${file}"`, js: `node "${file}"`, ts: `npx tsx "${file}"`, rs: `rustc "${file}" -o pandace_run.exe && pandace_run.exe`, go: `go run "${file}"`, sh: `bash "${file}"`, c: `cc "${file}" -o pandace_run.exe && pandace_run.exe`, cpp: `c++ "${file}" -o pandace_run.exe && pandace_run.exe`, java: `java "${file}"`, rb: `ruby "${file}"`, php: `php "${file}"`, lua: `lua "${file}"` }
      : { py: `python3 "${file}"`, js: `node "${file}"`, ts: `npx tsx "${file}"`, rs: `rustc "${file}" -o /tmp/pandace_run && /tmp/pandace_run`, go: `go run "${file}"`, sh: `bash "${file}"`, c: `cc "${file}" -o /tmp/pandace_run && /tmp/pandace_run`, cpp: `c++ "${file}" -o /tmp/pandace_run && /tmp/pandace_run`, java: `java "${file}"`, rb: `ruby "${file}"`, php: `php "${file}"`, lua: `lua "${file}"` };
    let cmd = cmdMap[ext];
    if (!tab.path) {
      appendTerminal(`[run] Save the file first to run it.`);
      openPanelTab("terminal");
      return;
    }
    if (!cmd) { appendTerminal(`[run] No runner for .${ext || "file"}`); openPanelTab("terminal"); return; }
    openPanelTab("terminal");
    try {
      await changeTerminalDirectory(state.workingDir || state.folderPath || ".");
      await terminalWrite(`${cmd}\n`);
    } catch (error) { appendTerminal(`\n[terminal] ${String(error)}\n`); }
  }

  function commandItems() {
    const cmds = [
      ["New Text File", "newFile"], ["New File...", "newFileDialog"], ["Open File...", "openFile"], ["Open Folder...", "openFolder"],
      ["Save", "save"], ["Save As...", "saveAs"], ["Close Editor", "closeTab"], ["Find", "find"], ["Toggle Sidebar", "toggleSidebar"],
      ["Toggle Panel", "togglePanel"], ["Toggle Theme", "toggleTheme"], ["Run Active File", "runFile"], ["Settings", "settings"], ["Go to Line...", "goLine"],
    ].map(([label, cmd]) => ({ label, kind: "command", run: () => runCommand(cmd) }));
    const tabs = state.tabs.map((t) => ({ label: `Open: ${t.name}`, kind: "tab", run: () => setActiveTab(t.id) }));
    return cmds.concat(tabs);
  }

  function openCommandPalette() {
    if (!el.commandPalette) return;
    el.commandPalette.classList.remove("hidden");
    el.commandPaletteInput.value = "";
    renderCommandPalette("");
    el.commandPaletteInput.focus();
  }
  function closeCommandPalette() { el.commandPalette?.classList.add("hidden"); }
  function renderCommandPalette(q) {
    const list = el.commandPaletteList;
    if (!list) return;
    const query = (q || "").toLowerCase();
    const items = commandItems().filter((it) => it.label.toLowerCase().includes(query)).slice(0, 30);
    list.innerHTML = "";
    items.forEach((it, idx) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "command-palette-item" + (idx === 0 ? " active" : "");
      b.textContent = it.label;
      b.addEventListener("click", () => { closeCommandPalette(); it.run(); });
      list.appendChild(b);
    });
  }

  function bindNewUi() {
    el.btnToggleSidebar?.addEventListener("click", () => toggleSidebar());
    el.btnTogglePanel?.addEventListener("click", () => togglePanel());
    el.btnCommandPalette?.addEventListener("click", openCommandPalette);
    el.btnTopbarSearch?.addEventListener("click", () => {
      if (el.findBar.classList.contains("hidden")) openFind();
      else closeFind();
    });
    document.querySelectorAll("[data-cmd]").forEach((btn) => {
      if (!btn.classList.contains("menu-action")) btn.addEventListener("click", () => runCommand(btn.dataset.cmd));
    });
    el.commandPalette?.addEventListener("click", (e) => { if (e.target === el.commandPalette) closeCommandPalette(); });
    el.commandPaletteInput?.addEventListener("input", (e) => renderCommandPalette(e.target.value));
    el.commandPaletteInput?.addEventListener("keydown", (e) => {
      if (e.key === "Escape") { e.preventDefault(); closeCommandPalette(); }
      if (e.key === "Enter") {
        e.preventDefault();
        const first = el.commandPaletteList?.querySelector(".command-palette-item");
        if (first) first.click();
      }
    });
    el.actExplorer?.addEventListener("click", () => {
      if (!el.sidebar.classList.contains("hidden")) { toggleSidebar(false); return; }
      setSidebarView("explorer");
    });
    document.querySelectorAll("[data-panel-tab]").forEach((b) => b.addEventListener("click", () => openPanelTab(b.dataset.panelTab)));
    el.btnPanelClose?.addEventListener("click", () => togglePanel(false));
    el.terminalInput?.addEventListener("keydown", async (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        const data = `${el.terminalInput.value}\n`;
        el.terminalInput.value = "";
        try { await terminalWrite(data); }
        catch (error) { appendTerminal(`\n[terminal] ${String(error)}\n`); }
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "c") {
        e.preventDefault(); el.terminalInput.value = "";
        try { await terminalWrite("\u0003"); } catch {}
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "d") {
        e.preventDefault();
        try { await terminalWrite("\u0004"); } catch {}
      } else if (e.key === "Tab" && !el.terminalInput.value) {
        e.preventDefault();
        try { await terminalWrite("\t"); } catch {}
      }
    });
    window.addEventListener("resize", resizeTerminal);
    document.querySelectorAll(".sidebar-section-toggle").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.section;
        const body = document.getElementById(`section-${id}`);
        const open = body?.classList.toggle("hidden") === false;
        btn.setAttribute("aria-expanded", open ? "true" : "false");
        const chev = btn.querySelector(".section-chevron");
        if (chev) chev.textContent = open ? "▾" : "▸";
        if (open && id === "outline") updateOutline();
      });
    });
  }

  async function boot() {
    await hydrateUserConfig();
    keybindings = loadKeybindings();
    bindWindowControls();
    bindNewUi();
    el.btnToggleSidebar?.setAttribute("aria-pressed", "true");
    applySettings(loadSettings());
    saveKeybindings();
    createTab();
    updateStatusBar();
    updateBreadcrumbs();
    terminalStartPromise = startTerminal();
    terminalStartPromise.catch((error) => setStatus(`Terminal failed to start: ${String(error)}`, true));
    setTimeout(() => { checkForUpdates({ silent: true }); }, 2500);
  }
  boot();
})();
