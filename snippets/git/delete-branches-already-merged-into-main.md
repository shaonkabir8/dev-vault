---
title: "Delete branches already merged into main"
category: git
language: bash
license: repository
source: original
verification: "syntax-checked (bash -n)"
tags: ["branch", "cleanup"]
sha256: 67979306b0dbecd6a5dc98219b0f3b35543132630403c3b626c56f6a5c6f0e1a
created: 2026-12-11
---

# Delete branches already merged into main

Lists local branches merged into main, skips main/master, deletes them. Uses GNU xargs -r.

```bash
git branch --merged main | grep -vE '^\*|^[[:space:]]*(main|master)$' | xargs -r git branch -d
```
