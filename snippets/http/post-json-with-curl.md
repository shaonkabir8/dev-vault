---
title: "POST JSON with curl"
category: http
language: bash
license: repository
source: original
verification: "syntax-checked (bash -n)"
tags: ["curl", "post", "json"]
sha256: e4ac9ece5c9d6b07d024681da152d50a17dc914ce6d6ba015cffde86f0fa67b8
created: 2026-12-11
---

# POST JSON with curl

Sets the content type and sends a body.

```bash
curl -sS -X POST https://api.example.com/items \
  -H "Content-Type: application/json" \
  -d '{"name":"widget","qty":2}'
```
