# uma-ranker

**Uma Ranker** organizes the owner's original Uma roster: five boards with four official and four DLC tiers, the directed
relationships, the 40 Cyberpunk parties and the shared 90-slot enemy roster. It is a signed-in, owner-only site at
**https://uma-ranker.web.app**. Private repo, personal use only.

It moved out of [uma-platform](https://github.com/luismlorenzana/uma-platform) on 2026-12-23 ([RK3](docs/decisions.md)).

## What is where

| Path | What it is |
|---|---|
| `apps/web` | The site: React, uma-kit's shell and Google sign-in. `/` is the boards, `/enemies` the enemy roster |
| `apps/api` | The API (NestJS, Cloud Run `ranker-api`): the owner guard, the boards, their portraits, the master data proxy |
| `packages/model` | The model both sides and the scripts share: tiers, boards, relationships, parties, enemies, the plan |
| `scripts/ranker` | Pull, push and plan, the source catalog imports, the local preview |
| `infra/bootstrap.sh` | Creates the cloud pieces. Safe to run again |
| `content/` | Ignored by git. The local copy of the boards: `content/authoring/ranker/` |

## Where the data lives

| What | Where | Owner |
|---|---|---|
| Boards, parties, plan, profiles, catalogs, portraits | `gs://uma-ranker-content/ranker/` | this repo |
| Master data | `gs://uma-platform-master-data`, read only | uma-platform |
| Published character art and the neutral roster feed | `gs://uma-platform-content` (`art/`, `character-art/`, `enemy-art/`, `neutral-roster/`), read only | uma-platform |

Other repos never read this one's files. They read uma-platform's neutral roster feed.

## Develop

```sh
NODE_AUTH_TOKEN=$(gh auth token) pnpm install   # the shared packages come from GitHub Packages
pnpm lint && pnpm test && pnpm build
pnpm dev:api      # http://localhost:8112, reads content/authoring/ranker and the sibling uma-platform checkout
pnpm dev:web      # http://localhost:5224
pnpm preview      # http://127.0.0.1:5205/preview: edits go to an ignored local copy, never the live boards
```

On Node 22 before 22.18, set `NODE_OPTIONS=--experimental-strip-types` for the scripts that import TypeScript.

## The boards' files

| Command | What it does |
|---|---|
| `pnpm ranker:pull` | Mirrors the bucket into `content/authoring/ranker/` |
| `pnpm ranker:push` | Uploads catalogs, imports and new pictures. Never replaces a live board; `--profiles` replaces the exact version pulled |
| `pnpm ranker:plan` | Rebuilds `plan.json` after a change that went around the API |
| `pnpm tiers:import <catalog-key>` | Imports a private source catalog locally ([guide](docs/source-catalogs.md)) |
| `pnpm ranker:push-crossovers` | Checks, then with `--apply` uploads the crossover catalogs |

## Deploy

A push to `main` that touches the app runs `.github/workflows/deploy.yml`: checks, the API image, Cloud Run, then the site.
Nothing deploys unless the repository variable `DEPLOY_ENABLED` is `true`. A new shared package version is pinned here by
hand, like in the games.

## Guides

[Tiers](docs/tiers.md) · [Cyberpunk Parties](docs/party-casting.md) · [Enemies](docs/enemy-authoring.md) ·
[Source catalogs](docs/source-catalogs.md) · [All calls](docs/calls.md) · [Decisions](docs/decisions.md) ·
[The first tier boards (history)](docs/history/first-tier-boards.md)
