// Object style: anyone can write a new tool for the agent, so tools
// are an open set. Each tool is a type that implements one trait.

pub trait Tool {
    fn name(&self) -> &str;
    fn call(&self, input: &str) -> Result<String, String>;

    // A default method. Adding it did not break any existing tool.
    fn describe(&self) -> String {
        format!("{}: no description", self.name())
    }
}

pub struct WordCount;

impl Tool for WordCount {
    fn name(&self) -> &str {
        "word_count"
    }
    fn call(&self, input: &str) -> Result<String, String> {
        Ok(input.split_whitespace().count().to_string())
    }
    fn describe(&self) -> String {
        "word_count: counts the words in the input".into()
    }
}

pub struct Weather;

impl Tool for Weather {
    fn name(&self) -> &str {
        "weather"
    }
    fn call(&self, city: &str) -> Result<String, String> {
        // A fake forecast: the Playground has no network.
        match city {
            "Oslo" => Ok("Snow, -3 C".into()),
            "Lisbon" => Ok("Sunny, 19 C".into()),
            other => Err(format!("no forecast for {other}")),
        }
    }
}

// Adding a type is cheap: write one struct and one impl.
pub struct Shout;

impl Tool for Shout {
    fn name(&self) -> &str {
        "shout"
    }
    fn call(&self, input: &str) -> Result<String, String> {
        Ok(input.to_uppercase())
    }
}

/// The agent only knows the trait. `dyn Tool` picks the method at run time.
pub fn dispatch(tools: &[Box<dyn Tool>], name: &str, input: &str) -> Result<String, String> {
    let tool = tools
        .iter()
        .find(|t| t.name() == name)
        .ok_or_else(|| format!("unknown tool {name}"))?;
    tool.call(input)
}

fn main() {
    let tools: Vec<Box<dyn Tool>> = vec![Box::new(WordCount), Box::new(Weather), Box::new(Shout)];

    for t in &tools {
        println!("{}", t.describe());
    }
    println!("{:?}", dispatch(&tools, "weather", "Oslo"));
    println!("{:?}", dispatch(&tools, "shout", "ship it"));
    println!("{:?}", dispatch(&tools, "translate", "hei"));
}

#[cfg(test)]
mod tests {
    use super::*;

    fn tools() -> Vec<Box<dyn Tool>> {
        vec![Box::new(WordCount), Box::new(Weather), Box::new(Shout)]
    }

    #[test]
    fn dispatches_by_name() {
        assert_eq!(dispatch(&tools(), "word_count", "a b c"), Ok("3".into()));
    }

    #[test]
    fn reports_an_unknown_tool() {
        assert_eq!(dispatch(&tools(), "translate", "hei"), Err("unknown tool translate".into()));
    }

    #[test]
    fn a_tool_can_keep_the_default_description() {
        assert_eq!(Shout.describe(), "shout: no description");
    }
}
