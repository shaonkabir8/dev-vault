---
title: "Simplified semantic version"
category: regex
language: regex
license: repository
source: original
verification: "executed (python re)"
tags: ["semver", "version"]
sha256: 07ace3cbeb72565179e5ba1d3f15c92bf3900ca87e4531916c087084b28a3cbe
created: 2026-12-11
---

# Simplified semantic version

Matches MAJOR.MINOR.PATCH with optional pre-release and build parts. Simplified from the full spec.

```regex
^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$
```
