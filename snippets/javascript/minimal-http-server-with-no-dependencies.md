---
title: "Minimal HTTP server with no dependencies"
category: javascript
language: javascript
license: repository
source: original
verification: "syntax-checked (node --check)"
tags: ["node", "http", "server"]
sha256: cd274a503107954eb7394d01fd4653a605c95ec3da3da806a88fb6f4fed39db7
created: 2026-12-11
---

# Minimal HTTP server with no dependencies

Returns JSON for every request.

```javascript
import { createServer } from "node:http";

createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ ok: true, path: req.url }));
}).listen(3000, () => console.log("listening on :3000"));
```
