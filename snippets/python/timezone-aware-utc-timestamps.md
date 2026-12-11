---
title: "Timezone-aware UTC timestamps"
category: python
language: python
license: repository
source: original
verification: "executed (python3)"
tags: ["datetime", "utc", "iso"]
sha256: d2aa7fe9f4a60b978daf12f979c080499a46da444cede4505fe7c8ec7a97b5df
created: 2026-12-11
---

# Timezone-aware UTC timestamps

Create, format and parse an ISO 8601 timestamp in UTC.

```python
from datetime import datetime, timezone

now = datetime.now(timezone.utc)
stamp = now.isoformat(timespec="seconds")
parsed = datetime.fromisoformat(stamp)
```
