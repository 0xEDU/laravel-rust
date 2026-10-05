use laravel::http::Json;
use laravel::routing::Router;
use serde_json::{Value, json};

pub fn routes(route: &mut Router) {
    route.get("/users", users);
}

async fn users() -> Json<Value> {
    Json(json!([
        { "id": 1, "name": "Taylor Otwell", "email": "taylor@laravel.com" },
    ]))
}
