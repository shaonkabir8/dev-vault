---
title: "GitHub Actions Node CI with a version matrix"
category: ci
language: yaml
license: repository
source: original
verification: "syntax-checked (PyYAML)"
tags: ["github-actions", "node", "ci"]
sha256: 01993aa9a9775c2d181ae5d3d384c8256736b4b4ee3eeee802dda871ee627dba
created: 2026-12-11
---

# GitHub Actions Node CI with a version matrix

Least-privilege permissions and npm caching. Pin actions to commit SHAs in your own repo for supply-chain safety.

```yaml
name: CI
on:
  push:
    branches: [main]
  pull_request:
permissions:
  contents: read
jobs:
  test:
    runs-on: ubuntu-latest
    strategy:
      matrix:
        node: [20, 22]
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: ${{ matrix.node }}
          cache: npm
      - run: npm ci
      - run: npm test
```
