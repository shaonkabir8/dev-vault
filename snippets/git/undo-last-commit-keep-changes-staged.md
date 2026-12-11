---
title: "Undo last commit, keep changes staged"
category: git
language: bash
license: repository
source: original
verification: "syntax-checked (bash -n)"
tags: ["undo", "reset", "commit"]
sha256: 31978773bb682a0003747fdb71147c7573ac3952705f556053f8d072ba5fda04
created: 2026-12-11
---

# Undo last commit, keep changes staged

Move HEAD back one commit. Your changes stay staged. Safe before pushing.

```bash
git reset --soft HEAD~1
```
