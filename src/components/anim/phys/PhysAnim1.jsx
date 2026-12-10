import React, { useState } from 'react';
import { AnimStage, AnimList, Slider, Readout, Label, seg, easeInOut, lerp } from '../kit.jsx';

/** Draws main scale + vernier for reading L (mm) at x0 + mm * px. */
function Scales({ x0, px, yEdge, L, P, from = 0, to = 60, big = false, hl }) {
  const main = [];
  for (let mm = Math.max(0, Math.floor(from)); mm <= Math.min(60, Math.ceil(to)); mm++) {
    const x = x0 + mm * px;
    const h = mm % 10 === 0 ? (big ? 34 : 16) : mm % 5 === 0 ? (big ? 24 : 11) : big ? 16 : 7;
    const on = hl && mm === hl.main;
    main.push(
      <g key={`m${mm}`}>
        <line x1={x} y1={yEdge} x2={x} y2={yEdge - h} stroke={on ? P.rose : P.ink} strokeWidth={on ? 3 : big ? 2 : 1.2} />
        {mm % 10 === 0 && (
          <Label x={x} y={yEdge - h - 6} P={P} size={big ? 16 : 12} weight={700}>
            {mm / 10}
          </Label>
        )}
      </g>
    );
  }
  const vern = [];
  for (let k = 0; k <= 10; k++) {
    const x = x0 + (L + k * 0.9) * px;
    const h = k === 0 || k === 10 ? (big ? 30 : 14) : k === 5 ? (big ? 24 : 11) : big ? 16 : 8;
    const on = hl && k === hl.v;
    vern.push(
      <g key={`v${k}`}>
        <line x1={x} y1={yEdge} x2={x} y2={yEdge + h} stroke={on ? P.rose : P.emerald} strokeWidth={on ? 3 : big ? 2 : 1.2} />
        {big && (
          <Label x={x} y={yEdge + h + 18} P={P} size={13} color={on ? P.rose : P.emerald} weight={700}>
            {k}
          </Label>
        )}
      </g>
    );
  }
  return (
    <g>
      {main}
      {vern}
    </g>
  );
}

function Vernier({ theme }) {
  const [W, setW] = useState(23.4); // mm
  const M = Math.floor(W + 1e-6);
  const V = Math.round((W - M) * 10);
  return (
    <AnimStage
      theme={theme}
      resetKey={W}
      staticT={4}
      title="ভার্নিয়ার স্কেলে দৈর্ঘ্য মাপা — ধাপে ধাপে"
      desc="বস্তুটি দুই চোয়ালের মাঝে রেখে চোয়াল বন্ধ করো। নিচের বড় করা অংশে দেখো ভার্নিয়ারের কোন দাগটি প্রধান স্কেলের কোনো দাগের সাথে ঠিক মিলে গেছে।"
      takeaway="ভার্নিয়ারের ১০ ঘর = প্রধান স্কেলের ৯ ঘর, তাই ভার্নিয়ার ধ্রুবক VC = 1 mm − 0.9 mm = 0.1 mm = 0.01 cm। পাঠ = প্রধান স্কেল পাঠ (M) + মিলে যাওয়া দাগ (V) × VC।"
      controls={<Slider label="বস্তুর প্রকৃত দৈর্ঘ্য" value={W} min={8} max={45} step={0.1} unit=" mm" format={(v) => v.toFixed(1)} onChange={setW} />}
      readouts={
        <>
          <Readout label="M" value={`${(M / 10).toFixed(1)} cm`} />
          <Readout label="V" value={V} tone="rose" />
          <Readout label="VC" value="0.01 cm" tone="sky" />
          <Readout label="পাঠ = M + V×VC" value={`${(M / 10).toFixed(1)} + ${V}×0.01 = ${(W / 10).toFixed(2)} cm`} tone="amber" />
        </>
      }
    >
      {(t, P) => {
        const px = 580 / 62;
        const x0 = 40;
        const close = easeInOut(seg(t, 1, 3));
        const L = W + Math.max(3, Math.min(14, 50 - W)) * (1 - close);
        const settled = close >= 1;
        const objIn = easeInOut(seg(t, 0, 0.9));
        const jaw = x0 + L * px;
        const hl = settled ? { main: M + V, v: V } : null;
        // inset centred on the vernier
        const ipx = 26;
        const ix0 = 320 - (L + 4.5) * ipx;
        return (
          <g>
            <defs>
              <clipPath id="vinset">
                <rect x={20} y={196} width={600} height={132} rx={12} />
              </clipPath>
            </defs>
            {/* beam */}
            <rect x={24} y={34} width={606} height={44} rx={6} fill={P.panel} stroke={P.muted} strokeWidth={2} />
            <Scales x0={x0} px={px} yEdge={78} L={L} P={P} hl={hl} />
            {/* fixed jaw */}
            <path d={`M24 78 H${x0} V160 Q${x0} 168 ${x0 - 8} 168 H24 Z`} fill={P.muted} opacity={0.85} />
            {/* sliding vernier + jaw */}
            <rect x={jaw - 4} y={78} width={9.5 * px + 8} height={22} rx={3} fill={P.emerald} opacity={0.15} stroke={P.emerald} strokeWidth={1.5} />
            <path d={`M${jaw} 78 V160 Q${jaw} 168 ${jaw + 8} 168 H${jaw + 16} V78 Z`} fill={P.emerald} opacity={0.85} />
            {/* object */}
            <rect x={lerp(-200, x0, objIn)} y={118} width={W * px} height={40} rx={4} fill={P.amber} opacity={0.85} />
            <Label x={lerp(-200, x0, objIn) + (W * px) / 2} y={144} P={P} size={13} weight={700} color="#422006">
              বস্তু
            </Label>
            <Label x={600} y={24} P={P} size={12} anchor="end" color={P.muted}>
              প্রধান স্কেল (cm)
            </Label>

            {/* magnified window */}
            <rect x={20} y={196} width={600} height={132} rx={12} fill={P.panel} stroke={P.line} strokeWidth={2} />
            <g clipPath="url(#vinset)">
              <rect x={ix0 - 1000} y={226} width={3000} height={36} fill={P.faint} />
              <Scales x0={ix0} px={ipx} yEdge={262} L={L} P={P} big hl={hl} from={L - 14} to={L + 24} />
            </g>
            <Label x={34} y={216} P={P} size={12} anchor="start" color={P.muted}>
              বড় করে দেখা অংশ
            </Label>
            {settled && (
              <Label x={606} y={216} P={P} size={13} anchor="end" weight={700} color={P.rose}>
                মিলে যাওয়া দাগ: V = {V}
              </Label>
            )}
          </g>
        );
      }}
    </AnimStage>
  );
}

export default function PhysAnim1({ theme }) {
  return (
    <AnimList>
      <Vernier theme={theme} />
    </AnimList>
  );
}
