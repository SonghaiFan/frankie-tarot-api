# Tarot API introduction design

> **Retired standalone introduction,2026-12-02.** Tarot API now belongs to the shared Tarot introduction: [English](https://songhaifan.github.io/frankie-tarot/#api) / [中文](https://songhaifan.github.io/frankie-tarot/zh/#api). No independent GitHub Pages site or redirect page is to be published from this repository. The Pages publishing/schedule workflow is removed; hosting disablement is coordinated separately after canonical-page verification. The research, assets and local builder below are retained as archival material for that shared chapter. The service and full API reference remain at https://tarot-api.songhai.site/.

Reading this as: an editorial introduction for developers building with tarot data, with a spacious monochrome reference-book language, leaning toward native CSS and meaningful schema notation.

DESIGN_VARIANCE 6 / MOTION_INTENSITY 2 / VISUAL_DENSITY 2. Static reading is intentional: the full deployed docs own exploration. Existing black/white Frankie identity, real signature and EN/Chinese routes are preserved. Auto light/dark tokens govern the entire page; no section theme flip. Sharp four-pixel corners; system sans plus semantic monospace identifiers. No dependency added.

## Audit and changes

Prior grouped draft duplicated docs, spread explorer, recording and image galleries beneath a card-art hero. Source data explained much more than those repeated product views. New page replaces that main content with one immersive actual documentation capture, then four narrative chapters: meaning provenance, semantic revisions, sampling ownership, shared REST/MCP core. Static source-record notation and shared-core diagram carry actual relationships, not simulated App interfaces. Existing service/use/screens/definitions/start anchors remain reachable; headings/nav now reflect editorial roles. Family navigation, source and local-run links remain.

Full-width hero capture crops the existing1468×1247 screenshot on desktop to emphasize the actual reference opening; mobile uses the same authentic image. This is a historical project capture with recorded provenance, not a claim of a fresh current live UI. No extra product images or demo controls appear in main. Previously collected GIF/assets remain on disk but are not used by the editorial page.

## Validation

- Rebuilt canonical `_site` via `python3 site/build.py`.
- Browser12cases: EN/ZH ×1440/390/320 ×light/dark, reduced motion emulated. All0overflow,0broken images,1main image,0main buttons/selects/inputs; primary action bottom303-433px.
- All local section targets present; keyboard Tab verified visible skip link at top12px. Page.focus in an inactive browser document did not apply visual focus; actual keyboard test did.
- Desktop, Chinese mobile dark and first knowledge chapter visually inspected.
- CSS/source links versioned to avoid stale generated CSS; browser navigation uses cache-busted URLs because the root review server can cache an earlier HTML route.
- Standard-library structure validator passed both generated pages and CSS; git diff --check passed.
- No Lighthouse binary available in this workflow; no measured performance score claimed. Static page loads no JavaScript or webfont dependencies.
- No App runtime/code/data change; no API draw, model call, commit, push or deployment.

Screenshots: `/tmp/tarot-api-desktop.png`, `/tmp/tarot-api-zh-mobile.png`, `/tmp/tarot-api-chapter.png`. Machine metrics in `site/browser-checks.json`. Claim evidence in `site/RESEARCH.md`.
