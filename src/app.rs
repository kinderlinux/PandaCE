use std::collections::HashSet;
use std::fs;
use std::path::{Path, PathBuf};

use iced::keyboard::{self, key::Named, Key, Modifiers};
use iced::widget::{
    button, column, container, horizontal_rule, row, scrollable, text, text_editor, text_input,
    vertical_rule, Space,
};
use iced::{Background, Border, Color, Element, Font, Length, Subscription, Task};
use rfd::FileDialog;

use crate::templates::{language_from_path, TEMPLATES};
use crate::theme::{EditorTheme, Palette};

#[derive(Debug, Clone)]
pub enum Message {
    NewFile,
    NewFromTemplate(usize),
    OpenFileDialog,
    OpenFolderDialog,
    OpenTreeFile(PathBuf),
    ToggleDir(PathBuf),
    SaveFile,
    SaveFileAs,
    SelectTab(usize),
    CloseTab(usize),
    EditorAction(text_editor::Action),
    ToggleFind,
    CloseFind,
    FindQueryChanged(String),
    FindNext,
    FindPrev,
    ToggleTemplates,
    ToggleTheme,
    DismissError,
}

struct Tab {
    title: String,
    path: Option<PathBuf>,
    language: &'static str,
    content: text_editor::Content,
    dirty: bool,
}

impl Tab {
    fn from_text(title: String, path: Option<PathBuf>, language: &'static str, body: &str) -> Self {
        Self {
            title,
            path,
            language,
            content: text_editor::Content::with_text(body),
            dirty: false,
        }
    }

    fn display_path(&self) -> String {
        self.path
            .as_ref()
            .map(|p| p.display().to_string())
            .unwrap_or_else(|| self.title.clone())
    }
}

#[derive(Debug, Clone)]
struct TreeEntry {
    path: PathBuf,
    name: String,
    is_dir: bool,
    depth: usize,
}

pub struct PandaCE {
    tabs: Vec<Tab>,
    active_tab: usize,
    untitled_counter: usize,
    working_dir: PathBuf,
    opened_folder: Option<PathBuf>,
    expanded_dirs: HashSet<PathBuf>,
    tree_entries: Vec<TreeEntry>,
    show_templates: bool,
    find_open: bool,
    find_query: String,
    find_matches: Vec<(usize, usize)>,
    find_index: usize,
    theme: EditorTheme,
    error: Option<String>,
}

impl PandaCE {
    pub fn new() -> (Self, Task<Message>) {
        let working_dir = std::env::current_dir().unwrap_or_else(|_| PathBuf::from("."));
        let initial = Tab::from_text(
            "untitled-1.txt".to_string(),
            None,
            "Plain Text",
            "Star PandaCE on GitHub\n",
        );
        (
            Self {
                tabs: vec![initial],
                active_tab: 0,
                untitled_counter: 1,
                working_dir,
                opened_folder: None,
                expanded_dirs: HashSet::new(),
                tree_entries: Vec::new(),
                show_templates: true,
                find_open: false,
                find_query: String::new(),
                find_matches: Vec::new(),
                find_index: 0,
                theme: EditorTheme::Dark,
                error: None,
            },
            Task::none(),
        )
    }

    pub fn title(&self) -> String {
        match self.tabs.get(self.active_tab) {
            Some(tab) => {
                let mark = if tab.dirty { "● " } else { "" };
                format!("{mark}{} — PandaCE", tab.title)
            }
            None => "PandaCE".to_string(),
        }
    }

    pub fn theme(&self) -> iced::Theme {
        self.theme.iced_theme()
    }

    pub fn subscription(&self) -> Subscription<Message> {
        keyboard::on_key_press(|key, modifiers| {
            let ctrl = modifiers.contains(Modifiers::CTRL) || modifiers.contains(Modifiers::LOGO);
            if !ctrl {
                return None;
            }
            let shift = modifiers.contains(Modifiers::SHIFT);
            match key {
                Key::Character(c) => match c.as_str() {
                    "n" | "N" => Some(Message::NewFile),
                    "o" | "O" => Some(Message::OpenFileDialog),
                    "s" | "S" if shift => Some(Message::SaveFileAs),
                    "s" | "S" => Some(Message::SaveFile),
                    "w" | "W" => Some(Message::CloseTab(usize::MAX)),
                    "f" | "F" => Some(Message::ToggleFind),
                    _ => None,
                },
                Key::Named(Named::Escape) => Some(Message::CloseFind),
                _ => None,
            }
        })
    }

