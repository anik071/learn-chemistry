import React, { useState } from 'react';
import { AnimStage, AnimList, Slider, Segmented, Label, Arrow, seg, easeInOut, lerp } from '../kit.jsx';
import { arcPath } from '../mkit.jsx';

const deg = (r) => (r * 180) / Math.PI;
const ang = (p, q) => Math.atan2(q[1] - p[1], q[0] - p[0]);

// Wedge at vertex V between directions to U and W (screen angles), radius r
function Wedge({ V, a1, a2, r, color, op = 1 }) {
  let s = a1;
  let e = a2;
  let d = e - s;
  while (d <= -Math.PI) d += 2 * Math.PI;
  while (d > Math.PI) d -= 2 * Math.PI;
  if (d < 0) {
    [s, e] = [e, s];
    d = -d;
  }
  const x1 = V[0] + r * Math.cos(s);
  const y1 = V[1] + r * Math.sin(s);
  const x2 = V[0] + r * Math.cos(s + d);
  const y2 = V[1] + r * Math.sin(s + d);
  return <path d={`M${V[0]} ${V[1]} L${x1} ${y1} A${r} ${r} 0 0 1 ${x2} ${y2} Z`} fill={color} fillOpacity={0.45 * op} stroke={color} strokeWidth={2} strokeOpacity={op} />;
}

