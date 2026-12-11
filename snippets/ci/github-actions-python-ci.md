---
title: "GitHub Actions Python CI"
category: ci
language: yaml
license: repository
source: original
verification: "syntax-checked (PyYAML)"
tags: ["github-actions", "python", "ci"]
sha256: ea7c31e3bfb9cfe59c631c77872b9d2d7b9d8184330b5641ea6860f5ea01f990
created: 2026-12-11
---

# GitHub Actions Python CI

Installs dependencies and runs pytest. Pin actions to commit SHAs in your own repo.

```yaml
name: CI
on: [push, pull_request]
permissions:
  contents: read
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with:
          python-version: "3.12"
          cache: pip
      - run: pip install -r requirements.txt
      - run: pytest
```
