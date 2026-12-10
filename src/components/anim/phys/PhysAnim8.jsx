import React, { useState } from 'react';
import { AnimStage, AnimList, Slider, Segmented, Label } from '../kit.jsx';

function along(pts, d) {
  for (let i = 0; i < pts.length - 1; i++) {
    const [x1, y1] = pts[i];
    const [x2, y2] = pts[i + 1];
    const L = Math.hypot(x2 - x1, y2 - y1);
    if (d <= L) return [x1 + ((x2 - x1) * d) / L, y1 + ((y2 - y1) * d) / L];
    d -= L;
  }
  return null;
}
const plen = (pts) => pts.slice(1).reduce((s, p, i) => s + Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]), 0);

function Pulses({ pts, t, color, speed = 160, gap = 70 }) {
  const L = plen(pts);
  const out = [];
  for (let d = (t * speed) % gap; d < L; d += gap) {
    const p = along(pts, d);
    if (p) out.push(<circle key={d} cx={p[0]} cy={p[1]} r={4.5} fill={color} />);
  }
  return <g>{out}</g>;
}

function Ray({ pts, P, color, dash }) {
  return <polyline points={pts.map((p) => p.join(',')).join(' ')} fill="none" stroke={color} strokeWidth={2.5} strokeDasharray={dash} opacity={0.85} />;
}

