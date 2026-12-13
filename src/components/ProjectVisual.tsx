// Hand-drawn-style SVG sketches, one per project. Pure SVG so they are crisp,
// tiny, and honest about what each project actually does.

const ink = '#4A4238';
const red = '#D97B6C';
const sage = '#8FB8A8';

const Fraud = () => (
  <svg viewBox="0 0 320 200" className="w-full h-full" role="img" aria-label="Sketch: transactions with a few flagged as fraud, and model scores">
    {[...Array(36)].map((_, i) => {
      const x = 20 + (i % 12) * 16;
      const y = 30 + Math.floor(i / 12) * 22;
      const fraud = i === 7 || i === 22;
      return <circle key={i} cx={x} cy={y} r={fraud ? 6 : 4} fill={fraud ? red : sage} opacity={fraud ? 1 : 0.55} />;
    })}
    <text x="20" y="108" fontFamily="Caveat" fontSize="18" fill={ink}>568K transactions · 5 models 🔴</text>
    {[
      { l: 'Precision', v: 0.9997 },
      { l: 'Recall', v: 1 },
      { l: 'PR-AUC', v: 1 },
    ].map((m, i) => (
      <g key={m.l} transform={`translate(20 ${126 + i * 22})`}>
        <text x="0" y="12" fontFamily="Courier Prime" fontSize="11" fill={ink}>{m.l}</text>
        <rect x="80" y="2" width="200" height="12" rx="6" fill="#E6D7C3" />
        <rect x="80" y="2" width={200 * m.v} height="12" rx="6" fill={red} />
        <text x={76 + 200 * m.v} y="12" textAnchor="end" fontFamily="Courier Prime" fontSize="10" fill="#fff">{m.v === 1 ? '1.00' : m.v}</text>
      </g>
    ))}
  </svg>
);

const Logs = () => (
  <svg viewBox="0 0 320 200" className="w-full h-full" role="img" aria-label="Sketch: a desktop window scanning log lines and flagging anomalies">
    <rect x="14" y="14" width="292" height="172" rx="10" fill="#2f2a24" />
    <circle cx="30" cy="28" r="4" fill={red} />
    <circle cx="42" cy="28" r="4" fill="#E8C872" />
    <circle cx="54" cy="28" r="4" fill={sage} />
    <text x="70" y="32" fontFamily="Courier Prime" fontSize="10" fill="#d8cfc2">smart-log-analyzer — offline</text>
    {[
      ['09:14:02', 'GET /login 200', false],
      ['09:14:05', 'GET /login 401', false],
      ['09:14:05', 'GET /login 401 ×38', true],
      ['09:15:11', 'POST /upload 200', false],
      ['09:15:40', 'ssh root@… failed', true],
      ['09:16:02', 'GET /home 200', false],
    ].map(([t, msg, bad], i) => (
      <g key={i} transform={`translate(26 ${52 + i * 20})`}>
        {bad && <rect x="-6" y="-11" width="274" height="16" rx="3" fill={red} opacity="0.25" />}
        <text x="0" y="0" fontFamily="Courier Prime" fontSize="11" fill={bad ? '#ffb4a8' : '#bfb5a7'}>
          {t as string}  {msg as string}
        </text>
        {bad && <text x="240" y="0" fontFamily="Courier Prime" fontSize="10" fill="#ffb4a8">⚑ anomaly</text>}
      </g>
    ))}
  </svg>
);

const Health = () => (
  <svg viewBox="0 0 320 200" className="w-full h-full" role="img" aria-label="Sketch: heart-rate line and a risk scatter plot">
    <polyline
      points="10,50 60,50 75,20 90,80 105,40 120,50 180,50 195,25 210,75 225,45 240,50 310,50"
      fill="none"
      stroke={red}
      strokeWidth="3"
      strokeLinejoin="round"
      strokeLinecap="round"
    />
    <line x1="30" y1="185" x2="300" y2="185" stroke={ink} strokeWidth="1.5" />
    <line x1="30" y1="185" x2="30" y2="90" stroke={ink} strokeWidth="1.5" />
    {[...Array(26)].map((_, i) => {
      const x = 40 + ((i * 37) % 250);
      const y = 175 - ((i * 53) % 80);
      const risky = x > 180 && y < 140;
      return <circle key={i} cx={x} cy={y} r="4.5" fill={risky ? red : sage} opacity="0.85" />;
    })}
    <path d="M170 95 Q 240 90 295 150" fill="none" stroke={ink} strokeDasharray="4 4" />
    <text x="200" y="108" fontFamily="Caveat" fontSize="17" fill={ink}>high risk</text>
    <text x="36" y="102" fontFamily="Courier Prime" fontSize="10" fill={ink}>55.5K records · 8 modules</text>
  </svg>
);

export const ProjectVisual = ({ id }: { id: string }) => {
  if (id === 'fraud') return <Fraud />;
  if (id === 'log-analyzer') return <Logs />;
  return <Health />;
};
