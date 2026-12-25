import React, { useState } from 'react';
import { AnimStage, AnimList, Slider, Segmented, Label, Readout } from '../kit.jsx';

const R = 120;
const O = [230, 175];
const pt = (a) => [O[0] + R * Math.cos(a), O[1] + R * Math.sin(a)];
const D = (r) => (r * 180) / Math.PI;

function Wedge({ V, from, to, r, color, op = 0.35 }) {
  // draw arc at V from direction "from" to "to" (screen angles), taking the smaller sweep
  let d = to - from;
  while (d <= -Math.PI) d += 2 * Math.PI;
  while (d > Math.PI) d -= 2 * Math.PI;
  const s = d < 0 ? to : from;
  const sweep = Math.abs(d);
  const p1 = [V[0] + r * Math.cos(s), V[1] + r * Math.sin(s)];
  const p2 = [V[0] + r * Math.cos(s + sweep), V[1] + r * Math.sin(s + sweep)];
  return <path d={`M${V[0]} ${V[1]} L${p1[0]} ${p1[1]} A${r} ${r} 0 0 1 ${p2[0]} ${p2[1]} Z`} fill={color} fillOpacity={op} stroke={color} strokeWidth={2} />;
}
const dir = (p, q) => Math.atan2(q[1] - p[1], q[0] - p[0]);
const angAt = (V, p, q) => {
  let d = Math.abs(dir(V, p) - dir(V, q));
  if (d > Math.PI) d = 2 * Math.PI - d;
  return d;
};

