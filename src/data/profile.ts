// Single source of truth for everything the portfolio says about Sneha.
// Edit text here — the sections only handle layout.

export const profile = {
  name: 'Sneha Juyal',
  firstName: 'Sneha',
  headline: 'I turn messy operational data into decisions — and lead the people who act on them.',
  pitch:
    'At Delhi Police’s cyber-forensics lab I built a log-analysis tool that cut a 62,796-row run from hours to 95.8 seconds. At Crazibrain I wrote requirements, ran UAT and reconciled KPIs for client platforms such as the Britannia Nutrition Foundation. Now I’m building credit-risk and product-growth case studies — alongside leading a 200+ member IEEE branch.',
  location: 'New Delhi, India',
  availability: 'Open to 2027 roles & internships',
  email: 'snehajuyal20@gmail.com',
  github: 'https://github.com/SNEHAJUYAL',
  linkedin: 'https://www.linkedin.com/in/sneha-juyal',
  resume: '/Sneha_Juyal_Resume.pdf',
  photo: '/images/sneha-cutout.webp',
  education: {
    degree: 'B.Tech, Electronics & Communication Engineering (Minor: Machine Learning & Data Analytics)',
    school: 'Maharaja Surajmal Institute of Technology (MSIT), GGSIPU, Delhi',
    years: '2023 – 2027',
    cgpa: '9.01 / 10',
  },
};

export const quickStats = [
  { value: '9.01', label: 'CGPA at MSIT' },
  { value: '95.8s', label: 'Log scoring (was hours)' },
  { value: '2×', label: 'Hackathon finalist' },
  { value: '1,253', label: 'Hackathon registrations I led' },
];

export interface Project {
  id: string;
  number: string;
  title: string;
  tagline: string;
  domain: string;
  problem: string;
  built: string[];
  results: { value: string; label: string }[];
  stack: string[];
  learned: string;
  whyItMatters: string;
  github?: string;
  live?: { href: string; label: string };
  privateNote?: string;
  accent: string; // tailwind bg class for the chapter badge
}

