# Tarot API introduction archive / 介绍页归档维护

## Canonical introduction / 统一介绍入口

Tarot API is a variant of Frankie Tarot and does **not** have an independent GitHub Pages introduction. Its story belongs in the Tarot introduction:

- English: https://songhaifan.github.io/frankie-tarot/#api
- 中文：https://songhaifan.github.io/frankie-tarot/zh/#api

The API service and complete technical reference remain at https://tarot-api.songhai.site/. REST, MCP, OpenAPI and runtime deployment are unchanged.

Tarot API 作为 Tarot 的变体，共用 Tarot 介绍页的 `#api` 章节，不另建 Pages，也不提供一个独立的跳转页。API 服务、完整技术文档和运行时部署继续使用原有地址。

## Publishing policy / 发布约定

The standalone `.github/workflows/pages.yml` publishing and daily schedule workflow has been removed. Do not recreate a Pages workflow or deploy `_site` from this repository. The parent Tarot repository owns public introduction updates. `site/project.json` records `standalone_pages: false`, the shared Pages root and `api` anchor.

No redirect page should replace the retired site. Hosting configuration retirement is coordinated separately, after the canonical Tarot introduction has been verified; removing this workflow does not itself assert that the old host has already been disabled.

独立发布工作流已移除。不要恢复此仓库的 Pages 发布，也不要发布 `_site`。统一介绍由 Tarot 仓库维护；旧托管配置由协调方在统一页面验证后停用。

## Retained research and assets / 保留的研究与素材

`RESEARCH.md` preserves the source-backed claim ledger; `DESIGN.md` records the former standalone composition and its retirement. `ASSET-INVENTORY.md` documents authentic screenshots and recordings. Retain these as source material for the shared `#api` chapter. They are not a publishing instruction.

`landing.py`, `landing.css` and the source-derived builder remain an archived local preview. For archival inspection only:

```sh
python3 site/build.py
```

The archived output may still contain the former standalone canonical URL. It must not be deployed. Runtime service work follows `docs/api-deployment.md`, not this archival build.

## Source boundaries / 资料边界

Recheck `src/api/core.ts`, `src/data/tarot.json`, `src/api/http.ts`, `src/api/contracts.ts` and `mcp/agent.ts` before changing API claims. Keep historical English passages, editorial Chinese summaries and project extensions distinct. Verify `legacy` versus `pkt-1911-v1`, caller-owned orientation and no-replacement draw semantics against the owning source. Do not call random endpoints or models merely to create an illustration.

Claims or asset updates intended for readers belong in the shared Tarot page, synchronized in English and Chinese.
