---
title: "Summarize branch changes against main"
category: git
language: bash
license: repository
source: original
verification: "syntax-checked (bash -n)"
tags: ["diff", "review"]
sha256: 069a0b3d9cbe5ff017ecfb9e8fe3919d7960a5290713be88ee45d65a58063bb4
created: 2026-12-11
---

# Summarize branch changes against main

Shows a file-level summary of what the branch changes since it forked from main.

```bash
git diff main...HEAD --stat
```