export const projects: Project[] = [
  {
    id: 'fraud',
    number: '01',
    title: 'Credit Card Fraud Risk Analytics',
    tagline: 'Not just “is it fraud?” — what does each mistake cost?',
    domain: 'FinTech · ML · Decision analytics',
    problem:
      'A fraud model is only useful if it fits how a bank actually works. A missed fraud and a wrongly blocked customer cost very different amounts — so the real question is not “which model is most accurate?” but “which threshold costs the business least?”',
    built: [
      'Audited the Kaggle 2023 dataset (568,630 transactions) first — and found it is exactly 50/50 fraud vs. legitimate with a near-uniform Amount, so I flagged that real-world performance would be far lower.',
      'Compared five models — Logistic Regression, Decision Tree, Bagging, Random Forest and XGBoost — on precision, recall, F1, ROC-AUC and PR-AUC, with SHAP to explain what drives each prediction.',
      'Built a configurable cost-of-fraud framework (missed fraud vs. false decline vs. review cost) and swept the decision threshold to find the cheapest operating point.',
      'Turned scores into Low / Medium / High / Critical risk bands and an operational review workflow with business recommendations.',
    ],
    results: [
      { value: '568K', label: 'Transactions analysed' },
      { value: '5', label: 'Models compared' },
      { value: '0.55', label: 'Cost-optimal threshold' },
    ],
    stack: ['Python', 'Pandas', 'Scikit-learn', 'XGBoost', 'SHAP', 'Matplotlib'],
    learned:
      'A 99.9% score can be a warning sign, not a win. Checking the data before trusting the model — and saying so openly — is what makes an analysis credible.',
    whyItMatters: 'Shows I connect ML output to money and operations, and that I question results instead of overselling them.',
    github: 'https://github.com/SNEHAJUYAL/Credit-card-fraud-detection',
    live: { href: '#dashboards', label: 'Try the cost explorer' },
    accent: 'bg-sticky-green',
  },
  {
    id: 'log-analyzer',
    number: '02',
    title: 'Smart Log Analyzer',
    tagline: 'A forensic tool I built at Delhi Police’s cyber-forensics lab.',
    domain: 'Cybersecurity · ML',
    problem:
      'Investigators at the National Cyber Forensic Laboratory were digging through huge firewall logs — every vendor in its own format — by hand. The data was too sensitive to upload anywhere, and scoring it for suspicious activity took hours.',
    built: [
      'Built a browser-based tool in Next.js, TypeScript and DuckDB-WASM that runs entirely on the analyst’s machine — nothing is uploaded.',
      'Wrote parsers that turn FortiGate, Palo Alto, Cisco ASA, pfSense and other firewall logs into one SQL workspace with dashboards.',
      'Scored log events with Isolation Forest and Random Forest models to surface anomalies worth investigating.',
      'Batched the scoring pipeline: a 62,796-row run dropped from hours to 95.8 seconds with identical results.',
    ],
    results: [
      { value: '95.8s', label: '62,796-row run (was hours)' },
      { value: '4+', label: 'Firewall log formats' },
      { value: '0', label: 'Bytes uploaded' },
    ],
    stack: ['Next.js', 'TypeScript', 'DuckDB-WASM', 'SQL', 'Isolation Forest', 'Random Forest'],
    learned:
      'The best tool is the one people will actually use. Talking to the investigators first — and designing around privacy — mattered more than any clever algorithm.',
    whyItMatters: 'Shows I can understand a sensitive real-world workflow, engineer for performance, and ship something people use.',
    privateNote: 'Code is private — built for the National Cyber Forensic Laboratory.',
    accent: 'bg-sticky-blue',
  },
  {
    id: 'healthcare',
    number: '03',
    title: 'Healthcare Intelligence Platform',
    tagline: 'From 55,500 patient records to an executive dashboard.',
    domain: 'Healthcare · Data Analytics',
    problem:
      'Hospital data on patients, doctors, billing and insurance usually lives in disconnected tables. Leaders want simple answers — where is money going, which hospitals and insurers stand out, who is at risk — and nobody has joined it up.',
    built: [
      'Cleaned 55,500 patient records down to 54,860 trustworthy rows — duplicates, bad values and inconsistent categories fixed.',
      'Designed a star-schema data model and engineered 21 features across 8 analysis modules: demographics, hospitals, billing, insurance and doctors.',
      'Built a Tableau executive dashboard with written business recommendations, not just charts.',
      'Trained a tuned Random Forest that beats the 33.3% baseline (43.2% test accuracy) — and documented honestly why the data limits prediction.',
    ],
    results: [
      { value: '55.5K', label: 'Patient records' },
      { value: '21', label: 'Engineered features' },
      { value: '8', label: 'Analysis modules' },
    ],
    stack: ['Python', 'Pandas', 'SQL', 'Star schema', 'Scikit-learn', 'Tableau'],
    learned:
      'Most of analytics is the unglamorous 80% — cleaning, modelling and questioning the data. Being honest about what the data can’t tell you is part of the job.',
    whyItMatters: 'Shows end-to-end analytics: data modelling, feature engineering, BI dashboards and clear recommendations.',
    github: 'https://github.com/SNEHAJUYAL/Healthcare-Intelligence-Platform',
    live: { href: '/dashboards/healthcare/console.html', label: 'Open live dashboard' },
    accent: 'bg-sticky-pink',
  },
];

export interface Job {
  role: string;
  org: string;
  place: string;
  period: string;
  current?: boolean;
  logo?: string;
  photo?: { src: string; caption: string };
  highlights?: { value: string; label: string }[];
  points: string[];
}

