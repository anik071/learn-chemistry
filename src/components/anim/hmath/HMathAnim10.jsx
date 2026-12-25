import React, { useState } from 'react';
import { AnimStage, AnimList, Slider, Label, seg, easeOut } from '../kit.jsx';

const SUP = ['⁰', '¹', '²', '³', '⁴', '⁵', '⁶', '⁷', '⁸', '⁹'];
const pw = (v, k) => (k === 0 ? '' : k === 1 ? v : v + SUP[k]);

function pascal(n) {
  const rows = [[1]];
  for (let i = 1; i <= n; i++) {
    const prev = rows[i - 1];
    rows.push(Array.from({ length: i + 1 }, (_, j) => (prev[j - 1] || 0) + (prev[j] || 0)));
  }
  return rows;
}

function Pascal({ theme }) {
  const [n, setN] = useState(5);
  const rows = pascal(n);
  const STEP = 0.9;
  const terms = rows[n].map((c, r) => `${c === 1 ? '' : c}${pw('a', n - r)}${pw('b', r)}` || '1');
  return (
    <AnimStage
      theme={theme}
      resetKey={n}
      staticT={(n + 1) * STEP + 1}
      title="প্যাসকেলের ত্রিভুজ থেকে দ্বিপদী বিস্তৃতি"
      desc="প্রতিটি সারি তৈরি হচ্ছে উপরের দুটি সংখ্যা যোগ করে। শেষ সারির সংখ্যাগুলোই (a + b)ⁿ-এর বিস্তৃতির সহগ।"
      takeaway={`(a + b)${SUP[n] || n} = ${terms.join(' + ')}। n-তম সারির r-তম সংখ্যা = ⁿCᵣ = n!/(r!(n − r)!)। a-এর ঘাত n থেকে 0 পর্যন্ত কমে, b-এর ঘাত 0 থেকে n পর্যন্ত বাড়ে।`}
      controls={<Slider label="ঘাত n" value={n} min={1} max={8} onChange={setN} />}
    >
      {(t, P) => {
        const dx = 58;
        const dy = Math.min(34, 250 / (n + 1));
        const cx = 320;
        const top = 26;
        const curRow = Math.min(n, Math.floor(t / STEP));
        return (
          <g>
            {rows.map((row, i) =>
              row.map((v, j) => {
                const x = cx + (j - i / 2) * dx;
                const y = top + i * dy;
                const k = easeOut(seg(t, i * STEP + j * 0.06, i * STEP + j * 0.06 + 0.4));
                if (k <= 0) return null;
                const last = i === n;
                const active = i === curRow && t < (n + 1) * STEP;
                return (
                  <g key={`${i}-${j}`} opacity={k}>
                    {active && i > 0 && j > 0 && <line x1={cx + (j - 1 - (i - 1) / 2) * dx} y1={top + (i - 1) * dy + 8} x2={x} y2={y - 10} stroke={P.amber} strokeWidth={1.5} />}
                    {active && i > 0 && j < i && <line x1={cx + (j - (i - 1) / 2) * dx} y1={top + (i - 1) * dy + 8} x2={x} y2={y - 10} stroke={P.amber} strokeWidth={1.5} />}
                    <circle cx={x} cy={y} r={Math.min(16, dy / 2 - 1)} fill={last ? P.emerald : active ? P.amber : P.panel} fillOpacity={last ? 0.2 : active ? 0.2 : 1} stroke={last ? P.emerald : P.line} strokeWidth={1.5} />
                    <Label x={x} y={y + 5} P={P} size={v > 99 ? 11 : 13} weight={700} color={last ? P.emerald : P.ink}>
                      {v}
                    </Label>
                  </g>
                );
              })
            )}
            {t > (n + 1) * STEP && (
              <g className="fade-in">
                <rect x={16} y={300} width={608} height={34} rx={10} fill={P.panel} stroke={P.emerald} strokeOpacity={0.5} />
                <Label x={320} y={322} P={P} size={n > 6 ? 11 : 13} weight={700} color={P.emerald}>
                  (a + b){SUP[n]} = {terms.join(' + ')}
                </Label>
              </g>
            )}
          </g>
        );
      }}
    </AnimStage>
  );
}

export default function HMathAnim10({ theme }) {
  return (
    <AnimList>
      <Pascal theme={theme} />
    </AnimList>
  );
}
