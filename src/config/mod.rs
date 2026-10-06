//! Application configuration.

use laravel::config::{Config, Env};

mod cors;

/// Configure the application's config sections.
pub fn configure(config: &mut Config, _env: &Env) {
    config.cors = cors::config();
}
