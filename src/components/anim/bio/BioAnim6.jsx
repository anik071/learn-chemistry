import React, { useState } from 'react';
import { AnimStage, AnimList, Segmented, Slider, Label, Readout } from '../kit.jsx';
import { Explorer, FigureExplorer, fig } from './bkit.jsx';

const HEART = [
  { id: 'ra', name: 'ডান অলিন্দ', at: [22, 37], desc: 'ঊর্ধ্ব ও নিম্ন মহাশিরা (ভেনা কাভা) দিয়ে সারা দেহের CO₂-যুক্ত রক্ত এখানে আসে। সংকোচনে ট্রাইকাসপিড কপাটিকা দিয়ে ডান নিলয়ে পাঠায়।' },
  { id: 'rv', name: 'ডান নিলয়', at: [33, 80], desc: 'পালমোনারি ধমনি দিয়ে CO₂-যুক্ত রক্ত ফুসফুসে পাঠায় (ফুসফুসীয় সংবহন)। ফুসফুস কাছে বলে প্রাচীর বাম নিলয়ের চেয়ে পাতলা।' },
  { id: 'la', name: 'বাম অলিন্দ', at: [68, 50], desc: 'ফুসফুস থেকে চারটি পালমোনারি শিরা দিয়ে O₂-যুক্ত রক্ত আসে; বাইকাসপিড (মাইট্রাল) কপাটিকা দিয়ে বাম নিলয়ে যায়।' },
  { id: 'lv', name: 'বাম নিলয়', at: [57, 76], desc: 'হৃৎপিণ্ডের সবচেয়ে পুরু প্রাচীরের প্রকোষ্ঠ; সংকোচনে মহাধমনি (অ্যাওর্টা) দিয়ে O₂-যুক্ত রক্ত সারা দেহে পাঠায় (সিস্টেমিক সংবহন)।' },
  { id: 'valve', name: 'কপাটিকা', at: [37, 48], desc: 'ডান অলিন্দ-নিলয়ের মাঝে তিন পাল্লার ট্রাইকাসপিড, বাম পাশে দুই পাল্লার বাইকাসপিড বা মাইট্রাল কপাটিকা; ধমনির মুখে অর্ধচন্দ্রাকার কপাটিকা। রক্তকে একমুখী রাখে — উল্টো দিকে যেতে দেয় না। বন্ধ হওয়ার শব্দই “লাব-ডাব”।' },
  { id: 'vessels', name: 'বড় রক্তনালি', at: [56, 12], desc: 'মহাশিরা: দেহ থেকে ডান অলিন্দে; পালমোনারি ধমনি: ডান নিলয় থেকে ফুসফুসে (একমাত্র ধমনি যাতে CO₂-যুক্ত রক্ত); পালমোনারি শিরা: ফুসফুস থেকে বাম অলিন্দে (একমাত্র শিরা যাতে O₂-যুক্ত রক্ত); মহাধমনি: বাম নিলয় থেকে দেহে।' },
];

const HEART_MORE = [
  { id: 'cycle', name: 'হৃৎচক্র', src: fig('152-164'), desc: 'অলিন্দের প্রসারণে রক্ত ঢোকে → অলিন্দের সংকোচনে নিলয়ে যায় → নিলয়ের সংকোচনে (সিস্টোল) রক্ত ধমনিতে বের হয় → নিলয়ের প্রসারণ (ডায়াস্টোল)। একবার সংকোচন ও প্রসারণ = এক হৃৎস্পন্দন।' },
  { id: 'circ', name: 'দেহে রক্ত সংবহন', src: fig('154-166'), desc: 'দ্বিসংবহন: ডান নিলয় → ফুসফুসীয় ধমনি → ফুসফুস (O₂ নেয়) → ফুসফুসীয় শিরা → বাম অলিন্দ; বাম নিলয় → মহাধমনি → সারা দেহ → মহাশিরা → ডান অলিন্দ।' },
  { id: 'pulse', name: 'নাড়ি দেখা', src: fig('155-168'), desc: 'হৃৎপিণ্ডের প্রতিটি সংকোচনে ধমনিতে রক্ত তরঙ্গের মতো চলে, ধমনিগাত্র ফুলে ওঠে ও সংকুচিত হয় — এটাই নাড়িস্পন্দন। কব্জির ধমনির ওপর আঙুল রেখে তা অনুভব করা যায়।' },
];

