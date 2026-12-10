import React, { useMemo, useState } from 'react';
import { AnimStage, AnimList, Segmented, Readout, Label, Arrow, seg, easeInOut, lerp, rng, clamp } from '../kit.jsx';

function GalvanicCell({ theme }) {
  const ions = useMemo(() => {
    const r = rng(5);
    return Array.from({ length: 7 }, (_, i) => ({ d: i / 7, y: 175 + r() * 100, w: r() * 6.28, x: r() }));
  }, []);
  return (
    <AnimStage
      theme={theme}
      staticT={4}
      title="গ্যালভানিক কোষ (ড্যানিয়েল কোষ): রাসায়নিক শক্তি থেকে বিদ্যুৎ"
      desc="জিংক দণ্ড ক্ষয় হয়ে Zn²⁺ আয়ন দ্রবণে যায়, মুক্ত ইলেকট্রন তার বেয়ে বাতি জ্বালিয়ে কপার দণ্ডে পৌঁছায় — সেখানে Cu²⁺ আয়ন ইলেকট্রন নিয়ে কপার হিসেবে জমা হয়।"
      takeaway="অ্যানোডে জারণ (ইলেকট্রন ত্যাগ), ক্যাথোডে বিজারণ (ইলেকট্রন গ্রহণ)। লবণ সেতু দুই পাত্রের আধান সমান রাখে, তাই বিদ্যুৎপ্রবাহ চলতে থাকে।"
      readouts={
        <>
          <Readout label="কোষের বিভব" value="1.10 V" />
          <Readout label="ইলেকট্রন প্রবাহ" value="Zn → Cu (তার দিয়ে)" tone="sky" />
        </>
      }
    >
      {(time, P) => {
        const wire = [
          [130, 120],
          [130, 46],
          [510, 46],
          [510, 120],
        ];
        const lens = [74, 380, 74];
        const total = lens.reduce((a, b) => a + b, 0);
        const at = (u) => {
          let d = u * total;
          for (let i = 0; i < 3; i++) {
            if (d <= lens[i]) {
              const k = d / lens[i];
              return [lerp(wire[i][0], wire[i + 1][0], k), lerp(wire[i][1], wire[i + 1][1], k)];
            }
            d -= lens[i];
          }
          return wire[3];
        };
        const glow = 0.55 + Math.sin(time * 6) * 0.15;
        const grow = clamp((time % 40) / 40);
        return (
          <g>
            {/* beakers */}
            {[
              [50, P.sky, 'ZnSO₄'],
              [400, P.blue, 'CuSO₄'],
            ].map(([x, c, name]) => (
              <g key={name}>
                <rect x={x + 4} y={150} width={182} height={140} rx={6} fill={c} opacity={name === 'CuSO₄' ? 0.25 : 0.12} />
                <path d={`M${x} 110 V286 Q${x} 296 ${x + 10} 296 H${x + 180} Q${x + 190} 296 ${x + 190} 286 V110`} fill="none" stroke={P.muted} strokeWidth={3} />
                <Label x={x + 95} y={322} P={P} size={14} color={P.muted}>
                  {name} দ্রবণ
                </Label>
              </g>
            ))}
            {/* salt bridge */}
            <path d="M200 250 V96 Q200 80 216 80 H424 Q440 80 440 96 V250" fill="none" stroke={P.line} strokeWidth={26} strokeLinecap="round" opacity={0.9} />
            {Array.from({ length: 8 }, (_, i) => {
              const u = ((time * 0.08 + i / 8) % 1);
              const x = 216 + u * 208;
              const anion = i % 2 === 0;
              return <circle key={i} cx={anion ? 640 - x : x} cy={anion ? 76 : 84} r={4} fill={anion ? P.emerald : P.amber} />;
            })}
            <Label x={320} y={112} P={P} size={13} color={P.muted}>
              লবণ সেতু (KCl)
            </Label>

            {/* electrodes */}
            <rect x={118 + grow * 3} y={120} width={24 - grow * 6} height={150} rx={3} fill="#94a3b8" />
            <rect x={498 - grow * 4} y={120} width={24 + grow * 8} height={150} rx={3} fill="#c2410c" />
            <Label x={130} y={146} P={P} size={13} weight={700} color="#fff">
              Zn
            </Label>
            <Label x={510} y={146} P={P} size={13} weight={700} color="#fff">
              Cu
            </Label>

            {/* wire + bulb */}
            <polyline points={wire.map((p) => p.join(',')).join(' ')} fill="none" stroke={P.muted} strokeWidth={3} />
            <circle cx={320} cy={46} r={26} fill={P.yellow} opacity={glow * 0.35} />
            <circle cx={320} cy={46} r={14} fill={P.yellow} opacity={glow} stroke={P.amber} strokeWidth={2} />
            {Array.from({ length: 12 }, (_, i) => {
              const [x, y] = at((time * 0.12 + i / 12) % 1);
              return (
                <g key={i}>
                  <circle cx={x} cy={y} r={5} fill={P.sky} />
                </g>
              );
            })}
            <Label x={236} y={38} P={P} size={13} color={P.sky} weight={700}>
              e⁻ →
            </Label>

            {/* ions leaving Zn, arriving at Cu */}
            {ions.map((ion, i) => {
              const u = (time * 0.15 + ion.d) % 1;
              const zx = 145 + u * 85 + Math.sin(time + ion.w) * 3;
              const cx = 490 - (1 - u) * 85 + Math.sin(time + ion.w) * 3;
              return (
                <g key={i}>
                  <circle cx={zx} cy={ion.y} r={7} fill={P.muted} opacity={1 - u * 0.4} />
                  <text x={zx} y={ion.y + 3} fontSize={7.5} textAnchor="middle" fill="#fff" fontWeight={700}>
                    2+
                  </text>
                  <circle cx={cx} cy={ion.y} r={7} fill={P.orange} opacity={u < 0.95 ? 1 : 0} />
                  <text x={cx} y={ion.y + 3} fontSize={7.5} textAnchor="middle" fill="#fff" fontWeight={700} opacity={u < 0.95 ? 1 : 0}>
                    2+
                  </text>
                </g>
              );
            })}

            <Label x={14} y={22} P={P} size={13} anchor="start" weight={700} color={P.rose}>
              অ্যানোড (−): Zn → Zn²⁺ + 2e⁻
            </Label>
            <Label x={626} y={22} P={P} size={13} anchor="end" weight={700} color={P.emerald}>
              ক্যাথোড (+): Cu²⁺ + 2e⁻ → Cu
            </Label>
          </g>
        );
      }}
    </AnimStage>
  );
}

