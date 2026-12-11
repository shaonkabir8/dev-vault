---
title: "Amend the last commit message"
category: git
language: bash
license: repository
source: original
verification: "syntax-checked (bash -n)"
tags: ["amend", "commit", "message"]
sha256: e45637fe6a4c85e8b743b5b4aabfc30d09d2eaa8d71226b5db23fc314f33f80f
created: 2026-12-11
---

# Amend the last commit message

Rewrites the last commit. Avoid after pushing to a shared branch.

```bash
git commit --amend -m "Better message"
```
