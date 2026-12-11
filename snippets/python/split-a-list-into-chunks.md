---
title: "Split a list into chunks"
category: python
language: python
license: repository
source: original
verification: "executed (python3)"
tags: ["list", "generator"]
sha256: febedc199bceb19927068a2d76a4e96547d683d0fed06bbcda30405e11d89824
created: 2026-12-11
---

# Split a list into chunks

Yields fixed-size slices. The last chunk may be shorter.

```python
def chunks(items, size):
    for i in range(0, len(items), size):
        yield items[i:i + size]
```
