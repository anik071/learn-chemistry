import React, { useMemo, useState } from 'react';
import { AnimStage, AnimList, Slider, Readout, Label, seg, easeOut, lerp, rng, tri } from '../kit.jsx';

function phaseOf(T) {
  if (T < 0) return { id: 'solid', bn: 'কঠিন (বরফ)', tone: 'sky' };
  if (T < 100) return { id: 'liquid', bn: 'তরল (পানি)', tone: 'emerald' };
  return { id: 'gas', bn: 'গ্যাস (বাষ্প)', tone: 'rose' };
}

function KineticStates({ theme }) {
  const [T, setT] = useState(25);
  const ph = phaseOf(T);
  const parts = useMemo(() => {
    const r = rng(42);
    return Array.from({ length: 30 }, (_, i) => ({
      gx: i % 6,
      gy: Math.floor(i / 6),
      x0: r() * 2,
      y0: r() * 2,
      vx: 0.6 + r() * 0.8,
      vy: 0.6 + r() * 0.8,
      ph: r() * 6.28,
    }));
  }, []);

  // heating-curve geometry (right panel)
  const gx0 = 370;
  const gx1 = 612;
  const gy = (temp) => 280 - ((temp + 30) / 170) * 220;
  const curve = [
    [gx0, gy(-30)],
    [gx0 + 30, gy(0)],
    [gx0 + 80, gy(0)],
    [gx0 + 150, gy(100)],
    [gx0 + 215, gy(100)],
    [gx1, gy(140)],
  ];
  const markerX = T < 0 ? lerp(curve[0][0], curve[1][0], (T + 30) / 30) : T < 100 ? lerp(curve[2][0], curve[3][0], T / 100) : lerp(curve[4][0], curve[5][0], (T - 100) / 40);

  return (
    <AnimStage
      theme={theme}
      title="কণার গতিতত্ত্ব: তাপমাত্রা বাড়ালে কণারা কী করে?"
      desc="স্লাইডার দিয়ে তাপমাত্রা বদলাও। কঠিনে কণারা নিজ জায়গায় কাঁপে, তরলে একে অপরের পাশ দিয়ে গড়িয়ে চলে, গ্যাসে পুরো পাত্রে ছুটে বেড়ায়।"
      takeaway="তাপ দিলে কণার গতিশক্তি বাড়ে। আন্তঃকণা আকর্ষণ শক্তিকে হারাতে পারলেই অবস্থা বদলায় — 0°C-এ গলন, 100°C-এ স্ফুটন। অবস্থা বদলের সময় তাপ দিলেও তাপমাত্রা স্থির থাকে (লেখচিত্রের সমতল অংশ)।"
      readouts={
        <>
          <Readout label="অবস্থা" value={ph.bn} tone={ph.tone} />
          <Readout label="কণার গড় গতি" value={ph.id === 'solid' ? 'খুব কম' : ph.id === 'liquid' ? 'মাঝারি' : 'অনেক বেশি'} tone="amber" />
        </>
      }
      controls={<Slider label="তাপমাত্রা" value={T} min={-30} max={140} unit="°C" onChange={setT} />}
    >
      {(t, P) => {
        const energy = (T + 273) / 373;
        return (
          <g>
            {/* container */}
            <rect x={36} y={36} width={290} height={272} rx={10} fill={P.panel} stroke={P.line} strokeWidth={2} />
            {parts.map((p, i) => {
              let x;
              let y;
              if (ph.id === 'solid') {
                const amp = 1.2 + ((T + 30) / 30) * 2.4;
                x = 108 + p.gx * 29 + Math.sin(t * 9 * p.vx + p.ph) * amp;
                y = 160 + p.gy * 29 + Math.cos(t * 8 * p.vy + p.ph) * amp;
              } else if (ph.id === 'liquid') {
                const sp = 0.12 * energy;
                x = 56 + tri(p.x0 + p.vx * t * sp) * 250;
                y = 178 + tri(p.y0 + p.vy * t * sp * 1.3) * 112;
              } else {
                const sp = 0.55 * energy;
                x = 56 + tri(p.x0 + p.vx * t * sp) * 250;
                y = 56 + tri(p.y0 + p.vy * t * sp) * 232;
              }
              return <circle key={i} cx={x} cy={y} r={11} fill={i === 0 ? P.amber : P.sky} stroke={P.panel} strokeWidth={1.5} />;
            })}
            {ph.id === 'liquid' && <line x1={44} y1={164} x2={318} y2={164} stroke={P.waterLine} strokeDasharray="6 5" strokeWidth={1.5} />}

            {/* heating curve */}
            <line x1={gx0} y1={286} x2={gx1 + 6} y2={286} stroke={P.line} strokeWidth={1.5} />
            <line x1={gx0} y1={286} x2={gx0} y2={46} stroke={P.line} strokeWidth={1.5} />
            <polyline points={curve.map((c) => c.join(',')).join(' ')} fill="none" stroke={P.muted} strokeWidth={3} strokeLinejoin="round" />
            {[0, 100].map((v) => (
              <g key={v}>
                <line x1={gx0} y1={gy(v)} x2={gx1} y2={gy(v)} stroke={P.line} strokeDasharray="3 5" />
                <Label x={gx0 - 6} y={gy(v) + 5} P={P} size={13} anchor="end" color={P.muted}>
                  {v}°
                </Label>
              </g>
            ))}
            <Label x={gx0 + 55} y={gy(0) - 10} P={P} size={13} color={P.muted}>
              গলন
            </Label>
            <Label x={gx0 + 182} y={gy(100) - 10} P={P} size={13} color={P.muted}>
              স্ফুটন
            </Label>
            <Label x={(gx0 + gx1) / 2} y={310} P={P} size={13} color={P.muted}>
              সরবরাহকৃত তাপ →
            </Label>
            <circle cx={markerX} cy={gy(T)} r={9} fill={P.amber} />
            <circle cx={markerX} cy={gy(T)} r={16} fill={P.amber} opacity={0.2} />
          </g>
        );
      }}
    </AnimStage>
  );
}

