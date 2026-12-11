---
title: "Read configuration from environment variables"
category: python
language: python
license: repository
source: original
verification: "syntax-checked (python ast)"
tags: ["env", "config"]
sha256: 2c1c6a788eb24b47ef54d5107c48dfecf971086bc665b11fb6b2d7c7dcb2b3f9
created: 2026-12-11
---

# Read configuration from environment variables

Optional value with a default, and a required value that raises KeyError if missing.

```python
import os

api_url = os.environ.get("API_URL", "http://localhost:8000")
token = os.environ["API_TOKEN"]
```