function Heart({ theme }) {
  return (
    <FigureExplorer
      theme={theme}
      parts={[...HEART, ...HEART_MORE]}
      src={fig('151-163')}
      initial="lv"
      chipLabel="অংশ বাছাই করো"
      title="মানব হৃৎপিণ্ড: চার প্রকোষ্ঠ ও রক্তপ্রবাহ"
      desc="পাঠ্যবইয়ের চিত্রে নীল = CO₂-যুক্ত রক্ত (ডান পাশ), লাল = O₂-যুক্ত রক্ত (বাম পাশ); তীর দিয়ে রক্তপ্রবাহের দিক দেখানো। অংশ বাছাই করো, হৃৎচক্র ও সংবহনের চিত্রও দেখো।"
    />
  );
}

const GROUPS = ['A', 'B', 'AB', 'O'];
const ANTIGEN = { A: ['A'], B: ['B'], AB: ['A', 'B'], O: [] };
const ANTIBODY = { A: ['b'], B: ['a'], AB: [], O: ['a', 'b'] };

function BloodGroups({ theme }) {
  const [donor, setDonor] = useState('O');
  const [rec, setRec] = useState('A');
  const [dRh, setDRh] = useState('-');
  const [rRh, setRRh] = useState('+');
  const aboClash = ANTIGEN[donor].some((ag) => ANTIBODY[rec].includes(ag.toLowerCase()));
  const rhClash = dRh === '+' && rRh === '-';
  const ok = !aboClash && !rhClash;
  return (
    <AnimStage
      theme={theme}
      resetKey={`${donor}${rec}${dRh}${rRh}`}
      staticT={3}
      title="রক্তের গ্রুপ: কে কাকে রক্ত দিতে পারে?"
      desc="কার্ল ল্যান্ডস্টেইনার (1901) রক্তকে A, B, AB ও O — চার গ্রুপে ভাগ করেন। দাতার লোহিত কণিকার অ্যান্টিজেন গ্রহীতার রক্তরসের অ্যান্টিবডির সাথে মিললে কণিকা জমাট বেঁধে যায় (অ্যাগ্লুটিনেশন)। সঙ্গে রেসাস (Rh) ফ্যাক্টরও মেলাতে হয়।"
      takeaway={ok ? `${donor}${dRh} থেকে ${rec}${rRh} — রক্ত দেওয়া যাবে।` : `${donor}${dRh} থেকে ${rec}${rRh} — দেওয়া যাবে না: ${aboClash ? `দাতার ${ANTIGEN[donor].join(' ও ')} অ্যান্টিজেন গ্রহীতার অ্যান্টিবডির সাথে বিক্রিয়া করবে` : ''}${aboClash && rhClash ? '; ' : ''}${rhClash ? 'Rh+ রক্ত Rh− ব্যক্তিকে দেওয়া যায় না' : ''}। O− সর্বজনীন দাতা, AB+ সর্বজনীন গ্রহীতা।`}
      controls={
        <>
          <Segmented theme={theme} label="দাতা" value={donor} onChange={setDonor} options={GROUPS.map((g) => ({ value: g, label: g }))} />
          <Segmented theme={theme} label="দাতার Rh" value={dRh} onChange={setDRh} options={[{ value: '+', label: 'পজিটিভ' }, { value: '-', label: 'নেগেটিভ' }]} />
          <Segmented theme={theme} label="গ্রহীতা" value={rec} onChange={setRec} options={GROUPS.map((g) => ({ value: g, label: g }))} />
          <Segmented theme={theme} label="গ্রহীতার Rh" value={rRh} onChange={setRRh} options={[{ value: '+', label: 'পজিটিভ' }, { value: '-', label: 'নেগেটিভ' }]} />
        </>
      }
      readouts={<Readout label="ফলাফল" value={ok ? 'নিরাপদ' : 'জমাট বাঁধবে'} tone={ok ? 'emerald' : 'rose'} />}
    >
      {(t, P) => {
        const clump = ok ? 0 : Math.min(1, t / 2);
        const cells = Array.from({ length: 12 }, (_, i) => {
          const bx = 360 + (i % 4) * 55 + Math.sin(t * 1.5 + i) * 8 * (1 - clump);
          const by = 110 + Math.floor(i / 4) * 60 + Math.cos(t * 1.3 + i) * 8 * (1 - clump);
          const cx = 440 + Math.cos(i) * 34;
          const cy = 170 + Math.sin(i * 1.7) * 30;
          return [bx + (cx - bx) * clump, by + (cy - by) * clump];
        });
        const rbc = (x, y, ags, k) => (
          <g key={k}>
            <ellipse cx={x} cy={y} rx={18} ry={13} fill={P.red} fillOpacity={0.75} />
            <ellipse cx={x} cy={y} rx={7} ry={5} fill={P.panel} fillOpacity={0.35} />
            {ags.map((a, j) => (
              <text key={a} x={x - 6 + j * 12} y={y - 15} fontSize={10} fontWeight={700} fill={P.ink}>
                {a}
              </text>
            ))}
          </g>
        );
        return (
          <g>
            <text x={30} y={40} fontSize={14} fontWeight={700} fill={P.ink}>দাতা: {donor}{dRh}</text>
            {rbc(80, 100, ANTIGEN[donor], 'd1')}
            {rbc(140, 130, ANTIGEN[donor], 'd2')}
            <text x={30} y={186} fontSize={12} fill={P.muted}>লোহিত কণিকার অ্যান্টিজেন: {ANTIGEN[donor].join(', ') || 'নেই'}</text>
            <text x={30} y={226} fontSize={14} fontWeight={700} fill={P.ink}>গ্রহীতা: {rec}{rRh}</text>
            <text x={30} y={252} fontSize={12} fill={P.muted}>রক্তরসের অ্যান্টিবডি: {ANTIBODY[rec].join(', ') || 'নেই'}</text>
            <rect x={330} y={60} width={290} height={240} rx={20} fill={P.yellow} fillOpacity={0.12} stroke={P.amber} strokeDasharray="6 5" />
            <text x={475} y={50} textAnchor="middle" fontSize={12} fill={P.muted}>গ্রহীতার রক্তে দাতার কণিকা</text>
            {cells.map(([x, y], i) => rbc(x, y, ANTIGEN[donor], i))}
            {!ok && clump > 0.9 && (
              <text x={475} y={285} textAnchor="middle" fontSize={15} fontWeight={700} fill={P.rose}>
                জমাট বেঁধেছে!
              </text>
            )}
            {ANTIBODY[rec].map((ab, i) => (
              <text key={ab} x={350 + i * 240 + Math.sin(t * 2 + i) * 6} y={80} fontSize={14} fontWeight={700} fill={P.blue}>
                অ্যান্টিবডি-{ab}
              </text>
            ))}
          </g>
        );
      }}
    </AnimStage>
  );
}

