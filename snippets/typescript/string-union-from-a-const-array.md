---
title: "String union from a const array"
category: typescript
language: typescript
license: repository
source: original
verification: "type-checked (tsc --strict)"
tags: ["as-const", "union"]
sha256: 66ea2421e5ee2b21b7dde949b530165c56b7808c70b0b00394ab1403221d3970
created: 2026-12-11
---

# String union from a const array

One list gives you both the runtime values and the type.

```typescript
const ROLES = ["admin", "editor", "viewer"] as const;
type Role = (typeof ROLES)[number];
const isRole = (v: string): v is Role => (ROLES as readonly string[]).includes(v);
```
