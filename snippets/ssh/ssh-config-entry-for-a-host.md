---
title: "SSH config entry for a host"
category: ssh
language: ini
license: repository
source: original
verification: "unverified"
tags: ["ssh", "config"]
sha256: 7a3c97989ba357c70993230c9dbb35b60bc310d5816877b9ac60b80770f8aa01
created: 2026-12-11
---

# SSH config entry for a host

Lets you run ssh myserver instead of the full command.

```ini
Host myserver
  HostName 203.0.113.10
  User deploy
  IdentityFile ~/.ssh/id_ed25519
  IdentitiesOnly yes
```
