---
title: "Use default parameters instead of short circuiting or conditionals"
category: javascript
language: javascript
license: MIT
copyright: "Copyright (c) 2016 Ryan McDermott"
source: "https://github.com/ryanmcdermott/clean-code-javascript/blob/5311f64b03fc0c2450ab17a45ee9818669c8b9b5/README.md"
source_repo: "ryanmcdermott/clean-code-javascript"
source_commit: 5311f64b03fc0c2450ab17a45ee9818669c8b9b5
sha256: 1abac7fbba8ebe5cccff1ec135cc600a5b55709c9803c57ab6b4ecb73fb9bd1e
retrieved: 2026-12-11
---

# Use default parameters instead of short circuiting or conditionals

```javascript
function createMicrobrewery(name) {
  const breweryName = name || "Hipster Brew Co.";
  // ...
}
```

> Source: https://github.com/ryanmcdermott/clean-code-javascript/blob/5311f64b03fc0c2450ab17a45ee9818669c8b9b5/README.md
> License: MIT. Copyright (c) 2016 Ryan McDermott. Full text: THIRD_PARTY_LICENSES.md
