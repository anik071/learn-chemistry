import React, { useState } from 'react';
import { AnimStage, AnimList, Slider, Label, clamp } from '../kit.jsx';

function Induction({ theme }) {
  const [speed, setSpeed] = useState(1);
  const [turns, setTurns] = useState(6);
  return (
    <AnimStage
      theme={theme}
      resetKey={`${speed}`}
      staticT={0.9}
      title="তড়িৎচৌম্বক আবেশ: চুম্বক নড়লেই বিদ্যুৎ"
      desc="দণ্ড চুম্বকটি কুণ্ডলীর ভেতরে ঢুকছে আর বের হচ্ছে। গ্যালভানোমিটারের কাঁটা দেখো — চুম্বক থেমে থাকলে কাঁটা শূন্যে, দ্রুত নড়লে বেশি বিক্ষেপ।"
      takeaway="কুণ্ডলীর ভেতর চৌম্বক ফ্লাক্সের পরিবর্তন হলেই তড়িৎচালক শক্তি আবিষ্ট হয় (ফ্যারাডের সূত্র)। চুম্বক যত দ্রুত নড়ে এবং কুণ্ডলীর পাক যত বেশি, আবিষ্ট প্রবাহ তত বেশি। ঢোকানো আর বের করার সময় প্রবাহের দিক উল্টে যায় — জেনারেটর এভাবেই কাজ করে।"
      controls={
        <>
          <Slider label="চুম্বকের গতি" value={speed} min={0.4} max={2.4} step={0.2} unit="×" onChange={setSpeed} format={(v) => v.toFixed(1)} />
          <Slider label="কুণ্ডলীর পাক সংখ্যা" value={turns} min={2} max={12} onChange={setTurns} />
        </>
      }
    >
      {(t, P) => {
        const w = 1.6 * speed;
        const mx = 205 + 120 * Math.sin(w * t);
        const vel = 120 * w * Math.cos(w * t); // px/s, + = towards coil
        // flux through coil changes most when the magnet's pole passes the coil mouth
        const near = Math.exp(-(((mx + 70 - 340) / 90) ** 2));
        const emf = clamp((vel * turns * near) / 2600, -1, 1);
        const needle = emf * 60 * (Math.PI / 180);
        const coilX0 = 340;
        const coilW = 170;
        const gx = 470;
        const gy = 280;
        const flowDir = Math.sign(emf);
        return (
          <g>
            {/* field lines around the magnet */}
            {[26, 42, 58].map((r, i) => (
              <ellipse key={r} cx={mx} cy={140} rx={90 + i * 12} ry={r + 6} fill="none" stroke={P.muted} strokeDasharray="3 6" opacity={0.45} />
            ))}
            {/* magnet */}
            <rect x={mx - 70} y={120} width={70} height={40} rx={4} fill={P.blue} />
            <rect x={mx} y={120} width={70} height={40} rx={4} fill={P.rose} />
            <Label x={mx - 35} y={146} P={P} size={18} weight={700} color="#fff">
              S
            </Label>
            <Label x={mx + 35} y={146} P={P} size={18} weight={700} color="#fff">
              N
            </Label>
            {/* coil */}
            {Array.from({ length: turns }, (_, i) => {
              const x = coilX0 + (i + 0.5) * (coilW / turns);
              return <ellipse key={i} cx={x} cy={140} rx={10} ry={52} fill="none" stroke="#c2410c" strokeWidth={4} />;
            })}
            {Array.from({ length: turns }, (_, i) => {
              const x = coilX0 + (i + 0.5) * (coilW / turns);
              return <path key={`f${i}`} d={`M${x} 88 A 10 52 0 0 1 ${x} 192`} fill="none" stroke="#f97316" strokeWidth={4} />;
            })}
            {/* leads to galvanometer */}
            <polyline points={`${coilX0 + 6},190 ${coilX0 + 6},${gy} ${gx - 46},${gy}`} fill="none" stroke={P.muted} strokeWidth={3} />
            <polyline points={`${coilX0 + coilW - 6},190 ${coilX0 + coilW - 6},230 600,230 600,${gy} ${gx + 46},${gy}`} fill="none" stroke={P.muted} strokeWidth={3} />
            {Math.abs(emf) > 0.05 &&
              Array.from({ length: 6 }, (_, i) => {
                const u = (((t * 1.4 * flowDir + i / 6) % 1) + 1) % 1;
                const x = coilX0 + 6 + u * (gx - 46 - coilX0 - 6);
                return <circle key={i} cx={x} cy={gy} r={4} fill={P.amber} opacity={Math.min(1, Math.abs(emf) * 2)} />;
              })}
            {/* galvanometer */}
            <circle cx={gx} cy={gy} r={46} fill={P.panel} stroke={P.ink} strokeWidth={3} />
            {[-60, -30, 0, 30, 60].map((a) => {
              const r = (a * Math.PI) / 180;
              return <line key={a} x1={gx + Math.sin(r) * 34} y1={gy + 10 - Math.cos(r) * 34} x2={gx + Math.sin(r) * 42} y2={gy + 10 - Math.cos(r) * 42} stroke={P.muted} strokeWidth={2} />;
            })}
            <line x1={gx} y1={gy + 10} x2={gx + Math.sin(needle) * 38} y2={gy + 10 - Math.cos(needle) * 38} stroke={P.rose} strokeWidth={3.5} strokeLinecap="round" />
            <circle cx={gx} cy={gy + 10} r={5} fill={P.ink} />
            <Label x={gx} y={gy + 30} P={P} size={13} weight={700}>
              G
            </Label>
            <Label x={160} y={260} P={P} size={15} weight={700} color={Math.abs(emf) < 0.08 ? P.muted : emf > 0 ? P.emerald : P.amber}>
              {Math.abs(emf) < 0.08 ? 'ফ্লাক্স প্রায় স্থির → প্রবাহ নেই' : emf > 0 ? 'চুম্বক ঢুকছে → প্রবাহ এক দিকে' : 'চুম্বক বের হচ্ছে → প্রবাহ উল্টো দিকে'}
            </Label>
            <Label x={160} y={284} P={P} size={13} color={P.muted}>
              কাঁটার বিক্ষেপ: {(emf * 100).toFixed(0)}%
            </Label>
          </g>
        );
      }}
    </AnimStage>
  );
}

export default function PhysAnim12({ theme }) {
  return (
    <AnimList>
      <Induction theme={theme} />
    </AnimList>
  );
}
