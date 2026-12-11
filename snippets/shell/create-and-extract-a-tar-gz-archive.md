---
title: "Create and extract a tar.gz archive"
category: shell
language: bash
license: repository
source: original
verification: "syntax-checked (bash -n)"
tags: ["tar", "archive", "backup"]
sha256: bd6c7ea074abc3c65511e428ef2dc9ed4fd89d5d74317b35b716e3f50f7c9ed1
created: 2026-12-11
---

# Create and extract a tar.gz archive

Compress a directory, then extract into another directory.

```bash
tar -czf backup.tar.gz ./my-dir
tar -xzf backup.tar.gz -C /tmp/restore
```
