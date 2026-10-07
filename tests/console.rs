use laravel::Application;
use laravel::testing::MakesConsoleRequests;

#[laravel::test]
async fn inspire_prints_a_quote(app: Application) {
    let result = app.command("inspire").await;
    result.assert_successful();
    assert!(!result.output().trim().is_empty());
}
