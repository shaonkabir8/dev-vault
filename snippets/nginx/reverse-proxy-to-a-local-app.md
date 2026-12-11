---
title: "Reverse proxy to a local app"
category: nginx
language: nginx
license: repository
source: original
verification: "unverified"
tags: ["nginx", "proxy"]
sha256: 18d9ce3480973fe05278f4ab9c732372effb88941486604203728335b43c7a10
created: 2026-12-11
---

# Reverse proxy to a local app

Forwards traffic to an app on port 3000 and passes the client details along.

```nginx
server {
  listen 80;
  server_name example.com;

  location / {
    proxy_pass http://127.0.0.1:3000;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
  }
}
```
