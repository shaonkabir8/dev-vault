---
title: "Read and write files in Node.js"
category: javascript
language: javascript
license: repository
source: original
verification: "syntax-checked (node --check)"
tags: ["node", "fs", "file"]
sha256: 48717e7aad8eef98e73ba51681aa4e8070a3636c1debeff133845e57e4a22737
created: 2026-12-11
---

# Read and write files in Node.js

Promise-based file API with top-level await in an ES module.

```javascript
import { readFile, writeFile } from "node:fs/promises";

const text = await readFile("input.txt", "utf8");
await writeFile("output.txt", text.toUpperCase());
```
