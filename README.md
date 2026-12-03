<h1 align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/brand/icon-dark.svg">
    <img src=".github/brand/icon-light.svg" width="56" height="56" alt="">
  </picture><br>
  Frankie Tarot
</h1>

<p align="center"><b>A quieter space to choose your cards, reveal a spread, and reflect on a question.</b></p>

<p align="center">在安静的空间里选牌、揭开牌阵，围绕一个问题展开思考。</p>

<p align="center">
  <a href="https://tarot.songhai.site">Open app / 打开应用</a> ·
  <a href="docs/guide.md">Guide / 指南</a> ·
  <a href="#companion-api--配套-api">API</a> ·
  <a href="https://github.com/SonghaiFan/frankie-tarot/issues">Issues</a>
</p>

<p align="center"><img src="docs/readme/assets/current-mobile.png" width="320" alt="Frankie Tarot — actual application interface"></p>

## Quick Start / 本地运行

Requires Node.js 22+ and npm. The app connects to `https://tarot-api.songhai.site` by default; copy [`.env.example`](.env.example) to `.env.local` if you want to override `VITE_TAROT_API_URL`, `CORE_MCP_URL`, or `PUBLIC_BASE_URL`.

需要 Node.js 22+ 与 npm。应用默认连接 `https://tarot-api.songhai.site`；如需自定义 `VITE_TAROT_API_URL`、`CORE_MCP_URL` 或 `PUBLIC_BASE_URL`，可复制 [`.env.example`](.env.example) 为 `.env.local` 后修改。

```sh
git clone https://github.com/SonghaiFan/frankie-tarot.git
cd frankie-tarot
npm ci
npm run dev
```

## What it does / 可以做什么

**Choose by hand.** Pick a spread, then pick face-down cards. The browser shuffles and deals the hidden table locally, so your click selects a card that is already there; no model chooses cards in response to your question. Three card packs (Dreamy Aura, Modern Arcana, 1909 Historic) cover 78 cards, with 11 spreads.

**亲手选牌。** 选定牌阵后点选暗牌。浏览器在本地洗牌、布好暗牌，点击选中的是桌上已有的那一张，不会由模型按你的问题临时挑牌。迷幻极光、现代重绘、百年馆藏三套卡包覆盖 78 张牌，另有 11 种牌阵。

**Interpret only when you ask.** There is no automatic built-in reading. After the reveal you can open the question, spread instructions, positions, upright or reversed orientation and card meanings in ChatGPT, Claude or Gemini. That service receives the prompt text and may not prefill it; for Gemini the app also copies it to the clipboard.

**解读由你发起。** 应用不会自动生成解读。揭牌后，可将问题、牌阵说明、牌位、正逆位与牌义带到 ChatGPT、Claude 或 Gemini。内容会发送给你所选的服务，对方不一定自动填入；Gemini 会同时复制到剪贴板。

**Keep the current table.** The reading is recovered from this tab's session storage. It is not an account, cloud sync or a reading history. Tarot here is material for reflection, not prediction or professional advice.

**保留当前牌局。** 当前牌局保存在本标签页的会话存储中，可以恢复；它不是账户、云同步或历史记录。这里的塔罗用于辅助思考，不构成预测或专业建议。

<table>
  <tr>
    <td width="50%"><img src="docs/readme/assets/home-current.png" alt="Home screen / 首页"></td>
    <td width="50%"><img src="docs/readme/assets/spreads-current.png" alt="Spread selection / 牌阵选择"></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/readme/assets/picking-current.png" alt="Picking face-down cards / 点选暗牌"></td>
    <td width="50%"><img src="docs/readme/assets/library-current.png" alt="Deck library / 牌库"></td>
  </tr>
</table>

### Cards in context / 牌的来历

