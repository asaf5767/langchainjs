---
"@langchain/classic": patch
---

fix(classic): parse RegexParser output from content-block messages

`RegexParser.invoke()` JSON-serialized content-block arrays, so a
capture such as `answer: 42` came back as `42"}]`. The parser now reads
`message.text`. Reasoning blocks are ignored.
