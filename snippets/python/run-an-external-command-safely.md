---
title: "Run an external command safely"
category: python
language: python
license: repository
source: original
verification: "executed (python3)"
tags: ["subprocess"]
sha256: 44bd2d9a707ba0e8f57d87fc3ffb7af9c5f31175a60ed55bd6b24ff76896f349
created: 2026-12-11
---

# Run an external command safely

Passes arguments as a list (no shell), raises on failure, captures text output.

```python
import subprocess

result = subprocess.run(["git", "--version"], check=True, capture_output=True, text=True)
print(result.stdout)
```
