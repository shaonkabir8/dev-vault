---
title: "Create a virtual environment and install dependencies"
category: python
language: bash
license: repository
source: original
verification: "syntax-checked (bash -n)"
tags: ["venv", "pip"]
sha256: 80fe300e7711dd7b066315e854fe91290a5edc446078d8d5d3790beb64cdef5c
created: 2026-12-11
---

# Create a virtual environment and install dependencies

Isolates project packages. Activate on Linux and macOS.

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
pip freeze > requirements.txt
```
