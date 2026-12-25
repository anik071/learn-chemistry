import React, { useState } from 'react';
import { AnimStage, AnimList, Slider, Segmented, Readout, Label, seg, easeOut, lerp } from '../kit.jsx';

const SUP = ['⁰', '¹', '²', '³', '⁴', '⁵', '⁶', '⁷', '⁸', '⁹'];
const sup = (n) => String(n).split('').map((d) => (d === '-' ? '⁻' : SUP[+d])).join('');

function IndexLaws({ theme }) {
  const [law, setLaw] = useState('mul');
  const [m, setM] = useState(3);
  const [n, setN] = useState(2);
  const nn = law === 'div' ? Math.min(n, m) : n;
  const res = law === 'mul' ? m + nn : law === 'div' ? m - nn : m * nn;
  const text = law === 'mul' ? `a${sup(m)} × a${sup(nn)} = a${sup(res)}` : law === 'div' ? `a${sup(m)} ÷ a${sup(nn)} = a${sup(res)}` : `(a${sup(m)})${sup(nn)} = a${sup(res)}`;
  return (
    <AnimStage
      theme={theme}
      resetKey={`${law}-${m}-${n}`}
      staticT={4}
      title="সূচকের নিয়ম গুনে গুনে বোঝো"
      desc="প্রতিটি a একটি টাইল। গুণে টাইলের সারি জোড়া লাগে, ভাগে উপর-নিচের সমান টাইল কেটে যায়, আর ঘাতের ঘাতে পুরো সারিটাই বারবার কপি হয়।"
      takeaway={`${text}। গুণে সূচক যোগ, ভাগে বিয়োগ, ঘাতের ঘাতে গুণ। ভাগে সব টাইল কেটে গেলে a⁰ = 1 — শূন্য সূচকের রহস্য এখানেই।`}
      controls={
        <>
          <Segmented
            theme={theme}
            label="নিয়ম"
            value={law}
            onChange={setLaw}
            options={[
              { value: 'mul', label: 'aᵐ × aⁿ' },
              { value: 'div', label: 'aᵐ ÷ aⁿ' },
              { value: 'pow', label: '(aᵐ)ⁿ' },
            ]}
          />
          <Slider label="m" value={m} min={1} max={6} onChange={setM} />
          <Slider label="n" value={n} min={1} max={law === 'pow' ? 3 : 6} onChange={setN} />
        </>
      }
      readouts={<Readout label="ফল" value={text} />}
    >
      {(t, P) => {
        const k = easeOut(seg(t, 0.6, 2));
        const tile = (x, y, col, op = 1, key) => (
          <g key={key} opacity={op}>
            <rect x={x} y={y} width={40} height={40} rx={8} fill={col} fillOpacity={0.2} stroke={col} strokeWidth={2} />
            <Label x={x + 20} y={y + 27} P={P} size={18} weight={700} color={col}>
              a
            </Label>
          </g>
        );
        if (law === 'mul') {
          const total = m + nn;
          const x0 = 320 - (total * 46) / 2;
          return (
            <g>
              {Array.from({ length: m }, (_, i) => tile(lerp(40 + i * 46, x0 + i * 46, k), lerp(60, 150, k), P.emerald, 1, `m${i}`))}
              {Array.from({ length: nn }, (_, i) => tile(lerp(350 + i * 46, x0 + (m + i) * 46, k), lerp(60, 150, k), P.sky, 1, `n${i}`))}
              <Label x={130} y={40} P={P} size={16} weight={700} color={P.emerald} opacity={1 - k}>
                a{sup(m)}
              </Label>
              <Label x={450} y={40} P={P} size={16} weight={700} color={P.sky} opacity={1 - k}>
                a{sup(nn)}
              </Label>
              {k >= 1 && (
                <Label x={320} y={240} P={P} size={24} weight={700} color={P.amber}>
                  {m} + {nn} = {total} টি a ⇒ a{sup(total)}
                </Label>
              )}
            </g>
          );
        }
        if (law === 'div') {
          const x0 = 320 - (m * 46) / 2;
          return (
            <g>
              {Array.from({ length: m }, (_, i) => tile(x0 + i * 46, 70, P.emerald, 1, `t${i}`))}
              <line x1={x0 - 10} y1={130} x2={x0 + m * 46} y2={130} stroke={P.ink} strokeWidth={3} />
              {Array.from({ length: nn }, (_, i) => tile(x0 + i * 46, 140, P.sky, 1, `b${i}`))}
              {Array.from({ length: nn }, (_, i) => (
                <g key={`x${i}`} opacity={k}>
                  <line x1={x0 + i * 46 - 4} y1={186} x2={x0 + i * 46 + 44} y2={64} stroke={P.rose} strokeWidth={3} />
                </g>
              ))}
              {k >= 1 && (
                <Label x={320} y={250} P={P} size={22} weight={700} color={P.amber}>
                  {m} − {nn} = {res} টি a বাকি ⇒ {res === 0 ? 'a⁰ = 1' : `a${sup(res)}`}
                </Label>
              )}
            </g>
          );
        }
        const rows = nn;
        return (
          <g>
            {Array.from({ length: rows }, (_, r) => (
              <g key={r} opacity={r === 0 ? 1 : easeOut(seg(t, 0.4 + r * 0.6, 1 + r * 0.6))}>
                <rect x={320 - (m * 46) / 2 - 10} y={40 + r * 58 - 6} width={m * 46 + 14} height={52} rx={12} fill="none" stroke={P.muted} strokeDasharray="4 4" />
                {Array.from({ length: m }, (_, i) => tile(320 - (m * 46) / 2 + i * 46, 40 + r * 58, [P.emerald, P.sky, P.amber][r], 1, `p${r}-${i}`))}
                <Label x={320 + (m * 46) / 2 + 30} y={40 + r * 58 + 27} P={P} size={15} weight={700} anchor="start" color={P.muted}>
                  a{sup(m)}
                </Label>
              </g>
            ))}
            {t > 0.6 * rows + 0.6 && (
              <Label x={320} y={40 + rows * 58 + 40} P={P} size={22} weight={700} color={P.amber}>
                {nn} টি সারি × {m} টি a = {res} টি a ⇒ a{sup(res)}
              </Label>
            )}
          </g>
        );
      }}
    </AnimStage>
  );
}

