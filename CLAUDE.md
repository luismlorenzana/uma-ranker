# uma-ranker — working notes for Claude

- Read [AGENTS.md](AGENTS.md) first: the shared rules, and the **restricted identity data** rule above all.
- [README.md](README.md) has the map, the commands and the data's owners. [docs/calls.md](docs/calls.md) has every `AP` call.
- The owner prefers no open questions: when a sensible default exists, decide and log it in `docs/decisions.md`.
- The owner runs nothing. Their steps are only what needs their hands: a review, or a console entry with no API.
- Give plain answers, the smallest fix that works, and a free-tier cost table before adding a cloud resource.
- Start with current files. `.claude/settings.json` turns off auto memory and git history lookups here, as in uma-platform.
- Shared packages (`uma-data`, `uma-kit`, `uma-server`) are changed in uma-platform, then pinned here.
- Work in a worktree outside `~/workspace` when another session is using this checkout.
