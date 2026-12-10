// Exercise: new models stream their reasoning before the answer.
// Add a `Reasoning(String)` variant to `Message`.
// The compiler then lists every `match` that you must update.

#[derive(Debug, Clone, PartialEq)]
pub enum Message {
    User(String),
    Assistant(String),
    ToolCall { id: String, name: String, args: String },
}

pub fn render(m: &Message) -> String {
    match m {
        Message::User(text) => format!("you: {text}"),
        Message::Assistant(text) => format!("bot: {text}"),
        Message::ToolCall { name, args, .. } => format!("-> {name}({args})"),
    }
}

pub fn estimate_tokens(m: &Message) -> usize {
    let bytes = match m {
        Message::User(text) | Message::Assistant(text) => text.len(),
        Message::ToolCall { name, args, .. } => name.len() + args.len(),
    };
    bytes.div_ceil(4)
}

pub fn shown_in_chat(m: &Message) -> bool {
    matches!(m, Message::User(_) | Message::Assistant(_))
}

#[cfg(test)] // @local-only
#[path = "exercise_tests.rs"] // @local-only
mod tests; // @local-only
