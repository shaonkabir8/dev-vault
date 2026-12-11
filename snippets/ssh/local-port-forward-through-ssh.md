---
title: "Local port forward through SSH"
category: ssh
language: bash
license: repository
source: original
verification: "syntax-checked (bash -n)"
tags: ["ssh", "tunnel", "port-forward"]
sha256: dc46a208fe33dfff21e90aa5fe763a455e7a172389ffc201aa04a90cfed90eac
created: 2026-12-11
---

# Local port forward through SSH

Reach a remote database on localhost:5433 without exposing it.

```bash
ssh -N -L 5433:localhost:5432 user@host
```
