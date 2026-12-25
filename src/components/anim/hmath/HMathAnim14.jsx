import React, { useCallback, useRef, useState } from 'react';
import { AnimStage, AnimList, Segmented, Readout, Label, rng } from '../kit.jsx';

const EXPS = {
  coin: { label: 'মুদ্রা', outcomes: ['H', 'T'], p: [1 / 2, 1 / 2], roll: (r) => (r() < 0.5 ? 0 : 1) },
  die: { label: 'ছক্কা', outcomes: ['1', '2', '3', '4', '5', '6'], p: Array(6).fill(1 / 6), roll: (r) => Math.floor(r() * 6) },
  two: {
    label: 'দুই ছক্কার যোগফল',
    outcomes: ['2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'],
    p: [1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1].map((k) => k / 36),
    roll: (r) => Math.floor(r() * 6) + Math.floor(r() * 6),
  },
};

function Simulation({ theme }) {
  const [k, setK] = useState('die');
  const E = EXPS[k];
  const sim = useRef(null);
  const init = useCallback(() => {
    sim.current = { r: rng(k.length * 97 + 5), counts: Array(EXPS[k].outcomes.length).fill(0), n: 0, acc: 0, last: null };
  }, [k]);
  if (!sim.current || sim.current.counts.length !== E.outcomes.length) init();
  const tick = (dt) => {
    const s = sim.current;
    // speed up as we go: 4 trials/s at first, ~200/s later
    const rate = s.n < 30 ? 4 : s.n < 200 ? 30 : 200;
    s.acc += dt * rate;
    while (s.acc >= 1 && s.n < 5000) {
      const o = E.roll(s.r);
      s.counts[o] += 1;
      s.n += 1;
      s.last = o;
      s.acc -= 1;
    }
  };
  return (
    <AnimStage
      theme={theme}
      resetKey={k}
      onReset={init}
      onTick={tick}
      staticT={0}
      title="সম্ভাবনা: বারবার পরীক্ষা করলে আপেক্ষিক গণসংখ্যা তাত্ত্বিক সম্ভাবনার কাছে যায়"
      desc="পরীক্ষা নিজে নিজে চলছে — প্রথমে ধীরে, পরে খুব দ্রুত। রঙিন স্তম্ভ = যতবার ঘটেছে তার অনুপাত, ড্যাশ রেখা = তাত্ত্বিক সম্ভাবনা।"
      takeaway="কোনো ঘটনার সম্ভাবনা P(A) = অনুকূল ফলাফলের সংখ্যা ÷ মোট সম্ভাব্য ফলাফলের সংখ্যা। অল্প কয়েকবার পরীক্ষায় ফলাফল এলোমেলো, কিন্তু হাজারবার করলে আপেক্ষিক গণসংখ্যা তাত্ত্বিক মানের খুব কাছে চলে আসে। দুই ছক্কায় 7 সবচেয়ে বেশি আসে, কারণ 6টি উপায়ে 7 হয়।"
      controls={<Segmented theme={theme} label="পরীক্ষা" value={k} onChange={setK} options={Object.entries(EXPS).map(([v, o]) => ({ value: v, label: o.label }))} />}
      readouts={<Readout label="নমুনাক্ষেত্রের আকার" value={k === 'two' ? '36টি সমসম্ভাব্য জোড়া' : `${E.outcomes.length}টি ফলাফল`} />}
    >
      {(t, P) => {
        const s = sim.current;
        const n = E.outcomes.length;
        const x0 = 50;
        const w = 420 / n;
        const base = 290;
        const H = 230;
        const maxP = Math.max(...E.p) * 1.8;
        const yv = (v) => base - (v / maxP) * H;
        return (
          <g>
            <line x1={x0} y1={base} x2={x0 + 420} y2={base} stroke={P.line} strokeWidth={2} />
            {E.outcomes.map((o, i) => {
              const rel = s.n ? s.counts[i] / s.n : 0;
              const hot = s.last === i;
              return (
                <g key={o}>
                  <rect x={x0 + i * w + w * 0.15} y={yv(rel)} width={w * 0.7} height={base - yv(rel)} rx={4} fill={hot ? P.amber : P.emerald} opacity={0.85} />
                  <line x1={x0 + i * w + 4} y1={yv(E.p[i])} x2={x0 + (i + 1) * w - 4} y2={yv(E.p[i])} stroke={P.rose} strokeWidth={2.5} strokeDasharray="5 4" />
                  <Label x={x0 + i * w + w / 2} y={base + 18} P={P} size={13} weight={700}>
                    {o}
                  </Label>
                  {n <= 6 && (
                    <Label x={x0 + i * w + w / 2} y={yv(rel) - 6} P={P} size={11} color={P.muted}>
                      {rel.toFixed(3)}
                    </Label>
                  )}
                </g>
              );
            })}
            <rect x={490} y={20} width={142} height={170} rx={14} fill={P.panel} stroke={P.line} />
            <Label x={561} y={46} P={P} size={13} color={P.muted}>
              মোট পরীক্ষা
            </Label>
            <Label x={561} y={80} P={P} size={30} weight={700} color={P.emerald}>
              {s.n}
            </Label>
            <Label x={561} y={112} P={P} size={13} color={P.muted}>
              শেষ ফল
            </Label>
            <Label x={561} y={146} P={P} size={28} weight={700} color={P.amber}>
              {s.last === null ? '—' : E.outcomes[s.last]}
            </Label>
            <line x1={500} y1={214} x2={524} y2={214} stroke={P.rose} strokeWidth={2.5} strokeDasharray="5 4" />
            <Label x={530} y={219} P={P} size={12} anchor="start" color={P.muted}>
              তাত্ত্বিক
            </Label>
            <rect x={500} y={230} width={20} height={12} rx={3} fill={P.emerald} />
            <Label x={530} y={241} P={P} size={12} anchor="start" color={P.muted}>
              পরীক্ষালব্ধ
            </Label>
          </g>
        );
      }}
    </AnimStage>
  );
}

export default function HMathAnim14({ theme }) {
  return (
    <AnimList>
      <Simulation theme={theme} />
    </AnimList>
  );
}
