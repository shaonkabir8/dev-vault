---
title: "Remove untracked files (dry run first)"
category: git
language: bash
license: repository
source: original
verification: "syntax-checked (bash -n)"
tags: ["clean", "untracked"]
sha256: d7c348e9a67e8117cbaa1f5d6a9a24a6f86b8e7abd49f14420e8c39bd7981cf9
created: 2026-12-11
---

# Remove untracked files (dry run first)

-n shows what would be deleted. -fd deletes untracked files and directories for real.

```bash
git clean -nd    # dry run
git clean -fd    # delete
```
