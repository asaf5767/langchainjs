---
"@langchain/ibm": patch
---

fix(ibm): convert content blocks before sending them to Watsonx

`ChatWatsonx` forwarded `message.content` unchanged. Assistant messages
require a string, and standard `image` blocks are not Watsonx `image_url`
parts. User image blocks are now sent as `image_url` parts, and other
roles send the message text.
