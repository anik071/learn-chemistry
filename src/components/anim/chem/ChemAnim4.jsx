import React, { useState } from 'react';
import { AnimStage, AnimList, Segmented, Label, Arrow, seg, easeOut } from '../kit.jsx';

const SERIES = {
  period: {
    label: 'পর্যায় ৩ (বাম → ডান)',
    els: [
      { s: 'Na', Z: 11, r: 186, ie: 496, en: 0.93 },
      { s: 'Mg', Z: 12, r: 160, ie: 738, en: 1.31 },
      { s: 'Al', Z: 13, r: 143, ie: 578, en: 1.61 },
      { s: 'Si', Z: 14, r: 117, ie: 786, en: 1.9 },
      { s: 'P', Z: 15, r: 110, ie: 1012, en: 2.19 },
      { s: 'S', Z: 16, r: 104, ie: 1000, en: 2.58 },
      { s: 'Cl', Z: 17, r: 99, ie: 1251, en: 3.16 },
    ],
  },
  group: {
    label: 'গ্রুপ ১ (উপর → নিচ)',
    els: [
      { s: 'Li', Z: 3, r: 152, ie: 520, en: 0.98 },
      { s: 'Na', Z: 11, r: 186, ie: 496, en: 0.93 },
      { s: 'K', Z: 19, r: 227, ie: 419, en: 0.82 },
      { s: 'Rb', Z: 37, r: 248, ie: 403, en: 0.82 },
      { s: 'Cs', Z: 55, r: 265, ie: 376, en: 0.79 },
    ],
  },
};
const PROPS = {
  r: { label: 'পরমাণুর আকার', unit: 'pm', max: 280, period: 'কমে', group: 'বাড়ে' },
  ie: { label: 'আয়নিকরণ শক্তি', unit: 'kJ/mol', max: 1300, period: 'বাড়ে', group: 'কমে' },
  en: { label: 'তড়িৎ ঋণাত্মকতা', unit: '', max: 3.3, period: 'বাড়ে', group: 'কমে' },
};

function Trends({ theme }) {
  const [series, setSeries] = useState('period');
  const [prop, setProp] = useState('r');
  const { els } = SERIES[series];
  const pr = PROPS[prop];
  const step = 1.1;
  const takeaway =
    series === 'period'
      ? 'একই পর্যায়ে বাম থেকে ডানে প্রোটন সংখ্যা বাড়ে কিন্তু শক্তিস্তর একই থাকে — নিউক্লিয়াস ইলেকট্রনকে বেশি জোরে টানে। তাই আকার কমে, আয়নিকরণ শক্তি ও তড়িৎ ঋণাত্মকতা বাড়ে।'
      : 'একই গ্রুপে উপর থেকে নিচে প্রতি ধাপে নতুন শক্তিস্তর যোগ হয় — বাইরের ইলেকট্রন নিউক্লিয়াস থেকে দূরে সরে যায়। তাই আকার বাড়ে, আয়নিকরণ শক্তি ও তড়িৎ ঋণাত্মকতা কমে।';
  return (
    <AnimStage
      theme={theme}
      resetKey={`${series}-${prop}`}
      staticT={els.length * step + 1}
      title="পর্যায়বৃত্ত ধর্ম: সারণি ধরে হাঁটলে কী বদলায়?"
      desc="আলো একটি একটি মৌলের উপর দিয়ে যায় আর নিচের স্তম্ভে নির্বাচিত ধর্মের প্রকৃত মান উঠে আসে।"
      takeaway={takeaway}
      controls={
        <>
          <Segmented theme={theme} label="কোন দিকে যাব?" value={series} onChange={setSeries} options={Object.entries(SERIES).map(([v, o]) => ({ value: v, label: o.label }))} />
          <Segmented theme={theme} label="কোন ধর্ম?" value={prop} onChange={setProp} options={Object.entries(PROPS).map(([v, o]) => ({ value: v, label: o.label }))} />
        </>
      }
    >
      {(time, P) => {
        const n = els.length;
        const gap = 540 / n;
        const x = (i) => 50 + gap * (i + 0.5);
        const active = Math.min(n - 1, Math.floor(time / step));
        const trend = pr[series];
        return (
          <g>
            {els.map((e, i) => {
              const R = e.r * 0.155;
              const on = i === active && time < n * step;
              const shown = time >= i * step;
              const grow = easeOut(seg(time, i * step, i * step + 0.7));
              const val = e[prop];
              const h = (val / pr.max) * 105 * grow;
              return (
                <g key={e.s}>
                  <circle cx={x(i)} cy={96} r={R} fill={on ? P.emerald : P.sky} opacity={on ? 0.28 : 0.14} />
                  <circle cx={x(i)} cy={96} r={R} fill="none" stroke={on ? P.emerald : P.line} strokeWidth={on ? 2.5 : 1.5} strokeDasharray={on ? '' : '3 4'} />
                  <circle cx={x(i)} cy={96} r={8} fill={P.rose} />
                  <Label x={x(i)} y={96 + R + 20} P={P} size={16} weight={700} color={on ? P.emerald : P.ink}>
                    {e.s}
                  </Label>
                  {/* bar */}
                  <rect x={x(i) - gap * 0.28} y={312 - h} width={gap * 0.56} height={h} rx={5} fill={on ? P.emerald : P.teal} opacity={shown ? 0.9 : 0} />
                  {grow > 0.2 && (
                    <Label x={x(i)} y={304 - h} P={P} size={13} weight={600} opacity={grow}>
                      {prop === 'en' ? val.toFixed(2) : val}
                    </Label>
                  )}
                </g>
              );
            })}
            <line x1={40} y1={312} x2={600} y2={312} stroke={P.line} strokeWidth={2} />
            <Label x={40} y={332} P={P} size={13} anchor="start" color={P.muted}>
              {pr.label} {pr.unit && `(${pr.unit})`}
            </Label>
            {time > n * step && (
              <g className="fade-in">
                <Arrow x1={70} y1={174} x2={570} y2={174} color={trend === 'বাড়ে' ? P.emerald : P.rose} width={3} />
                <rect x={260} y={160} width={120} height={28} rx={14} fill={P.panel} />
                <Label x={320} y={179} P={P} size={15} weight={700} color={trend === 'বাড়ে' ? P.emerald : P.rose}>
                  {trend === 'বাড়ে' ? 'বাড়ে ↑' : 'কমে ↓'}
                </Label>
              </g>
            )}
          </g>
        );
      }}
    </AnimStage>
  );
}

export default function ChemAnim4({ theme }) {
  return (
    <AnimList>
      <Trends theme={theme} />
    </AnimList>
  );
}
