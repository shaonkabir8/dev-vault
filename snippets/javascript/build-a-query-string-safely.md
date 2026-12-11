---
title: "Build a query string safely"
category: javascript
language: javascript
license: repository
source: original
verification: "executed (node)"
tags: ["url", "query"]
sha256: 42ee4aa7acbb305718e2896e4bdb1f4fd41929cd3a61eaaaa6429ed698308db3
created: 2026-12-11
---

# Build a query string safely

URLSearchParams encodes values for you.

```javascript
const params = new URLSearchParams({ q: "dev vault", page: "2" });
const url = `https://example.com/search?${params}`;
```
