use serde::Serialize;
use std::fs::{self, File};
use std::io::{Read, Write};
use std::path::Path;
use std::process::{Child, Command, Stdio};
use std::sync::Mutex;
use std::thread;
use tauri::{AppHandle, Emitter, Manager, State, WebviewUrl, WebviewWindowBuilder};

#[derive(Debug, Clone, Serialize, PartialEq, Eq)]
pub struct DirEntryItem {
    pub name: String,
    pub path: String,
    pub is_dir: bool,
}

struct TerminalSession {
    child: Child,
    writer: Box<dyn Write + Send>,
    #[cfg(unix)]
    master_fd: std::os::fd::RawFd,
}

impl Drop for TerminalSession {
    fn drop(&mut self) {
        #[cfg(unix)]
        unsafe {
            libc::kill(-(self.child.id() as libc::pid_t), libc::SIGTERM);
        }
        let _ = self.child.kill();
        let _ = self.child.wait();
    }
}

#[derive(Default)]
struct TerminalState(Mutex<Option<TerminalSession>>);

fn emit_terminal_output(app: &AppHandle, mut reader: impl Read + Send + 'static) {
    let app = app.clone();
    thread::spawn(move || {
        let mut buffer = [0_u8; 4096];
        loop {
            match reader.read(&mut buffer) {
                Ok(0) | Err(_) => break,
                Ok(n) => {
                    let text = String::from_utf8_lossy(&buffer[..n]).into_owned();
                    let _ = app.emit_to("main", "terminal-output", text);
                }
            }
        }
    });
}

#[tauri::command]
fn terminal_start(
    app: AppHandle,
    state: State<'_, TerminalState>,
    cwd: Option<String>,
) -> Result<(), String> {
    let mut slot = state.0.lock().map_err(|e| e.to_string())?;
    if let Some(session) = slot.as_mut() {
        if session
            .child
            .try_wait()
            .map_err(|e| e.to_string())?
            .is_none()
        {
            return Ok(());
        }
    }
    *slot = None;

    #[cfg(unix)]
    {
        use std::os::fd::FromRawFd;
        use std::os::unix::process::CommandExt;
        let mut master_fd = -1;
        let mut slave_fd = -1;
        let opened = unsafe {
            libc::openpty(
                &mut master_fd,
                &mut slave_fd,
                std::ptr::null_mut(),
                std::ptr::null(),
                std::ptr::null(),
            )
        };
        if opened != 0 {
            return Err(std::io::Error::last_os_error().to_string());
        }
        let slave = unsafe { File::from_raw_fd(slave_fd) };
        let shell = std::env::var("SHELL").unwrap_or_else(|_| "/bin/sh".to_string());
        let mut command = Command::new(shell);
        command.arg("-i");
        if let Some(dir) = cwd.filter(|p| !p.is_empty()) {
            command.current_dir(dir);
        }
        command
            .stdin(Stdio::from(slave.try_clone().map_err(|e| e.to_string())?))
            .stdout(Stdio::from(slave.try_clone().map_err(|e| e.to_string())?))
            .stderr(Stdio::from(slave.try_clone().map_err(|e| e.to_string())?));
        unsafe {
            command.pre_exec(|| {
                if libc::setsid() < 0 {
                    return Err(std::io::Error::last_os_error());
                }
                if libc::ioctl(0, libc::TIOCSCTTY as _, 0) < 0 {
                    return Err(std::io::Error::last_os_error());
                }
                Ok(())
            });
        }
        let child = match command.spawn() {
            Ok(child) => child,
            Err(error) => {
                unsafe {
                    libc::close(master_fd);
                }
                return Err(error.to_string());
            }
        };
        drop(slave);
        let master = unsafe { File::from_raw_fd(master_fd) };
        let reader = master.try_clone().map_err(|e| e.to_string())?;
        let ws = libc::winsize {
            ws_row: 30,
            ws_col: 100,
            ws_xpixel: 0,
            ws_ypixel: 0,
        };
        unsafe {
            libc::ioctl(master_fd, libc::TIOCSWINSZ, &ws);
        }
        *slot = Some(TerminalSession {
            child,
            writer: Box::new(master),
            master_fd,
        });
        emit_terminal_output(&app, reader);
    }

    #[cfg(windows)]
    {
        let mut command = Command::new("cmd.exe");
        command.arg("/Q");
        if let Some(dir) = cwd.filter(|p| !p.is_empty()) {
            command.current_dir(dir);
        }
        let mut child = command
            .stdin(Stdio::piped())
            .stdout(Stdio::piped())
            .stderr(Stdio::piped())
            .spawn()
            .map_err(|e| e.to_string())?;
        let writer = child.stdin.take().ok_or("Could not open terminal input")?;
        if let Some(reader) = child.stdout.take() {
            emit_terminal_output(&app, reader);
        }
        if let Some(reader) = child.stderr.take() {
            emit_terminal_output(&app, reader);
        }
        *slot = Some(TerminalSession {
            child,
            writer: Box::new(writer),
        });
    }
    Ok(())
}

