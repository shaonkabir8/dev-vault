---
title: "Generic typed fetch helper"
category: typescript
language: typescript
license: repository
source: original
verification: "type-checked (tsc --strict)"
tags: ["generics", "fetch"]
sha256: 479f299b5f6b7dc0d44d1cb823524745b8ac2ccdda6ad000099c8111bb38693f
created: 2026-12-11
---

# Generic typed fetch helper

The type parameter is a promise to the compiler. It does not validate the response at runtime.

```typescript
async function getJson<T>(url: string): Promise<T> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return (await res.json()) as T;
}
```
