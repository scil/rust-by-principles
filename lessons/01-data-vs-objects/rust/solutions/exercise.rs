// One solution. Yours can differ: the tests decide.

#[derive(Debug, Clone, PartialEq)]
pub enum Message {
    User(String),
    Assistant(String),
    ToolCall { id: String, name: String, args: String },
    Reasoning(String),
}

pub fn render(m: &Message) -> String {
    match m {
        Message::User(text) => format!("you: {text}"),
        Message::Assistant(text) => format!("bot: {text}"),
        Message::ToolCall { name, args, .. } => format!("-> {name}({args})"),
        Message::Reasoning(text) => format!("(thinking) {text}"),
    }
}

pub fn estimate_tokens(m: &Message) -> usize {
    let bytes = match m {
        Message::User(text) | Message::Assistant(text) | Message::Reasoning(text) => text.len(),
        Message::ToolCall { name, args, .. } => name.len() + args.len(),
    };
    bytes.div_ceil(4)
}

pub fn shown_in_chat(m: &Message) -> bool {
    matches!(m, Message::User(_) | Message::Assistant(_))
}

#[cfg(test)]
#[path = "../src/exercise_tests.rs"]
mod tests;
