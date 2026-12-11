---
title: "Print the package version"
category: npm
language: bash
license: repository
source: original
verification: "syntax-checked (bash -n)"
tags: ["npm", "node", "version"]
sha256: d5f4e4004acf5552ccf9ba9b4e17a24f7ad5e3ad058c494d20fb8de29838245c
created: 2026-12-11
---

# Print the package version

Reads package.json from the shell.

```bash
node -p "require('./package.json').version"
```
