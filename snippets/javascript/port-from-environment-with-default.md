---
title: "Port from environment with default"
category: javascript
language: javascript
license: repository
source: original
verification: "executed (node)"
tags: ["node", "env", "config"]
sha256: 952ef5244e791e160221726bf5f3c3770f3ac865441c721f7c8305ffa83ca8a0
created: 2026-12-11
---

# Port from environment with default

Parses PORT as a number, defaulting to 3000.

```javascript
const port = Number(process.env.PORT ?? 3000);
```
