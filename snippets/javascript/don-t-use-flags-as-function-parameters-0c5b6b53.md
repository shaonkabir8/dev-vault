---
title: "Don't use flags as function parameters"
category: javascript
language: javascript
license: MIT
copyright: "Copyright (c) 2016 Ryan McDermott"
source: "https://github.com/ryanmcdermott/clean-code-javascript/blob/5311f64b03fc0c2450ab17a45ee9818669c8b9b5/README.md"
source_repo: "ryanmcdermott/clean-code-javascript"
source_commit: 5311f64b03fc0c2450ab17a45ee9818669c8b9b5
sha256: 0c5b6b532ebb1db7235d89c0f8288db4c9a50e5cef654a11ff730825ad910a5d
retrieved: 2026-12-11
---

# Don't use flags as function parameters

```javascript
function createFile(name) {
  fs.create(name);
}

function createTempFile(name) {
  createFile(`./temp/${name}`);
}
```

> Source: https://github.com/ryanmcdermott/clean-code-javascript/blob/5311f64b03fc0c2450ab17a45ee9818669c8b9b5/README.md
> License: MIT. Copyright (c) 2016 Ryan McDermott. Full text: THIRD_PARTY_LICENSES.md
