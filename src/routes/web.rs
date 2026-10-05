use laravel::routing::Router;

use crate::http::handlers::welcome;

pub fn routes(route: &mut Router) {
    route.get("/", welcome::show);

    route.fallback(|| async { laravel::abort(404) });
}