function LogDoubling({ theme }) {
  const [N, setN] = useState(32);
  const lg = Math.log2(N);
  return (
    <AnimStage
      theme={theme}
      resetKey={N}
      staticT={8}
      title="লগারিদম = কতবার গুণ করতে হলো?"
      desc="1 থেকে শুরু করে প্রতি ধাপে 2 দিয়ে গুণ হচ্ছে (স্তম্ভগুলো দ্বিগুণ লম্বা হয়)। লক্ষ্য সংখ্যা N পৌঁছাতে যতগুলো ধাপ লাগে, সেটাই log₂N।"
      takeaway={`2ˣ = ${N} ⇔ x = log₂${N} ≈ ${lg.toFixed(3)}। ${Number.isInteger(lg) ? `ঠিক ${lg} বার দ্বিগুণ করলেই ${N}।` : 'লক্ষ্য দুটি পূর্ণ ধাপের মাঝে পড়েছে — তাই লগারিদম একটি ভগ্নাংশ।'} সাধারণভাবে aˣ = N হলে x = logₐN।`}
      controls={<Slider label="লক্ষ্য সংখ্যা N" value={N} min={2} max={128} onChange={setN} />}
      readouts={<Readout label={`log₂${N}`} value={lg.toFixed(3)} />}
    >
      {(t, P) => {
        const steps = 7;
        const shown = Math.min(steps + 1, Math.floor(t / 0.8) + 1);
        const H = (v) => (v / 128) * 250;
        const x = (i) => 60 + i * 66;
        return (
          <g>
            <line x1={40} y1={300} x2={620} y2={300} stroke={P.line} strokeWidth={2} />
            <line x1={40} y1={300 - H(N)} x2={620} y2={300 - H(N)} stroke={P.rose} strokeWidth={2.5} strokeDasharray="7 5" />
            <Label x={616} y={300 - H(N) - 8} P={P} size={13} anchor="end" weight={700} color={P.rose}>
              N = {N}
            </Label>
            {Array.from({ length: shown }, (_, i) => {
              const v = 2 ** i;
              const reached = v >= N;
              return (
                <g key={i}>
                  <rect x={x(i) - 20} y={300 - H(v)} width={40} height={Math.max(2, H(v))} rx={5} fill={reached ? P.amber : P.emerald} opacity={0.85} />
                  <Label x={x(i)} y={300 - H(v) - 8} P={P} size={13} weight={700}>
                    {v}
                  </Label>
                  <Label x={x(i)} y={320} P={P} size={12} color={P.muted}>
                    2{sup(i)}
                  </Label>
                  {i > 0 && (
                    <Label x={x(i) - 33} y={286 - H(2 ** (i - 1))} P={P} size={11} color={P.sky}>
                      ×2
                    </Label>
                  )}
                </g>
              );
            })}
            <Label x={60} y={36} P={P} size={14} anchor="start" color={P.muted}>
              ধাপ সংখ্যা (সূচক) = লগারিদম
            </Label>
          </g>
        );
      }}
    </AnimStage>
  );
}

export default function MathAnim4({ theme }) {
  return (
    <AnimList>
      <IndexLaws theme={theme} />
      <LogDoubling theme={theme} />
    </AnimList>
  );
}
