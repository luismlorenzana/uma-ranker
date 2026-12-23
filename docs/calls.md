# Uma Ranker: the calls

Every numbered call about the Ranker (`AP…`), moved here from uma-platform on 2026-12-23. The numbers stay, so older notes
still resolve. **Paths are written as they were at the time**: `gs://uma-platform-content/ranker/` is now
`gs://uma-ranker-content/ranker/`, and `packages/tiers` is `packages/model`. A new call takes the next free `RK` number in
[decisions.md](decisions.md).

## Published Ranker canon

[Uma Ranker](https://uma-ranker.web.app) opens the authored boards. The private `ranker/canon.json` stores the
rankings by slot, candidate lists, Not using lists, directed links and original art batches. The initial browser
snapshot is archived under `ranker/archive/canon/`. Publish changes writes a new revision with a stale-write check.

| Call | Behavior |
|---|---|
| AP117 | Superseded by AP139 and AP161: the five boards replaced the six role lanes. |
| AP118 | Both relationship portrait pickers and the selected character's saved list follow the board's Tier 1–5 order, then numeric spot order within each tier. Authored links are retained when an endpoint changes tier. |
| AP119 | `plan.json` keeps schema 2. `rankerCanon` schema 1 exports `revision`, `publishedAt`, `franchiseRankings`, `officialRoster`, `relationships`, `relationshipMap` and `artBatches`. The role `lanes` left the export with AP162. |
| AP120 | Each board has its `tiers`, ordered `slots` with 1-based `spot` and a resolved `pick` or null, plus `shortlist` and `notUsing`. Pick IDs resolve to the source catalog. Relationships carry section and endpoint identities with an `active` flag. |
| AP121 | The export and Character Art read the canon's Uma order. The original art batches remain separately addressable. |
| AP122 | Downstream tools pull the private canon and plan via `pnpm ranker:pull`. |
| AP123 | Portraits switch between Original source, Uma Cyberpunk, Uma Quest and Uma Farm. The Ranker remembers the selection in the browser. Cyberpunk uses the approved pilot-suit base. A missing world portrait falls back to the original source on the boards; the approved art strip still shows missing art. |
| AP124 | The signed-in Ranker serves cached, face-focused square WebP thumbnails, up to 384 pixels from the original images. The large reference stays available on the character card. |
| AP125 | The original editor allowed five same-franchise picks per Tier 1–5 character. AP134 defines the current rules. The directed export retains its original shape for existing readers. |
| AP126 | Uma Quest portraits use the active, owner-approved neutral villager bases from the current Quest albums. The Ranker matches the stable cast identity, serves an approved face crop through its private pack, and uses the original source for a missing Quest portrait. |
| AP134 | Relationships uses the fixed spot in Tiers 1–5. Elf maps to Uma, Human and Devil. Devil maps to Uma, Human and Angel. Angel maps to Uma, Human and Elf. Vacant ranking spots show as open. Uma and Human each have three editable picks on their own board, including any franchise on the Human board. Each pair has one direction. |
| AP135 | Use `rankerCanon.relationshipMap.links` (schema 1) for the current graph. Links include `fromSection`, `toSection`, `from`, `to` and a `kind` of `manual` or `same-slot`. Same-slot links include the `slot` key. Use the stable section IDs `elf`, `tiefling` and `aasimar` for Elf, Devil and Angel. Existing links remain in `rankerCanon.relationships`. Previous picks beyond the new rules remain available under **Previous picks**. |
| AP136 | The Ranker removes the read-only Art Batches tab and count. The private canon snapshot, `plan.batches` and `rankerCanon.artBatches` continue to carry the existing batch data for art workflows and plan readers. |
| AP137 | **Add relationship** and **Remove** save to the signed-in canon automatically. The browser keeps a draft until the revision-checked write succeeds. A relationship that depends on a pending ranking waits for **Publish changes**. |
| AP138 | The portrait switcher reads the published Base Art albums by stable actor ID, across the five groups. It prefers Cyberpunk pilot suits, Quest villager bases, and Farm Work. Older approved portraits and the original source fill gaps. The Ranker refreshes its catalog on load without a separate portrait pack publication. |
| AP139 | the five private boards are the Ranker's primary tabs. Each keeps the five main tiers and five DLC tiers. The four new boards start empty, and UMA opens with its existing outfit placements. All five draw from the shared the battlesuit catalog and the naval catalog pools. Small portraits carry an origin tag. |
| AP140 | **Not Using** is a separate view beside Tiers and DLC on each franchise board. Flag individual characters from their cards. An the battlesuit catalog or the naval catalog flag applies across all five franchise boards and clears only that character's ranked slots. Restoring the character makes them Unranked on all five. Primary-franchise flags apply on the home board. |
| AP141 | Not Using flags and restores save automatically in the signed-in Ranker. The toolbar confirms the cloud save and offers a retry on failure. |
| AP142 | **Expand source art** opens the original reference in a large viewer on the five boards and Enemies Authoring. Uma outfits use their full-body render when available. Use **2× zoom** for detail and scroll to inspect the full image. |
| AP143 | Ranking moves auto-save on the five private boards. The browser keeps pending moves until the cloud confirms. A move waits for review when its expected source or destination changed elsewhere, and other franchise boards can continue saving. |
| AP144 | shared-catalog candidates character lists on all five franchise boards show candidates with a published Uma Farm portrait first. Each group is alphabetical. The order is independent of the portrait source switcher. |
| AP145 | Each shared-catalog candidates character can hold one ranked slot across the five franchise boards. A pick drops out of every Unranked pool until it is moved to Unranked again. The saved plan uses the same availability rule. |
| AP147 | Each character in Tiers 1–5 can choose any three other eligible characters across the five boards. A pair has one direction, and any number of characters can pick the same target. Both portrait lists update the **Picked by** count from the current active graph. Existing manual and same-slot picks are editable starting picks. A ranking change can park a pick outside the current tiers while the saved identity stays attached. |
| AP148 | Relationships uses Tiers 1–5 on the five private boards. Both endpoints must be eligible. Saves remove links when either character leaves those tiers. The picker puts the selected character's board first, then the other boards together. Each section sorts by descending **Picked by** count, then by tier and spot. The current graph exports the franchise board IDs as its sections. |
| AP149–AP152 | [Cyberpunk Parties](party-casting.md) adds hand-authored parties in five writing waves, one ranked character per franchise board, home systems, leader flags and balance warnings. The private autosave feeds the Story plan's `partyCasts.cyberpunk` section. |
| AP153–AP155 | [Four official tiers and four DLC tiers](tiers.md) define the Ranker roster, the relationship and Cyberpunk party cutover, and the Farm Spring portrait source. |
| AP156–AP158 | The official authoring handoff (now uma-platform's neutral roster feed) publishes the Tier 1–4 roster, 40 Cyberpunk parties, and revisioned folders for Art and Story sessions. |
| AP159 | [Enemies Authoring](enemy-authoring.md) shares the canon 90 enemy slots across Farm, Quest and Cyberpunk, with local albums. |
| AP160 | Author one the regular-enemy catalog enemy ranking for all three games, with a searchable shortlist, full source art and autosaving Won’t Rank flags. |

The Franchises view gives each crossover pool its own page. Open a character there to choose a rank on UMA, the action RPG catalog,
the space RPG catalog, the resonator catalog or the agent catalog, or to mark her Not Using. The source pages use the same revisioned placements, flags and restore
controls as those boards. Their older enemy source boards are retired (AP161).
the fantasy catalog includes Relink. the operator catalog includes the operator catalog. the legacy guest catalog follows the Japanese playable
roster. The three new pools contain one entry per verified female identity, with an original portrait and art reference.
On franchise pages, Original rarity sorts the visible list highest first and Name sorts alphabetically.
Verified base rarity comes from the optional private `catalog/source-rarities.json` index by stable Ranker ID.
Entries with no verified rarity appear last in the rarity sort. the operator catalog compact lists keep the portrait while the
character card and expanded art viewer start with the larger operator illustration.

Use `pnpm ranker:push-crossovers` to verify the source catalogs and exact image bytes, then run it with `--apply`
to send images before publishing their three private catalogs and the optional source rarity index. Read the sources from the ignored Ranker mirror’s
`source-rosters` directory and use `scripts/ranker/src/crossover-import.ts` to build the local catalogs. The uploader preserves
existing IDs and uploads only crossover image and import objects. Rebuild the downstream plan from the live canon
and imports with `pnpm ranker:plan`. The deployed API loads the new catalog on start or on a signed-in catalog reload.

Publishing a franchise edit updates the revisioned private canon and refreshes `plan.json`. Other repos read the neutral roster feed in uma-platform. The additive `rankerCanon.franchiseRankings` array lists boards in tab order. Each board has `id`, `label`, `franchise`, `tiers`, `shortlist` and `notUsing`. Tier entries have `tier` and `slots`, ordered by numeric `spot` with a resolved `pick`. The shortlist groups `candidates` by `franchise` in primary and crossover source order. Each board's `notUsing` list includes shared crossover flags. Empty slots keep their spot numbers available. Existing readers keep using `rankerCanon.lanes`, `rankerCanon.relationshipMap`, `partyCasts`, `enemyCasts`, `enemyRanks` and the art batches.

Relationship autosave records `state.relationshipPicks` in the private canon, with `from` and `to` identity IDs. Downstream readers continue to use `rankerCanon.relationshipMap.links`. Active authored picks have `kind: manual`, and both endpoints use their franchise board IDs for the sections.



## One roster in the Ranker and the albums

The owner, 2026-12-21: "there should be absolutely no folder path locally or in the albums that would still say bosses and
render the action RPG catalog heroines." The 200 Heroines are the five boards, 40 each, and none of them is a boss, a lieutenant or guest cast
(UC60, P258). These calls make the app and the published art say so (P271).

| Id | Call |
|---|---|
| AP161 | **The Ranker has five boards and three pages:** the five private boards; Relationships, Cyberpunk Parties and Enemies Authoring. The boss, key and regular enemy boards, Cyberpunk's enemy casting (AP103–AP109), Quest casting (AP110–AP116), the two enemy ranking boards (AP127–AP133) and Role rankings are removed, with their routes and their code. An old link opens the Ranker |
| AP162 | **The plan carries only what is current:** `boards` (`umas`, `npcs`), `identities`, `batches`, `playstyles`, `partyCasts.cyberpunk`, `artTaxonomy`, `enemyAuthoring` and `rankerCanon` without `lanes`. It no longer has `careers`, `enemyCasts`, `enemyRanks` or `partyCasts.quest`. The old files (`boards/*-bosses.json`, `casts/`, `enemy-ranks/`) stay in the private bucket as history; nothing reads them |
| AP163 | **Portraits are in `ranker/assets/cast/`,** no longer `assets/enemies/`. A saved file with the old prefix still loads and is written back with the new one |
| AP164 | **Published character art is filed by group:** `character-art/<world>/<uma\|gen\|the space RPG catalog\|the resonator catalog\|the agent catalog>/<category>/`. The five boards decide the group, parked characters included. `scripts/regroup-art.mjs` does the move: a dry run by default, server-side copies, every copy checked, then the indexes. Human, Elf, Devil and Angel folders are only read, until their old copies are deleted with `--clear` and the owner's yes |
| AP165 | **Uma Enemy Art shows the ranked enemies' albums only.** Its gallery by faction (EA1, EA3, EA4, AP93–AP102) had no picture left and is removed with `/api/enemy-art/games` |
| AP166 | **A published picture keeps its owner.** Two characters can share a name, so a refresh reads the live albums first, then the name, then the id a file starts with. A picture that a later one replaced isn't listed again |
| AP167 | **A published picture whose character is in no group is parked.** It moves to `character-art/<world>/parked/<category>/`, which no album reads, and comes back when a board places her. Nothing is deleted for being in no group. |

**Retired calls:** AP103–AP116 and AP127–AP133 describe pages that no longer exist. Their text is in git history before P271.


## How it was built

| Id | Call |
|---|---|
| AP14 | **RK1 moves the boards online as they are:** the eleven boards, one scale (SSS on the two Uma boards only), keys `1`–`6`, notes, undo, drag and drop, the filtered bulk B or F, Left out, default outfits, import and export, the flow-down, the home's numbers and the plan (P113–P125). The pages are rewritten in React on uma-kit, with taps on a phone; the keyboard keys stay on desktop |
| AP15 | **The tier model becomes a workspace package,** `packages/tiers` (`@uma-platform/tiers`, private, not published): `tier-model.ts` and its tests move there unchanged, and the web app, the API, the local Studio and the sprite queue (TA2) all import it. It has no Node imports, so the browser and the server run the same code |
| AP16 | **The bucket becomes the source of truth.** RK1 uploads the eleven local boards at their current revisions once, then each save writes `ranker/boards/<board>.json` and rewrites `ranker/plan.json`. A rejected precondition returns 409, the same conflict the Studio raises today |
| AP17 | **Local tools keep their copy.** `pnpm ranker:pull` writes the online boards and plan to `content/authoring/tiers/` (the sprite queue, uma-quest's story sandbox and its `enemies:candidates` read them there), and the authoring backup keeps them. After RK1, the local Studio's board pages show a read-only notice with a link to the Ranker; its sprite tools (desk, field, queue, gates) stay local until the Publish sub-app. **Since P155 the pull mirrors the whole `ranker/` folder** (boards, profiles, plan, the enemy catalog, imports, hints, pictures and archive) into `content/authoring/ranker/`, additively, so the local app and every session on the computer read the live Ranker |
| AP18 | **Franchise imports stay local, then upload:** `pnpm tiers:import <catalog-key>` still downloads and cuts the images on this Mac, and `pnpm ranker:push` uploads the new images and lists to `ranker/assets/` and `ranker/imports/`, never overwriting an existing file. Uma art comes from master data |
| AP19 | **Amended by AP25 (P131):** the outfit split and the new ranking came into RK1 at the owner's word; RK2 is the pass after the ranking (AP36) |
| AP25 | **Playable Umas ranks every outfit on ten straight tiers, T1 to T10, each an art batch** (P131): schema 2, keys `1`–`9` and `0` for T1–T10, Backspace unranks |
| AP26 | **Up and down:** one place up or down crosses into the next tier at its edge (`[` `]`, ▲ ▼); a whole-tier step lands next to the boundary (Shift+`[` `]`, ⇈ ⇊) |
| AP27 | **Uma NPCs stays per character** on SSS to F; a character comes down when none of her own outfits is ranked; a sister has no NPC card |
| AP28 | **Sisters:** an outfit that is really another Uma, her sister running the same career in a fictional age. These eleven private Ranker profiles record a name, relation, age and profile. |
| AP29 | **The picks move to the profiles:** her default outfit (P125, `D`) and her playstyle pick (P117), one per character for every board |
| AP30 | **The move:** the old cast of 60, in its order, became each Uma's default outfit spread evenly, six a tier; everything else starts unranked with its old tiers as hints; the old board is archived; every lettered board moved unchanged |
| AP31 | **Careers:** every ranked Uma, sisters included, is a career of at least three bosses, counted as one pool |
| AP32 | **The plan, schema 2:** each outfit with its Uma and batch, `identities` in ranking order, and the ten `batches`. Character Art lays its album out by it |
| AP33 | **Store and tools as built:** `ranker/boards/`, `profiles.json`, `plan.json`, `legacy.json`, `catalog/enemies.json`, `imports/`, `assets/`; `ranker:push`, `ranker:pull`, and `ranker:plan` (P138). `ranker:seed` was removed with the old boards (AP161) |
| AP34 | **The Studio's boards retire:** its board links open the Ranker; the sprite tools and `pnpm tiers:import` stay |
| AP35 | **The plan is live while you rank;** a batch whose art has started is locked and never moves |
| AP37 | **Umas per tier** (P133): a strip of every tier's Uma count on the board, a count on each row, and Umas per tier first on the home; an Uma counts once per tier, and unranked means nothing ranked |
| AP38 | **F on Playable Umas** (P133): Umas not used, after T10, in no batch and not the cast; key `F`; its row starts collapsed |
| AP39 | **Eleven more sisters** (P133). The main Uma keeps her selected default and outfits keep their ranks. |
| AP40 | **Landing pages show numbers, not explanations** (P133); the little to know sits behind the (i) |
| AP51 | **Five more sisters** (P138, P139), named by Claude: the alternates 100403, 103102, 101803, 109302, 107802, so every Uma in the ten batches is one card (100 Umas: 76 characters, 24 sisters; 27 sisters in all). **The base outfit is always the real Uma** (P139): a sister is an alternate outfit, so an owner's default-outfit lock on that outfit goes with it; outfits keep their ranks |
| AP52 | **`pnpm ranker:plan`** (P138) rebuilds the bucket's plan as the Ranker does, for a change that went around the API (Claude's profile pushes); the Ranker's scripts run on Windows too |
| AP36 | **RK2, the pass after your ranking:** lock the ten batches as the art queue, revisit the sisters, point the sprite queue (TA2) at the plan. A later re-rank or a bigger change is a manual pass with Claude |
