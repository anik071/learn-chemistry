import React, { useState } from 'react';
import { AnimStage, AnimList, Slider, Segmented, Label, Readout, seg, easeInOut, lerp } from '../kit.jsx';

function Shear({ theme }) {
  const [shape, setShape] = useState('tri');
  const [h, setH] = useState(150);
  const B = [140, 290];
  const C = [300, 290];
  const base = C[0] - B[0];
  const area = shape === 'tri' ? (base * h) / 2 : base * h;
  return (
    <AnimStage
      theme={theme}
      resetKey={`${shape}-${h}`}
      staticT={1}
      title="একই ভূমি ও একই সমান্তরাল রেখাযুগলের মধ্যে: ক্ষেত্রফল সমান"
      desc={shape === 'tri' ? 'শীর্ষ A উপরের সমান্তরাল রেখা ধরে সরছে। ত্রিভুজটি হেলে পড়ে, আকৃতি বদলায়, কিন্তু ভূমি ও উচ্চতা একই থাকায় ক্ষেত্রফল কখনো বদলায় না।' : 'সামান্তরিকের উপরের বাহু সমান্তরাল রেখা ধরে সরছে। ভূমি ও উচ্চতা একই, তাই ক্ষেত্রফল একই — এমনকি আয়তক্ষেত্রের সমান।'}
      takeaway={shape === 'tri' ? `ক্ষেত্রফল = ½ × ভূমি × উচ্চতা = ½ × ${(base / 20).toFixed(0)} × ${(h / 20).toFixed(1)} = ${(area / 400).toFixed(1)} বর্গএকক, A যেখানেই থাকুক।` : `ক্ষেত্রফল = ভূমি × উচ্চতা = ${(base / 20).toFixed(0)} × ${(h / 20).toFixed(1)} = ${(area / 400).toFixed(1)} বর্গএকক। একই ভূমির ত্রিভুজের ক্ষেত্রফল এর অর্ধেক।`}
      controls={
        <>
          <Segmented theme={theme} label="আকৃতি" value={shape} onChange={setShape} options={[{ value: 'tri', label: 'ত্রিভুজ' }, { value: 'par', label: 'সামান্তরিক' }]} />
          <Slider label="সমান্তরাল রেখার দূরত্ব (উচ্চতা)" value={h} min={60} max={220} onChange={setH} />
        </>
      }
      readouts={<Readout label="ক্ষেত্রফল" value={`${(area / 400).toFixed(1)} বর্গএকক`} />}
    >
      {(t, P) => {
        const top = B[1] - h;
        const off = Math.sin(t * 0.7) * 220;
        const ax = (B[0] + C[0]) / 2 + off;
        return (
          <g>
            <line x1={0} y1={B[1]} x2={640} y2={B[1]} stroke={P.muted} strokeWidth={2} />
            <line x1={0} y1={top} x2={640} y2={top} stroke={P.muted} strokeWidth={2} strokeDasharray="8 6" />
            <Label x={630} y={top - 8} P={P} size={12} anchor="end" color={P.muted}>সমান্তরাল রেখা</Label>
            {shape === 'tri' ? (
              <path d={`M${B[0]} ${B[1]} L${C[0]} ${C[1]} L${ax} ${top} Z`} fill={P.emerald} fillOpacity={0.35} stroke={P.emerald} strokeWidth={3} strokeLinejoin="round" />
            ) : (
              <path d={`M${B[0]} ${B[1]} L${C[0]} ${C[1]} L${C[0] + off} ${top} L${B[0] + off} ${top} Z`} fill={P.sky} fillOpacity={0.35} stroke={P.sky} strokeWidth={3} strokeLinejoin="round" />
            )}
            <path d={shape === 'tri' ? `M${B[0]} ${B[1]} L${C[0]} ${C[1]} L${(B[0] + C[0]) / 2} ${top} Z` : `M${B[0]} ${B[1]} L${C[0]} ${C[1]} L${C[0]} ${top} L${B[0]} ${top} Z`} fill="none" stroke={P.muted} strokeWidth={1.5} strokeDasharray="5 5" />
            {shape === 'tri' && (
              <>
                <line x1={ax} y1={top} x2={ax} y2={B[1]} stroke={P.amber} strokeWidth={2} strokeDasharray="4 4" />
                <circle cx={ax} cy={top} r={6} fill={P.amber} />
                <Label x={ax} y={top - 12} P={P} size={15} weight={700}>A</Label>
              </>
            )}
            <Label x={B[0]} y={B[1] + 22} P={P} size={15} weight={700}>B</Label>
            <Label x={C[0]} y={C[1] + 22} P={P} size={15} weight={700}>C</Label>
            <Label x={(B[0] + C[0]) / 2} y={B[1] + 22} P={P} size={12} color={P.muted}>ভূমি একই</Label>
          </g>
        );
      }}
    </AnimStage>
  );
}

