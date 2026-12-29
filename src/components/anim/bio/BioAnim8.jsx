import React, { useState } from 'react';
import { AnimStage, AnimList, Label } from '../kit.jsx';
import { Explorer, Chips, FigureExplorer, fig } from './bkit.jsx';

const KID = [
  { id: 'capsule', name: 'রেনাল ক্যাপসুল', at: [69, 59], desc: 'বৃক্ককে সম্পূর্ণ ঘিরে রাখা তন্তুময় আবরণ; ভেতরের অংশকে রক্ষা করে।' },
  { id: 'cortex', name: 'কর্টেক্স', at: [66, 40], desc: 'বাইরের গাঢ় অংশ; নেফ্রনের মালপিজিয়ান অঙ্গ (গ্লোমেরুলাস ও বোম্যানস ক্যাপসুল) এখানে থাকে।' },
  { id: 'medulla', name: 'মেডুলা ও পিরামিড', at: [60, 47], desc: 'ভেতরের অংশ; সাধারণত 8–12টি কোণাকার রেনাল পিরামিড, যাদের অগ্রভাগ প্রসারিত হয়ে রেনাল প্যাপিলা গঠন করে। নেফ্রনের হেনলির লুপ ও সংগ্রাহী নালিকা এখানে।' },
  { id: 'pelvis', name: 'রেনাল পেলভিস', at: [45, 53], desc: 'ইউরেটারের ফানেল আকৃতির প্রশস্ত অংশ; সংগ্রাহী নালিকা থেকে মূত্র এখানে জমে ইউরেটারে যায়।' },
  { id: 'hilus', name: 'হাইলাস ও নালি', at: [26, 50], desc: 'বৃক্কের অবতল পাশের ভাঁজ — এখান দিয়ে রেনাল ধমনি ঢোকে, রেনাল শিরা ও ইউরেটার বের হয়।' },
  { id: 'ureter', name: 'ইউরেটার ও মূত্রথলি', src: fig('185-197'), at: [29, 70], desc: 'প্রতিটি বৃক্ক থেকে একটি ইউরেটার মূত্র মূত্রথলিতে নেয়; মূত্রথলিতে জমা মূত্র মূত্রনালি দিয়ে বের হয়।' },
];

const KID_MORE = [
  { id: 'nephronloc', name: 'নেফ্রন কোথায়', src: fig('187-201'), desc: 'কর্টেক্স ও মেডুলা জুড়ে লক্ষ লক্ষ নেফ্রন; প্রতিটির সংগ্রাহী নালিকা মেডুলার পিরামিড হয়ে পেলভিসে খোলে।' },
];

function Kidney({ theme }) {
  return (
    <FigureExplorer
      theme={theme}
      parts={[...KID, ...KID_MORE]}
      src={fig('186-198')}
      initial="cortex"
      chipLabel="অংশ বাছাই করো"
      title="বৃক্কের লম্বচ্ছেদ: কোথায় কী"
      desc="উদরগহ্বরের পেছনে মেরুদণ্ডের দুই পাশে শিমবিচির মতো দুটি লালচে বৃক্ক। প্রতিটিতে প্রায় 10–12 লক্ষ নেফ্রন। ইউরেটার বাছাই করলে পুরো রেচনতন্ত্রের চিত্র আসবে।"
    />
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
    <FigureExplorer
      theme={theme}
      src={fig('190-204')}
      parts={[
        { id: 'how', name: 'কীভাবে কাজ করে', desc: 'ধমনি থেকে রক্ত নল দিয়ে ডায়ালাইসিস মেশিনে যায়। মেশিনের অর্ধভেদ্য পর্দার নলের এক পাশে রক্ত, অন্য পাশে ডায়ালাইসিস তরল — ইউরিয়া ও অতিরিক্ত লবণ ব্যাপনে তরলে চলে যায়। পরিশোধিত রক্ত শিরা দিয়ে আবার দেহে ফেরে; ব্যবহৃত তরল আলাদা পাত্রে জমা হয়।' },
        { id: 'when', name: 'কখন লাগে', desc: 'দুটি বৃক্ক সম্পূর্ণ বিকল হলে। সাধারণত সপ্তাহে 2–3 বার, প্রতিবার কয়েক ঘণ্টা; ব্যয়বহুল ও সময়সাপেক্ষ। স্থায়ী সমাধান বৃক্ক প্রতিস্থাপন।' },
      ]}
      title="ডায়ালাইসিস: যন্ত্র দিয়ে রক্ত পরিশোধন"
      desc="পাঠ্যবইয়ের চিত্রে রক্তের পথ লাল তীরে দেখানো — হাত থেকে মেশিন, মেশিন থেকে আবার হাতে।"
    />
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