function AngleSum({ theme }) {
  const [mode, setMode] = useState('sum');
  const [ax, setAx] = useState(260);
  const [ay, setAy] = useState(70);
  const B = [90, 280];
  const C = [470, 280];
  const A = [ax, ay];
  const aA = Math.acos(((B[0] - A[0]) * (C[0] - A[0]) + (B[1] - A[1]) * (C[1] - A[1])) / (Math.hypot(B[0] - A[0], B[1] - A[1]) * Math.hypot(C[0] - A[0], C[1] - A[1])));
  const aB = Math.acos(((A[0] - B[0]) * (C[0] - B[0]) + (A[1] - B[1]) * (C[1] - B[1])) / (Math.hypot(A[0] - B[0], A[1] - B[1]) * Math.hypot(C[0] - B[0], C[1] - B[1])));
  const aC = Math.PI - aA - aB;
  const dA = Math.round(deg(aA));
  const dB = Math.round(deg(aB));
  const dC = 180 - dA - dB;
  return (
    <AnimStage
      theme={theme}
      resetKey={`${mode}-${ax}-${ay}`}
      staticT={4}
      title={mode === 'sum' ? 'ত্রিভুজের তিন কোণের সমষ্টি = 180°' : 'বহিঃস্থ কোণ = বিপরীত অন্তঃস্থ দুই কোণের সমষ্টি'}
      desc={mode === 'sum' ? 'তিনটি কোণ কেটে নিয়ে একটি বিন্দুতে পাশাপাশি বসানো হচ্ছে — তারা একটি সরলরেখা (সরলকোণ) পূর্ণ করে। শীর্ষ A সরিয়ে যেকোনো ত্রিভুজে পরীক্ষা করো।' : 'BC-কে D পর্যন্ত বাড়ালে ∠ACD বহিঃস্থ কোণ। ∠A ও ∠B সরে এসে ঠিক ∠ACD পূর্ণ করে।'}
      takeaway={mode === 'sum' ? `∠A + ∠B + ∠C = ${dA}° + ${dB}° + ${dC}° = 180°। আকার যাই হোক, সমষ্টি বদলায় না।` : `∠ACD = 180° − ∠C = ${180 - dC}° = ∠A + ∠B = ${dA}° + ${dB}°।`}
      controls={
        <>
          <Segmented
            theme={theme}
            label="উপপাদ্য"
            value={mode}
            onChange={setMode}
            options={[
              { value: 'sum', label: 'কোণের সমষ্টি' },
              { value: 'ext', label: 'বহিঃস্থ কোণ' },
            ]}
          />
          <Slider label="শীর্ষ A (বাম-ডান)" value={ax} min={110} max={440} onChange={setAx} />
          <Slider label="শীর্ষ A (উপর-নিচ)" value={ay} min={50} max={200} onChange={setAy} />
        </>
      }
    >
      {(time, P) => {
        const k = easeInOut(seg(time % 7, 1, 3.2));
        const tri = (
          <g>
            <path d={`M${A[0]} ${A[1]} L${B[0]} ${B[1]} L${C[0]} ${C[1]} Z`} fill={P.panel} stroke={P.ink} strokeWidth={2.5} strokeLinejoin="round" />
            <Label x={A[0]} y={A[1] - 12} P={P} size={16} weight={700}>A</Label>
            <Label x={B[0] - 14} y={B[1] + 18} P={P} size={16} weight={700}>B</Label>
            <Label x={C[0] + 4} y={C[1] + 22} P={P} size={16} weight={700}>C</Label>
          </g>
        );
        const angACv = ang(A, C);
        const wA = { V: A, s: angACv, d: aA, col: P.amber, lab: 'A' };
        const wB = { V: B, s: -aB, d: aB, col: P.sky, lab: 'B' };
        const wC = { V: C, s: -Math.PI, d: aC, col: P.emerald, lab: 'C' };
        const move = (w, T, tgtS, r) => {
          const x = lerp(w.V[0], T[0], k);
          const y = lerp(w.V[1], T[1], k);
          const rr = deg(lerp(0, tgtS - w.s, k));
          return (
            <g key={w.lab} transform={`translate(${x} ${y}) rotate(${rr})`}>
              <Wedge V={[0, 0]} a1={w.s} a2={w.s + w.d} r={r} color={w.col} />
            </g>
          );
        };
        if (mode === 'sum') {
          const T = [560, 170];
          return (
            <g>
              {tri}
              {[wA, wB, wC].map((w) => <Wedge key={'g' + w.lab} V={w.V} a1={w.s} a2={w.s + w.d} r={30} color={w.col} op={0.3} />)}
              <line x1={490} y1={T[1]} x2={632} y2={T[1]} stroke={P.muted} strokeWidth={2} strokeDasharray="6 5" opacity={k} />
              {move(wC, T, -Math.PI, 50)}
              {move(wA, T, -Math.PI + aC, 50)}
              {move(wB, T, -aB, 50)}
              {k >= 1 && (
                <Label x={560} y={200} P={P} size={14} weight={700} color={P.muted}>
                  সরলকোণ = 180°
                </Label>
              )}
              <Label x={320} y={326} P={P} size={15} weight={700} opacity={k}>
                <tspan fill={P.amber}>∠A {dA}°</tspan> + <tspan fill={P.sky}>∠B {dB}°</tspan> + <tspan fill={P.emerald}>∠C {dC}°</tspan> = 180°
              </Label>
            </g>
          );
        }
        // exterior angle: extend BC to D
        const D = [620, 280];
        return (
          <g>
            {tri}
            <line x1={C[0]} y1={C[1]} x2={D[0]} y2={D[1]} stroke={P.ink} strokeWidth={2.5} />
            <Label x={D[0] - 6} y={D[1] + 22} P={P} size={16} weight={700}>D</Label>
            <Wedge V={C} a1={-Math.PI + aC} a2={0} r={62} color={P.rose} op={0.35} />
            <Wedge V={C} a1={-Math.PI} a2={-Math.PI + aC} r={26} color={P.emerald} op={0.8} />
            {move(wA, C, -Math.PI + aC, 52)}
            {move(wB, C, -aB, 52)}
            <Label x={320} y={326} P={P} size={15} weight={700}>
              <tspan fill={P.rose}>∠ACD = {180 - dC}°</tspan> = <tspan fill={P.amber}>∠A {dA}°</tspan> + <tspan fill={P.sky}>∠B {dB}°</tspan>
            </Label>
          </g>
        );
      }}
    </AnimStage>
  );
}

