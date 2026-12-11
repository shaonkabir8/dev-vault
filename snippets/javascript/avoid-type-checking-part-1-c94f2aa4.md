---
title: "Avoid type-checking (part 1)"
category: javascript
language: javascript
license: MIT
copyright: "Copyright (c) 2016 Ryan McDermott"
source: "https://github.com/ryanmcdermott/clean-code-javascript/blob/5311f64b03fc0c2450ab17a45ee9818669c8b9b5/README.md"
source_repo: "ryanmcdermott/clean-code-javascript"
source_commit: 5311f64b03fc0c2450ab17a45ee9818669c8b9b5
sha256: c94f2aa4d78202be23d83e9e1c520b3ba2f116721821018ca76a03743e8e8018
retrieved: 2026-12-11
---

# Avoid type-checking (part 1)

```javascript
function travelToTexas(vehicle) {
  vehicle.move(this.currentLocation, new Location("texas"));
}
```

> Source: https://github.com/ryanmcdermott/clean-code-javascript/blob/5311f64b03fc0c2450ab17a45ee9818669c8b9b5/README.md
> License: MIT. Copyright (c) 2016 Ryan McDermott. Full text: THIRD_PARTY_LICENSES.md