    pub fn update(&mut self, message: Message) -> Task<Message> {
        match message {
            Message::NewFile => {
                self.untitled_counter += 1;
                let title = format!("untitled-{}.txt", self.untitled_counter);
                let tab = Tab::from_text(title, None, "Plain Text", "");
                self.tabs.push(tab);
                self.active_tab = self.tabs.len() - 1;
                self.recompute_matches();
            }
            Message::NewFromTemplate(idx) => {
                if let Some(tpl) = TEMPLATES.get(idx) {
                    self.untitled_counter += 1;
                    let title = format!("untitled-{}.{}", self.untitled_counter, tpl.ext);
                    let mut tab = Tab::from_text(title, None, tpl.name, tpl.content);
                    tab.dirty = true;
                    self.tabs.push(tab);
                    self.active_tab = self.tabs.len() - 1;
                    self.recompute_matches();
                }
            }
            Message::OpenFileDialog => {
                if let Some(path) = FileDialog::new()
                    .set_directory(&self.working_dir)
                    .pick_file()
                {
                    self.open_path(path);
                }
            }
            Message::OpenFolderDialog => {
                if let Some(folder) = FileDialog::new()
                    .set_directory(&self.working_dir)
                    .pick_folder()
                {
                    self.working_dir = folder.clone();
                    self.expanded_dirs.clear();
                    self.expanded_dirs.insert(folder.clone());
                    self.opened_folder = Some(folder);
                    self.rebuild_tree();
                }
            }
            Message::OpenTreeFile(path) => {
                self.open_path(path);
            }
            Message::ToggleDir(path) => {
                if !self.expanded_dirs.remove(&path) {
                    self.expanded_dirs.insert(path);
                }
                self.rebuild_tree();
            }
            Message::SaveFile => {
                self.save_active(false);
            }
            Message::SaveFileAs => {
                self.save_active(true);
            }
            Message::SelectTab(idx) => {
                if idx < self.tabs.len() {
                    self.active_tab = idx;
                    self.recompute_matches();
                }
            }
            Message::CloseTab(idx) => {
                let target = if idx == usize::MAX {
                    self.active_tab
                } else {
                    idx
                };
                if target < self.tabs.len() {
                    self.tabs.remove(target);
                    if self.tabs.is_empty() {
                        self.untitled_counter += 1;
                        self.tabs.push(Tab::from_text(
                            format!("untitled-{}.txt", self.untitled_counter),
                            None,
                            "Plain Text",
                            "",
                        ));
                        self.active_tab = 0;
                    } else if self.active_tab >= self.tabs.len() {
                        self.active_tab = self.tabs.len() - 1;
                    } else if target < self.active_tab {
                        self.active_tab -= 1;
                    }
                    self.recompute_matches();
                }
            }
            Message::EditorAction(action) => {
                if let Some(tab) = self.tabs.get_mut(self.active_tab) {
                    let is_edit = action.is_edit();
                    tab.content.perform(action);
                    if is_edit {
                        tab.dirty = true;
                        self.recompute_matches();
                    }
                }
            }
            Message::ToggleFind => {
                self.find_open = !self.find_open;
                if self.find_open {
                    self.recompute_matches();
                }
            }
            Message::CloseFind => {
                self.find_open = false;
            }
            Message::FindQueryChanged(q) => {
                self.find_query = q;
                self.find_index = 0;
                self.recompute_matches();
                self.jump_to_current_match();
            }
            Message::FindNext => {
                if !self.find_matches.is_empty() {
                    self.find_index = (self.find_index + 1) % self.find_matches.len();
                    self.jump_to_current_match();
                }
            }
            Message::FindPrev => {
                if !self.find_matches.is_empty() {
                    self.find_index = if self.find_index == 0 {
                        self.find_matches.len() - 1
                    } else {
                        self.find_index - 1
                    };
                    self.jump_to_current_match();
                }
            }
            Message::ToggleTemplates => {
                self.show_templates = !self.show_templates;
            }
            Message::ToggleTheme => {
                self.theme = self.theme.toggle();
            }
            Message::DismissError => {
                self.error = None;
            }
        }
        Task::none()
    }

