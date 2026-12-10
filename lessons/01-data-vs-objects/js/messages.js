// Data structure style in JavaScript: plain objects with a `type` tag,
// and functions that switch on it. Nothing checks that a switch covers
// every type, so a forgotten case shows up only at run time.

export const user = (text) => ({ type: "user", text });
export const assistant = (text) => ({ type: "assistant", text });
export const toolCall = (id, name, args) => ({ type: "tool_call", id, name, args });
export const toolResult = (id, output) => ({ type: "tool_result", id, output });

export function render(m) {
  switch (m.type) {
    case "user": return `you: ${m.text}`;
    case "assistant": return `bot: ${m.text}`;
    case "tool_call": return `-> ${m.name}(${m.args})`;
    case "tool_result": return `<- ${m.output}`;
    default: throw new Error(`unknown message type ${m.type}`);
  }
}

export function estimateTokens(m) {
  switch (m.type) {
    case "user":
    case "assistant": return Math.ceil(m.text.length / 4);
    case "tool_call": return Math.ceil((m.name.length + m.args.length) / 4);
    case "tool_result": return Math.ceil(m.output.length / 4);
    default: throw new Error(`unknown message type ${m.type}`);
  }
}

export const shownInChat = (m) => m.type === "user" || m.type === "assistant";

const chat = [
  user("Weather in Oslo?"),
  toolCall("c1", "weather", '{"city":"Oslo"}'),
  toolResult("c1", "Snow, -3 C"),
  assistant("It snows in Oslo, -3 C."),
];
for (const m of chat) console.log(`${shownInChat(m) ? " " : "*"} ${render(m)}`);
console.log(`about ${chat.reduce((sum, m) => sum + estimateTokens(m), 0)} tokens`);
