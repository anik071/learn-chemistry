import React, { useState } from 'react';
import { AnimStage, AnimList, Segmented, Label } from '../kit.jsx';
import { fmt } from '../mkit.jsx';

const FNS = {
  sin: { label: 'sin θ', f: Math.sin, color: 'emerald' },
  cos: { label: 'cos θ', f: Math.cos, color: 'sky' },
  tan: { label: 'tan θ', f: Math.tan, color: 'amber' },
};

function UnitCircleWave({ theme }) {
  const [fn, setFn] = useState('sin');
  const F = FNS[fn];
  return (
    <AnimStage
      theme={theme}
      resetKey={fn}
      staticT={2.2}
      title="একক বৃত্ত থেকে ত্রিকোণমিতিক লেখচিত্র"
      desc="একক বৃত্তে বিন্দু P ঘুরছে; কোণ θ রেডিয়ানে মাপা হচ্ছে (চাপের দৈর্ঘ্য = θ)। P-এর y-স্থানাঙ্ক sin θ, x-স্থানাঙ্ক cos θ — ডান পাশে সেটিই লেখচিত্র হয়ে আঁকা হচ্ছে।"
      takeaway="একক বৃত্তে চাপের দৈর্ঘ্য = কোণের রেডিয়ান মান (s = rθ, r = 1)। এক পাক = 2π রেডিয়ান = 360°। চতুর্ভাগ অনুযায়ী চিহ্ন: প্রথমে সব ধনাত্মক, দ্বিতীয়তে শুধু sin, তৃতীয়তে শুধু tan, চতুর্থে শুধু cos।"
      controls={<Segmented theme={theme} label="কোন ফাংশন আঁকবে?" value={fn} onChange={setFn} options={Object.entries(FNS).map(([v, o]) => ({ value: v, label: o.label }))} />}
    >
      {(time, P) => {
        const cx = 130;
        const cy = 170;
        const R = 90;
        const th = (time * 0.9) % (2 * Math.PI);
        const px = cx + R * Math.cos(th);
        const py = cy - R * Math.sin(th);
        const gx0 = 260;
        const gw = 360;
        const X = (a) => gx0 + (a / (2 * Math.PI)) * gw;
        const Y = (v) => cy - Math.max(-1.7, Math.min(1.7, v)) * R;
        const col = P[F.color];
        let d = '';
        let pen = false;
        for (let i = 0; i <= 200; i++) {
          const a = (i / 200) * th;
          const v = F.f(a);
          if (fn === 'tan' && Math.abs(v) > 1.8) {
            pen = false;
            continue;
          }
          d += `${pen ? 'L' : 'M'}${X(a).toFixed(1)} ${Y(v).toFixed(1)} `;
          pen = true;
        }
        const quad = Math.floor(th / (Math.PI / 2)) + 1;
        const deg = (th * 180) / Math.PI;
        const val = F.f(th);
        const showVal = fn === 'tan' && Math.abs(val) > 50 ? 'অসংজ্ঞায়িত' : fmt(val, 3);
        const qSigns = ['সব +', 'sin +', 'tan +', 'cos +'];
        return (
          <g>
            {/* quadrant tint */}
            {[0, 1, 2, 3].map((q) => {
              const a1 = (q * Math.PI) / 2;
              const a2 = a1 + Math.PI / 2;
              return (
                <path
                  key={q}
                  d={`M${cx} ${cy} L${cx + R * Math.cos(a1)} ${cy - R * Math.sin(a1)} A ${R} ${R} 0 0 0 ${cx + R * Math.cos(a2)} ${cy - R * Math.sin(a2)} Z`}
                  fill={q + 1 === quad ? P.emerald : P.faint}
                  opacity={q + 1 === quad ? 0.15 : 0.35}
                />
              );
            })}
            {[0, 1, 2, 3].map((q) => (
              <Label key={`s${q}`} x={cx + 52 * Math.cos((q + 0.5) * (Math.PI / 2))} y={cy - 52 * Math.sin((q + 0.5) * (Math.PI / 2)) + 4} P={P} size={11} color={P.muted}>
                {qSigns[q]}
              </Label>
            ))}
            <circle cx={cx} cy={cy} r={R} fill="none" stroke={P.line} strokeWidth={2} />
            <line x1={cx - R - 14} y1={cy} x2={gx0 + gw + 10} y2={cy} stroke={P.muted} strokeWidth={1.5} />
            <line x1={cx} y1={cy - R - 14} x2={cx} y2={cy + R + 14} stroke={P.muted} strokeWidth={1.5} />
            {/* arc = θ */}
            <path
              d={`M${cx + R} ${cy} A ${R} ${R} 0 ${th > Math.PI ? 1 : 0} 0 ${px} ${py}`}
              fill="none"
              stroke={P.amber}
              strokeWidth={4}
            />
            <line x1={cx} y1={cy} x2={px} y2={py} stroke={P.ink} strokeWidth={2} />
            <line x1={px} y1={py} x2={px} y2={cy} stroke={P.emerald} strokeWidth={3} />
            <line x1={cx} y1={cy} x2={px} y2={cy} stroke={P.sky} strokeWidth={3} />
            <circle cx={px} cy={py} r={6} fill={P.ink} />
            {/* projector line to graph */}
            <line x1={px} y1={fn === 'cos' ? Y(Math.cos(th)) : py} x2={X(th)} y2={Y(val)} stroke={col} strokeDasharray="3 4" opacity={0.6} />
            {/* graph axes */}
            {[0, 0.5, 1, 1.5, 2].map((k) => (
              <g key={k}>
                <line x1={X(k * Math.PI)} y1={cy - 4} x2={X(k * Math.PI)} y2={cy + 4} stroke={P.muted} />
                <Label x={X(k * Math.PI)} y={cy + 20} P={P} size={12} color={P.muted}>
                  {['0', 'π/2', 'π', '3π/2', '2π'][k * 2]}
                </Label>
              </g>
            ))}
            <line x1={gx0} y1={cy - R} x2={gx0 + gw} y2={cy - R} stroke={P.faint} strokeDasharray="3 5" />
            <line x1={gx0} y1={cy + R} x2={gx0 + gw} y2={cy + R} stroke={P.faint} strokeDasharray="3 5" />
            <Label x={gx0 - 6} y={cy - R + 4} P={P} size={11} anchor="end" color={P.muted}>
              1
            </Label>
            <Label x={gx0 - 6} y={cy + R + 4} P={P} size={11} anchor="end" color={P.muted}>
              −1
            </Label>
            <path d={d} fill="none" stroke={col} strokeWidth={3.5} />
            <circle cx={X(th)} cy={Y(val)} r={6} fill={col} />
            <Label x={20} y={30} P={P} size={14} anchor="start" weight={700}>
              θ = {fmt(th, 2)} rad = {deg.toFixed(0)}°
            </Label>
            <Label x={20} y={326} P={P} size={14} anchor="start" weight={700} color={col}>
              {F.label} = {showVal}
            </Label>
            <Label x={250} y={326} P={P} size={13} anchor="start" color={P.muted}>
              চতুর্ভাগ {['প্রথম', 'দ্বিতীয়', 'তৃতীয়', 'চতুর্থ'][quad - 1]}
            </Label>
          </g>
        );
      }}
    </AnimStage>
  );
}

export default function HMathAnim8({ theme }) {
  return (
    <AnimList>
      <UnitCircleWave theme={theme} />
    </AnimList>
  );
}
