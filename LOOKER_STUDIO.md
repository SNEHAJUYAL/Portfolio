# Portfolio analytics in Data Studio (formerly Looker Studio)

Looker Studio can't read a website directly — it reads **Google Analytics 4 (GA4)**.
The site already sends GA4 events; you only need to switch it on and connect the report.

## 1. Create the GA4 property (5 min, your Google account)
1. analytics.google.com → Admin → **Create property** → name it "Sneha Portfolio", time zone India.
2. Add a **Web** data stream with your site URL (e.g. `https://snehajuyal.tech`).
3. Copy the **Measurement ID** (`G-XXXXXXXXXX`). It is public, not a secret.

## 2. Switch analytics on — ✅ done (GA4 property "Sneha Portfolio", Measurement ID `G-689D19543T`, set in `.env.production.local`, deployed 18 Oct 2026)
- **GitHub Pages deploy:** repo → Settings → Secrets and variables → Actions → **Variables** →
  New variable `VITE_GA_ID` = your `G-…` ID. The workflow passes it into the build.
- **Local build:** copy `.env.example` to `.env.production.local` and fill in the ID.
Without an ID nothing is loaded and no data leaves the visitor's browser. Visitors with
"Do Not Track" enabled are never counted. Google Signals and ad personalisation are off.

## 3. Register the custom fields (GA4 → Admin → Custom definitions → Create custom dimension, scope *Event*)
| Dimension name | Event parameter |
|---|---|
| Volume | `volume` |
| Game | `game` |
| Dashboard | `dashboard` |
| Chapter | `chapter` |
| Section | `section` |
| Click label | `label` |
| Link URL | `link_url` |

## 4. Build the Looker Studio report
lookerstudio.google.com → **Create → Report → Google Analytics** → pick the property. Suggested pages:

| Page | Charts | Fields |
|---|---|---|
| **Overview** | Scorecards; time series | Active users, Sessions, Avg engagement time, Event count by Date |
| **Recruiter signals** | Scorecards + table | Event count where Event name = `resume_download`, `linkedin_click`, `github_click`, `email_click`, `contact_submit`, `copy_email` |
| **What they explore** | Bar charts | Views by Page path (`/work`, `/beyond`, `/games`); `dashboard_open` + `dashboard_tab` by Dashboard; `github_click` by Link URL |
| **Where they come from** | Geo map, table | Country, City, Session source / medium, Device category |
| **Where they click** | Table + bar chart | Event `ui_click` & `link_click` by **Click label** / **Link URL** and **Section** |
| **How far they get** | Bar chart (funnel order) | Event `section_view` by **Section**: hero → about → projects → dashboards → experience → skills → certifications → contact |
| **Fun** | Bar chart | `game_open` by Game; `song_play`; `chapter_jump` by Chapter |

Tip: add a **Date range control** and a **Device category** filter at the top of every page.

## Events the site sends
| Event | When | Parameters |
|---|---|---|
| `page_view` | Load and every volume switch | `page_path`, `page_title`, `volume` |
| `resume_download` | Résumé PDF clicked | `link_url` |
| `github_click` / `linkedin_click` / `outbound_click` | External link clicked | `link_url`, `link_text` |
| `dashboard_open` | A live dashboard opened | `link_url`, `link_text` |
| `dashboard_tab` | Fraud / Retail tab switched | `dashboard` |
| `email_click`, `copy_email`, `contact_submit` | Contact actions (no message content is sent) | — |
| `game_open` | A game started or selected | `game` |
| `chapter_jump` | Chapter menu / Prev / Next used | `chapter`, `volume` |
| `ui_click` | **Any button or tab** clicked | `label` (e.g. "Play Beyond the Numbers"), `section`, `volume` |
| `link_click` | **Any link** clicked | `link_url`, `section`, `volume` |
| `section_view` | A section scrolled into view (once per visit) | `section`, `volume` |
| `song_play`, `song_like` | Song started / liked | `song` |
