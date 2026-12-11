---
title: "Sync a directory with rsync"
category: linux
language: bash
license: repository
source: original
verification: "syntax-checked (bash -n)"
tags: ["rsync", "backup"]
sha256: d4990638a6415aab2bf4edcad9ddeeac038517bc1718e5bdaef361fd313e4f80
created: 2026-12-11
---

# Sync a directory with rsync

Trailing slash on the source copies its contents. --delete removes extra files at the destination, so test with --dry-run first.

```bash
rsync -avh --progress --delete ./src/ user@host:/srv/dest/
```
