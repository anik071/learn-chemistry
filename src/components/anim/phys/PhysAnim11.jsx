import React, { useState } from 'react';
import { AnimStage, AnimList, Slider, Readout, Label, Arrow } from '../kit.jsx';

// conventional-current path (clockwise) from battery + to battery −
const LOOP = [
  [70, 150],
  [70, 60],
  [370, 60],
  [370, 290],
  [70, 290],
  [70, 196],
];
const SEGS = LOOP.slice(1).map((p, i) => Math.hypot(p[0] - LOOP[i][0], p[1] - LOOP[i][1]));
const TOTAL = SEGS.reduce((a, b) => a + b, 0);
function at(u) {
  let d = (((u % 1) + 1) % 1) * TOTAL;
  for (let i = 0; i < SEGS.length; i++) {
    if (d <= SEGS[i]) {
      const k = d / SEGS[i];
      return [LOOP[i][0] + (LOOP[i + 1][0] - LOOP[i][0]) * k, LOOP[i][1] + (LOOP[i + 1][1] - LOOP[i][1]) * k];
    }
    d -= SEGS[i];
  }
  return LOOP[0];
}

function OhmsLaw({ theme }) {
  const [V, setV] = useState(6);
  const [R, setR] = useState(4);
  const I = V / R;
  const Pw = V * I;
  return (
    <AnimStage
      theme={theme}
      staticT={1}
      title="ওহমের সূত্র: V = IR — চোখে দেখা বিদ্যুৎপ্রবাহ"
      desc="নীল বিন্দুগুলো ইলেকট্রন — ব্যাটারির ঋণাত্মক প্রান্ত থেকে বের হয়ে ধনাত্মক প্রান্তে ফেরে। লাল তীর প্রচলিত তড়িৎপ্রবাহের দিক। বিভব বাড়াও বা রোধ কমাও — প্রবাহ ও বাতির উজ্জ্বলতা বদলাবে।"
      takeaway="তাপমাত্রা স্থির থাকলে পরিবাহীর মধ্য দিয়ে প্রবাহ বিভব পার্থক্যের সমানুপাতিক: I = V/R। V–I লেখচিত্র মূলবিন্দুগামী সরলরেখা, যার ঢাল 1/R। ক্ষমতা P = VI = I²R — তাই প্রবাহ বাড়লে বাতি উজ্জ্বল হয়।"
      controls={
        <>
          <Slider label="ব্যাটারির বিভব (V)" value={V} min={1} max={12} unit=" V" onChange={setV} />
          <Slider label="রোধ (R)" value={R} min={2} max={20} unit=" Ω" onChange={setR} />
        </>
      }
      readouts={
        <>
          <Readout label="প্রবাহ I = V/R" value={`${I.toFixed(2)} A`} />
          <Readout label="ক্ষমতা P = VI" value={`${Pw.toFixed(1)} W`} tone="amber" />
        </>
      }
    >
      {(t, P) => {
        const glow = Math.min(1, Pw / 30);
        const speed = 0.05 + I * 0.05;
        const nE = 22;
        const gx0 = 440;
        const gx1 = 620;
        const gy0 = 290;
        const gy1 = 70;
        const iMax = 6;
        const vMax = 12;
        const px = (v) => gx0 + (v / vMax) * (gx1 - gx0);
        const py = (i) => gy0 - (i / iMax) * (gy0 - gy1);
        const lineEnd = Math.min(vMax, iMax * R);
        return (
          <g>
            <polyline points={LOOP.map((p) => p.join(',')).join(' ')} fill="none" stroke={P.muted} strokeWidth={4} strokeLinejoin="round" />
            {/* battery */}
            <rect x={56} y={150} width={28} height={46} fill={P.stage} />
            <line x1={50} y1={158} x2={90} y2={158} stroke={P.ink} strokeWidth={4} />
            <line x1={60} y1={172} x2={80} y2={172} stroke={P.ink} strokeWidth={6} />
            <line x1={50} y1={180} x2={90} y2={180} stroke={P.ink} strokeWidth={4} />
            <line x1={60} y1={192} x2={80} y2={192} stroke={P.ink} strokeWidth={6} />
            <Label x={100} y={160} P={P} size={15} anchor="start" weight={700} color={P.rose}>
              +
            </Label>
            <Label x={100} y={200} P={P} size={18} anchor="start" weight={700} color={P.blue}>
              −
            </Label>
            <Label x={30} y={180} P={P} size={14} anchor="end" weight={700}>
              {V}V
            </Label>
            {/* resistor */}
            <rect x={160} y={48} width={110} height={24} fill={P.stage} />
            <polyline points="160,60 170,46 185,74 200,46 215,74 230,46 245,74 260,46 270,60" fill="none" stroke={P.ink} strokeWidth={3.5} strokeLinejoin="round" />
            <Label x={215} y={36} P={P} size={14} weight={700}>
              R = {R} Ω
            </Label>
            {/* bulb */}
            <circle cx={370} cy={172} r={44} fill={P.yellow} opacity={glow * 0.35} />
            <circle cx={370} cy={172} r={22} fill={P.stage} stroke={P.ink} strokeWidth={3} />
            <circle cx={370} cy={172} r={18} fill={P.yellow} opacity={0.15 + glow * 0.85} />
            <path d="M358 180 q6 -16 12 0 q6 -16 12 0" fill="none" stroke={P.amber} strokeWidth={2} />
            {/* ammeter */}
            <circle cx={220} cy={290} r={20} fill={P.panel} stroke={P.ink} strokeWidth={3} />
            <Label x={220} y={296} P={P} size={16} weight={700}>
              A
            </Label>
            <Label x={220} y={330} P={P} size={14} weight={700} color={P.emerald}>
              {I.toFixed(2)} A
            </Label>
            {/* electrons move opposite to conventional current */}
            {Array.from({ length: nE }, (_, i) => {
              const [x, y] = at(i / nE - t * speed);
              if (x > 50 && x < 92 && y > 150 && y < 196) return null;
              return <circle key={i} cx={x} cy={y} r={4.5} fill={P.sky} />;
            })}
            <Arrow x1={110} y1={82} x2={150} y2={82} color={P.rose} width={2.5} />
            <Arrow x1={392} y1={236} x2={392} y2={262} color={P.rose} width={2.5} />
            <Label x={100} y={110} P={P} size={12} anchor="start" color={P.rose}>
              প্রচলিত প্রবাহ
            </Label>

            {/* V–I graph */}
            <line x1={gx0} y1={gy0} x2={gx1} y2={gy0} stroke={P.line} strokeWidth={2} />
            <line x1={gx0} y1={gy0} x2={gx0} y2={gy1 - 6} stroke={P.line} strokeWidth={2} />
            <line x1={px(0)} y1={py(0)} x2={px(lineEnd)} y2={py(lineEnd / R)} stroke={P.emerald} strokeWidth={3} />
            <circle cx={px(V)} cy={py(I)} r={7} fill={P.amber} />
            <line x1={px(V)} y1={py(I)} x2={px(V)} y2={gy0} stroke={P.amber} strokeDasharray="3 4" />
            <line x1={px(V)} y1={py(I)} x2={gx0} y2={py(I)} stroke={P.amber} strokeDasharray="3 4" />
            <Label x={gx0} y={gy1 - 14} P={P} size={13} anchor="start" color={P.muted}>
              I (A)
            </Label>
            <Label x={gx1} y={gy0 + 20} P={P} size={13} anchor="end" color={P.muted}>
              V (ভোল্ট) →
            </Label>
            <Label x={gx1} y={gy1 + 10} P={P} size={13} anchor="end" weight={700} color={P.emerald}>
              ঢাল = 1/R
            </Label>
          </g>
        );
      }}
    </AnimStage>
  );
}

export default function PhysAnim11({ theme }) {
  return (
    <AnimList>
      <OhmsLaw theme={theme} />
    </AnimList>
  );
}
