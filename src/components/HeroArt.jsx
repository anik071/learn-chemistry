import React from 'react';

/* Decorative, CSS-animated hero illustrations — one per subject. aria-hidden. */

function ChemistryArt() {
  return (
    <svg viewBox="0 0 360 300" className="w-full h-full" aria-hidden="true">
      <defs>
        <radialGradient id="nuc" cx="40%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#6ee7b7" />
          <stop offset="100%" stopColor="#047857" />
        </radialGradient>
        <linearGradient id="liq" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2dd4bf" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#0f766e" stopOpacity="0.95" />
        </linearGradient>
      </defs>
      {/* atom */}
      <g transform="translate(150 140)">
        {[0, 60, 120].map((r, i) => (
          <g key={r} transform={`rotate(${r})`}>
            <g className={i % 2 ? 'spin-rev' : 'spin-slow'} style={{ animationDuration: `${14 + i * 5}s` }}>
              <ellipse rx="112" ry="40" fill="none" stroke="currentColor" strokeOpacity="0.28" strokeWidth="2" />
              <circle cx="112" cy="0" r="7" fill="#10b981" />
              <circle cx="112" cy="0" r="13" fill="#10b981" opacity="0.18" />
            </g>
          </g>
        ))}
        <circle r="24" fill="url(#nuc)" />
        <circle r="24" fill="none" stroke="#a7f3d0" strokeOpacity="0.5" />
        <circle cx="-7" cy="-6" r="6" fill="#ecfdf5" opacity="0.6" />
      </g>
      {/* flask */}
      <g className="bob" style={{ animationDuration: '5s' }}>
        <path d="M282 196 v28 l-28 46 q-4 10 8 10 h64 q12 0 8 -10 l-28 -46 v-28 z" fill="none" stroke="currentColor" strokeOpacity="0.45" strokeWidth="2.5" />
        <path d="M262 252 l-8 18 q-4 10 8 10 h64 q12 0 8 -10 l-8 -18 z" fill="url(#liq)" />
        <circle cx="290" cy="262" r="4" fill="#ccfbf1" opacity="0.8" className="bob" style={{ animationDuration: '2.2s' }} />
        <circle cx="304" cy="268" r="2.5" fill="#ccfbf1" opacity="0.8" className="bob" style={{ animationDuration: '1.7s' }} />
      </g>
      {/* water molecule */}
      <g className="bob" style={{ animationDuration: '6s', animationDelay: '-2s' }}>
        <line x1="44" y1="244" x2="66" y2="226" stroke="currentColor" strokeOpacity="0.4" strokeWidth="3" />
        <line x1="66" y1="226" x2="90" y2="242" stroke="currentColor" strokeOpacity="0.4" strokeWidth="3" />
        <circle cx="66" cy="226" r="13" fill="#f43f5e" />
        <circle cx="42" cy="246" r="8" fill="#e2e8f0" stroke="#94a3b8" />
        <circle cx="92" cy="244" r="8" fill="#e2e8f0" stroke="#94a3b8" />
      </g>
    </svg>
  );
}