export const jobs: Job[] = [
  {
    role: 'Business Analyst Intern',
    org: 'Crazibrain Solutions Pvt. Ltd.',
    place: 'Noida',
    period: 'Jul 2026 – Nov 2026',
    logo: '/logos/crazibrain.png',
    highlights: [
      { value: 'BRD/FRD', label: 'requirements' },
      { value: 'UAT', label: 'app · APIs · admin portal' },
      { value: '3', label: 'client programmes' },
    ],
    points: [
      'Documented requirements (BRD/FRD, user stories, acceptance criteria) with product managers, developers and client stakeholders for the Britannia Nutrition Foundation platform — registration, attendance and reporting.',
      'Ran functional, system and user acceptance testing across the mobile app, APIs and admin portal; wrote defect reports and the Admin Portal UAT & Live Alignment Document.',
      'Validated dashboard KPIs through data reconciliation, and prepared recurring SLM-wise coupon reports from Bizom sales data for Mankind’s retailer programme.',
      'Built the distributor / sales-hierarchy data-collection template for Mars Wrigley (Effem India) onboarding.',
    ],
  },
  {
    role: 'Summer Intern · Cyber Forensics',
    org: 'National Cyber Forensic Laboratory, IFSO — Delhi Police',
    place: 'New Delhi',
    period: 'May 2025 – Jul 2025',
    logo: '/logos/delhi-police.png',
    photo: { src: '/photos/delhi-police-certificate.webp', caption: 'Receiving my certificate from the ACP, IFSO' },
    highlights: [
      { value: '95.8s', label: 'was hours' },
      { value: '4+', label: 'firewall formats' },
      { value: '10 wks', label: 'Special Cell' },
    ],
    points: [
      'Built Smart Log Analyzer — a browser-based tool (Next.js, TypeScript, DuckDB-WASM) that parses FortiGate, Palo Alto, Cisco ASA, pfSense and other firewall logs into a SQL workspace with dashboards.',
      'Scored logs with Isolation Forest and Random Forest models; batching cut a 62,796-row run from hours to 95.8 seconds with identical results.',
      'Built a Python parser that turns large blockchain .dat files into structured tables for investigators, and decrypted APFS drives.',
    ],
  },
];

export interface SkillGroup {
  title: string;
  emoji: string;
  color: string;
  skills: string[];
  story: string;
  proof: string;
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'Working with Data',
    emoji: '📊',
    color: 'bg-sticky-yellow',
    skills: ['Python', 'Pandas', 'NumPy', 'SQL', 'PostgreSQL', 'Advanced Excel', 'Google Sheets', 'Data reconciliation'],
    story:
      'My core craft. I clean, join and question data until it tells the truth — then I explain it in plain language.',
    proof: 'KPI reconciliation for client dashboards at Crazibrain; recurring Bizom sales reports for Mankind’s retailer programme; LeetCode SQL 50 done.',
  },
  {
    title: 'Machine Learning',
    emoji: '🤖',
    color: 'bg-sticky-green',
    skills: ['Scikit-learn', 'Classification', 'Random Forest', 'Isolation Forest', 'Anomaly detection', 'Model evaluation'],
    story:
      'I pick simple, explainable models first and judge them by the metric the business actually cares about.',
    proof: 'Five fraud models compared on 568,630 transactions with a cost-optimal threshold; anomaly scoring of firewall logs at Delhi Police NCFL.',
  },
  {
    title: 'Visualisation & BI',
    emoji: '📈',
    color: 'bg-sticky-blue',
    skills: ['Power BI', 'Tableau', 'Advanced Excel', 'Matplotlib', 'Seaborn', 'KPI dashboards'],
    story:
      'A number nobody understands is a number nobody uses. I design dashboards that non-technical people read without me.',
    proof: 'Executive dashboard over 55.5K patient records; Power BI dashboards in my credit-risk and marketplace case studies.',
  },
  {
    title: 'Business & Product',
    emoji: '🧭',
    color: 'bg-sticky-pink',
    skills: ['BRD / FRD', 'PRD', 'User stories', 'Acceptance criteria', 'UAT', 'A/B test design', 'Stakeholder management'],
    story:
      'I sit between the people who need something and the people who build it — and make sure both mean the same thing.',
    proof: 'BNF platform requirements & UAT; Mars Wrigley onboarding template; A/B test designs in my current case studies.',
  },
  {
    title: 'Software Engineering',
    emoji: '💻',
    color: 'bg-sticky-yellow',
    skills: ['TypeScript', 'React / Next.js', 'DuckDB-WASM', 'FastAPI', 'Git & GitHub'],
    story:
      'I can build the tool, not just the analysis — so my insights reach users as working products.',
    proof: 'Shipped Smart Log Analyzer, used inside Delhi Police’s cyber-forensics lab.',
  },
  {
    title: 'People Skills',
    emoji: '🤝',
    color: 'bg-sticky-green',
    skills: ['Leadership', 'Public speaking', 'Mentoring', 'Event operations', 'Cross-team coordination'],
    story:
      'I was Vice Chairperson of a 200+ member IEEE branch, led a hackathon with 1,253 registrations and co-headed placements for 350–400+ students.',
    proof: 'See the leadership page →',
  },
];

