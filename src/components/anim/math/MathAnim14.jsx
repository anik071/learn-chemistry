import React, { useState } from 'react';
import { AnimStage, AnimList, Slider, Segmented, Label, Readout, seg, easeInOut, lerp } from '../kit.jsx';

function Similar({ theme }) {
  const [k, setK] = useState(2);
  const base = [
    [0, 0],
    [3, 0],
    [1, -2],
  ];
  const u = 34;
  return (
    <AnimStage
      theme={theme}
      resetKey={k}
      staticT={4}
      title="সদৃশ ত্রিভুজ: বাহু k গুণ হলে ক্ষেত্রফল k² গুণ"
      desc="ছোট ত্রিভুজটিকে A শীর্ষ থেকে k গুণ বড় করা হচ্ছে। কোণগুলো একই থাকে, প্রতিটি বাহু k গুণ হয়। ছোট ত্রিভুজের কপি দিয়ে বড়টি ভরাট করলে ঠিক k² টি লাগে।"
      takeaway={`k = ${k}: বাহুর অনুপাত ${k} : 1, পরিসীমার অনুপাত ${k} : 1, কিন্তু ক্ষেত্রফলের অনুপাত ${k * k} : 1। সদৃশ ত্রিভুজের ক্ষেত্রফলের অনুপাত অনুরূপ বাহুর বর্গের অনুপাতের সমান।`}
      controls={<Slider label="অনুপাত k" value={k} min={1} max={4} onChange={setK} />}
      readouts={<Readout label="ক্ষেত্রফলের অনুপাত" value={`${k * k} : 1`} tone="amber" />}
    >
      {(t, P) => {
        const g = easeInOut(seg(t, 0.4, 1.8));
        const kk = lerp(1, k, g);
        const s = Math.min(u, 280 / (3 * k));
        const O = [60, 300];
        const pts = (m) => base.map(([x, y]) => [O[0] + x * m * s, O[1] + y * m * s]);
        const small = pts(1);
        const big = pts(kk);
        const path = (p) => `M${p[0][0]} ${p[0][1]} L${p[1][0]} ${p[1][1]} L${p[2][0]} ${p[2][1]} Z`;
        // tiling copies: in big triangle of scale k, there are k² small triangles (k(k+1)/2 upright + k(k-1)/2 inverted)
        const fill = seg(t, 2, 3.4);
        const tiles = [];
        if (g >= 1) {
          const v1 = [3 * s, 0];
          const v2 = [1 * s, -2 * s];
          let idx = 0;
          for (let i = 0; i < k; i++) {
            for (let j = 0; i + j < k; j++) {
              const ox = O[0] + i * v1[0] + j * v2[0];
              const oy = O[1] + i * v1[1] + j * v2[1];
              tiles.push({ d: `M${ox} ${oy} l${v1[0]} ${v1[1]} l${v2[0] - v1[0]} ${v2[1] - v1[1]} Z`, idx: idx++, up: true });
              if (i + j < k - 1) {
                tiles.push({ d: `M${ox + v1[0]} ${oy + v1[1]} l${v2[0]} ${v2[1]} l${-v1[0]} ${-v1[1]} Z`, idx: idx++, up: false });
              }
            }
          }
        }
        const total = tiles.length;
        return (
          <g>
            <path d={path(big)} fill={P.sky} fillOpacity={0.12} stroke={P.sky} strokeWidth={3} strokeLinejoin="round" />
            {tiles.map((tl) => (
              <path key={tl.idx} d={tl.d} fill={tl.up ? P.emerald : P.amber} fillOpacity={tl.idx / total < fill ? 0.35 : 0} stroke={P.line} strokeWidth={1} />
            ))}
            <path d={path(small)} fill={P.emerald} fillOpacity={0.45} stroke={P.emerald} strokeWidth={3} strokeLinejoin="round" />
            <Label x={O[0] - 10} y={O[1] + 20} P={P} size={14} weight={700}>A</Label>
            <Label x={(big[0][0] + big[1][0]) / 2} y={O[1] + 22} P={P} size={13} weight={700} color={P.sky}>3 × {fmtK(kk)}</Label>
            <rect x={440} y={60} width={186} height={170} rx={14} fill={P.panel} stroke={P.line} />
            <Label x={533} y={94} P={P} size={14} color={P.muted}>বাহু</Label>
            <Label x={533} y={118} P={P} size={18} weight={700} color={P.sky}>× {fmtK(kk)}</Label>
            <Label x={533} y={156} P={P} size={14} color={P.muted}>ক্ষেত্রফল</Label>
            <Label x={533} y={182} P={P} size={18} weight={700} color={P.amber}>× {fmtK(kk * kk)}</Label>
            {g >= 1 && <Label x={533} y={214} P={P} size={12} color={P.muted}>ছোট ত্রিভুজ গুনে দেখো: {total}টি</Label>}
          </g>
        );
      }}
    </AnimStage>
  );
}
const fmtK = (v) => (Math.abs(v - Math.round(v)) < 0.01 ? String(Math.round(v)) : v.toFixed(1));

