---
title: "Timer as a context manager"
category: python
language: python
license: repository
source: original
verification: "executed (python3)"
tags: ["contextmanager", "timing"]
sha256: bcf60b97f305e212e03c6c1ab55a5754c6a716013ca373823e4d7a90b88862b8
created: 2026-12-11
---

# Timer as a context manager

Prints how long a block took, even if it raises.

```python
from contextlib import contextmanager
import time

@contextmanager
def timer(label):
    start = time.perf_counter()
    try:
        yield
    finally:
        print(f"{label}: {time.perf_counter() - start:.3f}s")
```
