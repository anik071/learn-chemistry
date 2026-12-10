import React, { useMemo } from 'react';
import { AnimStage, AnimList, Label, seg, lerp, rng, clamp } from '../kit.jsx';

// 25 mL 0.1 M HCl titrated with 0.1 M NaOH
function phAt(V) {
  const nH = 2.5 - 0.1 * V; // mmol
  const vol = 25 + V;
  if (Math.abs(nH) < 1e-4) return 7;
  if (nH > 0) return -Math.log10(nH / vol);
  return 14 + Math.log10(-nH / vol);
}

function Titration({ theme }) {
  const dots = useMemo(() => {
    const r = rng(3);
    // 4 × 3 grid inside the flask, lightly jittered so labels never overlap
    return Array.from({ length: 12 }, (_, i) => ({ x: (i % 4) / 3, y: Math.floor(i / 4) / 2, w: r() * 6.28 }));
  }, []);
  const CYCLE = 15;
  return (
    <AnimStage
      theme={theme}
      staticT={9}
      title="প্রশমন বিক্রিয়া: এসিডে ক্ষার ফোঁটা ফোঁটা মেশালে pH কীভাবে বদলায়?"
      desc="বুরেট থেকে 0.1 M NaOH ফোঁটা ফোঁটা 25 mL 0.1 M HCl-এ পড়ছে (সাথে ফেনলফথালিন নির্দেশক)। ডানে pH-এর লেখচিত্র তৈরি হচ্ছে।"
      takeaway="H⁺ + OH⁻ → H₂O। সমান মোল এসিড ও ক্ষার মিললে (25 mL-এ) দ্রবণ নিরপেক্ষ, pH 7 — এই বিন্দুর কাছে pH হঠাৎ লাফ দেয়। ফেনলফথালিন pH ৮.২-এর বেশি হলে গোলাপি হয়, তাই রং বদলেই প্রশমন বিন্দু বোঝা যায়।"
    >
      {(time, P) => {
        const t = time % CYCLE;
        const V = 50 * seg(t, 0.4, 12.5);
        const pH = phAt(V);
        const pink = clamp((pH - 8.2) / 1.8);
        const nH = Math.max(0, Math.round((12 * (2.5 - 0.1 * V)) / 2.5));
        const nOH = Math.max(0, Math.round((12 * (0.1 * V - 2.5)) / 2.5));
        const gx = (v) => 310 + (v / 50) * 300;
        const gy = (p) => 300 - (p / 14) * 262;
        const curve = Array.from({ length: Math.max(2, Math.floor(V * 4)) }, (_, i) => {
          const v = (i / (Math.max(2, Math.floor(V * 4)) - 1)) * V;
          return `${i ? 'L' : 'M'}${gx(v)} ${gy(phAt(v))}`;
        }).join(' ');
        const dropY = 152 + ((time * 2.6) % 1) * 80;
        return (
          <g>
            {/* burette */}
            <rect x={110} y={14} width={22} height={130} rx={4} fill={P.panel} stroke={P.muted} strokeWidth={2} />
            <rect x={113} y={20 + (V / 50) * 110} width={16} height={120 - (V / 50) * 110} fill={P.sky} opacity={0.35} />
            <path d="M115 144 L127 144 L123 156 L119 156 Z" fill={P.muted} />
            {V > 0 && V < 50 && <circle cx={121} cy={dropY} r={4} fill={P.sky} opacity={dropY < 228 ? 0.9 : 0} />}
            <Label x={146} y={36} P={P} size={13} anchor="start" color={P.muted}>
              NaOH
            </Label>

            {/* conical flask */}
            <path d="M104 172 V196 L52 296 Q48 308 62 308 H180 Q194 308 190 296 L138 196 V172" fill="none" stroke={P.muted} strokeWidth={3} />
            <path d="M85 232 L56 296 Q52 306 64 306 H178 Q190 306 186 296 L157 232 Z" fill={pink > 0 ? `rgba(236,72,153,${0.15 + pink * 0.5})` : P.water} />
            {Array.from({ length: nH }, (_, i) => {
              const d = dots[i % dots.length];
              return (
                <text key={`h${i}`} x={84 + d.x * 74 + Math.sin(time * 2 + d.w) * 2} y={252 + d.y * 40} fontSize={11} fontWeight={700} fill={P.rose} textAnchor="middle">
                  H⁺
                </text>
              );
            })}
            {Array.from({ length: Math.min(nOH, 12) }, (_, i) => {
              const d = dots[(i * 5) % dots.length];
              return (
                <text key={`o${i}`} x={84 + d.x * 74 + Math.cos(time * 2 + d.w) * 2} y={252 + d.y * 40} fontSize={11} fontWeight={700} fill={P.blue} textAnchor="middle">
                  OH⁻
                </text>
              );
            })}
            <Label x={121} y={332} P={P} size={13} color={P.muted}>
              HCl + ফেনলফথালিন
            </Label>

            {/* pH graph */}
            <line x1={gx(0)} y1={gy(0)} x2={gx(50) + 6} y2={gy(0)} stroke={P.line} strokeWidth={2} />
            <line x1={gx(0)} y1={gy(0)} x2={gx(0)} y2={gy(14) - 4} stroke={P.line} strokeWidth={2} />
            {[0, 7, 14].map((p) => (
              <Label key={p} x={gx(0) - 8} y={gy(p) + 5} P={P} size={12} anchor="end" color={P.muted}>
                {p}
              </Label>
            ))}
            {[0, 25, 50].map((v) => (
              <Label key={v} x={gx(v)} y={318} P={P} size={12} color={P.muted}>
                {v} mL
              </Label>
            ))}
            <line x1={gx(0)} y1={gy(7)} x2={gx(50)} y2={gy(7)} stroke={P.line} strokeDasharray="4 5" />
            <rect x={gx(0)} y={gy(10)} width={300} height={gy(8.2) - gy(10)} fill="rgb(236,72,153)" opacity={0.08} />
            <path d={curve} fill="none" stroke={P.emerald} strokeWidth={3.5} strokeLinejoin="round" />
            <circle cx={gx(V)} cy={gy(pH)} r={7} fill={P.amber} />
            {V >= 25 && (
              <g>
                <circle cx={gx(25)} cy={gy(7)} r={6} fill="none" stroke={P.rose} strokeWidth={2.5} />
                <Label x={gx(25) + 12} y={gy(7) + 20} P={P} size={13} anchor="start" weight={700} color={P.rose}>
                  প্রশমন বিন্দু (pH 7)
                </Label>
              </g>
            )}
            <Label x={gx(0) + 10} y={40} P={P} size={22} weight={700} anchor="start" color={pH < 7 ? P.rose : pH > 7.01 ? P.blue : P.emerald}>
              pH {pH.toFixed(2)}
            </Label>
            <Label x={gx(0) + 10} y={62} P={P} size={13} anchor="start" color={P.muted}>
              যোগ করা NaOH: {lerp(0, V, 1).toFixed(1)} mL
            </Label>
          </g>
        );
      }}
    </AnimStage>
  );
}

export default function ChemAnim9({ theme }) {
  return (
    <AnimList>
      <Titration theme={theme} />
    </AnimList>
  );
}
