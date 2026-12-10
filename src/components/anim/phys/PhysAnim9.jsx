import React, { useState } from 'react';
import { AnimStage, AnimList, Slider, Segmented, Readout, Label } from '../kit.jsx';

const MEDIA = {
  water: { label: 'পানি', n: 1.33 },
  glass: { label: 'কাচ', n: 1.52 },
  diamond: { label: 'হীরা', n: 2.42 },
};
const D = Math.PI / 180;

function Refraction({ theme }) {
  const [med, setMed] = useState('glass');
  const [dir, setDir] = useState('in');
  const [deg, setDeg] = useState(35);
  const n = MEDIA[med].n;
  const n1 = dir === 'in' ? 1 : n;
  const n2 = dir === 'in' ? n : 1;
  const s = (n1 / n2) * Math.sin(deg * D);
  const tir = s > 1;
  const r = tir ? null : Math.asin(s) / D;
  const crit = Math.asin(1 / n) / D;
  return (
    <AnimStage
      theme={theme}
      resetKey={`${med}-${dir}`}
      staticT={2.5}
      title="আলোর প্রতিসরণ ও পূর্ণ অভ্যন্তরীণ প্রতিফলন"
      desc="আলোর বিন্দুগুলো সমান সময় পর পর ছাড়া হচ্ছে। ঘন মাধ্যমে আলো ধীরে চলে, তাই বিন্দুগুলো কাছাকাছি চলে আসে আর রশ্মি বেঁকে যায়।"
      takeaway={
        dir === 'in'
          ? 'হালকা থেকে ঘন মাধ্যমে গেলে আলো অভিলম্বের দিকে বাঁকে। স্নেলের সূত্র: n₁ sin i = n₂ sin r।'
          : `ঘন থেকে হালকা মাধ্যমে গেলে আলো অভিলম্ব থেকে দূরে সরে। আপতন কোণ সংকট কোণের (${crit.toFixed(1)}°) চেয়ে বড় হলে আলো আর বের হতে পারে না — পুরোটা ফিরে আসে। এটাই অপটিক্যাল ফাইবারের মূলনীতি।`
      }
      controls={
        <>
          <Segmented
            theme={theme}
            label="দ্বিতীয় মাধ্যম"
            value={med}
            onChange={setMed}
            options={Object.entries(MEDIA).map(([v, o]) => ({ value: v, label: `${o.label} (${o.n})` }))}
          />
          <Segmented
            theme={theme}
            label="আলো কোন দিকে যাচ্ছে?"
            value={dir}
            onChange={setDir}
            options={[
              { value: 'in', label: 'বাতাস → মাধ্যম' },
              { value: 'out', label: 'মাধ্যম → বাতাস' },
            ]}
          />
          <Slider label="আপতন কোণ (i)" value={deg} min={0} max={85} unit="°" onChange={setDeg} />
        </>
      }
      readouts={
        <>
          <Readout label="প্রতিসরণ কোণ r" value={tir ? 'নেই' : `${r.toFixed(1)}°`} tone="sky" />
          <Readout label="সংকট কোণ" value={`${crit.toFixed(1)}°`} tone="amber" />
          {tir && <Readout label="অবস্থা" value="পূর্ণ অভ্যন্তরীণ প্রতিফলন" tone="rose" />}
        </>
      }
    >
      {(t, P) => {
        const O = [320, 170];
        const L = 210;
        const a = deg * D;
        const S = [O[0] - Math.sin(a) * L, O[1] - Math.cos(a) * L];
        const reflEnd = [O[0] + Math.sin(a) * L, O[1] - Math.cos(a) * L];
        const refrEnd = tir ? null : [O[0] + Math.sin(r * D) * L, O[1] + Math.cos(r * D) * L];
        const topDense = dir === 'out';
        const v1 = 150 / n1;
        const v2 = tir ? v1 : 150 / n2;
        const end = tir ? reflEnd : refrEnd;
        const t1 = L / v1;
        const T = t1 + L / v2;
        const period = 0.42;
        const pulses = [];
        for (let k = 0; k < Math.ceil(T / period) + 1; k++) {
          const tau = (t + k * period) % T;
          let p;
          if (tau < t1) {
            const f = tau / t1;
            p = [S[0] + (O[0] - S[0]) * f, S[1] + (O[1] - S[1]) * f];
          } else {
            const f = (tau - t1) / (T - t1);
            p = [O[0] + (end[0] - O[0]) * f, O[1] + (end[1] - O[1]) * f];
          }
          pulses.push(<circle key={k} cx={p[0]} cy={p[1]} r={5} fill={P.orange} />);
        }
        return (
          <g>
            <rect x={0} y={topDense ? 0 : 170} width={640} height={170} fill={P.sky} opacity={P.dark ? 0.16 : 0.12 + (n - 1.3) * 0.05} />
            <line x1={0} y1={170} x2={640} y2={170} stroke={P.sky} strokeWidth={2} />
            <Label x={16} y={30} P={P} size={14} anchor="start" weight={700} color={P.muted}>
              {topDense ? `${MEDIA[med].label} (n = ${n})` : 'বাতাস (n = 1.00)'}
            </Label>
            <Label x={16} y={326} P={P} size={14} anchor="start" weight={700} color={P.muted}>
              {topDense ? 'বাতাস (n = 1.00)' : `${MEDIA[med].label} (n = ${n})`}
            </Label>
            <line x1={320} y1={20} x2={320} y2={320} stroke={P.muted} strokeDasharray="6 6" strokeWidth={1.5} />
            <line x1={S[0]} y1={S[1]} x2={O[0]} y2={O[1]} stroke={P.amber} strokeWidth={3} />
            {/* partial reflection (always a little, all of it on TIR) */}
            <line x1={O[0]} y1={O[1]} x2={reflEnd[0]} y2={reflEnd[1]} stroke={P.amber} strokeWidth={tir ? 3 : 1.5} opacity={tir ? 1 : 0.3} strokeDasharray={tir ? '' : '5 5'} />
            {!tir && <line x1={O[0]} y1={O[1]} x2={refrEnd[0]} y2={refrEnd[1]} stroke={P.amber} strokeWidth={3} />}
            {pulses}
            <path d={`M320 ${170 - 48} A 48 48 0 0 0 ${320 - Math.sin(a) * 48} ${170 - Math.cos(a) * 48}`} fill="none" stroke={P.rose} strokeWidth={2.5} />
            <Label x={Math.max(80, 320 - Math.tan(a) * 70 - 12)} y={104} P={P} size={15} anchor="end" weight={700} color={P.rose}>
              i = {deg}°
            </Label>
            {!tir && (
              <g>
                <path d={`M320 ${170 + 48} A 48 48 0 0 0 ${320 + Math.sin(r * D) * 48} ${170 + Math.cos(r * D) * 48}`} fill="none" stroke={P.emerald} strokeWidth={2.5} />
                <Label x={Math.min(520, 320 + Math.tan(r * D) * 82 + 12)} y={256} P={P} size={15} anchor="start" weight={700} color={P.emerald}>
                  r = {r.toFixed(1)}°
                </Label>
              </g>
            )}
            {tir && (
              <Label x={470} y={140} P={P} size={15} weight={700} color={P.rose}>
                পূর্ণ অভ্যন্তরীণ প্রতিফলন!
              </Label>
            )}
            <Label x={630} y={326} P={P} size={13} anchor="end" color={P.muted}>
              n₁ sin i = n₂ sin r
            </Label>
          </g>
        );
      }}
    </AnimStage>
  );
}

export default function PhysAnim9({ theme }) {
  return (
    <AnimList>
      <Refraction theme={theme} />
    </AnimList>
  );
}
