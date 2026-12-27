import React, { useState } from 'react';
import { AnimStage, AnimList, Slider, Segmented, Readout } from '../kit.jsx';
import { Explorer, Chips } from './bkit.jsx';

const SK = [
  { id: 'skull', name: 'করোটি', desc: 'মস্তিষ্ককে ঘিরে রক্ষা করে। করোটির হাড়গুলো নিশ্চল (অনড়) অস্থিসন্ধিতে জোড়া — নাড়ানো যায় না।' },
  { id: 'spine', name: 'মেরুদণ্ড', desc: 'একটির ওপর একটি কশেরুকা দিয়ে গঠিত; ভেতরে মেরুরজ্জু সুরক্ষিত থাকে। কশেরুকার মাঝের সন্ধি ঈষৎ সচল — তাই দেহ সামনে, পেছনে ও পাশে বাঁকানো যায়।' },
  { id: 'ribs', name: 'বক্ষপিঞ্জর', desc: 'পর্শুকা (পাঁজর) ও স্টার্নাম মিলে খাঁচার মতো গঠন — হৃৎপিণ্ড ও ফুসফুসকে রক্ষা করে এবং শ্বাসকার্যে ওঠানামা করে।' },
  { id: 'arm', name: 'হাত (বাহু)', desc: 'হিউমেরাস, রেডিয়াস-আলনা, কব্জি ও আঙুলের অস্থি। কাঁধে বল ও কোটর সন্ধি, কনুইয়ে কব্জা সন্ধি।' },
  { id: 'pelvis', name: 'শ্রোণিচক্র', desc: 'নিতম্বের অস্থিচক্র; দেহের ভার পায়ে স্থানান্তর করে এবং উদরের নিচের অঙ্গ রক্ষা করে। ফিমারের সাথে বল ও কোটর সন্ধি।' },
  { id: 'leg', name: 'পা', desc: 'ফিমার (দেহের দীর্ঘতম অস্থি), টিবিয়া-ফিবুলা, গোড়ালি ও পায়ের পাতার অস্থি। হাঁটুতে কব্জা সন্ধি — দেহের ভার বহন ও চলন।' },
];