Tarot began in the history of European playing cards; its use for divination developed much later, in the late eighteenth century. Pamela Colman Smith illustrated the 1909 deck associated with A. E. Waite. Further reading: [The Met](https://www.metmuseum.org/exhibitions/listings/2016/world-in-play/exhibition-galleries), [V&A](https://www.vam.ac.uk/articles/tarot-cards/), [The Morgan](https://www.themorgan.org/exhibitions/online/tarot/13).

塔罗源自欧洲纸牌的历史，用于占卜是很久之后、十八世纪末才发展出来的用法。与 A. E. Waite 相关的 1909 牌组由 Pamela Colman Smith 绘制。延伸阅读见上方三处馆藏资料。

## Companion API / 配套 API

[Frankie Tarot API](https://github.com/SonghaiFan/frankie-tarot-api) owns the card data, spread definitions and optional random draws; the app loads its catalogs and keeps manual selection to itself. English primary meanings come from Waite's *The Pictorial Key to the Tarot* (1911), Chinese entries are editorial summaries, and project-written modern extensions are kept separately. Ten spreads are project designs; the Celtic Cross is adapted from the book.

牌面数据、牌阵定义与可选随机抽牌由 [Frankie Tarot API](https://github.com/SonghaiFan/frankie-tarot-api) 提供；应用读取目录数据，手动选牌留在应用内。英文基础牌义出自 Waite 1911 年的《The Pictorial Key to the Tarot》，中文为编辑摘要，项目撰写的现代扩展单独存放。十种牌阵为项目设计，凯尔特十字改编自原书。

| Entry / 入口 | URL |
| --- | --- |
| API docs / API 文档 | <https://tarot-api.songhai.site/> |
| OpenAPI | <https://tarot-api.songhai.site/openapi.json> |
| Reference MCP / 数据 MCP | `https://tarot-api.songhai.site/mcp/agent` |
| App MCP / 应用 MCP | `https://tarot.songhai.site/mcp` ([details / 说明](mcp/README.md)) |
| Source text / 原始文本 | <https://tarot-api.songhai.site/resources/pkt.txt> |

## Architecture & Structure / 技术栈与目录结构

Built with **React 19**, **TypeScript**, **Vite 7**, **Tailwind CSS 4**, **Three.js**, **OGL**, **GSAP**, **Motion**, **d3-force**, **i18next**, and the **Model Context Protocol SDK** (`@modelcontextprotocol/sdk`, `@modelcontextprotocol/ext-apps`).

基于 **React 19**、**TypeScript**、**Vite 7**、**Tailwind CSS 4**、**Three.js**、**OGL**、**GSAP**、**Motion**、**d3-force**、**i18next** 与 **MCP SDK**（`@modelcontextprotocol/sdk`、`@modelcontextprotocol/ext-apps`）构建。

- `src/` — Standalone web app (`src/app/`, `src/features/`, `src/api/`, `src/host/`, `src/i18n/`, `src/shared/`)<br>独立网页应用源码、牌桌交互、宿主桥接与多语言模块
- `mcp/` — MCP app server, widget build script (`mcp/build.mjs`), and unit tests ([mcp/README.md](mcp/README.md))<br>MCP 应用服务端、组件打包脚本与单元测试
- `api/` — Vercel serverless MCP endpoint (`api/mcp.ts`)<br>Vercel Serverless MCP 入口
- `tests/` — Interaction tests, Vercel MCP tests, and Playwright browser acceptance checks<br>交互测试、Vercel MCP 测试与 Playwright 浏览器验收脚本
- `docs/` — [Project guide](docs/guide.md), API deployment, and picking/GPU rendering notes<br>[项目指南](docs/guide.md)、API 部署与选牌渲染设计文档

## Development & Testing / 开发与测试

| Command / 命令 | Description / 说明 |
| --- | --- |
| `npm run dev` | Start Vite dev server / 启动 Vite 开发服务器 |
| `npm run typecheck` | Run TypeScript type-check (`tsc --noEmit`) / 运行 TypeScript 类型检查 |
| `npm run build` | Build frontend production bundle / 构建前端生产包 |
| `npm run build:vercel` | Run full Vercel build (`scripts/vercel-build.mjs`) / 执行完整 Vercel 构建 |
| `npm run mcp:dev` | Build and start the local MCP server / 构建并启动本地 MCP 服务 |
| `npm run mcp:test` | Run MCP unit tests (`mcp/*.test.ts`) / 运行 MCP 单元测试 |
| `npm run test:interaction` | Run app interaction tests / 运行应用交互测试 |
| `npm run test:vercel` | Run Vercel MCP endpoint tests / 运行 Vercel MCP 接口测试 |
| `npm run test:browser` | Run Playwright browser acceptance suite / 运行 Playwright 浏览器验收测试 |

## Contributing / 参与贡献

1. Fork the repo and create a branch from `main`.<br>Fork 本仓库并从 `main` 创建功能或修复分支。
2. Run `npm run typecheck`, `npm run mcp:test`, `npm run test:interaction`, and `npm run build:vercel` to verify your changes.<br>运行 `npm run typecheck`、`npm run mcp:test`、`npm run test:interaction` 与 `npm run build:vercel` 验证改动。
3. Open a Pull Request describing your changes and verification results.<br>提交 Pull Request，说明改动内容与验证结果。

## License / 许可证

No open-source license file is currently included in this repository. Please open an issue or contact the author before redistributing code or artwork.

本仓库暂未包含独立的开源许可证文件；如需在外部项目中使用或再分发代码与图像素材，请先通过 Issue 或联系作者确认授权。

---

<!-- series-footer:start -->

<p align="center">
<a href="https://github.com/SonghaiFan/frankie-dictionary"><picture data-monochrome="frankie-dictionary"><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-dictionary-dark.png"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-dictionary.png" width="32" height="32" alt="Blue Dictionary" title="Blue Dictionary" /></picture></a>&nbsp;
  <a href="https://github.com/SonghaiFan/frankie-mbti"><picture data-monochrome="frankie-mbti"><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-mbti-dark.png"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-mbti.png" width="32" height="32" alt="Frankie MBTI" title="Frankie MBTI" /></picture></a>&nbsp;
  <a href="https://github.com/SonghaiFan/frankie-cards"><picture data-monochrome="frankie-cards"><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-cards-dark.png"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-cards.png" width="32" height="32" alt="Frankie Cards" title="Frankie Cards" /></picture></a>&nbsp;
  <a href="https://github.com/SonghaiFan/frankie-onitama"><picture data-monochrome="frankie-onitama"><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-onitama-dark.png"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-onitama.png" width="32" height="32" alt="Frankie Onitama" title="Frankie Onitama" /></picture></a>&nbsp;
  <a href="https://github.com/SonghaiFan/frankie-tarot"><picture data-monochrome="frankie-tarot"><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-tarot-dark.png"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-tarot.png" width="32" height="32" alt="Frankie Tarot" title="Frankie Tarot" /></picture></a>&nbsp;
  <a href="https://github.com/SonghaiFan/frankie-owspace-api"><picture data-monochrome="frankie-owspace-api"><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-owspace-api-badge-dark.png"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-owspace-api-badge.png" width="32" height="32" alt="OWSPACE Archive" title="OWSPACE Archive · API" /></picture></a>&nbsp;
  <a href="https://github.com/SonghaiFan/frankie-poker"><picture data-monochrome="frankie-poker"><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-poker-dark.png"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-poker.png" width="32" height="32" alt="Frankie Poker" title="Frankie Poker" /></picture></a>&nbsp;
  <a href="https://github.com/SonghaiFan/frankie-werewolf"><picture data-monochrome="frankie-werewolf"><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-werewolf-dark.png"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-werewolf.png" width="32" height="32" alt="Werewolf Local" title="Werewolf Local" /></picture></a>&nbsp;
  <a href="https://github.com/SonghaiFan/frankie-guitar"><picture data-monochrome="frankie-guitar"><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-guitar-dark.png"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-guitar.png" width="32" height="32" alt="Frankie Guitar" title="Frankie Guitar" /></picture></a>&nbsp;
  <a href="https://github.com/SonghaiFan/frankie-generative-art"><picture data-monochrome="frankie-generative-art"><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-generative-art-dark.png"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-generative-art.png" width="32" height="32" alt="Frankie Generative Art Gallery" title="Frankie Generative Art Gallery" /></picture></a>&nbsp;
  <a href="https://github.com/SonghaiFan/frankie-brain"><picture data-monochrome="frankie-brain"><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-brain-dark.png"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-brain.png" width="32" height="32" alt="Frankie Brain" title="Frankie Brain" /></picture></a>&nbsp;
  <a href="https://github.com/SonghaiFan/frankie-list"><picture data-monochrome="frankie-list"><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-list-dark.png"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-list.png" width="32" height="32" alt="Frank’s Life List" title="Frank’s Life List" /></picture></a>&nbsp;
  <a href="https://github.com/SonghaiFan/frankie-stocks"><picture data-monochrome="frankie-stocks"><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-stocks-dark.png"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-stocks.png" width="32" height="32" alt="Frankie Stocks" title="Frankie Stocks" /></picture></a>&nbsp;
  <a href="https://github.com/SonghaiFan/frankie-tarot-api"><picture data-monochrome="frankie-tarot-api"><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-tarot-api-dark.png"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-tarot-api.png" width="32" height="32" alt="Frankie Tarot API" title="Frankie Tarot · API" /></picture></a>&nbsp;
  <a href="https://github.com/SonghaiFan/frankie-goal"><picture data-monochrome="frankie-goal"><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-goal-dark.png"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-goal.png" width="32" height="32" alt="Frankie Goal" title="Frankie Goal" /></picture></a>
</p>

<p align="center"><sub>Frankie series · Made by <a href="https://github.com/SonghaiFan">Songhai Fan</a></sub></p>

<!-- series-footer:end -->

<p align="right"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/brand/signature-dark.svg"><img src=".github/brand/signature-light.svg" width="90" alt="Frankie"></picture></p>
