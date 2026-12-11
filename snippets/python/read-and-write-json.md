---
title: "Read and write JSON"
category: python
language: python
license: repository
source: original
verification: "syntax-checked (python ast)"
tags: ["json", "file"]
sha256: c243c4876da9ee33fa0b8d302a892c6441f91e881d26bd1ccd4bfa2521839ef8
created: 2026-12-11
---

# Read and write JSON

Round-trips a JSON config with stable formatting.

```python
import json
from pathlib import Path

path = Path("config.json")
data = json.loads(path.read_text(encoding="utf-8"))
data["updated"] = True
path.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
```
