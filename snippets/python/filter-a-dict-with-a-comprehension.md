---
title: "Filter a dict with a comprehension"
category: python
language: python
license: repository
source: original
verification: "executed (python3)"
tags: ["dict", "comprehension"]
sha256: 71d2eec27aee6f937d1a9e136522726f3eb0e9665f18d8cd055c6271f421e948
created: 2026-12-11
---

# Filter a dict with a comprehension

Keeps only entries that match a condition.

```python
prices = {"apple": 1.2, "pear": 0.8, "melon": 3.5}
cheap = {name: p for name, p in prices.items() if p < 2}
```