function Parallel({ theme }) {
  const [tilt, setTilt] = useState(55);
  return (
    <AnimStage
      theme={theme}
      resetKey={tilt}
      staticT={3}
      title="সমান্তরাল রেখা ও ছেদক: একান্তর ও অনুরূপ কোণ"
      desc="দুটি সমান্তরাল রেখাকে একটি ছেদক কাটছে। উপরের কোণটি নিচে সরে গিয়ে অনুরূপ কোণের সাথে মিলে যায়, আর ঘুরে গিয়ে একান্তর কোণের সাথে মেলে।"
      takeaway={`অনুরূপ কোণ সমান (${tilt}° = ${tilt}°), একান্তর কোণ সমান, আর ছেদকের একই পাশের অন্তঃস্থ কোণ দুটির সমষ্টি 180° (${tilt}° + ${180 - tilt}°)।`}
      controls={<Slider label="ছেদকের কোণ" value={tilt} min={30} max={150} unit="°" onChange={setTilt} />}
    >
      {(time, P) => {
        const th = (tilt * Math.PI) / 180;
        const y1 = 110;
        const y2 = 240;
        const xm = 320;
        const x1 = xm + (y2 - y1) / 2 / Math.tan(th);
        const x2 = xm - (y2 - y1) / 2 / Math.tan(th);
        const k = easeInOut(seg(time % 6, 0.8, 2.4));
        const dir = -th; // screen angle of transversal going up-right
        return (
          <g>
            <line x1={40} y1={y1} x2={600} y2={y1} stroke={P.ink} strokeWidth={2.5} />
            <line x1={40} y1={y2} x2={600} y2={y2} stroke={P.ink} strokeWidth={2.5} />
            <Label x={590} y={y1 - 8} P={P} size={14} anchor="end" color={P.muted}>AB</Label>
            <Label x={590} y={y2 - 8} P={P} size={14} anchor="end" color={P.muted}>CD ∥ AB</Label>
            <line x1={x2 - 80 * Math.cos(th)} y1={y2 + 80 * Math.sin(th)} x2={x1 + 80 * Math.cos(th)} y2={y1 - 80 * Math.sin(th)} stroke={P.sky} strokeWidth={2.5} />
            {/* corresponding angle at top intersection: between +x and transversal up */}
            <Wedge V={[x1, y1]} a1={0} a2={dir} r={40} color={P.amber} />
            <Wedge V={[x2, y2]} a1={0} a2={dir} r={40} color={P.amber} op={0.35} />
            <g transform={`translate(${lerp(0, x2 - x1, k)} ${lerp(0, y2 - y1, k)})`} opacity={1 - seg(time % 6, 2.6, 3)}>
              <Wedge V={[x1, y1]} a1={0} a2={dir} r={40} color={P.amber} />
            </g>
            {/* alternate: at bottom, between -x and transversal down -> equals top's (0,dir) rotated 180 */}
            <Wedge V={[x1, y1]} a1={Math.PI} a2={Math.PI + dir} r={30} color={P.rose} op={0.35} />
            {(() => {
              const k2 = easeInOut(seg(time % 6, 3, 4.6));
              return (
                <g transform={`translate(${lerp(x2, x1, k2)} ${lerp(y2, y1, k2)}) rotate(${lerp(0, 180, k2)})`}>
                  <Wedge V={[0, 0]} a1={0} a2={dir} r={30} color={P.rose} />
                </g>
              );
            })()}
            <Label x={160} y={300} P={P} size={14} color={P.amber} weight={700}>অনুরূপ কোণ: {tilt}° = {tilt}°</Label>
            <Label x={470} y={300} P={P} size={14} color={P.rose} weight={700}>একান্তর কোণ: {tilt}° = {tilt}°</Label>
            <Arrow x1={x1 + 50} y1={y1 - 40} x2={x1 + 30} y2={y1 - 14} color={P.muted} width={1.5} head={6} />
          </g>
        );
      }}
    </AnimStage>
  );
}

export default function MathAnim6({ theme }) {
  return (
    <AnimList>
      <AngleSum theme={theme} />
      <Parallel theme={theme} />
    </AnimList>
  );
}
