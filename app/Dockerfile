# syntax=docker/dockerfile:1.7
FROM node:22-alpine AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev --ignore-scripts

FROM gcr.io/distroless/nodejs22-debian12:nonroot
WORKDIR /app
COPY --from=deps --chown=nonroot:nonroot /app/node_modules ./node_modules
COPY --chown=nonroot:nonroot src ./src
COPY --chown=nonroot:nonroot package.json ./
ENV NODE_ENV=production PORT=3000
EXPOSE 3000
USER nonroot
CMD ["src/server.js"]
