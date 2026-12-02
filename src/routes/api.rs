use crate::http::handlers::tasks;
use laravel::prelude::*;
use serde_json::json;

pub fn routes(route: &mut Router) {
    route.get("/version", async || Json(json!({ "laravel": laravel::VERSION })));

    route.get("/tasks", tasks::index);
    route.get("/tasks/{task}", tasks::show);
    route.post("/tasks", tasks::store);
    route.put("/tasks/{task}", tasks::update_task);
    route.delete("/tasks/{task}", tasks::destroy);

    route.fallback(async || laravel::abort(404));
}
