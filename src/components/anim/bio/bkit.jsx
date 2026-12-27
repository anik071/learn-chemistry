import React, { useState } from 'react';
import { AnimStage } from '../kit.jsx';

/** Row of selectable chips for picking a part of a diagram */
export function Chips({ items, value, onChange, label = 'অংশ বাছাই করো' }) {
  return (
    <div className="w-full">
      <p className="text-xs font-semibold mb-2 opacity-70">{label}</p>
      <div className="flex flex-wrap gap-2" role="radiogroup" aria-label={label}>
        {items.map((it) => {
          const on = it.id === value;
          return (
            <button
              key={it.id}
              type="button"
              role="radio"
              aria-checked={on}
              onClick={() => onChange(it.id)}
              className={`press min-h-[40px] px-3 py-1.5 rounded-xl border text-sm font-medium transition-colors ${
                on ? 'bg-emerald-600 border-emerald-600 text-white' : 'border-slate-300/60 dark:border-slate-600/70 hover:border-emerald-500/60'
              }`}
            >
              {it.name}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/**
 * A labelled diagram the student can explore: pick a part, it lights up and its
 * description appears below. children: (t, P, activeId, on) => SVG, where on(id)
 * returns 1 for the chosen part (or for every part when nothing is chosen) and a
 * dimmed opacity otherwise.
 */
export function Explorer({ theme, title, desc, parts, initial, staticT = 3, chipLabel, extraControls, children }) {
  const [active, setActive] = useState(initial ?? parts[0].id);
  const part = parts.find((p) => p.id === active);
  const on = (id) => (id === active ? 1 : 0.28);
  return (
    <AnimStage
      theme={theme}
      title={title}
      desc={desc}
      staticT={staticT}
      tag="লেবেলযুক্ত চিত্র"
      takeaway={part ? `${part.name}: ${part.desc}` : undefined}
      controls={
        <>
          <Chips items={parts} value={active} onChange={setActive} label={chipLabel} />
          {extraControls}
        </>
      }
    >
      {(t, P) => children(t, P, active, on)}
    </AnimStage>
  );
}

/** Pulsing ring that marks the selected part */
export function Glow({ cx, cy, r, P, t, color }) {
  const k = 0.5 + 0.5 * Math.sin(t * 4);
  return <circle cx={cx} cy={cy} r={r + 3 * k} fill="none" stroke={color || P.amber} strokeWidth={2.5} opacity={0.5 + 0.4 * k} />;
}

/** Leader line + label used on diagrams */
export function Tag({ x, y, tx, ty, text, P, active = true, anchor }) {
  const a = anchor || (tx < x ? 'end' : 'start');
  return (
    <g opacity={active ? 1 : 0.45}>
      <line x1={x} y1={y} x2={tx} y2={ty} stroke={P.muted} strokeWidth={1.2} />
      <circle cx={x} cy={y} r={2.5} fill={P.muted} />
      <text x={tx + (a === 'end' ? -4 : 4)} y={ty + 4} textAnchor={a} fontSize={12.5} fontWeight={active ? 700 : 500} fill={active ? P.ink : P.muted} fontFamily="inherit">
        {text}
      </text>
    </g>
  );
}

/** Stepper: cycles through stages automatically, or lets the student pick one */
export function useStage(n, per = 2.4) {
  const [pinned, setPinned] = useState(null);
  const at = (t) => (pinned != null ? pinned : Math.floor(t / per) % n);
  return { pinned, setPinned, at };
}