    fn open_path(&mut self, path: PathBuf) {
        if let Some(existing) = self
            .tabs
            .iter()
            .position(|t| t.path.as_deref() == Some(path.as_path()))
        {
            self.active_tab = existing;
            self.recompute_matches();
            return;
        }
        match fs::read_to_string(&path) {
            Ok(body) => {
                let title = path
                    .file_name()
                    .and_then(|n| n.to_str())
                    .unwrap_or("file")
                    .to_string();
                let lang = language_from_path(&path);
                self.tabs
                    .push(Tab::from_text(title, Some(path), lang, &body));
                self.active_tab = self.tabs.len() - 1;
                self.error = None;
                self.recompute_matches();
            }
            Err(err) => {
                self.error = Some(format!("Failed to open {}: {err}", path.display()));
            }
        }
    }

    fn save_active(&mut self, force_as: bool) {
        let Some(tab) = self.tabs.get_mut(self.active_tab) else {
            return;
        };
        let target_path = if force_as || tab.path.is_none() {
            FileDialog::new()
                .set_directory(&self.working_dir)
                .set_file_name(&tab.title)
                .save_file()
        } else {
            tab.path.clone()
        };
        let Some(path) = target_path else {
            return;
        };
        let body = tab.content.text();
        match fs::write(&path, body) {
            Ok(()) => {
                if let Some(name) = path.file_name().and_then(|n| n.to_str()) {
                    tab.title = name.to_string();
                }
                tab.language = language_from_path(&path);
                tab.path = Some(path.clone());
                tab.dirty = false;
                self.error = None;
                if self.opened_folder.is_some() {
                    self.rebuild_tree();
                }
            }
            Err(err) => {
                self.error = Some(format!("Failed to save {}: {err}", path.display()));
            }
        }
    }

    fn rebuild_tree(&mut self) {
        self.tree_entries.clear();
        if let Some(root) = self.opened_folder.clone() {
            self.walk_dir(&root, 0, 500);
        }
    }

    fn walk_dir(&mut self, dir: &Path, depth: usize, limit: usize) {
        if self.tree_entries.len() >= limit {
            return;
        }
        let Ok(read) = fs::read_dir(dir) else {
            return;
        };
        let mut entries: Vec<(bool, String, PathBuf)> = Vec::new();
        for item in read.flatten() {
            let path = item.path();
            let name = item.file_name().to_string_lossy().to_string();
            if name == ".git" || name == "target" || name == "node_modules" {
                continue;
            }
            let is_dir = path.is_dir();
            entries.push((!is_dir, name, path));
        }
        entries.sort_by(|a, b| {
            a.0.cmp(&b.0)
                .then_with(|| a.1.to_lowercase().cmp(&b.1.to_lowercase()))
        });
        for (is_file, name, path) in entries {
            if self.tree_entries.len() >= limit {
                break;
            }
            let is_dir = !is_file;
            self.tree_entries.push(TreeEntry {
                path: path.clone(),
                name,
                is_dir,
                depth,
            });
            if is_dir && self.expanded_dirs.contains(&path) {
                self.walk_dir(&path, depth + 1, limit);
            }
        }
    }

    fn recompute_matches(&mut self) {
        self.find_matches.clear();
        if self.find_query.is_empty() {
            self.find_index = 0;
            return;
        }
        let Some(tab) = self.tabs.get(self.active_tab) else {
            return;
        };
        let text = tab.content.text();
        self.find_matches = find_all_case_insensitive(&text, &self.find_query);
        if self.find_index >= self.find_matches.len() {
            self.find_index = 0;
        }
    }

    fn jump_to_current_match(&mut self) {
        let Some(&(target_line, target_col)) = self.find_matches.get(self.find_index) else {
            return;
        };
        let Some(tab) = self.tabs.get_mut(self.active_tab) else {
            return;
        };
        tab.content.perform(text_editor::Action::Move(
            text_editor::Motion::DocumentStart,
        ));
        for _ in 0..target_line {
            tab.content
                .perform(text_editor::Action::Move(text_editor::Motion::Down));
        }
        for _ in 0..target_col {
            tab.content
                .perform(text_editor::Action::Move(text_editor::Motion::Right));
        }
    }

    pub fn view(&self) -> Element<'_, Message> {
        let p = self.theme.palette();

        let toolbar = self.view_toolbar(p);
        let sidebar = self.view_sidebar(p);
        let editor_pane = self.view_editor_pane(p);
        let status = self.view_status_bar(p);

        let body = row![
            sidebar,
            container(vertical_rule(1)).style(move |_| border_container(p.border)),
            editor_pane,
        ]
        .height(Length::Fill);

        let mut root_col = column![
            toolbar,
            container(horizontal_rule(1)).style(move |_| border_container(p.border)),
            body,
        ];

