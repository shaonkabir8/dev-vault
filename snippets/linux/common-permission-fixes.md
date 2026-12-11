---
title: "Common permission fixes"
category: linux
language: bash
license: repository
source: original
verification: "syntax-checked (bash -n)"
tags: ["chmod", "chown", "permissions"]
sha256: 9387057070b88af89b245b600a0198a3d1b9690e1eeb8fbce3b52fab8e45b1c9
created: 2026-12-11
---

# Common permission fixes

Private key permissions, executable script, ownership of a folder.

```bash
chmod 600 ~/.ssh/id_ed25519
chmod +x script.sh
sudo chown -R "$USER":"$USER" ./dir
```
