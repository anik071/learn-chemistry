import React, { useMemo, useState } from 'react';
import { AnimStage, AnimList, Segmented, Readout, Label, Arrow, seg, easeOut, lerp, rng, bn } from '../kit.jsx';

/* Scientific method as a looping cycle — a question travels round the six steps */
const STEPS = ['বিষয় নির্ধারণ', 'পূর্বজ্ঞান ও অনুমান', 'পরিকল্পনা ও উপকরণ', 'পরীক্ষণ', 'তথ্য বিশ্লেষণ', 'ফলাফল ও সিদ্ধান্ত'];

function Dissolving({ theme }) {
  const [grams, setGrams] = useState(10);
  const target = { 5: 20, 10: 15, 15: 10 }[grams];
  const crystals = useMemo(() => {
    const r = rng(grams * 7);
    return Array.from({ length: grams }, (_, i) => ({
      x: 150 + r() * 170,
      delay: (i / grams) * 1.2,
      rot: r() * 90,
      ions: Array.from({ length: 4 }, (_, k) => ({ x: 140 + r() * 190, y: 165 + r() * 115, ph: r() * 6.28, cl: k % 2 === 1 })),
    }));
  }, [grams]);

  const CYCLE = 9;
  return (
    <AnimStage
      theme={theme}
      resetKey={grams}
      staticT={6}
      title="NH₄Cl পানিতে দ্রবীভূত হলে পানি ঠান্ডা হয় কেন?"
      desc="২৫০ mL পানিতে অ্যামোনিয়াম ক্লোরাইডের দানা ফেলো — দানা ভেঙে আয়ন ছড়িয়ে পড়ে, আর থার্মোমিটারের পারদ নেমে যায়।"
      takeaway="NH₄Cl-এর কেলাস ভাঙতে শক্তি লাগে। সেই শক্তি আসে পানি থেকে, তাই পানির তাপমাত্রা কমে যায় — একেই তাপহারী (endothermic) প্রক্রিয়া বলে।"
      controls={
        <Segmented
          theme={theme}
          label="কতটুকু NH₄Cl দেবে?"
          value={grams}
          onChange={setGrams}
          options={[5, 10, 15].map((g) => ({ value: g, label: `${bn(g)} গ্রাম` }))}
        />
      }
      readouts={
        <>
          <Readout label="শুরুর তাপমাত্রা" value="25°C" />
          <Readout label="শেষ তাপমাত্রা" value={`${target}°C`} tone="sky" />
          <Readout label="পরিবর্তন" value={`−${25 - target}°C`} tone="rose" />
        </>
      }
    >
      {(time, P) => {
        const t = time % CYCLE;
        const k = easeOut(seg(t, 1.6, 5.6));
        const temp = lerp(25, target, k);
        const mercury = 250 - (temp / 30) * 150;
        const cold = 1 - (temp - 10) / 15;
        return (
          <g>
            {/* heat flowing in from the surroundings */}
            {[110, 175, 240].map((y, i) => (
              <g key={y} opacity={k > 0 && k < 1 ? 0.9 : 0.25}>
                <Arrow x1={40} y1={y} x2={112} y2={y} color={P.amber} dash="5 5" />
                <Arrow x1={420} y1={y + 10} x2={358} y2={y + 10} color={P.amber} dash="5 5" opacity={i === 2 ? 0 : 1} />
              </g>
            ))}
            <Label x={20} y={40} P={P} size={14} color={P.amber} anchor="start">
              পরিবেশ থেকে তাপ
            </Label>

            {/* beaker */}
            <rect x={128} y={150} width={214} height={150} rx={6} fill={P.water} />
            <rect x={128} y={150} width={214} height={150} rx={6} fill={P.sky} opacity={0.12 * cold} />
            <line x1={128} y1={150} x2={342} y2={150} stroke={P.waterLine} strokeWidth={2} opacity={0.7} />
            <path d="M124 70 V296 Q124 306 134 306 H336 Q346 306 346 296 V70" fill="none" stroke={P.muted} strokeWidth={3} />
            {[0, 1, 2, 3].map((i) => (
              <line key={i} x1={124} y1={120 + i * 45} x2={140} y2={120 + i * 45} stroke={P.muted} strokeWidth={1.5} />
            ))}
            <Label x={235} y={328} P={P} size={13} color={P.muted}>
              ২৫০ mL পানি
            </Label>

            {/* crystals fall then shrink, releasing ions */}
            {crystals.map((c, i) => {
              const fall = easeOut(seg(t, c.delay, c.delay + 0.7));
              const y = lerp(30, 288 - (i % 3) * 6, fall);
              const dissolve = seg(t, 1.8 + c.delay * 0.8, 4.8 + c.delay);
              const size = 9 * (1 - dissolve);
              return (
                <g key={i}>
                  {size > 0.4 && (
                    <rect
                      x={c.x - size / 2}
                      y={y - size / 2}
                      width={size}
                      height={size}
                      fill={P.white}
                      stroke={P.muted}
                      strokeWidth={1}
                      transform={`rotate(${c.rot + t * 20} ${c.x} ${y})`}
                    />
                  )}
                  {c.ions.map((ion, j) => {
                    const out = easeOut(dissolve);
                    if (out <= 0) return null;
                    const ix = lerp(c.x, ion.x, out) + Math.sin(time * 1.6 + ion.ph) * 4;
                    const iy = lerp(y, ion.y, out) + Math.cos(time * 1.3 + ion.ph) * 4;
                    return (
                      <g key={j} opacity={out}>
                        <circle cx={ix} cy={iy} r={6} fill={ion.cl ? P.emerald : P.blue} />
                        <text x={ix} y={iy + 3.5} fontSize={10} fontWeight={700} textAnchor="middle" fill="#fff">
                          {ion.cl ? '−' : '+'}
                        </text>
                      </g>
                    );
                  })}
                </g>
              );
            })}

            {/* thermometer */}
            <g>
              <rect x={470} y={84} width={22} height={176} rx={11} fill={P.panel} stroke={P.line} strokeWidth={2} />
              <circle cx={481} cy={272} r={18} fill={P.red} />
              <rect x={476} y={mercury} width={10} height={272 - mercury} rx={5} fill={P.red} />
              {[0, 10, 20, 30].map((v) => {
                const y = 250 - (v / 30) * 150;
                return (
                  <g key={v}>
                    <line x1={494} y1={y} x2={506} y2={y} stroke={P.muted} strokeWidth={1.5} />
                    <Label x={512} y={y + 5} P={P} size={13} color={P.muted} anchor="start">
                      {v}°C
                    </Label>
                  </g>
                );
              })}
              <Label x={481} y={64} P={P} size={22} weight={700} color={k > 0.05 ? P.sky : P.ink}>
                {temp.toFixed(1)}°C
              </Label>
            </g>

            {/* legend */}
            <g>
              <circle cx={572} cy={150} r={6} fill={P.blue} />
              <Label x={584} y={155} P={P} size={13} anchor="start">
                NH₄⁺
              </Label>
              <circle cx={572} cy={176} r={6} fill={P.emerald} />
              <Label x={584} y={181} P={P} size={13} anchor="start">
                Cl⁻
              </Label>
            </g>
          </g>
        );
      }}
    </AnimStage>
  );
}

