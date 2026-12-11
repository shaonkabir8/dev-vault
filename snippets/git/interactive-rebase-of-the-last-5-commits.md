---
title: "Interactive rebase of the last 5 commits"
category: git
language: bash
license: repository
source: original
verification: "syntax-checked (bash -n)"
tags: ["rebase", "squash", "reword"]
sha256: 1b41de6fa30b57ddda4378e9e22904117cb95dcc0f919d4dc2e012db9a8e5836
created: 2026-12-11
---

# Interactive rebase of the last 5 commits

Opens an editor to reorder, squash, reword or drop commits. Only on unpublished history.

```bash
git rebase -i HEAD~5
```
