import React, { useState } from 'react';
import { AnimStage, AnimList, Label } from '../kit.jsx';
import { Explorer, Chips } from './bkit.jsx';

const KID = [
  { id: 'capsule', name: 'রেনাল ক্যাপসুল', desc: 'বৃক্ককে সম্পূর্ণ ঘিরে রাখা তন্তুময় আবরণ; ভেতরের অংশকে রক্ষা করে।' },
  { id: 'cortex', name: 'কর্টেক্স', desc: 'বাইরের গাঢ় অংশ; নেফ্রনের মালপিজিয়ান অঙ্গ (গ্লোমেরুলাস ও বোম্যানস ক্যাপসুল) এখানে থাকে।' },
  { id: 'medulla', name: 'মেডুলা ও পিরামিড', desc: 'ভেতরের অংশ; সাধারণত 8–12টি কোণাকার রেনাল পিরামিড, যাদের অগ্রভাগ প্রসারিত হয়ে রেনাল প্যাপিলা গঠন করে। নেফ্রনের হেনলির লুপ ও সংগ্রাহী নালিকা এখানে।' },
  { id: 'pelvis', name: 'রেনাল পেলভিস', desc: 'ইউরেটারের ফানেল আকৃতির প্রশস্ত অংশ; সংগ্রাহী নালিকা থেকে মূত্র এখানে জমে ইউরেটারে যায়।' },
  { id: 'hilus', name: 'হাইলাস ও নালি', desc: 'বৃক্কের অবতল পাশের ভাঁজ — এখান দিয়ে রেনাল ধমনি ঢোকে, রেনাল শিরা ও ইউরেটার বের হয়।' },
  { id: 'ureter', name: 'ইউরেটার ও মূত্রথলি', desc: 'প্রতিটি বৃক্ক থেকে একটি ইউরেটার মূত্র মূত্রথলিতে নেয়; মূত্রথলিতে জমা মূত্র মূত্রনালি দিয়ে বের হয়।' },
];

function Kidney({ theme }) {
  return (
    <Explorer theme={theme} parts={KID} chipLabel="অংশ বাছাই করো" initial="cortex" title="বৃক্কের লম্বচ্ছেদ: কোথায় কী" desc="উদরগহ্বরের পেছনে মেরুদণ্ডের দুই পাশে, বক্ষপিঞ্জরের নিচে শিমবিচির মতো দুটি লালচে বৃক্ক। প্রতিটিতে প্রায় 10–12 লক্ষ নেফ্রন।">
      {(t, P, active, on) => {
        const C = (id, b) => (active === id ? P.amber : b);
        const drip = (t * 0.6) % 1;
        return (
          <g>
            <g opacity={on('capsule')}>
              <path d="M200 30 C 100 30, 60 120, 80 190 C 100 280, 200 320, 250 260 Q 230 200 260 150 Q 240 90 260 60 C 245 40, 225 30, 200 30 Z" fill="none" stroke={C('capsule', P.ink)} strokeWidth={5} />
            </g>
            <g opacity={on('cortex')}>
              <path d="M200 40 C 110 40, 72 120, 90 190 C 108 270, 200 308, 242 256 Q 222 200 250 150 Q 232 92 252 64 C 238 46, 222 40, 200 40 Z" fill={C('cortex', P.rose)} fillOpacity={0.45} />
            </g>
            <g opacity={on('medulla')}>
              {[[120, 90, -40], [105, 160, -80], [125, 230, -125], [175, 270, -165], [185, 65, -10]].map(([x, y, a], i) => (
                <path key={i} d={`M${x} ${y} l40 -14 l-10 50 Z`} transform={`rotate(${a + 60} ${x} ${y})`} fill={C('medulla', P.red)} fillOpacity={0.6} />
              ))}
            </g>
            <g opacity={on('pelvis')}>
              <path d="M200 110 Q170 160 200 210 Q230 190 248 160 Q232 130 200 110 Z" fill={C('pelvis', P.yellow)} fillOpacity={0.6} stroke={C('pelvis', P.amber)} />
            </g>
            <g opacity={on('hilus')}>
              <path d="M248 140 L330 120" stroke={P.red} strokeWidth={9} />
              <path d="M248 165 L330 160" stroke={P.blue} strokeWidth={9} />
              <text x={336} y={124} fontSize={12} fill={P.red} fontWeight={700}>রেনাল ধমনি</text>
              <text x={336} y={164} fontSize={12} fill={P.blue} fontWeight={700}>রেনাল শিরা</text>
            </g>
            <g opacity={on('ureter')}>
              <path d="M240 175 Q300 230 300 320" stroke={C('ureter', P.amber)} strokeWidth={7} fill="none" />
              <circle cx={300} cy={200 + drip * 120} r={4} fill={P.yellow} />
              <text x={310} y={300} fontSize={12} fill={P.ink} fontWeight={700}>ইউরেটার → মূত্রথলি</text>
            </g>
            <rect x={430} y={30} width={196} height={280} rx={16} fill={P.panel} stroke={P.line} />
            {['মূত্রের ≈ 95% পানি', 'বাকি: ইউরিয়া, ইউরিক এসিড,', 'ক্রিয়েটিনিন, লবণ', 'প্রতি বৃক্কে 10–12 লক্ষ নেফ্রন', 'পিরামিড 8–12টি', 'ইউরিয়া তৈরি হয় যকৃতে'].map((s, i) => (
              <text key={s} x={446} y={64 + i * 38} fontSize={12.5} fill={P.ink}>{s}</text>
            ))}
          </g>
        );
      }}
    </Explorer>
  );
}