function PhysicsArt() {
  return (
    <svg viewBox="0 0 360 300" className="w-full h-full" aria-hidden="true">
      <defs>
        <clipPath id="waveclip">
          <rect x="20" y="210" width="320" height="80" />
        </clipPath>
        <radialGradient id="bob" cx="35%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#fde68a" />
          <stop offset="100%" stopColor="#d97706" />
        </radialGradient>
      </defs>
      {/* pendulum */}
      <line x1="120" y1="24" x2="240" y2="24" stroke="currentColor" strokeOpacity="0.4" strokeWidth="3" strokeLinecap="round" />
      <g style={{ transformOrigin: '180px 24px', animation: 'swing 2.6s ease-in-out infinite' }}>
        <line x1="180" y1="24" x2="180" y2="150" stroke="currentColor" strokeOpacity="0.55" strokeWidth="2" />
        <circle cx="180" cy="160" r="16" fill="url(#bob)" />
      </g>
      {/* orbit */}
      <g transform="translate(66 92)">
        <circle r="38" fill="none" stroke="currentColor" strokeOpacity="0.25" strokeDasharray="3 5" />
        <circle r="10" fill="#f59e0b" />
        <g className="spin-slow" style={{ animationDuration: '7s' }}>
          <circle r="43" fill="none" />
          <circle cx="38" cy="0" r="5" fill="#0ea5e9" />
        </g>
      </g>
      {/* field lines around a magnet */}
      <g transform="translate(296 104)" opacity="0.9">
        {[22, 36, 50].map((r) => (
          <ellipse key={r} rx={r * 0.7} ry={r} fill="none" stroke="currentColor" strokeOpacity="0.2" />
        ))}
        <rect x="-10" y="-24" width="20" height="24" fill="#ef4444" rx="3" />
        <rect x="-10" y="0" width="20" height="24" fill="#3b82f6" rx="3" />
      </g>
      {/* travelling wave */}
      <g clipPath="url(#waveclip)">
        <path
          className="wave-shift"
          d={`M20 250 ${Array.from({ length: 8 }, (_, i) => `q30 ${i % 2 ? 32 : -32} 60 0`).join(' ')}`}
          fill="none"
          stroke="#10b981"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

function BiologyArt() {
  return (
    <svg viewBox="0 0 360 300" className="w-full h-full" aria-hidden="true">
      <g transform="translate(180 150)">
      <g className="bob" style={{ animationDuration: '6s' }}>
        {Array.from({ length: 13 }, (_, i) => {
          const y = -120 + i * 20;
          const x = Math.sin(i * 0.55) * 62;
          return (
            <g key={i}>
              <line x1={-x} y1={y} x2={x} y2={y} stroke="currentColor" strokeOpacity="0.25" strokeWidth="3" />
              <circle cx={x} cy={y} r="7" fill="#10b981" />
              <circle cx={-x} cy={y} r="7" fill="#0ea5e9" />
            </g>
          );
        })}
      </g>
      </g>
    </svg>
  );
}

function HigherMathArt() {
  const rows = [[1], [1, 1], [1, 2, 1], [1, 3, 3, 1], [1, 4, 6, 4, 1], [1, 5, 10, 10, 5, 1]];
  return (
    <svg viewBox="0 0 360 300" className="w-full h-full" aria-hidden="true">
      {rows.map((r, i) =>
        r.map((v, j) => {
          const x = 180 + (j - i / 2) * 44;
          const y = 40 + i * 40;
          return (
            <g key={`${i}-${j}`} className="bob" style={{ animationDuration: `${4 + ((i + j) % 3)}s`, animationDelay: `${-(i * 0.4 + j * 0.2)}s` }}>
              <circle cx={x} cy={y} r="17" fill={i === 5 ? '#10b981' : 'none'} fillOpacity={i === 5 ? 0.18 : 0} stroke="currentColor" strokeOpacity="0.35" strokeWidth="2" />
              <text x={x} y={y + 5} textAnchor="middle" fontSize="14" fontWeight="700" fill={i === 5 ? '#10b981' : 'currentColor'} fillOpacity={i === 5 ? 1 : 0.7}>
                {v}
              </text>
            </g>
          );
        })
      )}
    </svg>
  );
}

function MathArt() {
  return (
    <svg viewBox="0 0 360 300" className="w-full h-full" aria-hidden="true">
      <g stroke="currentColor" strokeOpacity="0.3">
        <line x1="30" y1="150" x2="330" y2="150" strokeWidth="2" />
        <line x1="180" y1="30" x2="180" y2="270" strokeWidth="2" />
      </g>
      <path
        d={`M30 ${150} ${Array.from({ length: 61 }, (_, i) => {
          const x = 30 + i * 5;
          return `L${x} ${150 - Math.sin((x - 180) / 32) * 70}`;
        }).join(' ')}`}
        fill="none"
        stroke="#10b981"
        strokeWidth="3.5"
      />
      <circle cx="180" cy="150" r="70" fill="none" stroke="#0ea5e9" strokeWidth="2" strokeDasharray="5 6" className="spin-slow" />
    </svg>
  );
}

export default function HeroArt({ subject }) {
  const Art = { chemistry: ChemistryArt, physics: PhysicsArt, biology: BiologyArt, math: MathArt, hmath: HigherMathArt }[subject] || ChemistryArt;
  return (
    <div className="w-full max-w-[380px] aspect-[6/5] text-slate-700 dark:text-slate-300">
      <Art />
    </div>
  );
}
