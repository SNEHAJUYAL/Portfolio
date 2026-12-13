# Sneha's Scrapbook: Portfolio

**Live site: https://sneha-juyal.pages.dev**

The portfolio of **Sneha Juyal**: B.Tech ECE (Minor: Machine Learning & Data Analytics) at MSIT, GGSIPU, Delhi, with a 9.01 CGPA, graduating in 2027. It's designed as a scrapbook, with taped notes, pinned cards and lined paper.

## What's inside

| Volume | What you'll find |
| --- | --- |
| **Vol. 1: Work** | Three project case studies (credit-card fraud risk, Smart Log Analyzer, healthcare intelligence), a live fraud cost explorer, internships at Crazibrain Solutions and Delhi Police NCFL, skills, certifications, current case studies, and a contact form |
| **Vol. 2: Beyond** | Leadership (IEEE MSIT Vice Chairperson, placements, HackAVENSIS, IIC), values, a photo galaxy and an original song, *Beyond the Numbers* |
| **Vol. 3: Games** | Small browser games: Data Crush, 2048, Memory Match and Keyboard Sprint |

Also on the site: Pingu, a pettable penguin who reacts as you scroll, and a downloadable one-page résumé.

## Built with

React 19, TypeScript, Vite, Tailwind CSS, Recharts and lucide-react. It's hosted on Cloudflare Pages and tested with Playwright and axe for accessibility.

## Run it locally

```bash
npm install
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run build` | Type-check and build to `dist/` |
| `npm run test:e2e` | Run the 76 Playwright tests on desktop and mobile Chrome |
| `npm run deploy` | Build and publish to Cloudflare Pages |

To edit the site's content (projects, jobs, skills, leadership, certificates and photos), change **`src/data/profile.ts`**. The section components only handle layout.

For optional settings (Google Analytics, a contact-form key and a booking link), see `.env.example`. More detail is in `DEPLOY.md`, `LOOKER_STUDIO.md` and `PORTFOLIO_GUIDE.md`.

## Contact

[LinkedIn](https://www.linkedin.com/in/sneha-juyal) · [GitHub](https://github.com/SNEHAJUYAL) · snehajuyal20@gmail.com

The code is under the Apache 2.0 license. Photos, certificates, the song and the résumé are personal content and are not covered by it.
