---
title: "Generate an ed25519 SSH key"
category: ssh
language: bash
license: repository
source: original
verification: "syntax-checked (bash -n)"
tags: ["ssh", "keygen"]
sha256: 376bc2398adee6cef45fd56e0062e3f1db619ce1ba8aa22262b0a10fa0e8fa05
created: 2026-12-11
---

# Generate an ed25519 SSH key

Modern, short, secure key type. Protect it with a passphrase.

```bash
ssh-keygen -t ed25519 -C "you@example.com"
```