function Reflection({ theme }) {
  const [mode, setMode] = useState('plane');
  const [deg, setDeg] = useState(40);
  return (
    <AnimStage
      theme={theme}
      resetKey={mode}
      staticT={2}
      title="আলোর প্রতিফলন: সমতল, অবতল ও উত্তল দর্পণ"
      desc="আলোর বিন্দুগুলো রশ্মির পথ ধরে চলে। সমতল দর্পণে আপতন কোণ বদলাও; অবতল দর্পণে সমান্তরাল রশ্মি ফোকাসে মেলে, উত্তল দর্পণে ছড়িয়ে যায়।"
      takeaway={
        mode === 'plane'
          ? 'প্রতিফলনের সূত্র: আপতন কোণ = প্রতিফলন কোণ (∠i = ∠r), এবং আপতিত রশ্মি, প্রতিফলিত রশ্মি ও অভিলম্ব একই সমতলে থাকে।'
          : mode === 'concave'
            ? 'অবতল দর্পণে প্রধান অক্ষের সমান্তরাল রশ্মি প্রতিফলনের পর প্রধান ফোকাস F-এ মিলিত হয় (সদ্বিম্ব)। ফোকাস দূরত্ব f = r/2।'
            : 'উত্তল দর্পণে সমান্তরাল রশ্মি প্রতিফলনের পর ছড়িয়ে যায়, যেন দর্পণের পেছনের F বিন্দু থেকে আসছে (অসদ্বিম্ব)। তাই গাড়ির সাইড-মিররে বড় এলাকা দেখা যায়।'
      }
      controls={
        <>
          <Segmented
            theme={theme}
            label="দর্পণ"
            value={mode}
            onChange={setMode}
            options={[
              { value: 'plane', label: 'সমতল' },
              { value: 'concave', label: 'অবতল' },
              { value: 'convex', label: 'উত্তল' },
            ]}
          />
          {mode === 'plane' && <Slider label="আপতন কোণ (i)" value={deg} min={5} max={75} unit="°" onChange={setDeg} />}
        </>
      }
    >
      {(t, P) => {
        if (mode === 'plane') {
          const O = [320, 270];
          const a = (deg * Math.PI) / 180;
          const L = 230;
          const S = [O[0] - Math.sin(a) * L, O[1] - Math.cos(a) * L];
          const E = [O[0] + Math.sin(a) * L, O[1] - Math.cos(a) * L];
          const arc = (sign) => {
            const r = 52;
            const sx = O[0];
            const sy = O[1] - r;
            const ex = O[0] + sign * Math.sin(a) * r;
            const ey = O[1] - Math.cos(a) * r;
            return `M${sx} ${sy} A ${r} ${r} 0 0 ${sign > 0 ? 1 : 0} ${ex} ${ey}`;
          };
          return (
            <g>
              <rect x={110} y={270} width={420} height={10} fill={P.sky} opacity={0.5} />
              <line x1={110} y1={270} x2={530} y2={270} stroke={P.ink} strokeWidth={3} />
              {Array.from({ length: 21 }, (_, i) => (
                <line key={i} x1={112 + i * 20} y1={282} x2={100 + i * 20} y2={296} stroke={P.muted} strokeWidth={1.5} />
              ))}
              <line x1={320} y1={270} x2={320} y2={30} stroke={P.muted} strokeDasharray="6 6" strokeWidth={1.5} />
              <Label x={326} y={44} P={P} size={12} anchor="start" color={P.muted}>
                অভিলম্ব
              </Label>
              <Ray pts={[S, O]} P={P} color={P.amber} />
              <Ray pts={[O, E]} P={P} color={P.amber} />
              <Pulses pts={[S, O, E]} t={t} color={P.orange} />
              <path d={arc(-1)} fill="none" stroke={P.rose} strokeWidth={2.5} />
              <path d={arc(1)} fill="none" stroke={P.emerald} strokeWidth={2.5} />
              <Label x={O[0] - 30 - deg * 0.25} y={O[1] - 66} P={P} size={16} weight={700} color={P.rose} anchor="end">
                i = {deg}°
              </Label>
              <Label x={O[0] + 30 + deg * 0.25} y={O[1] - 66} P={P} size={16} weight={700} color={P.emerald} anchor="start">
                r = {deg}°
              </Label>
              <Label x={S[0]} y={S[1] - 10} P={P} size={13} color={P.muted}>
                আপতিত রশ্মি
              </Label>
              <Label x={E[0]} y={E[1] - 10} P={P} size={13} color={P.muted}>
                প্রতিফলিত রশ্মি
              </Label>
            </g>
          );
        }
        const concave = mode === 'concave';
        const cy = 170;
        const R = concave ? 300 : 280;
        const cx = concave ? 200 : 520;
        const vx = concave ? cx + R : cx - R;
        const F = concave ? cx + R / 2 : cx - R / 2;
        const hs = [-100, -55, -20, 20, 55, 100];
        const span = Math.asin(118 / R);
        const arcPath = concave
          ? `M${cx + R * Math.cos(-span)} ${cy + R * Math.sin(-span)} A ${R} ${R} 0 0 1 ${cx + R * Math.cos(span)} ${cy + R * Math.sin(span)}`
          : `M${cx - R * Math.cos(-span)} ${cy + R * Math.sin(-span)} A ${R} ${R} 0 0 0 ${cx - R * Math.cos(span)} ${cy + R * Math.sin(span)}`;
        return (
          <g>
            <line x1={10} y1={cy} x2={630} y2={cy} stroke={P.muted} strokeDasharray="6 6" strokeWidth={1.5} />
            <Label x={14} y={cy - 8} P={P} size={12} anchor="start" color={P.muted}>
              প্রধান অক্ষ
            </Label>
            <path d={arcPath} fill="none" stroke={P.ink} strokeWidth={4} />
            <path d={arcPath} fill="none" stroke={P.muted} strokeWidth={10} strokeDasharray="2 6" transform={`translate(${concave ? 8 : 8} 0)`} opacity={0.5} />
            {hs.map((h) => {
              const hitX = concave ? cx + Math.sqrt(R * R - h * h) : cx - Math.sqrt(R * R - h * h);
              const Pt = [hitX, cy + h];
              const nx = (Pt[0] - cx) / R;
              const ny = (Pt[1] - cy) / R;
              const dot = nx; // d = (1, 0)
              const rx = 1 - 2 * dot * nx;
              const ry = -2 * dot * ny;
              const len = concave ? 380 : 220;
              const end = [Pt[0] + rx * len, Pt[1] + ry * len];
              const start = [concave ? 20 : 20, cy + h];
              return (
                <g key={h}>
                  <Ray pts={[start, Pt, end]} P={P} color={P.amber} />
                  {!concave && <Ray pts={[Pt, [Pt[0] - rx * 200, Pt[1] - ry * 200]]} P={P} color={P.muted} dash="4 5" />}
                  <Pulses pts={[start, Pt, end]} t={t} color={P.orange} />
                </g>
              );
            })}
            <circle cx={F} cy={cy} r={6} fill={P.rose} />
            <Label x={F} y={cy + 26} P={P} size={16} weight={700} color={P.rose}>
              F
            </Label>
            {concave && (
              <g>
                <circle cx={cx} cy={cy} r={5} fill={P.ink} />
                <Label x={cx} y={cy + 26} P={P} size={15} weight={700}>
                  C
                </Label>
              </g>
            )}
            <circle cx={vx} cy={cy} r={4} fill={P.ink} />
            <Label x={vx + (concave ? 12 : -12)} y={cy - 10} P={P} size={13} anchor={concave ? 'start' : 'end'} color={P.muted}>
              P
            </Label>
            <Label x={320} y={326} P={P} size={13} color={P.muted}>
              {concave ? `f = r/2 — ফোকাসে রশ্মিগুলো সত্যি মিলিত হয়` : 'পেছনের ড্যাশ রেখাগুলো অসদ ফোকাস F-এ মিলিত মনে হয়'}
            </Label>
          </g>
        );
      }}
    </AnimStage>
  );
}

export default function PhysAnim8({ theme }) {
  return (
    <AnimList>
      <Reflection theme={theme} />
    </AnimList>
  );
}
