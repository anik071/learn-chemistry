import React, { useMemo } from 'react';
import { AnimStage, AnimList, Label, rng, seg } from '../kit.jsx';
import { CH11_FRACTIONS } from '../../../data/chapters/chapter11.js';

// tray heights from top (coolest) to bottom (hottest)
const TRAYS = [44, 82, 120, 158, 196, 234, 284];
const COLORS = ['#a5f3fc', '#fde68a', '#fcd34d', '#fbbf24', '#f59e0b', '#b45309', '#3f3f46'];
const COL = { x0: 230, x1: 350 };

function FractionalDistillation({ theme }) {
  const bubbles = useMemo(() => {
    const r = rng(23);
    return Array.from({ length: 34 }, () => ({ f: Math.floor(r() * 6), u: r(), x: r(), sp: 0.13 + r() * 0.06 }));
  }, []);
  return (
    <AnimStage
      theme={theme}
      staticT={3}
      title="পেট্রোলিয়ামের আংশিক পাতন: এক টাওয়ারে সাত রকম জ্বালানি"
      desc="প্রায় 400°C-এ উত্তপ্ত অপরিশোধিত তেলের বাষ্প টাওয়ার বেয়ে ওঠে। উপরে যত ওঠে, তত ঠান্ডা হয় — যার স্ফুটনাঙ্ক যত কম, সে তত উপরে গিয়ে তরল হয়।"
      takeaway="ভিন্ন ভিন্ন স্ফুটনাঙ্কের পার্থক্য কাজে লাগিয়েই আংশিক পাতন। ছোট শিকলের (C₁–C₄) হালকা অংশ সবার উপরে গ্যাস হিসেবে বের হয়, আর লম্বা শিকলের বিটুমিন নিচে রয়ে যায়।"
    >
      {(time, P) => {
        return (
          <g>
            <defs>
              <linearGradient id="tower" x1="0" y1="1" x2="0" y2="0">
                <stop offset="0%" stopColor="#ef4444" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.2" />
              </linearGradient>
            </defs>
            {/* furnace */}
            <rect x={40} y={248} width={110} height={60} rx={10} fill={P.panel} stroke={P.muted} strokeWidth={2.5} />
            {[0, 1, 2, 3].map((i) => {
              const h = 14 + Math.sin(time * 9 + i * 1.7) * 5;
              return <path key={i} d={`M${62 + i * 22} 300 q-8 -${h} 0 -${h + 12} q8 ${12} 0 ${h + 12} z`} fill={i % 2 ? P.orange : P.amber} />;
            })}
            <Label x={95} y={238} P={P} size={13} color={P.muted}>
              অপরিশোধিত তেল
            </Label>
            <path d="M150 276 H230" stroke={P.muted} strokeWidth={8} />
            {[0, 1, 2].map((i) => (
              <circle key={i} cx={150 + ((time * 50 + i * 27) % 80)} cy={276} r={3} fill={P.orange} />
            ))}

            {/* tower */}
            <rect x={COL.x0} y={24} width={COL.x1 - COL.x0} height={286} rx={16} fill="url(#tower)" stroke={P.muted} strokeWidth={3} />
            {TRAYS.slice(1, 6).map((y) => (
              <line key={y} x1={COL.x0 + 6} y1={y + 12} x2={COL.x1 - 6} y2={y + 12} stroke={P.muted} strokeWidth={2} strokeDasharray="10 6" />
            ))}
            <Label x={COL.x0 - 10} y={40} P={P} size={12} anchor="end" color={P.sky} weight={700}>
              ঠান্ডা ~20°C
            </Label>
            <Label x={COL.x0 - 10} y={250} P={P} size={12} anchor="end" color={P.rose} weight={700}>
              গরম ~350°C
            </Label>

            {/* rising vapour that condenses at its own tray */}
            {bubbles.map((b, i) => {
              const u = (b.u + time * b.sp) % 1;
              const top = TRAYS[b.f] + 6;
              const y = 290 - u * (290 - top);
              const x = COL.x0 + 14 + b.x * (COL.x1 - COL.x0 - 28) + Math.sin(time * 3 + i) * 3;
              const cond = seg(u, 0.85, 1);
              return <circle key={i} cx={x} cy={y} r={4.5 - cond * 1.5} fill={cond > 0 ? COLORS[b.f] : 'none'} stroke={COLORS[b.f]} strokeWidth={2} opacity={0.95} />;
            })}

            {/* outlets + labels */}
            {CH11_FRACTIONS.map((f, i) => {
              const y = TRAYS[i];
              const flow = (time * 0.6 + i * 0.13) % 1;
              return (
                <g key={f.name}>
                  <path d={`M${COL.x1} ${y} H${COL.x1 + 46}`} stroke={P.muted} strokeWidth={6} strokeLinecap="round" />
                  <circle cx={COL.x1 + 6 + flow * 40} cy={y} r={3.5} fill={COLORS[i]} stroke={P.muted} strokeWidth={0.6} />
                  <rect x={COL.x1 + 54} y={y - 15} width={10} height={30} rx={3} fill={COLORS[i]} />
                  <Label x={COL.x1 + 74} y={y - 1} P={P} size={14} anchor="start" weight={700}>
                    {f.name}
                  </Label>
                  <Label x={COL.x1 + 74} y={y + 15} P={P} size={12} anchor="start" color={P.muted} weight={500}>
                    {f.bp} • {f.c.split(' (')[0]}
                  </Label>
                </g>
              );
            })}
          </g>
        );
      }}
    </AnimStage>
  );
}

export default function ChemAnim11({ theme }) {
  return (
    <AnimList>
      <FractionalDistillation theme={theme} />
    </AnimList>
  );
}
