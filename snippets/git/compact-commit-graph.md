---
title: "Compact commit graph"
category: git
language: bash
license: repository
source: original
verification: "syntax-checked (bash -n)"
tags: ["log", "graph"]
sha256: 1d41e4a95de4c0c21f1b282d0ea0edcf1700f7043ed087fe914844924c8e7105
created: 2026-12-11
---

# Compact commit graph

One line per commit with branch graph and ref names across all branches.

```bash
git log --oneline --graph --decorate --all
```
