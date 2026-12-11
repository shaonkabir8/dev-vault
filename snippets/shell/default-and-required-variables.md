---
title: "Default and required variables"
category: shell
language: bash
license: repository
source: original
verification: "syntax-checked (bash -n)"
tags: ["variable", "default"]
sha256: 1cb2979c5620de7c3b7a31ac2553f74296c4b365d9bb89f199766a227c9e7dc6
created: 2026-12-11
---

# Default and required variables

Use a default when unset, or abort with a message when a required variable is missing.

```bash
name="${NAME:-world}"
echo "hello $name"
: "${API_URL:?API_URL is required}"
```
