# Laravel Omega Application Skeleton

Start a Laravel Omega application with [Inertia](../inertia-omega), React, TypeScript, Tailwind and Vite. The [framework guide](../laravel-omega/docs/README.md) explains the APIs; this README covers the starter's setup and layout.

## Setup

For now, dependencies use sibling paths. Follow the [workspace setup](https://github.com/laravel/omega-workspace#setup) to clone the projects together. You'll need Rust 1.91 or later and Node.js 20.19+ on the 20.x line, or 22.12+.

From this directory:

```bash
cp .env.example .env
cargo run -- key:generate
npm install
```

`key:generate` sets `APP_KEY`, which encrypts cookies and sessions. Keep `.env` out of source control.

Start Vite and the application in separate terminals:

```bash
npm run dev    # Vite on :5173
```

```bash
cargo run      # http://127.0.0.1:8000
```

Vite writes its address to `public/hot`, and pages load assets from it while it runs. SSR is off by default; set `INERTIA_SSR=true` in `.env` to also render pages on the server through Vite.

To rename the application, change `[package] name` in `Cargo.toml`. Keep `[lib] name = "app"`, so imports remain the same.

## Production

Stop Vite, set `APP_ENV=production` and `APP_DEBUG=false`, then build and run:

```bash
npm run build
cargo run --release
```

With SSR enabled, use `npm run build:ssr` instead, and run `node bootstrap/ssr/app.js` in a separate terminal or managed process alongside the Rust application. The SSR server listens on `:13714` by default.

See [deployment setup](../laravel-omega/docs/installation.md#running-in-production) for paths, health checks and shutdown behavior.

## Layout

| Path | Purpose |
| --- | --- |
| `src/main.rs` | Runs the application's console and server |
| `src/app.rs` | Configures packages, services, routes, middleware and error handling |
| `src/testing.rs` | Creates isolated applications for tests |
| `src/routes/web.rs` | Web routes, with sessions, cookies, CSRF protection and Inertia |
| `src/routes/api.rs` | Stateless API routes, prefixed with `/api` |
| `src/http/handlers/` | Async handlers grouped by resource |
| `src/http/middleware/` | Middleware, including `HandleInertiaRequests` for shared page data |
| `resources/views/app.html` | The HTML root view for Inertia pages |
| `resources/js/pages/` | React page components |
| `public/` | Static files and built assets |
| `storage/` | Files your application stores, in `storage/app`, logs and, when using `SESSION_DRIVER=file`, session files |
| `tests/` | HTTP tests using the application's test client |

A new app needs no config modules or service providers of its own. Add [config files](../laravel-omega/docs/configuration.md#config-files) when `.env` and the defaults aren't enough. Register services directly in `src/app.rs`, or group them into [providers](../laravel-omega/docs/providers.md) as the application grows.

## Building Your First Feature

Start with [routing](../laravel-omega/docs/routing.md) and [handlers](../laravel-omega/docs/handlers.md), then [render an Inertia page](../laravel-omega/docs/inertia.md#rendering-pages). The [requests](../laravel-omega/docs/requests.md), [responses](../laravel-omega/docs/responses.md) and [HTTP testing](../laravel-omega/docs/testing.md) guides cover forms and their tests.

## Commands and Tests

```bash
cargo run -- route:list       # add --json or -v
cargo run -- list
cargo test
npm run types:check
npm run build:ssr
```

Use `#[laravel::test]` for unit and application tests. Add an `app: Application` argument to get a fresh, booted application and use its helpers directly. Without arguments, it runs a plain sync or async unit test. Application tests use `src/testing.rs`, with a fresh encryption key and in-memory sessions, independently of `.env`. See [Testing](../laravel-omega/docs/testing.md) for examples and custom configuration.
