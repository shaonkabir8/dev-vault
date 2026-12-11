---
title: "Flatten a list of lists"
category: python
language: python
license: repository
source: original
verification: "executed (python3)"
tags: ["itertools", "list"]
sha256: f42c558d20bfba479e8ff2e46bf9ff9c4b380fcfd4f5c2dd77083a64b332e5bf
created: 2026-12-11
---

# Flatten a list of lists

chain.from_iterable is faster and clearer than nested loops.

```python
from itertools import chain

nested = [[1, 2], [3], [4, 5]]
flat = list(chain.from_iterable(nested))
```
