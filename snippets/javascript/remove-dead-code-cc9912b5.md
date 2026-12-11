---
title: "Remove dead code"
category: javascript
language: javascript
license: MIT
copyright: "Copyright (c) 2016 Ryan McDermott"
source: "https://github.com/ryanmcdermott/clean-code-javascript/blob/5311f64b03fc0c2450ab17a45ee9818669c8b9b5/README.md"
source_repo: "ryanmcdermott/clean-code-javascript"
source_commit: 5311f64b03fc0c2450ab17a45ee9818669c8b9b5
sha256: cc9912b5487d0567dfe489a029c06fc60801df60c4cb6b08ee2d4c75ae3f1966
retrieved: 2026-12-11
---

# Remove dead code

```javascript
function newRequestModule(url) {
  // ...
}

const req = newRequestModule;
inventoryTracker("apples", req, "www.inventory-awesome.io");
```

> Source: https://github.com/ryanmcdermott/clean-code-javascript/blob/5311f64b03fc0c2450ab17a45ee9818669c8b9b5/README.md
> License: MIT. Copyright (c) 2016 Ryan McDermott. Full text: THIRD_PARTY_LICENSES.md
