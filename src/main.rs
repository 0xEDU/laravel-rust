use std::process::ExitCode;

fn main() -> ExitCode {
    match app::configure().try_create() {
        Ok(app) => app.run(),
        Err(error) => {
            eprintln!("{error}");
            ExitCode::FAILURE
        }
    }
}
