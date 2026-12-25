import React, { useState } from 'react';
import { AnimStage, AnimList, Slider, Segmented, Label, seg, easeInOut, lerp } from '../kit.jsx';

const U = 32; // px per cm (max)

function arc(cx, cy, r, a1, a2) {
  const p = (a) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  const [x1, y1] = p(a1);
  const [x2, y2] = p(a2);
  return `M${x1} ${y1} A${r} ${r} 0 ${Math.abs(a2 - a1) > Math.PI ? 1 : 0} ${a2 > a1 ? 1 : 0} ${x2} ${y2}`;
}

// Compass: pivot at P, pencil at angle a, radius r
function Compass({ P: C, cx, cy, r, a, op = 1 }) {
  const px = cx + r * Math.cos(a);
  const py = cy + r * Math.sin(a);
  const hx = (cx + px) / 2;
  const hy = Math.min(cy, py) - Math.max(40, r * 0.55);
  return (
    <g opacity={op}>
      <line x1={cx} y1={cy} x2={hx} y2={hy} stroke={C.muted} strokeWidth={4} strokeLinecap="round" />
      <line x1={px} y1={py} x2={hx} y2={hy} stroke={C.amber} strokeWidth={4} strokeLinecap="round" />
      <circle cx={hx} cy={hy} r={6} fill={C.ink} />
      <circle cx={px} cy={py} r={3.5} fill={C.amber} />
    </g>
  );
}

