---
title: "Search code recursively"
category: shell
language: bash
license: repository
source: original
verification: "syntax-checked (bash -n)"
tags: ["grep", "search"]
sha256: 303dd9e51178caa22741c6fca89929dfe21ff2a243877132dd1c993e5c4f9118
created: 2026-12-11
---

# Search code recursively

Searches only JavaScript files, skipping node_modules, with line numbers.

```bash
grep -rn --include='*.js' --exclude-dir=node_modules "TODO" .
```
