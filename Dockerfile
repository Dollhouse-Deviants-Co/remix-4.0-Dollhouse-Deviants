FROM node:22-bookworm-slim

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .

RUN npm run build

ENV NODE_ENV=production
# The compiled server binds loopback by default (hardening 2026-12-30);
# inside a container nginx lives elsewhere, so bind all interfaces here.
ENV HOST=0.0.0.0
EXPOSE 8080

CMD ["node", "dist-server/server.mjs"]
