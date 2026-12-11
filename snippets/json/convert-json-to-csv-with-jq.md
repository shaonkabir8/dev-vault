---
title: "Convert JSON to CSV with jq"
category: json
language: bash
license: repository
source: original
verification: "syntax-checked (bash -n)"
tags: ["jq", "csv"]
sha256: 53c3a305781023848411484f28686e5d496f12a6d0fcce6a11aa7462de21e87c
created: 2026-12-11
---

# Convert JSON to CSV with jq

Raw CSV rows of id and name. Requires jq.

```bash
jq -r '.[] | [.id, .name] | @csv' data.json
```
