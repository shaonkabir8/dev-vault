---
title: "Top memory-hungry processes"
category: linux
language: bash
license: repository
source: original
verification: "syntax-checked (bash -n)"
tags: ["ps", "memory"]
sha256: 3a6b4f68bde8c99e63da3366342c64a8ee72e6865187d186a5d834e8694beb3c
created: 2026-12-11
---

# Top memory-hungry processes

Ten largest by memory.

```bash
ps aux --sort=-%mem | head -n 10
```
