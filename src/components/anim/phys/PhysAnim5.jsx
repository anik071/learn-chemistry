import React, { useMemo, useState } from 'react';
import { AnimStage, AnimList, Slider, Segmented, Readout, Label, Arrow, rng } from '../kit.jsx';

const g = 9.8;
const LIQ = {
  kerosene: { label: 'কেরোসিন', rho: 800, color: 'rgba(250,204,21,0.35)' },
  water: { label: 'পানি', rho: 1000, color: 'rgba(14,165,233,0.28)' },
  sea: { label: 'সমুদ্রের পানি', rho: 1030, color: 'rgba(13,148,136,0.32)' },
};

function DepthPressure({ theme }) {
  const [liq, setLiq] = useState('water');
  const { rho, color } = LIQ[liq];
  const holes = [0.6, 1.2, 1.8];
  const drops = useMemo(() => {
    const r = rng(9);
    return Array.from({ length: 30 }, (_, i) => ({ hole: i % 3, off: r() }));
  }, []);
  return (
    <AnimStage
      theme={theme}
      resetKey={liq}
      staticT={1.5}
      title="তরলের চাপ গভীরতার সাথে বাড়ে: p = hρg"
      desc="একটি পাত্রের তিন গভীরতায় ছিদ্র। নিচের ছিদ্র দিয়ে পানি আরও জোরে বের হয়, কারণ সেখানে উপরের তরলস্তম্ভের চাপ বেশি।"
      takeaway="চাপ p = hρg — গভীরতা (h) ও ঘনত্ব (ρ) দুটোর উপরই নির্ভর করে। মজার ব্যাপার: ছিদ্র দিয়ে বের হওয়া ধারার বেগ v = √(2gh) শুধু গভীরতার উপর নির্ভর করে, তরল বদলালেও ধারা একই রকম ছোটে — কিন্তু চাপের মান বদলায়।"
      controls={
        <Segmented
          theme={theme}
          label="তরল বাছাই করো"
          value={liq}
          onChange={setLiq}
          options={Object.entries(LIQ).map(([v, o]) => ({ value: v, label: `${o.label} (${o.rho})` }))}
        />
      }
      readouts={holes.map((h) => (
        <Readout key={h} label={`${h} m গভীরে`} value={`${((h * rho * g) / 1000).toFixed(2)} kPa`} tone={h > 1.5 ? 'rose' : h > 1 ? 'amber' : 'sky'} />
      ))}
    >
      {(time, P) => {
        const top = 40;
        const scale = 120; // px per metre
        const tx = 210; // tank right wall
        return (
          <g>
            <rect x={60} y={top} width={tx - 60} height={2.3 * scale} fill={color} />
            <path d={`M56 20 V${top + 2.3 * scale + 4} H${tx + 4} V20`} fill="none" stroke={P.muted} strokeWidth={4} />
            <line x1={60} y1={top} x2={tx} y2={top} stroke={P.waterLine} strokeWidth={2} />
            {holes.map((h, i) => {
              const y = top + h * scale;
              const v = Math.sqrt(2 * g * h);
              const p = h * rho * g;
              return (
                <g key={h}>
                  <line x1={40} y1={top} x2={40} y2={y} stroke={P.muted} strokeWidth={1.5} />
                  <line x1={34} y1={y} x2={46} y2={y} stroke={P.muted} strokeWidth={1.5} />
                  <Label x={34} y={y + 4} P={P} size={12} anchor="end" color={P.muted}>
                    {h}m
                  </Label>
                  <circle cx={tx} cy={y} r={5} fill={P.stage} stroke={P.muted} />
                  {/* stream: path for 0.32 s of flight */}
                  <path
                    d={Array.from({ length: 16 }, (_, k) => {
                      const tt = (k / 15) * 0.32;
                      return `${k ? 'L' : 'M'}${tx + v * tt * scale * 0.85} ${y + 0.5 * g * tt * tt * scale * 0.85}`;
                    }).join(' ')}
                    fill="none"
                    stroke={P.waterLine}
                    strokeWidth={4}
                    opacity={0.35}
                    strokeLinecap="round"
                  />
                  <Arrow x1={tx + 8} y1={y - 14} x2={tx + 8 + v * 14} y2={y - 14} color={i === 2 ? P.rose : i === 1 ? P.amber : P.sky} width={2.5} />
                  <Label x={tx + 14 + v * 14} y={y - 9} P={P} size={12} anchor="start" weight={700} color={P.muted}>
                    {v.toFixed(1)} m/s
                  </Label>
                  <rect x={70} y={y - 12} width={70} height={24} rx={12} fill={P.panel} opacity={0.9} />
                  <Label x={105} y={y + 5} P={P} size={12} weight={700}>
                    {(p / 1000).toFixed(1)} kPa
                  </Label>
                </g>
              );
            })}
            {drops.map((d, i) => {
              const h = holes[d.hole];
              const y0 = top + h * scale;
              const v = Math.sqrt(2 * g * h);
              const tt = ((time * 0.6 + d.off) % 1) * 0.32;
              return <circle key={i} cx={tx + v * tt * scale * 0.85} cy={y0 + 0.5 * g * tt * tt * scale * 0.85} r={3} fill={P.waterLine} />;
            })}
            <Label x={135} y={334} P={P} size={13} color={P.muted}>
              {LIQ[liq].label} (ρ = {rho} kg/m³)
            </Label>
          </g>
        );
      }}
    </AnimStage>
  );
}

