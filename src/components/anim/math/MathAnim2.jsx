import React, { useState } from 'react';
import { AnimStage, AnimList, Segmented, Readout, Label, seg, easeOut } from '../kit.jsx';
import { scale, Axes, fmt } from '../mkit.jsx';

const U = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const A = [1, 2, 3, 4, 6];
const B = [2, 4, 5, 8];
// element positions by region
const POS = {
  1: [175, 130], 3: [165, 185], 6: [200, 230],
  2: [265, 150], 4: [265, 210],
  5: [345, 140], 8: [355, 210],
  7: [455, 80], 9: [90, 300], 10: [470, 290],
};
const OPS = {
  union: { label: 'A ∪ B', regions: ['a', 'ab', 'b'] },
  inter: { label: 'A ∩ B', regions: ['ab'] },
  diff: { label: 'A \\ B', regions: ['a'] },
  diff2: { label: 'B \\ A', regions: ['b'] },
  compA: { label: "A'", regions: ['b', 'out'] },
  deM: { label: "(A ∪ B)'", regions: ['out'] },
};
const inRegion = (x, r) => {
  const a = A.includes(x);
  const b = B.includes(x);
  return (r === 'a' && a && !b) || (r === 'b' && b && !a) || (r === 'ab' && a && b) || (r === 'out' && !a && !b);
};

function Venn({ theme }) {
  const [op, setOp] = useState('union');
  const o = OPS[op];
  const result = U.filter((x) => o.regions.some((r) => inRegion(x, r)));
  return (
    <AnimStage
      theme={theme}
      resetKey={op}
      staticT={2}
      title="ভেনচিত্রে সেট প্রক্রিয়া"
      desc="U = {1, 2, …, 10}, A = {1, 2, 3, 4, 6}, B = {2, 4, 5, 8}। প্রক্রিয়া বাছাই করলে সংশ্লিষ্ট অংশ রঙিন হয়ে ওঠে আর উপাদানগুলো জ্বলে ওঠে।"
      takeaway={`${o.label} = {${result.join(', ')}}। ডি মরগ্যান যাচাই: (A ∪ B)' = A' ∩ B' — দুটোই {7, 9, 10}।`}
      controls={<Segmented theme={theme} label="প্রক্রিয়া" value={op} onChange={setOp} options={Object.entries(OPS).map(([v, x]) => ({ value: v, label: x.label }))} />}
      readouts={<Readout label={o.label} value={`{${result.join(', ')}}`} />}
    >
      {(t, P) => {
        const k = easeOut(seg(t, 0.1, 0.9));
        const shade = (r) => o.regions.includes(r);
        return (
          <g>
            <defs>
              <mask id="m-noB">
                <rect x={0} y={0} width={640} height={340} fill="white" />
                <circle cx={310} cy={180} r={110} fill="black" />
              </mask>
              <mask id="m-noA">
                <rect x={0} y={0} width={640} height={340} fill="white" />
                <circle cx={210} cy={180} r={110} fill="black" />
              </mask>
              <mask id="m-out">
                <rect x={0} y={0} width={640} height={340} fill="white" />
                <circle cx={210} cy={180} r={110} fill="black" />
                <circle cx={310} cy={180} r={110} fill="black" />
              </mask>
              <clipPath id="c-A">
                <circle cx={210} cy={180} r={110} />
              </clipPath>
            </defs>
            <rect x={30} y={30} width={480} height={290} rx={14} fill="none" stroke={P.muted} strokeWidth={2} />
            <g opacity={k * 0.55}>
              {shade('out') && <rect x={30} y={30} width={480} height={290} rx={14} fill={P.amber} mask="url(#m-out)" />}
              {shade('a') && <circle cx={210} cy={180} r={110} fill={P.emerald} mask="url(#m-noB)" />}
              {shade('b') && <circle cx={310} cy={180} r={110} fill={P.sky} mask="url(#m-noA)" />}
              {shade('ab') && <circle cx={310} cy={180} r={110} fill={P.teal} clipPath="url(#c-A)" />}
            </g>
            <circle cx={210} cy={180} r={110} fill="none" stroke={P.emerald} strokeWidth={3} />
            <circle cx={310} cy={180} r={110} fill="none" stroke={P.sky} strokeWidth={3} />
            <Label x={130} y={70} P={P} size={20} weight={700} color={P.emerald}>
              A
            </Label>
            <Label x={392} y={70} P={P} size={20} weight={700} color={P.sky}>
              B
            </Label>
            <Label x={490} y={52} P={P} size={16} weight={700} anchor="end" color={P.muted}>
              U
            </Label>
            {U.map((x) => {
              const on = result.includes(x);
              const [px, py] = POS[x];
              return (
                <g key={x}>
                  <circle cx={px} cy={py} r={15} fill={on ? P.panel : 'none'} stroke={on ? P.ink : 'none'} strokeWidth={1.5} />
                  <Label x={px} y={py + 5} P={P} size={15} weight={on ? 700 : 500} color={on ? P.ink : P.muted}>
                    {x}
                  </Label>
                </g>
              );
            })}
            <Label x={575} y={120} P={P} size={22} weight={700} color={P.amber}>
              {o.label}
            </Label>
            <Label x={575} y={156} P={P} size={13} color={P.muted}>
              উপাদান সংখ্যা
            </Label>
            <Label x={575} y={190} P={P} size={30} weight={700}>
              {result.length}
            </Label>
          </g>
        );
      }}
    </AnimStage>
  );
}

