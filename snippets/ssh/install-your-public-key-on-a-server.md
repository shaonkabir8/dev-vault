---
title: "Install your public key on a server"
category: ssh
language: bash
license: repository
source: original
verification: "syntax-checked (bash -n)"
tags: ["ssh", "copy-id"]
sha256: c96f019e1193876a42aea71887e830f84221efa3cf854d96278357e54d6ebe63
created: 2026-12-11
---

# Install your public key on a server

Adds your key to the server's authorized_keys.

```bash
ssh-copy-id -i ~/.ssh/id_ed25519.pub user@host
```
