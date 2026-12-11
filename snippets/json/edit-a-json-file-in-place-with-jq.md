---
title: "Edit a JSON file in place with jq"
category: json
language: bash
license: repository
source: original
verification: "syntax-checked (bash -n)"
tags: ["jq", "edit"]
sha256: 16c23c82b16b88bcf13e37878cd836c0b8507bac0e8993f32a8fdd06589c6a44
created: 2026-12-11
---

# Edit a JSON file in place with jq

Write to a temp file, then replace. Never redirect jq output onto its input file. Requires jq.

```bash
jq '.version = "2.0.0"' package.json > tmp.json && mv tmp.json package.json
```