function Inscribed({ theme }) {
  const [mode, setMode] = useState('ins');
  const [arcDeg, setArc] = useState(100);
  const half = ((arcDeg / 2) * Math.PI) / 180;
  // A and B symmetric around bottom (π/2)
  const aA = Math.PI / 2 + half;
  const aB = Math.PI / 2 - half;
  const A = pt(aA);
  const B = pt(aB);
  return (
    <AnimStage
      theme={theme}
      resetKey={`${mode}-${arcDeg}`}
      staticT={2}
      title={mode === 'ins' ? 'বৃত্তস্থ কোণ = কেন্দ্রস্থ কোণের অর্ধেক' : 'বৃত্তস্থ চতুর্ভুজের বিপরীত কোণের সমষ্টি 180°'}
      desc={mode === 'ins' ? 'P বিন্দুটি বৃত্তের উপরের চাপ ধরে ঘুরছে। ∠APB প্রতিটি অবস্থানে একই থাকে এবং ∠AOB-এর ঠিক অর্ধেক। AB চাপ 180° করলে অর্ধবৃত্তস্থ কোণ সমকোণ হয়।' : 'P উপরের চাপে, Q নিচের চাপে ঘুরছে। ∠APB ও ∠AQB বদলায় না, আর তাদের যোগফল সবসময় 180°।'}
      takeaway={mode === 'ins' ? `কেন্দ্রস্থ ∠AOB = ${arcDeg}°, তাই যেকোনো বৃত্তস্থ ∠APB = ${arcDeg / 2}°। একই চাপের ওপর দাঁড়ানো সব বৃত্তস্থ কোণ সমান।` : `∠P = ${arcDeg / 2}°, ∠Q = ${180 - arcDeg / 2}° ⇒ ∠P + ∠Q = 180°। কারণ দুটি কোণের কেন্দ্রস্থ কোণ মিলে 360°।`}
      controls={
        <>
          <Segmented
            theme={theme}
            label="উপপাদ্য"
            value={mode}
            onChange={setMode}
            options={[
              { value: 'ins', label: 'বৃত্তস্থ কোণ' },
              { value: 'cyc', label: 'বৃত্তস্থ চতুর্ভুজ' },
            ]}
          />
          <Slider label="চাপ AB (কেন্দ্রস্থ কোণ)" value={arcDeg} min={40} max={mode === 'ins' ? 180 : 170} step={10} unit="°" onChange={setArc} />
        </>
      }
      readouts={<Readout label="∠APB" value={`${arcDeg / 2}°`} />}
    >
      {(t, P) => {
        // P moves on major arc (top): angles from aA+0.25 to aB+2π-0.25
        const lo = aA + 0.3;
        const hi = aB + 2 * Math.PI - 0.3;
        const u = (Math.sin(t * 0.7) + 1) / 2;
        const pP = pt(lo + (hi - lo) * u);
        const insP = D(angAt(pP, A, B));
        const pQ = pt(aB + 0.25 + (aA - aB - 0.5) * ((Math.sin(t * 0.9 + 1) + 1) / 2));
        return (
          <g>
            <circle cx={O[0]} cy={O[1]} r={R} fill={P.panel} stroke={P.ink} strokeWidth={2.5} />
            <path d={`M${A[0]} ${A[1]} A${R} ${R} 0 0 0 ${B[0]} ${B[1]}`} fill="none" stroke={P.rose} strokeWidth={6} strokeLinecap="round" opacity={0.7} />
            {mode === 'ins' && (
              <g>
                <Wedge V={O} from={dir(O, A)} to={dir(O, B)} r={36} color={P.sky} />
                <line x1={O[0]} y1={O[1]} x2={A[0]} y2={A[1]} stroke={P.sky} strokeWidth={2.5} />
                <line x1={O[0]} y1={O[1]} x2={B[0]} y2={B[1]} stroke={P.sky} strokeWidth={2.5} />
                <circle cx={O[0]} cy={O[1]} r={4} fill={P.sky} />
                <Label x={O[0] + 4} y={O[1] - 10} P={P} size={14} weight={700} color={P.sky}>O</Label>
              </g>
            )}
            <Wedge V={pP} from={dir(pP, A)} to={dir(pP, B)} r={30} color={P.amber} op={0.5} />
            <line x1={pP[0]} y1={pP[1]} x2={A[0]} y2={A[1]} stroke={P.amber} strokeWidth={2.5} />
            <line x1={pP[0]} y1={pP[1]} x2={B[0]} y2={B[1]} stroke={P.amber} strokeWidth={2.5} />
            <circle cx={pP[0]} cy={pP[1]} r={6} fill={P.amber} />
            <Label x={pP[0] + (pP[0] - O[0]) * 0.14} y={pP[1] + (pP[1] - O[1]) * 0.14 + 5} P={P} size={15} weight={700}>P</Label>
            {mode === 'cyc' && (
              <g>
                <Wedge V={pQ} from={dir(pQ, A)} to={dir(pQ, B)} r={24} color={P.emerald} op={0.5} />
                <line x1={pQ[0]} y1={pQ[1]} x2={A[0]} y2={A[1]} stroke={P.emerald} strokeWidth={2.5} />
                <line x1={pQ[0]} y1={pQ[1]} x2={B[0]} y2={B[1]} stroke={P.emerald} strokeWidth={2.5} />
                <circle cx={pQ[0]} cy={pQ[1]} r={6} fill={P.emerald} />
                <Label x={pQ[0] + (pQ[0] - O[0]) * 0.16} y={pQ[1] + (pQ[1] - O[1]) * 0.16 + 5} P={P} size={15} weight={700}>Q</Label>
              </g>
            )}
            {[
              [A, 'A'],
              [B, 'B'],
            ].map(([p, l]) => (
              <g key={l}>
                <circle cx={p[0]} cy={p[1]} r={5} fill={P.ink} />
                <Label x={p[0] + (p[0] - O[0]) * 0.15} y={p[1] + (p[1] - O[1]) * 0.15 + 5} P={P} size={15} weight={700}>{l}</Label>
              </g>
            ))}
            {/* readout panel */}
            <rect x={410} y={60} width={210} height={mode === 'ins' ? 150 : 160} rx={14} fill={P.panel} stroke={P.line} />
            {mode === 'ins' ? (
              <>
                <Label x={430} y={95} P={P} size={15} anchor="start" color={P.sky} weight={700}>∠AOB = {arcDeg}°</Label>
                <Label x={430} y={130} P={P} size={15} anchor="start" color={P.amber} weight={700}>∠APB = {insP.toFixed(1)}°</Label>
                <line x1={430} y1={148} x2={600} y2={148} stroke={P.line} />
                <Label x={430} y={180} P={P} size={14} anchor="start">{arcDeg}° ÷ 2 = {arcDeg / 2}° {arcDeg === 180 ? '(সমকোণ!)' : ''}</Label>
              </>
            ) : (
              <>
                <Label x={430} y={95} P={P} size={15} anchor="start" color={P.amber} weight={700}>∠APB = {insP.toFixed(1)}°</Label>
                <Label x={430} y={130} P={P} size={15} anchor="start" color={P.emerald} weight={700}>∠AQB = {D(angAt(pQ, A, B)).toFixed(1)}°</Label>
                <line x1={430} y1={148} x2={600} y2={148} stroke={P.line} />
                <Label x={430} y={182} P={P} size={15} anchor="start" weight={700}>যোগফল = {(insP + D(angAt(pQ, A, B))).toFixed(0)}°</Label>
              </>
            )}
          </g>
        );
      }}
    </AnimStage>
  );
}

