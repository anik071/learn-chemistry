import React, { useState } from 'react';
import { AnimStage, AnimList, Slider, Segmented, Label, Readout, seg, easeOut } from '../kit.jsx';
import { scale, Axes, ClipBox, fmt } from '../mkit.jsx';

// line: a x + b y = c
const CASES = {
  one: { l1: [1, 1, 5], l2: [2, -1, 1], label: 'একটি সমাধান' },
  none: { l1: [1, -2, -2], l2: [2, -4, 2], label: 'সমাধান নেই' },
  many: { l1: [1, 2, 4], l2: [2, 4, 8], label: 'অসংখ্য সমাধান' },
};

function Lines({ theme }) {
  const [k, setK] = useState('one');
  const [shift, setShift] = useState(0);
  const base = CASES[k];
  const l1 = base.l1;
  const l2 = [base.l2[0], base.l2[1], base.l2[2] + shift];
  const det = l1[0] * l2[1] - l1[1] * l2[0];
  const consistentDep = det === 0 && l1[0] * l2[2] - l1[2] * l2[0] === 0 && l1[1] * l2[2] - l1[2] * l2[1] === 0;
  const sol = det !== 0 ? [(l1[2] * l2[1] - l1[1] * l2[2]) / det, (l1[0] * l2[2] - l1[2] * l2[0]) / det] : null;
  const eq = (l) => `${l[0] === 1 ? '' : l[0]}x ${l[1] < 0 ? '−' : '+'} ${Math.abs(l[1]) === 1 ? '' : Math.abs(l[1])}y = ${l[2]}`;
  const r = `${l1[0]}/${l2[0]}${det === 0 ? ' = ' : ' ≠ '}${l1[1]}/${l2[1]}`;
  const verdict = sol ? 'রেখা দুটি একটি বিন্দুতে ছেদ করে — সমঞ্জস ও পরস্পর অনির্ভরশীল, একটিমাত্র সমাধান।' : consistentDep ? 'রেখা দুটি একটির ওপর আরেকটি পড়ে — সমঞ্জস ও পরস্পর নির্ভরশীল, অসংখ্য সমাধান।' : 'রেখা দুটি সমান্তরাল, কখনো ছেদ করে না — অসমঞ্জস, কোনো সমাধান নেই।';
  return (
    <AnimStage
      theme={theme}
      resetKey={`${k}-${shift}`}
      staticT={3}
      title="সহসমীকরণের লেখচিত্র: রেখা দুটি কোথায় মেলে?"
      desc="প্রতিটি সরল সমীকরণ একটি সরলরেখা। দুই রেখার ছেদবিন্দুর (x, y) উভয় সমীকরণকে সিদ্ধ করে — এটাই সমাধান। দ্বিতীয় রেখার ধ্রুবক পদ সরিয়ে দেখো কী বদলায়।"
      takeaway={`${verdict} সহগের অনুপাত: ${r}।`}
      controls={
        <>
          <Segmented theme={theme} label="উদাহরণ" value={k} onChange={(v) => { setK(v); setShift(0); }} options={Object.entries(CASES).map(([v, o]) => ({ value: v, label: o.label }))} />
          <Slider label="দ্বিতীয় সমীকরণের ধ্রুবক পদ সরাও" value={shift} min={-6} max={6} onChange={setShift} />
        </>
      }
      readouts={<Readout label="সমাধান" value={sol ? `(${fmt(sol[0])}, ${fmt(sol[1])})` : consistentDep ? 'অসংখ্য' : 'নেই'} tone={sol ? 'emerald' : consistentDep ? 'sky' : 'rose'} />}
    >
      {(t, P) => {
        const S = scale([40, 16, 380, 310], [-6, 7], [-5, 8]);
        const draw = (l, kk) => {
          const [a, b, c] = l;
          let p1;
          let p2;
          if (b !== 0) {
            p1 = [-6, (c - a * -6) / b];
            p2 = [7, (c - a * 7) / b];
          } else {
            p1 = [c / a, -5];
            p2 = [c / a, 8];
          }
          const e = [p1[0] + (p2[0] - p1[0]) * kk, p1[1] + (p2[1] - p1[1]) * kk];
          return [S.X(p1[0]), S.Y(p1[1]), S.X(e[0]), S.Y(e[1])];
        };
        const k1 = easeOut(seg(t, 0, 1.2));
        const k2 = easeOut(seg(t, 0.8, 2));
        const [a1, b1, c1, d1] = draw(l1, k1);
        const [a2, b2, c2, d2] = draw(l2, k2);
        return (
          <g>
            <ClipBox id="m12clip" S={S} />
            <Axes S={S} P={P} step={1} labelEvery={2} />
            <g clipPath="url(#m12clip)">
              <line x1={a1} y1={b1} x2={c1} y2={d1} stroke={P.emerald} strokeWidth={consistentDep ? 7 : 3} strokeLinecap="round" opacity={consistentDep ? 0.5 : 1} />
              <line x1={a2} y1={b2} x2={c2} y2={d2} stroke={P.sky} strokeWidth={3} strokeLinecap="round" strokeDasharray={consistentDep ? '10 8' : '0'} />
              {sol && t > 2 && (
                <g>
                  <circle cx={S.X(sol[0])} cy={S.Y(sol[1])} r={7 + 3 * Math.sin(t * 4)} fill={P.amber} opacity={0.35} />
                  <circle cx={S.X(sol[0])} cy={S.Y(sol[1])} r={5.5} fill={P.amber} />
                </g>
              )}
            </g>
            <rect x={440} y={30} width={186} height={150} rx={14} fill={P.panel} stroke={P.line} />
            <Label x={456} y={64} P={P} size={15} weight={700} anchor="start" color={P.emerald}>{eq(l1)}</Label>
            <Label x={456} y={96} P={P} size={15} weight={700} anchor="start" color={P.sky}>{eq(l2)}</Label>
            <line x1={456} y1={112} x2={610} y2={112} stroke={P.line} />
            <Label x={456} y={142} P={P} size={14} weight={700} anchor="start" color={sol ? P.amber : consistentDep ? P.sky : P.rose}>
              {sol ? `x = ${fmt(sol[0])}, y = ${fmt(sol[1])}` : consistentDep ? 'একই রেখা' : 'সমান্তরাল'}
            </Label>
            <Label x={456} y={166} P={P} size={12} anchor="start" color={P.muted}>a₁/a₂ ও b₁/b₂: {r}</Label>
          </g>
        );
      }}
    </AnimStage>
  );
}

export default function MathAnim12({ theme }) {
  return (
    <AnimList>
      <Lines theme={theme} />
    </AnimList>
  );
}
