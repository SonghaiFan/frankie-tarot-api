<h1 align="center">Frankie Tarot</h1>

<p align="center">Explore a 78-card tarot deck, its meanings, and 11 spreads. Try a reading in the web app or use the same catalog in your own app or agent.</p>

<p align="center">探索 78 张塔罗牌的图像、牌义与 11 种牌阵。你可以在网页应用中亲手选牌，也可以把同一套资料接入自己的应用或智能体。</p>

<div align="center">
<table>
  <tr>
    <td align="center" width="160">
      <a href="https://tarot.songhai.site/"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/readme/assets/frankie-tarot-dark.png"><img src="docs/readme/assets/frankie-tarot-light.png" width="96" height="96" alt="Open the Frankie Tarot app"></picture></a><br>
      <a href="https://tarot.songhai.site/">Frankie Tarot · 网页应用</a>
    </td>
    <td align="center" width="160">
      <a href="https://tarot-api.songhai.site/"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/readme/assets/frankie-tarot-api-dark.png"><img src="docs/readme/assets/frankie-tarot-api-light.png" width="96" height="96" alt="Open the Frankie Tarot API documentation"></picture></a><br>
      <a href="https://tarot-api.songhai.site/">Frankie Tarot API · 接口文档</a>
    </td>
  </tr>
</table>
</div>

## Frankie Tarot API / 接口

A public, read-only service for tarot card artwork, bilingual meanings, spread positions, and optional random draws. Use REST with OpenAPI for your own app, or connect Agent MCP to look up cards and spreads from an agent.

公开的只读塔罗服务，提供卡牌图像、双语牌义、牌阵位置和可选的随机抽牌。可通过 REST 和 OpenAPI 接入自己的应用，也可通过 Agent MCP 让智能体查询牌义和牌阵。

