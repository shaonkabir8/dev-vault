---
title: "Sort a list of dicts by a key"
category: python
language: python
license: repository
source: original
verification: "executed (python3)"
tags: ["sort", "dict"]
sha256: e4793d6482c0d94d15ad9ef4675d9602a47f3d1b86b587e7048f2fde201fa21b
created: 2026-12-11
---

# Sort a list of dicts by a key

Use key= with a lambda. Add reverse=True for descending.

```python
people = [{"name": "Ana", "age": 31}, {"name": "Bo", "age": 25}]
by_age = sorted(people, key=lambda p: p["age"])
```
