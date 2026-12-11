---
title: "History of one file including renames"
category: git
language: bash
license: repository
source: original
verification: "syntax-checked (bash -n)"
tags: ["log", "file", "history"]
sha256: 76d75cda4d101f0fc84d9c3518f55b009f5c14fc84185096cfd1846c8a57b750
created: 2026-12-11
---

# History of one file including renames

Shows every change to a file as patches, following renames.

```bash
git log -p --follow -- path/to/file
```
