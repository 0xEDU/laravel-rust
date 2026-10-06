use laravel::Application;
use laravel::testing::MakesConsoleRequests;
use laravel_omega_package::Quotes;

#[laravel::test]
async fn inspiration_uses_the_booted_package_service(app: Application) {
    let result = app.command("inspire").await;
    result.assert_successful();
    let quotes = app.resolve::<Quotes>().await;
    assert!(quotes.all().iter().any(|quote| quote == result.output().trim()));
    assert!(result.questions().is_empty());
}

#[laravel::test]
async fn application_and_framework_commands_share_the_console(app: Application) {
    app.command("list")
        .await
        .assert_successful()
        .assert_output_contains("inspire")
        .assert_output_contains("Display an inspiring quote")
        .assert_output_contains("route:list");
    app.command("help inspire")
        .await
        .assert_successful()
        .assert_output_contains("Usage: app inspire");
    app.command("route:list --json --path=inspire")
        .await
        .assert_successful()
        .assert_output_contains("/inspire/page");
}
