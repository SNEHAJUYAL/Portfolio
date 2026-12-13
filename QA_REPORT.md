# Pre-deployment QA report — Sneha Juyal portfolio

_Run on 17 Oct 2026 · macOS · Node 24.7 · Google Chrome (stable) via Playwright 1.64 · axe-core · Lighthouse 12_

## 1. Executive summary
The site builds cleanly from a fresh install and passes **68 automated end-to-end tests** (desktop and phone)
in two consecutive full runs, with **0 failures**. QA found **13 defects**; **all 13 are fixed and re-tested**.
No secrets, no unsafe HTML from user input, and **0 vulnerabilities in production dependencies**.
**Recommendation: CONDITIONAL GO**. It is ready to host; the only remaining step is your hosting file
or domain and your approval to deploy.

## 2. Architecture and test environment
| Item | Finding |
|---|---|
| Stack | Vite 7 · React 19 · TypeScript 5.9 · Tailwind 3.4 · Recharts (lazy) · Lenis smooth scroll |
| Routing | Hash routes `#/` (Vol 1), `#/beyond` (Vol 2), `#/games` (Vol 3); static host never 404s on refresh |
| Backend / DB / APIs | None. Contact = `mailto:` link; live dashboards are static HTML in `public/dashboards` |
| Env vars | Optional `VITE_GA_ID` (public GA4 ID, documented in `.env.example`) |
| Commands | `npm ci` · `npm run dev` · `npm run build` · `npx vite preview` · `npm run test:e2e` |
| Deploy target | **Cloudflare Pages**: live at https://sneha-juyal.pages.dev (`npm run deploy`) |
| Browsers tested | Google Chrome desktop (1366×768) and Chrome mobile emulation (Pixel 7). **Firefox and WebKit not tested.** |

## 3. Test cases executed
| Test ID | Test scenario | Expected result | Actual result | Status | Evidence |
|---|---|---|---|---|---|
| T01 | Intro gate: SOUND OFF | Gate closes, hero visible | As expected | ✅ Pass | navigation.spec |
| T02 | Intro gate: Escape key | Gate closes | As expected | ✅ Pass | navigation.spec |
| T03 | Home loads cleanly | No console errors, no failed or 4xx requests | 0 errors | ✅ Pass | navigation.spec |
| T04 | Volume tabs | URL becomes `#/beyond`, `#/games`; correct page | As expected | ✅ Pass | navigation.spec |
| T05 | Refresh on nested route | Same page after reload, HTTP 200 | As expected | ✅ Pass | navigation.spec |
| T06 | Browser back/forward | Moves between volumes | As expected | ✅ Pass | navigation.spec |
| T07 | Chapter menu cross-volume jump | Jumps to Leadership on Vol 2 | As expected | ✅ Pass | navigation.spec |
| T08 | Chapter bar Next | Counter → chapter 2 "About" | As expected | ✅ Pass | navigation.spec |
| T09 | Résumé download | 200, `application/pdf`, real `%PDF` file | As expected | ✅ Pass | portfolio.spec |
| T10 | All internal links/images (Vol 1 + 2) | Every same-site URL returns 200 | All 200 | ✅ Pass | portfolio.spec |
| T11 | External links | All `target=_blank` have `rel=noopener`; LinkedIn correct | As expected | ✅ Pass | portfolio.spec |
| T12 | GitHub repo links | Every repo URL returns 200 | All 200 | ✅ Pass | portfolio.spec |
| T13 | Contact form validation | Empty / too-short message blocked; valid passes | As expected | ✅ Pass | portfolio.spec |
| T14 | Mailto injection | CR/LF and `&` encoded; only subject + body params | As expected | ✅ Pass | portfolio.spec |
| T15 | Copy email | Clipboard holds the address | As expected | ✅ Pass | portfolio.spec (Chromium only) |
| T16 | Fraud dashboard slider | Threshold 0.55 → $284,525, "lowest" label | As expected | ✅ Pass | portfolio.spec |
| T17 | Retail dashboard tab | £16.65M tile + charts render | As expected | ✅ Pass | portfolio.spec |
| T18 | Live dashboards (3) | 200, doctype + mobile viewport | As expected (after BUG-04 fix) | ✅ Pass | portfolio.spec |
| T19 | Certificates slider | Next, thumbnail jump, full-size dialog, close | As expected | ✅ Pass | portfolio.spec |
| T20 | Catch-the-Fraud game | Hitting a fraud coin scores | As expected | ✅ Pass | portfolio.spec |
| T21 | Photo galaxy / strip | Opens IEEE Day photo dialog, closes | As expected (after BUG-07 fix) | ✅ Pass | portfolio.spec |
| T22 | Pingu hide/show | Hidden state survives reload | As expected | ✅ Pass | portfolio.spec |
| T23 | Analytics off by default | No Google requests, no `gtag` | As expected | ✅ Pass | portfolio.spec |
| T24 | Data Crush valid swap | Score > 0, moves 25 → 24 | As expected | ✅ Pass | games.spec |
| T25 | Data Crush invalid swap | Swap undone, no move used | As expected | ✅ Pass | games.spec |
| T26 | 2048 arrows | Board changes, tiles added | As expected | ✅ Pass | games.spec |
| T27 | Memory match | Two flips = 1 move | As expected | ✅ Pass | games.spec |
| T28 | Keyboard sprint | Correct word → 100% accuracy | As expected | ✅ Pass | games.spec |
| T29 | No sideways overflow ×9 widths | 320 / 375 / 390 / 430 / 768 / 1024 / 1280 / 1440 / 1920 px, all 3 volumes | None (after BUG-08 fix) | ✅ Pass | responsive-a11y.spec |
| T30 | Phone tap targets ≥ 40px | Header and chapter-bar controls | As expected (after BUG-06 fix) | ✅ Pass | responsive-a11y.spec |
| T31 | axe WCAG 2.1 AA ×3 pages | No serious or critical violations | 0 (after BUG-02/09 fixes) | ✅ Pass | responsive-a11y.spec |
| T32 | Keyboard focus | Tab reaches résumé link, visible outline | As expected | ✅ Pass | responsive-a11y.spec |
| T33 | Reduced motion | Reveal content fully visible | As expected | ✅ Pass | responsive-a11y.spec |
| T34 | GA4 with dummy ID (manual script) | `page_view`, `resume_download`, `game_open` fire; nothing under Do Not Track | As expected | ✅ Pass | manual run |
| T35 | Clean `npm ci` + build | Succeeds, no local paths in `dist` | 6.4 MB, 0 local paths | ✅ Pass | manual run |

