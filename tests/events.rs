use app::events::ExampleEvent;
use laravel::event;

#[laravel::test]
async fn application_events_can_be_faked(_app: laravel::Application) -> laravel::Result<()> {
    let events = event::fake().only::<ExampleEvent>();

    event::dispatch(ExampleEvent { id: 42 }).await?;

    events
        .assert_dispatched_times::<ExampleEvent>(1)
        .assert_dispatched_where::<ExampleEvent>(|event| event.id == 42);

    Ok(())
}
