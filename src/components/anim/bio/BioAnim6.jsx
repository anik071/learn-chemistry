import React, { useState } from 'react';
import { AnimStage, AnimList, Segmented, Slider, Label, Readout } from '../kit.jsx';
import { Explorer } from './bkit.jsx';

const HEART = [
  { id: 'ra', name: 'ডান অলিন্দ', desc: 'ঊর্ধ্ব ও নিম্ন মহাশিরা (ভেনা কাভা) দিয়ে সারা দেহের CO₂-যুক্ত রক্ত এখানে আসে। সংকোচনে ট্রাইকাসপিড কপাটিকা দিয়ে ডান নিলয়ে পাঠায়।' },
  { id: 'rv', name: 'ডান নিলয়', desc: 'পালমোনারি ধমনি দিয়ে CO₂-যুক্ত রক্ত ফুসফুসে পাঠায় (ফুসফুসীয় সংবহন)। ফুসফুস কাছে বলে প্রাচীর বাম নিলয়ের চেয়ে পাতলা।' },
  { id: 'la', name: 'বাম অলিন্দ', desc: 'ফুসফুস থেকে চারটি পালমোনারি শিরা দিয়ে O₂-যুক্ত রক্ত আসে; বাইকাসপিড (মাইট্রাল) কপাটিকা দিয়ে বাম নিলয়ে যায়।' },
  { id: 'lv', name: 'বাম নিলয়', desc: 'হৃৎপিণ্ডের সবচেয়ে পুরু প্রাচীরের প্রকোষ্ঠ; সংকোচনে মহাধমনি (অ্যাওর্টা) দিয়ে O₂-যুক্ত রক্ত সারা দেহে পাঠায় (সিস্টেমিক সংবহন)।' },
  { id: 'valve', name: 'কপাটিকা', desc: 'ডান অলিন্দ-নিলয়ের মাঝে তিন পাল্লার ট্রাইকাসপিড, বাম পাশে দুই পাল্লার বাইকাসপিড বা মাইট্রাল কপাটিকা; ধমনির মুখে অর্ধচন্দ্রাকার কপাটিকা। রক্তকে একমুখী রাখে — উল্টো দিকে যেতে দেয় না। বন্ধ হওয়ার শব্দই “লাব-ডাব”।' },
  { id: 'vessels', name: 'বড় রক্তনালি', desc: 'মহাশিরা: দেহ থেকে ডান অলিন্দে; পালমোনারি ধমনি: ডান নিলয় থেকে ফুসফুসে (একমাত্র ধমনি যাতে CO₂-যুক্ত রক্ত); পালমোনারি শিরা: ফুসফুস থেকে বাম অলিন্দে (একমাত্র শিরা যাতে O₂-যুক্ত রক্ত); মহাধমনি: বাম নিলয় থেকে দেহে।' },
];

