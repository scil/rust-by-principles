import { test } from "node:test";
import assert from "node:assert/strict";
import { render, estimateTokens, shownInChat, toolCall, toolResult, user } from "./messages.js";
import { dispatch, Shout, Weather, WordCount } from "./tools.js";

const tools = [new WordCount(), new Weather(), new Shout()];

test("renders a tool call", () => {
  assert.equal(render(toolCall("c1", "weather", "Oslo")), "-> weather(Oslo)");
});

test("hides tool traffic from the chat", () => {
  assert.equal(shownInChat(toolResult("c1", "ok")), false);
});

test("rounds tokens up", () => {
  assert.equal(estimateTokens(user("hello")), 2);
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
