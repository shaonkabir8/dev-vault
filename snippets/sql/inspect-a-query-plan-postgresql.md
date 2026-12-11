---
title: "Inspect a query plan (PostgreSQL)"
category: sql
language: sql
license: repository
source: original
verification: "unverified"
tags: ["postgres", "explain", "performance"]
sha256: 496c7079f93568f8f365855aea66ead1160be4c26bcb84f49189ba23e00b4ca6
created: 2026-12-11
---

# Inspect a query plan (PostgreSQL)

ANALYZE actually runs the query, so avoid it on writes in production.

```sql
EXPLAIN (ANALYZE, BUFFERS) SELECT * FROM orders WHERE user_id = 42;
```
