---
title: "Follow a log and filter lines"
category: linux
language: bash
license: repository
source: original
verification: "syntax-checked (bash -n)"
tags: ["tail", "grep", "logs"]
sha256: fa1403581f709dda6b90efcdd425ae2fa541f37c2729b7916eff3bae26b7a6c1
created: 2026-12-11
---

# Follow a log and filter lines

--line-buffered makes matches appear immediately.

```bash
tail -f app.log | grep --line-buffered ERROR
```
