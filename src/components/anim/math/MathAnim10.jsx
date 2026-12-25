import React, { useState } from 'react';
import { AnimStage, AnimList, Slider, Segmented, Label, Readout } from '../kit.jsx';

const SC = 4; // px per metre

function Person({ x, y, P }) {
  return (
    <g>
      <circle cx={x} cy={y - 34} r={6} fill={P.ink} />
      <line x1={x} y1={y - 28} x2={x} y2={y - 12} stroke={P.ink} strokeWidth={3} strokeLinecap="round" />
      <line x1={x} y1={y - 12} x2={x - 6} y2={y} stroke={P.ink} strokeWidth={3} strokeLinecap="round" />
      <line x1={x} y1={y - 12} x2={x + 6} y2={y} stroke={P.ink} strokeWidth={3} strokeLinecap="round" />
      <line x1={x} y1={y - 24} x2={x + 7} y2={y - 30} stroke={P.ink} strokeWidth={3} strokeLinecap="round" />
    </g>
  );
}

function Elevation({ theme }) {
  const [mode, setMode] = useState('elev');
  const [H, setH] = useState(40);
  const G = 305;
  const towerX = 520;
  return (
    <AnimStage
      theme={theme}
      resetKey={`${mode}-${H}`}
      staticT={0}
      title={mode === 'elev' ? 'ঊর্ধ্বকোণ: কাছে গেলে কোণ বাড়ে' : 'অবনতি কোণ: ছাদ থেকে নিচের গাড়ি দেখা'}
      desc={mode === 'elev' ? 'একজন পর্যবেক্ষক মিনারের দিকে হাঁটছে। তার চোখ থেকে মিনারের চূড়ায় দৃষ্টিরেখা আর ভূমির সমান্তরাল রেখার মাঝের কোণটি ঊর্ধ্বকোণ। দূরত্ব কমলে কোণ বড় হয়, কিন্তু tan θ × দূরত্ব সবসময় উচ্চতার সমান।' : 'ছাদের ওপর দাঁড়িয়ে আনুভূমিক রেখা থেকে নিচের দিকে গাড়ি দেখার কোণটি অবনতি কোণ। একান্তর কোণ হওয়ায় গাড়ি থেকে ছাদের ঊর্ধ্বকোণও একই।'}
      takeaway={`উচ্চতা = দূরত্ব × tan θ। উচ্চতা ${H} মি. হলে, দূরত্ব ${(H / Math.tan(Math.PI / 6)).toFixed(1)} মি.-এ কোণ 30°, ${H} মি.-এ 45°, ${(H / Math.tan(Math.PI / 3)).toFixed(1)} মি.-এ 60°।`}
      controls={
        <>
          <Segmented
            theme={theme}
            label="কোণ"
            value={mode}
            onChange={setMode}
            options={[
              { value: 'elev', label: 'ঊর্ধ্বকোণ' },
              { value: 'dep', label: 'অবনতি কোণ' },
            ]}
          />
          <Slider label="উচ্চতা" value={H} min={20} max={60} unit=" মি." onChange={setH} />
        </>
      }
    >
      {(t, P) => {
        const u = (Math.sin(t * 0.45 - Math.PI / 2) + 1) / 2; // 0..1
        const dist = 12 + u * 98; // metres
        const th = Math.atan(H / dist);
        const deg = (th * 180) / Math.PI;
        const topY = G - H * SC;
        const px = towerX - dist * SC;
        if (mode === 'elev') {
          return (
            <g>
              <line x1={0} y1={G} x2={640} y2={G} stroke={P.muted} strokeWidth={2} />
              <rect x={towerX} y={topY} width={34} height={H * SC} fill={P.sky} fillOpacity={0.3} stroke={P.sky} strokeWidth={2} />
              <path d={`M${towerX - 6} ${topY} L${towerX + 17} ${topY - 22} L${towerX + 40} ${topY} Z`} fill={P.sky} />
              <Person x={px} y={G} P={P} />
              <line x1={px} y1={G} x2={towerX} y2={topY} stroke={P.amber} strokeWidth={2.5} />
              <line x1={px} y1={G} x2={towerX} y2={G} stroke={P.rose} strokeWidth={3} />
              <path d={`M${px + 46} ${G} A46 46 0 0 0 ${px + 46 * Math.cos(th)} ${G - 46 * Math.sin(th)}`} fill="none" stroke={P.amber} strokeWidth={3} />
              <Label x={px + 64 * Math.cos(th / 2) + 14} y={G - 64 * Math.sin(th / 2) + 4} P={P} size={14} weight={700} color={P.amber} anchor="start">{deg.toFixed(1)}°</Label>
              <Label x={(px + towerX) / 2} y={G + 22} P={P} size={13} weight={700} color={P.rose}>দূরত্ব {dist.toFixed(1)} মি.</Label>
              <Label x={towerX + 42} y={(G + topY) / 2} P={P} size={13} weight={700} color={P.sky} anchor="start">{H} মি.</Label>
              <rect x={20} y={18} width={300} height={36} rx={10} fill={P.panel} stroke={P.line} />
              <Label x={170} y={42} P={P} size={14} weight={700}>{dist.toFixed(1)} × tan {deg.toFixed(1)}° = {(dist * Math.tan(th)).toFixed(1)} মি.</Label>
            </g>
          );
        }
        // depression: building at left, car moving on ground
        const bx = 60;
        const carX = bx + 40 + dist * SC * 0.95;
        const cx = Math.min(600, carX);
        const d2 = (cx - bx - 34) / SC;
        const th2 = Math.atan(H / d2);
        const deg2 = (th2 * 180) / Math.PI;
        return (
          <g>
            <line x1={0} y1={G} x2={640} y2={G} stroke={P.muted} strokeWidth={2} />
            <rect x={bx} y={topY} width={34} height={H * SC} fill={P.emerald} fillOpacity={0.25} stroke={P.emerald} strokeWidth={2} />
            <Person x={bx + 26} y={topY} P={P} />
            <line x1={bx + 34} y1={topY} x2={640} y2={topY} stroke={P.muted} strokeWidth={1.5} strokeDasharray="6 5" />
            <line x1={bx + 34} y1={topY} x2={cx} y2={G} stroke={P.amber} strokeWidth={2.5} />
            <path d={`M${bx + 34 + 50} ${topY} A50 50 0 0 1 ${bx + 34 + 50 * Math.cos(th2)} ${topY + 50 * Math.sin(th2)}`} fill="none" stroke={P.rose} strokeWidth={3} />
            <Label x={bx + 34 + 70} y={topY + 22} P={P} size={13} weight={700} color={P.rose} anchor="start">অবনতি {deg2.toFixed(1)}°</Label>
            <path d={`M${cx - 44} ${G} A44 44 0 0 0 ${cx - 44 * Math.cos(th2)} ${G - 44 * Math.sin(th2)}`} fill="none" stroke={P.amber} strokeWidth={3} />
            <Label x={cx - 60} y={G - 14} P={P} size={13} weight={700} color={P.amber} anchor="end">ঊর্ধ্ব {deg2.toFixed(1)}°</Label>
            <g transform={`translate(${cx} ${G})`}>
              <rect x={-6} y={-16} width={34} height={12} rx={4} fill={P.amber} />
              <rect x={2} y={-24} width={18} height={9} rx={3} fill={P.amber} opacity={0.8} />
              <circle cx={2} cy={-3} r={4} fill={P.ink} />
              <circle cx={22} cy={-3} r={4} fill={P.ink} />
            </g>
            <Label x={(bx + 34 + cx) / 2} y={G + 22} P={P} size={13} weight={700} color={P.muted}>দূরত্ব = {H} ÷ tan {deg2.toFixed(1)}° = {d2.toFixed(1)} মি.</Label>
          </g>
        );
      }}
    </AnimStage>
  );
}

export default function MathAnim10({ theme }) {
  return (
    <AnimList>
      <Elevation theme={theme} />
    </AnimList>
  );
}
