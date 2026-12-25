import React, { useState } from 'react';
import { AnimStage, AnimList, Slider, Segmented, Label, Readout, seg, easeInOut, lerp } from '../kit.jsx';

function Staircase({ theme }) {
  const [a, setA] = useState(1);
  const [d, setD] = useState(1);
  const [n, setN] = useState(8);
  const terms = Array.from({ length: n }, (_, i) => a + i * d);
  const last = terms[n - 1];
  const S = (n * (a + last)) / 2;
  return (
    <AnimStage
      theme={theme}
      resetKey={`${a}-${d}-${n}`}
      staticT={6}
      title="গাউসের কৌশল: সমান্তর ধারার সমষ্টি"
      desc="প্রতিটি স্তম্ভ ধারার একটি পদ। ঠিক একই সিঁড়ির একটি কপি উল্টে বসালে একটি আয়তক্ষেত্র তৈরি হয় — যার প্রতিটি কলামের উচ্চতা (প্রথম পদ + শেষ পদ)। আয়তক্ষেত্রের অর্ধেকই ধারার সমষ্টি।"
      takeaway={`${n <= 4 ? terms.join(' + ') : `${terms.slice(0, 3).join(' + ')} + … + ${last}`}: আয়তক্ষেত্র = ${n} × (${a} + ${last}) = ${n * (a + last)}, অর্ধেক = ${S}। সূত্র: Sₙ = n/2 × (প্রথম পদ + শেষ পদ) = n/2 [2a + (n − 1)d]।`}
      controls={
        <>
          <Slider label="প্রথম পদ a" value={a} min={1} max={5} onChange={setA} />
          <Slider label="সাধারণ অন্তর d" value={d} min={1} max={3} onChange={setD} />
          <Slider label="পদসংখ্যা n" value={n} min={3} max={12} onChange={setN} />
        </>
      }
      readouts={<Readout label={`S${n}`} value={S} />}
    >
      {(t, P) => {
        const H = a + last;
        const u = Math.min(250 / H, 30);
        const w = Math.min(36, 380 / n);
        const x0 = 50;
        const yb = 300;
        const k = easeInOut(seg(t, 1.5, 3.5));
        const grow = (i) => easeInOut(seg(t, i * 0.1, i * 0.1 + 0.6));
        return (
          <g>
            {terms.map((v, i) => (
              <g key={`o${i}`}>
                <rect x={x0 + i * w + 1} y={yb - v * u * grow(i)} width={w - 2} height={v * u * grow(i)} fill={P.emerald} fillOpacity={0.45} stroke={P.emerald} strokeWidth={1.5} />
                {w > 22 && <Label x={x0 + i * w + w / 2} y={yb + 18} P={P} size={12} weight={700} color={P.emerald}>{v}</Label>}
              </g>
            ))}
            {terms.map((v, i) => {
              // copy: column i gets term (n-1-i), sitting on top of original column, flipped
              const tv = terms[n - 1 - i];
              const x = x0 + i * w;
              const yTop = lerp(yb - H * u - 70, yb - H * u, k);
              return (
                <g key={`c${i}`} opacity={seg(t, 1.1, 1.6)}>
                  <rect x={x + 1} y={yTop} width={w - 2} height={tv * u} fill={P.sky} fillOpacity={0.45} stroke={P.sky} strokeWidth={1.5} />
                  {w > 22 && k >= 1 && <Label x={x + w / 2} y={yTop + 16} P={P} size={11} weight={700} color={P.sky}>{tv}</Label>}
                </g>
              );
            })}
            {k >= 1 && (
              <g>
                <rect x={x0} y={yb - H * u} width={n * w} height={H * u} fill="none" stroke={P.amber} strokeWidth={3} />
                <Label x={x0 + n * w + 12} y={yb - (H * u) / 2} P={P} size={14} weight={700} color={P.amber} anchor="start">{a} + {last} = {H}</Label>
                <Label x={x0 + (n * w) / 2} y={yb - H * u - 12} P={P} size={14} weight={700} color={P.amber}>{n} টি কলাম</Label>
                <rect x={430} y={250} width={196} height={70} rx={12} fill={P.panel} stroke={P.line} />
                <Label x={528} y={278} P={P} size={14} weight={700}>2S = {n} × {H} = {n * H}</Label>
                <Label x={528} y={304} P={P} size={15} weight={700} color={P.emerald}>S = {S}</Label>
              </g>
            )}
          </g>
        );
      }}
    </AnimStage>
  );
}

function Geometric({ theme }) {
  const [r, setR] = useState(2);
  const [n, setN] = useState(6);
  const terms = Array.from({ length: n }, (_, i) => r ** i);
  const S = (r ** n - 1) / (r - 1);
  return (
    <AnimStage
      theme={theme}
      resetKey={`${r}-${n}`}
      staticT={5}
      title="গুণোত্তর ধারা: প্রতিটি পদ আগের পদের r গুণ"
      desc="প্রতি ধাপে আগের পদকে সাধারণ অনুপাত r দিয়ে গুণ করা হচ্ছে, তাই স্তম্ভগুলো খুব দ্রুত বড় হয়। সমষ্টির সূত্র S = a(rⁿ − 1)/(r − 1) সরাসরি মিলিয়ে দেখো।"
      takeaway={`1 + ${r} + ${r * r} + … (${n} পদ) = (${r}${'⁰¹²³⁴⁵⁶⁷⁸⁹'[n]} − 1)/(${r} − 1) = ${S}। ${r === 2 ? 'লক্ষ করো, সমষ্টি পরের পদের চেয়ে ঠিক 1 কম।' : 'পদগুলো বাড়ে খুব দ্রুত — একে সূচকীয় বৃদ্ধি বলে।'}`}
      controls={
        <>
          <Segmented theme={theme} label="সাধারণ অনুপাত r" value={r} onChange={setR} options={[2, 3].map((v) => ({ value: v, label: `r = ${v}` }))} />
          <Slider label="পদসংখ্যা n" value={n} min={2} max={r === 3 ? 6 : 8} onChange={setN} />
        </>
      }
      readouts={<Readout label={`S${n}`} value={S} tone="amber" />}
    >
      {(t, P) => {
        const maxV = terms[terms.length - 1];
        const u = 250 / maxV;
        const w = Math.min(60, 520 / n);
        return (
          <g>
            <Label x={60} y={40} P={P} size={15} weight={700} anchor="start" color={P.sky}>প্রতি ধাপে × {r}</Label>
            {terms.map((v, i) => {
              const g = easeInOut(seg(t, i * 0.45, i * 0.45 + 0.5));
              return (
                <g key={i}>
                  <rect x={60 + i * w + 4} y={300 - Math.max(2, v * u) * g} width={w - 8} height={Math.max(2, v * u) * g} rx={4} fill={P.amber} fillOpacity={0.5} stroke={P.amber} strokeWidth={1.5} />
                  <Label x={60 + i * w + w / 2} y={300 - Math.max(2, v * u) * g - 8} P={P} size={13} weight={700} opacity={g}>{v}</Label>
                  <Label x={60 + i * w + w / 2} y={320} P={P} size={11} color={P.muted}>পদ {i + 1}</Label>
                </g>
              );
            })}
          </g>
        );
      }}
    </AnimStage>
  );
}

export default function MathAnim13({ theme }) {
  return (
    <AnimList>
      <Staircase theme={theme} />
      <Geometric theme={theme} />
    </AnimList>
  );
}
