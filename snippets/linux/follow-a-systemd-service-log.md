---
title: "Follow a systemd service log"
category: linux
language: bash
license: repository
source: original
verification: "syntax-checked (bash -n)"
tags: ["journalctl", "systemd", "logs"]
sha256: 696d58ce9a584bf62e5d637921f99950189b71fec60468d70ec8b6cd4e559b69
created: 2026-12-11
---

# Follow a systemd service log

Last hour of logs, then follow.

```bash
journalctl -u nginx --since "1 hour ago" -f
```
