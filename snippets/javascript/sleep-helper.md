---
title: "Sleep helper"
category: javascript
language: javascript
license: repository
source: original
verification: "executed (node)"
tags: ["promise", "async", "delay"]
sha256: 067717b52cb6416f3efb692a98afbfb5660967fb4457f777cad5c2ee6ffe774a
created: 2026-12-11
---

# Sleep helper

Awaitable delay.

```javascript
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
```
