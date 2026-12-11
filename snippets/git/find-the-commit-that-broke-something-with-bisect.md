---
title: "Find the commit that broke something with bisect"
category: git
language: bash
license: repository
source: original
verification: "syntax-checked (bash -n)"
tags: ["bisect", "debug"]
sha256: 7923f5a12201cc29dcfce2303b7d404c85c34c77166a87f2a54ecf8b44555fc3
created: 2026-12-11
---

# Find the commit that broke something with bisect

Binary search through history. Mark each step good or bad until git names the first bad commit.

```bash
git bisect start
git bisect bad              # current commit is broken
git bisect good v1.2.0      # a commit or tag known to be good
# test, then run: git bisect good   or   git bisect bad
git bisect reset
```