function Skeleton({ theme }) {
  return (
    <Explorer
      theme={theme}
      parts={SK}
      initial="spine"
      chipLabel="অংশ বাছাই করো"
      title="মানবকঙ্কাল: 206টি অস্থির কাঠামো"
      desc="লম্বা, ছোট, চ্যাপ্টা ও অসমান মোট 206টি অস্থি দিয়ে পূর্ণবয়স্ক মানুষের অন্তঃকঙ্কাল। নখ, চুল, লোম বহিঃকঙ্কালের অংশ। কঙ্কাল আকার দেয়, অঙ্গ রক্ষা করে, ভার বহন করে, চলনে সাহায্য করে এবং অস্থিমজ্জায় লোহিত কণিকা তৈরি করে।"
    >
      {(t, P, active, on) => {
        const C = (id) => (active === id ? P.amber : P.ink);
        const W = (id) => (active === id ? 5 : 3.5);
        const sw = Math.sin(t * 2) * 4;
        return (
          <g strokeLinecap="round" fill="none">
            <g transform="translate(52 6) scale(0.74)">
            <g opacity={on('skull')}>
              <ellipse cx={200} cy={52} rx={30} ry={34} stroke={C('skull')} strokeWidth={W('skull')} />
              <circle cx={189} cy={50} r={6} fill={C('skull')} />
              <circle cx={211} cy={50} r={6} fill={C('skull')} />
              <path d="M186 74 Q200 84 214 74" stroke={C('skull')} strokeWidth={2.5} />
            </g>
            <g opacity={on('spine')}>
              {Array.from({ length: 12 }).map((_, k) => (
                <rect key={k} x={194} y={92 + k * 13} width={12} height={9} rx={3} fill={C('spine')} fillOpacity={0.85} />
              ))}
            </g>
            <g opacity={on('ribs')}>
              {[0, 1, 2, 3, 4, 5].map((k) => (
                <g key={k}>
                  <path d={`M200 ${108 + k * 12} Q${160 - k * 2} ${104 + k * 12} ${168 + k * 2} ${132 + k * 12}`} stroke={C('ribs')} strokeWidth={W('ribs') - 1} />
                  <path d={`M200 ${108 + k * 12} Q${240 + k * 2} ${104 + k * 12} ${232 - k * 2} ${132 + k * 12}`} stroke={C('ribs')} strokeWidth={W('ribs') - 1} />
                </g>
              ))}
            </g>
            <g opacity={on('arm')}>
              <path d={`M170 100 L140 106 L130 170 L${122 + sw} 228`} stroke={C('arm')} strokeWidth={W('arm')} />
              <path d={`M230 100 L260 106 L270 170 L${278 - sw} 228`} stroke={C('arm')} strokeWidth={W('arm')} />
              <circle cx={140} cy={106} r={6} fill={C('arm')} />
              <circle cx={260} cy={106} r={6} fill={C('arm')} />
              <circle cx={130} cy={170} r={5} fill={P.panel} stroke={C('arm')} strokeWidth={2.5} />
              <circle cx={270} cy={170} r={5} fill={P.panel} stroke={C('arm')} strokeWidth={2.5} />
            </g>
            <g opacity={on('pelvis')}>
              <path d="M168 252 Q200 236 232 252 Q236 276 214 286 L186 286 Q164 276 168 252 Z" stroke={C('pelvis')} strokeWidth={W('pelvis')} />
            </g>
            <g opacity={on('leg')}>
              <path d="M180 284 L174 360 L172 432" stroke={C('leg')} strokeWidth={W('leg')} />
              <path d="M220 284 L226 360 L228 432" stroke={C('leg')} strokeWidth={W('leg')} />
              <circle cx={174} cy={360} r={6} fill={P.panel} stroke={C('leg')} strokeWidth={2.5} />
              <circle cx={226} cy={360} r={6} fill={P.panel} stroke={C('leg')} strokeWidth={2.5} />
            </g>
            </g>
            <rect x={340} y={26} width={286} height={290} rx={16} fill={P.panel} stroke={P.line} />
            <text x={360} y={56} fontSize={14} fontWeight={700} fill={P.emerald}>অস্থিসন্ধির ধরন</text>
            {[
              ['নিশ্চল', 'করোটি', P.muted],
              ['ঈষৎ সচল', 'মেরুদণ্ড', P.sky],
              ['পূর্ণ সচল: বল ও কোটর', 'কাঁধ, নিতম্ব', P.emerald],
              ['পূর্ণ সচল: কব্জা', 'কনুই, হাঁটু, আঙুল', P.amber],
            ].map(([a, b, c], i) => (
              <g key={a}>
                <circle cx={368} cy={86 + i * 52} r={6} fill={c} />
                <text x={382} y={90 + i * 52} fontSize={13} fontWeight={700} fill={P.ink}>{a}</text>
                <text x={382} y={108 + i * 52} fontSize={12} fill={P.muted}>{b}</text>
              </g>
            ))}
            <text x={360} y={300} fontSize={11.5} fill={P.muted}>○ চিহ্ন = কব্জা সন্ধি · ● = বল ও কোটর</text>
          </g>
        );
      }}
    </Explorer>
  );
}

