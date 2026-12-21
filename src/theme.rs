use iced::Color;

#[derive(Debug, Clone, Copy, PartialEq, Eq, Default)]
pub enum EditorTheme {
    #[default]
    Dark,
    White,
}

#[derive(Debug, Clone, Copy)]
pub struct Palette {
    pub bg: Color,
    pub sidebar_bg: Color,
    pub tab_inactive: Color,
    pub border: Color,
    pub text: Color,
    pub muted: Color,
    pub accent: Color,
    pub danger: Color,
    pub danger_bg: Color,
    pub hover: Color,
    pub gutter_bg: Color,
}

impl EditorTheme {
    pub fn toggle(self) -> Self {
        match self {
            Self::Dark => Self::White,
            Self::White => Self::Dark,
        }
    }

    pub fn label(self) -> &'static str {
        match self {
            Self::Dark => "Dark",
            Self::White => "White",
        }
    }

    pub fn iced_theme(self) -> iced::Theme {
        match self {
            Self::Dark => iced::Theme::Dark,
            Self::White => iced::Theme::Light,
        }
    }

    pub fn palette(self) -> Palette {
        match self {
            Self::Dark => Palette {
                bg: Color::from_rgb8(0x1E, 0x1E, 0x1E),
                sidebar_bg: Color::from_rgb8(0x25, 0x25, 0x26),
                tab_inactive: Color::from_rgb8(0x2D, 0x2D, 0x2D),
                border: Color::from_rgb8(0x36, 0x36, 0x3A),
                text: Color::from_rgb8(0xD4, 0xD4, 0xD4),
                muted: Color::from_rgb8(0x8E, 0x8E, 0x8E),
                accent: Color::from_rgb8(0x4E, 0x94, 0xCE),
                danger: Color::from_rgb8(0xE0, 0x6C, 0x75),
                danger_bg: Color::from_rgb8(0x3A, 0x23, 0x25),
                hover: Color::from_rgb8(0x33, 0x33, 0x37),
                gutter_bg: Color::from_rgb8(0x20, 0x20, 0x22),
            },
            Self::White => Palette {
                bg: Color::from_rgb8(0xFF, 0xFF, 0xFF),
                sidebar_bg: Color::from_rgb8(0xF3, 0xF3, 0xF3),
                tab_inactive: Color::from_rgb8(0xE8, 0xE8, 0xE8),
                border: Color::from_rgb8(0xD4, 0xD4, 0xD4),
                text: Color::from_rgb8(0x24, 0x24, 0x24),
                muted: Color::from_rgb8(0x66, 0x66, 0x66),
                accent: Color::from_rgb8(0x2B, 0x6C, 0xB0),
                danger: Color::from_rgb8(0xB8, 0x32, 0x32),
                danger_bg: Color::from_rgb8(0xFA, 0xE9, 0xE9),
                hover: Color::from_rgb8(0xDF, 0xDF, 0xDF),
                gutter_bg: Color::from_rgb8(0xF8, 0xF8, 0xF8),
            },
        }
    }
}
