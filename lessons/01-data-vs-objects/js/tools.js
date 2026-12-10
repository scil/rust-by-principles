// Object style in JavaScript: classes that share a base class.
// The base class gives every tool a default `describe`.

export class Tool {
  get name() { throw new Error("a tool needs a name"); }
  call(_input) { throw new Error(`${this.name} cannot be called`); }
  describe() { return `${this.name}: no description`; }
}

export class WordCount extends Tool {
  get name() { return "word_count"; }
  call(input) { return String(input.split(/\s+/).filter(Boolean).length); }
  describe() { return "word_count: counts the words in the input"; }
}

export class Weather extends Tool {
  static #fake = { Oslo: "Snow, -3 C", Lisbon: "Sunny, 19 C" };
  get name() { return "weather"; }
  call(city) {
    const forecast = Weather.#fake[city];
    if (!forecast) throw new Error(`no forecast for ${city}`);
    return forecast;
  }
}

export class Shout extends Tool {
  get name() { return "shout"; }
  call(input) { return input.toUpperCase(); }
}

export function dispatch(tools, name, input) {
  const tool = tools.find((t) => t.name === name);
  if (!tool) throw new Error(`unknown tool ${name}`);
  return tool.call(input);
}

const tools = [new WordCount(), new Weather(), new Shout()];
for (const t of tools) console.log(t.describe());
console.log(dispatch(tools, "weather", "Oslo"));
console.log(dispatch(tools, "shout", "ship it"));
try {
  dispatch(tools, "translate", "hei");
} catch (e) {
  console.log(`error: ${e.message}`);
}