#[tauri::command]
fn terminal_write(state: State<'_, TerminalState>, data: String) -> Result<(), String> {
    let mut slot = state.0.lock().map_err(|e| e.to_string())?;
    let session = slot.as_mut().ok_or("Terminal is not running")?;
    session
        .writer
        .write_all(data.as_bytes())
        .map_err(|e| e.to_string())?;
    session.writer.flush().map_err(|e| e.to_string())
}

#[tauri::command]
fn terminal_resize(state: State<'_, TerminalState>, cols: u16, rows: u16) -> Result<(), String> {
    #[cfg(unix)]
    {
        let slot = state.0.lock().map_err(|e| e.to_string())?;
        if let Some(session) = slot.as_ref() {
            let size = libc::winsize {
                ws_row: rows.max(1),
                ws_col: cols.max(1),
                ws_xpixel: 0,
                ws_ypixel: 0,
            };
            let result = unsafe { libc::ioctl(session.master_fd, libc::TIOCSWINSZ, &size) };
            if result < 0 {
                return Err(std::io::Error::last_os_error().to_string());
            }
        }
    }
    #[cfg(windows)]
    {
        let _ = (state, cols, rows);
    }
    Ok(())
}

fn user_config_path() -> Result<std::path::PathBuf, String> {
    let home = std::env::var_os("HOME")
        .or_else(|| std::env::var_os("USERPROFILE"))
        .map(std::path::PathBuf::from)
        .ok_or("Could not locate the current user's home directory")?;
    Ok(home.join(".pandace").join("settings.json"))
}

#[tauri::command]
fn load_user_config() -> Result<serde_json::Value, String> {
    let path = user_config_path()?;
    if !path.exists() {
        return Ok(serde_json::json!({}));
    }
    let text =
        fs::read_to_string(&path).map_err(|e| format!("Could not read {}: {e}", path.display()))?;
    serde_json::from_str(&text).map_err(|e| format!("Invalid config at {}: {e}", path.display()))
}

#[tauri::command]
fn save_user_config(config: serde_json::Value) -> Result<(), String> {
    let path = user_config_path()?;
    let dir = path.parent().ok_or("Invalid config directory")?;
    fs::create_dir_all(dir).map_err(|e| format!("Could not create {}: {e}", dir.display()))?;
    let content = serde_json::to_vec_pretty(&config).map_err(|e| e.to_string())?;
    fs::write(&path, content).map_err(|e| format!("Could not write {}: {e}", path.display()))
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
        .manage(TerminalState::default())
        .plugin(tauri_plugin_updater::Builder::new().build())
        .plugin(tauri_plugin_process::init())
        .invoke_handler(tauri::generate_handler![
            read_file,
            write_file,
            list_dir,
            pick_file,
            pick_folder,
            save_dialog,
            terminal_start,
            terminal_write,
            terminal_resize,
            load_user_config,
            save_user_config,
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
