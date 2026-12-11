---
title: "Single-page app fallback"
category: nginx
language: nginx
license: repository
source: original
verification: "unverified"
tags: ["nginx", "spa"]
sha256: a2d87f399532738e361f704aed98ab04e901bce6dfcf51e31c3a1a8309a53592
created: 2026-12-11
---

# Single-page app fallback

Serve index.html for client-side routes.

```nginx
location / {
  try_files $uri $uri/ /index.html;
}
```
