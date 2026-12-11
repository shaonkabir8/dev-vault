---
title: "Retry decorator"
category: python
language: python
license: repository
source: original
verification: "executed (python3)"
tags: ["decorator", "retry"]
sha256: f88afe8e76389a4cf0e0a75574a06fb0fc7e160fe861811613e3110eb42362c4
created: 2026-12-11
---

# Retry decorator

Retries a function with a growing delay, re-raising after the last attempt.

```python
import functools
import time

def retry(times=3, delay=0.5, exceptions=(Exception,)):
    def deco(fn):
        @functools.wraps(fn)
        def wrapper(*args, **kwargs):
            for attempt in range(1, times + 1):
                try:
                    return fn(*args, **kwargs)
                except exceptions:
                    if attempt == times:
                        raise
                    time.sleep(delay * attempt)
        return wrapper
    return deco
```