function Diffusion({ theme }) {
  const f = Math.sqrt(36.5) / (Math.sqrt(17) + Math.sqrt(36.5)); // ≈ 0.594
  const parts = useMemo(() => {
    const r = rng(7);
    return Array.from({ length: 44 }, (_, i) => ({ u: Math.sqrt(r()), y: r(), ph: r() * 6.28, left: i % 2 === 0 }));
  }, []);
  const X0 = 60;
  const X1 = 580;
  const L = X1 - X0;
  const CYCLE = 11;
  return (
    <AnimStage
      theme={theme}
      staticT={9}
      title="ব্যাপন: কোন গ্যাস বেশি জোরে ছড়ায়?"
      desc="১ মিটার কাচনলের এক মাথায় NH₃ ভেজানো তুলা, অন্য মাথায় HCl। যেখানে দুই গ্যাস মিলবে, সেখানেই সাদা NH₄Cl-এর বলয় তৈরি হবে।"
      takeaway="হালকা গ্যাসের ব্যাপন হার বেশি (r ∝ 1/√M)। NH₃ (17) HCl (36.5)-এর চেয়ে হালকা বলে বেশি পথ পাড়ি দেয় — তাই সাদা বলয় HCl-এর প্রান্তের কাছে তৈরি হয়।"
      readouts={
        <>
          <Readout label="NH₃ গেছে" value={`≈ ${Math.round(f * 100)} cm`} tone="sky" />
          <Readout label="HCl গেছে" value={`≈ ${Math.round((1 - f) * 100)} cm`} tone="rose" />
          <Readout label="গতির অনুপাত" value={`√(36.5/17) ≈ ${Math.sqrt(36.5 / 17).toFixed(2)}`} />
        </>
      }
    >
      {(time, P) => {
        const t = time % CYCLE;
        const k = seg(t, 0.6, 7);
        const frontA = X0 + L * f * k;
        const frontB = X1 - L * (1 - f) * k;
        const meet = X0 + L * f;
        const ring = easeOut(seg(t, 6.8, 8.2));
        return (
          <g>
            {/* tube */}
            <rect x={X0 - 14} y={118} width={L + 28} height={58} rx={29} fill={P.glass} stroke={P.muted} strokeWidth={2.5} />
            <rect x={X0 - 12} y={124} width={22} height={46} rx={8} fill={P.white} stroke={P.blue} strokeWidth={2} />
            <rect x={X1 - 10} y={124} width={22} height={46} rx={8} fill={P.white} stroke={P.rose} strokeWidth={2} />

            {parts.map((p, i) => {
              const x = p.left ? lerp(X0 + 12, frontA, p.u) : lerp(X1 - 12, frontB, p.u);
              if ((p.left && x > frontA) || (!p.left && x < frontB)) return null;
              const y = 130 + p.y * 34 + Math.sin(time * 3 + p.ph) * 3;
              return <circle key={i} cx={x + Math.cos(time * 2.5 + p.ph) * 3} cy={y} r={5.5} fill={p.left ? P.blue : P.rose} opacity={k > 0 ? 0.9 : 0} />;
            })}

            {/* white NH4Cl ring */}
            <ellipse cx={meet} cy={147} rx={8 + ring * 6} ry={28} fill={P.white} stroke={P.muted} strokeWidth={1.5} opacity={ring} />
            {ring > 0.5 && (
              <Label x={meet} y={100} P={P} size={15} weight={700} opacity={ring}>
                সাদা NH₄Cl ধোঁয়া
              </Label>
            )}

            <Label x={X0} y={100} P={P} size={15} color={P.blue} anchor="start" weight={700}>
              NH₃ (M = 17)
            </Label>
            <Label x={X1} y={100} P={P} size={15} color={P.rose} anchor="end" weight={700}>
              HCl (M = 36.5)
            </Label>

            {/* ruler */}
            <line x1={X0} y1={214} x2={X1} y2={214} stroke={P.line} strokeWidth={2} />
            {Array.from({ length: 11 }, (_, i) => (
              <g key={i}>
                <line x1={X0 + (L * i) / 10} y1={208} x2={X0 + (L * i) / 10} y2={220} stroke={P.muted} strokeWidth={1.5} />
                <Label x={X0 + (L * i) / 10} y={238} P={P} size={12} color={P.muted}>
                  {i * 10}
                </Label>
              </g>
            ))}
            <Label x={X0 + L / 2} y={260} P={P} size={13} color={P.muted}>
              দৈর্ঘ্য (cm)
            </Label>
            {ring > 0.5 && (
              <g opacity={ring}>
                <line x1={X0} y1={288} x2={meet} y2={288} stroke={P.blue} strokeWidth={3} />
                <line x1={meet} y1={300} x2={X1} y2={300} stroke={P.rose} strokeWidth={3} />
                <Label x={(X0 + meet) / 2} y={282} P={P} size={14} color={P.blue} weight={700}>
                  ≈ {Math.round(f * 100)} cm
                </Label>
                <Label x={(meet + X1) / 2} y={320} P={P} size={14} color={P.rose} weight={700}>
                  ≈ {Math.round((1 - f) * 100)} cm
                </Label>
              </g>
            )}
          </g>
        );
      }}
    </AnimStage>
  );
}

export default function ChemAnim2({ theme }) {
  return (
    <AnimList>
      <KineticStates theme={theme} />
      <Diffusion theme={theme} />
    </AnimList>
  );
}