function Heart({ theme }) {
  return (
    <Explorer theme={theme} parts={HEART} chipLabel="অংশ বাছাই করো" initial="lv" title="হৃৎপিণ্ড: চার প্রকোষ্ঠ ও রক্তের দ্বিচক্র সংবহন" desc="নীল = CO₂-যুক্ত রক্ত, লাল = O₂-যুক্ত রক্ত। অলিন্দ দুটি একসাথে সংকুচিত হয়ে নিলয়ে রক্ত পাঠায়, তারপর নিলয় দুটি সংকুচিত হয় (সিস্টোল); প্রসারণকে ডায়াস্টোল বলে। ছবিতে হৃৎপিণ্ড সামনে থেকে দেখানো — তাই দেহের ডান পাশ ছবির বামে।">
      {(t, P, active, on) => {
        const beat = 1 + 0.035 * Math.max(0, Math.sin(t * 6.5));
        const blue = P.blue;
        const red = P.red;
        const dot = (pts, col, speed, off) => {
          const u = ((t * speed + off) % 1 + 1) % 1;
          const fi = u * (pts.length - 1);
          const i = Math.floor(fi);
          const f = fi - i;
          const x = pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f;
          const y = pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f;
          return <circle key={`${col}${off}`} cx={x} cy={y} r={5} fill={col} stroke={P.panel} />;
        };
        const rightPath = [[150, 20], [150, 110], [140, 170], [150, 240], [210, 150], [215, 40]];
        const leftPath = [[330, 50], [300, 110], [290, 170], [280, 250], [250, 140], [250, 20]];
        return (
          <g>
            <g transform={`translate(230 175) scale(${beat}) translate(-230 -175)`}>
              {/* vessels */}
              <g opacity={on('vessels')}>
                <rect x={136} y={10} width={30} height={110} rx={12} fill={blue} fillOpacity={0.5} />
                <rect x={136} y={240} width={30} height={90} rx={12} fill={blue} fillOpacity={0.5} />
                <path d="M200 120 Q200 40 160 20" stroke={blue} strokeWidth={22} fill="none" strokeOpacity={0.55} />
                <path d="M250 125 Q240 30 300 20 Q330 20 330 60" stroke={red} strokeWidth={26} fill="none" strokeOpacity={0.55} />
                <path d="M320 110 L370 90 M320 140 L372 140" stroke={red} strokeWidth={12} strokeOpacity={0.55} />
              </g>
              <g opacity={on('ra')}>
                <path d="M120 100 Q120 70 160 70 Q205 72 205 120 L200 165 L125 165 Q115 140 120 100 Z" fill={blue} fillOpacity={0.35} stroke={blue} strokeWidth={active === 'ra' ? 4 : 2} />
              </g>
              <g opacity={on('rv')}>
                <path d="M125 170 L210 170 Q220 240 200 285 Q160 300 135 250 Q120 210 125 170 Z" fill={blue} fillOpacity={0.35} stroke={blue} strokeWidth={active === 'rv' ? 4 : 2} />
              </g>
              <g opacity={on('la')}>
                <path d="M235 120 Q240 75 290 78 Q330 82 325 120 L320 160 L240 160 Z" fill={red} fillOpacity={0.35} stroke={red} strokeWidth={active === 'la' ? 4 : 2} />
              </g>
              <g opacity={on('lv')}>
                <path d="M222 168 L322 165 Q340 240 300 300 Q250 330 215 280 Q205 220 222 168 Z" fill={red} fillOpacity={0.35} stroke={red} strokeWidth={active === 'lv' ? 5 : 2.5} />
              </g>
              <line x1={215} y1={110} x2={215} y2={300} stroke={P.ink} strokeWidth={6} opacity={0.6} />
              <g opacity={on('valve')}>
                {[[140, 168], [165, 168], [190, 168]].map(([x, y], i) => (
                  <path key={i} d={`M${x - 10} ${y} q10 ${12 + 6 * Math.sin(t * 6.5)} 20 0`} fill="none" stroke={P.amber} strokeWidth={3} />
                ))}
                {[[255, 163], [290, 163]].map(([x, y], i) => (
                  <path key={i} d={`M${x - 14} ${y} q14 ${14 + 6 * Math.sin(t * 6.5)} 28 0`} fill="none" stroke={P.amber} strokeWidth={3} />
                ))}
              </g>
            </g>
            {rightPath.length && [0, 0.33, 0.66].map((o) => dot(rightPath, blue, 0.25, o))}
            {[0, 0.33, 0.66].map((o) => dot(leftPath, red, 0.25, o))}
            <rect x={400} y={20} width={226} height={300} rx={16} fill={P.panel} stroke={P.line} />
            <text x={416} y={48} fontSize={13} fontWeight={700} fill={P.muted}>রক্তের পথ</text>
            {['দেহ → মহাশিরা', '→ ডান অলিন্দ → ট্রাইকাসপিড', '→ ডান নিলয় → পালমোনারি ধমনি', '→ ফুসফুস (O₂ গ্রহণ)', '→ পালমোনারি শিরা → বাম অলিন্দ', '→ বাইকাসপিড → বাম নিলয়', '→ মহাধমনি → সারা দেহ'].map((s, i) => (
              <text key={s} x={416} y={80 + i * 32} fontSize={12.5} fill={i < 3 ? blue : i === 3 ? P.emerald : red} fontWeight={600}>
                {s}
              </text>
            ))}
          </g>
        );
      }}
    </Explorer>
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

export default function BioAnim6({ theme }) {
  return (
    <AnimList>
      <Heart theme={theme} />
      <BloodGroups theme={theme} />
      <Osmosis theme={theme} />
      <Transpiration theme={theme} />
    </AnimList>
  );
}
