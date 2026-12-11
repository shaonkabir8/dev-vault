---
title: "Merge JSON files with jq"
category: json
language: bash
license: repository
source: original
verification: "syntax-checked (bash -n)"
tags: ["jq", "merge"]
sha256: 1d329bd0549a222faff3b5c7b0199614fd61f9015d7a8e801ddda8f73aa10b5f
created: 2026-12-11
---

# Merge JSON files with jq

Slurps all files and combines objects (later keys win). Requires jq.

```bash
jq -s 'add' a.json b.json
```
