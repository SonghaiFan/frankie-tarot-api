# Deployment

The `frankie-tarot-api` Vercel project builds the repository root and serves `https://tarot-api.songhai.site`.

- `/`: developer documentation and live examples.
- `/api/v1/*`: REST API.
- `/mcp/agent`: Agent MCP.
- `/openapi.json`, `/health`, `/images/*`: schema, health and artwork.

`npm run build` builds docs into `dist/`, copies public assets and bundles the server into `.server/`. The root `vercel.json` configures the API deployment. GitHub Actions checks the project; Vercel deploys main. There is no GitHub Pages publishing workflow or packaged parallel release path in this repository. The [interactive documentation](https://tarot-api.songhai.site/) includes REST examples and Agent MCP setup. The [Tarot web app](https://tarot.songhai.site) consumes this service. Retired local `site/` assets are archival material, not another deployment target.

```sh
npm ci
npm run api:test
npm run typecheck
npm run build
vercel deploy --prod --skip-domain --yes
node scripts/api-smoke.mjs https://DEPLOYMENT.vercel.app --vercel
vercel promote https://DEPLOYMENT.vercel.app --yes
node scripts/api-smoke.mjs https://tarot-api.songhai.site
```

Test the documentation homepage and API on the same deployment. Production acceptance uses unauthenticated HTTP; signed-in CLI checks alone do not prove public access.

Domain ownership and DNS remain in Cloudflare. A hosting migration binds this same hostname to the new platform, validates HTTPS and routes, then switches DNS. Public links do not change. Only `songhai.site` URLs are documented for consumers; platform-generated preview URLs are operational details.

## Web example

The [Tarot web app](../examples/web/README.md) has its own Vercel project and serves `https://tarot.songhai.site`. For Git deployments from this repository, set that project's Root Directory to `examples/web`. The example's `vercel.json` builds the app and its interactive MCP endpoint at `/mcp`. The service keeps its REST and Agent MCP routes at `tarot-api.songhai.site`.
