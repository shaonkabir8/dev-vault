---
title: "List listening ports"
category: linux
language: bash
license: repository
source: original
verification: "syntax-checked (bash -n)"
tags: ["ss", "network", "ports"]
sha256: dbe9dae3fe0453de13f38720931741b0241b823e9458d51bde04e3d8ccb073cc
created: 2026-12-11
---

# List listening ports

Shows TCP and UDP listeners with the owning process (run with sudo to see all).

```bash
ss -tulpn
```
