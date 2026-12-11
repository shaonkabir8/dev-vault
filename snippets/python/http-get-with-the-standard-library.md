---
title: "HTTP GET with the standard library"
category: python
language: python
license: repository
source: original
verification: "syntax-checked (python ast)"
tags: ["http", "urllib"]
sha256: 88029970fa306208bb95fed398b78415073889ad65a32ef1422d0afd736ed3dd
created: 2026-12-11
---

# HTTP GET with the standard library

No dependencies. Always set a timeout.

```python
import json
from urllib.request import Request, urlopen

req = Request("https://api.github.com/repos/python/cpython", headers={"User-Agent": "my-app"})
with urlopen(req, timeout=10) as resp:
    data = json.load(resp)
print(data["stargazers_count"])
```