const STEPS = [
  { id: 'filter', name: '১. পরিস্রাবণ', desc: 'অ্যাফারেন্ট আর্টারিওল চওড়া, ইফারেন্ট আর্টারিওল সরু — গ্লোমেরুলাসে (প্রায় 50টি কৈশিকনালির জালিকা) উচ্চ চাপ তৈরি হয়। ফলে রক্তের পানি, গ্লুকোজ, অ্যামাইনো এসিড, লবণ, ইউরিয়া ছেঁকে বোম্যানস ক্যাপসুলে আসে; রক্তকণিকা ও বড় প্রোটিন আসে না।' },
  { id: 'reabs', name: '২. পুনঃশোষণ', desc: 'রেনাল টিউব্যুল দিয়ে যাওয়ার সময় দেহের প্রয়োজনীয় পদার্থ — সব গ্লুকোজ, অ্যামাইনো এসিড, অধিকাংশ পানি ও লবণ — আবার কৈশিকনালির রক্তে ফিরে যায় (নির্বাচিত পুনঃশোষণ)।' },
  { id: 'secr', name: '৩. ক্ষরণ', desc: 'রক্তে থেকে যাওয়া কিছু বর্জ্য (ক্রিয়েটিনিন, অতিরিক্ত আয়ন, কিছু ওষুধ) টিউব্যুলের কোষ সরাসরি নালিকায় নিঃসরণ করে।' },
  { id: 'urine', name: '৪. মূত্র', desc: 'যা অবশিষ্ট থাকে তা-ই মূত্র — সংগ্রাহী নালিকা, রেনাল পেলভিস ও ইউরেটার হয়ে মূত্রথলিতে জমে। পানির পুনঃশোষণ নিয়ন্ত্রণ করে বৃক্ক দেহের পানি-লবণের ভারসাম্য (অসমোরেগুলেশন) বজায় রাখে।' },
];