function Osmosis({ theme }) {
  const [sugar, setSugar] = useState(60);
  return (
    <AnimStage
      theme={theme}
      resetKey={sugar}
      staticT={8}
      title="অভিস্রবণ: অর্ধভেদ্য পর্দা দিয়ে শুধু পানি চলে"
      desc="বাম পাশে বিশুদ্ধ পানি, ডান পাশে চিনির দ্রবণ, মাঝে অর্ধভেদ্য পর্দা — পানির অণু (নীল) পার হতে পারে, চিনির বড় অণু (হলুদ) পারে না। দ্রাবক (পানি) তার বেশি ঘনত্বের দিক থেকে কম ঘনত্বের দিকে যায় — ডান পাশের তল উঠে যায়।"
      takeaway={`ডান পাশে চিনি যত বেশি (${sugar}%), পানির ঘনত্ব তত কম, অভিস্রবণ তত বেশি। মূলরোম এভাবেই মাটি থেকে পানি শোষণ করে। ব্যাপনে দ্রব ও দ্রাবক দুটোই ছড়ায়; অভিস্রবণ দ্রাবকের ব্যাপন — পর্দা লাগে।`}
      controls={<Slider label="ডান পাশে চিনির ঘনত্ব" value={sugar} min={0} max={100} unit="%" onChange={setSugar} />}
      readouts={<Readout label="শেষে তলের পার্থক্য" value={sugar ? `${Math.round(sugar * 1.4)} মিমি` : 'নেই'} />}
    >
      {(t, P) => {
        const k = Math.min(1, t / 7);
        const rise = (sugar / 100) * 70 * k;
        const levelL = 120 + rise;
        const levelR = 120 - rise;
        return (
          <g>
            <rect x={80} y={60} width={460} height={250} rx={8} fill="none" stroke={P.ink} strokeWidth={3} />
            <rect x={83} y={levelL} width={225} height={307 - levelL} fill={P.sky} fillOpacity={0.25} />
            <rect x={312} y={levelR} width={225} height={307 - levelR} fill={P.amber} fillOpacity={0.15 + sugar / 400} />
            <line x1={310} y1={60} x2={310} y2={310} stroke={P.emerald} strokeWidth={4} strokeDasharray="10 4" />
            <text x={310} y={52} textAnchor="middle" fontSize={12} fill={P.emerald} fontWeight={700}>অর্ধভেদ্য পর্দা</text>
            {Array.from({ length: 14 }, (_, i) => {
              const cross = sugar > 0 && i % 3 === 0;
              const ph = (t * 0.5 + i * 0.13) % 1;
              const x = cross ? 110 + ph * 380 : 100 + ((i * 47) % 190) + Math.sin(t * 2 + i) * 10;
              const y = Math.max(levelL + 12, 140 + ((i * 31) % 150)) + Math.cos(t * 2 + i) * 6;
              return <circle key={i} cx={x} cy={Math.min(296, x > 310 ? Math.max(levelR + 12, y) : y)} r={5} fill={P.blue} />;
            })}
            {Array.from({ length: Math.round(sugar / 8) }, (_, i) => (
              <rect key={i} x={340 + ((i * 53) % 170) + Math.sin(t + i) * 6} y={Math.max(levelR + 14, 150 + ((i * 37) % 140))} width={14} height={14} rx={3} fill={P.yellow} stroke={P.amber} />
            ))}
            <text x={195} y={330} textAnchor="middle" fontSize={13} fill={P.ink} fontWeight={700}>বিশুদ্ধ পানি</text>
            <text x={425} y={330} textAnchor="middle" fontSize={13} fill={P.ink} fontWeight={700}>চিনির দ্রবণ</text>
          </g>
        );
      }}
    </AnimStage>
  );
}