        if let Some(err) = &self.error {
            let banner = container(
                row![
                    text(format!("! {err}")).size(12).color(p.danger),
                    Space::with_width(Length::Fill),
                    flat_button("×", p.danger, p.danger_bg, p.hover, Message::DismissError),
                ]
                .align_y(iced::Alignment::Center)
                .padding([4, 10]),
            )
            .width(Length::Fill)
            .style(move |_| container::Style {
                background: Some(Background::Color(p.danger_bg)),
                ..Default::default()
            });
            root_col = root_col.push(banner);
        }

        root_col = root_col
            .push(container(horizontal_rule(1)).style(move |_| border_container(p.border)))
            .push(status);

        container(root_col)
            .width(Length::Fill)
            .height(Length::Fill)
            .style(move |_| container::Style {
                background: Some(Background::Color(p.bg)),
                text_color: Some(p.text),
                ..Default::default()
            })
            .into()
    }

    fn view_toolbar(&self, p: Palette) -> Element<'_, Message> {
        let cwd = self.working_dir.display().to_string();
        let next_theme = self.theme.toggle().label();

        container(
            row![
                text("PandaCE").size(13).color(p.text),
                Space::with_width(10),
                flat_button("+ New", p.text, p.sidebar_bg, p.hover, Message::NewFile),
                flat_button(
                    "Open",
                    p.text,
                    p.sidebar_bg,
                    p.hover,
                    Message::OpenFileDialog
                ),
                flat_button(
                    "Folder",
                    p.text,
                    p.sidebar_bg,
                    p.hover,
                    Message::OpenFolderDialog
                ),
                flat_button("Save", p.text, p.sidebar_bg, p.hover, Message::SaveFile),
                flat_button(
                    "Save As",
                    p.text,
                    p.sidebar_bg,
                    p.hover,
                    Message::SaveFileAs
                ),
                flat_button("Find", p.text, p.sidebar_bg, p.hover, Message::ToggleFind),
                Space::with_width(Length::Fill),
                text(format!("cwd: {cwd}")).size(11).color(p.muted),
                Space::with_width(8),
                flat_button(
                    &format!("◐ {next_theme}"),
                    p.text,
                    p.sidebar_bg,
                    p.hover,
                    Message::ToggleTheme,
                ),
            ]
            .spacing(4)
            .align_y(iced::Alignment::Center)
            .padding([6, 10]),
        )
        .width(Length::Fill)
        .style(move |_| container::Style {
            background: Some(Background::Color(p.sidebar_bg)),
            ..Default::default()
        })
        .into()
    }

    fn view_sidebar(&self, p: Palette) -> Element<'_, Message> {
        let tpl_arrow = if self.show_templates { "▾" } else { "▸" };
        let mut content = column![flat_button_left(
            &format!("{tpl_arrow} TEMPLATES ({})", TEMPLATES.len()),
            p.muted,
            p.sidebar_bg,
            p.hover,
            Message::ToggleTemplates,
        ),]
        .spacing(2);

        if self.show_templates {
            let mut tpl_col = column![].spacing(1);
            for (i, tpl) in TEMPLATES.iter().enumerate() {
                let label = format!("{:>3}  {}", tpl.badge, tpl.name);
                tpl_col = tpl_col.push(flat_button_left(
                    &label,
                    p.text,
                    p.sidebar_bg,
                    p.hover,
                    Message::NewFromTemplate(i),
                ));
            }
            content = content
                .push(container(scrollable(tpl_col).height(Length::Fixed(240.0))).padding([0, 4]));
        }

        content = content.push(
            container(horizontal_rule(1))
                .padding([6, 0])
                .style(move |_| border_container(p.border)),
        );

        let folder_label = self
            .opened_folder
            .as_ref()
            .and_then(|f| f.file_name())
            .and_then(|n| n.to_str())
            .unwrap_or("No folder opened");

        content = content.push(
            container(
                text(format!("EXPLORER  ·  {folder_label}"))
                    .size(11)
                    .color(p.muted),
            )
            .padding([4, 8]),
        );

        let mut tree_col = column![].spacing(1);
        if self.tree_entries.is_empty() {
            tree_col = tree_col.push(
                container(text("Click Folder to open").size(11).color(p.muted)).padding([4, 10]),
            );
        } else {
            for entry in &self.tree_entries {
                let indent = "  ".repeat(entry.depth);
                if entry.is_dir {
                    let marker = if self.expanded_dirs.contains(&entry.path) {
                        "▾"
                    } else {
                        "▸"
                    };
                    let label = format!("{indent}{marker} {}", entry.name);
                    tree_col = tree_col.push(flat_button_left(
                        &label,
                        p.muted,
                        p.sidebar_bg,
                        p.hover,
                        Message::ToggleDir(entry.path.clone()),
                    ));
                } else {
                    let label = format!("{indent}  {}", entry.name);
                    tree_col = tree_col.push(flat_button_left(
                        &label,
                        p.text,
                        p.sidebar_bg,
                        p.hover,
                        Message::OpenTreeFile(entry.path.clone()),
                    ));
                }
            }
        }

        content = content.push(scrollable(tree_col).height(Length::Fill));

        container(content)
            .width(Length::Fixed(236.0))
            .height(Length::Fill)
            .padding([4, 4])
            .style(move |_| container::Style {
                background: Some(Background::Color(p.sidebar_bg)),
                ..Default::default()
            })
            .into()
    }

    fn view_editor_pane(&self, p: Palette) -> Element<'_, Message> {
        let mut tab_row = row![].spacing(2);
        for (idx, tab) in self.tabs.iter().enumerate() {
            let active = idx == self.active_tab;
            let bg = if active { p.bg } else { p.tab_inactive };
            let fg = if active { p.text } else { p.muted };
            let dirty_dot = if tab.dirty { "● " } else { "" };
            let title = format!("{dirty_dot}{}", tab.title);

            let tab_item = container(
                row![
                    button(text(title).size(12).color(fg))
                        .padding([5, 8])
                        .style(move |_, status| button::Style {
                            background: Some(Background::Color(match status {
                                button::Status::Hovered => p.hover,
                                _ => bg,
                            })),
                            text_color: fg,
                            ..Default::default()
                        })
                        .on_press(Message::SelectTab(idx)),
                    button(text("×").size(12).color(p.muted))
                        .padding([5, 6])
                        .style(move |_, status| button::Style {
                            background: Some(Background::Color(match status {
                                button::Status::Hovered => p.hover,
                                _ => bg,
                            })),
                            text_color: p.muted,
                            ..Default::default()
                        })
                        .on_press(Message::CloseTab(idx)),
                ]
                .align_y(iced::Alignment::Center),
            )
            .style(move |_| container::Style {
                background: Some(Background::Color(bg)),
                border: Border {
                    color: if active { p.accent } else { p.border },
                    width: if active { 1.0 } else { 0.0 },
                    radius: 0.0.into(),
                },
                ..Default::default()
            });

            tab_row = tab_row.push(tab_item);
        }

        let tab_bar = container(
            scrollable(tab_row).direction(scrollable::Direction::Horizontal(
                scrollable::Scrollbar::new().width(4).scroller_width(4),
            )),
        )
        .width(Length::Fill)
        .style(move |_| container::Style {
            background: Some(Background::Color(p.sidebar_bg)),
            ..Default::default()
        });

        let mut pane = column![
            tab_bar,
            container(horizontal_rule(1)).style(move |_| border_container(p.border)),
        ];

        if self.find_open {
            let match_info = if self.find_query.is_empty() {
                String::new()
            } else if self.find_matches.is_empty() {
                "0 matches".to_string()
            } else {
                format!("{}/{}", self.find_index + 1, self.find_matches.len())
            };

            let find_bar = container(
                row![
                    text_input("Find (case-insensitive)...", &self.find_query)
                        .on_input(Message::FindQueryChanged)
                        .on_submit(Message::FindNext)
                        .size(12)
                        .padding([4, 8])
                        .width(Length::Fixed(260.0)),
                    text(match_info).size(11).color(p.muted),
                    flat_button("Prev", p.text, p.sidebar_bg, p.hover, Message::FindPrev),
                    flat_button("Next", p.text, p.sidebar_bg, p.hover, Message::FindNext),
                    Space::with_width(Length::Fill),
                    flat_button("×", p.muted, p.sidebar_bg, p.hover, Message::CloseFind),
                ]
                .spacing(6)
                .align_y(iced::Alignment::Center)
                .padding([5, 10]),
            )
            .width(Length::Fill)
            .style(move |_| container::Style {
                background: Some(Background::Color(p.sidebar_bg)),
                ..Default::default()
            });

            pane = pane
                .push(find_bar)
                .push(container(horizontal_rule(1)).style(move |_| border_container(p.border)));
        }

        if let Some(tab) = self.tabs.get(self.active_tab) {
            let line_count = tab.content.line_count().max(1);
            let gutter_text = (1..=line_count)
                .map(|n| format!("{n:>4}"))
                .collect::<Vec<_>>()
                .join("\n");

            let gutter = container(
                text(gutter_text)
                    .size(13)
                    .font(Font::MONOSPACE)
                    .color(p.muted),
            )
            .padding([8, 8])
            .style(move |_| container::Style {
                background: Some(Background::Color(p.gutter_bg)),
                ..Default::default()
            });

            let editor = text_editor(&tab.content)
                .on_action(Message::EditorAction)
                .font(Font::MONOSPACE)
                .size(13)
                .padding(8)
                .height(Length::Fill)
                .style(move |_theme, _status| text_editor::Style {
                    background: Background::Color(p.bg),
                    border: Border::default(),
                    icon: p.muted,
                    placeholder: p.muted,
                    value: p.text,
                    selection: Color {
                        a: 0.25,
                        ..p.accent
                    },
                });

            pane = pane
                .push(scrollable(row![gutter, editor].width(Length::Fill)).height(Length::Fill));
        }

        pane.width(Length::Fill).height(Length::Fill).into()
    }

    fn view_status_bar(&self, p: Palette) -> Element<'_, Message> {
        let info = if let Some(tab) = self.tabs.get(self.active_tab) {
            let (line, col) = tab.content.cursor_position();
            let state = if tab.dirty { "Modified" } else { "Saved" };
            (
                tab.display_path(),
                format!(
                    "{}   Ln {}, Col {}   {}",
                    tab.language,
                    line + 1,
                    col + 1,
                    state
                ),
            )
        } else {
            ("No file".to_string(), String::new())
        };

        container(
            row![
                text(info.0).size(11).color(p.muted),
                Space::with_width(Length::Fill),
                text(info.1).size(11).color(p.muted),
            ]
            .padding([3, 10]),
        )
        .width(Length::Fill)
        .style(move |_| container::Style {
            background: Some(Background::Color(p.sidebar_bg)),
            ..Default::default()
        })
        .into()
    }
}

