# PandaCE

Minimal VS Code-like desktop code editor built in pure Rust with [`iced`](https://github.com/iced-rs/iced) and [`rfd`](https://github.com/PolyMeilex/rfd). No Tauri, no webview, no HTML/CSS/JS runtime.

## Run

Prerequisites: Rust toolchain (stable).

```bash
cargo run
```

Build release binary:

```bash
cargo build --release
```

## Features

- New File, Open File, Open Folder, Save, Save As (native dialogs)
- Multiple tabs with switch, close, and dirty indicator (`●`)
- Multiline monospace editor with line numbers gutter
- Sidebar Templates section (20 formats) with starter snippets containing `Star PandaCE on GitHub`
- Expandable folder file tree sidebar
- Working directory display (Save/Save As defaults to it)
- Case-insensitive Find (`Ctrl+F`) with Next/Prev
- Compact status line (path, language, cursor line/col, dirty state)
- Muted VS Code-like Dark and White themes toggle
- Non-panicking error banner in the UI

## Shortcuts

- `Ctrl+N`: New file
- `Ctrl+O`: Open file
- `Ctrl+S`: Save
- `Ctrl+Shift+S`: Save As
- `Ctrl+W`: Close tab
- `Ctrl+F`: Find (case-insensitive, next/prev)

## Versioning

PandaCE follows Semantic Versioning (`MAJOR.MINOR.PATCH`). Current version: `1.3.0`.
