# The Uma Ranker API image. Build from the repo root:
#   docker build --secret id=npm_token,env=NODE_AUTH_TOKEN -f apps/api/Dockerfile -t ranker-api .
# The secret is a token with read:packages, for @luismlorenzana/* on GitHub Packages; it never lands in a layer.

ARG NODE_IMAGE=mirror.gcr.io/library/node:22-slim
FROM ${NODE_IMAGE} AS builder
RUN corepack enable
WORKDIR /repo

COPY pnpm-workspace.yaml package.json pnpm-lock.yaml tsconfig.base.json .npmrc ./
COPY apps/api/package.json apps/api/package.json
COPY apps/web/package.json apps/web/package.json
COPY packages/model/package.json packages/model/package.json
COPY scripts/ranker/package.json scripts/ranker/package.json
RUN --mount=type=secret,id=npm_token NODE_AUTH_TOKEN="$(cat /run/secrets/npm_token)" \
    pnpm install --filter @uma-ranker/api... --frozen-lockfile

COPY packages/model packages/model
COPY apps/api apps/api
RUN pnpm --filter @uma-ranker/model build && pnpm --filter @uma-ranker/api build
RUN --mount=type=secret,id=npm_token NODE_AUTH_TOKEN="$(cat /run/secrets/npm_token)" \
    pnpm --filter @uma-ranker/api --prod deploy --legacy /out

FROM ${NODE_IMAGE} AS runtime
ENV NODE_ENV=production
ENV PORT=8080
WORKDIR /app
COPY --from=builder /out ./
EXPOSE 8080
CMD ["node", "dist/main.js"]
