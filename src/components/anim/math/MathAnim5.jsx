import React, { useState } from 'react';
import { AnimStage, AnimList, Segmented, Label, seg, easeInOut } from '../kit.jsx';

// Each equation: left/right = { x: count of x-boxes, u: unit weights }, steps transform both sides equally
const EQS = {
  a: {
    label: '3x + 4 = 19',
    sol: 5,
    stages: [
      { L: { x: 3, u: 4 }, R: { x: 0, u: 19 }, text: '3x + 4 = 19' },
      { L: { x: 3, u: 0 }, R: { x: 0, u: 15 }, text: 'দুই পাশ থেকে 4 সরাই: 3x = 15' },
      { L: { x: 1, u: 0 }, R: { x: 0, u: 5 }, text: 'দুই পাশকে 3 ভাগ করি: x = 5' },
    ],
  },
  b: {
    label: '4x + 2 = 2x + 10',
    sol: 4,
    stages: [
      { L: { x: 4, u: 2 }, R: { x: 2, u: 10 }, text: '4x + 2 = 2x + 10' },
      { L: { x: 2, u: 2 }, R: { x: 0, u: 10 }, text: 'দুই পাশ থেকে 2x সরাই: 2x + 2 = 10' },
      { L: { x: 2, u: 0 }, R: { x: 0, u: 8 }, text: 'দুই পাশ থেকে 2 সরাই: 2x = 8' },
      { L: { x: 1, u: 0 }, R: { x: 0, u: 4 }, text: 'দুই পাশকে 2 ভাগ করি: x = 4' },
    ],
  },
};

function Pan({ cx, y, side, P, op }) {
  const items = [];
  for (let i = 0; i < side.x; i++) items.push({ t: 'x', i });
  for (let i = 0; i < side.u; i++) items.push({ t: 'u', i });
  const perRow = 7;
  return (
    <g opacity={op}>
      {items.map((it, k) => {
        const row = Math.floor(k / perRow);
        const col = k % perRow;
        const n = Math.min(perRow, items.length - row * perRow);
        const x = cx + (col - (n - 1) / 2) * 26;
        const yy = y - 16 - row * 26;
        return it.t === 'x' ? (
          <g key={k}>
            <rect x={x - 12} y={yy - 12} width={24} height={24} rx={4} fill={P.emerald} />
            <Label x={x} y={yy + 5} P={P} size={13} weight={700} color="#fff">
              x
            </Label>
          </g>
        ) : (
          <circle key={k} cx={x} cy={yy} r={10} fill={P.amber} stroke={P.panel} strokeWidth={1.5} />
        );
      })}
    </g>
  );
}

function Balance({ theme }) {
  const [k, setK] = useState('a');
  const e = EQS[k];
  const STEP = 2.6;
  return (
    <AnimStage
      theme={theme}
      resetKey={k}
      staticT={e.stages.length * STEP}
      title="সমীকরণ = দাঁড়িপাল্লা: দুই পাশে একই কাজ করো"
      desc="সবুজ বাক্স = x (অজানা ওজন), হলুদ বল = 1 একক। দাঁড়িপাল্লা সমান থাকে যতক্ষণ দুই পাশে একই জিনিস যোগ, বিয়োগ, গুণ বা ভাগ করা হয়।"
      takeaway={`সমাধান x = ${e.sol}। যাচাই: মূল সমীকরণে x = ${e.sol} বসালে দুই পাশ সমান হয়। সমীকরণ সমাধানের মূলনীতি — দুই পাশে একই প্রক্রিয়া।`}
      controls={<Segmented theme={theme} label="সমীকরণ" value={k} onChange={setK} options={Object.entries(EQS).map(([v, o]) => ({ value: v, label: o.label }))} />}
    >
      {(time, P) => {
        const total = e.stages.length * STEP + 2;
        const t = Number.isFinite(time) ? ((time % total) + total) % total : 0;
        const idx = Math.max(0, Math.min(e.stages.length - 1, Math.floor(t / STEP)));
        const fade = easeInOut(seg(t - idx * STEP, 0, 0.7));
        const st = e.stages[idx];
        const prev = e.stages[Math.max(0, idx - 1)];
        const wobble = idx > 0 && fade < 1 ? Math.sin(fade * Math.PI * 3) * 3 * (1 - fade) : 0;
        return (
          <g>
            {/* stand */}
            <path d="M320 300 L300 330 H340 Z" fill={P.muted} />
            <line x1={320} y1={300} x2={320} y2={140} stroke={P.muted} strokeWidth={6} />
            <g transform={`rotate(${wobble} 320 140)`}>
              <line x1={130} y1={140} x2={510} y2={140} stroke={P.ink} strokeWidth={6} strokeLinecap="round" />
              {[170, 470].map((x) => (
                <g key={x}>
                  <line x1={x - 60} y1={250} x2={x} y2={140} stroke={P.muted} strokeWidth={1.5} />
                  <line x1={x + 60} y1={250} x2={x} y2={140} stroke={P.muted} strokeWidth={1.5} />
                  <path d={`M${x - 80} 250 Q${x} 285 ${x + 80} 250 Z`} fill={P.panel} stroke={P.line} strokeWidth={2} />
                </g>
              ))}
              {idx > 0 && fade < 1 && <Pan cx={170} y={252} side={prev.L} P={P} op={1 - fade} />}
              {idx > 0 && fade < 1 && <Pan cx={470} y={252} side={prev.R} P={P} op={1 - fade} />}
              <Pan cx={170} y={252} side={st.L} P={P} op={idx === 0 ? 1 : fade} />
              <Pan cx={470} y={252} side={st.R} P={P} op={idx === 0 ? 1 : fade} />
            </g>
            <circle cx={320} cy={140} r={8} fill={P.ink} />
            <rect x={110} y={20} width={420} height={44} rx={12} fill={P.panel} stroke={P.emerald} strokeOpacity={0.5} />
            <Label x={320} y={48} P={P} size={17} weight={700} color={P.emerald}>
              {st.text}
            </Label>
            <Label x={320} y={92} P={P} size={13} color={P.muted}>
              ধাপ {idx + 1} / {e.stages.length}
            </Label>
          </g>
        );
      }}
    </AnimStage>
  );
}

export default function MathAnim5({ theme }) {
  return (
    <AnimList>
      <Balance theme={theme} />
    </AnimList>
  );
}
