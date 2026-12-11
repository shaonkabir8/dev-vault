---
title: "this reference"
category: javascript
language: js
license: MIT
copyright: "Copyright (c) 2017 BEAUDRU Manuel"
source: "https://github.com/mbeaudru/modern-js-cheatsheet/blob/e611067ee561f5f092c875053ea90fb083b33a0b/README.md"
source_repo: "mbeaudru/modern-js-cheatsheet"
source_commit: e611067ee561f5f092c875053ea90fb083b33a0b
sha256: 6c58ed97456d58690cc39d19a7e84747550571298f3bdfc90f0a76636933745a
retrieved: 2026-12-11
---

# this reference

```js
function myFunc() {
  this.myVar = 0;
  setTimeout(
    () => { // this taken from surrounding, meaning myFunc here
      this.myVar++;
      console.log(this.myVar) // 1
    },
    0
  );
}
```

> Source: https://github.com/mbeaudru/modern-js-cheatsheet/blob/e611067ee561f5f092c875053ea90fb083b33a0b/README.md
> License: MIT. Copyright (c) 2017 BEAUDRU Manuel. Full text: THIRD_PARTY_LICENSES.md
