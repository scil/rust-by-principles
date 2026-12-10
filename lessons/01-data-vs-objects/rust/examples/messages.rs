// Data structure style: the chat protocol defines a closed set of
// message kinds, so they are one enum. Behavior lives in functions.

#[derive(Debug, Clone, PartialEq)]
pub enum Message {
    User(String),
    Assistant(String),
    ToolCall { id: String, name: String, args: String },
    ToolResult { id: String, output: String },
}

pub fn render(m: &Message) -> String {
    match m {
        Message::User(text) => format!("you: {text}"),
        Message::Assistant(text) => format!("bot: {text}"),
        Message::ToolCall { name, args, .. } => format!("-> {name}({args})"),
        Message::ToolResult { output, .. } => format!("<- {output}"),
    }
}

/// A rough budget check: about four bytes of text per token.
pub fn estimate_tokens(m: &Message) -> usize {
    let bytes = match m {
        Message::User(text) | Message::Assistant(text) => text.len(),
        Message::ToolCall { name, args, .. } => name.len() + args.len(),
        Message::ToolResult { output, .. } => output.len(),
    };
    bytes.div_ceil(4)
}

// Adding a function is cheap: no existing code changes.
pub fn shown_in_chat(m: &Message) -> bool {
    matches!(m, Message::User(_) | Message::Assistant(_))
}

fn main() {
    let chat = vec![
        Message::User("Weather in Oslo?".into()),
        Message::ToolCall { id: "c1".into(), name: "weather".into(), args: r#"{"city":"Oslo"}"#.into() },
        Message::ToolResult { id: "c1".into(), output: "Snow, -3 C".into() },
        Message::Assistant("It snows in Oslo, -3 C.".into()),
    ];

    for m in &chat {
        let mark = if shown_in_chat(m) { " " } else { "*" };
        println!("{mark} {}", render(m));
    }
    let total: usize = chat.iter().map(estimate_tokens).sum();
    println!("about {total} tokens");
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn renders_a_tool_call() {
        let m = Message::ToolCall { id: "c1".into(), name: "weather".into(), args: "Oslo".into() };
        assert_eq!(render(&m), "-> weather(Oslo)");
    }

    #[test]
    fn hides_tool_traffic_from_the_chat() {
        let m = Message::ToolResult { id: "c1".into(), output: "ok".into() };
        assert!(!shown_in_chat(&m));
    }

    #[test]
    fn rounds_tokens_up() {
        assert_eq!(estimate_tokens(&Message::User("hello".into())), 2);
    }
}
