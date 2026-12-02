# Landing asset inventory

Audited 2026-12-02 before redesign. Existing real screenshots were inspected visually. Original capture dates and states remain in `GUIDE.md`.

## Design read

Dark star-and-sea scene with quiet lettering. Native CSS keeps the existing standalone build. DESIGN_VARIANCE 7, MOTION_INTENSITY 3, VISUAL_DENSITY 3.

Visual hammer: Original Dreamy Aura Fool and Star artwork.

Source of truth: `src/app/App.tsx; constants/cardPacks.ts`. Existing icons, approved Frankie signature and lockups retained. No invented metrics, testimonials or UI.

## Collected captures

| Source | Dimensions | Provenance |
| --- | --- | --- |
| `site/assets/aura-home.png` | 1468 × 1247 | Actual app capture; see GUIDE.md for capture state. |
| `site/assets/demo.gif` | 801 × 680 | Actual app capture; see GUIDE.md for capture state. |
| `site/assets/home-current.png` | 1468 × 1247 | Actual app capture; see GUIDE.md for capture state. |
| `site/assets/library-current.png` | 1468 × 1247 | Actual app capture; see GUIDE.md for capture state. |
| `site/assets/library.png` | 1468 × 1247 | Actual app capture; see GUIDE.md for capture state. |
| `site/assets/picking-current.png` | 1468 × 1247 | Actual app capture; see GUIDE.md for capture state. |
| `site/assets/spreads-current.png` | 1468 × 1247 | Actual app capture; see GUIDE.md for capture state. |
| `site/assets/spreads.png` | 1468 × 1247 | Actual app capture; see GUIDE.md for capture state. |

## Demonstration

Existing `demo.gif` is real recorded app interaction, compressed and retimed. It remains labelled as an earlier capture and requires opt-in; it is not a performance measurement.

## Composition

One hero claim, one app CTA, large real product visual, four visual value chapters. Preserve functional explainer demo. Technical and operational notes move into a disclosure below the value chapters.

## Brand asset sources

- `public/frankie-tarot-app-icon.svg`
- `public/frankie-tarot-lockup-dark.svg`
- `public/frankie-tarot-lockup.svg`
- `public/frankie-tarot-symbol-white.svg`
- `public/frankie-tarot-symbol.svg`
- Approved family signature: `docs/readme/assets/frankie.svg`.
- Original deck art: `docs/readme/assets/fool.webp` and `star.webp`.

## Verified locally

- Standalone Python build and JavaScript syntax checks pass.
- Four visual value chapters in both languages; original functional explainer preserved.
- Desktop (1440px), mobile (390px), and Chinese dark/reduced-motion mobile reviewed in browser: no horizontal document overflow.
- Demo control changes the real source-backed state; GIF loads only after explicit Play and is removed on Stop.
- Both languages have no missing local image/script/stylesheet paths or duplicate IDs.
- No app behavior, credentials, paid API calls, commit, push or deployment changes.

## Dedicated Tarot design refinement

The independent Tarot agent replaced the generic grouped composition. Actual app card-back artwork `public/images/card-backs/eclipse-nocturne.svg` is copied to `media/card-back.svg` for the explicitly labelled position diagram. Original catalog labels remain the authority (Insight / Past / Present / Future); the diagram does not draw or interpret cards. Original Dreamy Aura faces and the real Aura captures remain unchanged. See `DESIGN.md` for dedicated composition, interaction and verification.

## Current editorial publication

The latest direction supersedes the earlier multi-image/interactive composition. Only `site/assets/home-current.png` (genuine existing1468×1247 Aura capture) is used inside the published main content. Its capture provenance is retained; no fresh app session or model action was performed. Deck faces, card-back image, other screenshots and GIF remain source evidence but are not published in the reading flow. The one domain figure is static HTML text, with no simulated draw. Approved header/family icons remain outside main. See `RESEARCH.md` and `DESIGN.md`.
