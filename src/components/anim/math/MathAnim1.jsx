import React from 'react';
import { AnimStage, AnimList, Label, seg, easeInOut, lerp } from '../kit.jsx';

// number, where it belongs (deepest set), position inside that ring
const NUMS = [
  { t: '7', set: 'N', x: 300, y: 178 },
  { t: '2', set: 'N', x: 340, y: 198 },
  { t: '0', set: 'Z', x: 236, y: 140 },
  { t: '−3', set: 'Z', x: 410, y: 150 },
  { t: '½', set: 'Q', x: 176, y: 108 },
  { t: '0.3̇', set: 'Q', x: 470, y: 112 },
  { t: '−2/5', set: 'Q', x: 230, y: 258 },
  { t: '√2', set: 'R', x: 96, y: 92 },
  { t: 'π', set: 'R', x: 556, y: 120 },
  { t: '1.4142…', set: 'R', x: 500, y: 268 },
];
const RINGS = [
  { id: 'R', label: 'বাস্তব R', rx: 300, ry: 150, c: 'sky' },
  { id: 'Q', label: 'মূলদ Q', rx: 225, ry: 112, c: 'teal' },
  { id: 'Z', label: 'পূর্ণসংখ্যা Z', rx: 150, ry: 74, c: 'emerald' },
  { id: 'N', label: 'স্বাভাবিক N', rx: 72, ry: 38, c: 'amber' },
];

function Classify({ theme }) {
  const STEP = 1;
  return (
    <AnimStage
      theme={theme}
      staticT={NUMS.length * STEP + 1}
      title="সংখ্যার পরিবার: প্রতিটি সংখ্যা নিজের ঘরে যায়"
      desc="নিচ থেকে একেকটি সংখ্যা উঠে এসে সবচেয়ে ছোট যে সেটে পড়ে সেখানে বসছে। মনে রাখো — ভেতরের সেটের সংখ্যা বাইরের সব সেটেরও সদস্য।"
      takeaway="N ⊂ Z ⊂ Q ⊂ R। মূলদ বৃত্তের বাইরে কিন্তু R-এর ভেতরের অংশটুকু হলো অমূলদ সংখ্যা — √2, π, 1.4142… (অসীম অনাবৃত্ত দশমিক)।"
    >
      {(t, P) => {
        const cx = 320;
        const cy = 175;
        return (
          <g>
            {RINGS.map((r) => (
              <g key={r.id}>
                <ellipse cx={cx} cy={cy} rx={r.rx} ry={r.ry} fill={P[r.c]} fillOpacity={0.1} stroke={P[r.c]} strokeWidth={2} />
                <Label x={cx} y={cy - r.ry + 18} P={P} size={13} weight={700} color={P[r.c]}>
                  {r.label}
                </Label>
              </g>
            ))}
            <Label x={cx - 270} y={cy + 4} P={P} size={12} color={P.sky} anchor="start">
              অমূলদ
            </Label>
            {NUMS.map((n, i) => {
              const k = easeInOut(seg(t, i * STEP, i * STEP + 0.8));
              if (k <= 0) return null;
              const x = lerp(cx, n.x, k);
              const y = lerp(338, n.y, k);
              const ring = RINGS.find((r) => r.id === n.set);
              return (
                <g key={n.t}>
                  <rect x={x - Math.max(26, n.t.length * 5)} y={y - 14} width={Math.max(52, n.t.length * 10)} height={26} rx={13} fill={P.panel} stroke={P[ring.c]} strokeWidth={2} />
                  <Label x={x} y={y + 5} P={P} size={13} weight={700}>
                    {n.t}
                  </Label>
                </g>
              );
            })}
          </g>
        );
      }}
    </AnimStage>
  );
}

function SqrtTwo({ theme }) {
  return (
    <AnimStage
      theme={theme}
      staticT={6.5}
      title="সংখ্যারেখায় √2 খুঁজে বের করা"
      desc="0 থেকে 1 পর্যন্ত একক বর্গ আঁকা হলো। এর কর্ণ OB = √(1² + 1²) = √2। কম্পাসের কাঁটা O-তে রেখে কর্ণকে ঘুরিয়ে সংখ্যারেখায় নামালে √2-এর বিন্দু পাওয়া যায়।"
      takeaway="√2 কোনো ভগ্নাংশ নয়, তবু সংখ্যারেখায় এর একটি নির্দিষ্ট বিন্দু আছে — 1.4142135… এভাবে প্রতিটি বাস্তব সংখ্যা সংখ্যারেখার একটি বিন্দু।"
    >
      {(time, P) => {
        const t = time % 9;
        const U = 190;
        const ox = 120;
        const oy = 260;
        const X = (v) => ox + v * U;
        const sq = easeInOut(seg(t, 0.3, 1.5));
        const diag = easeInOut(seg(t, 1.6, 2.6));
        const rot = easeInOut(seg(t, 3, 5.5));
        const ang = lerp(-Math.PI / 4, 0, rot);
        const r = Math.SQRT2 * U;
        const px = ox + r * Math.cos(ang);
        const py = oy + r * Math.sin(ang);
        return (
          <g>
            <line x1={40} y1={oy} x2={620} y2={oy} stroke={P.muted} strokeWidth={2} />
            {[-0.25, 0, 0.5, 1, 1.5, 2, 2.5].map((v) => (
              <g key={v}>
                <line x1={X(v)} y1={oy - 6} x2={X(v)} y2={oy + 6} stroke={P.muted} strokeWidth={1.5} />
                {Number.isInteger(v) && (
                  <Label x={X(v)} y={oy + 26} P={P} size={15} weight={700}>
                    {v}
                  </Label>
                )}
              </g>
            ))}
            <rect x={X(0)} y={oy - U * sq} width={U} height={U * sq} fill={P.emerald} opacity={0.12} stroke={P.emerald} strokeWidth={2} />
            <Label x={X(0.5)} y={oy - U - 10} P={P} size={13} color={P.emerald} opacity={sq}>
              বাহু = 1
            </Label>
            {diag > 0 && <line x1={X(0)} y1={oy} x2={lerp(X(0), X(1), diag)} y2={lerp(oy, oy - U, diag)} stroke={P.amber} strokeWidth={3.5} />}
            {rot > 0 && (
              <g>
                <path d={`M${X(1)} ${oy - U} A ${r} ${r} 0 0 1 ${px} ${py}`} fill="none" stroke={P.amber} strokeWidth={2} strokeDasharray="6 5" />
                <line x1={X(0)} y1={oy} x2={px} y2={py} stroke={P.amber} strokeWidth={3.5} />
                <circle cx={px} cy={py} r={5} fill={P.amber} />
              </g>
            )}
            {rot >= 1 && (
              <g className="fade-in">
                <circle cx={X(Math.SQRT2)} cy={oy} r={9} fill={P.rose} />
                <Label x={X(Math.SQRT2)} y={oy + 46} P={P} size={18} weight={700} color={P.rose}>
                  √2 ≈ 1.414
                </Label>
              </g>
            )}
            <Label x={X(0) - 10} y={oy - 10} P={P} size={14} weight={700} anchor="end">
              O
            </Label>
            {diag >= 1 && rot < 1 && (
              <Label x={X(0.4)} y={oy - U * 0.55} P={P} size={15} weight={700} color={P.amber}>
                √2
              </Label>
            )}
          </g>
        );
      }}
    </AnimStage>
  );
}

export default function MathAnim1({ theme }) {
  return (
    <AnimList>
      <Classify theme={theme} />
      <SqrtTwo theme={theme} />
    </AnimList>
  );
}
