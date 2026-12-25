import React, { useState } from 'react';
import { AnimStage, AnimList, Slider, Segmented, Label, seg, easeInOut, lerp } from '../kit.jsx';

function RatioSplit({ theme }) {
  const [mode, setMode] = useState('split');
  const [a, setA] = useState(2);
  const [b, setB] = useState(3);
  const [c, setC] = useState(1);
  const [total, setTotal] = useState(1200);
  const parts = a + b + c;
  const unit = total / parts;
  const colors = (P) => [P.emerald, P.sky, P.amber];
  if (mode === 'prop') {
    // a:b = c:d with d computed (scale 2)
    const k = 2;
    return (
      <AnimStage
        theme={theme}
        resetKey={`p-${a}-${b}`}
        staticT={5}
        title="সমানুপাত: a : b = c : d ⇔ ad = bc"
        desc="a : b অনুপাতকে k = 2 দিয়ে গুণ করে c : d পাই। নিচে a × d এবং b × c দুটি আয়তক্ষেত্র — তাদের ক্ষেত্রফল সবসময় সমান। এটাই আড়গুণন (বজ্রগুণন)।"
        takeaway={`${a} : ${b} = ${a * k} : ${b * k}। আড়গুণন: ${a} × ${b * k} = ${b} × ${a * k} = ${a * b * k}। চতুর্থ সমানুপাতী d = bc/a।`}
        controls={
          <>
            <Segmented theme={theme} label="ধারণা" value={mode} onChange={setMode} options={[{ value: 'split', label: 'অনুপাতে ভাগ' }, { value: 'prop', label: 'সমানুপাত' }]} />
            <Slider label="a" value={a} min={1} max={5} onChange={setA} />
            <Slider label="b" value={b} min={1} max={5} onChange={setB} />
          </>
        }
      >
        {(t, P) => {
          const s = 18;
          const kk = easeInOut(seg(t, 1, 3));
          const x1 = 60;
          const x2 = 360;
          const y = 300;
          return (
            <g>
              <Label x={200} y={40} P={P} size={20} weight={700}>
                <tspan fill={P.emerald}>a = {a}</tspan>, <tspan fill={P.sky}>d = {b * k}</tspan>
              </Label>
              <Label x={470} y={40} P={P} size={20} weight={700}>
                <tspan fill={P.sky}>b = {b}</tspan>, <tspan fill={P.emerald}>c = {a * k}</tspan>
              </Label>
              <rect x={x1} y={y - b * k * s * kk} width={a * s} height={b * k * s * kk} fill={P.emerald} fillOpacity={0.3} stroke={P.emerald} strokeWidth={2} />
              <rect x={x2} y={y - a * k * s * kk} width={b * s} height={a * k * s * kk} fill={P.sky} fillOpacity={0.3} stroke={P.sky} strokeWidth={2} />
              {Array.from({ length: a }, (_, i) => Array.from({ length: Math.round(b * k * kk) }, (_, j) => <rect key={`l${i}-${j}`} x={x1 + i * s} y={y - (j + 1) * s} width={s} height={s} fill="none" stroke={P.emerald} strokeOpacity={0.4} />))}
              {Array.from({ length: b }, (_, i) => Array.from({ length: Math.round(a * k * kk) }, (_, j) => <rect key={`r${i}-${j}`} x={x2 + i * s} y={y - (j + 1) * s} width={s} height={s} fill="none" stroke={P.sky} strokeOpacity={0.4} />))}
              <Label x={x1 + (a * s) / 2} y={y + 22} P={P} size={14} weight={700}>a × d</Label>
              <Label x={x2 + (b * s) / 2} y={y + 22} P={P} size={14} weight={700}>b × c</Label>
              {kk >= 1 && (
                <>
                  <Label x={x1 + a * s + 16} y={y - (b * k * s) / 2} P={P} size={18} weight={700} anchor="start" color={P.emerald}>= {a * b * k}</Label>
                  <Label x={x2 + b * s + 16} y={y - (a * k * s) / 2} P={P} size={18} weight={700} anchor="start" color={P.sky}>= {a * b * k}</Label>
                </>
              )}
            </g>
          );
        }}
      </AnimStage>
    );
  }
  return (
    <AnimStage
      theme={theme}
      resetKey={`${a}-${b}-${c}-${total}`}
      staticT={6}
      title="মোট পরিমাণকে a : b : c অনুপাতে ভাগ করা"
      desc="প্রথমে মোট পরিমাণকে (a + b + c) টি সমান অংশে ভাগ করা হয়। তারপর প্রথম জন a অংশ, দ্বিতীয় জন b অংশ, তৃতীয় জন c অংশ পায়।"
      takeaway={`${total} টাকা ${a} : ${b} : ${c} অনুপাতে: মোট অংশ ${parts}, প্রতি অংশ ${unit.toFixed(unit % 1 ? 2 : 0)} টাকা ⇒ ${(a * unit).toFixed(0)}, ${(b * unit).toFixed(0)}, ${(c * unit).toFixed(0)} টাকা।`}
      controls={
        <>
          <Segmented theme={theme} label="ধারণা" value={mode} onChange={setMode} options={[{ value: 'split', label: 'অনুপাতে ভাগ' }, { value: 'prop', label: 'সমানুপাত' }]} />
          <Slider label="a" value={a} min={1} max={5} onChange={setA} />
          <Slider label="b" value={b} min={1} max={5} onChange={setB} />
          <Slider label="c" value={c} min={1} max={5} onChange={setC} />
          <Slider label="মোট (টাকা)" value={total} min={300} max={3000} step={150} onChange={setTotal} />
        </>
      }
    >
      {(t, P) => {
        const col = colors(P);
        const W = 540;
        const x0 = 50;
        const k1 = easeInOut(seg(t, 0.5, 1.8));
        const k2 = easeInOut(seg(t, 2.2, 3.8));
        const owners = [];
        [a, b, c].forEach((n, gi) => {
          for (let i = 0; i < n; i++) owners.push(gi);
        });
        const w = W / parts;
        const gap = 18;
        // grouped x positions
        let gx = x0;
        const gStart = [];
        [a, b, c].forEach((n, gi) => {
          gStart[gi] = gx;
          gx += n * w + gap;
        });
        const scaleG = W / (gx - gap - x0);
        const idxIn = [0, 0, 0];
        return (
          <g>
            <Label x={320} y={50} P={P} size={18} weight={700}>মোট {total} টাকা</Label>
            {owners.map((g, i) => {
              const j = idxIn[g]++;
              const xa = x0 + i * w;
              const xb = x0 + ((gStart[g] - x0) + j * w) * scaleG;
              const x = lerp(xa, xb, k2);
              const ww = lerp(w, w * scaleG, k2);
              return (
                <g key={i}>
                  <rect x={x + 1.5} y={110} width={ww - 3} height={70} rx={6} fill={k1 > 0.5 ? col[g] : P.muted} fillOpacity={k1 > 0.5 ? 0.35 : 0.2} stroke={k1 > 0.5 ? col[g] : P.muted} strokeWidth={2} />
                  {k1 > 0.9 && w > 40 && (
                    <Label x={x + ww / 2} y={152} P={P} size={12} weight={700}>{Math.round(unit)}</Label>
                  )}
                </g>
              );
            })}
            {k2 >= 1 &&
              [a, b, c].map((n, g) => {
                const xs = x0 + (gStart[g] - x0) * scaleG;
                const wd = n * w * scaleG;
                return (
                  <g key={g}>
                    <path d={`M${xs + 2} 196 v8 h${wd - 4} v-8`} fill="none" stroke={col[g]} strokeWidth={2} />
                    <Label x={xs + wd / 2} y={228} P={P} size={14} weight={700} color={col[g]}>{['প্রথম', 'দ্বিতীয়', 'তৃতীয়'][g]}: {n} অংশ</Label>
                    <Label x={xs + wd / 2} y={252} P={P} size={16} weight={700}>{Math.round(n * unit)} টাকা</Label>
                  </g>
                );
              })}
            <Label x={320} y={310} P={P} size={14} color={P.muted}>
              প্রতি অংশ = {total} ÷ ({a} + {b} + {c}) = {total} ÷ {parts} = {unit.toFixed(unit % 1 ? 2 : 0)}
            </Label>
          </g>
        );
      }}
    </AnimStage>
  );
}

export default function MathAnim11({ theme }) {
  return (
    <AnimList>
      <RatioSplit theme={theme} />
    </AnimList>
  );
}
