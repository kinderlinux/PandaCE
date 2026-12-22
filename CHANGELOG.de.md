# Änderungsprotokoll

Alle wichtigen Änderungen an diesem Projekt werden in dieser Datei dokumentiert.

Format basiert auf Keep a Changelog. Versionierung: Semantische Versionierung (MAJOR.MINOR.PATCH).

## [Unveröffentlicht]

## [1.9.3] - 2026-12-22

### Geändert
- Obere Leiste und Gesamtlayout überarbeitet; Werkzeuglayout passt sich besser an schmale Fenster an, mit aktualisierten gemeinsamen Icons und Theme-Oberflächen.
- App-Icons aktualisiert und Explorer-/Einstellungs-/Panel-/Fenstersteuerungs-Icons vereinheitlicht.
- Einstellungsbildschirm neu organisiert; Scrollen und Layout bei schmalen Fenstern korrigiert.
- Vorlagen für neue Dateien durch allgemeine Beispiele ersetzt.
- Einstellungen und Tastenkürzel werden jetzt in `~/.pandace/settings.json` (Linux/macOS) bzw. `%USERPROFILE%\.pandace\settings.json` (Windows) gespeichert.

### Hinzugefügt
- Startaktionen im leeren Editor.
- Fehlendes Terminal-Panel, Terminal-Tabs und Statusleiste.
- Persistente Terminal-Shell-Sitzung (PTY unter Linux/macOS; persistente `cmd.exe`-Pipe-Sitzung unter Windows) mit Live-Ausgabe, Ctrl+C/Ctrl+D und Größenanpassung.
- Warnung bei ungespeicherten Änderungen beim Schließen einer Datei.
- Optionen für Auto-Speichern und Entfernen nachgestellter Leerzeichen beim Speichern.

### Entfernt
- Run-Schaltfläche (Run Active File bleibt über Befehlspalette und `Ctrl+F5` verfügbar).
- Linke Search- und Source-Control/Branch-Bereiche sowie ungenutzter zugehöriger Code.

### Behoben
- Explorer Öffnen/Schließen-Zustand.
- Suchschaltfläche oben rechts schaltet die Suchleiste um; `Ctrl+F`/`Escape` halten den Zustand synchron.

## [1.9.2] - 2026-12-22

### Geändert
- Download-Prozentsatz des Updates wird oben rechts deutlich angezeigt.

## [1.9.1] - 2026-12-22

### Hinzugefügt
- Automatische Update-Prüfung beim Start (Anzeige oben rechts).
- Download-Fortschritt während des Updates.
- Version unten links in den Einstellungen.

## [1.9.0] - 2026-12-22

### Hinzugefügt
- Update-Schaltfläche oben rechts in der Werkzeugleiste.

### Geändert
- Update-Prüfung nutzt `latest.json` aus dem Repository (raw) statt Release-Asset-Endpunkt.

## [1.8.3] - 2026-12-22

### Geändert
- Branch-Anzeige im Quellcodeverwaltungs-Panel entfernt.

### Behoben
- Unlesbare weiße Auswahlfelder in den Einstellungen.

## [1.8.2] - 2026-12-22

### Hinzugefügt
- „Nach Updates suchen...“-Aktion über GitHub Releases (Tauri Updater).
- Release-Workflow erzeugt jetzt Updater-Artefakte für Windows/macOS/Linux.

## [1.8.1] - 2026-12-22

### Geändert
- Obere Leiste auf den vorherigen Stand zurückgesetzt.

## [1.8.0] - 2026-12-22

### Geändert
- Obere Leiste an das Figma-Layout angepasst (Menüs, zentrierte Befehlspalette, Layout-/Fenstersteuerung).
- Unteres Konsolen-/Panel aus der Hauptoberfläche entfernt.
- Auswahl/Erstellung von Neue-Datei-Vorlagen behoben.
- App-Version auf 1.8.0 erhöht.

## [1.7.2] - 2026-12-22

### Geändert
- Überlappungsproblem der oberen Menü-Dropdowns behoben.
- Statusleiste und Ausführen-Schaltfläche aus der Hauptoberfläche entfernt.
- Menüfarben an Themes angepasst.
- App-Version auf 1.7.2 erhöht.

## [1.7.1] - 2026-12-22

### Geändert
- Tastenkürzel-Verhalten in Eingabefeldern behoben.
- Einstellungsfenster im Figma-Stil neu gestaltet (Suche, Kategorien, Einstellungsliste).
- Zusätzliche Themes hinzugefügt (GitHub Dark, One Dark, Solarized Dark) und Theme-Namen aktualisiert.
- Terminal-Panel an das Figma-Layout angepasst.
- App-Version auf 1.7.1 erhöht.

## [1.7.0] - 2026-12-22

