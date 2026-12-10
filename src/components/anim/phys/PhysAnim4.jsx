import React, { useState } from 'react';
import { AnimStage, AnimList, Slider, Segmented, Label } from '../kit.jsx';

const g = 9.8;
const Lm = 2; // metres
const m = 1; // kg

function Pendulum({ theme }) {
  const [deg, setDeg] = useState(40);
  const [damp, setDamp] = useState(false);
  const th0 = (deg * Math.PI) / 180;
  const E0 = m * g * Lm * (1 - Math.cos(th0));
  return (
    <AnimStage
      theme={theme}
      resetKey={`${deg}-${damp}`}
      staticT={0.6}
      title="শক্তির রূপান্তর ও সংরক্ষণ: দোলকের দোলন"
      desc="দোলক উঁচুতে উঠলে বিভব শক্তি সর্বোচ্চ, নিচের বিন্দুতে গতিশক্তি সর্বোচ্চ। ডানের স্তম্ভে প্রতি মুহূর্তের শক্তি দেখো (m = 1 kg, দৈর্ঘ্য 2 m)।"
      takeaway="শক্তি সৃষ্টি বা ধ্বংস হয় না, এক রূপ থেকে অন্য রূপে বদলায়। বাধা না থাকলে বিভব + গতিশক্তি সবসময় সমান থাকে; বাতাসের বাধা থাকলে কিছু শক্তি তাপে রূপ নেয়, কিন্তু মোট শক্তি তবুও একই।"
      controls={
        <>
          <Slider label="শুরুর কোণ" value={deg} min={10} max={60} unit="°" onChange={setDeg} />
          <Segmented
            theme={theme}
            label="বাতাসের বাধা"
            value={damp}
            onChange={setDamp}
            options={[
              { value: false, label: 'নেই (আদর্শ)' },
              { value: true, label: 'আছে' },
            ]}
          />
        </>
      }
    >
      {(t, P) => {
        const w = Math.sqrt(g / Lm);
        const gamma = damp ? 0.12 : 0;
        const amp = th0 * Math.exp(-gamma * t);
        const th = amp * Math.cos(w * t);
        const Etot = m * g * Lm * (1 - Math.cos(amp));
        const PE = m * g * Lm * (1 - Math.cos(th));
        const KE = Math.max(0, Etot - PE);
        const heat = E0 - Etot;
        const px = 110; // px per metre
        const ox = 210;
        const oy = 30;
        const bx = ox + Math.sin(th) * Lm * px;
        const by = oy + Math.cos(th) * Lm * px;
        const lowY = oy + Lm * px;
        const barMax = 190;
        const bar = (v) => (v / E0) * barMax;
        const bars = [
          { label: 'বিভব', v: PE, c: P.blue, x: 440 },
          { label: 'গতি', v: KE, c: P.emerald, x: 500 },
          { label: 'তাপ', v: heat, c: P.orange, x: 560 },
        ];
        return (
          <g>
            <line x1={ox - 70} y1={oy} x2={ox + 70} y2={oy} stroke={P.muted} strokeWidth={4} strokeLinecap="round" />
            {/* swing arc */}
            <path
              d={`M${ox - Math.sin(th0) * Lm * px} ${oy + Math.cos(th0) * Lm * px} A ${Lm * px} ${Lm * px} 0 0 0 ${ox + Math.sin(th0) * Lm * px} ${oy + Math.cos(th0) * Lm * px}`}
              fill="none"
              stroke={P.line}
              strokeDasharray="4 6"
              strokeWidth={2}
            />
            <line x1={ox - 150} y1={lowY} x2={ox + 150} y2={lowY} stroke={P.line} strokeDasharray="3 5" />
            <line x1={bx + 22} y1={by} x2={bx + 22} y2={lowY} stroke={P.blue} strokeWidth={2} opacity={by < lowY - 3 ? 1 : 0} />
            <Label x={bx + 30} y={(by + lowY) / 2 + 5} P={P} size={13} anchor="start" color={P.blue} weight={700} opacity={by < lowY - 8 ? 1 : 0}>
              h
            </Label>
            <line x1={ox} y1={oy} x2={bx} y2={by} stroke={P.ink} strokeWidth={2} />
            <circle cx={bx} cy={by} r={17} fill={P.amber} />
            <circle cx={bx - 5} cy={by - 5} r={5} fill="#fff" opacity={0.5} />
            <Label x={ox} y={326} P={P} size={13} color={P.muted}>
              সর্বনিম্ন বিন্দু (h = 0)
            </Label>

            {/* energy bars */}
            <line x1={420} y1={290} x2={610} y2={290} stroke={P.line} strokeWidth={2} />
            <line x1={420} y1={290 - barMax} x2={610} y2={290 - barMax} stroke={P.muted} strokeDasharray="5 5" />
            <Label x={610} y={290 - barMax - 8} P={P} size={12} anchor="end" color={P.muted}>
              মোট শক্তি = {E0.toFixed(2)} J
            </Label>
            {bars.map((b) => (
              <g key={b.label}>
                <rect x={b.x - 18} y={290 - bar(b.v)} width={36} height={bar(b.v)} rx={5} fill={b.c} />
                <Label x={b.x} y={310} P={P} size={13} weight={700} color={b.c}>
                  {b.label}
                </Label>
                <Label x={b.x} y={326} P={P} size={11} color={P.muted}>
                  {b.v.toFixed(2)} J
                </Label>
              </g>
            ))}
          </g>
        );
      }}
    </AnimStage>
  );
}

export default function PhysAnim4({ theme }) {
  return (
    <AnimList>
      <Pendulum theme={theme} />
    </AnimList>
  );
}