function Symmetry({ theme }) {
  const [n, setN] = useState(5);
  const [mode, setMode] = useState('rot');
  return (
    <AnimStage
      theme={theme}
      resetKey={`${n}-${mode}`}
      staticT={0.01}
      title={mode === 'rot' ? 'ঘূর্ণন প্রতিসমতা: কতবার নিজের সাথে মেলে?' : 'রৈখিক প্রতিসমতা: প্রতিসাম্য রেখা'}
      desc={mode === 'rot' ? `সুষম ${n}-ভুজটি কেন্দ্রের চারদিকে ঘুরছে। প্রতি ${360 / n}° ঘোরার পর এটি ঠিক আগের অবস্থানের (ধূসর) সাথে মিলে যায় — একটি পূর্ণ ঘূর্ণনে ${n} বার।` : `সুষম ${n}-ভুজের প্রতিটি প্রতিসাম্য রেখা বরাবর ভাঁজ করলে দুই অর্ধেক হুবহু মিলে যায়। রেখাগুলো একে একে দেখানো হচ্ছে।`}
      takeaway={`সুষম ${n}-ভুজের ঘূর্ণন প্রতিসমতার মাত্রা ${n} (ন্যূনতম কোণ ${360 / n}°) এবং প্রতিসাম্য রেখা ${n}টি।`}
      controls={
        <>
          <Segmented theme={theme} label="প্রতিসমতা" value={mode} onChange={setMode} options={[{ value: 'rot', label: 'ঘূর্ণন' }, { value: 'line', label: 'রৈখিক' }]} />
          <Slider label="বাহুর সংখ্যা n" value={n} min={3} max={8} onChange={setN} />
        </>
      }
    >
      {(t, P) => {
        const C = [230, 172];
        const R = 120;
        const poly = (rot) =>
          Array.from({ length: n }, (_, i) => {
            const a = -Math.PI / 2 + rot + (i * 2 * Math.PI) / n;
            return [C[0] + R * Math.cos(a), C[1] + R * Math.sin(a)];
          });
        const d = (p) => `M${p.map((q) => q.join(' ')).join(' L')} Z`;
        if (mode === 'rot') {
          const step = (2 * Math.PI) / n;
          const per = 1.6;
          const cyc = t / per;
          const whole = Math.floor(cyc);
          const frac = easeInOut(Math.min(1, (cyc - whole) / 0.65));
          const rot = (whole + frac) * step;
          const matched = frac >= 1;
          const m = whole + (matched ? 1 : 0);
          const count = m === 0 ? 0 : ((m - 1) % n) + 1;
          const p = poly(rot);
          return (
            <g>
              <path d={d(poly(0))} fill="none" stroke={P.muted} strokeWidth={2} strokeDasharray="6 5" />
              <path d={d(p)} fill={matched ? P.emerald : P.sky} fillOpacity={0.3} stroke={matched ? P.emerald : P.sky} strokeWidth={3} strokeLinejoin="round" />
              <circle cx={p[0][0]} cy={p[0][1]} r={7} fill={P.amber} />
              <circle cx={C[0]} cy={C[1]} r={4} fill={P.ink} />
              <rect x={420} y={90} width={200} height={140} rx={14} fill={P.panel} stroke={P.line} />
              <Label x={520} y={126} P={P} size={14} color={P.muted}>মিলেছে</Label>
              <Label x={520} y={168} P={P} size={34} weight={700} color={P.emerald}>{count} / {n}</Label>
              <Label x={520} y={206} P={P} size={13} color={P.muted}>প্রতি ধাপে {360 / n}°</Label>
            </g>
          );
        }
        const p = poly(0);
        const shown = Math.min(n, Math.floor(t / 0.9) + 1);
        return (
          <g>
            <path d={d(p)} fill={P.sky} fillOpacity={0.2} stroke={P.sky} strokeWidth={3} strokeLinejoin="round" />
            {Array.from({ length: shown }, (_, i) => {
              const a = -Math.PI / 2 + (i * Math.PI) / n;
              const L = R + 30;
              return <line key={i} x1={C[0] - L * Math.cos(a)} y1={C[1] - L * Math.sin(a)} x2={C[0] + L * Math.cos(a)} y2={C[1] + L * Math.sin(a)} stroke={i === shown - 1 ? P.rose : P.amber} strokeWidth={2.5} strokeDasharray="8 5" />;
            })}
            <rect x={420} y={90} width={200} height={120} rx={14} fill={P.panel} stroke={P.line} />
            <Label x={520} y={126} P={P} size={14} color={P.muted}>প্রতিসাম্য রেখা</Label>
            <Label x={520} y={176} P={P} size={34} weight={700} color={P.amber}>{shown}</Label>
          </g>
        );
      }}
    </AnimStage>
  );
}

export default function MathAnim14({ theme }) {
  return (
    <AnimList>
      <Similar theme={theme} />
      <Symmetry theme={theme} />
    </AnimList>
  );
}