function Elbow({ theme }) {
  const [mode, setMode] = useState('auto');
  const [ang, setAng] = useState(60);
  return (
    <AnimStage
      theme={theme}
      resetKey={mode}
      staticT={1}
      title="বাইসেপস ও ট্রাইসেপস: বিপরীত জুটির কাজ"
      desc="পেশি শুধু টানতে পারে, ঠেলতে পারে না। তাই কনুই ভাঁজ করতে বাইসেপস সংকুচিত হয়ে রেডিয়াস-আলনাকে ওপরে টানে আর ট্রাইসেপস শিথিল হয়; সোজা করতে ঠিক উল্টোটা। পেশির প্রান্ত টেনডন দিয়ে অস্থিতে আটকানো।"
      takeaway="টেনডন: পেশি ↔ অস্থি (দৃঢ়, কম স্থিতিস্থাপক, সাদা তন্তুগুচ্ছ)। লিগামেন্ট: অস্থি ↔ অস্থি (কোমল অথচ দৃঢ়, পীত স্থিতিস্থাপক তন্তু বেশি)।"
      controls={
        <>
          <Segmented theme={theme} label="চালনা" value={mode} onChange={setMode} options={[{ value: 'auto', label: 'নিজে চলুক' }, { value: 'hand', label: 'হাতে চালাও' }]} />
          {mode === 'hand' && <Slider label="কনুইয়ের কোণ" value={ang} min={30} max={170} step={5} unit="°" onChange={setAng} />}
        </>
      }
    >
      {(t, P) => {
        const a = mode === 'auto' ? 100 + 65 * Math.sin(t * 1.2) : ang;
        const flex = (170 - a) / 140; // 0 straight → 1 bent
        const sx = 200, sy = 50, ex = 200, ey = 180;
        const rad = ((180 - a) * Math.PI) / 180;
        const handX = ex + 125 * Math.sin(rad);
        const handY = ey + 125 * Math.cos(rad);
        const insX = ex + 30 * Math.sin(rad);
        const insY = ey + 30 * Math.cos(rad);
        const bThick = 14 + flex * 16;
        const tThick = 26 - flex * 12;
        return (
          <g>
            <line x1={sx} y1={sy} x2={ex} y2={ey} stroke={P.ink} strokeWidth={12} strokeLinecap="round" />
            <line x1={ex} y1={ey} x2={handX} y2={handY} stroke={P.ink} strokeWidth={10} strokeLinecap="round" />
            <circle cx={handX} cy={handY} r={16} fill={P.faint} stroke={P.ink} strokeWidth={3} />
            <circle cx={ex} cy={ey} r={9} fill={P.panel} stroke={P.ink} strokeWidth={3} />
            {/* biceps: front (right side) */}
            <path d={`M${sx + 8} ${sy + 10} Q${sx + 8 + bThick * 1.6} ${(sy + ey) / 2} ${insX + 6} ${insY}`} stroke={P.rose} strokeWidth={bThick} fill="none" strokeLinecap="round" opacity={0.85} />
            {/* triceps: back */}
            <path d={`M${sx - 8} ${sy + 10} Q${sx - 8 - tThick * 1.4} ${(sy + ey) / 2} ${ex - 6} ${ey + 10}`} stroke={P.sky} strokeWidth={tThick} fill="none" strokeLinecap="round" opacity={0.8} />
            <line x1={insX + 6} y1={insY} x2={insX} y2={insY} stroke={P.white} strokeWidth={4} />
            <text x={sx + 40 + bThick} y={120} fontSize={13} fontWeight={700} fill={P.rose}>বাইসেপস</text>
            <text x={sx - 110 - tThick} y={120} fontSize={13} fontWeight={700} fill={P.sky}>ট্রাইসেপস</text>
            <text x={sx - 40} y={sy - 12} fontSize={11} fill={P.muted}>হিউমেরাস</text>
            <text x={ex + 14} y={ey + 22} fontSize={11} fill={P.muted}>কনুই (কব্জা সন্ধি)</text>
            <rect x={430} y={40} width={196} height={260} rx={16} fill={P.panel} stroke={P.line} />
            <text x={528} y={72} textAnchor="middle" fontSize={14} fontWeight={700} fill={P.ink}>কোণ {Math.round(a)}°</text>
            <text x={446} y={110} fontSize={13} fill={P.rose} fontWeight={700}>বাইসেপস: {flex > 0.5 ? 'সংকুচিত' : 'শিথিল'}</text>
            <rect x={446} y={120} width={160} height={10} rx={5} fill={P.faint} />
            <rect x={446} y={120} width={160 * flex} height={10} rx={5} fill={P.rose} />
            <text x={446} y={162} fontSize={13} fill={P.sky} fontWeight={700}>ট্রাইসেপস: {flex > 0.5 ? 'শিথিল' : 'সংকুচিত'}</text>
            <rect x={446} y={172} width={160} height={10} rx={5} fill={P.faint} />
            <rect x={446} y={172} width={160 * (1 - flex)} height={10} rx={5} fill={P.sky} />
            <text x={446} y={220} fontSize={12} fill={P.muted}>দুই পেশি একসাথে</text>
            <text x={446} y={238} fontSize={12} fill={P.muted}>সংকুচিত হয় না — একটি</text>
            <text x={446} y={256} fontSize={12} fill={P.muted}>টানে, অন্যটি ছাড়ে।</text>
          </g>
        );
      }}
    </AnimStage>
  );
}

