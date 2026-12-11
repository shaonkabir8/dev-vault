---
title: "Multi-stage Dockerfile for a Node app"
category: docker
language: dockerfile
license: repository
source: original
verification: "unverified"
tags: ["dockerfile", "node", "multi-stage"]
sha256: c31705bea787442b02f59ba1f33e3ff091ac3fb25285eb9c8635f49753fcd5f5
created: 2026-12-11
---

# Multi-stage Dockerfile for a Node app

Builds in one stage, ships only production dependencies and build output, runs as the node user.

```dockerfile
FROM node:22-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production
COPY package*.json ./
RUN npm ci --omit=dev
COPY --from=build /app/dist ./dist
USER node
CMD ["node", "dist/index.js"]
```