function Transpiration({ theme }) {
  const [temp, setTemp] = useState(30);
  const [hum, setHum] = useState(50);
  const [wind, setWind] = useState(40);
  const rate = Math.max(0.05, Math.min(1, (temp / 45) * 0.5 + ((100 - hum) / 100) * 0.35 + (wind / 100) * 0.25));
  return (
    <AnimStage
      theme={theme}
      resetKey="tr"
      staticT={4}
      title="প্রস্বেদন টানে পানি মূল থেকে পাতায় ওঠে"
      desc="পাতার পত্ররন্ধ্র দিয়ে পানি বাষ্প হয়ে বেরিয়ে গেলে পাতার কোষে ব্যাপন চাপ ঘাটতি হয়; তা কোষ থেকে কোষে মূলরোম পর্যন্ত ছড়িয়ে জাইলেমে একটি অবিচ্ছিন্ন পানির স্তম্ভকে ওপরে টানে (প্রস্বেদন টান + কৈশিক ক্রিয়া + মূলজ চাপ)। মূলরোম অভিস্রবণে মাটি থেকে পানি নেয়।"
      takeaway={`প্রস্বেদনের হার ≈ ${Math.round(rate * 100)}%। তাপমাত্রা ও বাতাস বাড়লে, আর্দ্রতা কমলে হার বাড়ে। মোট প্রস্বেদনের 90–95% হয় পত্ররন্ধ্র দিয়ে; বাকিটা কিউটিকল (কিউটিকুলার) ও লেন্টিসেল (লেন্টিকুলার) দিয়ে।`}
      controls={
        <>
          <Slider label="তাপমাত্রা" value={temp} min={10} max={45} unit="°C" onChange={setTemp} />
          <Slider label="বাতাসের আর্দ্রতা" value={hum} min={10} max={100} unit="%" onChange={setHum} />
          <Slider label="বায়ুপ্রবাহ" value={wind} min={0} max={100} unit="%" onChange={setWind} />
        </>
      }
      readouts={<Readout label="প্রস্বেদনের হার" value={`${Math.round(rate * 100)}%`} />}
    >
      {(t, P) => {
        const sp = 0.15 + rate * 0.5;
        return (
          <g>
            <rect x={0} y={260} width={640} height={80} fill={P.amber} fillOpacity={0.15} />
            <text x={20} y={330} fontSize={12} fill={P.muted}>মাটি</text>
            <rect x={230} y={60} width={24} height={210} fill={P.lime} fillOpacity={0.5} />
            <rect x={238} y={60} width={8} height={240} fill={P.sky} fillOpacity={0.45} />
            {[[-1, 280], [1, 290], [-1, 305], [1, 315]].map(([s, y], i) => (
              <path key={i} d={`M242 ${y - 20} Q${242 + s * 60} ${y} ${242 + s * 110} ${y + 6}`} stroke={P.lime} strokeWidth={4} fill="none" />
            ))}
            {[0, 1, 2, 3, 4, 5].map((i) => {
              const u = ((t * sp + i / 6) % 1 + 1) % 1;
              return <circle key={i} cx={242} cy={300 - u * 240} r={4.5} fill={P.blue} />;
            })}
            {[[-1, 90], [1, 120], [-1, 160]].map(([s, y], i) => (
              <g key={i}>
                <path d={`M242 ${y} Q${242 + s * 90} ${y - 40} ${242 + s * 170} ${y - 10} Q${242 + s * 90} ${y + 26} 242 ${y}`} fill={P.emerald} fillOpacity={0.4} stroke={P.emerald} strokeWidth={2} />
                {[0, 1, 2].map((j) => {
                  const u = ((t * sp * 1.2 + j / 3 + i * 0.2) % 1 + 1) % 1;
                  return (
                    <circle key={j} cx={242 + s * (120 + u * 90 + wind * 0.6 * u)} cy={y - 10 - u * 50} r={4} fill={P.sky} opacity={(1 - u) * (0.4 + rate * 0.6)} />
                  );
                })}
              </g>
            ))}
            <text x={470} y={60} fontSize={12} fill={P.sky} fontWeight={700}>জলীয় বাষ্প ↗</text>
            <text x={262} y={250} fontSize={12} fill={P.blue} fontWeight={700}>জাইলেমে পানির স্তম্ভ ↑</text>
            <text x={380} y={320} fontSize={12} fill={P.ink}>মূলরোম: অভিস্রবণে শোষণ</text>
            <rect x={470} y={120} width={150} height={120} rx={12} fill={P.panel} stroke={P.line} />
            <rect x={490} y={220 - 90 * rate} width={40} height={90 * rate} rx={6} fill={P.sky} fillOpacity={0.6} />
            <text x={545} y={160} fontSize={12} fill={P.ink}>হার</text>
            <text x={545} y={180} fontSize={15} fontWeight={700} fill={P.ink}>{Math.round(rate * 100)}%</text>
          </g>
        );
      }}
    </AnimStage>
  );
}

