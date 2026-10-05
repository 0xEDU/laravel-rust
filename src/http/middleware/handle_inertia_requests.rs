use laravel::Request;
use laravel::inertia::{self, Props, props};

pub struct HandleInertiaRequests;

impl inertia::Middleware for HandleInertiaRequests {
    fn share(&self, request: &Request) -> Props {
        props! {
            "name" => request.config().app.name.clone(),
        }
    }

    fn error_page(&self) -> Option<&str> {
        Some("Error")
    }
}