function ResearchCycle({ theme }) {
  const STEP_T = 1.6;
  return (
    <AnimStage
      theme={theme}
      staticT={STEP_T * 3 + 0.8}
      title="বৈজ্ঞানিক অনুসন্ধানের ৬টি ধাপ — একটি চক্র"
      desc="একটি প্রশ্ন (আলোর বিন্দু) প্রতিটি ধাপ পার হয়ে সিদ্ধান্তে পৌঁছায়; সিদ্ধান্ত থেকে আবার নতুন প্রশ্ন জন্মায়।"
      takeaway="গবেষণা কখনো এক লাইনে শেষ হয় না — ফলাফল থেকে নতুন প্রশ্ন তৈরি হয়, আর চক্র আবার শুরু হয়।"
    >
      {(time, P) => {
        const cx = 320;
        const cy = 172;
        const R = 110;
        const total = STEPS.length * STEP_T;
        const pos = (time % total) / STEP_T; // 0..6
        const active = Math.floor(pos);
        const ang = (i) => -Math.PI / 2 + (i / STEPS.length) * Math.PI * 2;
        const dotA = ang(pos);
        return (
          <g>
            <circle cx={cx} cy={cy} r={R} fill="none" stroke={P.line} strokeWidth={2} strokeDasharray="4 6" />
            <path
              d={`M ${cx + R * Math.cos(ang(0))} ${cy + R * Math.sin(ang(0))} A ${R} ${R} 0 ${pos > 3 ? 1 : 0} 1 ${cx + R * Math.cos(dotA)} ${cy + R * Math.sin(dotA)}`}
              fill="none"
              stroke={P.emerald}
              strokeWidth={4}
              strokeLinecap="round"
            />
            {STEPS.map((s, i) => {
              const a = ang(i);
              const x = cx + R * Math.cos(a);
              const y = cy + R * Math.sin(a);
              const on = i === active;
              const done = i < active;
              const lx = cx + (R + 34) * Math.cos(a);
              const ly = cy + (R + 34) * Math.sin(a);
              const anchor = Math.abs(Math.cos(a)) < 0.2 ? 'middle' : Math.cos(a) > 0 ? 'start' : 'end';
              return (
                <g key={s}>
                  <circle cx={x} cy={y} r={on ? 22 : 18} fill={on ? P.emerald : done ? P.panel : P.panel} stroke={on || done ? P.emerald : P.line} strokeWidth={2.5} />
                  <Label x={x} y={y + 6} P={P} size={on ? 18 : 15} weight={700} color={on ? '#fff' : done ? P.emerald : P.muted}>
                    {bn(i + 1)}
                  </Label>
                  <Label x={lx} y={ly + (Math.sin(a) > 0.5 ? 14 : Math.sin(a) < -0.5 ? -4 : 5)} P={P} size={15} anchor={anchor} weight={on ? 700 : 500} color={on ? P.ink : P.muted}>
                    {s}
                  </Label>
                </g>
              );
            })}
            <circle cx={cx + R * Math.cos(dotA)} cy={cy + R * Math.sin(dotA)} r={7} fill={P.amber} />
            <circle cx={cx + R * Math.cos(dotA)} cy={cy + R * Math.sin(dotA)} r={13} fill={P.amber} opacity={0.25} />
            <Label x={cx} y={cy - 4} P={P} size={13} color={P.muted}>
              এখন চলছে
            </Label>
            <Label x={cx} y={cy + 20} P={P} size={18} weight={700} color={P.emerald}>
              ধাপ {bn(active + 1)}
            </Label>
          </g>
        );
      }}
    </AnimStage>
  );
}

export default function ChemAnim1({ theme }) {
  return (
    <AnimList>
      <Dissolving theme={theme} />
      <ResearchCycle theme={theme} />
    </AnimList>
  );
}
