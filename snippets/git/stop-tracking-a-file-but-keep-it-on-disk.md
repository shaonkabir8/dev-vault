---
title: "Stop tracking a file but keep it on disk"
category: git
language: bash
license: repository
source: original
verification: "syntax-checked (bash -n)"
tags: ["rm", "gitignore", "index"]
sha256: 60e0945183c7d6e8f25127a668bc7d11c73bad7a2f8920ef6489a190d42d01d3
created: 2026-12-11
---

# Stop tracking a file but keep it on disk

Removes the file from the index. Add it to .gitignore afterwards.

```bash
git rm --cached path/to/file
```
