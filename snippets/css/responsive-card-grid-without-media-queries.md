---
title: "Responsive card grid without media queries"
category: css
language: css
license: repository
source: original
verification: "unverified"
tags: ["css", "grid", "responsive"]
sha256: 465f3e66ffcef6c7c7c5303b147b80dd9407df23b33a270c486e7ee0a228ceab
created: 2026-12-11
---

# Responsive card grid without media queries

Columns of at least 240px that fill the row.

```css
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 1rem;
}
```
