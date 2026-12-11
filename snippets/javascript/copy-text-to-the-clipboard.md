---
title: "Copy text to the clipboard"
category: javascript
language: javascript
license: repository
source: original
verification: "syntax-checked (node --check)"
tags: ["browser", "clipboard"]
sha256: 590992cfc810eadfce9f184628722dadf4d12c322075ec30aa1c18aa58eaa6a4
created: 2026-12-11
---

# Copy text to the clipboard

Needs a secure context (https or localhost) and usually a user gesture.

```javascript
await navigator.clipboard.writeText("copied text");
```
