// Data structure style in TypeScript: a discriminated union.
// The `never` check makes the compiler reject a switch that misses a
// kind, which is close to Rust's exhaustive `match`.

export type Message =
  | { type: "user"; text: string }
  | { type: "assistant"; text: string }
  | { type: "tool_call"; id: string; name: string; args: string }
  | { type: "tool_result"; id: string; output: string };

function unreachable(m: never): never {
  throw new Error(`unknown message ${JSON.stringify(m)}`);
}

export function render(m: Message): string {
  switch (m.type) {
    case "user": return `you: ${m.text}`;
    case "assistant": return `bot: ${m.text}`;
    case "tool_call": return `-> ${m.name}(${m.args})`;
    case "tool_result": return `<- ${m.output}`;
    default: return unreachable(m);
  }
}

export function estimateTokens(m: Message): number {
  switch (m.type) {
    case "user":
    case "assistant": return Math.ceil(m.text.length / 4);
    case "tool_call": return Math.ceil((m.name.length + m.args.length) / 4);
    case "tool_result": return Math.ceil(m.output.length / 4);
    default: return unreachable(m);
  }
}

export const shownInChat = (m: Message): boolean => m.type === "user" || m.type === "assistant";

const chat: Message[] = [
  { type: "user", text: "Weather in Oslo?" },
  { type: "tool_call", id: "c1", name: "weather", args: '{"city":"Oslo"}' },
  { type: "tool_result", id: "c1", output: "Snow, -3 C" },
  { type: "assistant", text: "It snows in Oslo, -3 C." },
];
for (const m of chat) console.log(`${shownInChat(m) ? " " : "*"} ${render(m)}`);
console.log(`about ${chat.reduce((sum, m) => sum + estimateTokens(m), 0)} tokens`);
