# PandaCE

Minimal VS Code-like desktop code editor built with Rust + Tauri v2 and plain HTML/CSS/JS.

## Run

Prerequisites: Rust toolchain and `tauri-cli` (`cargo install tauri-cli --version "^2"`), plus platform WebView dependencies for Tauri v2.

```bash
cargo tauri dev
```

Build release binary:

```bash
cargo tauri build
```

## Shortcuts

- `Ctrl+N`: New file
- `Ctrl+Shift+N`: Focus templates section in sidebar
- `Ctrl+O`: Open file
- `Ctrl+S`: Save
- `Ctrl+Shift+S`: Save As
- `Ctrl+W`: Close tab
- `Ctrl+F`: Find (case-insensitive, next/prev)

## Versioning

PandaCE follows Semantic Versioning (`MAJOR.MINOR.PATCH`). Update `CHANGELOG.md` on each release and tag releases as `vX.Y.Z`.