Totals: **68 passed · 0 failed · 0 flaky** over 2 full runs. 16 tests are skipped on the phone project by
design (viewport sweep, axe and network checks run once, on desktop).

## 4. Bugs found
| ID | Sev | Where | Problem | Root cause | Status |
|---|---|---|---|---|---|
| BUG-01 | P2 | `package-lock.json` | 23 audit findings; 1 (lodash, high) shipped to visitors | Old transitive versions | **Fixed** (`npm audit fix`): 0 in production deps; 7 dev-only remain (Tailwind 3) |
| BUG-02 | P2 | Site-wide | ~140 text elements below WCAG AA contrast (terracotta text 2.5:1; faded brown text) | Brand colour too light for text | **Fixed**: text terracotta `#A84B3A`, raised text opacities; decor keeps `#D97B6C` |
| BUG-03 | P2 | Mobile load | Lighthouse mobile performance 56; render-blocking fonts 2.2 s | Font `@import` in CSS, 7 families, oversized JPGs, unused GSAP | **Fixed**: async font `<link>`, Kalam dropped, WebP images, lazy certs, GSAP removed → **82–83** |
| BUG-04 | P3 | Healthcare dashboards | No `<!doctype>` or viewport tag (quirks mode, tiny on phones) | Source files | **Fixed** |
| BUG-05 | P2 | Build config | 671 `code-path="src/…"` attributes leaked into the production bundle | Dev-only plugin enabled for builds | **Fixed**: plugin only runs on the dev server; 0 left |
| BUG-06 | P2 | Header (phone) | Résumé button squeezed to 16 px; tabs 28 px tall | Header row overflow | **Fixed**: short tab labels on phones, 40 px targets |
| BUG-07 | P2 | Photo galaxy (phone) | Overlapping moving cards opened the wrong photo | Orbit too dense below 640 px | **Fixed**: swipe strip on phones, orbit on desktop |
| BUG-08 | P3 | Skills (320 px) | Star doodle 2 px off-screen | Negative offset | **Fixed** |
| BUG-09 | P3 | Marquee, chapter bar, project links, cert tabs, game boards | ARIA misuse (label on a plain div, names not matching visible text, `grid` without rows) | Markup | **Fixed** |
| BUG-10 | P3 | `FraudGame`, `MemoryMatch`, `App`, games `shared.tsx` | 5 lint errors (state set inside effects, global mutation, mixed exports) | Code patterns | **Fixed**: lint 0 errors |
| BUG-11 | P3 | SEO | `robots.txt` missing (the page HTML was served instead) | No file | **Fixed** |
| BUG-12 | P3 | Contact form | No length limits (very long mailto links fail in browsers) | No limits set | **Fixed**: `maxLength` / `minLength`; builder extracted and tested |
| BUG-13 | P2 | `public/Sneha_Juyal_Resume.pdf` | August résumé contradicted the site (IEEE title, clients, fraud numbers) | Content | **Fixed**: new one-page résumé generated from the site's data (`resume/resume.html`) |

