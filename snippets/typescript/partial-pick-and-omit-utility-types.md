---
title: "Partial, Pick and Omit utility types"
category: typescript
language: typescript
license: repository
source: original
verification: "type-checked (tsc --strict)"
tags: ["utility-types"]
sha256: e8fbd7060009d958f27bc093a4e48876a618925a82f10312cb9531aea73ec297
created: 2026-12-11
---

# Partial, Pick and Omit utility types

Derive patch and public shapes from one interface.

```typescript
interface User {
  id: number;
  name: string;
  email: string;
}
type UserPatch = Partial<Pick<User, "name" | "email">>;
type PublicUser = Omit<User, "email">;
```