const JOINTS = [
  { id: 'fixed', name: 'নিশ্চল', desc: 'হাড়গুলো খাঁজে খাঁজে আটকানো, একেবারে নড়ে না — করোটিকা অস্থিসন্ধি।' },
  { id: 'slight', name: 'ঈষৎ সচল', desc: 'মাঝে তরুণাস্থির চাকতি; অল্প নড়ে — কশেরুকার সন্ধি (দেহ বাঁকানো যায়)।' },
  { id: 'hinge', name: 'কব্জা', desc: 'দরজার কব্জার মতো এক তলে (সামনে-পেছনে) নড়ে — কনুই, হাঁটু, আঙুল।' },
  { id: 'ball', name: 'বল ও কোটর', desc: 'এক অস্থির গোল মাথা অন্যটির পেয়ালার মতো কোটরে বসানো — সবদিকে ঘোরে; কাঁধ ও নিতম্ব।' },
];

function Joints({ theme }) {
  const [j, setJ] = useState('hinge');
  const info = JOINTS.find((x) => x.id === j);
  return (
    <AnimStage
      theme={theme}
      resetKey={j}
      staticT={1.2}
      title="অস্থিসন্ধি: কোনটি কতটা নড়ে"
      desc="দুই বা ততোধিক অস্থির সংযোগস্থল অস্থিসন্ধি। পূর্ণ সচল সন্ধিগুলো সাইনোভিয়াল সন্ধি — অস্থিপ্রান্ত তরুণাস্থিতে মোড়া, মাঝে পিচ্ছিল সাইনোভিয়াল রস, আর লিগামেন্ট-ঘেরা মজবুত ক্যাপসুল।"
      takeaway={info.desc}
      controls={<Chips items={JOINTS} value={j} onChange={setJ} label="সন্ধির ধরন" />}
    >
      {(t, P) => {
        const cx = 240, cy = 170;
        let body = null;
        if (j === 'fixed') {
          const zig = Array.from({ length: 9 }).map((_, k) => `${120 + k * 30} ${170 + (k % 2 ? 12 : -12)}`).join(' L');
          body = (
            <g>
              <path d={`M110 60 L370 60 L370 170 L${zig.split(' L').reverse().join(' L')} Z`} fill={P.faint} stroke={P.ink} strokeWidth={3} />
              <path d={`M110 280 L370 280 L370 170 L${zig.split(' L').reverse().join(' L')} Z`} fill={P.faint} stroke={P.ink} strokeWidth={3} opacity={0.8} />
              <path d={`M${zig}`} stroke={P.amber} strokeWidth={3} fill="none" />
            </g>
          );
        } else if (j === 'slight') {
          const b = Math.sin(t * 1.5) * 4;
          body = (
            <g>
              {[0, 1, 2].map((k) => (
                <g key={k} transform={`rotate(${b * (k - 1)} ${cx} ${80 + k * 80})`}>
                  <rect x={cx - 60} y={50 + k * 80} width={120} height={52} rx={10} fill={P.faint} stroke={P.ink} strokeWidth={3} />
                </g>
              ))}
              {[0, 1].map((k) => (
                <ellipse key={k} cx={cx} cy={116 + k * 80} rx={52} ry={9} fill={P.sky} fillOpacity={0.6} />
              ))}
              <text x={cx + 80} y={120} fontSize={12} fill={P.sky}>তরুণাস্থি চাকতি</text>
            </g>
          );
        } else if (j === 'hinge') {
          const a = 40 * Math.sin(t * 1.6) - 20;
          body = (
            <g>
              <rect x={cx - 18} y={40} width={36} height={120} rx={14} fill={P.faint} stroke={P.ink} strokeWidth={3} />
              <circle cx={cx} cy={170} r={26} fill={P.sky} fillOpacity={0.25} stroke={P.sky} strokeWidth={3} />
              <g transform={`rotate(${a} ${cx} ${170})`}>
                <rect x={cx - 16} y={180} width={32} height={120} rx={14} fill={P.faint} stroke={P.ink} strokeWidth={3} />
              </g>
              <path d={`M${cx + 80} 260 A 90 90 0 0 0 ${cx - 80} 260`} fill="none" stroke={P.amber} strokeDasharray="5 5" strokeWidth={2} />
              <text x={cx} y={325} textAnchor="middle" fontSize={12} fill={P.amber}>এক তলে নড়ে</text>
            </g>
          );
        } else {
          const a = 30 * Math.sin(t * 1.3);
          const b = 20 * Math.cos(t * 0.9);
          body = (
            <g>
              <path d={`M${cx - 60} 80 Q${cx} 210 ${cx + 60} 80`} fill="none" stroke={P.ink} strokeWidth={14} />
              <rect x={cx - 70} y={40} width={140} height={44} rx={10} fill={P.faint} stroke={P.ink} strokeWidth={3} />
              <g transform={`rotate(${a} ${cx} 140)`}>
                <circle cx={cx} cy={140} r={38} fill={P.emerald} fillOpacity={0.3} stroke={P.emerald} strokeWidth={3} />
                <rect x={cx - 16 + b * 0.2} y={170} width={32} height={140} rx={14} fill={P.faint} stroke={P.ink} strokeWidth={3} />
              </g>
              <ellipse cx={cx} cy={300} rx={90 + b} ry={20} fill="none" stroke={P.amber} strokeDasharray="5 5" strokeWidth={2} />
              <text x={cx + 110} y={300} fontSize={12} fill={P.amber}>সবদিকে ঘোরে</text>
            </g>
          );
        }
        return (
          <g>
            {body}
            <rect x={450} y={60} width={176} height={210} rx={16} fill={P.panel} stroke={P.line} />
            <text x={538} y={92} textAnchor="middle" fontSize={15} fontWeight={700} fill={P.emerald}>{info.name}</text>
            {(j === 'hinge' || j === 'ball'
              ? ['তরুণাস্থি-মোড়া প্রান্ত', 'সাইনোভিয়াল রস', 'লিগামেন্ট ক্যাপসুল', '= সাইনোভিয়াল সন্ধি']
              : j === 'slight'
              ? ['অল্প নড়াচড়া', 'তরুণাস্থি চাকতি', 'আঘাত শোষণ করে']
              : ['একেবারে অনড়', 'মস্তিষ্ককে রক্ষা', 'খাঁজকাটা জোড়']
            ).map((s, i) => (
              <text key={s} x={466} y={128 + i * 32} fontSize={12.5} fill={P.ink}>• {s}</text>
            ))}
          </g>
        );
      }}
    </AnimStage>
  );
}

