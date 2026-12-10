import React, { useState } from 'react';
import { AnimStage, AnimList, Slider, Readout, Label } from '../kit.jsx';

const V = 1.2; // m/s
const PX = 100; // px per metre

function Waves({ theme }) {
  const [f, setF] = useState(1);
  const [A, setA] = useState(36);
  const lam = V / f;
  return (
    <AnimStage
      theme={theme}
      resetKey={`${f}`}
      staticT={0.6}
      title="তরঙ্গ: কণা শুধু কাঁপে, শক্তি এগিয়ে যায়"
      desc="উপরে অনুপ্রস্থ তরঙ্গ (দড়ির ঢেউ), নিচে অনুদৈর্ঘ্য তরঙ্গ (শব্দের মতো)। লাল কণাটির দিকে খেয়াল করো — সে নিজের জায়গাতেই আসা-যাওয়া করে।"
      takeaway="তরঙ্গবেগ v = fλ। একই মাধ্যমে বেগ স্থির থাকে, তাই কম্পাঙ্ক (f) বাড়ালে তরঙ্গদৈর্ঘ্য (λ) কমে যায়। শব্দ অনুদৈর্ঘ্য তরঙ্গ — বাতাসে সংকোচন ও প্রসারণ তৈরি করে এগোয়।"
      controls={
        <>
          <Slider label="কম্পাঙ্ক (f)" value={f} min={0.5} max={3} step={0.25} unit=" Hz" onChange={setF} />
          <Slider label="বিস্তার (A)" value={A} min={10} max={50} unit=" px" onChange={setA} />
        </>
      }
      readouts={
        <>
          <Readout label="তরঙ্গবেগ v" value={`${V} m/s`} />
          <Readout label="তরঙ্গদৈর্ঘ্য λ = v/f" value={`${lam.toFixed(2)} m`} tone="sky" />
          <Readout label="পর্যায়কাল T = 1/f" value={`${(1 / f).toFixed(2)} s`} tone="amber" />
        </>
      }
    >
      {(t, P) => {
        const k = (2 * Math.PI) / (lam * PX);
        const w = 2 * Math.PI * f;
        const n = 46;
        const xs = Array.from({ length: n }, (_, i) => 30 + (i / (n - 1)) * 580);
        const cy = 110;
        const yAt = (x) => cy - A * Math.sin(w * t - k * (x - 30));
        // first crest to the right of x=140 for the λ bracket
        const phase = w * t;
        let crest = 30 + (phase - Math.PI / 2) / k;
        while (crest < 140) crest += lam * PX;
        while (crest > 140 + lam * PX) crest -= lam * PX;
        const ly = 270;
        return (
          <g>
            {/* transverse */}
            <line x1={30} y1={cy} x2={610} y2={cy} stroke={P.line} strokeDasharray="4 6" />
            <path d={Array.from({ length: 117 }, (_, i) => `${i ? 'L' : 'M'}${30 + i * 5} ${yAt(30 + i * 5)}`).join(' ')} fill="none" stroke={P.emerald} strokeWidth={3} />
            {xs.map((x, i) => (
              <circle key={i} cx={x} cy={yAt(x)} r={i === 12 ? 7 : 4} fill={i === 12 ? P.rose : P.emerald} />
            ))}
            <line x1={xs[12]} y1={cy - A - 8} x2={xs[12]} y2={cy + A + 8} stroke={P.rose} strokeWidth={1.5} strokeDasharray="2 3" />
            {crest + lam * PX < 620 && (
              <g>
                <line x1={crest} y1={cy - A - 18} x2={crest + lam * PX} y2={cy - A - 18} stroke={P.sky} strokeWidth={2} />
                <line x1={crest} y1={cy - A - 24} x2={crest} y2={cy - A - 12} stroke={P.sky} strokeWidth={2} />
                <line x1={crest + lam * PX} y1={cy - A - 24} x2={crest + lam * PX} y2={cy - A - 12} stroke={P.sky} strokeWidth={2} />
                <Label x={crest + (lam * PX) / 2} y={cy - A - 26} P={P} size={15} weight={700} color={P.sky}>
                  λ
                </Label>
              </g>
            )}
            <Label x={30} y={196} P={P} size={13} anchor="start" color={P.muted} weight={700}>
              অনুপ্রস্থ তরঙ্গ — কণা তরঙ্গের লম্ব দিকে কাঁপে
            </Label>

            {/* longitudinal */}
            {Array.from({ length: 70 }, (_, i) => {
              const x0 = 30 + (i / 69) * 580;
              const dx = (A * 0.45) * Math.sin(w * t - k * (x0 - 30));
              const hot = i === 18;
              return <line key={i} x1={x0 + dx} y1={ly - 34} x2={x0 + dx} y2={ly + 34} stroke={hot ? P.rose : P.blue} strokeWidth={hot ? 4 : 2} opacity={hot ? 1 : 0.75} />;
            })}
            <Label x={30} y={330} P={P} size={13} anchor="start" color={P.muted} weight={700}>
              অনুদৈর্ঘ্য তরঙ্গ — কণা তরঙ্গের দিকেই সামনে-পিছনে কাঁপে (ঘন: সংকোচন, পাতলা: প্রসারণ)
            </Label>
            <path d="M560 196 l20 0 m-6 -5 l6 5 l-6 5" stroke={P.muted} strokeWidth={2} fill="none" />
            <Label x={556} y={201} P={P} size={12} anchor="end" color={P.muted}>
              তরঙ্গের দিক
            </Label>
          </g>
        );
      }}
    </AnimStage>
  );
}

export default function PhysAnim7({ theme }) {
  return (
    <AnimList>
      <Waves theme={theme} />
    </AnimList>
  );
}
