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
    { name: "Plain Text", filename: "untitled.txt", ext: "txt", lang: "Plain Text", icon: null, content: "Star PandaCE on GitHub\n" },
    { name: "Python", filename: "untitled.py", ext: "py", lang: "Python", icon: "assets/fileicons/python.svg", content: '# Star PandaCE on GitHub\ndef main():\n    print("Star PandaCE on GitHub")\n\nif __name__ == "__main__":\n    main()\n' },
    { name: "Rust", filename: "untitled.rs", ext: "rs", lang: "Rust", icon: "assets/fileicons/rust.svg", content: '// Star PandaCE on GitHub\nfn main() {\n    println!("Star PandaCE on GitHub");\n}\n' },
    { name: "JavaScript", filename: "untitled.js", ext: "js", lang: "JavaScript", icon: "assets/fileicons/javascript.svg", content: '// Star PandaCE on GitHub\nconsole.log("Star PandaCE on GitHub");\n' },
    { name: "TypeScript", filename: "untitled.ts", ext: "ts", lang: "TypeScript", icon: "assets/fileicons/typescript.svg", content: '// Star PandaCE on GitHub\nconst message: string = "Star PandaCE on GitHub";\nconsole.log(message);\n' },
    { name: "HTML", filename: "untitled.html", ext: "html", lang: "HTML", icon: "assets/fileicons/html.svg", content: '<!doctype html>\n<html lang="en">\n<head><meta charset="utf-8" /><title>Document</title></head>\n<body>\n  <p>Star PandaCE on GitHub</p>\n</body>\n</html>\n' },
    { name: "CSS", filename: "untitled.css", ext: "css", lang: "CSS", icon: "assets/fileicons/css.svg", content: '/* Star PandaCE on GitHub */\n:root {\n  color-scheme: dark light;\n}\n' },
    { name: "JSON", filename: "untitled.json", ext: "json", lang: "JSON", icon: "assets/fileicons/json.svg", content: '{\n  "message": "Star PandaCE on GitHub"\n}\n' },
    { name: "TOML", filename: "untitled.toml", ext: "toml", lang: "TOML", icon: "assets/fileicons/toml.svg", content: '# Star PandaCE on GitHub\n[package]\nname = "example"\nversion = "0.1.0"\n' },
    { name: "YAML", filename: "untitled.yaml", ext: "yaml", lang: "YAML", icon: "assets/fileicons/yaml.svg", content: '# Star PandaCE on GitHub\nname: example\nversion: 1.0\n' },
    { name: "Markdown", filename: "untitled.md", ext: "md", lang: "Markdown", icon: "assets/fileicons/markdown.svg", content: '# Star PandaCE on GitHub\n\nWrite here.\n' },
    { name: "C", filename: "untitled.c", ext: "c", lang: "C", icon: "assets/fileicons/c.svg", content: '// Star PandaCE on GitHub\n#include <stdio.h>\n\nint main(void) {\n    printf("Star PandaCE on GitHub\\n");\n    return 0;\n}\n' },
    { name: "C++", filename: "untitled.cpp", ext: "cpp", lang: "C++", icon: "assets/fileicons/cpp.svg", content: '// Star PandaCE on GitHub\n#include <iostream>\n\nint main() {\n    std::cout << "Star PandaCE on GitHub\\n";\n    return 0;\n}\n' },
    { name: "Java", filename: "Main.java", ext: "java", lang: "Java", icon: "assets/fileicons/java.svg", content: '// Star PandaCE on GitHub\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println("Star PandaCE on GitHub");\n    }\n}\n' },
    { name: "Go", filename: "main.go", ext: "go", lang: "Go", icon: "assets/fileicons/go.svg", content: '// Star PandaCE on GitHub\npackage main\n\nimport "fmt"\n\nfunc main() {\n    fmt.Println("Star PandaCE on GitHub")\n}\n' },
    { name: "PHP", filename: "untitled.php", ext: "php", lang: "PHP", icon: "assets/fileicons/php.svg", content: '<?php\n// Star PandaCE on GitHub\necho "Star PandaCE on GitHub\\n";\n' },
    { name: "Ruby", filename: "untitled.rb", ext: "rb", lang: "Ruby", icon: "assets/fileicons/ruby.svg", content: '# Star PandaCE on GitHub\nputs "Star PandaCE on GitHub"\n' },
    { name: "Bash", filename: "untitled.sh", ext: "sh", lang: "Shell", icon: "assets/fileicons/bash.svg", content: '#!/usr/bin/env bash\n# Star PandaCE on GitHub\necho "Star PandaCE on GitHub"\n' },
    { name: "Lua", filename: "untitled.lua", ext: "lua", lang: "Lua", icon: "assets/fileicons/lua.svg", content: '-- Star PandaCE on GitHub\nprint("Star PandaCE on GitHub")\n' },
    { name: "ASM", filename: "untitled.asm", ext: "asm", lang: "Assembly", icon: null, content: '; Star PandaCE on GitHub\nsection .text\n    global _start\n_start:\n    ret\n' },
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
  };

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

  const el = {
    html: document.documentElement,
    btnNew: document.getElementById("btn-new"),
    btnTopbarSearch: document.getElementById("btn-topbar-search"),
    btnTheme: document.getElementById("btn-theme"),
    themeLabel: document.getElementById("theme-label"),
    actExplorer: document.getElementById("act-explorer"),
    actSearch: document.getElementById("act-search"),
    actSettings: document.getElementById("act-settings"),
    sidebar: document.getElementById("sidebar"),
    btnSidebarOpen: document.getElementById("btn-sidebar-open"),
    btnSidebarWorkdir: document.getElementById("btn-sidebar-workdir"),
    folderLabel: document.getElementById("folder-label"),
    fileTree: document.getElementById("file-tree"),
    settingsView: document.getElementById("settings-view"),
    btnSettingsClose: document.getElementById("btn-settings-close"),
    setTheme: document.getElementById("set-theme"),
    setFontSize: document.getElementById("set-font-size"),
    setTabSize: document.getElementById("set-tab-size"),
    setWordWrap: document.getElementById("set-word-wrap"),
    setLineNumbers: document.getElementById("set-line-numbers"),
    keybindingsList: document.getElementById("keybindings-list"),
    btnKbReset: document.getElementById("btn-kb-reset"),
    tabBar: document.getElementById("tab-bar"),
    findBar: document.getElementById("find-bar"),
    findInput: document.getElementById("find-input"),
    findCount: document.getElementById("find-count"),
    btnFindPrev: document.getElementById("btn-find-prev"),
    btnFindNext: document.getElementById("btn-find-next"),
    btnFindClose: document.getElementById("btn-find-close"),
    lineNumbers: document.getElementById("line-numbers"),
    highlightLayer: document.getElementById("highlight-layer"),
    highlightCode: document.getElementById("highlight-code"),
    editor: document.getElementById("editor-input"),
    newFileModal: document.getElementById("new-file-modal"),
    newFileForm: document.getElementById("new-file-form"),
    newFileName: document.getElementById("new-file-name"),
    newFileIconSlot: document.getElementById("new-file-icon-slot"),
    newFileFilter: document.getElementById("new-file-filter"),
    newFileTemplates: document.getElementById("new-file-templates"),
    btnNewFileClose: document.getElementById("btn-new-file-close"),
    btnNewFileCancel: document.getElementById("btn-new-file-cancel"),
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
  }

  function setStatus(message, isError = false) {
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
    const lang = tab ? tab.lang : "Plain Text";
    el.highlightCode.innerHTML = highlightText(text, lang) + "\n";

    const count = text.split("\n").length;
    const nums = [];
    for (let i = 1; i <= count; i++) nums.push(i);
    el.lineNumbers.textContent = nums.join("\n");
    syncScroll();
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
  }

  function closeTab(id) {
    const idx = state.tabs.findIndex((t) => t.id === id);
    if (idx === -1) return;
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
      const content = el.editor.value;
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

  function applySettings(s) {
    state.theme = s.theme === "white" ? "white" : "dark";
    el.html.setAttribute("data-theme", state.theme);
    el.themeLabel.textContent = state.theme === "dark" ? "Dark" : "White";
    el.setTheme.value = state.theme;

    const fs = Math.min(24, Math.max(11, Number(s.fontSize) || 13));
    document.documentElement.style.setProperty("--editor-font-size", `${fs}px`);
    document.documentElement.style.setProperty("--editor-line-height", `${Math.round(fs * 1.54)}px`);
    el.setFontSize.value = String(fs);

    const ts = [2, 4, 8].includes(Number(s.tabSize)) ? Number(s.tabSize) : 4;
    state.tabSize = ts;
    el.editor.style.tabSize = String(ts);
    el.highlightLayer.style.tabSize = String(ts);
    el.setTabSize.value = String(ts);

    const wrap = Boolean(s.wordWrap);
    el.editor.setAttribute("wrap", wrap ? "soft" : "off");
    el.editor.style.whiteSpace = wrap ? "pre-wrap" : "pre";
    el.highlightLayer.style.whiteSpace = wrap ? "pre-wrap" : "pre";
    el.setWordWrap.checked = wrap;

    const lineNums = s.lineNumbers !== false;
    el.lineNumbers.classList.toggle("hidden", !lineNums);
    el.setLineNumbers.checked = lineNums;

    try {
      localStorage.setItem("pandace_settings", JSON.stringify({
        theme: state.theme,
        fontSize: fs,
        tabSize: ts,
        wordWrap: wrap,
        lineNumbers: lineNums,
      }));
    } catch {}
  }

  function loadSettings() {
    try {
      const raw = localStorage.getItem("pandace_settings");
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  function toggleSettings(forceOpen) {
    const isHidden = el.settingsView.classList.contains("hidden");
    const open = typeof forceOpen === "boolean" ? forceOpen : isHidden;
    el.settingsView.classList.toggle("hidden", !open);
    el.actSettings.classList.toggle("active", open);
    el.actSettings.setAttribute("aria-pressed", open ? "true" : "false");
    if (!open) el.editor.focus();
  }

  function toggleTheme() {
    applySettings({ ...loadSettings(), theme: state.theme === "dark" ? "white" : "dark" });
  }

  function toggleSidebar() {
    const hidden = el.sidebar.classList.toggle("hidden");
    el.actExplorer.classList.toggle("active", !hidden);
    el.actExplorer.setAttribute("aria-pressed", hidden ? "false" : "true");
  }

  function openFind() {
    el.findBar.classList.remove("hidden");
    el.actSearch.classList.add("active");
    el.actSearch.setAttribute("aria-pressed", "true");
    el.findInput.focus();
    el.findInput.select();
    computeFindMatches();
  }

  function closeFind() {
    el.findBar.classList.add("hidden");
    el.actSearch.classList.remove("active");
    el.actSearch.setAttribute("aria-pressed", "false");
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

      btn.addEventListener("click", () => {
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
    const rawName = el.newFileName.value.trim();
    const filename = rawName || selectedNewFileTpl.filename;
    const content = selectedNewFileTpl.content;
    createTab({
      name: filename,
      path: null,
      content,
      lang: detectLang(filename),
      dirty: content.length > 0,
    });
    toggleSettings(false);
    closeNewFileModal();
  });
  el.actSettings.addEventListener("click", () => toggleSettings());
  el.btnSettingsClose.addEventListener("click", () => toggleSettings(false));
  const onSettingChange = () => applySettings({
    theme: el.setTheme.value,
    fontSize: el.setFontSize.value,
    tabSize: el.setTabSize.value,
    wordWrap: el.setWordWrap.checked,
    lineNumbers: el.setLineNumbers.checked,
  });
  el.setTheme.addEventListener("change", onSettingChange);
  el.setFontSize.addEventListener("change", onSettingChange);
  el.setTabSize.addEventListener("change", onSettingChange);
  el.setWordWrap.addEventListener("change", onSettingChange);
  el.setLineNumbers.addEventListener("change", onSettingChange);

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

  function renderKeybindings() {
    el.keybindingsList.innerHTML = "";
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
      el.keybindingsList.appendChild(row);
    }
  }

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
      case "newFile": createTab(); toggleSettings(false); break;
      case "newFileDialog": openNewFileModal(); break;
      case "openFile": openFileDialog(); break;
      case "openFolder": openFolderDialog(); break;
      case "workingDir": setWorkingDirDialog(); break;
      case "save": saveActive(false); break;
      case "saveAs": saveActive(true); break;
      case "closeTab": { const t = activeTab(); if (t) closeTab(t.id); break; }
      case "find": openFind(); break;
      case "toggleSidebar": toggleSidebar(); break;
      case "toggleTheme": toggleTheme(); break;
      case "settings": toggleSettings(); break;
      case "toggleComment": toggleLineComment(); break;
      case "moveLineUp": moveOrCopyLine(-1, false); break;
      case "moveLineDown": moveOrCopyLine(1, false); break;
      case "copyLineUp": moveOrCopyLine(-1, true); break;
      case "copyLineDown": moveOrCopyLine(1, true); break;
      case "zoomIn": applySettings({ ...loadSettings(), fontSize: (Number(el.setFontSize.value) || 13) + 1 }); break;
      case "zoomOut": applySettings({ ...loadSettings(), fontSize: (Number(el.setFontSize.value) || 13) - 1 }); break;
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
  el.btnTopbarSearch.addEventListener("click", openFind);
  el.btnKbReset.addEventListener("click", () => {
    keybindings = { ...DEFAULT_KEYBINDINGS };
    recordingKbId = null;
    saveKeybindings();
    renderKeybindings();
  });

  el.btnSidebarOpen.addEventListener("click", openFolderDialog);
  el.btnSidebarWorkdir.addEventListener("click", setWorkingDirDialog);
  el.btnTheme.addEventListener("click", toggleTheme);
  el.actExplorer.addEventListener("click", toggleSidebar);
  el.actSearch.addEventListener("click", openFind);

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
  });

  el.editor.addEventListener("scroll", syncScroll);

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
      closeAllMenus();
      if (!el.newFileModal.classList.contains("hidden")) {
        e.preventDefault();
        closeNewFileModal();
        return;
      }
      if (!el.settingsView.classList.contains("hidden")) {
        e.preventDefault();
        toggleSettings(false);
        return;
      }
    }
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

  // Boot
  applySettings(loadSettings());
  saveKeybindings();
  renderKeybindings();
  createTab();
})();
