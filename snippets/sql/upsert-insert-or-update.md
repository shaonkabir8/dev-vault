---
title: "Upsert (insert or update)"
category: sql
language: sql
license: repository
source: original
verification: "executed (sqlite 3.45.1)"
tags: ["upsert", "on-conflict"]
sha256: 58d83c80ae50bfc228e150d761b6ab373107411b73dc451ac4ce1075ddf3fc80
created: 2026-12-11
---

# Upsert (insert or update)

Works in PostgreSQL and SQLite 3.24+. MySQL uses ON DUPLICATE KEY UPDATE.

```sql
INSERT INTO users (id, name, email)
VALUES (1, 'Ana', 'ana@example.com')
ON CONFLICT (id) DO UPDATE SET name = excluded.name, email = excluded.email;
```
