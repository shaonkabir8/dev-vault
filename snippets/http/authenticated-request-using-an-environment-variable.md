---
title: "Authenticated request using an environment variable"
category: http
language: bash
license: repository
source: original
verification: "syntax-checked (bash -n)"
tags: ["curl", "auth", "bearer"]
sha256: d16b40f25058eac92bce8333592cb15b4422c312fcba823deb47406ac254ff6b
created: 2026-12-11
---

# Authenticated request using an environment variable

Keep tokens in the environment so they stay out of history and scripts.

```bash
curl -sS -H "Authorization: Bearer $API_TOKEN" https://api.example.com/me
```
