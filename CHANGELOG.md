# Changelog

All notable changes to this project will be documented in this file.

Format based on Keep a Changelog. Versioning: Semantic Versioning (MAJOR.MINOR.PATCH).

## [Unreleased]

## [1.9.3] - 2026-12-22

### Changed
- Reworked top bar and overall layout; toolbar adapts better to narrow windows, with updated shared icons and theme surfaces.
- Refreshed app icons and unified Explorer/settings/panel/window-control icon style.
- Settings screen reorganized to match existing sections; fixed scrolling and narrow-window layout.
- New-file starter templates replaced with generic examples.
- Settings and keybindings now stored in `~/.pandace/settings.json` (Linux/macOS) or `%USERPROFILE%\.pandace\settings.json` (Windows).

### Added
- Welcome actions in the empty editor.
- Missing terminal panel, terminal tabs, and status bar.
- Persistent terminal shell session (PTY on Linux/macOS; persistent `cmd.exe` pipe session on Windows) with live output, Ctrl+C/Ctrl+D, and resize support.
- Unsaved-changes confirmation when closing a file.
- Auto-save and “trim trailing whitespace on save” options.

### Removed
- Run button (Run Active File still available via Command Palette and `Ctrl+F5`).
- Left Search/Source Control/branch sidebar sections and unused related code.

### Fixed
- Explorer open/close toggle behavior.
- Top-right search button toggles the find bar; `Ctrl+F`/`Escape` keep find-bar state in sync.

## [1.9.2] - 2026-12-22

### Changed
- Update download percentage shown clearly at the top right.

## [1.9.1] - 2026-12-22

### Added
- Automatic update check on startup (top-right indicator).
- Download progress shown while updating.
- Version shown at bottom-left in Settings.

## [1.9.0] - 2026-12-22

### Added
- Update button in the top-right toolbar.

### Changed
- Updater checks `latest.json` from the repository (raw) instead of release asset endpoint.

## [1.8.3] - 2026-12-22

### Changed
- Removed branch indicator from Source Control panel.

### Fixed
- Unreadable white select dropdowns in Settings.

## [1.8.2] - 2026-12-22

### Added
- "Check for Updates..." action connected to GitHub Releases (Tauri updater).
- Release workflow now builds updater artifacts for Windows/macOS/Linux.

## [1.8.1] - 2026-12-22

### Changed
- Restored the previous top bar layout.

## [1.8.0] - 2026-12-22

### Changed
- Rebuilt top bar to match the Figma layout (menus, centered command palette, layout/window controls).
- Removed bottom console/panel from the main UI.
- Fixed New File template selection/creation flow.
- Bumped app version to 1.8.0.

## [1.7.2] - 2026-12-22

### Changed
- Fixed top menu dropdown layering/overlap issue.
- Removed status bar and run button from the main UI.
- Minor theme-aware menu styling fixes.
- Bumped app version to 1.7.2.

## [1.7.1] - 2026-12-22

### Changed
- Fixed keyboard shortcut handling when focus is inside inputs.
- Redesigned Settings window to match the Figma-style layout (search, categories, settings list).
- Added extra themes (GitHub Dark, One Dark, Solarized Dark) and refreshed theme names.
- Simplified terminal panel to match the Figma layout.
- Bumped app version to 1.7.1.

## [1.7.0] - 2026-12-22

### Added
- Command palette (Ctrl+P) for quick command/file switching.
- Activity bar views for Search, Source Control, and Run (extensions excluded).
- Sidebar Outline and Timeline sections.
- Breadcrumbs bar showing the active file path.
- Bottom panel with Problems, Output, Debug Console, and Terminal tabs.
- Status bar with branch, cursor position, indentation, encoding, EOL, and language.
- Minimap toggle and editor settings for font family, format on save, and auto save.
- Go/Run menus and layout toggles for sidebar/panel.

### Changed
- Bumped app version to 1.7.0.

## [1.6.0] - 2026-12-22

### Added
- 8 selectable color themes (Dark, Light, Midnight, Nord, Dracula, Catppuccin, Rosé Pine, Monokai) with visual theme cards in Settings.
- Tabbed Settings window sections (Appearance, Editor, Keybindings).

### Changed
- Refreshed UI colors and styling for a cleaner, more modern look.
- Settings window opens larger for better readability.
- Bumped app version to 1.6.0.

## [1.5.0] - 2026-12-21

### Added
- VS Code-style top menu bar (`File`, `Edit`, `Selection`, `View`) with dropdown menus and centered `Search` bar.
- Downward-opening New File dropdown with live file icon and template filter.
- Settings view (`Ctrl+,`) with Appearance, Editor options, and persisted preferences (`localStorage`).
- Customizable Keybindings section in Settings with VS Code defaults and one-click reset.

### Changed
- Removed left sidebar Templates section.
- Moved Settings gear icon to the bottom of the activity bar.
- Bumped app version to 1.5.0.

## [1.4.0] - 2026-12-21

### Changed
- Reverted to Tauri v2 + Rust desktop architecture after iced runtime panic.
- Restored v1.2.0 editor UI/features as stable base.

## [1.3.0] - 2026-12-21

### Changed
- Rewrote PandaCE as a pure Rust desktop app using `iced` (removed Tauri/webview stack).
- Kept VS Code-like muted Dark/White themes with text/unicode UI controls.
- Moved templates into a sidebar Templates section in the new-file workflow.
- Bumped app version to 1.3.0.

## [1.2.0] - 2026-12-21

### Added
- Sidebar Templates section (20 formats) with starter snippets containing "Star PandaCE on GitHub".

### Changed
- Fixed UI icons with theme-independent mask-image rendering.
- Moved template picker from modal to sidebar section.
- Bumped app version to 1.2.0.

### Removed
- Bottom status bar.

## [1.1.0] - 2026-12-21

### Added
- New From Template modal (20 formats) with starter snippets and file type icons.
- Working directory indicator and Set Working Directory action; save dialog defaults to working directory.
- UI button icon assets (512x512 PNG + SVG) and file type icons (Wikimedia/Devicon).

### Changed
- Redesigned UI to muted VS Code-like Dark/White themes.
- Replaced text controls with SVG icon buttons.
- Bumped app version to 1.1.0.

## [1.0.0] - 2026-05-13

### Added
- Initial PandaCE MVP.
- Tauri + Rust desktop app shell.
- VS Code-like layout (activity bar, sidebar explorer, tabs, editor, status bar).
- Black/White themes with toggle.
- Open/New/Save/Save As and folder tree.
- Basic syntax highlighting for common code files.
- Find (Ctrl+F) and keyboard shortcuts.
