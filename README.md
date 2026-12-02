# Laravel Rust CRUD

A small task API built with the official Laravel Rust framework and SQLite.

## Run

Requires Rust 1.99 or later. From the project directory:

```sh
cp -n .env.example .env
cargo run -- key:generate
cargo run -- migrate
cargo run
```

The SQLite file is created at `storage/app/database.sqlite`. The local `.env`
contains the application key and is excluded from Git. Run `cargo test --test tasks`
to check the API.

## Task API

All requests use JSON. The endpoints are:

- `GET /api/tasks` lists tasks.
- `POST /api/tasks` creates a task, for example `{"title":"Learn Laravel Rust"}`.
- `GET /api/tasks/{id}` reads a task.
- `PUT /api/tasks/{id}` replaces its title using the same JSON format.
- `DELETE /api/tasks/{id}` deletes it.

The title is required and has a maximum length of 255 characters. These example
routes are public and are intended for local development.