function Tangent({ theme }) {
  return (
    <AnimStage
      theme={theme}
      staticT={5}
      title="ছেদক থেকে স্পর্শক: স্পর্শক ব্যাসার্ধের ওপর লম্ব"
      desc="একটি ছেদক রেখা বৃত্তকে দুটি বিন্দুতে কাটছে। রেখাটি বাইরের দিকে সরলে বিন্দু দুটি কাছে আসে এবং শেষে এক বিন্দুতে মিলে যায় — তখন রেখাটি স্পর্শক।"
      takeaway="স্পর্শবিন্দুতে অঙ্কিত ব্যাসার্ধ স্পর্শকের ওপর লম্ব (90°)। বাইরের একটি বিন্দু থেকে বৃত্তে দুটি স্পর্শক আঁকা যায় এবং তাদের দৈর্ঘ্য সমান।"
    >
      {(t, P) => {
        const k = Math.min(1, ((t % 7) / 4.5));
        const d = 20 + k * (R - 20); // distance of line from centre
        const c = [O[0] + 50, O[1]];
        const half = Math.sqrt(Math.max(0, R * R - d * d));
        const y = c[1] - d;
        const touch = d >= R - 0.5;
        return (
          <g>
            <circle cx={c[0]} cy={c[1]} r={R} fill={P.panel} stroke={P.ink} strokeWidth={2.5} />
            <circle cx={c[0]} cy={c[1]} r={4} fill={P.ink} />
            <Label x={c[0] + 12} y={c[1] + 18} P={P} size={14} weight={700}>O</Label>
            <line x1={c[0] - 220} y1={y} x2={c[0] + 220} y2={y} stroke={touch ? P.emerald : P.sky} strokeWidth={3} />
            <circle cx={c[0] - half} cy={y} r={5.5} fill={P.rose} />
            <circle cx={c[0] + half} cy={y} r={5.5} fill={P.rose} />
            <line x1={c[0]} y1={c[1]} x2={c[0]} y2={y} stroke={P.amber} strokeWidth={2.5} strokeDasharray={touch ? '0' : '6 4'} />
            {touch && (
              <>
                <path d={`M${c[0]} ${y + 16} h16 v-16`} fill="none" stroke={P.amber} strokeWidth={2} />
                <Label x={c[0] + 200} y={y - 10} P={P} size={15} weight={700} color={P.emerald} anchor="end">স্পর্শক</Label>
                <Label x={c[0] + 26} y={y + 34} P={P} size={14} weight={700} color={P.amber} anchor="start">90°</Label>
              </>
            )}
            <Label x={c[0] - 210} y={y - 10} P={P} size={14} anchor="start" color={P.muted}>
              {touch ? 'ছেদবিন্দু ১টি' : 'ছেদবিন্দু ২টি (ছেদক)'}
            </Label>
            <Label x={c[0]} y={330} P={P} size={13} color={P.muted}>কেন্দ্র থেকে রেখার দূরত্ব = {Math.round((d / R) * 100)}% ব্যাসার্ধ</Label>
          </g>
        );
      }}
    </AnimStage>
  );
}

export default function MathAnim8({ theme }) {
  return (
    <AnimList>
      <Inscribed theme={theme} />
      <Tangent theme={theme} />
    </AnimList>
  );
}
