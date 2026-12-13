import { useMemo, useState } from 'react';
import { Bar, BarChart, CartesianGrid, Line, LineChart, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { ExternalLink, Github } from 'lucide-react';
import { Reveal, SectionHeader } from '../components/Reveal';
import { Pin, SavePill, Tape } from '../components/Scrap';
import { currentWork, moreProjects } from '../data/profile';
import { track } from '../lib/analytics';

// Numbers below are copied from the outputs of
// github.com/SNEHAJUYAL/Credit-card-fraud-detection (notebook §12 and §14):
// Random Forest on a 113,726-row held-out test set, illustrative costs of
// $500 per missed fraud, $15 per false decline and $5 per manual review.
const thresholds = [
  { t: 0.1, p: 0.995, r: 1, fp: 313, fn: 0, cost: 289010 },
  { t: 0.15, p: 0.998, r: 1, fp: 116, fn: 0, cost: 286055 },
  { t: 0.2, p: 0.999, r: 1, fp: 74, fn: 0, cost: 285425 },
  { t: 0.25, p: 0.999, r: 1, fp: 47, fn: 0, cost: 285020 },
  { t: 0.3, p: 0.999, r: 1, fp: 32, fn: 0, cost: 284795 },
  { t: 0.35, p: 0.999, r: 1, fp: 29, fn: 0, cost: 284750 },
  { t: 0.4, p: 1, r: 1, fp: 26, fn: 0, cost: 284705 },
  { t: 0.45, p: 1, r: 1, fp: 23, fn: 0, cost: 284660 },
  { t: 0.5, p: 1, r: 1, fp: 19, fn: 0, cost: 284600 },
  { t: 0.55, p: 1, r: 1, fp: 14, fn: 0, cost: 284525 },
  { t: 0.6, p: 1, r: 1, fp: 11, fn: 1, cost: 284975 },
  { t: 0.65, p: 1, r: 1, fp: 8, fn: 1, cost: 284930 },
  { t: 0.7, p: 1, r: 1, fp: 7, fn: 3, cost: 285905 },
  { t: 0.75, p: 1, r: 1, fp: 6, fn: 7, cost: 287870 },
  { t: 0.8, p: 1, r: 1, fp: 4, fn: 27, cost: 297740 },
  { t: 0.85, p: 1, r: 0.999, fp: 3, fn: 79, cost: 323465 },
  { t: 0.9, p: 1, r: 0.996, fp: 3, fn: 209, cost: 387815 },
];

const models = [
  { name: 'Logistic Reg.', fp: 1265, fn: 2718 },
  { name: 'Decision Tree', fp: 812, fn: 752 },
  { name: 'Bagging', fp: 50, fn: 7 },
  { name: 'Random Forest', fp: 19, fn: 0 },
  { name: 'XGBoost', fp: 28, fn: 0 },
];

// Validated pair (dataviz validator, light surface): missed fraud vs. false decline.
const C_FN = '#C4614F';
const C_FP = '#2F7DB0';
const INK = '#4A4238';
const GRID = 'rgba(74,66,56,0.12)';

const money = (n: number) => `$${n.toLocaleString('en-US')}`;
// 56,863 fraud cases in the test set: precision/recall recomputed from the error counts for 2-decimal accuracy.
const FRAUD_N = 56863;
const prec = (r: { fp: number; fn: number }) => ((FRAUD_N - r.fn) / (FRAUD_N - r.fn + r.fp)) * 100;
const rec = (r: { fn: number }) => ((FRAUD_N - r.fn) / FRAUD_N) * 100;
const best = thresholds.reduce((a, b) => (b.cost < a.cost ? b : a));

const tipStyle = {
  background: '#fffdf8',
  border: '1px solid rgba(74,66,56,0.15)',
  borderRadius: 8,
  fontFamily: 'DM Sans, sans-serif',
  fontSize: 12,
  color: INK,
};

const FraudDashboard = () => {
  const [i, setI] = useState(8); // default threshold 0.5
  const row = thresholds[i];
  const delta = row.cost - best.cost;
  const tiles = useMemo(
    () => [
      { label: 'Total expected cost', value: money(row.cost), sub: delta === 0 ? 'lowest of all thresholds' : `+${money(delta)} vs. best` },
      { label: 'Missed frauds', value: row.fn.toLocaleString(), sub: `${money(row.fn * 500)} at $500 each`, color: C_FN },
      { label: 'False declines', value: row.fp.toLocaleString(), sub: `${money(row.fp * 15)} at $15 each`, color: C_FP },
      { label: 'Precision · Recall', value: `${prec(row).toFixed(2)}% · ${rec(row).toFixed(2)}%`, sub: 'Random Forest, test set' },
    ],
    [row, delta]
  );

  return (
    <div className="paper-graph rounded-md shadow-polaroid p-4 sm:p-6 relative">
      <Tape kind="yellow" className="-top-3 left-8" rotate={-4} />
      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
        <h3 className="font-marker text-2xl text-coffee">Fraud threshold cost explorer</h3>
        <a href="https://github.com/SNEHAJUYAL/Credit-card-fraud-detection" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm font-sans text-coffee/85 hover:text-terracotta">
          <Github className="w-4 h-4" /> source notebook
        </a>
      </div>
      <p className="font-sans text-sm text-coffee/85 mb-5 max-w-3xl">
        Move the slider to pick where the model starts flagging transactions. Lower thresholds block more honest customers; higher ones let
        fraud through. Costs are the illustrative assumptions from my notebook ($500 per missed fraud, $15 per false decline, $5 per review).
      </p>

      <label className="block mb-5">
        <span className="flex items-center justify-between font-typewriter text-sm text-coffee mb-2">
          <span>Decision threshold</span>
          <b className="text-lg">{row.t.toFixed(2)}</b>
        </span>
        <input
          type="range"
          min={0}
          max={thresholds.length - 1}
          value={i}
          onChange={(e) => setI(Number(e.target.value))}
          className="w-full accent-[#C4614F]"
          aria-valuetext={`Threshold ${row.t.toFixed(2)}, total cost ${money(row.cost)}`}
        />
      </label>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6" aria-live="polite">
        {tiles.map((t) => (
          <div key={t.label} className="bg-white/90 rounded-md p-3 shadow-sm">
            <p className="font-sans text-xs text-coffee/80 flex items-center gap-1.5">
              {t.color && <span className="w-2.5 h-2.5 rounded-sm" style={{ background: t.color }} aria-hidden />}
              {t.label}
            </p>
            <p className="font-sans font-bold text-xl sm:text-2xl text-coffee tabular-nums mt-0.5">{t.value}</p>
            <p className="font-sans text-[11px] text-coffee/80">{t.sub}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <figure className="bg-white/90 rounded-md p-3 font-sans chart-sans">
          <figcaption className="font-sans text-sm font-semibold text-coffee mb-1">Total expected cost by threshold</figcaption>
          <p className="font-sans text-xs text-coffee/80 mb-2">Lowest at {best.t.toFixed(2)} ({money(best.cost)})</p>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={thresholds} margin={{ top: 8, right: 12, left: 4, bottom: 4 }}>
              <CartesianGrid stroke={GRID} vertical={false} />
              <XAxis dataKey="t" tick={{ fontSize: 11, fill: INK }} tickLine={false} axisLine={{ stroke: GRID }} />
              <YAxis
                tick={{ fontSize: 11, fill: INK }}
                tickLine={false}
                axisLine={false}
                width={48}
                domain={[280000, 'auto']}
                tickFormatter={(v: number) => `$${Math.round(v / 1000)}k`}
              />
              <Tooltip
                contentStyle={tipStyle}
                formatter={(v: number) => [money(v), 'Total cost']}
                labelFormatter={(l) => `Threshold ${Number(l).toFixed(2)}`}
              />
              <ReferenceLine x={row.t} stroke={INK} strokeDasharray="4 4" />
              <Line type="monotone" dataKey="cost" stroke={C_FN} strokeWidth={2} dot={{ r: 4, fill: C_FN, stroke: '#fff', strokeWidth: 2 }} activeDot={{ r: 6 }} />
            </LineChart>
          </ResponsiveContainer>
        </figure>

        <figure className="bg-white/90 rounded-md p-3 font-sans chart-sans">
          <figcaption className="font-sans text-sm font-semibold text-coffee mb-1">Errors by model (test set, threshold 0.5)</figcaption>
          <div className="flex items-center gap-4 font-sans text-xs text-coffee/85 mb-2">
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm" style={{ background: C_FN }} />Missed frauds</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm" style={{ background: C_FP }} />False declines</span>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={models} margin={{ top: 8, right: 8, left: 4, bottom: 4 }} barGap={2}>
              <CartesianGrid stroke={GRID} vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 10, fill: INK }} tickLine={false} axisLine={{ stroke: GRID }} interval={0} />
              <YAxis tick={{ fontSize: 11, fill: INK }} tickLine={false} axisLine={false} width={40} />
              <Tooltip contentStyle={tipStyle} cursor={{ fill: 'rgba(74,66,56,0.06)' }} />
              <Bar dataKey="fn" name="Missed frauds" fill={C_FN} radius={[4, 4, 0, 0]} maxBarSize={26} />
              <Bar dataKey="fp" name="False declines" fill={C_FP} radius={[4, 4, 0, 0]} maxBarSize={26} />
            </BarChart>
          </ResponsiveContainer>
        </figure>
      </div>

      <details className="mt-4 font-sans text-sm text-coffee/80">
        <summary className="cursor-pointer text-coffee/85 hover:text-terracotta">View the numbers as a table</summary>
        <div className="overflow-x-auto mt-2">
          <table className="w-full text-xs tabular-nums">
            <thead>
              <tr className="text-left text-coffee/80">
                <th className="py-1 pr-3">Threshold</th>
                <th className="pr-3">Precision</th>
                <th className="pr-3">Recall</th>
                <th className="pr-3">False declines</th>
                <th className="pr-3">Missed frauds</th>
                <th>Total cost</th>
              </tr>
            </thead>
            <tbody>
              {thresholds.map((r) => (
                <tr key={r.t} className={`border-t border-coffee/10 ${r.t === best.t ? 'font-bold' : ''}`}>
                  <td className="py-1 pr-3">{r.t.toFixed(2)}</td>
                  <td className="pr-3">{prec(r).toFixed(2)}%</td>
                  <td className="pr-3">{rec(r).toFixed(2)}%</td>
                  <td className="pr-3">{r.fp}</td>
                  <td className="pr-3">{r.fn}</td>
                  <td>{money(r.cost)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>

      <p className="mt-4 font-handwritten text-lg text-coffee/85">
        Honest caveat: this 2023 Kaggle dataset is exactly 50/50 fraud vs. legitimate, so these near-perfect scores won’t hold on real,
        heavily imbalanced card data — the cost method is the part that transfers.
      </p>
    </div>
  );
};


// ── Retail Customer Intelligence — numbers from github.com/SNEHAJUYAL/Sales
// (notebook/exploratory_analysis, rfm_analysis, cohort_analysis outputs; Online Retail II, Dec 2009 – Dec 2011).
const monthly = [
  ['Dec 09', 663272], ['Jan 10', 531953], ['Feb 10', 489400], ['Mar 10', 635996], ['Apr 10', 560635], ['May 10', 559925],
  ['Jun 10', 571460], ['Jul 10', 562786], ['Aug 10', 587256], ['Sep 10', 781033], ['Oct 10', 964990], ['Nov 10', 1134879],
  ['Dec 10', 859227], ['Jan 11', 475074], ['Feb 11', 436546], ['Mar 11', 579965], ['Apr 11', 426048], ['May 11', 648251],
  ['Jun 11', 608013], ['Jul 11', 574238], ['Aug 11', 616368], ['Sep 11', 931440], ['Oct 11', 974604], ['Nov 11', 1132408],
].map(([m, v]) => ({ m: m as string, v: v as number }));

const segments = [
  { seg: 'Champions', customers: 11.2, revenue: 56.1 },
  { seg: 'Loyal', customers: 23.4, revenue: 22.9 },
  { seg: 'Others', customers: 40.5, revenue: 16.1 },
  { seg: 'At Risk', customers: 24.9, revenue: 4.8 },
];

const countries = [
  { c: 'United Kingdom', v: 13.81 }, { c: 'EIRE', v: 0.579 }, { c: 'Netherlands', v: 0.549 },
  { c: 'Germany', v: 0.418 }, { c: 'France', v: 0.327 }, { c: 'Australia', v: 0.167 },
];

// % of each monthly cohort still buying in months 2–7.
const cohorts: [string, number[]][] = [
  ['Dec 09', [37.5, 34.3, 42.8, 39.2, 39.0, 39.0]],
  ['Jan 10', [21.8, 30.2, 30.5, 27.9, 29.2, 26.6]],
  ['Feb 10', [30.0, 22.6, 30.3, 25.6, 20.9, 21.8]],
  ['Mar 10', [21.8, 25.9, 23.6, 22.9, 20.0, 24.1]],
  ['Apr 10', [23.0, 19.9, 16.2, 18.6, 23.0, 27.1]],
  ['May 10', [19.3, 17.7, 19.3, 18.9, 26.0, 22.0]],
  ['Jun 10', [21.6, 19.7, 20.4, 23.0, 28.3, 13.0]],
  ['Jan 11', [21.1, 21.1, 19.7, 21.1, 15.5, 15.5]],
  ['Mar 11', [24.2, 24.2, 22.5, 22.5, 16.9, 21.9]],
  ['Jun 11', [26.9, 22.2, 27.8, 22.2, 28.7, 10.2]],
];

const SalesDashboard = () => (
  <div className="paper-dots rounded-md shadow-polaroid p-4 sm:p-6 relative">
    <Tape kind="mint" className="-top-3 left-8" rotate={-4} />
    <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
      <h3 className="font-marker text-2xl text-coffee">Retail customer intelligence</h3>
      <a href="https://github.com/SNEHAJUYAL/Sales" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm font-sans text-coffee/85 hover:text-terracotta">
        <Github className="w-4 h-4" /> source notebooks & SQL
      </a>
    </div>
    <p className="font-sans text-sm text-coffee/85 mb-5 max-w-3xl">
      Two years of UK online-retail transactions (Dec 2009 – Dec 2011): who buys, who comes back, and where the money really comes from.
    </p>

    <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 mb-6">
      {[
        { l: 'Revenue', v: '£16.65M', s: 'Dec 2009 – Dec 2011' },
        { l: 'Customers', v: '5,942', s: 'unique IDs' },
        { l: 'Repeat-customer rate', v: '75.4%', s: '4,481 bought twice+' },
        { l: 'Avg order value', v: '£370.98', s: 'per invoice' },
        { l: 'Month-2 retention', v: '25.0%', s: 'avg across cohorts' },
      ].map((t) => (
        <div key={t.l} className="bg-white/90 rounded-md p-3 shadow-sm">
          <p className="font-sans text-xs text-coffee/80">{t.l}</p>
          <p className="font-sans font-bold text-xl sm:text-2xl text-coffee tabular-nums mt-0.5">{t.v}</p>
          <p className="font-sans text-[11px] text-coffee/80">{t.s}</p>
        </div>
      ))}
    </div>

    <div className="grid lg:grid-cols-2 gap-6">
      <figure className="bg-white/90 rounded-md p-3 font-sans chart-sans lg:col-span-2">
        <figcaption className="font-sans text-sm font-semibold text-coffee mb-1">Monthly revenue (£)</figcaption>
        <p className="font-sans text-xs text-coffee/80 mb-2">Peaks every Oct–Nov ahead of Christmas. Dec 2011 left out — data stops on 9 Dec.</p>
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={monthly} margin={{ top: 8, right: 12, left: 4, bottom: 4 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="m" tick={{ fontSize: 10, fill: INK }} tickLine={false} axisLine={{ stroke: GRID }} interval={2} />
            <YAxis tick={{ fontSize: 11, fill: INK }} tickLine={false} axisLine={false} width={48} tickFormatter={(v: number) => `£${(v / 1e6).toFixed(1)}M`} />
            <Tooltip contentStyle={tipStyle} formatter={(v: number) => [`£${v.toLocaleString('en-GB')}`, 'Revenue']} />
            <Line type="monotone" dataKey="v" stroke={C_FN} strokeWidth={2} dot={{ r: 3, fill: C_FN, stroke: '#fff', strokeWidth: 1.5 }} activeDot={{ r: 6 }} />
          </LineChart>
        </ResponsiveContainer>
      </figure>

      <figure className="bg-white/90 rounded-md p-3 font-sans chart-sans">
        <figcaption className="font-sans text-sm font-semibold text-coffee mb-1">RFM segments: share of customers vs. revenue</figcaption>
        <p className="font-sans text-xs text-coffee/80 mb-2">11% of customers (Champions) bring in 56% of revenue.</p>
        <div className="flex items-center gap-4 font-sans text-xs text-coffee/85 mb-2">
          <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm" style={{ background: C_FP }} />% of customers</span>
          <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm" style={{ background: C_FN }} />% of revenue</span>
        </div>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={segments} margin={{ top: 8, right: 8, left: 0, bottom: 4 }} barGap={2}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="seg" tick={{ fontSize: 11, fill: INK }} tickLine={false} axisLine={{ stroke: GRID }} />
            <YAxis tick={{ fontSize: 11, fill: INK }} tickLine={false} axisLine={false} width={36} tickFormatter={(v: number) => `${v}%`} />
            <Tooltip contentStyle={tipStyle} cursor={{ fill: 'rgba(74,66,56,0.06)' }} formatter={(v: number, n: string) => [`${v}%`, n]} />
            <Bar dataKey="customers" name="% of customers" fill={C_FP} radius={[4, 4, 0, 0]} maxBarSize={28} />
            <Bar dataKey="revenue" name="% of revenue" fill={C_FN} radius={[4, 4, 0, 0]} maxBarSize={28} />
          </BarChart>
        </ResponsiveContainer>
      </figure>

      <figure className="bg-white/90 rounded-md p-3 font-sans chart-sans">
        <figcaption className="font-sans text-sm font-semibold text-coffee mb-1">Top countries by revenue (£M)</figcaption>
        <p className="font-sans text-xs text-coffee/80 mb-2">The UK alone is 83% of revenue — a concentration risk worth flagging.</p>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={countries} layout="vertical" margin={{ top: 4, right: 16, left: 8, bottom: 4 }}>
            <CartesianGrid stroke={GRID} horizontal={false} />
            <XAxis type="number" tick={{ fontSize: 11, fill: INK }} tickLine={false} axisLine={false} />
            <YAxis type="category" dataKey="c" tick={{ fontSize: 11, fill: INK }} tickLine={false} axisLine={false} width={96} />
            <Tooltip contentStyle={tipStyle} cursor={{ fill: 'rgba(74,66,56,0.06)' }} formatter={(v: number) => [`£${v}M`, 'Revenue']} />
            <Bar dataKey="v" fill={C_FN} radius={[0, 4, 4, 0]} maxBarSize={18} />
          </BarChart>
        </ResponsiveContainer>
      </figure>

      <figure className="bg-white/90 rounded-md p-3 font-sans lg:col-span-2">
        <figcaption className="font-sans text-sm font-semibold text-coffee mb-1">Cohort retention — % of each month’s new customers still buying</figcaption>
        <p className="font-sans text-xs text-coffee/80 mb-3">The very first cohort (Dec 2009) stays near 40%; later cohorts settle around 20% — early customers were the most loyal.</p>
        <div className="overflow-x-auto">
          <table className="w-full text-xs tabular-nums border-separate" style={{ borderSpacing: 2 }}>
            <thead>
              <tr className="text-coffee/80">
                <th className="text-left font-normal pr-2">Cohort</th>
                {[2, 3, 4, 5, 6, 7].map((m) => (
                  <th key={m} className="font-normal">Month {m}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {cohorts.map(([c, vals]) => (
                <tr key={c}>
                  <td className="pr-2 text-coffee/80 whitespace-nowrap">{c}</td>
                  {vals.map((v, k) => (
                    <td
                      key={k}
                      title={`${c}, month ${k + 2}: ${v}%`}
                      className="text-center py-1.5 rounded-sm"
                      style={{ background: `rgba(196,97,79,${0.08 + (v / 45) * 0.85})`, color: v > 30 ? '#fff' : INK }}
                    >
                      {v.toFixed(0)}%
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </figure>
    </div>
  </div>
);

const DashboardTabs = () => {
  const [tab, setTab] = useState<'fraud' | 'sales'>('fraud');
  return (
    <div>
      <div role="tablist" aria-label="Dashboards" className="flex flex-wrap gap-2 mb-6 justify-center">
        {([
          ['fraud', '💳 Fraud cost explorer'],
          ['sales', '🛒 Retail customer intelligence'],
        ] as const).map(([id, label]) => (
          <button
            key={id}
            role="tab"
            aria-selected={tab === id}
            onClick={() => {
              setTab(id);
              track('dashboard_tab', { dashboard: id });
            }}
            className={`px-4 py-2 rounded-full font-sans text-sm shadow-sticky ${tab === id ? 'bg-coffee text-cream' : 'bg-white text-coffee hover:text-terracotta'}`}
          >
            {label}
          </button>
        ))}
      </div>
      {tab === 'fraud' ? <FraudDashboard /> : <SalesDashboard />}
    </div>
  );
};

const liveDashboards = [
  {
    title: 'Healthcare Intelligence Console',
    note: '11 tabs over 54,860 cleaned admissions: hospitals, billing, insurance, doctors, a 9-model ML comparison and a reality-check tab.',
    href: '/dashboards/healthcare/console.html',
    repo: 'https://github.com/SNEHAJUYAL/Healthcare-Intelligence-Platform',
    paper: 'bg-sticky-pink',
    tape: 'mint' as const,
  },
  {
    title: 'Healthcare Intelligence Blueprint',
    note: '12-page architecture document: pipeline, star schema, module cards, dashboard wireframes and recommendations.',
    href: '/dashboards/healthcare/blueprint.html',
    repo: 'https://github.com/SNEHAJUYAL/Healthcare-Intelligence-Platform',
    paper: 'paper-lined',
    tape: 'pink' as const,
  },
  {
    title: 'Delhi AQI Intelligence Dashboard',
    note: 'Daily and hourly AQI for 2025–26, an ML near-term forecast and plain-language health advice.',
    href: '/dashboards/aqi/index.html',
    repo: 'https://github.com/SNEHAJUYAL/AQI-index-',
    paper: 'bg-sticky-blue',
    tape: 'yellow' as const,
  },
];

export const Dashboards = () => (
  <section id="dashboards" className="section-container !min-h-0 relative">
    <SectionHeader
      eyebrow="Live, not screenshots"
      eyebrowClass="bg-sticky-green text-coffee"
      title="Dashboards you can play with"
      intro="Real outputs from my repos — open them, click around, check the numbers."
    />

    <Reveal className="max-w-6xl 2xl:max-w-7xl mx-auto mb-12">
      <DashboardTabs />
    </Reveal>

    <div className="max-w-6xl 2xl:max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {liveDashboards.map((d, k) => (
        <Reveal key={d.title} delay={k * 90}>
          <article className={`pin-card ${d.paper} p-5 pt-7 shadow-sticky h-full flex flex-col`} style={{ transform: `rotate(${[-1, 0.8, -0.6][k]}deg)` }}>
            <SavePill />
            <a href={d.href} target="_blank" rel="noopener" className="absolute inset-0 z-[1]" aria-label={`Open ${d.title}`} />
            <Tape kind={d.tape} className="-top-3 left-1/2 -translate-x-1/2" rotate={k % 2 ? 4 : -4} />
            <h3 className="font-marker text-xl text-coffee">{d.title}</h3>
            <p className="font-sans text-sm text-coffee/80 mt-2 flex-1">{d.note}</p>
            <div className="relative z-[2] flex flex-wrap gap-2 mt-4">
              <a href={d.href} target="_blank" rel="noopener" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-coffee text-cream text-sm font-sans hover:bg-coffee/85">
                <ExternalLink className="w-3.5 h-3.5" /> Open live
              </a>
              <a href={d.repo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/80 text-coffee text-sm font-sans hover:text-terracotta">
                <Github className="w-3.5 h-3.5" /> Repo
              </a>
            </div>
          </article>
        </Reveal>
      ))}
    </div>

    {/* Case studies in progress */}
    <div className="max-w-6xl 2xl:max-w-7xl mx-auto mt-20">
      <p className="text-center font-handwritten text-3xl text-coffee mb-10">On my desk right now 🛠️</p>
      <div className="grid md:grid-cols-2 gap-8">
        {currentWork.map((w, k) => (
          <Reveal key={w.title} delay={k * 80}>
            <article className={`pin-card ${w.paper} relative p-6 pt-8 shadow-sticky h-full`} style={{ transform: `rotate(${k % 2 ? 0.8 : -0.8}deg)` }}>
              <Pin className="absolute -top-5 left-1/2 -translate-x-1/2" color={k % 2 ? '#8FB8A8' : '#D97B6C'} />
              <p className="font-typewriter text-[11px] tracking-widest uppercase text-terracotta">In progress · since {w.since}</p>
              <h3 className="font-marker text-xl text-coffee leading-tight mt-1">{w.title}</h3>
              <p className="font-sans text-sm text-coffee/85 mt-3 leading-relaxed">{w.note}</p>
              <ul className="mt-3 space-y-1 font-sans text-sm text-coffee/85">
                {w.plan.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="text-terracotta" aria-hidden>☐</span> {item}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-1 mt-4">
                {w.tags.map((t) => (
                  <span key={t} className="px-2 py-0.5 bg-white/75 rounded-full text-[11px] font-typewriter text-coffee">
                    {t}
                  </span>
                ))}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </div>

    {/* More projects */}
    <div className="max-w-6xl 2xl:max-w-7xl mx-auto mt-20">
      <p className="text-center font-handwritten text-3xl text-coffee mb-10">More things I’ve built 📌</p>
      <div className="masonry columns-1 sm:columns-2 lg:columns-4">
        {moreProjects.map((m, k) => (
          <Reveal key={m.title} delay={(k % 4) * 80}>
            <article className={`pin-card ${m.paper} p-5 pt-7 shadow-sticky`} style={{ transform: `rotate(${[-1.2, 1, -0.6, 1.3][k % 4]}deg)` }}>
              <SavePill />
              <a href={('live' in m && m.live) || m.href} target="_blank" rel="noopener noreferrer" className="absolute inset-0 z-[1]" aria-label={`Open ${m.title}`} />
              <Pin className="absolute -top-5 left-1/2 -translate-x-1/2" color={['#D97B6C', '#8FB8A8', '#E8B84A', '#2F7DB0'][k % 4]} />
              <h3 className="font-marker text-lg text-coffee leading-tight">{m.title}</h3>
              <p className="font-sans text-sm text-coffee/80 mt-2">{m.note}</p>
              <div className="flex flex-wrap gap-1 mt-3">
                {m.tags.map((t) => (
                  <span key={t} className="px-2 py-0.5 bg-white/75 rounded-full text-[11px] font-typewriter text-coffee">
                    {t}
                  </span>
                ))}
              </div>
              <div className="relative z-[2] flex flex-wrap gap-3 mt-4 font-sans text-sm">
                <a href={m.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-coffee hover:text-terracotta underline decoration-dotted">
                  {m.href.includes('github.com') ? <Github className="w-3.5 h-3.5" /> : <ExternalLink className="w-3.5 h-3.5" />}
                  {m.href.includes('github.com') ? 'Repo' : 'Visit'}
                </a>
                {'live' in m && m.live && (
                  <a href={m.live} target="_blank" rel="noopener" className="inline-flex items-center gap-1 text-coffee hover:text-terracotta underline decoration-dotted">
                    <ExternalLink className="w-3.5 h-3.5" /> Live dashboard
                  </a>
                )}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);
