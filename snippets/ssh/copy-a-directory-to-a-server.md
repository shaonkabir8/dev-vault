---
title: "Copy a directory to a server"
category: ssh
language: bash
license: repository
source: original
verification: "syntax-checked (bash -n)"
tags: ["scp", "deploy"]
sha256: 39181bacdfa49b9719e5941b6333707bc5bd774f6b045639c05105deb089c3a3
created: 2026-12-11
---

# Copy a directory to a server

Recursive copy over SSH.

```bash
scp -r ./dist user@host:/var/www/app/
```