function EnergyProfile({ theme }) {
  const [kind, setKind] = useState('exo');
  const [cat, setCat] = useState(false);
  const yR = kind === 'exo' ? 160 : 240;
  const yP = kind === 'exo' ? 255 : 150;
  const H = cat ? 50 : 110;
  const curve = (x) => {
    const s = 1 / (1 + Math.exp(-(x - 330) / 22));
    const base = lerp(yR, yP, s);
    const peakY = Math.min(yR, yP) - H;
    const g = Math.exp(-(((x - 320) / 62) ** 2));
    return lerp(base, peakY, g);
  };
  const path = Array.from({ length: 97 }, (_, i) => {
    const x = 70 + i * 5;
    return `${i ? 'L' : 'M'}${x} ${curve(x)}`;
  }).join(' ');
  const CYCLE = 7;
  return (
    <AnimStage
      theme={theme}
      resetKey={`${kind}-${cat}`}
      staticT={3}
      title="বিক্রিয়ার শক্তি চিত্র: তাপোৎপাদী বনাম তাপহারী"
      desc="বিক্রিয়ক “বল” হয়ে সক্রিয়ন শক্তির পাহাড় পেরিয়ে উৎপাদে নামে। উৎপাদের শক্তি কম হলে বাড়তি শক্তি তাপ হিসেবে বের হয়।"
      takeaway="ΔH = উৎপাদের শক্তি − বিক্রিয়কের শক্তি। ΔH ঋণাত্মক হলে তাপোৎপাদী (যেমন দহন), ধনাত্মক হলে তাপহারী। প্রভাবক শুধু পাহাড়ের উচ্চতা (Ea) কমায়, ΔH বদলায় না।"
      controls={
        <>
          <Segmented
            theme={theme}
            label="বিক্রিয়ার ধরন"
            value={kind}
            onChange={setKind}
            options={[
              { value: 'exo', label: 'তাপোৎপাদী (ΔH < 0)' },
              { value: 'endo', label: 'তাপহারী (ΔH > 0)' },
            ]}
          />
          <Segmented
            theme={theme}
            label="প্রভাবক"
            value={cat}
            onChange={setCat}
            options={[
              { value: false, label: 'ছাড়া' },
              { value: true, label: 'সহ' },
            ]}
          />
        </>
      }
    >
      {(time, P) => {
        const t = time % CYCLE;
        const u = easeInOut(seg(t, 0.5, 5));
        const bx = lerp(80, 550, u);
        const by = curve(bx) - 13;
        const peakX = 320;
        const peakY = Math.min(...Array.from({ length: 50 }, (_, i) => curve(250 + i * 3)));
        const done = u >= 1;
        return (
          <g>
            <line x1={60} y1={300} x2={600} y2={300} stroke={P.line} strokeWidth={2} />
            <line x1={60} y1={300} x2={60} y2={30} stroke={P.line} strokeWidth={2} />
            <Label x={68} y={40} P={P} size={13} anchor="start" color={P.muted}>
              শক্তি ↑
            </Label>
            <Label x={596} y={322} P={P} size={13} anchor="end" color={P.muted}>
              বিক্রিয়ার অগ্রগতি →
            </Label>
            <path d={path} fill="none" stroke={P.ink} strokeWidth={3.5} strokeLinecap="round" />
            <Label x={120} y={yR - 30} P={P} size={14} weight={700}>
              বিক্রিয়ক
            </Label>
            <Label x={530} y={yP - 14} P={P} size={14} weight={700}>
              উৎপাদ
            </Label>
            {/* Ea */}
            <line x1={80} y1={yR} x2={peakX + 20} y2={yR} stroke={P.muted} strokeDasharray="3 5" />
            <Arrow x1={peakX} y1={yR} x2={peakX} y2={peakY + 6} color={P.amber} dash="5 4" />
            <Label x={peakX + 10} y={(yR + peakY) / 2 + 5} P={P} size={15} anchor="start" color={P.amber} weight={700}>
              Ea {cat ? '(কম)' : ''}
            </Label>
            {/* ΔH */}
            <line x1={470} y1={yR} x2={600} y2={yR} stroke={P.muted} strokeDasharray="3 5" />
            <Arrow x1={585} y1={yR} x2={585} y2={yP} color={kind === 'exo' ? P.rose : P.sky} />
            <Label x={578} y={(yR + yP) / 2 + 5} P={P} size={14} anchor="end" weight={700} color={kind === 'exo' ? P.rose : P.sky}>
              ΔH {kind === 'exo' ? '< 0' : '> 0'}
            </Label>
            <circle cx={bx} cy={by} r={12} fill={P.emerald} />
            {done && kind === 'exo' &&
              [0, 1, 2].map((i) => (
                <path
                  key={i}
                  d={`M${520 + i * 18} ${yP - 26 - ((time * 30 + i * 12) % 40)} q6 -8 0 -16`}
                  fill="none"
                  stroke={P.orange}
                  strokeWidth={2.5}
                  strokeLinecap="round"
                  opacity={0.8}
                />
              ))}
            {done && (
              <Label x={330} y={286} P={P} size={14} weight={700} color={kind === 'exo' ? P.orange : P.sky}>
                {kind === 'exo' ? 'তাপ বের হলো — চারপাশ গরম হয়' : 'তাপ শোষিত হলো — চারপাশ ঠান্ডা হয়'}
              </Label>
            )}
          </g>
        );
      }}
    </AnimStage>
  );
}

export default function ChemAnim8({ theme }) {
  return (
    <AnimList>
      <GalvanicCell theme={theme} />
      <EnergyProfile theme={theme} />
    </AnimList>
  );
}
