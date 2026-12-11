---
title: "Copy files between container and host"
category: docker
language: bash
license: repository
source: original
verification: "syntax-checked (bash -n)"
tags: ["cp"]
sha256: 96feeb8e1f62f2e6157779a487fd89dabb3c4dd63464dc6810818d45024ff51f
created: 2026-12-11
---

# Copy files between container and host

Copies a config file out of a container.

```bash
docker cp web:/etc/nginx/nginx.conf ./nginx.conf
```
