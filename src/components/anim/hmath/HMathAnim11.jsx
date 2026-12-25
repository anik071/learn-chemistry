import React, { useState } from 'react';
import { AnimStage, AnimList, Slider, Segmented, Readout, Label } from '../kit.jsx';
import { scale, Axes, ClipBox, fmt } from '../mkit.jsx';

function LineTools({ theme }) {
  const [mode, setMode] = useState('line');
  const [x1, setX1] = useState(-3);
  const [y1, setY1] = useState(-1);
  const [x2, setX2] = useState(4);
  const [y2, setY2] = useState(3);
  const S = scale([40, 14, 400, 310], [-6, 7], [-5, 6]);
  const dx = x2 - x1;
  const dy = y2 - y1;
  const d = Math.hypot(dx, dy);
  const m = dx === 0 ? null : dy / dx;
  const c = m === null ? null : y1 - m * x1;
  const eq = m === null ? `x = ${x1}` : `y = ${fmt(m, 2)}x ${c < 0 ? '−' : '+'} ${fmt(Math.abs(c), 2)}`;
  return (
    <AnimStage
      theme={theme}
      resetKey={mode}
      staticT={3}
      title={mode === 'line' ? 'দুই বিন্দু → দূরত্ব, ঢাল, মধ্যবিন্দু ও রেখার সমীকরণ' : 'স্থানাঙ্ক দিয়ে ত্রিভুজের ক্ষেত্রফল'}
      desc={mode === 'line' ? 'A ও B-এর স্থানাঙ্ক বদলাও। সবুজ-নীল সমকোণী ত্রিভুজের দুই বাহু Δx ও Δy — পিথাগোরাস থেকেই দূরত্বের সূত্র, আর Δy/Δx-ই ঢাল।' : 'তৃতীয় শীর্ষ C নড়ছে; A ও B স্থির। ক্ষেত্রফলের সূত্রে বসানো মান লাইভ দেখো। C যখন AB রেখার উপর আসে, ক্ষেত্রফল শূন্য — তিন বিন্দু সমরেখ।'}
      takeaway={mode === 'line' ? 'দূরত্ব = √((x₂ − x₁)² + (y₂ − y₁)²), ঢাল m = (y₂ − y₁)/(x₂ − x₁), মধ্যবিন্দু ((x₁ + x₂)/2, (y₁ + y₂)/2), রেখা: y − y₁ = m(x − x₁)। x₁ = x₂ হলে রেখা উল্লম্ব, ঢাল অসংজ্ঞায়িত।' : 'ক্ষেত্রফল = ½|x₁(y₂ − y₃) + x₂(y₃ − y₁) + x₃(y₁ − y₂)|। ফল শূন্য হলে তিনটি বিন্দু একই সরলরেখায়।'}
      controls={
        <>
          <Segmented theme={theme} label="দেখাও" value={mode} onChange={setMode} options={[{ value: 'line', label: 'রেখা' }, { value: 'area', label: 'ত্রিভুজের ক্ষেত্রফল' }]} />
          <Slider label="A(x₁, y₁) — x₁" value={x1} min={-5} max={6} onChange={setX1} />
          <Slider label="A — y₁" value={y1} min={-4} max={5} onChange={setY1} />
          <Slider label="B(x₂, y₂) — x₂" value={x2} min={-5} max={6} onChange={setX2} />
          <Slider label="B — y₂" value={y2} min={-4} max={5} onChange={setY2} />
        </>
      }
      readouts={
        mode === 'line' ? (
          <>
            <Readout label="AB" value={fmt(d, 3)} />
            <Readout label="ঢাল m" value={m === null ? 'অসংজ্ঞায়িত' : fmt(m, 3)} tone="sky" />
            <Readout label="সমীকরণ" value={eq} tone="amber" />
          </>
        ) : null
      }
    >
      {(t, P) => {
        const A = [x1, y1];
        const B = [x2, y2];
        if (mode === 'area') {
          const C = [Math.cos(t * 0.5) * 4, Math.sin(t * 0.7) * 3.5 + 0.5];
          const area = 0.5 * Math.abs(A[0] * (B[1] - C[1]) + B[0] * (C[1] - A[1]) + C[0] * (A[1] - B[1]));
          return (
            <g>
              <ClipBox id="ar-clip" S={S} />
              <Axes S={S} P={P} />
              <polygon points={[A, B, C].map((p) => `${S.X(p[0])},${S.Y(p[1])}`).join(' ')} fill={area < 0.3 ? P.rose : P.emerald} opacity={0.22} stroke={P.emerald} strokeWidth={2.5} />
              {[
                [A, 'A', P.emerald],
                [B, 'B', P.sky],
                [C, 'C', P.amber],
              ].map(([p, l, col]) => (
                <g key={l}>
                  <circle cx={S.X(p[0])} cy={S.Y(p[1])} r={6} fill={col} />
                  <Label x={S.X(p[0]) + 10} y={S.Y(p[1]) - 8} P={P} size={14} weight={700} anchor="start" color={col}>
                    {l}({fmt(p[0], 1)}, {fmt(p[1], 1)})
                  </Label>
                </g>
              ))}
              <Label x={455} y={60} P={P} size={13} anchor="start" color={P.muted}>
                ক্ষেত্রফল =
              </Label>
              <Label x={455} y={96} P={P} size={28} anchor="start" weight={700} color={area < 0.3 ? P.rose : P.emerald}>
                {area.toFixed(2)}
              </Label>
              <Label x={455} y={120} P={P} size={13} anchor="start" color={P.muted}>
                বর্গ একক
              </Label>
              {area < 0.3 && (
                <Label x={455} y={156} P={P} size={13} anchor="start" weight={700} color={P.rose}>
                  প্রায় সমরেখ!
                </Label>
              )}
            </g>
          );
        }
        const M = [(x1 + x2) / 2, (y1 + y2) / 2];
        const ext = (x) => (m === null ? null : m * x + c);
        return (
          <g>
            <ClipBox id="ln-clip" S={S} />
            <Axes S={S} P={P} />
            <g clipPath="url(#ln-clip)">
              {m !== null ? (
                <line x1={S.X(-6)} y1={S.Y(ext(-6))} x2={S.X(7)} y2={S.Y(ext(7))} stroke={P.muted} strokeWidth={1.5} strokeDasharray="6 5" />
              ) : (
                <line x1={S.X(x1)} y1={S.box[1]} x2={S.X(x1)} y2={S.box[1] + S.box[3]} stroke={P.muted} strokeWidth={1.5} strokeDasharray="6 5" />
              )}
              <line x1={S.X(x1)} y1={S.Y(y1)} x2={S.X(x2)} y2={S.Y(y1)} stroke={P.emerald} strokeWidth={3} />
              <line x1={S.X(x2)} y1={S.Y(y1)} x2={S.X(x2)} y2={S.Y(y2)} stroke={P.sky} strokeWidth={3} />
              <line x1={S.X(x1)} y1={S.Y(y1)} x2={S.X(x2)} y2={S.Y(y2)} stroke={P.ink} strokeWidth={3.5} />
            </g>
            <Label x={(S.X(x1) + S.X(x2)) / 2} y={S.Y(y1) + (dy >= 0 ? 18 : -8)} P={P} size={13} weight={700} color={P.emerald}>
              Δx = {dx}
            </Label>
            <Label x={S.X(x2) + 8} y={(S.Y(y1) + S.Y(y2)) / 2} P={P} size={13} weight={700} anchor="start" color={P.sky}>
              Δy = {dy}
            </Label>
            <circle cx={S.X(M[0])} cy={S.Y(M[1])} r={5} fill={P.amber} />
            <Label x={S.X(M[0]) - 8} y={S.Y(M[1]) - 10} P={P} size={12} anchor="end" color={P.amber} weight={700}>
              M({fmt(M[0], 1)}, {fmt(M[1], 1)})
            </Label>
            {[
              [[x1, y1], 'A'],
              [[x2, y2], 'B'],
            ].map(([p, l]) => (
              <g key={l}>
                <circle cx={S.X(p[0])} cy={S.Y(p[1])} r={6 + Math.sin(t * 3) * 1.2} fill={P.ink} />
                <Label x={S.X(p[0]) - 10} y={S.Y(p[1]) + (l === 'A' ? 18 : -10)} P={P} size={14} weight={700} anchor="end">
                  {l}({p[0]}, {p[1]})
                </Label>
              </g>
            ))}
            <rect x={452} y={14} width={180} height={150} rx={12} fill={P.panel} stroke={P.line} />
            <Label x={464} y={38} P={P} size={12} anchor="start" color={P.muted}>
              AB = √({dx}² + {dy}²)
            </Label>
            <Label x={464} y={62} P={P} size={15} anchor="start" weight={700}>
              = √{dx * dx + dy * dy} = {fmt(d, 2)}
            </Label>
            <Label x={464} y={94} P={P} size={12} anchor="start" color={P.muted}>
              m = Δy/Δx = {dy}/{dx}
            </Label>
            <Label x={464} y={118} P={P} size={15} anchor="start" weight={700} color={P.sky}>
              = {m === null ? '∞ (উল্লম্ব)' : fmt(m, 3)}
            </Label>
            <Label x={464} y={150} P={P} size={13} anchor="start" weight={700} color={P.amber}>
              {eq}
            </Label>
          </g>
        );
      }}
    </AnimStage>
  );
}

export default function HMathAnim11({ theme }) {
  return (
    <AnimList>
      <LineTools theme={theme} />
    </AnimList>
  );
}