function FunctionTable({ theme }) {
  const S = scale([60, 16, 330, 306], [-3.6, 3.6], [-8, 6.5]);
  const xs = [-3, -2, -1, 0, 1, 2, 3];
  const f = (x) => 2 * x - 1;
  return (
    <AnimStage
      theme={theme}
      staticT={xs.length * 0.8 + 1}
      title="তালিকা থেকে ফাংশনের লেখচিত্র: y = 2x − 1"
      desc="ডোমেনের প্রতিটি x থেকে একটি করে y বের হচ্ছে, ক্রমজোড় (x, y) লেখচিত্রে বসছে। বিন্দুগুলো একই সরলরেখায় — তাই একে একঘাত (সরলরৈখিক) ফাংশন বলে।"
      takeaway="অন্বয় = ক্রমজোড়ের সেট। যদি প্রতিটি x-এর সাথে ঠিক একটি y মেলে, তবে সেটি ফাংশন। এখানে ডোমেন {−3, …, 3} হলে রেঞ্জ {−7, −5, −3, −1, 1, 3, 5}।"
    >
      {(t, P) => {
        const n = Math.min(xs.length, Math.floor(t / 0.8) + 1);
        return (
          <g>
            <Axes S={S} P={P} step={1} labelEvery={2} />
            {n === xs.length && <line x1={S.X(-3.3)} y1={S.Y(f(-3.3))} x2={S.X(3.4)} y2={S.Y(f(3.4))} stroke={P.emerald} strokeWidth={3} className="fade-in" />}
            {xs.slice(0, n).map((x) => (
              <circle key={x} cx={S.X(x)} cy={S.Y(f(x))} r={6} fill={P.amber} />
            ))}
            {/* table */}
            <rect x={420} y={16} width={200} height={300} rx={12} fill={P.panel} stroke={P.line} />
            <Label x={470} y={42} P={P} size={14} weight={700} color={P.muted}>
              x
            </Label>
            <Label x={570} y={42} P={P} size={14} weight={700} color={P.muted}>
              y = 2x − 1
            </Label>
            <line x1={430} y1={52} x2={610} y2={52} stroke={P.line} />
            {xs.map((x, i) => (
              <g key={x} opacity={i < n ? 1 : 0.25}>
                <Label x={470} y={82 + i * 33} P={P} size={15} weight={600}>
                  {x}
                </Label>
                <Label x={570} y={82 + i * 33} P={P} size={15} weight={700} color={i < n ? P.amber : P.muted}>
                  {fmt(f(x), 0)}
                </Label>
              </g>
            ))}
          </g>
        );
      }}
    </AnimStage>
  );
}

export default function MathAnim2({ theme }) {
  return (
    <AnimList>
      <Venn theme={theme} />
      <FunctionTable theme={theme} />
    </AnimList>
  );
}