function Bone({ theme }) {
  const [age, setAge] = useState(30);
  const [ca, setCa] = useState('ok');
  const density = Math.max(0.25, Math.min(1, 1 - Math.max(0, age - 35) * 0.012 - (ca === 'low' ? 0.22 : 0)));
  return (
    <AnimStage
      theme={theme}
      staticT={0}
      title="অস্টিওপোরোসিস: ফাঁপা হয়ে যাওয়া অস্থি"
      desc="অস্থি জীবিত টিস্যু — পুরোনো অংশ ক্ষয় হয়, নতুন অংশ গড়ে ওঠে। জীবিত অস্থির প্রায় 40% জৈব ও 60% অজৈব পদার্থ (ক্যালসিয়াম লবণ)। ক্যালসিয়াম ও ভিটামিন ডি-এর ঘাটতিতে ক্ষয় বেশি হলে অস্থির ঘনত্ব কমে, অস্থি ভঙ্গুর হয়।"
      takeaway="ঝুঁকি বেশি: বয়স্ক নারী-পুরুষ, মেনোপজের পর নারী, দীর্ঘদিন স্টেরয়েড সেবনকারী, সবসময় ঘরে থাকা বা সারা শরীর ঢাকা পোশাক পরা মানুষ (রোদ না পেলে ভিটামিন ডি কম)। প্রতিকার: পঞ্চাশোর্ধ্বদের দৈনিক 1200 মিলিগ্রাম ক্যালসিয়াম (বা চিকিৎসকের নির্দেশমতো), রোদ, সুষম খাদ্য, নিয়মিত ব্যায়াম।"
      controls={
        <>
          <Slider label="বয়স" value={age} min={20} max={80} step={5} unit=" বছর" onChange={setAge} />
          <Segmented theme={theme} label="ক্যালসিয়াম-ভিটামিন ডি" value={ca} onChange={setCa} options={[{ value: 'ok', label: 'পর্যাপ্ত' }, { value: 'low', label: 'ঘাটতি' }]} />
        </>
      }
      readouts={
        <>
          <Readout label="অস্থির ঘনত্ব" value={`${Math.round(density * 100)}%`} tone={density > 0.7 ? 'emerald' : density > 0.5 ? 'amber' : 'rose'} />
          <Readout label="অবস্থা" value={density > 0.7 ? 'সুস্থ' : density > 0.5 ? 'ঘনত্ব কমছে' : 'অস্টিওপোরোসিস'} tone={density > 0.7 ? 'emerald' : density > 0.5 ? 'amber' : 'rose'} />
        </>
      }
    >
      {(t, P) => {
        const holes = [];
        let seed = 7;
        const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
        for (let k = 0; k < 60; k++) holes.push([rnd(), rnd(), rnd()]);
        const panel = (x, d, label) => (
          <g>
            <rect x={x} y={40} width={240} height={240} rx={30} fill={P.amber} fillOpacity={0.18} stroke={P.amber} strokeWidth={3} />
            {holes.map(([a, b, c], i) =>
              c > d ? <circle key={i} cx={x + 20 + a * 200} cy={60 + b * 200} r={6 + (c - d) * 24} fill={P.stage} stroke={P.amber} strokeOpacity={0.4} /> : null
            )}
            <text x={x + 120} y={306} textAnchor="middle" fontSize={13} fontWeight={700} fill={P.ink}>{label}</text>
          </g>
        );
        return (
          <g>
            {panel(40, 0.92, 'সুস্থ অস্থি (অণুবীক্ষণে)')}
            {panel(360, density * 0.92, `এই ব্যক্তির অস্থি — ${age} বছর`)}
          </g>
        );
      }}
    </AnimStage>
  );
}

export default function BioAnim9({ theme }) {
  return (
    <AnimList>
      <Skeleton theme={theme} />
      <Elbow theme={theme} />
      <Joints theme={theme} />
      <Bone theme={theme} />
    </AnimList>
  );
}
