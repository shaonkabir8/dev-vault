---
title: "Samples"
category: javascript
language: js
license: MIT
copyright: "Copyright (c) 2017 BEAUDRU Manuel"
source: "https://github.com/mbeaudru/modern-js-cheatsheet/blob/e611067ee561f5f092c875053ea90fb083b33a0b/README.md"
source_repo: "mbeaudru/modern-js-cheatsheet"
source_commit: e611067ee561f5f092c875053ea90fb083b33a0b
sha256: ecc8015d6c2cc5139a3c7352b395a9198af3c38c0794fc92ab919521e36b68e1
retrieved: 2026-12-11
---

# Samples

```js
var Person = function(name, age) {
  this.name = name;
  this.age = age;
}
Person.prototype.stringSentence = function() {
  return "Hello, my name is " + this.name + " and I'm " + this.age;
}
```

> Source: https://github.com/mbeaudru/modern-js-cheatsheet/blob/e611067ee561f5f092c875053ea90fb083b33a0b/README.md
> License: MIT. Copyright (c) 2017 BEAUDRU Manuel. Full text: THIRD_PARTY_LICENSES.md
