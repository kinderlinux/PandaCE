use serde::Serialize;
use std::fs;
use std::path::Path;
use std::process::Command;
use tauri::{Manager, WebviewUrl, WebviewWindowBuilder};

#[derive(Debug, Clone, Serialize, PartialEq, Eq)]
pub struct DirEntryItem {
    pub name: String,
    pub path: String,
    pub is_dir: bool,
}

#[tauri::command]
fn read_file(path: String) -> Result<String, String> {
    fs::read_to_string(&path).map_err(|e| format!("Failed to read '{}': {}", path, e))
}

#[tauri::command]
fn write_file(path: String, content: String) -> Result<(), String> {
    let p = Path::new(&path);
    if let Some(parent) = p.parent() {
        if !parent.as_os_str().is_empty() && !parent.exists() {
            fs::create_dir_all(parent)
                .map_err(|e| format!("Failed to create directory '{}': {}", parent.display(), e))?;
        }
    }
    fs::write(p, content).map_err(|e| format!("Failed to write '{}': {}", path, e))
}

#[tauri::command]
fn list_dir(path: String) -> Result<Vec<DirEntryItem>, String> {
    let read = fs::read_dir(&path).map_err(|e| format!("Failed to list '{}': {}", path, e))?;
    let mut items = Vec::new();

    for entry_res in read {
        let entry = entry_res.map_err(|e| format!("Failed to read entry in '{}': {}", path, e))?;
        let file_type = entry
            .file_type()
            .map_err(|e| format!("Failed to inspect '{}': {}", entry.path().display(), e))?;
        let name = entry.file_name().to_string_lossy().into_owned();
        let entry_path = entry.path().to_string_lossy().into_owned();

        items.push(DirEntryItem {
            name,
            path: entry_path,
            is_dir: file_type.is_dir(),
        });
    }

    items.sort_by(|a, b| match (a.is_dir, b.is_dir) {
        (true, false) => std::cmp::Ordering::Less,
        (false, true) => std::cmp::Ordering::Greater,
        _ => a.name.to_lowercase().cmp(&b.name.to_lowercase()),
    });

    Ok(items)
}

#[tauri::command]
fn pick_file() -> Option<String> {
    rfd::FileDialog::new()
        .pick_file()
        .map(|p| p.to_string_lossy().into_owned())
}

#[tauri::command]
fn pick_folder() -> Option<String> {
    rfd::FileDialog::new()
        .pick_folder()
        .map(|p| p.to_string_lossy().into_owned())
}

#[tauri::command]
fn save_dialog(default_name: Option<String>, default_dir: Option<String>) -> Option<String> {
    let mut dialog = rfd::FileDialog::new();
    if let Some(dir) = default_dir {
        if !dir.is_empty() && Path::new(&dir).is_dir() {
            dialog = dialog.set_directory(dir);
        }
    }
    if let Some(name) = default_name {
        if !name.is_empty() {
            dialog = dialog.set_file_name(name);
        }
    }
    dialog.save_file().map(|p| p.to_string_lossy().into_owned())
}

#[tauri::command]
fn run_shell(command: String, cwd: Option<String>) -> Result<String, String> {
    let mut cmd = if cfg!(target_os = "windows") {
        let mut c = Command::new("cmd");
        c.args(["/C", &command]);
        c
    } else {
        let mut c = Command::new("sh");
        c.args(["-lc", &command]);
        c
    };
    if let Some(dir) = cwd {
        if !dir.is_empty() {
            cmd.current_dir(dir);
        }
    }
    let out = cmd.output().map_err(|e| e.to_string())?;
    let mut s = String::new();
    s.push_str(&String::from_utf8_lossy(&out.stdout));
    s.push_str(&String::from_utf8_lossy(&out.stderr));
    Ok(s)
}

#[tauri::command]
fn open_settings_window(app: tauri::AppHandle) -> Result<(), String> {
    if let Some(win) = app.get_webview_window("settings") {
        win.set_focus().map_err(|e| e.to_string())?;
        return Ok(());
    }
    WebviewWindowBuilder::new(&app, "settings", WebviewUrl::App("settings.html".into()))
        .title("Settings - PandaCE")
        .inner_size(1040.0, 760.0)
        .min_inner_size(720.0, 540.0)
        .resizable(true)
        .decorations(false)
        .build()
        .map_err(|e| e.to_string())?;
    Ok(())
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_updater::Builder::new().build())
        .plugin(tauri_plugin_process::init())
        .invoke_handler(tauri::generate_handler![
            read_file,
            write_file,
            list_dir,
            pick_file,
            pick_folder,
            save_dialog,
            run_shell,
            open_settings_window
        ])
        .run(tauri::generate_context!())
        .expect("error while running PandaCE");
}

#[cfg(test)]
mod tests {
    use super::*;
    use std::time::{SystemTime, UNIX_EPOCH};

    fn temp_test_dir(label: &str) -> std::path::PathBuf {
        let nanos = SystemTime::now()
            .duration_since(UNIX_EPOCH)
            .expect("time")
            .as_nanos();
        let dir = std::env::temp_dir().join(format!("pandace_test_{}_{}", label, nanos));
        fs::create_dir_all(&dir).expect("create temp dir");
        dir
    }

    #[test]
    fn write_and_read_roundtrip() {
        let dir = temp_test_dir("rw");
        let file = dir.join("hello.txt");
        let path_str = file.to_string_lossy().into_owned();

        write_file(path_str.clone(), "hello pandace\n".to_string()).expect("write");
        let got = read_file(path_str).expect("read");
        assert_eq!(got, "hello pandace\n");

        let _ = fs::remove_dir_all(&dir);
    }

    #[test]
    fn read_missing_file_returns_error() {
        let err = read_file("/nonexistent/pandace/missing_file.txt".to_string())
            .expect_err("expected error");
        assert!(err.contains("Failed to read"));
    }

    #[test]
    fn list_dir_sorts_dirs_first_then_name() {
        let dir = temp_test_dir("list");
        fs::write(dir.join("zebra.rs"), "").expect("write zebra");
        fs::write(dir.join("alpha.rs"), "").expect("write alpha");
        fs::create_dir_all(dir.join("beta_dir")).expect("mkdir beta");

        let items = list_dir(dir.to_string_lossy().into_owned()).expect("list_dir");
        let names: Vec<&str> = items.iter().map(|i| i.name.as_str()).collect();
        assert_eq!(names, vec!["beta_dir", "alpha.rs", "zebra.rs"]);
        assert!(items[0].is_dir);
        assert!(!items[1].is_dir);

        let _ = fs::remove_dir_all(&dir);
    }
}
