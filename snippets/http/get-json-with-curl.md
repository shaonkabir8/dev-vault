---
title: "GET JSON with curl"
category: http
language: bash
license: repository
source: original
verification: "syntax-checked (bash -n)"
tags: ["curl", "get"]
sha256: 0a669215a4012467a9f014cf9df5fa576e321bcce31ef01bfe81581c71f71e44
created: 2026-12-11
---

# GET JSON with curl

-sS hides progress but still shows errors.

```bash
curl -sS -H "Accept: application/json" https://api.example.com/items
```
