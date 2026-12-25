import React, { useState } from 'react';
import { AnimStage, AnimList, Slider, Segmented, Readout, Label } from '../kit.jsx';
import { scale, Axes, fnPath, ClipBox, fmt } from '../mkit.jsx';

const POLYS = {
  a: { label: 'x³ − 6x² + 11x − 6', f: (x) => x ** 3 - 6 * x ** 2 + 11 * x - 6, roots: [1, 2, 3], fact: '(x − 1)(x − 2)(x − 3)', yr: [-6, 6] },
  b: { label: '2x³ − 3x² − 3x + 2', f: (x) => 2 * x ** 3 - 3 * x ** 2 - 3 * x + 2, roots: [-1, 0.5, 2], fact: '(x + 1)(2x − 1)(x − 2)', yr: [-6, 6] },
  c: { label: 'x³ − 7x + 6', f: (x) => x ** 3 - 7 * x + 6, roots: [-3, 1, 2], fact: '(x + 3)(x − 1)(x − 2)', yr: [-8, 14] },
};

function RemainderFactor({ theme }) {
  const [k, setK] = useState('a');
  const [a, setA] = useState(0);
  const p = POLYS[k];
  const Pa = p.f(a);
  const isRoot = Math.abs(Pa) < 1e-9;
  const S = scale([40, 16, 470, 300], [-4, 4.5], p.yr);
  return (
    <AnimStage
      theme={theme}
      resetKey={k}
      staticT={1}
      title="ভাগশেষ উপপাদ্য চোখে দেখো: P(a) = (x − a) দিয়ে ভাগের ভাগশেষ"
      desc="স্লাইডারে a সরাও। হলুদ খাড়া রেখার দৈর্ঘ্যই P(a) — অর্থাৎ (x − a) দিয়ে ভাগ করলে যে ভাগশেষ থাকে। রেখাটি শূন্য হলেই (x − a) উৎপাদক।"
      takeaway={`P(x) = ${p.label} = ${p.fact}। লেখচিত্র x-অক্ষকে যে যে বিন্দুতে ছোঁয়, সেই a-গুলোর জন্য (x − a) উৎপাদক — এটাই উৎপাদক উপপাদ্য।`}
      controls={
        <>
          <Segmented theme={theme} label="বহুপদী" value={k} onChange={(v) => { setK(v); setA(0); }} options={Object.entries(POLYS).map(([v, o]) => ({ value: v, label: o.label }))} />
          <Slider label="a-এর মান" value={a} min={-3.5} max={4} step={0.5} onChange={setA} format={(v) => v.toFixed(1)} />
        </>
      }
      readouts={
        <>
          <Readout label="ভাজক" value={a < 0 ? `x + ${fmt(-a, 1)}` : `x − ${fmt(a, 1)}`} tone="sky" />
          <Readout label="ভাগশেষ P(a)" value={fmt(Pa, 3)} tone={isRoot ? 'emerald' : 'amber'} />
          <Readout label="উৎপাদক?" value={isRoot ? 'হ্যাঁ ✓' : 'না'} tone={isRoot ? 'emerald' : 'rose'} />
        </>
      }
    >
      {(t, P) => {
        const pulse = 0.5 + Math.sin(t * 4) * 0.5;
        const clampY = Math.max(p.yr[0], Math.min(p.yr[1], Pa));
        return (
          <g>
            <ClipBox id="rf-clip" S={S} />
            <Axes S={S} P={P} step={1} labelEvery={k === 'c' ? 2 : 1} />
            <g clipPath="url(#rf-clip)">
              <path d={fnPath(p.f, S)} stroke={P.emerald} strokeWidth={3.5} fill="none" />
              <line x1={S.X(a)} y1={S.Y(0)} x2={S.X(a)} y2={S.Y(clampY)} stroke={P.amber} strokeWidth={4} />
              <circle cx={S.X(a)} cy={S.Y(clampY)} r={7} fill={isRoot ? P.emerald : P.amber} />
              {p.roots.map((r) => (
                <circle key={r} cx={S.X(r)} cy={S.Y(0)} r={isRoot && r === a ? 10 + pulse * 6 : 5} fill="none" stroke={P.emerald} strokeWidth={2} opacity={isRoot && r === a ? 1 - pulse * 0.5 : 0.5} />
              ))}
            </g>
            <Label x={530} y={60} P={P} size={13} anchor="start" color={P.muted}>
              P({fmt(a, 1)}) =
            </Label>
            <Label x={530} y={92} P={P} size={26} anchor="start" weight={700} color={isRoot ? P.emerald : P.amber}>
              {fmt(Pa, 2)}
            </Label>
            {isRoot && (
              <g className="fade-in">
                <rect x={522} y={118} width={110} height={56} rx={12} fill={P.emerald} opacity={0.14} />
                <Label x={577} y={142} P={P} size={13} weight={700} color={P.emerald}>
                  উৎপাদক
                </Label>
                <Label x={577} y={162} P={P} size={14} weight={700} color={P.emerald}>
                  {a < 0 ? `(x + ${fmt(-a, 1)})` : `(x − ${fmt(a, 1)})`}
                </Label>
              </g>
            )}
          </g>
        );
      }}
    </AnimStage>
  );
}

export default function HMathAnim2({ theme }) {
  return (
    <AnimList>
      <RemainderFactor theme={theme} />
    </AnimList>
  );
}
