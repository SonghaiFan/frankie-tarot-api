<h1 align="center"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/brand/icon-dark.svg"><img src=".github/brand/icon-light.svg" width="56" height="56" alt=""></picture><br>Frankie Tarot API</h1>

<p align="center"><b>Read-only tarot data for applications and agents, with bilingual cards, spread definitions and optional draws.</b></p>

<p align="center">面向应用与智能体的只读塔罗数据服务，提供双语牌义、牌阵定义与可选的抽牌功能。</p>

<p align="center"><a href="https://songhaifan.github.io/frankie-tarot-api/">Introduction / 项目介绍</a> · <a href="https://tarot-api.songhai.site/">API docs / API 文档</a> · <a href="docs/guide.md">Guide / 使用指南</a></p>

<p align="center"><img src="docs/readme/assets/ui.png" width="900" alt="Frankie Tarot API — project preview"></p>

## What it does / 可以做什么

- Retrieve 78 bilingual cards and 11 spread definitions over REST.<br>通过 REST 获取 78 张双语卡牌与 11 种牌阵定义。
- Connect agents through the UI-free MCP service.<br>通过不带 UI 的 MCP 服务连接智能体。
- Draw distinct cards or a spread when the user explicitly delegates drawing.<br>在用户明确委托抽牌时，抽取不重复的卡牌或完整牌阵。

## Run locally / 本地运行

Use npm to install dependencies and start the local service:

使用 npm 安装依赖并启动本地服务：

```sh
npm ci
npm run api
```

REST and MCP are served at http://127.0.0.1:3001. Use `npm run dev` to edit the documentation site.

REST 与 MCP 服务运行于 http://127.0.0.1:3001。编辑文档站点时使用 `npm run dev`。

## Before you start / 开始之前

The public service needs no API key. The calling app owns orientation and interpretation. A random draw is a new sample, so an uncertain request must not be retried as if it were the same reading. Full contracts and examples are in the project guide.

公共服务无需 API key。调用方应用管理正逆位与解读。随机抽牌每次都会产生新样本，因此请求结果不确定时，不能将重试视为同一次解读。完整约定与示例见项目指南。

## For developers / 开发说明

```sh
npm run api:test
npm run typecheck
npm run build
```

Contract maintenance, smoke checks and deployment instructions remain in the project guide.

接口约定维护、冒烟检查与部署说明见项目指南。

[Project guide / 项目指南](docs/guide.md) · [Artwork / 视觉素材](docs/readme/README.md)

---

<!-- series-footer:start -->

<p align="center">
<a href="https://github.com/SonghaiFan/frankie-dictionary"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-dictionary.svg" width="32" height="32" alt="Blue Dictionary" title="Blue Dictionary" /></a>&nbsp;
  <a href="https://github.com/SonghaiFan/frankie-mbti"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-mbti.svg" width="32" height="32" alt="Frankie MBTI" title="Frankie MBTI" /></a>&nbsp;
  <a href="https://github.com/SonghaiFan/frankie-cards"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-cards.svg" width="32" height="32" alt="Frankie Cards" title="Frankie Cards" /></a>&nbsp;
  <a href="https://github.com/SonghaiFan/frankie-onitama"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-onitama.svg" width="32" height="32" alt="Frankie Onitama" title="Frankie Onitama" /></a>&nbsp;
  <a href="https://github.com/SonghaiFan/frankie-tarot"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-tarot.svg" width="32" height="32" alt="Frankie Tarot" title="Frankie Tarot" /></a>&nbsp;
  <a href="https://github.com/SonghaiFan/frankie-owspace-api"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-owspace-api-badge.svg" width="32" height="32" alt="OWSPACE Archive" title="OWSPACE Archive · API" /></a>&nbsp;
  <a href="https://github.com/SonghaiFan/frankie-poker"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-poker.svg" width="32" height="32" alt="Frankie Poker" title="Frankie Poker" /></a>&nbsp;
  <a href="https://github.com/SonghaiFan/frankie-werewolf"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-werewolf.svg" width="32" height="32" alt="Werewolf Local" title="Werewolf Local" /></a>&nbsp;
  <a href="https://github.com/SonghaiFan/frankie-guitar"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-guitar.svg" width="32" height="32" alt="Frankie Guitar" title="Frankie Guitar" /></a>&nbsp;
  <a href="https://github.com/SonghaiFan/frankie-generative-art"><picture data-monochrome="frankie-generative-art"><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-generative-art-dark.svg"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-generative-art.svg" width="32" height="32" alt="Frankie Generative Art Gallery" title="Frankie Generative Art Gallery" /></picture></a>&nbsp;
  <a href="https://github.com/SonghaiFan/frankie-brain"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-brain.svg" width="32" height="32" alt="Frankie Brain" title="Frankie Brain" /></a>&nbsp;
  <a href="https://github.com/SonghaiFan/frankie-list"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-list.svg" width="32" height="32" alt="Frank’s Life List" title="Frank’s Life List" /></a>&nbsp;
  <a href="https://github.com/SonghaiFan/frankie-stocks"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-stocks.svg" width="32" height="32" alt="Frankie Stocks" title="Frankie Stocks" /></a>&nbsp;
  <a href="https://github.com/SonghaiFan/frankie-tarot-api"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-tarot-api.svg" width="32" height="32" alt="Frankie Tarot API" title="Frankie Tarot · API" /></a>&nbsp;
  <a href="https://github.com/SonghaiFan/frankie-goal"><picture data-monochrome="frankie-goal"><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-goal-dark.svg"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-goal.svg" width="32" height="32" alt="Frankie Goal" title="Frankie Goal" /></picture></a>
</p>

<p align="center"><sub>Frankie series · Made by <a href="https://github.com/SonghaiFan">Songhai Fan</a></sub></p>

<!-- series-footer:end -->

<p align="right"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/brand/signature-dark.svg"><img src=".github/brand/signature-light.svg" width="90" alt="Frankie"></picture></p>
