---
title: "Sample code"
category: javascript
language: js
license: MIT
copyright: "Copyright (c) 2017 BEAUDRU Manuel"
source: "https://github.com/mbeaudru/modern-js-cheatsheet/blob/e611067ee561f5f092c875053ea90fb083b33a0b/README.md"
source_repo: "mbeaudru/modern-js-cheatsheet"
source_commit: e611067ee561f5f092c875053ea90fb083b33a0b
sha256: 083ff2dc15be1933116bad63b491df5585131a9229e4be26946b44f2f9f16793
retrieved: 2026-12-11
---

# Sample code

```js
const { x, y, ...z } = { x: 1, y: 2, a: 3, b: 4 };
console.log(x); // 1
console.log(y); // 2
console.log(z); // { a: 3, b: 4 }

const n = { x, y, ...z };
console.log(n); // { x: 1, y: 2, a: 3, b: 4 }
```

> Source: https://github.com/mbeaudru/modern-js-cheatsheet/blob/e611067ee561f5f092c875053ea90fb083b33a0b/README.md
> License: MIT. Copyright (c) 2017 BEAUDRU Manuel. Full text: THIRD_PARTY_LICENSES.md