function Constructions({ theme }) {
  const [mode, setMode] = useState('sss');
  const [a, setA] = useState(9);
  const [b, setB] = useState(7);
  const [c, setC] = useState(6);
  const [ang, setAng] = useState(60);
  // SSS: base BC = a, AB = c, AC = b
  const okTri = a < b + c && b < a + c && c < a + b;
  const steps = mode === 'sss' ? ['ভূমি BC = a আঁকি', 'B কেন্দ্র করে c ব্যাসার্ধে বৃত্তচাপ', 'C কেন্দ্র করে b ব্যাসার্ধে বৃত্তচাপ', 'চাপ দুটির ছেদবিন্দু A; AB ও AC যোগ করি'] : ['বাহু AB = a আঁকি', 'A বিন্দুতে ∠BAD = θ আঁকি', 'AD রশ্মি থেকে AD = b কাটি', 'D থেকে a ও B থেকে b ব্যাসার্ধে চাপ, ছেদবিন্দু C'];
  const STEP = 2.2;
  return (
    <AnimStage
      theme={theme}
      resetKey={`${mode}-${a}-${b}-${c}-${ang}`}
      staticT={steps.length * STEP + 0.5}
      title={mode === 'sss' ? 'তিন বাহু দেওয়া আছে: ত্রিভুজ অঙ্কন' : 'দুটি সন্নিহিত বাহু ও অন্তর্ভুক্ত কোণ: সামান্তরিক অঙ্কন'}
      desc="রুলার-কম্পাসের প্রতিটি ধাপ আলাদা করে দেখানো হচ্ছে। বোর্ডে আঁকার সময় ঠিক এই ক্রমে বিবরণ লিখলে অঙ্কনের প্রশ্নে পূর্ণ নম্বর পাওয়া যায়।"
      takeaway={mode === 'sss' ? (okTri ? `দুটি চাপ ছেদ করলেই ত্রিভুজ সম্ভব। ${a} < ${b} + ${c} — তাই এখানে ছেদ হয়েছে।` : `${Math.max(a, b, c)} ≥ বাকি দুই বাহুর সমষ্টি — চাপ দুটি ছেদ করে না, তাই এই মাপে ত্রিভুজ আঁকা যায় না।`) : 'সামান্তরিকের বিপরীত বাহু সমান — তাই D থেকে a এবং B থেকে b দূরত্বে চাপের ছেদবিন্দুই চতুর্থ শীর্ষ C।'}
      controls={
        <>
          <Segmented
            theme={theme}
            label="অঙ্কন"
            value={mode}
            onChange={setMode}
            options={[
              { value: 'sss', label: 'ত্রিভুজ (তিন বাহু)' },
              { value: 'par', label: 'সামান্তরিক' },
            ]}
          />
          <Slider label="a (সেমি)" value={a} min={4} max={10} onChange={setA} />
          <Slider label="b (সেমি)" value={b} min={3} max={mode === 'par' ? 6 : 10} onChange={setB} />
          {mode === 'sss' ? <Slider label="c (সেমি)" value={c} min={3} max={10} onChange={setC} /> : <Slider label="θ" value={ang} min={40} max={120} unit="°" onChange={setAng} />}
        </>
      }
    >
      {(time, P) => {
        const t = time;
        const idx = Math.min(steps.length - 1, Math.floor(t / STEP));
        const local = (i) => easeInOut(seg(t, i * STEP, i * STEP + STEP * 0.75));
        const box = (
          <g>
            <rect x={402} y={18} width={226} height={30 + steps.length * 40} rx={12} fill={P.panel} stroke={P.line} />
            <Label x={418} y={42} P={P} size={13} anchor="start" color={P.muted} weight={700}>
              অঙ্কনের বিবরণ
            </Label>
            {steps.map((s, i) => (
              <g key={i} opacity={i <= idx ? 1 : 0.35}>
                <circle cx={428} cy={68 + i * 40} r={10} fill={i < idx || (i === idx && local(i) >= 1) ? P.emerald : i === idx ? P.amber : P.line} />
                <Label x={428} y={72 + i * 40} P={P} size={11} weight={700} color="#fff">
                  {i + 1}
                </Label>
                {s.length > 22 ? (
                  <>
                    <Label x={444} y={64 + i * 40} P={P} size={11.5} anchor="start">{s.slice(0, s.lastIndexOf(' ', 22))}</Label>
                    <Label x={444} y={80 + i * 40} P={P} size={11.5} anchor="start">{s.slice(s.lastIndexOf(' ', 22) + 1)}</Label>
                  </>
                ) : (
                  <Label x={444} y={72 + i * 40} P={P} size={11.5} anchor="start">{s}</Label>
                )}
              </g>
            ))}
          </g>
        );
        if (mode === 'sss') {
          const axc = (a * a + c * c - b * b) / (2 * a);
          const hc = okTri ? Math.sqrt(Math.max(0, c * c - axc * axc)) : Math.max(b, c);
          const xmin = Math.min(0, okTri ? axc : 0);
          const xmax = Math.max(a, okTri ? axc : a);
          const s = Math.min(34, 340 / (xmax - xmin), 245 / Math.max(hc, 1));
          const B = [40 - xmin * s, 290];
          const C = [B[0] + a * s, 290];
          const R1 = c * s;
          const R2 = b * s;
          const ax = axc * s;
          const ay2 = R1 * R1 - ax * ax;
          const A = okTri ? [B[0] + ax, B[1] - Math.sqrt(ay2)] : null;
          const thA = A ? Math.atan2(A[1] - B[1], A[0] - B[0]) : -Math.PI / 2;
          const thC = A ? Math.atan2(A[1] - C[1], A[0] - C[0]) : -Math.PI / 2;
          const k0 = local(0);
          const k1 = local(1);
          const k2 = local(2);
          const k3 = local(3);
          const sw1a = thA - 0.35;
          const sw2a = thC + 0.35;
          return (
            <g>
              {box}
              <line x1={B[0]} y1={B[1]} x2={lerp(B[0], C[0], k0)} y2={C[1]} stroke={P.ink} strokeWidth={3} strokeLinecap="round" />
              <Label x={B[0]} y={B[1] + 22} P={P} size={15} weight={700}>B</Label>
              {k0 > 0.95 && <Label x={C[0]} y={C[1] + 22} P={P} size={15} weight={700}>C</Label>}
              {k0 > 0.95 && <Label x={(B[0] + C[0]) / 2} y={B[1] + 22} P={P} size={13} color={P.muted}>a = {a} সেমি</Label>}
              {k1 > 0 && <path d={arc(B[0], B[1], R1, sw1a, lerp(sw1a, thA + 0.35, k1))} fill="none" stroke={P.sky} strokeWidth={2} />}
              {k1 > 0 && k1 < 1 && <Compass P={P} cx={B[0]} cy={B[1]} r={R1} a={lerp(sw1a, thA + 0.35, k1)} />}
              {k2 > 0 && <path d={arc(C[0], C[1], R2, sw2a, lerp(sw2a, thC - 0.35, k2))} fill="none" stroke={P.rose} strokeWidth={2} />}
              {k2 > 0 && k2 < 1 && <Compass P={P} cx={C[0]} cy={C[1]} r={R2} a={lerp(sw2a, thC - 0.35, k2)} />}
              {A && k3 > 0 && (
                <g>
                  <circle cx={A[0]} cy={A[1]} r={4.5} fill={P.amber} />
                  <Label x={A[0]} y={A[1] - 12} P={P} size={15} weight={700}>A</Label>
                  <line x1={A[0]} y1={A[1]} x2={lerp(A[0], B[0], k3)} y2={lerp(A[1], B[1], k3)} stroke={P.emerald} strokeWidth={3} />
                  <line x1={A[0]} y1={A[1]} x2={lerp(A[0], C[0], k3)} y2={lerp(A[1], C[1], k3)} stroke={P.emerald} strokeWidth={3} />
                  {k3 >= 1 && (
                    <>
                      <Label x={(A[0] + B[0]) / 2 - 22} y={(A[1] + B[1]) / 2} P={P} size={13} color={P.sky}>c = {c}</Label>
                      <Label x={(A[0] + C[0]) / 2 + 24} y={(A[1] + C[1]) / 2} P={P} size={13} color={P.rose}>b = {b}</Label>
                    </>
                  )}
                </g>
              )}
              {!A && k3 > 0 && (
                <Label x={210} y={120} P={P} size={16} weight={700} color={P.rose}>
                  চাপ দুটি ছেদ করেনি!
                </Label>
              )}
            </g>
          );
        }
        // parallelogram
        const th = (ang * Math.PI) / 180;
        const s = Math.min(U, 300 / (a + b * Math.cos(th) + 0.5));
        const A = [40 + Math.max(0, -b * s * Math.cos(th)), 300];
        const B = [A[0] + a * s, 300];
        const Dp = [A[0] + b * s * Math.cos(th), 300 - b * s * Math.sin(th)];
        const C = [B[0] + Dp[0] - A[0], Dp[1]];
        const k0 = local(0);
        const k1 = local(1);
        const k2 = local(2);
        const k3 = local(3);
        const rayEnd = [A[0] + (b + 1.5) * s * Math.cos(th), 300 - (b + 1.5) * s * Math.sin(th)];
        const thDC = 0;
        const thBC = Math.atan2(C[1] - B[1], C[0] - B[0]);
        return (
          <g>
            {box}
            <line x1={A[0]} y1={A[1]} x2={lerp(A[0], B[0], k0)} y2={B[1]} stroke={P.ink} strokeWidth={3} strokeLinecap="round" />
            <Label x={A[0] - 4} y={A[1] + 22} P={P} size={15} weight={700}>A</Label>
            {k0 > 0.95 && <Label x={B[0]} y={B[1] + 22} P={P} size={15} weight={700}>B</Label>}
            {k1 > 0 && (
              <g>
                <path d={arc(A[0], A[1], 34, 0, -th * k1)} fill="none" stroke={P.amber} strokeWidth={2.5} />
                <line x1={A[0]} y1={A[1]} x2={lerp(A[0], rayEnd[0], k1)} y2={lerp(A[1], rayEnd[1], k1)} stroke={P.muted} strokeWidth={2} strokeDasharray="6 4" />
                {k1 >= 1 && <Label x={A[0] + 52 * Math.cos(th / 2)} y={A[1] - 52 * Math.sin(th / 2) + 5} P={P} size={13} color={P.amber} weight={700}>{ang}°</Label>}
              </g>
            )}
            {k2 > 0 && (
              <g>
                <path d={arc(A[0], A[1], b * s, -th + 0.18, lerp(-th + 0.18, -th - 0.18, k2))} fill="none" stroke={P.sky} strokeWidth={2} />
                {k2 < 1 && <Compass P={P} cx={A[0]} cy={A[1]} r={b * s} a={lerp(-th + 0.18, -th - 0.18, k2)} />}
                {k2 >= 1 && (
                  <>
                    <line x1={A[0]} y1={A[1]} x2={Dp[0]} y2={Dp[1]} stroke={P.ink} strokeWidth={3} />
                    <circle cx={Dp[0]} cy={Dp[1]} r={4} fill={P.sky} />
                    <Label x={Dp[0] - 12} y={Dp[1] - 10} P={P} size={15} weight={700}>D</Label>
                  </>
                )}
              </g>
            )}
            {k3 > 0 && (
              <g>
                <path d={arc(Dp[0], Dp[1], a * s, thDC - 0.25, lerp(thDC - 0.25, thDC + 0.25, Math.min(1, k3 * 2)))} fill="none" stroke={P.rose} strokeWidth={2} />
                <path d={arc(B[0], B[1], b * s, thBC + 0.25, lerp(thBC + 0.25, thBC - 0.25, Math.max(0, k3 * 2 - 1)))} fill="none" stroke={P.rose} strokeWidth={2} />
                {k3 >= 1 && (
                  <>
                    <line x1={Dp[0]} y1={Dp[1]} x2={C[0]} y2={C[1]} stroke={P.emerald} strokeWidth={3} />
                    <line x1={B[0]} y1={B[1]} x2={C[0]} y2={C[1]} stroke={P.emerald} strokeWidth={3} />
                    <circle cx={C[0]} cy={C[1]} r={4.5} fill={P.amber} />
                    <Label x={C[0] + 12} y={C[1] - 8} P={P} size={15} weight={700}>C</Label>
                    <Label x={(A[0] + B[0]) / 2} y={A[1] + 22} P={P} size={12} color={P.muted}>a = {a}</Label>
                    <Label x={(Dp[0] + C[0]) / 2} y={C[1] - 10} P={P} size={12} color={P.muted}>a = {a}</Label>
                  </>
                )}
              </g>
            )}
          </g>
        );
      }}
    </AnimStage>
  );
}

export default function MathAnim7({ theme }) {
  return (
    <AnimList>
      <Constructions theme={theme} />
    </AnimList>
  );
}
