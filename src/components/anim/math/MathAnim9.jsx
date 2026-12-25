import React, { useState } from 'react';
import { AnimStage, AnimList, Slider, Segmented, Label, Readout, seg, easeInOut, lerp } from '../kit.jsx';

function RatioConstant({ theme }) {
  const [deg, setDeg] = useState(35);
  const th = (deg * Math.PI) / 180;
  return (
    <AnimStage
      theme={theme}
      resetKey={deg}
      staticT={2}
      title="কোণ একই থাকলে অনুপাত একই — ত্রিভুজ যত বড়ই হোক"
      desc="সমকোণী ত্রিভুজটি বড়-ছোট হচ্ছে কিন্তু কোণ θ বদলাচ্ছে না। বাহুগুলোর দৈর্ঘ্য বদলায়, অথচ লম্ব/অতিভুজ, ভূমি/অতিভুজ ও লম্ব/ভূমি অনুপাত স্থির — এগুলোই sin, cos, tan।"
      takeaway={`θ = ${deg}° হলে sin θ = ${Math.sin(th).toFixed(3)}, cos θ = ${Math.cos(th).toFixed(3)}, tan θ = ${Math.tan(th).toFixed(3)}। অনুপাত কেবল কোণের ওপর নির্ভর করে, ত্রিভুজের আকারের ওপর নয় (সদৃশ ত্রিভুজ)।`}
      controls={<Slider label="কোণ θ" value={deg} min={10} max={75} unit="°" onChange={setDeg} />}
      readouts={
        <>
          <Readout label="sin θ" value={Math.sin(th).toFixed(3)} />
          <Readout label="cos θ" value={Math.cos(th).toFixed(3)} tone="sky" />
          <Readout label="tan θ" value={Math.tan(th).toFixed(3)} tone="amber" />
        </>
      }
    >
      {(t, P) => {
        const k = 0.55 + 0.45 * ((Math.sin(t * 0.8) + 1) / 2);
        const maxBase = Math.min(330, 270 / Math.tan(th));
        const base = maxBase * k;
        const h = base * Math.tan(th);
        const hyp = Math.hypot(base, h);
        const A = [40, 305];
        const B = [40 + base, 305];
        const C = [40 + base, 305 - h];
        const u = 300 / maxBase; // units: present lengths as cm with scale
        const L = (px) => ((px / maxBase) * 10).toFixed(1);
        return (
          <g>
            <path d={`M${A[0]} ${A[1]} L${B[0]} ${B[1]} L${C[0]} ${C[1]} Z`} fill={P.panel} stroke={P.ink} strokeWidth={2} />
            <line x1={A[0]} y1={A[1]} x2={B[0]} y2={B[1]} stroke={P.sky} strokeWidth={4} />
            <line x1={B[0]} y1={B[1]} x2={C[0]} y2={C[1]} stroke={P.emerald} strokeWidth={4} />
            <line x1={A[0]} y1={A[1]} x2={C[0]} y2={C[1]} stroke={P.rose} strokeWidth={4} />
            <path d={`M${B[0] - 14} ${B[1]} v-14 h14`} fill="none" stroke={P.ink} strokeWidth={1.5} />
            <path d={`M${A[0] + 38} ${A[1]} A38 38 0 0 0 ${A[0] + 38 * Math.cos(th)} ${A[1] - 38 * Math.sin(th)}`} fill="none" stroke={P.amber} strokeWidth={2.5} />
            <Label x={A[0] + 54 * Math.cos(th / 2)} y={A[1] - 54 * Math.sin(th / 2) + 5} P={P} size={14} weight={700} color={P.amber}>θ</Label>
            <Label x={(A[0] + B[0]) / 2} y={A[1] + 22} P={P} size={13} weight={700} color={P.sky}>ভূমি {L(base)}</Label>
            <Label x={B[0] + 8} y={(B[1] + C[1]) / 2} P={P} size={13} weight={700} color={P.emerald} anchor="start">লম্ব {L(h)}</Label>
            <Label x={(A[0] + C[0]) / 2 - 16} y={(A[1] + C[1]) / 2 - 10} P={P} size={13} weight={700} color={P.rose} anchor="end">অতিভুজ {L(hyp)}</Label>
            <rect x={430} y={40} width={196} height={150} rx={14} fill={P.panel} stroke={P.line} />
            <Label x={446} y={74} P={P} size={14} anchor="start"><tspan fill={P.emerald}>{L(h)}</tspan> ÷ <tspan fill={P.rose}>{L(hyp)}</tspan> = {Math.sin(th).toFixed(2)}</Label>
            <Label x={446} y={112} P={P} size={14} anchor="start"><tspan fill={P.sky}>{L(base)}</tspan> ÷ <tspan fill={P.rose}>{L(hyp)}</tspan> = {Math.cos(th).toFixed(2)}</Label>
            <Label x={446} y={150} P={P} size={14} anchor="start"><tspan fill={P.emerald}>{L(h)}</tspan> ÷ <tspan fill={P.sky}>{L(base)}</tspan> = {Math.tan(th).toFixed(2)}</Label>
            <Label x={528} y={214} P={P} size={12} color={P.muted}>sin · cos · tan</Label>
            {void u}
          </g>
        );
      }}
    </AnimStage>
  );
}

