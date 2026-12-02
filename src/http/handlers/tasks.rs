use crate::models::Task;
use laravel::model::{create, update};
use laravel::prelude::*;

#[laravel::input(fills = Task)]
#[validate(anyone)]
pub struct TaskInput {
    #[validate(required, max_length(255))]
    pub title: String,
}

pub async fn index() -> laravel::Result<Json<Vec<Task>>> {
    Ok(Json(Task::all().await?))
}

pub async fn show(task: Task) -> Json<Task> {
    Json(task)
}

pub async fn store(Valid(input): Valid<TaskInput>) -> laravel::Result<Json<Task>> {
    Ok(Json(create!(Task { ..input }).await?))
}

pub async fn update_task(mut task: Task, Valid(input): Valid<TaskInput>) -> laravel::Result<Json<Task>> {
    update!(task { ..input }).await?;
    Ok(Json(task))
}

pub async fn destroy(task: Task) -> laravel::Result<Json<serde_json::Value>> {
    task.delete().await?;
    Ok(Json(serde_json::json!({ "deleted": true })))
}