### Hinzugefügt
- Befehlspalette (Ctrl+P) für schnellen Befehls-/Dateiwechsel.
- Aktivitätsleisten-Ansichten für Suche, Quellcodeverwaltung und Ausführen (ohne Erweiterungen).
- Seitenleistenbereiche Outline und Timeline.
- Breadcrumb-Leiste mit aktivem Dateipfad.
- Unteres Panel mit Tabs für Probleme, Ausgabe, Debug-Konsole und Terminal.
- Statusleiste mit Branch, Cursorposition, Einrückung, Kodierung, Zeilenende und Sprache.
- Minimap-Schalter sowie Einstellungen für Schriftfamilie, Format beim Speichern und Auto-Speichern.
- Go/Run-Menüs und Layout-Schalter für Seitenleiste/Panel.

### Geändert
- App-Version auf 1.7.0 erhöht.

## [1.6.0] - 2026-12-22

### Hinzugefügt
- 8 auswählbare Farbthemen (Dark, Light, Midnight, Nord, Dracula, Catppuccin, Rosé Pine, Monokai) mit visuellen Theme-Karten in den Einstellungen.
- Einstellungen-Fenster mit Tabs (Darstellung, Editor, Tastenkürzel).

### Geändert
- UI-Farben und Stil für ein saubereres, moderneres Erscheinungsbild überarbeitet.
- Einstellungen-Fenster öffnet größer für bessere Lesbarkeit.
- App-Version auf 1.6.0 erhöht.

## [1.5.0] - 2026-12-21

### Hinzugefügt
- VS-Code-ähnliche obere Menüleiste (`File`, `Edit`, `Selection`, `View`) mit Dropdown-Menüs und zentrierter `Search`-Leiste.
- Nach unten öffnendes „Neue Datei“-Dropdown mit Live-Dateisymbol und Vorlagenfilter.
- Einstellungsansicht (`Ctrl+,`) mit Darstellung, Editor-Optionen und gespeicherten Einstellungen (`localStorage`).
- Anpassbarer Tastenkürzel-Bereich in den Einstellungen mit VS-Code-Standardwerten und Ein-Klick-Zurücksetzen.

### Geändert
- Vorlagenbereich in der linken Seitenleiste entfernt.
- Zahnrad-Symbol für Einstellungen an das untere Ende der Aktivitätsleiste verschoben.
- App-Version auf 1.5.0 erhöht.

## [1.4.0] - 2026-12-21

### Geändert
- Nach einem iced-Laufzeit-Panic zurück zur Tauri-v2- + Rust-Desktop-Architektur.
- Editor-UI/Funktionen von v1.2.0 als stabile Basis wiederhergestellt.

## [1.3.0] - 2026-12-21

### Geändert
- PandaCE als reine Rust-Desktop-App mit `iced` neu geschrieben (Tauri/Webview-Stack entfernt).
- VS-Code-ähnliche, gedämpfte Dark/White-Themes mit Text/Unicode-UI-Steuerelementen beibehalten.
- Vorlagen im Neue-Datei-Ablauf in den Seitenleistenbereich „Vorlagen“ verschoben.
- App-Version auf 1.3.0 erhöht.

## [1.2.0] - 2026-12-21

### Hinzugefügt
- Seitenleistenbereich „Vorlagen“ (20 Formate) mit Starter-Snippets mit dem Text „Star PandaCE on GitHub“.

### Geändert
- UI-Symbole mit theme-unabhängigem Mask-Image-Rendering korrigiert.
- Vorlagenauswahl vom Modal in den Seitenleistenbereich verschoben.
- App-Version auf 1.2.0 erhöht.

### Entfernt
- Untere Statusleiste.

## [1.1.0] - 2026-12-21

### Hinzugefügt
- „Neu aus Vorlage“-Modal (20 Formate) mit Starter-Snippets und Dateityp-Symbolen.
- Arbeitsverzeichnis-Anzeige und Aktion „Arbeitsverzeichnis festlegen“; Speicherdialog nutzt standardmäßig das Arbeitsverzeichnis.
- UI-Button-Symbole (512x512 PNG + SVG) und Dateityp-Symbole (Wikimedia/Devicon).

### Geändert
- UI mit gedämpften, VS-Code-ähnlichen Dark/White-Themes neu gestaltet.
- Textsteuerungen durch SVG-Symbolschaltflächen ersetzt.
- App-Version auf 1.1.0 erhöht.

## [1.0.0] - 2026-05-13

### Hinzugefügt
- Erstes PandaCE-MVP.
- Tauri- + Rust-Desktop-App-Shell.
- VS-Code-ähnliches Layout (Aktivitätsleiste, Seitenleisten-Explorer, Tabs, Editor, Statusleiste).
- Schwarz/Weiß-Themes mit Umschalter.
- Öffnen/Neu/Speichern/Speichern unter und Ordnerbaum.
- Einfache Syntaxhervorhebung für gängige Codedateien.
- Suchen (Ctrl+F) und Tastenkürzel.