function Nephron({ theme }) {
  const [pin, setPin] = useState(null);
  const PER = 3;
  return (
    <AnimStage
      theme={theme}
      resetKey={pin}
      staticT={2}
      title="নেফ্রনে মূত্র তৈরি"
      desc="নেফ্রন বৃক্কের গঠনগত ও কার্যগত একক — রেনাল করপাসল (মালপিজিয়ান অঙ্গ: গ্লোমেরুলাস + বোম্যানস ক্যাপসুল) ও রেনাল টিউব্যুল (নিকটবর্তী প্যাঁচানো নালিকা, হেনলির লুপ, দূরবর্তী প্যাঁচানো নালিকা) নিয়ে গঠিত। সবুজ = দরকারি পদার্থ (ফেরত যায়), হলুদ = ইউরিয়া (মূত্রে থাকে)।"
      takeaway={null}
      controls={<Chips items={[{ id: 'auto', name: 'নিজে চলুক' }, ...STEPS.map((s, i) => ({ id: String(i), name: s.name }))]} value={pin == null ? 'auto' : String(pin)} onChange={(v) => setPin(v === 'auto' ? null : +v)} label="ধাপ" />}
    >
      {(t, P) => {
        const i = pin != null ? pin : Math.floor(t / PER) % STEPS.length;
        const u = ((t * 0.5) % 1 + 1) % 1;
        const tube = 'M150 120 Q190 140 200 110 Q215 80 240 110 Q255 140 270 110 L280 170 L282 280 Q290 300 300 280 L305 170 Q320 140 340 160 Q360 190 380 150 L400 120 L420 320';
        return (
          <g>
            <circle cx={120} cy={110} r={44} fill={P.sky} fillOpacity={0.08} stroke={P.sky} strokeWidth={4} />
            <path d="M40 80 Q80 90 104 104" stroke={P.red} strokeWidth={10} fill="none" />
            <path d="M104 118 Q70 140 40 150" stroke={P.red} strokeWidth={5} fill="none" />
            {[0, 1, 2, 3, 4].map((k) => (
              <path key={k} d={`M104 ${104 + k * 3} q${16 + k * 4} ${-20 + k * 8} 30 ${k * 4 - 6} q-14 ${10} -30 ${14 - k * 3}`} stroke={P.red} strokeWidth={2.5} fill="none" />
            ))}
            <text x={30} y={70} fontSize={11} fill={P.red}>অ্যাফারেন্ট (চওড়া)</text>
            <text x={20} y={170} fontSize={11} fill={P.red}>ইফারেন্ট (সরু)</text>
            <text x={120} y={180} textAnchor="middle" fontSize={11} fill={P.muted}>গ্লোমেরুলাস + বোম্যানস ক্যাপসুল</text>
            <path d={tube} stroke={P.amber} strokeWidth={14} fill="none" strokeOpacity={0.3} strokeLinejoin="round" />
            <path d={tube} stroke={P.amber} strokeWidth={2} fill="none" />
            <text x={292} y={320} textAnchor="middle" fontSize={11} fill={P.muted}>হেনলির লুপ</text>
            <text x={428} y={330} fontSize={11} fill={P.muted}>সংগ্রাহী নালিকা</text>
            <path d="M330 220 Q380 240 360 300" stroke={P.red} strokeWidth={3} fill="none" strokeDasharray="5 4" />
            {/* particles per step */}
            {i === 0 &&
              [0, 1, 2, 3, 4, 5].map((k) => {
                const f = ((t * 0.7 + k / 6) % 1 + 1) % 1;
                return <circle key={k} cx={110 + f * 40} cy={105 + Math.sin(k) * 15} r={4} fill={k % 3 === 0 ? P.yellow : P.emerald} />;
              })}
            {i === 1 &&
              [0, 1, 2, 3].map((k) => {
                const f = ((t * 0.6 + k / 4) % 1 + 1) % 1;
                return <circle key={k} cx={250 + k * 8} cy={140 + f * 90} r={4.5} fill={P.emerald} opacity={1 - f * 0.5} />;
              })}
            {i === 1 && <text x={200} y={250} fontSize={12} fill={P.emerald} fontWeight={700}>গ্লুকোজ, পানি → রক্তে ফেরত</text>}
            {i === 2 &&
              [0, 1, 2].map((k) => {
                const f = ((t * 0.6 + k / 3) % 1 + 1) % 1;
                return <circle key={k} cx={360 - f * 30} cy={260 - f * 80} r={4.5} fill={P.rose} />;
              })}
            {i === 2 && <text x={360} y={300} fontSize={12} fill={P.rose} fontWeight={700}>ক্রিয়েটিনিন → নালিকায়</text>}
            {i === 3 && [0, 1, 2].map((k) => <circle key={k} cx={410 + 3 * Math.sin(k)} cy={150 + ((u + k / 3) % 1) * 160} r={5} fill={P.yellow} stroke={P.amber} />)}
            <rect x={470} y={30} width={156} height={290} rx={14} fill={P.panel} stroke={P.line} />
            <text x={548} y={58} textAnchor="middle" fontSize={15} fontWeight={700} fill={P.emerald}>{STEPS[i].name}</text>
            <foreignObject x={480} y={68} width={140} height={250}>
              <div xmlns="http://www.w3.org/1999/xhtml" style={{ fontSize: 12, lineHeight: 1.5, color: P.ink }}>{STEPS[i].desc}</div>
            </foreignObject>
          </g>
        );
      }}
    </AnimStage>
  );
}

