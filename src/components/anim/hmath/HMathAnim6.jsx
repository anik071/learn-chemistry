import React, { useState } from 'react';
import { AnimStage, AnimList, Slider, Segmented, Readout, Label } from '../kit.jsx';
import { scale, Axes, fmt } from '../mkit.jsx';

/** clip polygon pts against half-plane a·x + b·y ≤ c (in maths coords) */
function clipHalf(pts, a, b, c) {
  const out = [];
  const inside = (p) => a * p[0] + b * p[1] <= c + 1e-9;
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i];
    const q = pts[(i + 1) % pts.length];
    const pi = inside(p);
    const qi = inside(q);
    if (pi) out.push(p);
    if (pi !== qi) {
      const fp = a * p[0] + b * p[1] - c;
      const fq = a * q[0] + b * q[1] - c;
      const k = fp / (fp - fq);
      out.push([p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k]);
    }
  }
  return out;
}

function HalfPlane({ theme }) {
  const [a, setA] = useState(2);
  const [b, setB] = useState(3);
  const [c, setC] = useState(12);
  const [op, setOp] = useState('le');
  const [first, setFirst] = useState(false);
  const S = scale([40, 16, 420, 304], [-2, 9], [-2, 7]);
  const box = [
    [S.xr[0], S.yr[0]],
    [S.xr[1], S.yr[0]],
    [S.xr[1], S.yr[1]],
    [S.xr[0], S.yr[1]],
  ];
  // ≥ is the same as −ax − by ≤ −c
  let region = op === 'le' ? clipHalf(box, a, b, c) : clipHalf(box, -a, -b, -c);
  if (first) region = clipHalf(clipHalf(region, -1, 0, 0), 0, -1, 0);
  const originTrue = op === 'le' ? 0 <= c : 0 >= c;
  const sym = op === 'le' ? '≤' : '≥';
  const line = (x) => (b === 0 ? NaN : (c - a * x) / b);
  return (
    <AnimStage
      theme={theme}
      staticT={2}
      title="দুই চলকের অসমতা: রেখা টানো, একটি বিন্দু পরীক্ষা করো, এক পাশ ছায়া করো"
      desc="ax + by = c রেখাটি সমতলকে দুই ভাগ করে। মূলবিন্দু (0, 0) বসিয়ে দেখো অসমতা সত্য কি না — সত্য হলে মূলবিন্দুর দিকটাই সমাধান অঞ্চল।"
      takeaway={`${a}x + ${b}y ${sym} ${c}-এ (0, 0) বসালে 0 ${sym} ${c} — ${originTrue ? 'সত্য, তাই মূলবিন্দুর দিক ছায়া করা হলো' : 'মিথ্যা, তাই মূলবিন্দুর বিপরীত দিক ছায়া করা হলো'}। ≤ বা ≥ হলে রেখাটি অঞ্চলের অংশ (অবিচ্ছিন্ন রেখা), < বা > হলে নয় (ভাঙা রেখা)।`}
      controls={
        <>
          <Slider label="a (x-এর সহগ)" value={a} min={-4} max={5} onChange={setA} />
          <Slider label="b (y-এর সহগ)" value={b} min={-4} max={5} onChange={setB} />
          <Slider label="c" value={c} min={-6} max={20} onChange={setC} />
          <Segmented theme={theme} label="চিহ্ন" value={op} onChange={setOp} options={[{ value: 'le', label: '≤' }, { value: 'ge', label: '≥' }]} />
          <Segmented theme={theme} label="শুধু প্রথম চতুর্ভাগ (x ≥ 0, y ≥ 0)" value={first} onChange={setFirst} options={[{ value: false, label: 'না' }, { value: true, label: 'হ্যাঁ' }]} />
        </>
      }
      readouts={<Readout label="অসমতা" value={`${a}x + ${b}y ${sym} ${c}`} />}
    >
      {(t, P) => {
        const pulse = (Math.sin(t * 3) + 1) / 2;
        return (
          <g>
            {region.length > 2 && <polygon points={region.map((p) => `${S.X(p[0])},${S.Y(p[1])}`).join(' ')} fill={P.emerald} opacity={0.22} />}
            <Axes S={S} P={P} step={1} />
            {b !== 0 ? (
              <line x1={S.X(S.xr[0])} y1={S.Y(line(S.xr[0]))} x2={S.X(S.xr[1])} y2={S.Y(line(S.xr[1]))} stroke={P.emerald} strokeWidth={3} />
            ) : a !== 0 ? (
              <line x1={S.X(c / a)} y1={S.box[1]} x2={S.X(c / a)} y2={S.box[1] + S.box[3]} stroke={P.emerald} strokeWidth={3} />
            ) : null}
            <circle cx={S.X(0)} cy={S.Y(0)} r={8 + pulse * 6} fill="none" stroke={originTrue ? P.emerald : P.rose} strokeWidth={2.5} opacity={1 - pulse * 0.4} />
            <circle cx={S.X(0)} cy={S.Y(0)} r={5} fill={originTrue ? P.emerald : P.rose} />
            <rect x={474} y={16} width={158} height={140} rx={14} fill={P.panel} stroke={P.line} />
            <Label x={553} y={42} P={P} size={13} color={P.muted}>
              পরীক্ষা-বিন্দু (0, 0)
            </Label>
            <Label x={553} y={70} P={P} size={15} weight={700}>
              {a}·0 + {b}·0 {sym} {c}
            </Label>
            <Label x={553} y={98} P={P} size={17} weight={700}>
              0 {sym} {c}
            </Label>
            <Label x={553} y={132} P={P} size={16} weight={700} color={originTrue ? P.emerald : P.rose}>
              {originTrue ? 'সত্য ✓' : 'মিথ্যা ✗'}
            </Label>
            {b !== 0 && (
              <Label x={553} y={190} P={P} size={12} color={P.muted}>
                x-ছেদ {a !== 0 ? fmt(c / a, 2) : '—'}, y-ছেদ {fmt(c / b, 2)}
              </Label>
            )}
          </g>
        );
      }}
    </AnimStage>
  );
}

export default function HMathAnim6({ theme }) {
  return (
    <AnimList>
      <HalfPlane theme={theme} />
    </AnimList>
  );
}
