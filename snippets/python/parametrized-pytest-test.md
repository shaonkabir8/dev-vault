---
title: "Parametrized pytest test"
category: python
language: python
license: repository
source: original
verification: "syntax-checked (python ast)"
tags: ["pytest", "testing"]
sha256: eabdac1919903cfb298c759808558192a6857321959181b8982977fa9635d1a8
created: 2026-12-11
---

# Parametrized pytest test

One test function, many input cases.

```python
import pytest

def add(a, b):
    return a + b

@pytest.mark.parametrize("a,b,expected", [(1, 2, 3), (0, 0, 0), (-1, 1, 0)])
def test_add(a, b, expected):
    assert add(a, b) == expected
```