export interface Role {
  title: string;
  org: string;
  period: string;
  impact: string;
  detail: string;
  stat?: { value: string; label: string };
  link?: { href: string; label: string };
  photo?: { src: string; caption: string };
  emoji: string;
  color: string;
}

export const leadership: Role[] = [
  {
    title: 'Vice Chairperson',
    org: 'IEEE MSIT Student Branch',
    period: 'Feb 2026 – Dec 2026',
    impact: 'Oversaw 4 affinity chapters and 200+ members.',
    detail:
      'I oversaw the branch’s four affinity chapters — WIE, CS, RAS and PES — and tracked events, volunteers and membership growth in Excel and Tableau. Before this I was Treasurer of IEEE WIE MSIT (2025), running budgets, expense tracking and fund allocation; that work earned the IEEE Delhi Section Student Volunteer Award 2025.',
    stat: { value: '200+', label: 'members' },
    photo: { src: '/photos/ieee-day-2026-b.webp', caption: 'IEEE Day 2026 — our branch' },
    emoji: '⚡',
    color: 'bg-sticky-blue',
  },
  {
    title: 'Co-Head, Placement Coordinator',
    org: 'MSIT Training & Placement Cell',
    period: 'Oct 2025 – Dec 2026',
    impact: 'Placement operations for 350–400+ students.',
    detail:
      'I liaised between recruiters, faculty and students on placement drives and built the placement trackers that kept everyone informed. It taught me exactly how recruiters think.',
    stat: { value: '350–400+', label: 'students' },
    emoji: '🎯',
    color: 'bg-sticky-green',
  },
  {
    title: 'Chief Organiser',
    org: 'AVENSIS tech fest · HackAVENSIS',
    period: 'Feb 2026',
    impact: 'Ran a 24-hour national hackathon end-to-end.',
    detail:
      'From sponsors and judges to logistics, registrations and the 3 a.m. problems nobody plans for — I owned the whole event and kept a large volunteer team moving in one direction, down to 45 finalist teams.',
    stat: { value: '1,253', label: 'registrations' },
    link: { href: 'https://avensis.tech', label: 'avensis.tech — the site I made' },
    emoji: '🚀',
    color: 'bg-sticky-pink',
  },
  {
    title: 'Jury Member',
    org: 'Prompt Wars · IEEE Day Hackathon',
    period: '15 Oct 2026',
    impact: 'Judged student teams on IEEE Day.',
    detail:
      'Invited to sit on the jury for Prompt Wars — evaluating how teams used AI prompting to solve real problems, and giving them feedback on product thinking and presentation.',
    emoji: '⚖️',
    color: 'bg-sticky-yellow',
  },
  {
    title: 'Vice President → Advisor',
    org: 'Institution’s Innovation Council (IIC), MSIT',
    period: 'Aug 2025 – Dec 2026',
    impact: 'Ran the internal Smart India Hackathon 2025 round and mentored campus startups.',
    detail:
      'Vice President until Aug 2026, then Advisor. I ran MSIT’s internal Smart India Hackathon 2025 round for 110+ teams and mentored 15+ startups on the YUKTI innovation portal.',
    stat: { value: '110+', label: 'SIH teams' },
    emoji: '💡',
    color: 'bg-sticky-yellow',
  },
];

export const achievements = [
  { title: 'Hackathon Finalist', detail: 'Microsoft TechJam and HackSmart (BatterySmart), among 2,000+ participants' },
  { title: 'Published — NCI TIDE 2025', detail: '“Social Media Forensic Extractor” (my Microsoft TechJam finalist project)' },
  { title: 'IEEE Delhi Section Student Volunteer Award', detail: '2025' },
  { title: '9.01 CGPA', detail: 'B.Tech ECE, Minor in ML & Data Analytics, MSIT' },
  { title: 'LeetCode SQL 50', detail: 'Completed' },
  { title: 'Jury, Prompt Wars', detail: 'IEEE Day Hackathon, Oct 2026' },
];

