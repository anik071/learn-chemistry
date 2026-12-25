import React, { useState } from 'react';
import { AnimStage, AnimList, Slider, Readout, Label } from '../kit.jsx';
import { scale, Axes, fnPath, ClipBox, fmt } from '../mkit.jsx';

function Quadratic({ theme }) {
  const [a, setA] = useState(1);
  const [b, setB] = useState(-2);
  const [c, setC] = useState(-3);
  const D = b * b - 4 * a * c;
  const roots = a === 0 ? [] : D > 0 ? [(-b - Math.sqrt(D)) / (2 * a), (-b + Math.sqrt(D)) / (2 * a)] : D === 0 ? [-b / (2 * a)] : [];
  const vx = a === 0 ? 0 : -b / (2 * a);
  const f = (x) => a * x * x + b * x + c;
  const S = scale([40, 16, 420, 304], [-6, 6], [-8, 8]);
  const nature = a === 0 ? 'a = 0 হলে এটি দ্বিঘাত নয়' : D > 0 ? 'দুটি ভিন্ন বাস্তব মূল' : D === 0 ? 'দুটি সমান বাস্তব মূল' : 'কোনো বাস্তব মূল নেই';
  return (
    <AnimStage
      theme={theme}
      staticT={1}
      title="নিশ্চায়ক D = b² − 4ac: পরাবৃত্ত x-অক্ষ ছোঁয় কি না"
      desc="a, b, c বদলাও। পরাবৃত্ত x-অক্ষকে যেখানে কাটে, সেগুলোই ax² + bx + c = 0 সমীকরণের মূল। ডান পাশে সূত্রে বসানো মান দেখো।"
      takeaway="D > 0 হলে লেখচিত্র x-অক্ষকে দুই বিন্দুতে কাটে, D = 0 হলে এক বিন্দুতে স্পর্শ করে, D < 0 হলে ছোঁয়ই না। a > 0 হলে পরাবৃত্তের মুখ উপরে, a < 0 হলে নিচে।"
      controls={
        <>
          <Slider label="a" value={a} min={-3} max={3} step={0.5} onChange={setA} format={(v) => v.toFixed(1)} />
          <Slider label="b" value={b} min={-6} max={6} step={1} onChange={setB} />
          <Slider label="c" value={c} min={-6} max={6} step={1} onChange={setC} />
        </>
      }
      readouts={
        <>
          <Readout label="D" value={fmt(D, 2)} tone={D > 0 ? 'emerald' : D === 0 ? 'amber' : 'rose'} />
          <Readout label="প্রকৃতি" value={nature} tone="sky" />
        </>
      }
    >
      {(t, P) => {
        const pulse = (Math.sin(t * 3) + 1) / 2;
        return (
          <g>
            <ClipBox id="q-clip" S={S} />
            <Axes S={S} P={P} step={1} labelEvery={2} />
            <g clipPath="url(#q-clip)">
              <path d={fnPath(f, S, 300)} stroke={P.emerald} strokeWidth={3.5} fill="none" />
              {a !== 0 && <line x1={S.X(vx)} y1={S.box[1]} x2={S.X(vx)} y2={S.box[1] + S.box[3]} stroke={P.muted} strokeDasharray="4 5" />}
              {a !== 0 && <circle cx={S.X(vx)} cy={S.Y(f(vx))} r={6} fill={P.sky} />}
              {roots.map((r) => (
                <g key={r}>
                  <circle cx={S.X(r)} cy={S.Y(0)} r={9 + pulse * 5} fill="none" stroke={P.amber} strokeWidth={2.5} opacity={1 - pulse * 0.4} />
                  <circle cx={S.X(r)} cy={S.Y(0)} r={5} fill={P.amber} />
                </g>
              ))}
            </g>
            <rect x={474} y={16} width={158} height={300} rx={14} fill={P.panel} stroke={P.line} />
            <Label x={553} y={44} P={P} size={13} color={P.muted}>
              {a === 1 ? '' : a === -1 ? '−' : fmt(a, 1)}x² {b < 0 ? '−' : '+'} {Math.abs(b)}x {c < 0 ? '−' : '+'} {Math.abs(c)} = 0
            </Label>
            <Label x={553} y={80} P={P} size={13} color={P.muted}>
              D = b² − 4ac
            </Label>
            <Label x={553} y={104} P={P} size={15} weight={700}>
              = {b * b} − ({fmt(4 * a * c, 1)})
            </Label>
            <Label x={553} y={132} P={P} size={22} weight={700} color={D > 0 ? P.emerald : D === 0 ? P.amber : P.rose}>
              = {fmt(D, 2)}
            </Label>
            <line x1={490} y1={150} x2={616} y2={150} stroke={P.line} />
            <Label x={553} y={176} P={P} size={13} color={P.muted}>
              মূল (x-অক্ষে ছেদ)
            </Label>
            {roots.length === 0 && (
              <Label x={553} y={206} P={P} size={15} weight={700} color={P.rose}>
                বাস্তব মূল নেই
              </Label>
            )}
            {roots.map((r, i) => (
              <Label key={r} x={553} y={206 + i * 28} P={P} size={17} weight={700} color={P.amber}>
                x = {fmt(r, 2)}
              </Label>
            ))}
            {a !== 0 && (
              <Label x={553} y={290} P={P} size={13} color={P.sky}>
                শীর্ষ ({fmt(vx, 2)}, {fmt(f(vx), 2)})
              </Label>
            )}
          </g>
        );
      }}
    </AnimStage>
  );
}

export default function HMathAnim5({ theme }) {
  return (
    <AnimList>
      <Quadratic theme={theme} />
    </AnimList>
  );
}
