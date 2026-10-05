use laravel::inertia::{Inertia, Response, props};

pub async fn show(inertia: Inertia) -> Response {
    inertia.render("Welcome", props! { "laravelVersion" => laravel::VERSION })
}
