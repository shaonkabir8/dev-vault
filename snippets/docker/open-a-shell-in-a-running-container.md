---
title: "Open a shell in a running container"
category: docker
language: bash
license: repository
source: original
verification: "syntax-checked (bash -n)"
tags: ["exec", "shell"]
sha256: 8deebecb0d17960b03fa210df71a71d584bd11faa40233c3a1736fe5da42efba
created: 2026-12-11
---

# Open a shell in a running container

Use sh on minimal images that have no bash.

```bash
docker exec -it web sh
```
