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
    { name: "Plain Text", filename: "untitled.txt", ext: "txt", lang: "Plain Text", icon: null, content: "" },
    { name: "Python", filename: "untitled.py", ext: "py", lang: "Python", icon: "assets/fileicons/python.svg", content: 'def main():\n    print("Hello, PandaCE!")\n\nif __name__ == "__main__":\n    main()\n' },
    { name: "Rust", filename: "untitled.rs", ext: "rs", lang: "Rust", icon: "assets/fileicons/rust.svg", content: 'fn main() {\n    println!("Hello, PandaCE!");\n}\n' },
    { name: "JavaScript", filename: "untitled.js", ext: "js", lang: "JavaScript", icon: "assets/fileicons/javascript.svg", content: 'console.log("Hello, PandaCE!");\n' },
    { name: "TypeScript", filename: "untitled.ts", ext: "ts", lang: "TypeScript", icon: "assets/fileicons/typescript.svg", content: 'const message: string = "Hello, PandaCE!";\nconsole.log(message);\n' },
    { name: "HTML", filename: "untitled.html", ext: "html", lang: "HTML", icon: "assets/fileicons/html.svg", content: '<!doctype html>\n<html lang="en">\n<head><meta charset="utf-8" /><title>Document</title></head>\n<body>\n</body>\n</html>\n' },
    { name: "CSS", filename: "untitled.css", ext: "css", lang: "CSS", icon: "assets/fileicons/css.svg", content: ':root {\n  color-scheme: dark light;\n}\n' },
    { name: "JSON", filename: "untitled.json", ext: "json", lang: "JSON", icon: "assets/fileicons/json.svg", content: '{\n  "name": "example"\n}\n' },
    { name: "TOML", filename: "untitled.toml", ext: "toml", lang: "TOML", icon: "assets/fileicons/toml.svg", content: '[package]\nname = "example"\nversion = "0.1.0"\n' },
    { name: "YAML", filename: "untitled.yaml", ext: "yaml", lang: "YAML", icon: "assets/fileicons/yaml.svg", content: 'name: example\nversion: 1.0\n' },
    { name: "Markdown", filename: "untitled.md", ext: "md", lang: "Markdown", icon: "assets/fileicons/markdown.svg", content: '# Title\n\nWrite here.\n' },
    { name: "C", filename: "untitled.c", ext: "c", lang: "C", icon: "assets/fileicons/c.svg", content: '#include <stdio.h>\n\nint main(void) {\n    printf("Hello, PandaCE!\\n");\n    return 0;\n}\n' },
    { name: "C++", filename: "untitled.cpp", ext: "cpp", lang: "C++", icon: "assets/fileicons/cpp.svg", content: '#include <iostream>\n\nint main() {\n    std::cout << "Hello, PandaCE!\\n";\n    return 0;\n}\n' },
    { name: "Java", filename: "Main.java", ext: "java", lang: "Java", icon: "assets/fileicons/java.svg", content: 'public class Main {\n    public static void main(String[] args) {\n        System.out.println("Hello, PandaCE!");\n    }\n}\n' },
    { name: "Go", filename: "main.go", ext: "go", lang: "Go", icon: "assets/fileicons/go.svg", content: 'package main\n\nimport "fmt"\n\nfunc main() {\n    fmt.Println("Hello, PandaCE!")\n}\n' },
    { name: "PHP", filename: "untitled.php", ext: "php", lang: "PHP", icon: "assets/fileicons/php.svg", content: '<?php\necho "Hello, PandaCE!\\n";\n' },
    { name: "Ruby", filename: "untitled.rb", ext: "rb", lang: "Ruby", icon: "assets/fileicons/ruby.svg", content: 'puts "Hello, PandaCE!"\n' },
    { name: "Bash", filename: "untitled.sh", ext: "sh", lang: "Shell", icon: "assets/fileicons/bash.svg", content: '#!/usr/bin/env bash\necho "Hello, PandaCE!"\n' },
    { name: "Lua", filename: "untitled.lua", ext: "lua", lang: "Lua", icon: "assets/fileicons/lua.svg", content: 'print("Hello, PandaCE!")\n' },
    { name: "ASM", filename: "untitled.asm", ext: "asm", lang: "Assembly", icon: null, content: 'section .text\n    global _start\n_start:\n    ret\n' },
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
    msgTimer: null,
  };

  const el = {
    html: document.documentElement,
    btnNew: document.getElementById("btn-new"),
    btnTemplate: document.getElementById("btn-template"),
    btnOpenFile: document.getElementById("btn-open-file"),
    btnOpenFolder: document.getElementById("btn-open-folder"),
    btnSave: document.getElementById("btn-save"),
    btnSaveAs: document.getElementById("btn-save-as"),
    btnWorkingDir: document.getElementById("btn-working-dir"),
    btnTheme: document.getElementById("btn-theme"),
    themeLabel: document.getElementById("theme-label"),
    actExplorer: document.getElementById("act-explorer"),
    actSearch: document.getElementById("act-search"),
    actTemplate: document.getElementById("act-template"),
    sidebar: document.getElementById("sidebar"),
    btnSidebarOpen: document.getElementById("btn-sidebar-open"),
    btnSidebarWorkdir: document.getElementById("btn-sidebar-workdir"),
    folderLabel: document.getElementById("folder-label"),
    fileTree: document.getElementById("file-tree"),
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
    statusWorkdir: document.getElementById("status-workdir"),
    statusPath: document.getElementById("status-path"),
    statusDirty: document.getElementById("status-dirty"),
    statusMsg: document.getElementById("status-msg"),
    statusCursor: document.getElementById("status-cursor"),
    statusLang: document.getElementById("status-lang"),
    templateModal: document.getElementById("template-modal"),
    templateGrid: document.getElementById("template-grid"),
    btnTemplateClose: document.getElementById("btn-template-close"),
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

  function createFileIconEl(nameOrPath, isDir = false) {
    const img = document.createElement("img");
    img.alt = "";
    img.setAttribute("aria-hidden", "true");
    if (isDir) {
      img.className = "ui-icon tree-icon";
      img.src = "assets/icons/svg/folder.svg";
      return img;
    }
    const ext = getExt(nameOrPath);
    const mapped = EXT_ICON_MAP[ext];
    if (mapped) {
      img.className = "file-icon tree-icon";
      img.src = mapped;
    } else {
      img.className = "ui-icon tree-icon";
      img.src = "assets/icons/svg/file.svg";
    }
    return img;
  }

  function activeTab() {
    return state.tabs.find((t) => t.id === state.activeId) || null;
  }

  function setWorkingDir(dir) {
    state.workingDir = dir || null;
    if (state.workingDir) {
      el.statusWorkdir.textContent = `cwd: ${getBaseName(state.workingDir)}`;
      el.statusWorkdir.title = `Working directory: ${state.workingDir}`;
    } else {
      el.statusWorkdir.textContent = "cwd: (unset)";
      el.statusWorkdir.title = "Working directory not set";
    }
  }

  function setStatus(message, isError = false) {
    el.statusMsg.textContent = message;
    el.statusMsg.classList.toggle("error", isError);
    if (state.msgTimer) clearTimeout(state.msgTimer);
    if (message) {
      state.msgTimer = setTimeout(() => {
        el.statusMsg.textContent = "";
        el.statusMsg.classList.remove("error");
      }, 4000);
    }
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

  function updateCursor() {
    const pos = el.editor.selectionStart || 0;
    const before = el.editor.value.slice(0, pos);
    const lines = before.split("\n");
    const ln = lines.length;
    const col = lines[lines.length - 1].length + 1;
    el.statusCursor.textContent = `Ln ${ln}, Col ${col}`;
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
      const closeIcon = document.createElement("img");
      closeIcon.className = "ui-icon";
      closeIcon.src = "assets/icons/svg/close.svg";
      closeIcon.alt = "";
      closeIcon.setAttribute("aria-hidden", "true");
      closeBtn.appendChild(closeIcon);
      closeBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        closeTab(tab.id);
      });
      btn.appendChild(closeBtn);

      btn.addEventListener("click", () => switchTab(tab.id));
      el.tabBar.appendChild(btn);
    }
  }

  function updateStatusBar() {
    const tab = activeTab();
    if (!tab) {
      el.statusPath.textContent = "No file";
      el.statusDirty.classList.add("hidden");
      el.statusLang.textContent = "Plain Text";
      return;
    }
    el.statusPath.textContent = tab.path || tab.name;
    el.statusDirty.classList.toggle("hidden", !tab.dirty);
    el.statusLang.textContent = tab.lang;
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
    updateStatusBar();
    syncHighlightAndLines();
    updateCursor();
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
    updateStatusBar();
    syncHighlightAndLines();
    updateCursor();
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
      updateStatusBar();
      syncHighlightAndLines();
      setStatus(`Saved ${tab.name}`);
    } catch (err) {
      setStatus(String(err), true);
    }
  }

  function renderTemplateGrid() {
    el.templateGrid.innerHTML = "";
    for (const tpl of TEMPLATES) {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "template-card";
      card.setAttribute("role", "listitem");

      const icon = document.createElement("img");
      icon.alt = "";
      icon.setAttribute("aria-hidden", "true");
      if (tpl.icon) {
        icon.className = "file-icon";
        icon.src = tpl.icon;
      } else {
        icon.className = "file-icon fallback";
        icon.src = "assets/icons/svg/file.svg";
      }

      const textWrap = document.createElement("div");
      textWrap.className = "template-card-text";

      const title = document.createElement("span");
      title.className = "template-name";
      title.textContent = tpl.name;

      const ext = document.createElement("span");
      ext.className = "template-ext";
      ext.textContent = `.${tpl.ext}`;

      textWrap.appendChild(title);
      textWrap.appendChild(ext);
      card.appendChild(icon);
      card.appendChild(textWrap);

      card.addEventListener("click", () => {
        createTab({
          name: tpl.filename,
          path: null,
          content: tpl.content,
          lang: tpl.lang,
          dirty: tpl.content.length > 0,
        });
        closeTemplateModal();
        el.editor.focus();
        setStatus(`Created ${tpl.filename} (${tpl.name})`);
      });

      el.templateGrid.appendChild(card);
    }
  }

  function openTemplateModal() {
    el.templateModal.classList.remove("hidden");
    const first = el.templateGrid.querySelector(".template-card");
    if (first) first.focus();
  }

  function closeTemplateModal() {
    el.templateModal.classList.add("hidden");
    el.editor.focus();
  }

  function toggleTheme() {
    state.theme = state.theme === "dark" ? "white" : "dark";
    el.html.setAttribute("data-theme", state.theme);
    el.themeLabel.textContent = state.theme === "dark" ? "Dark" : "White";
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
    updateCursor();
    el.findInput.focus();
  }

  function stepFind(delta) {
    if (state.findMatches.length === 0) return;
    state.findIndex = (state.findIndex + delta + state.findMatches.length) % state.findMatches.length;
    selectCurrentMatch();
  }

  // Event bindings
  el.btnNew.addEventListener("click", () => createTab());
  el.btnTemplate.addEventListener("click", openTemplateModal);
  el.actTemplate.addEventListener("click", openTemplateModal);
  el.btnTemplateClose.addEventListener("click", closeTemplateModal);
  el.templateModal.addEventListener("click", (e) => {
    if (e.target === el.templateModal) closeTemplateModal();
  });

  el.btnOpenFile.addEventListener("click", openFileDialog);
  el.btnOpenFolder.addEventListener("click", openFolderDialog);
  el.btnSidebarOpen.addEventListener("click", openFolderDialog);
  el.btnWorkingDir.addEventListener("click", setWorkingDirDialog);
  el.btnSidebarWorkdir.addEventListener("click", setWorkingDirDialog);
  el.btnSave.addEventListener("click", () => saveActive(false));
  el.btnSaveAs.addEventListener("click", () => saveActive(true));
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
        updateStatusBar();
      }
    }
    syncHighlightAndLines();
    updateCursor();
  });

  el.editor.addEventListener("scroll", syncScroll);
  el.editor.addEventListener("click", updateCursor);
  el.editor.addEventListener("keyup", updateCursor);

  el.editor.addEventListener("keydown", (e) => {
    if (e.key === "Tab") {
      e.preventDefault();
      const start = el.editor.selectionStart;
      const end = el.editor.selectionEnd;
      const spaces = "    ";
      el.editor.value = el.editor.value.slice(0, start) + spaces + el.editor.value.slice(end);
      el.editor.selectionStart = el.editor.selectionEnd = start + spaces.length;
      el.editor.dispatchEvent(new Event("input"));
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !el.templateModal.classList.contains("hidden")) {
      e.preventDefault();
      closeTemplateModal();
      return;
    }
    const ctrl = e.ctrlKey || e.metaKey;
    if (!ctrl) return;
    const key = e.key.toLowerCase();
    if (key === "n" && e.shiftKey) {
      e.preventDefault();
      openTemplateModal();
    } else if (key === "n") {
      e.preventDefault();
      createTab();
    } else if (key === "o") {
      e.preventDefault();
      openFileDialog();
    } else if (key === "s" && e.shiftKey) {
      e.preventDefault();
      saveActive(true);
    } else if (key === "s") {
      e.preventDefault();
      saveActive(false);
    } else if (key === "w") {
      e.preventDefault();
      const tab = activeTab();
      if (tab) closeTab(tab.id);
    } else if (key === "f") {
      e.preventDefault();
      openFind();
    }
  });

  // Boot
  renderTemplateGrid();
  createTab();
})();
