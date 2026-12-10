import React, { useMemo } from 'react';
import { AnimStage, AnimList, Label, Arrow, rng } from '../kit.jsx';

const ZONES = [
  { y: 262, temp: '~2000°C', eq: 'C + O₂ → CO₂', note: 'গরম বাতাসে কোক পুড়ে প্রচুর তাপ' },
  { y: 222, temp: '~1300°C', eq: 'CO₂ + C → 2CO', note: 'বিজারক CO গ্যাস তৈরি' },
  { y: 170, temp: '~900°C', eq: 'CaCO₃ → CaO + CO₂;  CaO + SiO₂ → CaSiO₃', note: 'চুনাপাথর বালু সরিয়ে ধাতুমল বানায়' },
  { y: 100, temp: '~600°C', eq: 'Fe₂O₃ + 3CO → 2Fe + 3CO₂', note: 'আকরিক বিজারিত হয়ে লোহা' },
];

// furnace half-width at height y (symmetric around x = 200)
function halfW(y) {
  if (y < 40) return 42;
  if (y < 210) return 42 + ((y - 40) / 170) * 52;
  if (y < 280) return 94 - ((y - 210) / 70) * 24;
  return 70;
}

function BlastFurnace({ theme }) {
  const charge = useMemo(() => {
    const r = rng(11);
    return Array.from({ length: 46 }, (_, i) => ({ u: r(), x: r() * 2 - 1, kind: i % 3, sp: 0.04 + r() * 0.03 }));
  }, []);
  const gas = useMemo(() => {
    const r = rng(19);
    return Array.from({ length: 18 }, () => ({ u: r(), x: r() * 2 - 1, sp: 0.18 + r() * 0.1 }));
  }, []);
  const STEP = 2.6;
  return (
    <AnimStage
      theme={theme}
      staticT={STEP * 3 + 1}
      title="বাত্যাচুল্লিতে হেমাটাইট থেকে লোহা নিষ্কাশন"
      desc="উপর থেকে আকরিক (Fe₂O₃), কোক (C) ও চুনাপাথর (CaCO₃) নামে; নিচ থেকে গরম বাতাস ঢোকে। ওঠা-নামার পথে প্রতিটি অঞ্চলে আলাদা বিক্রিয়া ঘটে।"
      takeaway="কোক দুইভাবে কাজ করে — জ্বালানি হিসেবে তাপ দেয় এবং CO তৈরি করে, যা Fe₂O₃-কে বিজারিত করে লোহা বানায়। হালকা ধাতুমল (CaSiO₃) গলিত লোহার উপর ভাসে, তাই দুটো আলাদা ছিদ্র দিয়ে বের করা যায়।"
    >
      {(time, P) => {
        const active = Math.floor(time / STEP) % ZONES.length;
        const colors = ['#1f2937', '#e5e7eb', '#9a3412'];
        const outline = [];
        for (let y = 30; y <= 300; y += 10) outline.push([200 - halfW(y), y]);
        const right = [];
        for (let y = 300; y >= 30; y -= 10) right.push([200 + halfW(y), y]);
        return (
          <g>
            <defs>
              <linearGradient id="heat" x1="0" y1="1" x2="0" y2="0">
                <stop offset="0%" stopColor="#f97316" stopOpacity="0.55" />
                <stop offset="100%" stopColor="#f97316" stopOpacity="0.05" />
              </linearGradient>
            </defs>
            <polygon points={[...outline, ...right].map((p) => p.join(',')).join(' ')} fill="url(#heat)" stroke={P.muted} strokeWidth={4} strokeLinejoin="round" />
            {/* active zone band */}
            <rect x={200 - halfW(ZONES[active].y) + 3} y={ZONES[active].y - 16} width={halfW(ZONES[active].y) * 2 - 6} height={32} fill={P.amber} opacity={0.22} />

            {/* descending charge */}
            {charge.map((c, i) => {
              const u = (c.u + time * c.sp) % 1;
              const y = 40 + u * 230;
              const x = 200 + c.x * (halfW(y) - 12);
              const k = c.kind;
              if (k === 2 && y > 120) return null; // ore reduced to iron by mid-furnace
              if (k === 1 && y > 185) return null; // limestone decomposed
              return k === 0 ? (
                <circle key={i} cx={x} cy={y} r={5} fill={colors[0]} opacity={P.dark ? 0.9 : 0.8} />
              ) : (
                <rect key={i} x={x - 4.5} y={y - 4.5} width={9} height={9} rx={2} fill={colors[k]} stroke={P.muted} strokeWidth={0.8} />
              );
            })}
            {/* rising gas */}
            {gas.map((g, i) => {
              const u = (g.u + time * g.sp) % 1;
              const y = 270 - u * 240;
              const x = 200 + g.x * (halfW(y) - 14) + Math.sin(time * 3 + i) * 4;
              return <circle key={i} cx={x} cy={y} r={4} fill="none" stroke={P.sky} strokeWidth={1.8} opacity={0.8} />;
            })}

            {/* slag + molten iron */}
            <rect x={132} y={282} width={136} height={14} fill="#a8a29e" />
            <rect x={132} y={296} width={136} height={14} fill="#f97316" />
            <rect x={132} y={296} width={136} height={14} fill="#fde047" opacity={0.25 + Math.sin(time * 4) * 0.15} />
            {/* tap holes */}
            <path d={`M130 289 q-26 4 -34 ${26}`} fill="none" stroke="#a8a29e" strokeWidth={5} strokeLinecap="round" />
            <path d={`M270 303 q26 4 32 ${20}`} fill="none" stroke="#f97316" strokeWidth={5} strokeLinecap="round" />
            <Label x={84} y={334} P={P} size={13} color={P.muted}>
              ধাতুমল
            </Label>
            <Label x={312} y={334} P={P} size={13} color={P.orange} weight={700}>
              গলিত লোহা
            </Label>

            {/* hot-air blast */}
            <Arrow x1={70} y1={258} x2={126} y2={258} color={P.orange} width={4} />
            <Arrow x1={330} y1={258} x2={274} y2={258} color={P.orange} width={4} />
            <Label x={44} y={248} P={P} size={12} color={P.orange}>
              গরম বাতাস
            </Label>
            <Arrow x1={200} y1={26} x2={200} y2={6} color={P.sky} />
            <Label x={240} y={18} P={P} size={12} anchor="start" color={P.sky}>
              বর্জ্য গ্যাস
            </Label>

            {/* legend */}
            <g>
              <circle cx={20} cy={60} r={5} fill={colors[0]} />
              <Label x={30} y={65} P={P} size={12} anchor="start">
                কোক
              </Label>
              <rect x={15} y={76} width={9} height={9} fill={colors[1]} stroke={P.muted} />
              <Label x={30} y={85} P={P} size={12} anchor="start">
                চুনাপাথর
              </Label>
              <rect x={15} y={96} width={9} height={9} fill={colors[2]} />
              <Label x={30} y={105} P={P} size={12} anchor="start">
                হেমাটাইট
              </Label>
            </g>

            {/* reaction panel */}
            {ZONES.map((z, i) => {
              const on = i === active;
              const y = 300 - i * 70;
              return (
                <g key={i} opacity={on ? 1 : 0.55}>
                  <line x1={200 + halfW(z.y)} y1={z.y} x2={384} y2={y - 22} stroke={on ? P.amber : P.line} strokeWidth={on ? 2 : 1} strokeDasharray="3 4" />
                  <rect x={384} y={y - 50} width={248} height={60} rx={12} fill={P.panel} stroke={on ? P.amber : P.line} strokeWidth={on ? 2.5 : 1.5} />
                  <Label x={396} y={y - 30} P={P} size={12} anchor="start" color={P.orange} weight={700}>
                    {z.temp}
                  </Label>
                  <Label x={396} y={y - 12} P={P} size={z.eq.length > 30 ? 11 : 14} anchor="start" weight={700}>
                    {z.eq}
                  </Label>
                  <Label x={396} y={y + 4} P={P} size={11.5} anchor="start" color={P.muted} weight={500}>
                    {z.note}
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

export default function ChemAnim10({ theme }) {
  return (
    <AnimList>
      <BlastFurnace theme={theme} />
    </AnimList>
  );
}