[API documentation / API 文档](https://tarot-api.songhai.site/) · [Agent MCP](https://tarot-api.songhai.site/#mcp) · [Issues](https://github.com/SonghaiFan/frankie-tarot-api/issues)

<p align="center"><img src="docs/readme/assets/ui.png" width="900" alt="Frankie Tarot API documentation and card examples"></p>

### First request / 第一个请求

Read The Fool in English. The public endpoint accepts anonymous GET requests and returns JSON with `id` set to `maj00` and `name` set to `The Fool`.

以下请求读取「愚人」的英文记录，无需密钥。将 `locale` 改为 `zh-CN` 即可读取中文记录。

```sh
curl -fsS 'https://tarot-api.songhai.site/api/v1/cards/maj00?locale=en'
```

[Open the JSON response / 打开实际响应](https://tarot-api.songhai.site/api/v1/cards/maj00?locale=en) · [OpenAPI](https://tarot-api.songhai.site/openapi.json) · [Agent guide / 智能体接入指南](https://tarot-api.songhai.site/agents.md)

## Frankie Tarot App / 网页应用

[Frankie Tarot](https://tarot.songhai.site/) is a quiet space to choose cards by hand, reveal a spread, and reflect on a question. It uses the public REST API for the card and spread catalogs.

[Frankie Tarot](https://tarot.songhai.site/) 是一个可以亲手选牌、揭开牌阵、围绕一个问题展开思考的空间。应用通过公开 REST API 读取卡牌与牌阵目录。

- **Choose by hand.** Pick one of 11 spreads and select face-down cards from a table shuffled in your browser. Browse 78 cards across the Dreamy Aura, Modern Arcana, and 1909 Historic packs.<br>**亲手选牌。** 从 11 种牌阵中选一个，浏览器会先洗牌并布好暗牌，再由你亲手点选。牌库收录 78 张牌，提供迷幻极光、现代重绘、百年馆藏三套卡包。
- **Reveal and reflect.** Turn over the cards and view their positions, orientations, and meanings. If you want a reading, send the question and spread to ChatGPT, Claude, or Gemini when you're ready.<br>**翻牌与解读。** 翻牌后查看牌位、正逆位与牌义。需要进一步解读时，可以主动把问题与牌阵带到 ChatGPT、Claude 或 Gemini。
- **Return to your table.** The current reading stays in the browser tab and can be restored after a refresh.<br>**回到当前牌局。** 牌局保存在当前浏览器标签页，刷新后可以恢复。

[Open the app / 打开应用](https://tarot.songhai.site/) · [App guide and local setup / 应用指南与本地运行](examples/web/README.md)

### App Screenshots / 应用截图

<table>
  <tr>
    <td width="50%"><img src="examples/web/docs/readme/assets/home-current.png" alt="Frankie Tarot home screen"><br>Home / 首页</td>
    <td width="50%"><img src="examples/web/docs/readme/assets/spreads-current.png" alt="Choosing a tarot spread"><br>Spread selection / 选择牌阵</td>
  </tr>
  <tr>
    <td width="50%"><img src="examples/web/docs/readme/assets/picking-current.png" alt="Selecting face-down cards from the table"><br>Manual card selection / 点选暗牌</td>
    <td width="50%"><img src="examples/web/docs/readme/assets/library-current.png" alt="Browsing the deck library"><br>Deck library / 浏览牌库</td>
  </tr>
</table>

<p align="center"><a href="https://tarot.songhai.site/"><img src="examples/web/docs/readme/assets/current-mobile.png" width="240" alt="Frankie Tarot home screen on a phone"></a><br>Mobile home / 手机首页</p>

## Quick Start / 本地运行

Requires Node.js 24.x (`engines.node: "24.x"`). No API key or environment variables are needed.

需要 Node.js 24.x（见 `package.json` 中的 `engines.node`），无需配置 API key 或环境变量。

```sh
git clone https://github.com/SonghaiFan/frankie-tarot-api.git
cd frankie-tarot-api
npm ci
npm run api
```

REST and Agent MCP endpoints run locally at `http://127.0.0.1:3001`. Run `npm run dev` in a separate terminal when editing the interactive API documentation frontend.

本地 REST 与 Agent MCP 服务运行于 `http://127.0.0.1:3001`。如需编辑交互式 API 文档前端，可在另一个终端运行 `npm run dev`。

## Architecture & Structure / 技术栈与目录结构

Built with TypeScript, Node.js, `@modelcontextprotocol/sdk`, Zod, esbuild, React, Vite, and Tailwind CSS. Serves 78 bilingual cards and 11 spread definitions over REST and UI-free MCP.

采用 TypeScript、Node.js、`@modelcontextprotocol/sdk`、Zod、esbuild、React、Vite 与 Tailwind CSS 构建，通过 REST 与无界面 MCP 提供 78 张双语卡牌与 11 种牌阵定义。

- `src/api/` — Core query/draw logic (`core.ts`), HTTP router (`http.ts`), Zod contracts (`contracts.ts`), and OpenAPI generator (`openapi.ts`).<br>`src/api/` — 核心查询与抽牌逻辑、HTTP 路由、Zod 接口契约与 OpenAPI 生成模块。
- `src/data/` — Source tarot dataset (`tarot.json`) with bilingual card meanings and spread revisions.<br>`src/data/` — 源数据文件（`tarot.json`），包含双语牌义与牌阵修订版本。
- `mcp/` — UI-free MCP server (`agent.ts`), HTTP transport (`agent-http.ts`), and stdio entrypoint (`agent-main.ts`).<br>`mcp/` — 无界面 MCP 服务实现、HTTP 传输层与 stdio 入口。
- `api/` — Vercel serverless entrypoints (`rest.ts`, `mcp-agent.ts`, `health.ts`).<br>`api/` — Vercel 无服务器部署入口（REST、MCP、健康检查）。
- `src/app/` — React/Vite API documentation and spread preview web UI.<br>`src/app/` — React/Vite 交互式 API 文档与牌阵预览前端。
- `examples/web/` — Frankie Tarot, the reference client for the public REST API.<br>`examples/web/` — 使用公开 REST API 的 Frankie Tarot 示例应用。
- `scripts/` & `tests/` — Build/bundle/smoke/OpenAPI scripts and Node test suites (`api.test.ts`, `contracts.test.ts`, `pkt.test.ts`, `api-deployment.test.ts`).<br>`scripts/` 与 `tests/` — 构建、打包、冒烟、OpenAPI 生成脚本以及接口与契约测试。

## Development & Testing / 开发与测试

| Command / 命令 | Script / 实际脚本 | Description / 说明 |
| --- | --- | --- |
| `npm run api` | `node --import tsx scripts/api-server.ts` | Start local REST + MCP server at `http://127.0.0.1:3001` / 启动本地 REST 与 MCP 服务 |
| `npm run dev` | `vite` | Start Vite dev server for the API docs frontend / 启动文档前端开发服务器 |
| `npm run api:test` | `node --import tsx --test tests/*.test.ts` | Run REST, contract, PKT, and deployment tests / 运行接口、契约与部署测试 |
| `npm run typecheck` | `tsc --noEmit` | Run TypeScript type checking / 执行 TypeScript 类型检查 |
| `npm run build` | `node scripts/build.mjs` | Build docs frontend and API artifacts / 构建文档前端与服务端产物 |
| `npm run api:bundle` | `node scripts/api-build.mjs` | Bundle serverless API entrypoints with esbuild / 使用 esbuild 打包服务端入口 |
| `npm run mcp:agent` | `node --import tsx mcp/agent-main.ts` | Run the stdio MCP server directly / 直接运行 stdio 模式 MCP 服务 |
| `npm run openapi:generate` | `node --import tsx scripts/generate-openapi.ts` | Regenerate `public/openapi.json` from contracts / 从契约重新生成 `public/openapi.json` |
| `npm run preview` | `vite preview` | Preview the built documentation site / 预览构建后的文档站点 |

## Contributing / 参与贡献

1. Fork this repository and create a branch from `main`.<br>Fork 本仓库并从 `main` 创建开发分支。
2. If you update API schemas or contracts, regenerate `public/openapi.json` with `npm run openapi:generate` and review [docs/guide.md](docs/guide.md).<br>如修改接口结构或契约，请运行 `npm run openapi:generate` 更新 `public/openapi.json`，并参考 [docs/guide.md](docs/guide.md)。
3. Verify changes with `npm run api:test`, `npm run typecheck`, and `npm run build` (the same checks run in CI), then open a pull request.<br>提交前运行 `npm run api:test`、`npm run typecheck` 与 `npm run build`（与 CI 检查一致），再发起 Pull Request。

## License / 许可证

No `LICENSE` file is currently included in this repository. All rights reserved unless otherwise specified.

当前仓库未包含 `LICENSE` 文件；如无另行说明，保留所有权利。

---

<!-- series-footer:start -->

<p align="center">
<a href="https://github.com/SonghaiFan/frankie-dictionary"><picture data-monochrome="frankie-dictionary"><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-dictionary-dark.png"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-dictionary.png" width="32" height="32" alt="Blue Dictionary" title="Blue Dictionary" /></picture></a>&nbsp;
  <a href="https://github.com/SonghaiFan/frankie-mbti"><picture data-monochrome="frankie-mbti"><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-mbti-dark.png"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-mbti.png" width="32" height="32" alt="Frankie MBTI" title="Frankie MBTI" /></picture></a>&nbsp;
  <a href="https://github.com/SonghaiFan/frankie-cards"><picture data-monochrome="frankie-cards"><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-cards-dark.png"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-cards.png" width="32" height="32" alt="Frankie Cards" title="Frankie Cards" /></picture></a>&nbsp;
  <a href="https://github.com/SonghaiFan/frankie-onitama"><picture data-monochrome="frankie-onitama"><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-onitama-dark.png"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-onitama.png" width="32" height="32" alt="Frankie Onitama" title="Frankie Onitama" /></picture></a>&nbsp;
  <a href="https://github.com/SonghaiFan/frankie-owspace-api"><picture data-monochrome="frankie-owspace-api"><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-owspace-api-badge-dark.png"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-owspace-api-badge.png" width="32" height="32" alt="OWSPACE Archive" title="OWSPACE Archive · API" /></picture></a>&nbsp;
  <a href="https://github.com/SonghaiFan/frankie-poker"><picture data-monochrome="frankie-poker"><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-poker-dark.png"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-poker.png" width="32" height="32" alt="Frankie Poker" title="Frankie Poker" /></picture></a>&nbsp;
  <a href="https://github.com/SonghaiFan/frankie-werewolf"><picture data-monochrome="frankie-werewolf"><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-werewolf-dark.png"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-werewolf.png" width="32" height="32" alt="Werewolf Local" title="Werewolf Local" /></picture></a>&nbsp;
  <a href="https://github.com/SonghaiFan/frankie-guitar"><picture data-monochrome="frankie-guitar"><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-guitar-dark.png"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-guitar.png" width="32" height="32" alt="Frankie Guitar" title="Frankie Guitar" /></picture></a>&nbsp;
  <a href="https://github.com/SonghaiFan/frankie-generative-art"><picture data-monochrome="frankie-generative-art"><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-generative-art-dark.png"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-generative-art.png" width="32" height="32" alt="Frankie Generative Art Gallery" title="Frankie Generative Art Gallery" /></picture></a>&nbsp;
  <a href="https://github.com/SonghaiFan/frankie-brain"><picture data-monochrome="frankie-brain"><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-brain-dark.png"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-brain.png" width="32" height="32" alt="Frankie Brain" title="Frankie Brain" /></picture></a>&nbsp;
  <a href="https://github.com/SonghaiFan/frankie-stocks"><picture data-monochrome="frankie-stocks"><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-stocks-dark.png"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-stocks.png" width="32" height="32" alt="Frankie Stocks" title="Frankie Stocks" /></picture></a>&nbsp;
  <a href="https://github.com/SonghaiFan/frankie-tarot-api"><picture data-monochrome="frankie-tarot-api"><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-tarot-api-dark.png"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-tarot-api.png" width="32" height="32" alt="Frankie Tarot API" title="Frankie Tarot · API" /></picture></a>&nbsp;
  <a href="https://github.com/SonghaiFan/frankie-goal"><picture data-monochrome="frankie-goal"><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-goal-dark.png"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-goal.png" width="32" height="32" alt="Frankie Goal" title="Frankie Goal" /></picture></a>
</p>

<p align="center"><sub>Frankie series · Made by <a href="https://github.com/SonghaiFan">Songhai Fan</a></sub></p>

<!-- series-footer:end -->

<p align="right"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/brand/signature-dark.svg"><img src=".github/brand/signature-light.svg" width="90" alt="Frankie"></picture></p>
