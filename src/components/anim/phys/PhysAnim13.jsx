import React, { useMemo, useState } from 'react';
import { AnimStage, AnimList, Slider, Readout, Label, rng } from '../kit.jsx';

const N0 = 100;

function HalfLife({ theme }) {
  const [half, setHalf] = useState(2);
  const nuclei = useMemo(() => {
    const r = rng(77);
    return Array.from({ length: N0 }, () => ({ u: Math.max(1e-6, r()), dir: r() * Math.PI * 2 }));
  }, []);
  const decayAt = nuclei.map((n) => -half * Math.log2(n.u));
  const span = half * 5;
  return (
    <AnimStage
      theme={theme}
      resetKey={half}
      staticT={half * 2}
      title="তেজস্ক্রিয় ক্ষয় ও অর্ধায়ু"
      desc="১০০টি তেজস্ক্রিয় নিউক্লিয়াস। প্রতিটি কখন ভাঙবে তা আগে বলা যায় না, কিন্তু প্রতি অর্ধায়ুতে মোটামুটি অর্ধেক ভেঙে যায় — ডানের লেখচিত্রে মিলিয়ে দেখো।"
      takeaway="অর্ধায়ু হলো যে সময়ে কোনো তেজস্ক্রিয় পদার্থের অর্ধেক পরমাণু ক্ষয় হয়: N = N₀ × (½)^(t/T½)। তাই ১ অর্ধায়ু পর ৫০%, ২ অর্ধায়ু পর ২৫%, ৩ অর্ধায়ু পর ১২.৫% বাকি থাকে। কার্বন-১৪ ডেটিং এই ধারণা দিয়েই বয়স নির্ণয় করে।"
      controls={<Slider label="অর্ধায়ু (অ্যানিমেশনে)" value={half} min={1} max={4} step={0.5} unit=" s" onChange={setHalf} />}
      readouts={
        <>
          <Readout label="১ অর্ধায়ু পর" value="≈ ৫০টি" />
          <Readout label="২ অর্ধায়ু পর" value="≈ ২৫টি" tone="sky" />
          <Readout label="৩ অর্ধায়ু পর" value="≈ ১২–১৩টি" tone="amber" />
        </>
      }
    >
      {(time, P) => {
        const t = Math.min(time % (span + 2), span);
        const alive = decayAt.filter((d) => d > t).length;
        const gx0 = 360;
        const gx1 = 620;
        const gy0 = 290;
        const gy1 = 50;
        const px = (tt) => gx0 + (tt / span) * (gx1 - gx0);
        const py = (n) => gy0 - (n / N0) * (gy0 - gy1);
        const steps = [];
        for (let k = 0; k <= 80; k++) {
          const tt = (k / 80) * t;
          steps.push(`${px(tt)},${py(decayAt.filter((d) => d > tt).length)}`);
        }
        const theory = Array.from({ length: 61 }, (_, k) => {
          const tt = (k / 60) * span;
          return `${k ? 'L' : 'M'}${px(tt)} ${py(N0 * Math.pow(0.5, tt / half))}`;
        }).join(' ');
        return (
          <g>
            {nuclei.map((n, i) => {
              const cx = 50 + (i % 10) * 27;
              const cy = 50 + Math.floor(i / 10) * 27;
              const d = decayAt[i];
              const gone = d <= t;
              const since = t - d;
              return (
                <g key={i}>
                  <circle cx={cx} cy={cy} r={10} fill={gone ? P.faint : P.emerald} stroke={gone ? P.line : 'none'} />
                  {!gone && <circle cx={cx - 3} cy={cy - 3} r={3} fill="#fff" opacity={0.45} />}
                  {gone && since < 0.7 && (
                    <g>
                      <circle cx={cx} cy={cy} r={10 + since * 18} fill="none" stroke={P.amber} strokeWidth={2} opacity={1 - since / 0.7} />
                      <circle cx={cx + Math.cos(n.dir) * since * 90} cy={cy + Math.sin(n.dir) * since * 90} r={4} fill={P.rose} />
                    </g>
                  )}
                </g>
              );
            })}
            <Label x={172} y={326} P={P} size={13} color={P.muted}>
              সবুজ = অক্ষত, ধূসর = ক্ষয়প্রাপ্ত, লাল = নির্গত কণা
            </Label>

            {/* graph */}
            <line x1={gx0} y1={gy0} x2={gx1} y2={gy0} stroke={P.line} strokeWidth={2} />
            <line x1={gx0} y1={gy0} x2={gx0} y2={gy1 - 6} stroke={P.line} strokeWidth={2} />
            {[1, 2, 3, 4].map((k) => (
              <g key={k}>
                <line x1={px(k * half)} y1={gy0} x2={px(k * half)} y2={py(N0 / 2 ** k)} stroke={P.line} strokeDasharray="3 4" />
                <line x1={gx0} y1={py(N0 / 2 ** k)} x2={px(k * half)} y2={py(N0 / 2 ** k)} stroke={P.line} strokeDasharray="3 4" />
                <Label x={px(k * half)} y={gy0 + 18} P={P} size={12} color={P.muted}>
                  {k}T½
                </Label>
              </g>
            ))}
            {[100, 50, 25].map((n) => (
              <Label key={n} x={gx0 - 6} y={py(n) + 4} P={P} size={11} anchor="end" color={P.muted}>
                {n}
              </Label>
            ))}
            <path d={theory} fill="none" stroke={P.muted} strokeWidth={2} strokeDasharray="6 5" />
            <polyline points={steps.join(' ')} fill="none" stroke={P.emerald} strokeWidth={3} />
            <circle cx={px(t)} cy={py(alive)} r={6} fill={P.amber} />
            <Label x={gx1} y={gy1 + 4} P={P} size={22} anchor="end" weight={700} color={P.emerald}>
              বাকি {alive}টি
            </Label>
            <Label x={gx1} y={gy1 + 24} P={P} size={12} anchor="end" color={P.muted}>
              ড্যাশ রেখা = তাত্ত্বিক N₀(½)^(t/T½)
            </Label>
          </g>
        );
      }}
    </AnimStage>
  );
}

export default function PhysAnim13({ theme }) {
  return (
    <AnimList>
      <HalfLife theme={theme} />
    </AnimList>
  );
}
