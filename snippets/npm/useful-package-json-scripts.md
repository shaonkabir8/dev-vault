---
title: "Useful package.json scripts"
category: npm
language: json
license: repository
source: original
verification: "syntax-checked (json)"
tags: ["npm", "scripts"]
sha256: aa7cc842fbb0dcdd7b07b09fc0a963bec3ed63417e3f69e2ca9ea481d05d2ece
created: 2026-12-11
---

# Useful package.json scripts

Watch mode, tests, lint and build entries.

```json
{
  "scripts": {
    "dev": "node --watch src/index.js",
    "test": "node --test",
    "lint": "eslint .",
    "build": "tsc -p ."
  }
}
```
