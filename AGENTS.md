# AGENTS.md — guide for AI coding agents

uma-ranker is the owner's private roster tool, and a private repository. [README.md](README.md) says what is where.

## Restricted identity data

**Ask the owner directly and wait for explicit, scoped approval before you access restricted Ranker identity data or connect
private catalog records to canon identities.** This covers tools, searches, exports, automation and delegation. The data is
everything under `content/authoring/ranker/` and `gs://uma-ranker-content/ranker/`. Keep it inside this repo's private
stores. To check the live app, use its health route, counts and checksums.

## Original authoring

**Every character in the Uma roster is an original character conceived by the owner and developed for our games.** The
Ranker organizes that cast. Creative facts come from the canon in the private sibling `uma-canon` workspace, never from a
source catalog.

## Hard rules

- **This repo stays private.** Never make it, its bucket or a URL to its data public.
- **Original-game content never goes in git.** Boards, catalogs, pictures and caches live only in the ignored `/content/` and
  `*/.cache/` folders. Test fixtures are small and invented.
- **uma-platform's data is read only here:** master data, published art and the neutral roster feed. Change them there.
- **Don't push to `main`.** Work on a `feat/…`, `fix/…` or `docs/…` branch, open a pull request, and merge it after CI passes.
- **Don't touch infrastructure** (`.github/workflows/`, `infra/`, buckets, GCP settings) unless your task says so.
- **Never commit secrets**, and never type credentials into a sign-in page.
- **Local gcloud has two accounts, and the active one is the owner's work account.** Never change it. Scope every command
  with `CLOUDSDK_ACTIVE_CONFIG_NAME=default CLOUDSDK_CORE_PROJECT=uma-rpg`.
- Never touch the other apps' cloud pieces: `(default)`, `quest`, `farm`, `rpg-*`, `quest-*`, `farm-*`, `cyber-*`,
  `platform-*`.
- **Owner-private art is off limits:** never open, search or describe it.
- Append new decision rows to `docs/decisions.md`; never edit old ones.
- Docs stay true in the same change.

## Conventions

- TypeScript strict with `noUncheckedIndexedAccess`. No `any` without a comment explaining why.
- Small modules, pure functions where possible, Vitest tests next to the code, no network in tests.
- Conventional Commits. The body explains why.
- Pin `@luismlorenzana/*` to exact versions.
