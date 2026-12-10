import React, { useState } from 'react';
import { AnimStage, AnimList, Slider, Readout, Label, Arrow } from '../kit.jsx';

const G = 9.8;
const RUN = 3;

function ForceBlock({ theme }) {
  const [F, setF] = useState(30);
  const [m, setM] = useState(4);
  const [mu, setMu] = useState(0.2);
  const fMax = mu * m * G;
  const moving = F > fMax;
  const friction = moving ? fMax : F;
  const net = moving ? F - fMax : 0;
  const acc = net / m;
  const sEnd = 0.5 * acc * RUN * RUN;
  const pxm = sEnd > 0 ? Math.min(60, 300 / sEnd) : 60;
  const size = 44 + m * 4;
  return (
    <AnimStage
      theme={theme}
      resetKey={`${F}-${m}-${mu}`}
      staticT={RUN}
      title="নিউটনের দ্বিতীয় সূত্র ও ঘর্ষণ: F = ma"
      desc="বল, ভর আর ঘর্ষণ গুণাঙ্ক বদলাও। হালকা ছায়াগুলো প্রতি ০.৫ সেকেন্ডে বাক্সের অবস্থান — ফাঁক বাড়তে থাকা মানেই ত্বরণ।"
      takeaway="লব্ধি বল = প্রযুক্ত বল − ঘর্ষণ বল। প্রযুক্ত বল সর্বোচ্চ স্থিতি ঘর্ষণের (μmg) চেয়ে কম হলে বাক্স নড়েই না। নড়লে a = (F − μmg) / m — একই বলে ভারী বস্তুর ত্বরণ কম।"
      controls={
        <>
          <Slider label="প্রযুক্ত বল (F)" value={F} min={0} max={60} unit=" N" onChange={setF} />
          <Slider label="ভর (m)" value={m} min={1} max={10} unit=" kg" onChange={setM} />
          <Slider label="ঘর্ষণ গুণাঙ্ক (μ)" value={mu} min={0} max={0.6} step={0.05} onChange={setMu} format={(v) => v.toFixed(2)} />
        </>
      }
      readouts={
        <>
          <Readout label="ঘর্ষণ বল" value={`${friction.toFixed(1)} N`} tone="rose" />
          <Readout label="লব্ধি বল" value={`${net.toFixed(1)} N`} />
          <Readout label="ত্বরণ a" value={`${acc.toFixed(2)} m/s²`} tone="sky" />
          {!moving && <Readout label="অবস্থা" value="স্থির (বল যথেষ্ট নয়)" tone="amber" />}
        </>
      }
    >
      {(time, P) => {
        const t = Math.min(time % (RUN + 1.5), RUN);
        const x0 = 120;
        const pos = (tt) => x0 + 0.5 * acc * tt * tt * pxm;
        const x = pos(t);
        const y = 230 - size;
        const scale = 1.6;
        return (
          <g>
            {/* ground */}
            <rect x={0} y={230} width={640} height={16} fill={P.dark ? '#334155' : '#d6d3d1'} />
            {mu > 0 &&
              Array.from({ length: 40 }, (_, i) => <line key={i} x1={i * 16} y1={246} x2={i * 16 + 10} y2={256} stroke={P.muted} strokeWidth={1.5} opacity={0.4 + mu} />)}
            {/* strobe ghosts */}
            {moving &&
              [0, 0.5, 1, 1.5, 2, 2.5, 3].filter((g) => g <= t).map((g) => (
                <g key={g}>
                  <rect x={pos(g)} y={y} width={size} height={size} rx={6} fill="none" stroke={P.blue} strokeDasharray="4 4" opacity={0.45} />
                  <line x1={pos(g) + size / 2} y1={236} x2={pos(g) + size / 2} y2={226} stroke={P.blue} strokeWidth={2} opacity={0.5} />
                  <Label x={pos(g) + size / 2} y={292} P={P} size={11} color={P.muted}>
                    {g}s
                  </Label>
                </g>
              ))}
            {/* block */}
            <rect x={x} y={y} width={size} height={size} rx={6} fill={P.blue} />
            <Label x={x + size / 2} y={y + size / 2 + 5} P={P} size={14} weight={700} color="#fff">
              {m} kg
            </Label>
            {/* free-body arrows */}
            {F > 0 && <Arrow x1={x + size} y1={y + size / 2} x2={x + size + F * scale} y2={y + size / 2} color={P.emerald} width={4} head={11} />}
            {F > 0 && (
              <Label x={x + size + F * scale + 6} y={y + size / 2 - 8} P={P} size={13} anchor="start" weight={700} color={P.emerald}>
                F = {F} N
              </Label>
            )}
            {friction > 0 && <Arrow x1={x} y1={y + size - 6} x2={x - friction * scale} y2={y + size - 6} color={P.rose} width={4} head={11} />}
            {friction > 0 && (
              <Label x={x - friction * scale - 6} y={y + size - 14} P={P} size={13} anchor="end" weight={700} color={P.rose}>
                ঘর্ষণ {friction.toFixed(0)} N
              </Label>
            )}
            <Arrow x1={x + size / 2} y1={y} x2={x + size / 2} y2={y - 44} color={P.muted} width={2.5} />
            <Label x={x + size / 2 + 8} y={y - 30} P={P} size={12} anchor="start" color={P.muted}>
              N
            </Label>
            <Arrow x1={x + size / 2 - 12} y1={y + size} x2={x + size / 2 - 12} y2={y + size + 40} color={P.muted} width={2.5} dash="4 3" />
            <Label x={x + size / 2 - 20} y={y + size + 36} P={P} size={12} anchor="end" color={P.muted}>
              W = mg
            </Label>
            <Label x={320} y={316} P={P} size={15} weight={700} color={moving ? P.emerald : P.amber}>
              {moving ? `লব্ধি বল ${net.toFixed(1)} N → a = ${net.toFixed(1)} ÷ ${m} = ${acc.toFixed(2)} m/s²` : `F (${F} N) ≤ সর্বোচ্চ স্থিতি ঘর্ষণ (${fMax.toFixed(1)} N) — বাক্স স্থির`}
            </Label>
          </g>
        );
      }}
    </AnimStage>
  );
}

export default function PhysAnim3({ theme }) {
  return (
    <AnimList>
      <ForceBlock theme={theme} />
    </AnimList>
  );
}
