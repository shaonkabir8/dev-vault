---
title: "Find what is using a port"
category: linux
language: bash
license: repository
source: original
verification: "syntax-checked (bash -n)"
tags: ["lsof", "port"]
sha256: 871a0f04dced2a58d3b8d47acd231a871a918e8d4587a40048e3cafed0ce165a
created: 2026-12-11
---

# Find what is using a port

Replace 3000 with your port.

```bash
lsof -i :3000
```
