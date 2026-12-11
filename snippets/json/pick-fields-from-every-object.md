---
title: "Pick fields from every object"
category: json
language: bash
license: repository
source: original
verification: "syntax-checked (bash -n)"
tags: ["jq", "map"]
sha256: 39daaec5cecd5c2cb5cb767da36e70c52f5e67c953fb00103495a4b2e7e1a1ea
created: 2026-12-11
---

# Pick fields from every object

Keeps only id and name. Requires jq.

```bash
jq 'map({id, name})' data.json
```
