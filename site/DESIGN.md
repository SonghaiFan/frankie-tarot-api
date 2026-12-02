# Tarot: a researched editorial introduction

This is the current design, superseding the earlier interactive, UI-led drafts.

## Direction

Reading this as an editorial product page for readers curious about tarot's visual culture and about what the application actually does. The language is quiet, spacious and precise, retaining the Aura blue/sky identity. Native HTML/CSS is sufficient. Design variance6, motion1, density2.

The cultural and source-code research was recorded in `RESEARCH.md` before composition. Confirmed evidence, explanatory inference and unknowns are separate. The history is not an invented origin story for Frankie Tarot, and the essay does not assign the historical artist's credit to the app's contemporary deck treatments.

## Composition

The opening pairs one genuine1468×1247 Aura application screenshot with one claim and one Open Tarot action. The arched crop follows the actual sky/horizon composition. It is the only image inside `<main>`.

The opening gives way to a700px reading column and generous gaps between ideas. The article covers:

1. Early tarot's card-game context and later divination use, sourced to museum research.
2. Pamela Colman Smith's explicit illustration credit for the1909 deck, kept distinct from the application's presentation variants and unknown file licences.
3. Positions as context, not universal rules or guaranteed outcomes.
4. Hidden local dealing versus explicit manual selection, following owning code.
5. How a completed reading becomes prompt context, including the distinction between historical references and project-curated extensions when supplied.
6. Explicit provider actions and the limited scope of tab-session recovery.

One static semantic figure relates question, card, position and orientation. It has no simulation, card controls, generated reading or product-like UI. Sources appear immediately after the claims they support. A final reading note links the project and research ledger.

## What changed from the UI-led draft

- Removed the position bench, roving controls, screenshot selector, deck-art gallery, recorded GIF chapter and all published page JavaScript.
- Removed repeated app imagery from the main content.
- Retained source assets in the repository with their provenance rather than presenting older captures as fresh.
- Preserved EN/Chinese route structure, canonical/alternate metadata, approved signature/family branding and useful anchors (`#table`, `#use`, `#screens`, `#recovery`, `#start`). Navigation labels now describe the essay.
- The existing builder remains the metadata/brand assembly entry point; `landing.py` replaces only the published main composition and removes unused demo script references/runtime files from `_site`.

## Implementation

- Semantic article sections and native links; no demo controls or client script.
- Light/dark tokens use one blue/sky palette with equivalent text hierarchy and contrast.
- Explicit mobile single-column opening; the static figure changes from four columns to two.
- Fixed opening image dimensions reserve space; the image is fetched with high priority.
- Reduced-motion preference disables smooth scrolling and the short CTA hover transition.
- Content-hashed stylesheet URL prevents stale styles after publication.
- No unverified social proof, clinical/spiritual benefit, prediction guarantee, project-founder motive, asset licence or provider-prefill guarantee.

## Validation

- Canonical `python3 site/build.py` successful; renderer syntax and git whitespace checks pass.
- Inspected real browser screenshots of desktop opening, article and Chinese dark mobile.
- Twelve combinations: EN/Chinese × light/dark ×1440/390/320px; all document overflow0, one main image, zero controls, no broken loaded images, primary CTA above fold.
- Static check: one h1, unique IDs, all local references/anchors valid, no demo/GIF/gallery references in the generated documents.
- Keyboard focus checked on native links; page works with no JavaScript because none is required.
- Lighthouse is not installed; no performance score is claimed.

No app/runtime behavior, provider requests, model calls, user data, commits, pushes or deployments changed in this editorial revision.


## Unified App + API product (current scope)

The canonical product site is `https://songhaifan.github.io/frankie-tarot/`. The API is an integration variant within that product, not an independent Pages introduction. The deployed App and API/reference endpoints are unchanged.

The existing reader-first story continues into one `#api` chapter after culture, visual attribution, position context, manual selection, prompt construction and session recovery. Four restrained subheads explain source-bearing meanings, preserved definitions, explicit sampling responsibility, and REST/MCP sharing one core. This is an authored transition, not a second hero or a concatenation of two pages.

The one-image opening retains Open Tarot as the primary action and adds the clear secondary API docs action. The top navigation has an internal API link. Stable anchors are `#api`, `#api-provenance`, `#api-definitions`, `#api-drawing` and `#api-start`; older canonical anchors remain meaningful. The API chapter adds no screenshot, demo or script. Its cited source links point at the separate implementation repository, while the product introduction remains singular.

All integrated prose and the confirmed/inference/unknown research notes live in this repository. `site/build.py` and `landing.py` require only this checkout; no sibling API checkout, service fetch or model request is used by CI. A pre-existing navigation f-string was adjusted to work with local Python3.9 as well as CI Python3.12, without changing app behavior.

Verification for this consolidation is recorded in the review artifacts and final commit/run report: canonical build, EN/Chinese1440/390/320px, dark/reduced motion, one main image, zero demo controls/scripts, valid anchors/resources and no retired API Pages URL in generated HTML. Publication follows the existing GitHub Pages workflow; the live application/service are not deployed by this change.