function Dialysis({ theme }) {
  return (
    <AnimStage
      theme={theme}
      staticT={3}
      title="ডায়ালাইসিস: যন্ত্র দিয়ে রক্ত পরিশোধন"
      desc="বৃক্ক সম্পূর্ণ বিকল হলে রোগীর রক্ত নল দিয়ে ডায়ালাইজারে নেওয়া হয়। সেখানে অর্ধভেদ্য পর্দার অপর পাশে ডায়ালাইসিস তরল থাকে — ইউরিয়া ও অতিরিক্ত লবণ ব্যাপনে রক্ত থেকে তরলে চলে যায়; পরিশোধিত রক্ত আবার দেহে ফেরে।"
      takeaway="ডায়ালাইসিস সাধারণত সপ্তাহে 2–3 বার, প্রতিবার কয়েক ঘণ্টা লাগে এবং ব্যয়বহুল। স্থায়ী সমাধান বৃক্ক প্রতিস্থাপন — জীবিত নিকটাত্মীয় বা মরণোত্তর দাতার বৃক্ক; বাংলাদেশেও সফলভাবে হচ্ছে।"
    >
      {(t, P) => (
        <g>
          <rect x={20} y={110} width={120} height={140} rx={30} fill={P.rose} fillOpacity={0.15} stroke={P.rose} />
          <text x={80} y={186} textAnchor="middle" fontSize={13} fontWeight={700} fill={P.ink}>রোগী</text>
          <path d="M140 150 L250 150" stroke={P.red} strokeWidth={6} />
          <path d="M250 230 L140 230" stroke={P.red} strokeWidth={6} strokeOpacity={0.6} />
          <rect x={250} y={100} width={240} height={170} rx={16} fill={P.sky} fillOpacity={0.12} stroke={P.sky} strokeWidth={2} />
          <rect x={270} y={140} width={200} height={90} rx={45} fill={P.red} fillOpacity={0.12} stroke={P.emerald} strokeWidth={3} strokeDasharray="6 4" />
          <text x={370} y={128} textAnchor="middle" fontSize={11} fill={P.muted}>ডায়ালাইসিস তরল</text>
          <text x={370} y={250} textAnchor="middle" fontSize={11} fill={P.emerald}>অর্ধভেদ্য পর্দা</text>
          {[0, 1, 2, 3, 4].map((k) => {
            const f = ((t * 0.35 + k / 5) % 1 + 1) % 1;
            const x = 280 + f * 180;
            const out = f > 0.4;
            return <circle key={k} cx={x} cy={out ? 185 + (k % 2 ? -1 : 1) * (f - 0.4) * 100 : 185} r={5} fill={P.yellow} stroke={P.amber} />;
          })}
          {[0, 1, 2].map((k) => (
            <ellipse key={k} cx={280 + (((t * 0.35 + k / 3) % 1) * 180)} cy={178 + k * 6} rx={9} ry={6} fill={P.red} />
          ))}
          <text x={560} y={180} textAnchor="middle" fontSize={12} fill={P.ink}>ইউরিয়া (হলুদ)</text>
          <text x={560} y={198} textAnchor="middle" fontSize={12} fill={P.ink}>তরলে চলে যায়</text>
        </g>
      )}
    </AnimStage>
  );
}

export default function BioAnim8({ theme }) {
  return (
    <AnimList>
      <Kidney theme={theme} />
      <Nephron theme={theme} />
      <Dialysis theme={theme} />
    </AnimList>
  );
}