const BLOOD = [
  { id: 'plasma', name: 'রক্তরস', at: [69, 74], desc: 'রক্তের প্রায় 55% — হালকা হলুদ তরল; খাদ্যসার, হরমোন, এনজাইম, বর্জ্য ও লবণ পরিবহন করে।' },
  { id: 'rbc', name: 'লোহিত রক্তকণিকা', at: [55, 87], desc: 'দ্বি-অবতল চাকতির মতো, নিউক্লিয়াসবিহীন; হিমোগ্লোবিনের জন্য লাল। প্রতি ঘনমিলিমিটারে প্রায় 50 লাখ, আয়ু প্রায় 120 দিন; O₂ ও কিছু CO₂ পরিবহন করে।' },
  { id: 'wbc', name: 'শ্বেত রক্তকণিকা', at: [62, 60], desc: 'নিউক্লিয়াসযুক্ত, বর্ণহীন; ফ্যাগোসাইটোসিসে জীবাণু ভক্ষণ করে ও অ্যান্টিবডি তৈরি করে রোগ প্রতিরোধ করে।' },
  { id: 'platelet', name: 'অণুচক্রিকা', at: [64, 32], desc: 'ক্ষুদ্র, নিউক্লিয়াসবিহীন কণিকা; কেটে গেলে রক্ত জমাট বাঁধতে সাহায্য করে। আয়ু 5–10 দিন।' },
  { id: 'smear', name: 'অণুবীক্ষণে রক্ত', src: fig('142-155'), desc: 'আসল রক্তের স্লাইড — অসংখ্য লোহিত কণিকার মাঝে কয়েকটি শ্বেত কণিকা (তীর চিহ্নিত)।' },
  { id: 'wbctypes', name: 'শ্বেত কণিকার প্রকার', src: fig('145-160'), desc: 'দানাদার: নিউট্রোফিল, ইওসিনোফিল, বেসোফিল; অদানাদার: লিম্ফোসাইট ও মনোসাইট।' },
  { id: 'phago', name: 'ফ্যাগোসাইটোসিস', src: fig('144-158'), desc: 'শ্বেত কণিকা ক্ষণপদ দিয়ে জীবাণুকে ঘিরে ধরে দেহের ভেতরে নিয়ে হজম করে ফেলে।' },
  { id: 'vessel', name: 'ধমনি, শিরা ও কৈশিক জালিকা', src: fig('153-165'), desc: 'ধমনির প্রাচীর পুরু ও স্থিতিস্থাপক, কপাটিকা নেই; শিরার প্রাচীর পাতলা, কপাটিকা আছে; দুইয়ের মাঝে এক কোষ পুরু প্রাচীরের কৈশিক জালিকায় বিনিময় হয়।' },
  { id: 'donor', name: 'কে কাকে রক্ত দিতে পারে', src: fig('148-162'), desc: 'O− সর্বজনীন দাতা, AB+ সর্বজনীন গ্রহীতা। রক্ত দেওয়ার আগে ABO ও Rh দুটোই মিলিয়ে নিতে হয়।' },
];

function Blood({ theme }) {
  return (
    <FigureExplorer
      theme={theme}
      parts={BLOOD}
      src={fig('143-157')}
      initial="rbc"
      chipLabel="উপাদান বাছাই করো"
      title="রক্তের উপাদান ও রক্তনালি"
      desc="রক্ত তরল যোজক টিস্যু: রক্তরস (≈55%) ও রক্তকণিকা (≈45%)। চিত্রে চারটি উপাদান চিনে নাও; বাকি নামগুলো বাছাই করলে অণুবীক্ষণের আসল ছবি ও অন্যান্য চিত্র আসবে।"
    />
  );
}

export default function BioAnim6({ theme }) {
  return (
    <AnimList>
      <Heart theme={theme} />
      <Blood theme={theme} />
      <BloodGroups theme={theme} />
      <Osmosis theme={theme} />
      <Transpiration theme={theme} />
    </AnimList>
  );
}
