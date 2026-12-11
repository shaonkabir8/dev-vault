---
title: "Truthy / Falsy"
category: javascript
language: js
license: MIT
copyright: "Copyright (c) 2017 BEAUDRU Manuel"
source: "https://github.com/mbeaudru/modern-js-cheatsheet/blob/e611067ee561f5f092c875053ea90fb083b33a0b/README.md"
source_repo: "mbeaudru/modern-js-cheatsheet"
source_commit: e611067ee561f5f092c875053ea90fb083b33a0b
sha256: 8e273d5d488772334deea60be1949a65d22a45f323d10b7bc55861d46927623d
retrieved: 2026-12-11
---

# Truthy / Falsy

```js
let a = [] == true // a is false since [].toString() give "" back.
let b = [1] == true // b is true since [1].toString() give "1" back.
let c = [2] == true // c is false since [2].toString() give "2" back.
```

> Source: https://github.com/mbeaudru/modern-js-cheatsheet/blob/e611067ee561f5f092c875053ea90fb083b33a0b/README.md
> License: MIT. Copyright (c) 2017 BEAUDRU Manuel. Full text: THIRD_PARTY_LICENSES.md
