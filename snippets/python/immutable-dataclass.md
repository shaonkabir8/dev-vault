---
title: "Immutable dataclass"
category: python
language: python
license: repository
source: original
verification: "executed (python3)"
tags: ["dataclass", "typing"]
sha256: 72df726e375385427be63c0dc1d73f77f3a2dbc00b84d158afd3cba16c7655a9
created: 2026-12-11
---

# Immutable dataclass

frozen=True makes instances read-only and hashable.

```python
from dataclasses import dataclass, field

@dataclass(frozen=True)
class User:
    id: int
    name: str
    tags: tuple[str, ...] = field(default_factory=tuple)
```
