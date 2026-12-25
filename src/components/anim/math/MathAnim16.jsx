import React, { useState } from 'react';
import { AnimStage, AnimList, Slider, Label, Readout, seg, easeInOut, lerp } from '../kit.jsx';

function CircleArea({ theme }) {
  const [n, setN] = useState(12);
  const r = 90;
  return (
    <AnimStage
      theme={theme}
      resetKey={n}
      staticT={5}
      title="বৃত্তের ক্ষেত্রফল কেন πr²?"
      desc="বৃত্তটিকে সমান কয়েকটি বৃত্তকলায় কেটে একটি উপরে-একটি নিচে করে পাশাপাশি সাজানো হচ্ছে। টুকরো যত বেশি, আকৃতিটি তত বেশি একটি আয়তক্ষেত্রের মতো — যার দৈর্ঘ্য পরিধির অর্ধেক (πr) আর প্রস্থ r।"
      takeaway={`ক্ষেত্রফল ≈ দৈর্ঘ্য × প্রস্থ = πr × r = πr²। এখানে ${n}টি টুকরো; স্লাইডার বাড়ালে কিনারা আরও সোজা হয়।`}
      controls={<Slider label="বৃত্তকলার সংখ্যা" value={n} min={4} max={32} step={2} onChange={setN} />}
    >
      {(t, P) => {
        const k = easeInOut(seg(t, 1, 3.5));
        const C = [150, 170];
        const dth = (2 * Math.PI) / n;
        const arcLen = r * dth;
        const W = (n / 2) * arcLen;
        const x0 = 640 - W - 40 > 320 ? 330 : 640 - W - 30;
        const base = 260;
        return (
          <g>
            {Array.from({ length: n }, (_, i) => {
              const up = i % 2 === 0;
              const mid0 = -Math.PI / 2 + (i + 0.5) * dth; // original direction of sector centre
              // target: sector apex at bottom (up) pointing up, or apex at top pointing down
              const j = Math.floor(i / 2);
              const tx = up ? x0 + j * arcLen + arcLen / 2 : x0 + j * arcLen + arcLen;
              const ty = up ? base : base - r * Math.cos(dth / 2);
              const tdir = up ? -Math.PI / 2 : Math.PI / 2;
              const x = lerp(C[0], tx, k);
              const y = lerp(C[1], ty, k);
              const rot = lerp(0, tdir - mid0, k);
              const a1 = mid0 - dth / 2 + rot;
              const a2 = mid0 + dth / 2 + rot;
              const p1 = [x + r * Math.cos(a1), y + r * Math.sin(a1)];
              const p2 = [x + r * Math.cos(a2), y + r * Math.sin(a2)];
              return <path key={i} d={`M${x} ${y} L${p1[0]} ${p1[1]} A${r} ${r} 0 0 1 ${p2[0]} ${p2[1]} Z`} fill={up ? P.emerald : P.sky} fillOpacity={0.5} stroke={P.panel} strokeWidth={1} />;
            })}
            {k < 0.05 && (
              <>
                <line x1={C[0]} y1={C[1]} x2={C[0] + r} y2={C[1]} stroke={P.ink} strokeWidth={2} />
                <Label x={C[0] + r / 2} y={C[1] - 8} P={P} size={14} weight={700}>r</Label>
              </>
            )}
            {k >= 1 && (
              <g>
                <line x1={x0} y1={base + 18} x2={x0 + W} y2={base + 18} stroke={P.amber} strokeWidth={2} />
                <Label x={x0 + W / 2} y={base + 38} P={P} size={14} weight={700} color={P.amber}>πr (পরিধির অর্ধেক)</Label>
                <line x1={x0 - 14} y1={base} x2={x0 - 14} y2={base - r} stroke={P.rose} strokeWidth={2} />
                <Label x={x0 - 22} y={base - r / 2 + 5} P={P} size={14} weight={700} color={P.rose} anchor="end">r</Label>
                <Label x={x0 + W / 2} y={base - r - 18} P={P} size={16} weight={700}>ক্ষেত্রফল = πr × r = πr²</Label>
              </g>
            )}
          </g>
        );
      }}
    </AnimStage>
  );
}

