---
title: "Table with constraints"
category: sql
language: sql
license: repository
source: original
verification: "executed (sqlite 3.45.1)"
tags: ["create-table", "constraints"]
sha256: 1c77f9a6011b9d832ee4ca2a5db99aaa3b2231937f4d69c852b6c028ca9582a7
created: 2026-12-11
---

# Table with constraints

Primary key, uniqueness, check and default. Type names differ slightly in PostgreSQL and MySQL.

```sql
CREATE TABLE products (
  id INTEGER PRIMARY KEY,
  sku TEXT NOT NULL UNIQUE,
  price REAL NOT NULL CHECK (price >= 0),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
```
