---
title: "Open/Closed Principle (OCP)"
category: javascript
language: javascript
license: MIT
copyright: "Copyright (c) 2016 Ryan McDermott"
source: "https://github.com/ryanmcdermott/clean-code-javascript/blob/5311f64b03fc0c2450ab17a45ee9818669c8b9b5/README.md"
source_repo: "ryanmcdermott/clean-code-javascript"
source_commit: 5311f64b03fc0c2450ab17a45ee9818669c8b9b5
sha256: df522432c8294029d635bb3e852908a12f82786f6a11011a70d5639e1aa4956b
retrieved: 2026-12-11
---

# Open/Closed Principle (OCP)

```javascript
class AjaxAdapter extends Adapter {
  constructor() {
    super();
    this.name = "ajaxAdapter";
  }

  request(url) {
    // request and return promise
  }
}

class NodeAdapter extends Adapter {
  constructor() {
    super();
    this.name = "nodeAdapter";
  }

  request(url) {
    // request and return promise
  }
}

class HttpRequester {
  constructor(adapter) {
    this.adapter = adapter;
  }

  fetch(url) {
    return this.adapter.request(url).then(response => {
      // transform response and return
    });
  }
}
```

> Source: https://github.com/ryanmcdermott/clean-code-javascript/blob/5311f64b03fc0c2450ab17a45ee9818669c8b9b5/README.md
> License: MIT. Copyright (c) 2016 Ryan McDermott. Full text: THIRD_PARTY_LICENSES.md
