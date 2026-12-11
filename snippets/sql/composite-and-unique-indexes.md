---
title: "Composite and unique indexes"
category: sql
language: sql
license: repository
source: original
verification: "executed (sqlite 3.45.1)"
tags: ["index", "performance"]
sha256: f1c870b07e486ba01b84f4baef922f436402b1e04e7823d680c3874a97480cac
created: 2026-12-11
---

# Composite and unique indexes

Index columns you filter or join on. Unique indexes also enforce the rule.

```sql
CREATE INDEX idx_orders_user_status ON orders (user_id, status);
CREATE UNIQUE INDEX idx_users_email ON users (email);
```