fn find_all_case_insensitive(haystack: &str, needle: &str) -> Vec<(usize, usize)> {
    let needle_lower = needle.to_lowercase();
    if needle_lower.is_empty() {
        return Vec::new();
    }
    let mut matches = Vec::new();
    for (line_idx, line) in haystack.lines().enumerate() {
        let line_lower = line.to_lowercase();
        let mut start = 0;
        while let Some(pos) = line_lower[start..].find(&needle_lower) {
            let byte_col = start + pos;
            let char_col = line_lower[..byte_col].chars().count();
            matches.push((line_idx, char_col));
            start = byte_col + needle_lower.len();
        }
    }
    matches
}

fn border_container(color: Color) -> container::Style {
    container::Style {
        background: Some(Background::Color(color)),
        ..Default::default()
    }
}

fn flat_button<'a>(
    label: &str,
    fg: Color,
    bg: Color,
    hover: Color,
    msg: Message,
) -> Element<'a, Message> {
    button(text(label.to_string()).size(12).color(fg))
        .padding([4, 8])
        .style(move |_, status| button::Style {
            background: Some(Background::Color(match status {
                button::Status::Hovered => hover,
                _ => bg,
            })),
            text_color: fg,
            border: Border {
                radius: 3.0.into(),
                ..Default::default()
            },
            ..Default::default()
        })
        .on_press(msg)
        .into()
}

fn flat_button_left<'a>(
    label: &str,
    fg: Color,
    bg: Color,
    hover: Color,
    msg: Message,
) -> Element<'a, Message> {
    button(text(label.to_string()).size(12).color(fg))
        .width(Length::Fill)
        .padding([3, 6])
        .style(move |_, status| button::Style {
            background: Some(Background::Color(match status {
                button::Status::Hovered => hover,
                _ => bg,
            })),
            text_color: fg,
            border: Border {
                radius: 2.0.into(),
                ..Default::default()
            },
            ..Default::default()
        })
        .on_press(msg)
        .into()
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn find_is_case_insensitive() {
        let text = "Hello world\nhello RUST\nbye";
        assert_eq!(
            find_all_case_insensitive(text, "hello"),
            vec![(0, 0), (1, 0)]
        );
        assert_eq!(find_all_case_insensitive(text, "rust"), vec![(1, 6)]);
        assert!(find_all_case_insensitive(text, "").is_empty());
    }
}
