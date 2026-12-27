---
"@langchain/classic": patch
---

fix(classic): parse DatetimeOutputParser output from content-block messages

`DatetimeOutputParser.invoke()` JSON-serialized content-block arrays, so
a message whose text was an ISO date failed with `Could not parse output`.
The parser now reads `message.text`. Reasoning blocks are ignored.