export const values = [
  {
    title: 'I own the outcome, not just the task',
    body: 'Whether it is a dashboard or a 24-hour hackathon, I stay until the thing actually works for the people using it.',
    emoji: '🧩',
  },
  {
    title: 'I make the complex simple',
    body: 'I translate between engineers, analysts, police officers and students. Clear communication is my favourite tool.',
    emoji: '🗣️',
  },
  {
    title: 'I learn fast and out loud',
    body: 'Electronics, data, product, events — I pick up whatever the problem needs, and share what I learn along the way.',
    emoji: '📚',
  },
  {
    title: 'I lift people up',
    body: 'Mentoring 200+ IEEE members taught me that a team grows fastest when everyone feels trusted to try.',
    emoji: '🌱',
  },
];

export const roots = [
  { place: 'Bhopal', note: 'Where school began — 10th grade, 89.2%' },
  { place: 'Kotdwara, Uttarakhand', note: 'The hills, PCM — 12th grade, 90.8%' },
  { place: 'New Delhi', note: 'Engineering, internships and leadership' },
];

export interface Certificate {
  title: string;
  issuer: string;
  date: string;
  image: string;
  note: string;
}

// Shown in the sliding Certifications viewer. Add more by dropping an image
// into public/certs and adding a line here.
export const certificates: Certificate[] = [
  {
    title: 'Internship Completion — Log Analyzer project',
    issuer: 'IFSO / NCFL, Delhi Police',
    date: 'May – Jul 2025',
    image: '/certs/delhi-police-ifso.webp',
    note: '10-week internship at the Special Cell, Dwarka — signed by the Asst. Commissioner of Police.',
  },
  {
    title: 'Top Fellow — Analyst Fellowship',
    issuer: 'CrackNonTech',
    date: '2026',
    image: '/certs/cracknontech-top-fellow.webp',
    note: 'Named a Top Fellow of the Analyst Fellowship cohort.',
  },
  {
    title: 'Analyst Fellowship — Completion',
    issuer: 'CrackNonTech',
    date: 'Apr – Jul 2026',
    image: '/certs/cracknontech-analyst-fellowship.webp',
    note: 'Profitability analysis, market entry, SQL & Python for business problems.',
  },
  {
    title: '5-Day AI Agents: Intensive Course',
    issuer: 'Kaggle × Google',
    date: '2026',
    image: '/certs/kaggle-google-ai-agents.webp',
    note: 'Building and evaluating LLM-powered AI agents.',
  },
  {
    title: 'Certificate of Appreciation — Treasurer, IEEE WIE',
    issuer: 'IEEE MSIT Student Branch',
    date: '2025',
    image: '/certs/ieee-wie-treasurer.webp',
    note: 'For managing budgets and finances that kept the branch running.',
  },
];

// Latest certifications — shown as pins under the viewer (no certificate image needed).
export const inProgress: { title: string; issuer: string; note: string; color: string; status: string; done: boolean }[] = [
  { title: 'Forward Program 2026', issuer: 'McKinsey & Company', note: 'Problem solving, communication & digital skills', color: 'bg-sticky-blue', status: 'Dec 2026', done: true },
  { title: 'Google Data Analytics Professional Certificate', issuer: 'Google', note: 'Ask, prepare, process, analyse, share & act', color: 'bg-sticky-green', status: 'Dec 2026', done: true },
  { title: 'Data Science Certification', issuer: 'Wipro', note: 'Data science foundations & applied ML', color: 'bg-sticky-pink', status: 'Oct 2026', done: true },
  { title: 'AWS Certified Cloud Practitioner', issuer: 'Amazon Web Services', note: 'Cloud concepts, security & core AWS services', color: 'bg-sticky-yellow', status: 'Expected Feb 2027', done: false },
];

export interface Photo {
  src: string;
  caption: string;
}