function CylinderNet({ theme }) {
  const [rr, setR] = useState(3);
  const [h, setH] = useState(6);
  const lat = 2 * Math.PI * rr * h;
  const tot = lat + 2 * Math.PI * rr * rr;
  const vol = Math.PI * rr * rr * h;
  return (
    <AnimStage
      theme={theme}
      resetKey={`${rr}-${h}`}
      staticT={4}
      title="বেলনের বক্রতল খুললে একটি আয়তক্ষেত্র"
      desc="বেলনের গায়ের কাগজটি কেটে খুলে ফেললে একটি আয়তক্ষেত্র পাই — দৈর্ঘ্য ভূমির পরিধি 2πr, প্রস্থ উচ্চতা h। দুই প্রান্তের দুটি বৃত্তও যোগ করলে সমগ্রতলের ক্ষেত্রফল।"
      takeaway={`বক্রতল = 2πrh = ${lat.toFixed(1)} বর্গসেমি; সমগ্রতল = 2πr(r + h) = ${tot.toFixed(1)} বর্গসেমি; আয়তন = πr²h = ${vol.toFixed(1)} ঘনসেমি (r = ${rr}, h = ${h})।`}
      controls={
        <>
          <Slider label="ব্যাসার্ধ r" value={rr} min={1} max={4} unit=" সেমি" onChange={setR} />
          <Slider label="উচ্চতা h" value={h} min={2} max={8} unit=" সেমি" onChange={setH} />
        </>
      }
      readouts={
        <>
          <Readout label="বক্রতল" value={lat.toFixed(1)} />
          <Readout label="আয়তন" value={vol.toFixed(1)} tone="sky" />
        </>
      }
    >
      {(t, P) => {
        const k = easeInOut(seg(t, 0.8, 3));
        const s = Math.min(24, 250 / h, 360 / (2 * Math.PI * rr + 1), 290 / (h + 4 * rr + 1));
        const R = rr * s;
        const H = h * s;
        const cx = 120;
        const topY = 170 - H / 2;
        // unrolled rectangle grows from width 0 at cylinder's right edge to 2πR
        const W = 2 * Math.PI * R;
        const rx = 240;
        const shown = W * k;
        return (
          <g>
            {/* cylinder */}
            <ellipse cx={cx} cy={topY + H} rx={R} ry={R * 0.3} fill={P.sky} fillOpacity={0.15} stroke={P.sky} strokeWidth={2} />
            <rect x={cx - R} y={topY} width={2 * R} height={H} fill={P.emerald} fillOpacity={0.35 * (1 - k)} stroke="none" />
            <line x1={cx - R} y1={topY} x2={cx - R} y2={topY + H} stroke={P.ink} strokeWidth={2} />
            <line x1={cx + R} y1={topY} x2={cx + R} y2={topY + H} stroke={P.ink} strokeWidth={2} />
            <ellipse cx={cx} cy={topY} rx={R} ry={R * 0.3} fill={P.sky} fillOpacity={0.3} stroke={P.sky} strokeWidth={2} />
            <line x1={cx} y1={topY} x2={cx + R} y2={topY} stroke={P.rose} strokeWidth={2} />
            <Label x={cx + R / 2} y={topY - 6} P={P} size={12} weight={700} color={P.rose}>r</Label>
            <Label x={cx - R - 10} y={topY + H / 2} P={P} size={13} weight={700} anchor="end">h</Label>
            {/* unrolled sheet */}
            <rect x={rx} y={topY} width={shown} height={H} fill={P.emerald} fillOpacity={0.35} stroke={P.emerald} strokeWidth={2} />
            {k >= 1 && (
              <>
                <circle cx={rx + W / 2} cy={topY - R - 6} r={R} fill={P.sky} fillOpacity={0.3} stroke={P.sky} strokeWidth={2} />
                <circle cx={rx + W / 2} cy={topY + H + R + 6} r={R} fill={P.sky} fillOpacity={0.3} stroke={P.sky} strokeWidth={2} />
                <Label x={rx + W / 2} y={topY + H / 2 + 6} P={P} size={15} weight={700}>2πr × h</Label>
                <Label x={rx + W + 8} y={topY + H / 2 + 5} P={P} size={13} weight={700} anchor="start">h</Label>
                <Label x={rx + W / 4} y={topY - 8} P={P} size={12} weight={700} color={P.amber}>2πr</Label>
              </>
            )}
          </g>
        );
      }}
    </AnimStage>
  );
}

export default function MathAnim16({ theme }) {
  return (
    <AnimList>
      <CircleArea theme={theme} />
      <CylinderNet theme={theme} />
    </AnimList>
  );
}
