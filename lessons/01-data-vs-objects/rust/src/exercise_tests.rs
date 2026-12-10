use super::*;

#[test]
fn reasoning_renders_in_parentheses() {
    let m = Message::Reasoning("the user wants Celsius".into());
    assert_eq!(render(&m), "(thinking) the user wants Celsius");
}

#[test]
fn reasoning_is_not_shown_in_chat() {
    assert!(!shown_in_chat(&Message::Reasoning("plan".into())));
}

#[test]
fn reasoning_counts_toward_the_token_budget() {
    assert_eq!(estimate_tokens(&Message::Reasoning("12345678".into())), 2);
}

#[test]
fn old_messages_still_work() {
    assert_eq!(render(&Message::User("hi".into())), "you: hi");
}
