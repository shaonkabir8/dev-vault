---
title: "Find files changed in the last day"
category: shell
language: bash
license: repository
source: original
verification: "syntax-checked (bash -n)"
tags: ["find", "mtime"]
sha256: 3ab731aeb0c771341e9fb6ea1c7172d9054031a11c87236e3f8819ff72c9c6b3
created: 2026-12-11
---

# Find files changed in the last day

Lists regular files modified within the last 24 hours.

```bash
find . -type f -mtime -1
```