function SpecialAngles({ theme }) {
  const [mode, setMode] = useState('3060');
  return (
    <AnimStage
      theme={theme}
      resetKey={mode}
      staticT={5}
      title="বিশেষ কোণের মান কোথা থেকে আসে?"
      desc={mode === '3060' ? 'বাহু 2 এককের একটি সমবাহু ত্রিভুজকে মাঝখান দিয়ে কাটলে 30°-60°-90° ত্রিভুজ পাই: ভূমি 1, অতিভুজ 2, লম্ব √3।' : 'বাহু 1 এককের একটি বর্গকে কর্ণ বরাবর কাটলে 45°-45°-90° ত্রিভুজ পাই: দুই বাহু 1, অতিভুজ √2।'}
      takeaway={mode === '3060' ? 'sin 30° = 1/2, cos 30° = √3/2, tan 30° = 1/√3; sin 60° = √3/2, cos 60° = 1/2, tan 60° = √3।' : 'sin 45° = cos 45° = 1/√2, tan 45° = 1। মুখস্থ না করে এই দুটি ছবি থেকে সব মান বের করা যায়।'}
      controls={
        <Segmented
          theme={theme}
          label="ত্রিভুজ"
          value={mode}
          onChange={setMode}
          options={[
            { value: '3060', label: '30° ও 60°' },
            { value: '45', label: '45°' },
          ]}
        />
      }
    >
      {(t, P) => {
        const k = easeInOut(seg(t, 0.6, 2.2));
        const k2 = easeInOut(seg(t, 2.4, 3.6));
        if (mode === '3060') {
          const s = 200;
          const A = [60, 300];
          const B = [60 + s, 300];
          const C = [60 + s / 2, 300 - (s * Math.sqrt(3)) / 2];
          const M = [60 + s / 2, 300];
          return (
            <g>
              <path d={`M${A[0]} ${A[1]} L${M[0]} ${M[1]} L${C[0]} ${C[1]} Z`} fill={P.emerald} fillOpacity={0.18} stroke={P.ink} strokeWidth={2.5} />
              <g transform={`translate(${lerp(0, 60, k2)} 0)`} opacity={1 - 0.6 * k2}>
                <path d={`M${M[0]} ${M[1]} L${B[0]} ${B[1]} L${C[0]} ${C[1]} Z`} fill={P.panel} stroke={P.ink} strokeWidth={2.5} />
              </g>
              <line x1={C[0]} y1={C[1]} x2={C[0]} y2={lerp(C[1], M[1], k)} stroke={P.amber} strokeWidth={3} strokeDasharray="6 4" />
              <Label x={(A[0] + C[0]) / 2 - 18} y={(A[1] + C[1]) / 2} P={P} size={16} weight={700} color={P.rose}>2</Label>
              <Label x={(A[0] + M[0]) / 2} y={A[1] + 24} P={P} size={16} weight={700} color={P.sky}>{k > 0.9 ? '1' : ''}</Label>
              <Label x={M[0] + 26} y={A[1] + 24} P={P} size={16} weight={700} color={P.muted}>{k > 0.9 ? '1' : '2'}</Label>
              {k > 0.9 && <Label x={C[0] - 22} y={(C[1] + M[1]) / 2} P={P} size={16} weight={700} color={P.emerald}>√3</Label>}
              <Label x={A[0] + 34} y={A[1] - 10} P={P} size={13} weight={700} color={P.amber}>60°</Label>
              {k > 0.9 && <Label x={C[0] - 12} y={C[1] + 40} P={P} size={13} weight={700} color={P.amber}>30°</Label>}
              {k > 0.9 && <path d={`M${M[0] - 12} ${M[1]} v-12 h12`} fill="none" stroke={P.ink} strokeWidth={1.5} />}
              <g opacity={k2}>
                <rect x={390} y={40} width={236} height={260} rx={14} fill={P.panel} stroke={P.line} />
                {[
                  ['', '30°', '60°'],
                  ['sin', '1/2', '√3/2'],
                  ['cos', '√3/2', '1/2'],
                  ['tan', '1/√3', '√3'],
                ].map((row, i) => (
                  <g key={i}>
                    {row.map((c, j) => (
                      <Label key={j} x={430 + j * 78} y={84 + i * 56} P={P} size={i === 0 || j === 0 ? 15 : 17} weight={700} color={i === 0 || j === 0 ? P.muted : P.ink}>{c}</Label>
                    ))}
                  </g>
                ))}
              </g>
            </g>
          );
        }
        const s = 210;
        const A = [70, 300];
        const B = [70 + s, 300];
        const C = [70 + s, 300 - s];
        const D = [70, 300 - s];
        return (
          <g>
            <path d={`M${A[0]} ${A[1]} L${B[0]} ${B[1]} L${C[0]} ${C[1]} Z`} fill={P.emerald} fillOpacity={0.18} stroke={P.ink} strokeWidth={2.5} />
            <g opacity={1 - 0.7 * k2}>
              <path d={`M${A[0]} ${A[1]} L${C[0]} ${C[1]} L${D[0]} ${D[1]} Z`} fill={P.panel} stroke={P.ink} strokeWidth={2.5} />
            </g>
            <line x1={A[0]} y1={A[1]} x2={lerp(A[0], C[0], k)} y2={lerp(A[1], C[1], k)} stroke={P.rose} strokeWidth={4} />
            <Label x={(A[0] + B[0]) / 2} y={A[1] + 24} P={P} size={16} weight={700} color={P.sky}>1</Label>
            <Label x={B[0] + 16} y={(B[1] + C[1]) / 2} P={P} size={16} weight={700} color={P.emerald}>1</Label>
            {k > 0.9 && <Label x={(A[0] + C[0]) / 2 - 16} y={(A[1] + C[1]) / 2 - 8} P={P} size={16} weight={700} color={P.rose}>√2</Label>}
            {k > 0.9 && <Label x={A[0] + 50} y={A[1] - 12} P={P} size={13} weight={700} color={P.amber}>45°</Label>}
            <path d={`M${B[0] - 14} ${B[1]} v-14 h14`} fill="none" stroke={P.ink} strokeWidth={1.5} />
            <g opacity={k2}>
              <rect x={400} y={70} width={220} height={190} rx={14} fill={P.panel} stroke={P.line} />
              <Label x={510} y={112} P={P} size={16} weight={700}>sin 45° = 1/√2</Label>
              <Label x={510} y={162} P={P} size={16} weight={700}>cos 45° = 1/√2</Label>
              <Label x={510} y={212} P={P} size={16} weight={700}>tan 45° = 1</Label>
            </g>
          </g>
        );
      }}
    </AnimStage>
  );
}

export default function MathAnim9({ theme }) {
  return (
    <AnimList>
      <RatioConstant theme={theme} />
      <SpecialAngles theme={theme} />
    </AnimList>
  );
}
