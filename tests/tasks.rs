use laravel::testing::prelude::*;

#[laravel::test]
async fn tasks_can_be_created_read_updated_and_deleted(app: Application) {
    let response = app.post("/api/tasks").json(json!({"title": "First"})).await;
    response.assert_ok().assert_json(json!({"title": "First"}));
    let id = response.json()["id"].as_i64().unwrap();
    let path = format!("/api/tasks/{id}");

    app.get("/api/tasks")
        .await
        .assert_ok()
        .assert_json_fragment(json!({"id": id, "title": "First"}));
    app.get(&path).await.assert_ok().assert_json(json!({"title": "First"}));
    app.put(&path)
        .json(json!({"title": "Updated"}))
        .await
        .assert_ok()
        .assert_json(json!({"title": "Updated"}));
    app.assert_database_has("tasks", json!({"id": id, "title": "Updated"}))
        .await;
    app.delete(&path).await.assert_ok();
    app.assert_database_missing("tasks", json!({"id": id})).await;
    app.get(&path).await.assert_not_found();
}

#[laravel::test]
async fn task_title_is_required(app: Application) {
    app.post("/api/tasks")
        .json(json!({"title": ""}))
        .await
        .assert_unprocessable();
}