## 5. Files changed (this QA pass)
`vite.config.ts` (dev-only plugin) · `eslint.config.js` · `tailwind.config.js` (contrast tokens) · `index.html`
(non-blocking fonts, preload) · `src/index.css` · `src/App.tsx` · `src/main.tsx` · `src/lib/mailto.ts` (new) ·
`src/lib/analytics.ts` (new) · `src/components/{ChapterBar,Marquee,PenguinPet}.tsx` · `src/sections/{Closing,
Certifications,Projects,Skills,FraudGame,PhotoGalaxy,Dashboards,Hero}.tsx` · `src/sections/games/*` ·
`public/dashboards/healthcare/{console,blueprint}.html` · `public/robots.txt` · images → WebP ·
unused images moved to `unused-assets/` (nothing deleted) · `playwright.config.ts` + `tests/*` (new) ·
`.github/workflows/deploy.yml` (GA ID variable) · `.env.example`, `LOOKER_STUDIO.md` (new).

## 6. Automated tests
`npm run test:e2e` builds the production bundle, serves it with `vite preview` and runs 42 specs × 2 projects
in the installed Chrome. Specs: `navigation`, `portfolio`, `games`, `responsive-a11y`.

## 7. Responsive and browser results
- No sideways overflow at any of the 9 widths on all 3 volumes.
- The hero fits above the chapter bar at 1366×768.
- At 1280×720 the stats strip sits partly under the chapter bar (readable).
- **Not tested:** Firefox, WebKit/Safari, real phones. Playwright's Firefox and WebKit builds are not
  installed (about 200 MB download; ask if you want them).

## 8. Accessibility and performance (measured)
| Lighthouse 12 (local preview) | Perf | A11y | Best practices | SEO | FCP | LCP | TBT | CLS |
|---|---|---|---|---|---|---|---|---|
| Mobile, before | 56 | 100 | 100 | 92 | 4.1 s | 7.2 s | 230 ms | 0 |
| Mobile, after (2 runs) | 82–83 | 100 | 100 | 100 | 1.5 s | 3.7–3.9 s | 0 ms | 0.15 |
| Desktop, after | 99 | 100 | 100 | 100 | 0.4 s | 1.0 s | 0 ms | 0.015 |
| **Live (Cloudflare) mobile, 3 runs** | 77–78 | 100 | 100 | 100 | 1.9–2.4 s | 4.3–4.5 s | 10 ms | 0.13–0.15 |
| **Live (Cloudflare) desktop** | 94 | 100 | 100 | 100 | 1.0 s | 1.4 s | 0 ms | 0 |

- **Layout shift (CLS 0.15 on mobile):** caused by fonts swapping in after the page appears. Self-hosting
  the fonts would remove it (P3).
- **Bundle sizes:** main bundle 98 KB gzip; dashboards 113 KB gzip, loaded only when opened; games 6 KB.
- **Caveat:** these are local measurements. Real-world scores depend on the host and CDN.

## 9. Security and privacy
- **Confirmed fine:**
  - No secrets, API keys or tokens in source or bundle.
  - No `dangerouslySetInnerHTML` or `eval` in the app.
  - No `http://` resources.
  - All new-tab links use `noopener`.
  - Mailto input is encoded (tested).
  - Analytics is off by default and honours Do Not Track.
- **Potential risks (not fixed):**
  - **Content-Security-Policy:** not set yet. Security headers (HSTS, nosniff, X-Frame-Options DENY,
    referrer and permissions policy) **are live** via `public/_headers`. A CSP needs care with Google
    Fonts, GA and the dashboard CDNs.
  - **Unpinned CDN scripts:** the AQI dashboard loads `cdn.jsdelivr.net/npm/d3@7` (not version-pinned) and
    Plotly from a CDN without Subresource Integrity. Pin versions and add SRI hashes.
  - **Dashboard `innerHTML`:** the dashboards render their own bundled data with `innerHTML` (not user
    input; AQI upload is disabled).
  - **Dev-only advisories:** 7 remain (Tailwind 3 → PostCSS chain). They affect the build only; the fix
    is the Tailwind 4 major upgrade.
- **Public personal data:**
  - Individual names and signatures on certificates (Delhi Police, IEEE, CrackNonTech) and the ACP nameplate in the handover photo are blurred.
  - Client brand names are kept, as you approved.
  - Still public: the phone number in the résumé and group photos.

## 10. Limitations and untested areas
- **Browsers:** Firefox, WebKit/Safari and real devices.
- **Screen readers:** real NVDA or VoiceOver sessions.
- **Mail apps:** actual mail-client opening for `mailto:`.
- **Hosting:** live HTTPS, caching and headers on the real host.
- **Analytics:** real GA4 data flowing into Looker Studio (needs your GA4 property).
- **Sound:** Web Audio sound playback (needs a human ear).

## 11. Production build status
✅ `npm ci` + `npm run build` succeed from a clean copy. `dist/` is 6.4 MB, with no local file paths and no
dev attributes. Rollback: GitHub Pages keeps every deployment, so re-run the workflow on the previous
commit, or revert the commit.

## 12. Release status: **DEPLOYED (GO)**: https://sneha-juyal.pages.dev
- Deployed to Cloudflare Pages on 17 Oct 2026.
- All 68 end-to-end tests pass against the live URL.
- Headers verified with `curl`; Lighthouse measured live (section 8).
- Rollback: Cloudflare dashboard → Deployments.
