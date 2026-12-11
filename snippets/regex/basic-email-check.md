---
title: "Basic email check"
category: regex
language: regex
license: repository
source: original
verification: "executed (python re)"
tags: ["email", "validation"]
sha256: 2e3ddf057621506054ba7a1bc89148b64e242c04f2d0c3b8624d39b594fdde71
created: 2026-12-11
---

# Basic email check

Pragmatic shape check, not RFC-complete. Confirm addresses by sending mail.

```regex
^[^\s@]+@[^\s@]+\.[^\s@]+$
```
