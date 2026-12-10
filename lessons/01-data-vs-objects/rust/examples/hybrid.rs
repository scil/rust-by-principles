// The "before" version: one struct for every kind of chat message.
// The role is a string, and most fields are empty for most roles.
// It is neither a clean data structure nor a real object.

#[derive(Debug, Default)]
#[allow(dead_code)] // Half-used fields are the point of this example.
struct Message {
    role: String, // "user", "assistant", "tool_call", "tool_result"
    text: Option<String>,
    tool_name: Option<String>,
    tool_args: Option<String>,
    call_id: Option<String>,
}

fn render(m: &Message) -> String {
    if m.role == "user" {
        format!("you: {}", m.text.as_deref().unwrap_or(""))
    } else if m.role == "assistant" {
        format!("bot: {}", m.text.as_deref().unwrap_or(""))
    } else if m.role == "tool_call" {
        format!(
            "-> {}({})",
            m.tool_name.as_deref().unwrap_or("?"),
            m.tool_args.as_deref().unwrap_or("")
        )
    } else if m.role == "tool_reslut" {
        // The typo above compiles. Every tool result now falls through.
        format!("<- {}", m.text.as_deref().unwrap_or(""))
    } else {
        String::from("(unknown message)")
    }
}

fn main() {
    let result = Message {
        role: "tool_result".into(),
        text: Some("Sunny, 21 C".into()),
        call_id: Some("call_1".into()),
        ..Default::default()
    };
    println!("{}", render(&result));
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn the_typo_hides_tool_results() {
        let m = Message { role: "tool_result".into(), text: Some("ok".into()), ..Default::default() };
        assert_eq!(render(&m), "(unknown message)");
    }
}
