---
title: "Strict tsconfig baseline"
category: typescript
language: json
license: repository
source: original
verification: "syntax-checked (json)"
tags: ["tsconfig", "config"]
sha256: 3b83f2fc3cfd9c871963f4a0a419581ae00a54522b29526230bc4dd0dacbc498
created: 2026-12-11
---

# Strict tsconfig baseline

Strict type checking for a Node project. Adjust target and module to your runtime.

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "skipLibCheck": true,
    "outDir": "dist"
  },
  "include": ["src"]
}
```