function Hydraulic({ theme }) {
  const [ratio, setRatio] = useState(10);
  const F1 = 50;
  return (
    <AnimStage
      theme={theme}
      resetKey={ratio}
      staticT={1.2}
      title="প্যাসকেলের সূত্র: হাইড্রোলিক প্রেস"
      desc="ছোট পিস্টনে অল্প বল দিলে সেই চাপ তরলের সবদিকে সমানভাবে ছড়ায়, তাই বড় পিস্টন অনেক বেশি বল নিয়ে ওঠে।"
      takeaway="চাপ সমান: F₁/A₁ = F₂/A₂ ⇒ F₂ = F₁ × (A₂/A₁)। তবে বল বাড়লেও শক্তি বাড়ে না — বড় পিস্টন ঠিক ততগুণ কম দূরত্ব ওঠে (F₁d₁ = F₂d₂)।"
      controls={<Slider label="বড় পিস্টনের ক্ষেত্রফল ÷ ছোটটির" value={ratio} min={2} max={20} unit="×" onChange={setRatio} />}
      readouts={
        <>
          <Readout label="F₁ (ছোট পিস্টনে)" value={`${F1} N`} tone="sky" />
          <Readout label="F₂ (বড় পিস্টনে)" value={`${F1 * ratio} N`} />
          <Readout label="বড় পিস্টনের উচ্চতা বৃদ্ধি" value={`d₁ ÷ ${ratio}`} tone="amber" />
        </>
      }
    >
      {(time, P) => {
        const push = (1 - Math.cos(time * 1.6)) / 2; // 0..1
        const d1 = push * 70;
        const smallW = 40;
        const bigW = Math.min(260, smallW * Math.sqrt(ratio) * 1.4);
        const d2 = d1 / ratio;
        const sx = 120;
        const bx = 300;
        const baseY = 270;
        const liquidTopS = 110 + d1;
        const liquidTopB = 150 - d2;
        return (
          <g>
            {/* vessel */}
            <path
              d={`M${sx - smallW / 2} 60 V${baseY} H${bx + bigW} V100 M${bx} 100 V${baseY - 40} H${sx + smallW / 2} V60`}
              fill="none"
              stroke={P.muted}
              strokeWidth={4}
              strokeLinejoin="round"
            />
            <path
              d={`M${sx - smallW / 2 + 2} ${liquidTopS} V${baseY - 2} H${bx + bigW - 2} V${liquidTopB} H${bx + 2} V${baseY - 38} H${sx + smallW / 2 - 2} V${liquidTopS} Z`}
              fill={P.water}
              stroke="none"
            />
            {/* pressure arrows in the liquid */}
            {[0, 1, 2, 3].map((i) => (
              <circle key={i} cx={sx + 40 + ((time * 60 + i * 60) % (bx + bigW - sx - 40))} cy={baseY - 18} r={3.5} fill={P.waterLine} opacity={0.7} />
            ))}
            {/* pistons */}
            <rect x={sx - smallW / 2 + 3} y={liquidTopS - 12} width={smallW - 6} height={12} rx={2} fill={P.ink} opacity={0.8} />
            <rect x={bx + 3} y={liquidTopB - 14} width={bigW - 6} height={14} rx={2} fill={P.ink} opacity={0.8} />
            {/* load on big piston */}
            <rect x={bx + bigW / 2 - 40} y={liquidTopB - 58} width={80} height={44} rx={6} fill={P.amber} />
            <Label x={bx + bigW / 2} y={liquidTopB - 30} P={P} size={13} weight={700} color="#422006">
              {F1 * ratio} N
            </Label>
            <Arrow x1={sx} y1={liquidTopS - 70} x2={sx} y2={liquidTopS - 16} color={P.sky} width={4} />
            <Label x={sx - smallW / 2 - 10} y={liquidTopS - 50} P={P} size={13} weight={700} anchor="end" color={P.sky}>
              F₁ = {F1} N
            </Label>
            <Label x={sx} y={306} P={P} size={12} color={P.muted}>
              ছোট পিস্টন (A₁)
            </Label>
            <Label x={bx + bigW / 2} y={306} P={P} size={12} color={P.muted}>
              বড় পিস্টন (A₂ = {ratio}A₁)
            </Label>
          </g>
        );
      }}
    </AnimStage>
  );
}

export default function PhysAnim5({ theme }) {
  return (
    <AnimList>
      <DepthPressure theme={theme} />
      <Hydraulic theme={theme} />
    </AnimList>
  );
}
