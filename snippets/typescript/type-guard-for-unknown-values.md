---
title: "Type guard for unknown values"
category: typescript
language: typescript
license: repository
source: original
verification: "type-checked (tsc --strict)"
tags: ["typeguard", "narrowing"]
sha256: b37fff0f5100d8f848010cb76c645a3874111c2955b556c430a4235267a37c9f
created: 2026-12-11
---

# Type guard for unknown values

Lets the compiler narrow unknown to string.

```typescript
function isString(value: unknown): value is string {
  return typeof value === "string";
}
```
