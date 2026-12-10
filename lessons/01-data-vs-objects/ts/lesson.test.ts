import { test } from "node:test";
import assert from "node:assert/strict";
import { render, estimateTokens, shownInChat } from "./messages.ts";
import { dispatch, Shout, Weather, WordCount, type Tool } from "./tools.ts";

const tools: Tool[] = [new WordCount(), new Weather(), new Shout()];

test("renders a tool call", () => {
  assert.equal(render({ type: "tool_call", id: "c1", name: "weather", args: "Oslo" }), "-> weather(Oslo)");
});

test("hides tool traffic from the chat", () => {
  assert.equal(shownInChat({ type: "tool_result", id: "c1", output: "ok" }), false);
});

test("rounds tokens up", () => {
  assert.equal(estimateTokens({ type: "user", text: "hello" }), 2);
});

test("dispatches by name", () => {
  assert.equal(dispatch(tools, "word_count", "a b c"), "3");
});

test("reports an unknown tool", () => {
  assert.throws(() => dispatch(tools, "translate", "hei"), /unknown tool translate/);
});

test("keeps the default description", () => {
  assert.equal(new Shout().describe(), "shout: no description");
});
