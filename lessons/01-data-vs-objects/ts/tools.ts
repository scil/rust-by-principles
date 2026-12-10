// Object style in TypeScript: an interface for the contract, and an
// abstract class for the default method, because TypeScript interfaces
// cannot carry code. A Rust trait does both jobs.

export interface Tool {
  readonly name: string;
  call(input: string): string;
  describe(): string;
}

export abstract class BaseTool implements Tool {
  abstract readonly name: string;
  abstract call(input: string): string;
  describe(): string {
    return `${this.name}: no description`;
  }
}

export class WordCount extends BaseTool {
  readonly name = "word_count";
  call(input: string): string {
    return String(input.split(/\s+/).filter(Boolean).length);
  }
  override describe(): string {
    return "word_count: counts the words in the input";
  }
}

export class Weather extends BaseTool {
  readonly name = "weather";
  static readonly #fake: Record<string, string> = { Oslo: "Snow, -3 C", Lisbon: "Sunny, 19 C" };
  call(city: string): string {
    const forecast = Weather.#fake[city];
    if (!forecast) throw new Error(`no forecast for ${city}`);
    return forecast;
  }
}

export class Shout extends BaseTool {
  readonly name = "shout";
  call(input: string): string {
    return input.toUpperCase();
  }
}

export function dispatch(tools: readonly Tool[], name: string, input: string): string {
  const tool = tools.find((t) => t.name === name);
  if (!tool) throw new Error(`unknown tool ${name}`);
  return tool.call(input);
}

const tools: Tool[] = [new WordCount(), new Weather(), new Shout()];
for (const t of tools) console.log(t.describe());
console.log(dispatch(tools, "weather", "Oslo"));
console.log(dispatch(tools, "shout", "ship it"));
try {
  dispatch(tools, "translate", "hei");
} catch (e) {
  console.log(`error: ${(e as Error).message}`);
}
