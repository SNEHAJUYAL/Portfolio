// Google Analytics 4 — feeds the Looker Studio report (see LOOKER_STUDIO.md).
// Off unless VITE_GA_ID is set at build time; respects Do Not Track; no PII is sent.
type Params = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const GA_ID = import.meta.env.VITE_GA_ID as string | undefined;
const dnt = () => navigator.doNotTrack === '1' || (window as unknown as { doNotTrack?: string }).doNotTrack === '1';
let ready = false;

export const track = (event: string, params: Params = {}) => {
  if (ready) window.gtag?.('event', event, params);
};

const TITLES = { work: 'Vol 1 · Work', beyond: 'Vol 2 · Beyond the Résumé', games: 'Vol 3 · Games' } as const;

const volume = (): keyof typeof TITLES => (location.hash.startsWith('#/beyond') ? 'beyond' : location.hash.startsWith('#/games') ? 'games' : 'work');

const pageView = () =>
  track('page_view', { page_title: TITLES[volume()], page_location: location.href, page_path: `/${volume()}`, volume: volume() });

// Which part of the page an element lives in (section id, or header/nav for global controls).
const where = (el: Element) => el.closest('section[id]')?.id ?? (el.closest('header') ? 'header' : el.closest('[role="dialog"]') ? 'dialog' : 'floating');

// One delegated listener: every link and button click is recorded with its label and section.
const onClick = (e: MouseEvent) => {
  const target = e.target as HTMLElement;
  const btn = target.closest('button, [role="tab"], [role="button"]');
  if (btn && !btn.closest('a')) {
    const label = (btn.getAttribute('aria-label') ?? btn.textContent ?? '').trim().replace(/\s+/g, ' ').slice(0, 60);
    track('ui_click', { label: label || 'button', section: where(btn), volume: volume() });
    return;
  }
  const a = target.closest('a');
  if (!a) return;
  track('link_click', { link_url: a.getAttribute('href') ?? '', section: where(a), volume: volume() });
  const href = a.getAttribute('href') ?? '';
  const label = (a.textContent ?? '').trim().slice(0, 60);
  if (href.endsWith('.pdf')) track('resume_download', { link_url: href });
  else if (href.includes('github.com')) track('github_click', { link_url: href, link_text: label });
  else if (href.includes('linkedin.com')) track('linkedin_click', { link_url: href });
  else if (href.startsWith('/dashboards/')) track('dashboard_open', { link_url: href, link_text: label });
  else if (href.startsWith('mailto:')) track('email_click');
  else if (href.startsWith('http')) track('outbound_click', { link_url: href, link_text: label });
};

// Records each section once per page view when it scrolls into view (how far people get).
const seen = new Set<string>();
let scrollTimer = 0;
const onScroll = () => {
  window.clearTimeout(scrollTimer);
  scrollTimer = window.setTimeout(() => {
    const mid = window.innerHeight * 0.5;
    document.querySelectorAll('section[id]').forEach((sec) => {
      const r = sec.getBoundingClientRect();
      const key = `${volume()}:${sec.id}`;
      if (r.top < mid && r.bottom > mid && !seen.has(key)) {
        seen.add(key);
        track('section_view', { section: sec.id, volume: volume() });
      }
    });
  }, 400);
};

export const initAnalytics = () => {
  if (!GA_ID || ready || dnt() || !/^G-[A-Z0-9]+$/.test(GA_ID)) return;
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // gtag.js expects the raw arguments object.
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag('js', new Date());
  // Hash routes are tracked manually so each volume shows up as its own page.
  window.gtag('config', GA_ID, { send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false });
  ready = true;
  pageView();
  window.addEventListener('hashchange', pageView);
  document.addEventListener('click', onClick, { capture: true });
  window.addEventListener('scroll', onScroll, { passive: true });
};
