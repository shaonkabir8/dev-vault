---
title: "Minimal argparse command-line tool"
category: python
language: python
license: repository
source: original
verification: "syntax-checked (python ast)"
tags: ["argparse", "cli"]
sha256: 78e5f5795e725764a8f8428fd66318ec4892fe7256e4073f834d2508ab9a6310
created: 2026-12-11
---

# Minimal argparse command-line tool

One positional argument and two options.

```python
import argparse

parser = argparse.ArgumentParser(description="Example tool")
parser.add_argument("path")
parser.add_argument("-n", "--count", type=int, default=10)
parser.add_argument("-v", "--verbose", action="store_true")
args = parser.parse_args()
```
