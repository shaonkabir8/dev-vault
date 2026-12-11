---
title: "Exhaustive discriminated union"
category: typescript
language: typescript
license: repository
source: original
verification: "type-checked (tsc --strict)"
tags: ["union", "never", "switch"]
sha256: 205f215d0954af05d517320f503ede65bcbaf7ed6e4841d561ba453bac801309
created: 2026-12-11
---

# Exhaustive discriminated union

Adding a new variant without handling it becomes a compile error.

```typescript
type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "rect"; w: number; h: number };

function area(s: Shape): number {
  switch (s.kind) {
    case "circle":
      return Math.PI * s.radius ** 2;
    case "rect":
      return s.w * s.h;
    default: {
      const _exhaustive: never = s;
      return _exhaustive;
    }
  }
}
```