function Pythagoras({ theme }) {
  const [a, setA] = useState(3);
  const [b, setB] = useState(4);
  const c = Math.hypot(a, b);
  return (
    <AnimStage
      theme={theme}
      resetKey={`${a}-${b}`}
      staticT={7}
      title="পিথাগোরাসের উপপাদ্য: ক্ষেত্রফল দিয়ে প্রমাণ"
      desc="(a + b) বাহুর দুটি সমান বর্গ। বাম বর্গে চারটি একই সমকোণী ত্রিভুজ সাজালে মাঝখানে c² বর্গ ফাঁকা থাকে। ত্রিভুজগুলো সরিয়ে ডান বর্গের মতো সাজালে ফাঁকা থাকে a² ও b²। ফাঁকা জায়গা সমান, তাই c² = a² + b²।"
      takeaway={`a = ${a}, b = ${b} ⇒ a² + b² = ${a * a} + ${b * b} = ${a * a + b * b} = c², c = ${Number.isInteger(c) ? c : c.toFixed(2)}। দুটি বর্গ থেকে একই চারটি ত্রিভুজ বাদ দিলে বাকি অংশ সমান হতে বাধ্য।`}
      controls={
        <>
          <Slider label="a" value={a} min={1} max={6} onChange={setA} />
          <Slider label="b" value={b} min={1} max={6} onChange={setB} />
        </>
      }
    >
      {(t, P) => {
        const S = 250;
        const u = S / (a + b);
        const A = a * u;
        const Bv = b * u;
        const k = easeInOut(seg(t, 1.5, 4));
        const L = [40, 50];
        const R = [350, 50];
        // Left arrangement (tilted c² square in middle): 4 triangles at corners
        const left = [
          [[0, 0], [A, 0], [0, Bv]],
          [[A, 0], [S, 0], [S, A]],
          [[S, A], [S, S], [Bv, S]],
          [[Bv, S], [0, S], [0, Bv]],
        ];
        // Right arrangement: a² square top-left (A×A), b² bottom-right; two rectangles A×Bv split into triangles
        const right = [
          [[A, 0], [S, 0], [A, A]].map((p) => p), // placeholder replaced below
        ];
        const rt = [
          [[A, 0], [S, 0], [A, A]],
          [[S, 0], [S, A], [A, A]],
          [[0, A], [A, A], [0, S]],
          [[A, A], [A, S], [0, S]],
        ];
        void right;
        const lerpTri = (p1, p2) => p1.map((p, i) => [lerp(p[0], p2[i][0], k), lerp(p[1], p2[i][1], k)]);
        const tri = (pts, ox, oy, col) => <path d={`M${pts.map(([x, y]) => `${ox + x} ${oy + y}`).join(' L')} Z`} fill={col} fillOpacity={0.55} stroke={P.ink} strokeWidth={1.5} />;
        const cols = [P.sky, P.sky, P.sky, P.sky];
        return (
          <g>
            <rect x={L[0]} y={L[1]} width={S} height={S} fill={P.amber} fillOpacity={0.25} stroke={P.ink} strokeWidth={2} />
            <rect x={R[0]} y={R[1]} width={S} height={S} fill={P.panel} stroke={P.ink} strokeWidth={2} />
            <rect x={R[0]} y={R[1]} width={A} height={A} fill={P.emerald} fillOpacity={k} opacity={0.35} />
            <rect x={R[0] + A} y={R[1] + A} width={Bv} height={Bv} fill={P.rose} fillOpacity={k} opacity={0.35} />
            {left.map((p, i) => tri(p, L[0], L[1], cols[i]))}
            {left.map((p, i) => tri(lerpTri(p, rt[i]), R[0], R[1], cols[i]))}
            <Label x={L[0] + S / 2} y={L[1] + S / 2 + 8} P={P} size={22} weight={700} color={P.amber}>c²</Label>
            {k > 0.95 && (
              <>
                <Label x={R[0] + A / 2} y={R[1] + A / 2 + 7} P={P} size={20} weight={700} color={P.emerald}>a²</Label>
                <Label x={R[0] + A + Bv / 2} y={R[1] + A + Bv / 2 + 7} P={P} size={20} weight={700} color={P.rose}>b²</Label>
              </>
            )}
            <Label x={L[0] + A / 2} y={L[1] - 8} P={P} size={13} weight={700} color={P.muted}>a</Label>
            <Label x={L[0] + A + Bv / 2} y={L[1] - 8} P={P} size={13} weight={700} color={P.muted}>b</Label>
            <Label x={320} y={L[1] + S / 2 + 8} P={P} size={24} weight={700} color={P.muted}>=</Label>
            <Label x={320} y={330} P={P} size={15} weight={700}>
              <tspan fill={P.amber}>c²</tspan> = <tspan fill={P.emerald}>a²</tspan> + <tspan fill={P.rose}>b²</tspan> = {a * a} + {b * b} = {a * a + b * b}
            </Label>
          </g>
        );
      }}
    </AnimStage>
  );
}

export default function MathAnim15({ theme }) {
  return (
    <AnimList>
      <Shear theme={theme} />
      <Pythagoras theme={theme} />
    </AnimList>
  );
}
