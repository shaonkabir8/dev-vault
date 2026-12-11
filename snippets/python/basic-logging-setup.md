---
title: "Basic logging setup"
category: python
language: python
license: repository
source: original
verification: "executed (python3)"
tags: ["logging"]
sha256: 33b24e8008915ebd02dba320e8b1364f15d7063f6aebb9de7ada6dd71452edda
created: 2026-12-11
---

# Basic logging setup

Timestamped log lines with level and logger name.

```python
import logging

logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(name)s: %(message)s")
log = logging.getLogger(__name__)
log.info("started")
```
