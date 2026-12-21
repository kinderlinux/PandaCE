mod app;
mod templates;
mod theme;

fn main() -> iced::Result {
    iced::application(
        app::PandaCE::title,
        app::PandaCE::update,
        app::PandaCE::view,
    )
    .theme(app::PandaCE::theme)
    .subscription(app::PandaCE::subscription)
    .window_size((1200.0, 760.0))
    .run_with(app::PandaCE::new)
}
