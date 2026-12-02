# Tarot API: research before composition

> **Retired standalone introduction,2026-12-02.** Tarot API now belongs to the shared Tarot introduction: [English](https://songhaifan.github.io/frankie-tarot/#api) / [中文](https://songhaifan.github.io/frankie-tarot/zh/#api). No independent GitHub Pages site or redirect page is to be published from this repository. The Pages publishing/schedule workflow is removed; hosting disablement is coordinated separately after canonical-page verification. The research, assets and local builder below are retained as archival material for that shared chapter. The service and full API reference remain at https://tarot-api.songhai.site/.

Researched 2026-12-02. App owner: app_tarot_api. Source snapshot `7bc2b6fb794ac0ad2e423a430ef51d9e00896792`. Read-only source research; no random endpoint, model request, database or App change.

## Thesis and page role

A reference carries its provenance. The deployed API docs already explain controls/endpoints. This introduction earns its separate place by explaining historical/editorial layers, semantic compatibility and what the caller owns. One authentic docs screenshot at the opening; no explorer, deck gallery or recorded demos below it.

## Claim ledger

| Claim | Status | Owning evidence / limits |
| --- | --- | --- |
| 78 cards, 11 drawable spreads; AUTO excluded | Confirmed | `src/data/tarot.json` actual counts; `src/api/core.ts` CARD_IDS, SPREAD_IDS. |
| Public IDs derive from image basenames; e.g. maj00 | Confirmed | core cardGroups/getCard; internal numeric-string keys differ. Bilingual names plus localized display name. |
| Primary upright/reversed meanings hold PKT passages; Chinese editorial summaries; modernMeanings separate | Confirmed in stored data | tarot.json sources/meaningSource and all card records; `docs/pkt-audit.md`. No claim of independent historical authorship audit. |
| Source carries author A.E. Waite, illustrator Pamela Colman Smith, 1911 edition, SHA and per-orientation chapter/line references | Confirmed | tarot.json source metadata; local `public/resources/pkt.txt`. Local SHA matches metadata. External hosted text inaccessible through web reader, so read local primary text. |
| Fool historical list differs from project's modern new-beginnings list | Confirmed | local PKT III.3 L1644 versus modernMeanings. No direct quotation needed in public article. |
| 10 current spreads modern extensions, Celtic PKT-adapted | Confirmed | spread interpretationSource; local PKT III.7 L1866-1934; app ten-card adaptation lacks automatic significator selection. Do not describe all11 as historical layouts. |
| default legacy versus explicit pkt-1911-v1 | Confirmed | core spreadRevisionSchema/listSpreads; http and MCP adapter arguments. datasetVersion hashes JSON contents, semantic revision separate. No immutable archive endpoint promised. |
| random cards sample without replacement, drawSpread per-position pool excludes used IDs | Confirmed | core randomCards partial shuffle/node randomInt; drawSpread used Set/isInPool. No empirical fairness or prediction claim. |
| Orientation belongs to caller; draw retry gives new sample | Confirmed | core output fields; MCP descriptions and absence seed/idempotency/recovery. Read-only means no saved mutation, not deterministic result. |
| REST/MCP share core;5 MCP tools with input/output schemas | Confirmed | src/api/http.ts, contracts.ts, mcp/agent.ts; contracts also generated OpenAPI. HTTP stateless and stdio adapters in mcp/. No separate model generation implementation. |
| MCP defines tools with schemas and supports structuredContent | Primary technical source checked | https://modelcontextprotocol.io/specification/2025-11-25/server/tools read2026-12-02; public summary under200words, no copied quote. Protocol capability distinct from proof of a particular client's behavior. |
| Three image styles returned with data version in URL | Confirmed | core getCard. Image byte provenance/license independently unknown, so no public-domain/all-original licensing claim. Data SHA is not image-byte hash. |
| App motive, endorsement, model success rate | Unknown | Do not invent. No user-study, performance or client compatibility claim. |

## Primary source links used in page

- Repository source pinned to snapshot: https://github.com/SonghaiFan/frankie-tarot-api/blob/7bc2b6fb794ac0ad2e423a430ef51d9e00896792/src/api/core.ts
- Data: same commit `src/data/tarot.json`.
- Primary text: local `public/resources/pkt.txt`, served at https://tarot-api.songhai.site/resources/pkt.txt. Author/title/illustrator/edition follow source metadata.
- MCP spec: https://modelcontextprotocol.io/specification/2025-11-25/server/tools

## Narrative outline decided before implementation

1. Opening: card references with their sources; real docs screenshot; one docs action.
2. Meaning has a history: historical English, editorial Chinese, modern project layer, with concise static source-record notation.
3. A saved reading needs its definition: semantic revision versus data hash, ordered positions and pools.
4. Drawing is a separate operation: no replacement; caller owns orientation/state; retry distinction.
5. Two interfaces, one core: static REST/MCP convergence diagram; source and run locally links.
