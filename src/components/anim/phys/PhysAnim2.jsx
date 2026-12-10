import React, { useState } from 'react';
import { AnimStage, AnimList, Slider, Readout, Label } from '../kit.jsx';

const RUN = 8;

function kin(u, a, t) {
  if (a < 0) {
    const tStop = -u / a;
    if (t > tStop) return { v: 0, s: u * tStop + 0.5 * a * tStop * tStop };
  }
  return { v: u + a * t, s: u * t + 0.5 * a * t * t };
}

function Graph({ x, y, w, h, P, fn, tNow, max, label, unit, color, area }) {
  const pts = [];
  const n = 60;
  for (let i = 0; i <= n; i++) {
    const tt = (i / n) * Math.min(tNow, RUN);
    pts.push(`${x + (tt / RUN) * w},${y + h - (fn(tt) / max) * h}`);
  }
  const cx = x + (Math.min(tNow, RUN) / RUN) * w;
  const cy = y + h - (fn(Math.min(tNow, RUN)) / max) * h;
  return (
    <g>
      <line x1={x} y1={y + h} x2={x + w} y2={y + h} stroke={P.line} strokeWidth={2} />
      <line x1={x} y1={y + h} x2={x} y2={y - 4} stroke={P.line} strokeWidth={2} />
      {[2, 4, 6, 8].map((s) => (
        <Label key={s} x={x + (s / RUN) * w} y={y + h + 16} P={P} size={11} color={P.muted}>
          {s}
        </Label>
      ))}
      <Label x={x + 4} y={y - 10} P={P} size={13} anchor="start" weight={700} color={color}>
        {label}
      </Label>
      <Label x={x + w} y={y - 10} P={P} size={11} anchor="end" color={P.muted}>
        সর্বোচ্চ {max.toFixed(0)} {unit}
      </Label>
      {area && <polygon points={`${x},${y + h} ${pts.join(' ')} ${cx},${y + h}`} fill={color} opacity={0.15} />}
      <polyline points={pts.join(' ')} fill="none" stroke={color} strokeWidth={3} strokeLinejoin="round" />
      <line x1={cx} y1={y} x2={cx} y2={y + h} stroke={P.muted} strokeDasharray="3 4" />
      <circle cx={cx} cy={cy} r={6} fill={color} />
    </g>
  );
}

function MotionCar({ theme }) {
  const [u, setU] = useState(4);
  const [a, setA] = useState(2);
  const vMax = Math.max(5, kin(u, a, a > 0 ? RUN : 0).v);
  const sMax = Math.max(10, kin(u, a, RUN).s);
  return (
    <AnimStage
      theme={theme}
      resetKey={`${u}-${a}`}
      staticT={5}
      title="সুষম ত্বরণে গাড়ির গতি: রাস্তায় যা দেখি, লেখচিত্রে তা-ই আঁকা হয়"
      desc="আদিবেগ (u) আর ত্বরণ (a) ঠিক করো। গাড়ি চলার সাথে সাথে নিচে বেগ-সময় ও দূরত্ব-সময় লেখচিত্র তৈরি হবে। পথের খুঁটিগুলো প্রতি ১০ মিটার পর পর।"
      takeaway="v = u + at বলে বেগ-সময় লেখচিত্র একটি সরলরেখা — এর ঢাল হলো ত্বরণ, আর রেখার নিচের ক্ষেত্রফল হলো অতিক্রান্ত দূরত্ব। s = ut + ½at² বলে দূরত্ব-সময় লেখচিত্র বাঁকা (পরাবৃত্ত)।"
      controls={
        <>
          <Slider label="আদিবেগ (u)" value={u} min={0} max={20} unit=" m/s" onChange={setU} />
          <Slider label="ত্বরণ (a)" value={a} min={-3} max={4} step={0.5} unit=" m/s²" onChange={setA} />
        </>
      }
      readouts={
        <>
          <Readout label="৮ s পরে বেগ" value={`${kin(u, a, RUN).v.toFixed(1)} m/s`} />
          <Readout label="৮ s-এ দূরত্ব" value={`${kin(u, a, RUN).s.toFixed(1)} m`} tone="sky" />
          {a < 0 && u > 0 && <Readout label="থামবে" value={`${(-u / a).toFixed(1)} s-এ`} tone="rose" />}
        </>
      }
    >
      {(time, P) => {
        const t = Math.min(time % (RUN + 2.5), RUN);
        const { v, s } = kin(u, a, t);
        const pxm = 9; // pixels per metre on the road
        const carX = 150;
        return (
          <g>
            {/* road */}
            <rect x={0} y={60} width={640} height={70} fill={P.dark ? '#1f2937' : '#d4d4d8'} />
            {Array.from({ length: 16 }, (_, i) => {
              const off = (((-s * pxm) % 60) + 60) % 60;
              return <rect key={i} x={i * 60 + off - 60} y={93} width={32} height={4} fill={P.white} opacity={0.8} />;
            })}
            {/* distance posts every 10 m */}
            {Array.from({ length: 12 }, (_, i) => {
              const m = Math.floor(s / 10) * 10 + (i - 3) * 10;
              if (m < 0) return null;
              const x = carX + (m - s) * pxm;
              if (x < -20 || x > 660) return null;
              return (
                <g key={m}>
                  <line x1={x} y1={34} x2={x} y2={60} stroke={P.muted} strokeWidth={2} />
                  <Label x={x} y={28} P={P} size={12} color={P.muted}>
                    {m} m
                  </Label>
                </g>
              );
            })}
            {/* speed lines */}
            {v > 1 &&
              [0, 1, 2].map((i) => (
                <line key={i} x1={carX - 60 - i * 6} y1={82 + i * 10} x2={carX - 60 - Math.min(60, v * 3) - i * 6} y2={82 + i * 10} stroke={P.muted} strokeWidth={2} strokeLinecap="round" opacity={0.6} />
              ))}
            {/* car */}
            <g transform={`translate(${carX - 50} 74)`}>
              <path d="M6 30 Q6 18 18 16 L32 4 Q36 0 44 0 H70 Q78 0 84 6 L96 16 Q104 18 104 28 V34 H6 Z" fill={P.rose} />
              <path d="M36 6 H54 V16 H26 Z M60 6 H72 Q76 6 80 10 L86 16 H60 Z" fill={P.sky} opacity={0.7} />
              {[26, 84].map((wx) => (
                <g key={wx} transform={`rotate(${(s * 90) % 360} ${wx} 36)`}>
                  <circle cx={wx} cy={36} r={10} fill="#111827" />
                  <line x1={wx - 6} y1={36} x2={wx + 6} y2={36} stroke="#9ca3af" strokeWidth={2} />
                </g>
              ))}
            </g>
            <Label x={630} y={152} P={P} size={15} anchor="end" weight={700}>
              t = {t.toFixed(1)} s • v = {v.toFixed(1)} m/s • s = {s.toFixed(1)} m
            </Label>

            <Graph x={50} y={196} w={250} h={110} P={P} fn={(tt) => kin(u, a, tt).v} tNow={t} max={vMax} label="বেগ (v) – সময়" unit="m/s" color={P.emerald} area />
            <Graph x={360} y={196} w={250} h={110} P={P} fn={(tt) => kin(u, a, tt).s} tNow={t} max={sMax} label="দূরত্ব (s) – সময়" unit="m" color={P.blue} />
          </g>
        );
      }}
    </AnimStage>
  );
}

export default function PhysAnim2({ theme }) {
  return (
    <AnimList>
      <MotionCar theme={theme} />
    </AnimList>
  );
}
