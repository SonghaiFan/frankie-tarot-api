# Tarot page research ledger

Researched 2026-12-02 by the dedicated Tarot owner. This ledger precedes the editorial recomposition. The page is an introduction and a short cultural/technical essay, not a second instance of the app.

## Confirmed: cultural history

| Claim usable on the page | Primary evidence | Boundary |
| --- | --- | --- |
| Surviving fifteenth-century Italian tarot belongs to a card-game culture; the Met describes tarot as trick-taking. | [The Met, The World in Play: exhibition galleries](https://www.metmuseum.org/exhibitions/listings/2016/world-in-play/exhibition-galleries); [Morgan collection, Visconti-Sforza Tarot](https://www.themorgan.org/collection/tarot-cards) | Do not call a modern reflective or divinatory practice the unchanged original purpose of these cards. Morgan search text accessible; full page returned403. Met full text accessible. |
| Tarot acquired a divinatory use much later. | [V&A, A history of tarot cards](https://www.vam.ac.uk/articles/tarot-cards/), History section: late18th century; [Morgan, Occult Tarot](https://www.themorgan.org/exhibitions/online/tarot/11), late18th-century reinterpretation; Met describes the association gaining currency in19th century. | Say “later uses” and “late eighteenth century”; avoid a universal exact first event, Egyptian-origin claim, or treating one source's chronology as an exhaustive history. V&A full text accessible; Morgan full page403 but primary search excerpt accessible. |
| Pamela Colman Smith illustrated the1909 deck associated with Arthur Edward Waite. | [Morgan, Pamela Colman Smith before Waite](https://www.themorgan.org/exhibitions/online/tarot/13); [U.S. Games, Rider-Waite Tarot](https://www.usgamesinc.com/tarot-and-inspiration/pamela-colman-smith/rider-waite-tarot-card-deck.html); [Whitney, Pamela Colman Smith, Rider-Waite Tarot Deck and The Wave](https://whitney.org/media/52685) | Credit the illustrator explicitly; do not make a claim about “first ever illustrated deck,” current project's permissions, or the authorship of Dreamy Aura. Museum/publisher search texts available; some full pages403. |

## Confirmed: owning application source

| Claim | Owning source | What this proves |
| --- | --- | --- |
| Hidden dealing and manual selection are distinct. | `src/features/tarot/utils/localDraw.ts:4-16`; `src/features/tarot/utils/cardPools.ts`; `src/app/App.tsx` | Dealing assigns card identities/orientations behind visual tiles; selection consumes a clicked eligible tile and rejects repeats. It is not a model choosing a card in response to the user's question. |
| A position provides context alongside card identity/orientation. | `src/host/readingContext.ts:4-35`; `src/features/tarot/constants/spreads.ts`; existing `site/catalog-sample.json` | Prompt context carries the position label and orientation. Catalog sample labels include Insight and Past/Present/Future. These are catalog semantics, not proof of future events or universal historical semantics. |
| The app separates deck presentation choices. | `src/features/tarot/constants/cardPacks.ts:13-44`; `cardFaceStyles.ts`; `cardBacks.ts` | Three app pack definitions: dreamy/redraw/original. Names and pairings identify app presentation, not a verified legal licence or historical attribution for every file. |
| Prompt construction preserves the completed table. | `src/host/readingContext.ts:16-35`; `src/host/readingPrompt.ts:5-53` | All cards must be revealed and distinct. Prompt details include question, spread, ordered cards, orientation and meaning. When present, historical PKT references and project-curated modern extensions are labelled separately. |
| A provider is opened only through an explicit UI action. | `src/features/tarot/components/ReadingSection.tsx:54-96`; `src/app/main.tsx`; `src/app/App.tsx` | Standalone UI prepares a prompt and opens a selected service URL. This does not prove external providers accept or submit the prefill; Gemini is explicitly best-effort in code. Supported host callbacks are a separate path. No such action was performed in this research. |
| Recovery is scoped to the current browser tab session, not an account archive. | `src/app/App.tsx:73-75,228-239`; `src/host/readingSnapshot.ts:4-55`; `src/shared/storage.ts` | Snapshot includes dealt/selected cards, reveal state and spread definition, validated on restore. Appearance preferences use local storage. No cloud-history claim follows. |

## Inference / editorial framing

- Reading an image through a named position is a useful way to explain the application's data model to a nontechnical visitor. This is our explanatory framing, not an experimentally demonstrated cognitive benefit.
- Naming the illustrator matters for understanding the deck as authored visual culture. No founding motivation is inferred for Frankie Tarot.
- The distinction between an image, a position and an interpretation can anchor a static domain figure. It is an explanatory diagram, not a prediction or a functional draw.

## Unknown / deliberately omitted

- No verified project-founder origin story or intention beyond implemented behavior.
- No universal ancient origin, prediction accuracy, therapeutic effect or spiritual guarantee.
- No verified rights or licence conclusion for each stored artwork variant; do not describe the collection as universally public domain or newly authored by this project.
- No current provider-prefill reliability, provider response, model quality or server deployment acceptance test. No requests or generations performed.
- Existing homepage screenshot is a real earlier project capture (`site/assets/home-current.png`,1468×1247); this research does not relabel it as a fresh live capture.

## Composition contract

Exactly one app image in `<main>`, in the immersive opening with the main CTA. All subsequent content is article prose and one static domain figure. No position controls, screenshot gallery, repeated app imagery, GIF or model interaction. Preserve English/Chinese routes, current metadata and approved header/family branding. Existing source assets remain in the repository with their provenance.


## Unified product scope: App and API (2026-12-02)

The user requested one Tarot product introduction at `https://songhaifan.github.io/frankie-tarot/`, with API/reference material integrated in the same English/Chinese page. The API is a service variant, not a second Pages product. The live application, REST endpoints, MCP endpoint and deployed reference docs remain unchanged.

Read-only research incorporated from the API owner's `site/RESEARCH.md` and `site/landing.py`, then independently checked against its owning core/data/adapters. This copy records the evidence in the canonical repository; **builds do not read a sibling checkout, fetch data, run the App or request a model**.

### Confirmed API facts now incorporated

| Claim | Primary owning evidence | Public explanation |
| --- | --- | --- |
| 78 cards and11 drawable spreads; AUTO excluded | Pinned [core.ts](https://github.com/SonghaiFan/frankie-tarot-api/blob/7bc2b6fb794ac0ad2e423a430ef51d9e00896792/src/api/core.ts), `CARD_IDS`/`SPREAD_IDS`; actual `src/data/tarot.json` counts checked locally. | The same reference can support the browser table and other applications. Counts describe the inspected data, not an unbounded current-service guarantee. |
| Meanings preserve historical English, Chinese editorial summaries and separate project-curated modern extensions. | Pinned [tarot.json](https://github.com/SonghaiFan/frankie-tarot-api/blob/7bc2b6fb794ac0ad2e423a430ef51d9e00896792/src/data/tarot.json), `sources.PKT-1911`, `meaningSource`, `meanings`, `modernMeanings`; included primary text `public/resources/pkt.txt`. | Historical material and modern interpretation retain their own identities. |
| Source metadata credits Arthur Edward Waite, Pamela Colman Smith and1911 edition; chapter/line references and source-text SHA-256 are stored. | Same data, `sources.PKT-1911` and per-card references. Source URL: https://tarot-api.songhai.site/resources/pkt.txt. Source hash `dd7e239c0e6dbe313550279359bf0ffc9d61c3e2d2389eeb706d409088ef2b69`. | Cite what is included, without claiming every modern field or image is historically authored/licensed. |
| Current definitions:10 modern extensions and Celtic Cross PKT-adapted. | Same data, `interpretationSource.kind`; local PKT III.7. | Do not label all11 spreads historical. |
| Default semantic revision is `legacy`; explicit `pkt-1911-v1` selects the newer definitions. Dataset version is a different identity computed from JSON. | core `spreadRevisionSchema`, `listSpreads`, `DATASET_VERSION`. | Save the returned definition with a reading; a familiar spread name alone does not capture its semantics. |
| Server sampling is without replacement; a spread excludes already used cards across per-position pools. Returned API card records do not assign upright/reversed orientation. | core `randomCards`, `isInPool`, `drawSpread`. | The reference service offers explicit sampling; callers own orientation, interpretation and saved reading state. The browser App's manual local selection remains a separate operation. |
| Repeating a draw creates a new sample, not recovery of the old one. | core draw implementation, MCP descriptions; no public seed/idempotency/recovery parameter in inspected contracts. | Retain a successful result rather than silently redrawing it. |
| REST andMCP call the same core;5 MCP tools declare input/output schemas and return structured content plus serialized text. | Pinned [http.ts](https://github.com/SonghaiFan/frankie-tarot-api/blob/7bc2b6fb794ac0ad2e423a430ef51d9e00896792/src/api/http.ts), [agent.ts](https://github.com/SonghaiFan/frankie-tarot-api/blob/7bc2b6fb794ac0ad2e423a430ef51d9e00896792/mcp/agent.ts), contracts. | Two interfaces to one reference, not two independent stores of meanings. |
| Public docs/reference root andOpenAPI/MCP routes | [docs/guide.md](https://github.com/SonghaiFan/frankie-tarot-api/blob/7bc2b6fb794ac0ad2e423a430ef51d9e00896792/docs/guide.md), actual server route. | https://tarot-api.songhai.site/ ; `/openapi.json` ; `/mcp/agent`. Do not change or claim to redeploy the service. |

### Continued boundaries

No random draws, model/provider requests or database mutations were performed. No claim of empirical sampling fairness, prediction accuracy, provider/client compatibility, an immutable dataset archive endpoint, all-image licence coverage or founder motive is added. The source-text hash identifies the cited text, not the image bytes. The unified article has one App opening, no API hero, no additional App/API image, no demo controls and no sibling CI dependency.
