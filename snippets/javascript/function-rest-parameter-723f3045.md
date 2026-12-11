---
title: "Function rest parameter"
category: javascript
language: js
license: MIT
copyright: "Copyright (c) 2017 BEAUDRU Manuel"
source: "https://github.com/mbeaudru/modern-js-cheatsheet/blob/e611067ee561f5f092c875053ea90fb083b33a0b/README.md"
source_repo: "mbeaudru/modern-js-cheatsheet"
source_commit: e611067ee561f5f092c875053ea90fb083b33a0b
sha256: 723f3045f6406a2ca19f636d9fa53410a3e1ef72b841293c2ccc5606de849884
retrieved: 2026-12-11
---

# Function rest parameter

```js
function myFunc() {
  for (var i = 0; i < arguments.length; i++) {
    console.log(arguments[i]);
  }
}

myFunc("Nick", "Anderson", 10, 12, 6);
// "Nick"
// "Anderson"
// 10
// 12
// 6
```

> Source: https://github.com/mbeaudru/modern-js-cheatsheet/blob/e611067ee561f5f092c875053ea90fb083b33a0b/README.md
> License: MIT. Copyright (c) 2017 BEAUDRU Manuel. Full text: THIRD_PARTY_LICENSES.md