// The orbiting photo galaxy on page 2. Replace these with your own photos:
// put them in public/photos and list them here (6–10 works best).
export const photos: Photo[] = [
  { src: '/photos/delhi-police-certificate.webp', caption: 'My internship certificate — IFSO, Delhi Police' },
  { src: '/photos/ieee-day-2026.webp', caption: 'IEEE Day 2026 with the branch' },
  { src: '/photos/aws-builder-team.webp', caption: 'AWS Builder Center with my team' },
  { src: '/photos/imc-2024.webp', caption: 'India Mobile Congress 2024' },
  { src: '/photos/ifso-selfie.webp', caption: 'Day one at IFSO Special Cell' },
  { src: '/photos/hackavensis-closing.webp', caption: 'HackAVENSIS 2026 closing ceremony' },
  { src: '/photos/ieee-audience.webp', caption: 'Cheering on the speakers at IEEE MSIT' },
  { src: '/photos/build-wall.webp', caption: 'Build. Always.' },
  { src: '/photos/ncfl-building.webp', caption: 'National Cyber Forensic Lab — my 2025 office' },
  { src: '/photos/ieee-session.webp', caption: 'Laughs after an IEEE MSIT session' },
  { src: '/photos/aws-builder-team-2.webp', caption: 'Caps on, hackers mode' },
];

export const marquee = [
  'Open to 2027 roles',
  'ECE + ML & Data Analytics Minor @ MSIT',
  'Vice Chairperson, IEEE MSIT',
  'Microsoft TechJam finalist',
  'McKinsey Forward 2026',
  'Google Data Analytics certified',
  '9.01 CGPA',
  'Published @ NCI TIDE 2025',
  'Jury, Prompt Wars — IEEE Day 2026',
  'Co-Head, Placements @ MSIT',
];

// Case studies in progress — shown as "On my desk now".
export const currentWork = [
  {
    title: 'Consumer Lending Credit Risk, Profitability & Portfolio Forecasting',
    since: 'Dec 2026',
    note: 'A default model and expected-loss view on ~2.26M Lending Club loans: which applicants to approve, decline or re-price, and what that does to volume, defaults and profit.',
    plan: ['PostgreSQL star schema with data checks', 'Excel policy simulator', 'Power BI dashboard', 'FRED-based loss scenarios', 'BRD / PRD with A/B test design'],
    tags: ['Python', 'PostgreSQL', 'Excel', 'Power BI'],
    paper: 'paper-graph',
  },
  {
    title: 'Marketplace Product Growth & Customer Strategy',
    since: 'Dec 2026',
    note: 'A metric tree, funnels, cohorts and segments on ~100K Olist orders, an 8,000-lead seller funnel and GA4 web events — root-causing how late delivery drives poor reviews.',
    plan: ['A/B test with sample sizing', 'GMV forecast & unit economics', 'Excel business case', 'Power BI dashboard', 'PRD / BRD'],
    tags: ['SQL', 'Python', 'Excel', 'Power BI', 'GA4 (BigQuery)'],
    paper: 'paper-lined',
  },
];

// More work, pinned below the three case studies.
export const moreProjects = [
  {
    title: 'Food Decision Intelligence',
    note: 'My idea, built with a team of 3 (minor project): reads a packaged-food page or pack photo, normalises nutrition per 100 g, checks front-of-pack claims against FSSAI rules and suggests better alternatives.',
    tags: ['Python', 'PostgreSQL', 'OCR', 'Docker', 'Open Food Facts'],
    href: 'https://github.com/SNEHAJUYAL/packed-food-analysis-Minor-project-',
    paper: 'paper-lined',
  },
  {
    title: 'Customer Behaviour & Sales Analytics',
    note: 'Cleaning, SQL analysis, RFM segmentation and cohort retention on retail transactions, with a Tableau workbook.',
    tags: ['SQL', 'Python', 'RFM', 'Cohorts', 'Tableau'],
    href: 'https://github.com/SNEHAJUYAL/Sales',
    paper: 'bg-sticky-yellow',
  },
  {
    title: 'AQI Intelligence Dashboard',
    note: 'Delhi AQI 2025–26 — daily and hourly trends, an ML forecast and health advice for children, the elderly and asthma-sensitive people.',
    tags: ['Python', 'ML forecast', 'D3', 'Plotly'],
    href: 'https://github.com/SNEHAJUYAL/AQI-index-',
    live: '/dashboards/aqi/index.html',
    paper: 'paper-graph',
  },
  {
    title: 'avensis.tech',
    note: 'The website for AVENSIS, MSIT’s tech fest — the home of HackAVENSIS and its 1,253 registrations.',
    tags: ['Web', 'Event site'],
    href: 'https://avensis.tech',
    paper: 'bg-sticky-pink',
  },
];
