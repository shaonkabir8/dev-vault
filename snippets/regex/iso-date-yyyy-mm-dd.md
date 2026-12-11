---
title: "ISO date YYYY-MM-DD"
category: regex
language: regex
license: repository
source: original
verification: "executed (python re)"
tags: ["date", "iso"]
sha256: 5491f54791fbd004f4af88f873d7869467691c7a4d0836c6f07cae92d8941a79
created: 2026-12-11
---

# ISO date YYYY-MM-DD

Checks the shape and ranges of month and day, not whether the day exists in that month.

```regex
^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$
```
