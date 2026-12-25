import React, { useState } from 'react';
import { AnimStage, AnimList, Segmented, Readout, Label, Arrow, seg, easeOut, lerp } from '../kit.jsx';
import { scale, Axes, fnPath, ClipBox, fmt } from '../mkit.jsx';

const PRESETS = {
  bij: { label: 'f(x) = 2x + 1', A: [1, 2, 3, 4], B: [3, 5, 7, 9], map: [[0, 0], [1, 1], [2, 2], [3, 3]], one: true, onto: true, fn: true },
  one: { label: 'f(x) = 2x', A: [1, 2, 3], B: [2, 4, 6, 8], map: [[0, 0], [1, 1], [2, 2]], one: true, onto: false, fn: true },
  many: { label: 'f(x) = x²', A: [-2, -1, 1, 2], B: [1, 4, 9], map: [[0, 1], [1, 0], [2, 0], [3, 1]], one: false, onto: false, fn: true },
  not: { label: 'ফাংশন নয়', A: [1, 2, 3], B: ['a', 'b', 'c'], map: [[0, 0], [0, 1], [1, 2]], one: false, onto: false, fn: false },
};

function Mapping({ theme }) {
  const [k, setK] = useState('bij');
  const p = PRESETS[k];
  const STEP = 0.8;
  const verdict = !p.fn
    ? '1 থেকে দুটি তীর আর 3 থেকে কোনো তীর নেই — তাই এটি ফাংশন নয়, শুধু একটি অন্বয়।'
    : p.one && p.onto
      ? 'প্রতিটি x-এর একটি করে ছবি, কোনো দুটি x একই ছবিতে যায় না, আর কোডোমেনের সব উপাদান ব্যবহৃত — এক-এক ও সার্বিক, তাই বিপরীত ফাংশন আছে।'
      : p.one
        ? 'এক-এক, কিন্তু 8-এ কোনো তীর পৌঁছায়নি — তাই সার্বিক নয়।'
        : '−2 ও 2 দুজনেই 4-এ যায় — এক-এক নয়; 9 খালি থাকায় সার্বিকও নয়।';
  return (
    <AnimStage
      theme={theme}
      resetKey={k}
      staticT={6}
      title="অন্বয় না ফাংশন? তীর গুনে বিচার করো"
      desc="ফাংশন = ডোমেনের প্রতিটি উপাদান থেকে ঠিক একটি তীর। এক-এক = কোনো দুই তীর একই উপাদানে পড়ে না। সার্বিক = কোডোমেনের প্রতিটি উপাদানে অন্তত একটি তীর।"
      takeaway={verdict}
      controls={<Segmented theme={theme} label="উদাহরণ বাছাই করো" value={k} onChange={setK} options={Object.entries(PRESETS).map(([v, o]) => ({ value: v, label: o.label }))} />}
    >
      {(t, P) => {
        const ay = (i) => 70 + (i * 200) / Math.max(1, p.A.length - 1);
        const by = (j) => 70 + (j * 200) / Math.max(1, p.B.length - 1);
        const done = t > p.map.length * STEP + 0.6;
        const hit = new Set(p.map.map(([, j]) => j));
        const checks = [
          ['ফাংশন', p.fn],
          ['এক-এক', p.one],
          ['সার্বিক', p.onto],
        ];
        return (
          <g>
            <ellipse cx={130} cy={170} rx={62} ry={140} fill={P.sky} opacity={0.08} stroke={P.sky} strokeWidth={2} />
            <ellipse cx={380} cy={170} rx={62} ry={140} fill={P.emerald} opacity={0.08} stroke={P.emerald} strokeWidth={2} />
            <Label x={130} y={22} P={P} size={14} color={P.sky}>
              ডোমেন A
            </Label>
            <Label x={380} y={22} P={P} size={14} color={P.emerald}>
              কোডোমেন B
            </Label>
            {p.map.map(([i, j], n) => {
              const u = easeOut(seg(t, n * STEP, n * STEP + 0.6));
              if (u <= 0) return null;
              const x1 = 148;
              const y1 = ay(i);
              const x2 = lerp(x1, 360, u);
              const y2 = lerp(y1, by(j), u);
              const bad = !p.fn && i === 0;
              return <Arrow key={n} x1={x1} y1={y1} x2={x2} y2={y2} color={bad ? P.rose : P.amber} width={2.5} />;
            })}
            {p.A.map((v, i) => (
              <g key={`a${i}`}>
                <circle cx={130} cy={ay(i)} r={16} fill={P.panel} stroke={P.sky} strokeWidth={2} />
                <Label x={130} y={ay(i) + 5} P={P} size={14}>
                  {v}
                </Label>
              </g>
            ))}
            {p.B.map((v, j) => (
              <g key={`b${j}`}>
                <circle cx={380} cy={by(j)} r={16} fill={done && !hit.has(j) ? P.faint : P.panel} stroke={done && !hit.has(j) ? P.rose : P.emerald} strokeWidth={2} strokeDasharray={done && !hit.has(j) ? '4 3' : ''} />
                <Label x={380} y={by(j) + 5} P={P} size={14}>
                  {v}
                </Label>
              </g>
            ))}
            {done &&
              checks.map(([name, ok], n) => (
                <g key={name} className="fade-in">
                  <rect x={480} y={92 + n * 56} width={140} height={42} rx={12} fill={ok ? P.emerald : P.rose} opacity={0.14} />
                  <Label x={496} y={119 + n * 56} P={P} size={15} anchor="start" weight={700} color={ok ? P.emerald : P.rose}>
                    {ok ? '✓' : '✗'} {name}
                  </Label>
                </g>
              ))}
          </g>
        );
      }}
    </AnimStage>
  );
}

