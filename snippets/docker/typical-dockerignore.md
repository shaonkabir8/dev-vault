---
title: "Typical .dockerignore"
category: docker
language: text
license: repository
source: original
verification: "unverified"
tags: ["dockerignore", "build"]
sha256: 770336b3945d2d83521cfb9708262766a49624e60b4c17b40df8891589c5495d
created: 2026-12-11
---

# Typical .dockerignore

Keeps secrets, history and dependencies out of the build context.

```text
.git
node_modules
.env
*.log
dist
```
