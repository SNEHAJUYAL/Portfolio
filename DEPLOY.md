# Deploying the portfolio (Cloudflare Pages)

**Live site:** https://sneha-juyal.pages.dev
**Cloudflare project:** `sneha-juyal` in account `f65a32f37e26edb46daa46da88f97d69`
(dash.cloudflare.com → Workers & Pages → sneha-juyal)

## Update the live site
```bash
npm run deploy        # builds, then uploads dist/ with wrangler
```
The first run on a new computer asks you to sign in with `npx wrangler login` (you approve in the browser).

## Before deploying
```bash
npm run lint
npm run test:e2e                                        # 68 tests against a local production build
PLAYWRIGHT_BASE_URL=https://sneha-juyal.pages.dev npm run test:e2e   # same tests against the live site
```

## Rollback
Cloudflare keeps every deployment: dash → Workers & Pages → sneha-juyal → **Deployments** →
pick an earlier one → **Rollback to this deployment**.

## Headers and caching
`public/_headers` sets security headers (HSTS, nosniff, frame-deny, referrer and permissions policy) and caching
(hashed assets: 1 year; images: 1 week; résumé: always fresh).

## Custom domain (optional, later)
dash → sneha-juyal → **Custom domains** → add your domain (e.g. a free `.tech` from the GitHub Student Pack), then
update `og:url`, `og:image` and `canonical` in `index.html` to the new domain and redeploy.

## Analytics
Set `VITE_GA_ID` in `.env.production.local`, then `npm run deploy`. See `LOOKER_STUDIO.md`.

_(`.github/workflows/deploy.yml` is an alternative GitHub Pages pipeline; it is unused while the site is on Cloudflare.)_
