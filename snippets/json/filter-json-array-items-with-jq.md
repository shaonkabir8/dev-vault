---
title: "Filter JSON array items with jq"
category: json
language: bash
license: repository
source: original
verification: "syntax-checked (bash -n)"
tags: ["jq", "filter"]
sha256: 6ddccd6cf417b99d691c861ee8a363123f35666701765675daac6f05772f046e
created: 2026-12-11
---

# Filter JSON array items with jq

Names of active items. Requires jq.

```bash
jq '.items[] | select(.active) | .name' data.json
```
