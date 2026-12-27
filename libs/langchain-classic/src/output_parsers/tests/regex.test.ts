import { test, expect } from "vitest";
import { AIMessage } from "@langchain/core/messages";
import { RegexParser } from "../regex.js";

test("RegexParser parses a string", async () => {
  const parser = new RegexParser(/answer: (.*)/, ["answer"]);
  expect(await parser.invoke("answer: 42")).toEqual({ answer: "42" });
});

test("RegexParser parses text from a content-block message", async () => {
  const parser = new RegexParser(/answer: (.*)/, ["answer"]);
  const message = new AIMessage({
    content: [
      { type: "reasoning", reasoning: "ignored" },
      { type: "text", text: "answer: 42" },
    ],
  });

  expect(await parser.invoke(message)).toEqual({ answer: "42" });
});