const INV = {
  lin: { label: 'f(x) = 2x + 1', f: (x) => 2 * x + 1, g: (x) => (x - 1) / 2, from: -2.5, to: 1.8, gText: 'f⁻¹(x) = (x − 1)/2' },
  sq: { label: 'f(x) = x², x ≥ 0', f: (x) => x * x, g: (x) => Math.sqrt(x), from: 0, to: 2.2, gText: 'f⁻¹(x) = √x' },
};

function Inverse({ theme }) {
  const [k, setK] = useState('sq');
  const c = INV[k];
  const S = scale([130, 18, 380, 304], [-3, 5], [-3, 5]);
  return (
    <AnimStage
      theme={theme}
      resetKey={k}
      staticT={4}
      title="বিপরীত ফাংশন = y = x রেখায় আয়না"
      desc="f-এর লেখচিত্রের একটি বিন্দু (a, b) চলছে; তার প্রতিবিম্ব (b, a) আঁকছে f⁻¹-এর লেখচিত্র।"
      takeaway="f(a) = b হলে f⁻¹(b) = a — তাই প্রতিটি বিন্দুর স্থানাঙ্ক অদলবদল হয়, আর পুরো লেখচিত্র y = x রেখার সাপেক্ষে উল্টে যায়।"
      controls={<Segmented theme={theme} label="ফাংশন" value={k} onChange={setK} options={Object.entries(INV).map(([v, o]) => ({ value: v, label: o.label }))} />}
      readouts={
        <>
          <Readout label="f" value={c.label} />
          <Readout label="বিপরীত" value={c.gText} tone="sky" />
        </>
      }
    >
      {(t, P) => {
        const u = (Math.sin(t * 0.8 - Math.PI / 2) + 1) / 2;
        const a = lerp(c.from, c.to, u);
        const b = c.f(a);
        const drawn = Math.min(1, t / 4);
        const gFrom = Math.min(c.f(c.from), c.f(c.to));
        const gTo = lerp(gFrom, Math.max(c.f(c.from), c.f(c.to)), drawn);
        return (
          <g>
            <ClipBox id="inv-clip" S={S} />
            <Axes S={S} P={P} />
            <g clipPath="url(#inv-clip)">
              <path d={fnPath((x) => x, S)} stroke={P.muted} strokeDasharray="6 6" strokeWidth={2} fill="none" />
              <path d={fnPath(c.f, S, 200, c.from, c.to)} stroke={P.emerald} strokeWidth={3.5} fill="none" />
              <path d={fnPath(c.g, S, 200, gFrom, gTo)} stroke={P.sky} strokeWidth={3.5} fill="none" />
              <line x1={S.X(a)} y1={S.Y(b)} x2={S.X(b)} y2={S.Y(a)} stroke={P.amber} strokeWidth={2} strokeDasharray="4 4" />
              <circle cx={S.X(a)} cy={S.Y(b)} r={7} fill={P.emerald} />
              <circle cx={S.X(b)} cy={S.Y(a)} r={7} fill={P.sky} />
            </g>
            <Label x={S.X(4.3)} y={S.Y(4.3) - 8} P={P} size={13} color={P.muted}>
              y = x
            </Label>
            <Label x={520} y={60} P={P} size={14} anchor="start" weight={700} color={P.emerald}>
              ({fmt(a, 1)}, {fmt(b, 1)})
            </Label>
            <Label x={520} y={84} P={P} size={12} anchor="start" color={P.muted}>
              f-এর বিন্দু
            </Label>
            <Label x={520} y={124} P={P} size={14} anchor="start" weight={700} color={P.sky}>
              ({fmt(b, 1)}, {fmt(a, 1)})
            </Label>
            <Label x={520} y={148} P={P} size={12} anchor="start" color={P.muted}>
              f⁻¹-এর বিন্দু
            </Label>
          </g>
        );
      }}
    </AnimStage>
  );
}

export default function HMathAnim1({ theme }) {
  return (
    <AnimList>
      <Mapping theme={theme} />
      <Inverse theme={theme} />
    </AnimList>
  );
}
