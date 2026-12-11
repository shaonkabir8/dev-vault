---
title: "See who last changed each line"
category: git
language: bash
license: repository
source: original
verification: "syntax-checked (bash -n)"
tags: ["blame"]
sha256: 819f83062d1ed04c74d2f49ec836147ad452890041bb6cf19351771fc29e47df
created: 2026-12-11
---

# See who last changed each line

Shows author and commit for lines 10 to 20 of a file.

```bash
git blame -L 10,20 path/to/file
```
