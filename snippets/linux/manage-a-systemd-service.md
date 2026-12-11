---
title: "Manage a systemd service"
category: linux
language: bash
license: repository
source: original
verification: "syntax-checked (bash -n)"
tags: ["systemctl", "systemd"]
sha256: 2ccc1eadb9f3b5ad447db6505012dc2d2f6d2fd8161c7cfbb569709163bf7b5c
created: 2026-12-11
---

# Manage a systemd service

Check, restart, and enable at boot.

```bash
sudo systemctl status nginx
sudo systemctl restart nginx
sudo systemctl enable --now nginx
```
