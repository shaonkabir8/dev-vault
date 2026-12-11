---
title: "Count occurrences with Counter"
category: python
language: python
license: repository
source: original
verification: "executed (python3)"
tags: ["counter", "collections"]
sha256: c8f623b14a445ecf2304999b6da65ebcbe85ac3a2801751064156239f863e2ae
created: 2026-12-11
---

# Count occurrences with Counter

Top N most common items.

```python
from collections import Counter

words = "a b a c b a".split()
top = Counter(words).most_common(2)
```
