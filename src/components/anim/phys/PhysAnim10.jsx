import React, { useState } from 'react';
import { AnimStage, AnimList, Segmented, Label, seg, easeInOut } from '../kit.jsx';

function Charge({ x, y, sign, P, r = 8 }) {
  const c = sign > 0 ? P.rose : P.blue;
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={c} opacity={0.9} />
      <line x1={x - 4} y1={y} x2={x + 4} y2={y} stroke="#fff" strokeWidth={2} />
      {sign > 0 && <line x1={x} y1={y - 4} x2={x} y2={y + 4} stroke="#fff" strokeWidth={2} />}
    </g>
  );
}

function Electroscope({ theme }) {
  const [rod, setRod] = useState('neg');
  const rs = rod === 'neg' ? -1 : 1;
  const CYCLE = 8;
  return (
    <AnimStage
      theme={theme}
      resetKey={rod}
      staticT={3.5}
      title="আবেশে আধান: স্বর্ণপাত তড়িৎবীক্ষণ যন্ত্র"
      desc="চার্জিত দণ্ড না ছুঁয়ে শুধু কাছে আনো — ধাতব চাকতিতে বিপরীত আধান আর পাতে সমধর্মী আধান জমে, ফলে পাত দুটি একে অপরকে বিকর্ষণ করে ছড়িয়ে যায়।"
      takeaway={
        rod === 'neg'
          ? 'ঋণাত্মক (এবোনাইট) দণ্ড ইলেকট্রনকে বিকর্ষণ করে নিচে পাতে ঠেলে দেয় — চাকতি ধনাত্মক, পাত ঋণাত্মক। দণ্ড সরালে ইলেকট্রন ফিরে আসে, পাত আবার বুজে যায়। সমধর্মী আধান বিকর্ষণ করে, বিপরীতধর্মী আকর্ষণ করে।'
          : 'ধনাত্মক (কাচ) দণ্ড ইলেকট্রনকে উপরে চাকতিতে টেনে আনে — চাকতি ঋণাত্মক, পাত ধনাত্মক। দণ্ড সরালে আধান আবার সমানভাবে ছড়িয়ে যায়। সমধর্মী আধান বিকর্ষণ করে, বিপরীতধর্মী আকর্ষণ করে।'
      }
      controls={
        <Segmented
          theme={theme}
          label="কোন দণ্ড কাছে আনবে?"
          value={rod}
          onChange={setRod}
          options={[
            { value: 'neg', label: 'এবোনাইট + পশম (ঋণাত্মক)' },
            { value: 'pos', label: 'কাচ + সিল্ক (ধনাত্মক)' },
          ]}
        />
      }
    >
      {(time, P) => {
        const t = time % CYCLE;
        const close = easeInOut(seg(t, 0.4, 2.8)) * (1 - easeInOut(seg(t, 5.2, 7.2)));
        const rodTip = 70 + close * 170;
        const ang = (4 + close * 32) * (Math.PI / 180);
        const k = Math.round(close * 4);
        const pivot = [320, 214];
        const leafL = 70;
        const left = [pivot[0] - Math.sin(ang) * leafL, pivot[1] + Math.cos(ang) * leafL];
        const right = [pivot[0] + Math.sin(ang) * leafL, pivot[1] + Math.cos(ang) * leafL];
        return (
          <g>
            {/* glass jar */}
            <path d="M226 150 Q226 130 246 130 H394 Q414 130 414 150 V306 H226 Z" fill={P.glass} stroke={P.line} strokeWidth={2} />
            <rect x={300} y={120} width={40} height={14} rx={3} fill={P.muted} />
            {/* rod + knob */}
            <line x1={320} y1={92} x2={320} y2={pivot[1]} stroke="#a16207" strokeWidth={6} />
            <circle cx={320} cy={84} r={24} fill="#eab308" stroke="#a16207" strokeWidth={2} />
            {/* leaves */}
            <path d={`M${pivot[0]} ${pivot[1]} L${left[0] - 6} ${left[1]} L${left[0] + 6} ${left[1]} Z`} fill="#facc15" stroke="#ca8a04" />
            <path d={`M${pivot[0]} ${pivot[1]} L${right[0] - 6} ${right[1]} L${right[0] + 6} ${right[1]} Z`} fill="#facc15" stroke="#ca8a04" />
            {/* induced charges on the knob (opposite) and leaves (same as rod) */}
            {Array.from({ length: k }, (_, i) => (
              <Charge key={`k${i}`} x={302 + (i % 2) * 14} y={74 + Math.floor(i / 2) * 16} sign={-rs} P={P} r={6.5} />
            ))}
            {Array.from({ length: Math.ceil(k / 2) }, (_, i) => (
              <g key={`l${i}`}>
                <Charge x={pivot[0] + (left[0] - pivot[0]) * (0.55 + i * 0.3)} y={pivot[1] + (left[1] - pivot[1]) * (0.55 + i * 0.3)} sign={rs} P={P} r={6} />
                <Charge x={pivot[0] + (right[0] - pivot[0]) * (0.55 + i * 0.3)} y={pivot[1] + (right[1] - pivot[1]) * (0.55 + i * 0.3)} sign={rs} P={P} r={6} />
              </g>
            ))}
            {/* charged rod */}
            <g>
              <rect x={rodTip - 200} y={70} width={200} height={26} rx={13} fill={rod === 'neg' ? '#1f2937' : P.dark ? 'rgba(186,230,253,0.35)' : 'rgba(186,230,253,0.9)'} stroke={P.muted} strokeWidth={1.5} />
              {Array.from({ length: 5 }, (_, i) => (
                <Charge key={i} x={rodTip - 22 - i * 34} y={83} sign={rs} P={P} r={7} />
              ))}
            </g>
            {k > 0 && (
              <g>
                <Label x={470} y={90} P={P} size={14} anchor="start" weight={700} color={rs > 0 ? P.blue : P.rose}>
                  চাকতি: {rs > 0 ? 'ঋণাত্মক' : 'ধনাত্মক'}
                </Label>
                <Label x={470} y={262} P={P} size={14} anchor="start" weight={700} color={rs > 0 ? P.rose : P.blue}>
                  পাত: {rs > 0 ? 'ধনাত্মক' : 'ঋণাত্মক'} → বিকর্ষণ
                </Label>
              </g>
            )}
            <Label x={320} y={330} P={P} size={13} color={P.muted}>
              {close < 0.05 ? 'দণ্ড দূরে — পাত বোজা' : t < 5.2 ? 'দণ্ড কাছে — পাত ছড়িয়ে গেছে' : 'দণ্ড সরানো হচ্ছে — পাত বুজে আসছে'}
            </Label>
          </g>
        );
      }}
    </AnimStage>
  );
}

export default function PhysAnim10({ theme }) {
  return (
    <AnimList>
      <Electroscope theme={theme} />
    </AnimList>
  );
}
