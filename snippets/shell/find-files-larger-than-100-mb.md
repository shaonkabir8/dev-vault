---
title: "Find files larger than 100 MB"
category: shell
language: bash
license: repository
source: original
verification: "syntax-checked (bash -n)"
tags: ["find", "size", "disk"]
sha256: 8db3148dde2884d8404755cf904ab01c5cec2919ac3c801aad85fb6f5d91fbc4
created: 2026-12-11
---

# Find files larger than 100 MB

Lists big files with human-readable sizes.

```bash
find . -type f -size +100M -exec ls -lh {} +
```
