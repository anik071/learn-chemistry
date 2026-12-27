import React, { useState } from 'react';
import { AnimStage, AnimList, Slider, Readout } from '../kit.jsx';
import { Explorer, Chips } from './bkit.jsx';

const POND = [
  { id: 'abiotic', name: 'জড় উপাদান', desc: 'পানি, সূর্যালোক, CO₂, O₂, ক্যালসিয়াম, ফসফরাস ইত্যাদি অজৈব পদার্থ এবং মৃতদেহ-বর্জ্য থেকে আসা জৈব পদার্থ (হিউমাস)। জীবের সব উপাদানের উৎস।' },
  { id: 'prod', name: 'উৎপাদক', desc: 'ভাসমান আণুবীক্ষণিক উদ্ভিদ (ফাইটোপ্ল্যাংকটন), শৈবাল, কচুরিপানা, শাপলা, পাতাঝাঁঝি ইত্যাদি — সালোকসংশ্লেষণে নিজের খাদ্য নিজে তৈরি করে (স্বভোজী)।' },
  { id: 'c1', name: 'প্রথম স্তরের খাদক', desc: 'ভাসমান ক্ষুদে প্রাণী (জুপ্ল্যাংকটন), মশার শূককীট, ক্ষুদ্র পোকা, শামুক — সরাসরি উৎপাদক খায় (তৃণভোজী)।' },
  { id: 'c2', name: 'দ্বিতীয় স্তরের খাদক', desc: 'ছোট মাছ, চিংড়ি, ব্যাঙ — প্রথম স্তরের খাদক খায় (গৌণ খাদক)।' },
  { id: 'c3', name: 'তৃতীয় স্তরের খাদক', desc: 'বড় মাছ (বোয়াল, শোল), বক, মাছরাঙা, বাজপাখি — ছোট মাছ, চিংড়ি ইত্যাদি দ্বিতীয় স্তরের খাদক খায় (সর্বোচ্চ খাদক)।' },
  { id: 'dec', name: 'বিয়োজক', desc: 'পুকুরের তলায় ব্যাকটেরিয়া ও ছত্রাক — মৃত উদ্ভিদ-প্রাণী পচিয়ে খনিজ পদার্থ আবার পানিতে ফিরিয়ে দেয়, যা উৎপাদক আবার ব্যবহার করে।' },
];

function Pond({ theme }) {
  return (
    <Explorer theme={theme} parts={POND} initial="prod" chipLabel="উপাদান বাছাই করো" title="পুকুরের বাস্তুতন্ত্র" desc="জীব ও জড়ের মধ্যে শক্তি ও বস্তুর আদান-প্রদানে (মিথস্ক্রিয়া) যে একক গড়ে ওঠে তা বাস্তুতন্ত্র। পুকুর জলজ বাস্তুতন্ত্র দেখার সবচেয়ে উপযোগী উদাহরণ — জড় উপাদান, উৎপাদক, তিন স্তরের খাদক ও বিয়োজক।">
      {(t, P, active, on) => {
        const fishX = 200 + Math.sin(t * 0.8) * 120;
        return (
          <g>
            <g opacity={on('abiotic')}>
              <circle cx={560} cy={40} r={22} fill={P.yellow} />
              {[0, 1, 2].map((k) => <line key={k} x1={540 - k * 10} y1={60} x2={460 - k * 60} y2={110} stroke={P.yellow} strokeWidth={2} strokeDasharray="5 5" />)}
              <path d="M20 100 Q320 90 620 100 L600 320 L40 320 Z" fill={P.sky} fillOpacity={active === 'abiotic' ? 0.35 : 0.2} />
              <text x={590} y={130} fontSize={11} fill={P.blue} textAnchor="end">O₂ · CO₂ · খনিজ</text>
            </g>
            <g opacity={on('prod')}>
              {[90, 140, 470, 520].map((x, k) => (
                <g key={k}>
                  <path d={`M${x} 320 Q${x + Math.sin(t + k) * 6} 220 ${x + 4} 140`} stroke={P.emerald} strokeWidth={4} fill="none" />
                  <ellipse cx={x + 4} cy={100} rx={20} ry={6} fill={P.emerald} />
                </g>
              ))}
              {Array.from({ length: 14 }).map((_, k) => (
                <circle key={k} cx={60 + k * 38} cy={130 + ((k * 37) % 50) + Math.sin(t + k) * 4} r={3} fill={P.lime} />
              ))}
            </g>
            <g opacity={on('c1')}>
              {Array.from({ length: 8 }).map((_, k) => (
                <circle key={k} cx={80 + k * 60 + Math.cos(t * 2 + k) * 8} cy={170 + ((k * 23) % 40)} r={4} fill={P.orange} />
              ))}
              <path d="M300 312 q10 -14 22 0 Z" fill={P.amber} />
            </g>
            <g opacity={on('c2')}>
              <g transform={`translate(${fishX} 230)`}>
                <ellipse cx={0} cy={0} rx={18} ry={8} fill={P.teal} />
                <path d="M-18 0 l-10 -7 l0 14 Z" fill={P.teal} />
              </g>
              <ellipse cx={420} cy={98} rx={14} ry={9} fill={P.lime} stroke={P.emerald} />
            </g>
            <g opacity={on('c3')}>
              <g transform={`translate(${380 - Math.sin(t * 0.6) * 100} 270)`}>
                <ellipse cx={0} cy={0} rx={40} ry={14} fill={P.blue} />
                <path d="M40 0 l16 -12 l0 24 Z" fill={P.blue} />
              </g>
              <path d="M240 40 q20 -14 40 0 q20 -14 40 0" stroke={P.ink} strokeWidth={3} fill="none" />
            </g>
            <g opacity={on('dec')}>
              <rect x={40} y={308} width={560} height={14} fill={P.amber} fillOpacity={0.4} />
              {Array.from({ length: 20 }).map((_, k) => <circle key={k} cx={60 + k * 27} cy={314} r={2} fill={P.ink} opacity={0.5 + 0.5 * Math.sin(t * 3 + k)} />)}
            </g>
          </g>
        );
      }}
    </Explorer>
  );
}

function Pyramid({ theme }) {
  const [e, setE] = useState(10000);
  const levels = [
    ['উৎপাদক', 'শৈবাল / ঘাস', 'emerald'],
    ['প্রথম স্তরের খাদক', 'জুপ্ল্যাংকটন / ঘাসফড়িং', 'lime'],
    ['দ্বিতীয় স্তরের খাদক', 'ছোট মাছ / ব্যাঙ', 'amber'],
    ['তৃতীয় স্তরের খাদক', 'বড় মাছ / সাপ', 'orange'],
    ['সর্বোচ্চ খাদক', 'বাজপাখি', 'rose'],
  ];
  return (
    <AnimStage
      theme={theme}
      staticT={2}
      title="শক্তির পিরামিড ও 10% নিয়ম"
      desc="শক্তির মূল উৎস সূর্য। সবুজ উদ্ভিদ সৌরশক্তিকে রাসায়নিক শক্তিতে রূপান্তর করে; প্রতিটি ট্রফিক লেভেলের শক্তির প্রায় 10% ঠিক ওপরের লেভেলে যায়, বাকি 90% শ্বসনে তাপ হিসেবে হারায় বা অব্যবহৃত থাকে। শক্তির প্রবাহ একমুখী — ফিরে আসে না, কিন্তু পুষ্টি উপাদান বিয়োজকের মাধ্যমে চক্রাকারে ফেরে।"
      takeaway="প্রতি ধাপে শক্তি কমতে কমতে এত কম থাকে যে পঞ্চম স্তরের পর আর খাদককে টিকিয়ে রাখা যায় না — তাই খাদ্যশিকল সাধারণত 4–5 ধাপে সীমাবদ্ধ, আর উৎপাদক থাকে পিরামিডের ভূমিতে।"
      controls={<Slider label="উৎপাদকের শক্তি" value={e} min={1000} max={20000} step={1000} unit=" kcal" onChange={setE} />}
      readouts={<Readout label="সর্বোচ্চ খাদকে পৌঁছায়" value={`${(e / 10000).toFixed(2)} kcal`} tone="rose" />}
    >
      {(t, P) => (
        <g>
          {levels.map(([n, ex, c], i) => {
            const y = 290 - i * 56;
            const w = 360 - i * 66;
            const val = e / Math.pow(10, i);
            const pulse = (((t * 0.5 - i * 0.2) % 1) + 1) % 1;
            return (
              <g key={n}>
                <rect x={220 - w / 2} y={y - 22} width={w} height={46} rx={6} fill={P[c]} fillOpacity={0.35 + 0.2 * (pulse < 0.2 ? 1 - pulse * 5 : 0)} stroke={P[c]} />
                <text x={220} y={y - 2} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={P.ink}>{n}</text>
                <text x={220} y={y + 15} textAnchor="middle" fontSize={11} fill={P.muted}>{ex}</text>
                <text x={420} y={y + 4} fontSize={13} fontWeight={700} fill={P[c]}>{val >= 1 ? Math.round(val).toLocaleString('en-US') : val.toFixed(2)} kcal</text>
                {i > 0 && <text x={560} y={y + 30} fontSize={11} fill={P.muted}>90% তাপ ↯</text>}
              </g>
            );
          })}
          <text x={560} y={44} fontSize={11} fill={P.muted}>প্রতি ধাপে ÷10</text>
        </g>
      )}
    </AnimStage>
  );
}

const NODES = {
  algae: ['শৈবাল', 80, 270],
  zoo: ['জুপ্ল্যাংকটন', 220, 270],
  insect: ['জলজ পোকা', 220, 180],
  small: ['ছোট মাছ', 360, 220],
  frog: ['ব্যাঙ', 360, 120],
  big: ['বড় মাছ', 500, 250],
  hawk: ['বাজপাখি', 560, 80],
};
const EDGES = [['algae', 'zoo'], ['algae', 'insect'], ['zoo', 'small'], ['zoo', 'big'], ['insect', 'small'], ['insect', 'frog'], ['small', 'big'], ['small', 'hawk'], ['frog', 'hawk'], ['big', 'hawk']];
const CHAINS = [
  { id: 'a', name: 'শিকল ক', path: ['algae', 'zoo', 'small', 'big', 'hawk'] },
  { id: 'b', name: 'শিকল খ', path: ['algae', 'zoo', 'small', 'hawk'] },
  { id: 'c', name: 'শিকল গ', path: ['algae', 'insect', 'frog', 'hawk'] },
  { id: 'all', name: 'পুরো জাল', path: [] },
];

function Web({ theme }) {
  const [c, setC] = useState('a');
  const ch = CHAINS.find((x) => x.id === c);
  const inChain = (a, b) => {
    const i = ch.path.indexOf(a);
    return i >= 0 && ch.path[i + 1] === b;
  };
  return (
    <AnimStage
      theme={theme}
      resetKey={c}
      staticT={1}
      title="খাদ্যশিকল থেকে খাদ্যজাল"
      desc="উৎপাদক থেকে শুরু করে পর্যায়ক্রমে খাদ্য ও শক্তির স্থানান্তর খাদ্যশিকল (শিকারজীবী, পরজীবী, মৃতজীবী)। বাস্তবে একই খাদক একাধিক শিকলে বিভিন্ন স্তরে থাকে — যেমন জুপ্ল্যাংকটন ছোট ও বড় দুই মাছেরই খাদ্য; এভাবে অনেক শিকল জড়িয়ে খাদ্যজাল।"
      takeaway={c === 'all' ? 'খাদ্যজাল যত জটিল, বাস্তুতন্ত্র তত স্থিতিশীল — একটি খাদ্য কমে গেলে খাদকের বিকল্প থাকে।' : ch.path.map((k) => NODES[k][0]).join(' → ')}
      controls={<Chips items={CHAINS} value={c} onChange={setC} label="দেখাও" />}
    >
      {(t, P) => (
        <g>
          {EDGES.map(([a, b]) => {
            const [, x1, y1] = NODES[a];
            const [, x2, y2] = NODES[b];
            const hi = c === 'all' || inChain(a, b);
            const f = ((t * 0.5) % 1 + 1) % 1;
            return (
              <g key={a + b}>
                <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={hi ? P.amber : P.line} strokeWidth={hi ? 3 : 1.5} />
                {hi && <circle cx={x1 + (x2 - x1) * f} cy={y1 + (y2 - y1) * f} r={4} fill={P.amber} />}
              </g>
            );
          })}
          {Object.entries(NODES).map(([k, [n, x, y]]) => {
            const hi = c === 'all' || ch.path.includes(k);
            return (
              <g key={k} opacity={hi ? 1 : 0.4}>
                <circle cx={x} cy={y} r={28} fill={k === 'algae' ? P.emerald : P.panel} fillOpacity={k === 'algae' ? 0.3 : 1} stroke={hi ? P.amber : P.line} strokeWidth={2} />
                <text x={x} y={y + 4} textAnchor="middle" fontSize={11} fontWeight={700} fill={P.ink}>{n}</text>
              </g>
            );
          })}
          <text x={40} y={326} fontSize={11} fill={P.muted}>তীর = খাদ্য ও শক্তির প্রবাহের দিক</text>
        </g>
      )}
    </AnimStage>
  );
}

const INTER = [
  { id: 'mut', name: 'মিউচুয়ালিজম (+/+)', desc: 'দুজনই উপকৃত। রাইজোবিয়াম শিমের মূলে গুটি তৈরি করে বায়ুর নাইট্রোজেন সংবন্ধন করে উদ্ভিদকে দেয়, বদলে শর্করা পায়। লাইকেনে ছত্রাক পানি ও খনিজ জোগায়, শৈবাল খাদ্য তৈরি করে। মৌমাছি মধু পায়, ফুলের পরাগায়ন হয়।' },
  { id: 'com', name: 'কমেনসালিজম (+/0)', desc: 'একজন উপকৃত, অন্যজনের লাভ-ক্ষতি নেই। রোহিণী (পরাশ্রয়ী) উদ্ভিদ বড় গাছ বেয়ে ওপরে উঠে আলো পায়, কিন্তু গাছের খাদ্য নেয় না।' },
  { id: 'exp', name: 'শোষণ (+/−)', desc: 'একজন অন্যজনকে বঞ্চিত করে নিজে ভোগ করে। স্বর্ণলতা হস্টোরিয়া (চোষক অঙ্গ) দিয়ে পোষক গাছের খাদ্য শুষে নেয়; কোকিল কাকের বাসায় ডিম পাড়ে।' },
  { id: 'comp', name: 'প্রতিযোগিতা (−/−)', desc: 'আলো, বাতাস, পানি ও খাদ্যের জন্য প্রতিযোগিতা; সুবিধাজনক বৈশিষ্ট্যের জীব টেকে — ডারউইনীয় সংগ্রামের উদাহরণ।' },
  { id: 'anti', name: 'অ্যান্টিবায়োসিস (0/−)', desc: 'একটি জীবের তৈরি রাসায়নিক অন্য জীবের বৃদ্ধি থামায় বা মেরে ফেলে। পেনিসিলিয়াম ছত্রাকের পেনিসিলিন ব্যাকটেরিয়া মারে — ফ্লেমিংয়ের আবিষ্কার।' },
];

function Interactions({ theme }) {
  const [k, setK] = useState('mut');
  const it = INTER.find((x) => x.id === k);
  return (
    <AnimStage
      theme={theme}
      resetKey={k}
      staticT={1.5}
      title="জীবের পারস্পরিক সম্পর্ক"
      desc="পরিবেশে কোনো জীবই সম্পূর্ণ স্বনির্ভর নয় — সবুজ উদ্ভিদও পরাগায়নে পতঙ্গের, বীজ ছড়াতে পাখির ওপর নির্ভরশীল। ওডামের মতে আন্তঃনির্ভরশীলতা দুই ধরনের: ধনাত্মক (মিউচুয়ালিজম, কমেনসালিজম) ও ঋণাত্মক (শোষণ, প্রতিযোগিতা, অ্যান্টিবায়োসিস)।"
      takeaway={it.desc}
      controls={<Chips items={INTER} value={k} onChange={setK} label="সম্পর্ক" />}
    >
      {(t, P) => {
        const sign = { mut: ['+', '+'], com: ['+', '0'], exp: ['+', '−'], comp: ['−', '−'], anti: ['0', '−'] }[k];
        const tone = (s) => (s === '+' ? P.emerald : s === '−' ? P.rose : P.muted);
        const names = { mut: ['রাইজোবিয়াম', 'শিম গাছ'], com: ['রোহিণী', 'বড় গাছ'], exp: ['স্বর্ণলতা', 'পোষক গাছ'], comp: ['গাছ ক', 'গাছ খ'], anti: ['পেনিসিলিয়াম', 'ব্যাকটেরিয়া'] }[k];
        const f = ((t * 0.6) % 1 + 1) % 1;
        return (
          <g>
            {[0, 1].map((i) => (
              <g key={i}>
                <circle cx={170 + i * 300} cy={170} r={70} fill={tone(sign[i])} fillOpacity={0.15} stroke={tone(sign[i])} strokeWidth={3} />
                <text x={170 + i * 300} y={166} textAnchor="middle" fontSize={14} fontWeight={700} fill={P.ink}>{names[i]}</text>
                <text x={170 + i * 300} y={200} textAnchor="middle" fontSize={26} fontWeight={700} fill={tone(sign[i])}>{sign[i]}</text>
              </g>
            ))}
            {k === 'mut' && (
              <g>
                <circle cx={240 + f * 160} cy={140} r={6} fill={P.sky} />
                <text x={320} y={128} textAnchor="middle" fontSize={11} fill={P.sky}>নাইট্রোজেন →</text>
                <circle cx={400 - f * 160} cy={200} r={6} fill={P.amber} />
                <text x={320} y={226} textAnchor="middle" fontSize={11} fill={P.amber}>← শর্করা</text>
              </g>
            )}
            {k === 'com' && (
              <g>
                <path d={`M400 240 Q330 ${170 - f * 40} 250 ${110 - f * 20}`} stroke={P.emerald} strokeWidth={4} fill="none" />
                <text x={320} y={90} textAnchor="middle" fontSize={11} fill={P.emerald}>আলোর দিকে ওঠে</text>
              </g>
            )}
            {k === 'exp' && (
              <g>
                <circle cx={400 - f * 160} cy={170} r={6} fill={P.amber} />
                <text x={320} y={150} textAnchor="middle" fontSize={11} fill={P.amber}>← খাদ্য শুষে নেয় (হস্টোরিয়া)</text>
              </g>
            )}
            {k === 'comp' && (
              <g>
                <circle cx={320} cy={70} r={18} fill={P.yellow} />
                <line x1={320} y1={90} x2={200 + f * 20} y2={110} stroke={P.yellow} strokeWidth={3} strokeDasharray="4 4" />
                <line x1={320} y1={90} x2={440 - f * 20} y2={110} stroke={P.yellow} strokeWidth={3} strokeDasharray="4 4" />
                <text x={320} y={250} textAnchor="middle" fontSize={11} fill={P.muted}>আলো, পানি, খাদ্য সীমিত</text>
              </g>
            )}
            {k === 'anti' && (
              <g>
                {[0, 1, 2, 3].map((j) => <circle key={j} cx={240 + ((f + j * 0.25) % 1) * 160} cy={150 + j * 12} r={4} fill={P.teal} />)}
                <text x={320} y={130} textAnchor="middle" fontSize={11} fill={P.teal}>পেনিসিলিন →</text>
              </g>
            )}
          </g>
        );
      }}
    </AnimStage>
  );
}

function Greenhouse({ theme }) {
  const [co2, setCo2] = useState(40);
  return (
    <AnimStage
      theme={theme}
      staticT={2}
      title="গ্রিনহাউস প্রভাব"
      desc="CO₂, মিথেন, নাইট্রাস অক্সাইড ইত্যাদি গ্রিনহাউস গ্যাস ভূপৃষ্ঠ থেকে ফিরে যাওয়া তাপ আটকে রাখে। এদের পরিমাণ বাড়লে পৃথিবীর তাপমাত্রা বাড়ে — গ্রিনহাউস এফেক্ট। ফলে সমুদ্রের উচ্চতা বেড়ে উপকূল তলিয়ে যাবে, আবহাওয়া বদলাবে, বনাঞ্চল ধ্বংস, ফসলে রোগবালাই, ঝড়-জলোচ্ছ্বাসের তীব্রতা বাড়বে।"
      takeaway="সংরক্ষণ: যত গাছ কাটা হবে তার দ্বিগুণ লাগানো (স্থানীয় উপযুক্ত গাছ), শিল্প স্থাপনের আগে পরিবেশগত প্রভাব যাচাই, বর্জ্য ব্যবস্থাপনা, পরিকল্পিত নগরায়ন, কাঠের বদলে সৌরশক্তি, জৈবসার বাড়ানো ও রাসায়নিক সার-কীটনাশক কমানো, জনসংখ্যা নিয়ন্ত্রণ ও গণসচেতনতা।"
      controls={<Slider label="গ্রিনহাউস গ্যাস" value={co2} min={0} max={100} step={10} unit="%" onChange={setCo2} />}
      readouts={<Readout label="আটকে থাকা তাপ" value={co2 < 30 ? 'কম' : co2 < 70 ? 'মাঝারি' : 'বেশি — উষ্ণায়ন'} tone={co2 < 30 ? 'sky' : co2 < 70 ? 'amber' : 'rose'} />}
    >
      {(t, P) => {
        const trap = co2 / 100;
        const rays = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
        return (
          <g>
            <circle cx={60} cy={50} r={28} fill={P.yellow} />
            <path d="M0 290 Q320 250 640 290 L640 340 L0 340 Z" fill={P.emerald} fillOpacity={0.35} />
            <path d="M0 100 Q320 60 640 100" stroke={P.sky} strokeWidth={6 + trap * 14} fill="none" strokeOpacity={0.3 + trap * 0.5} />
            <text x={600} y={90} textAnchor="end" fontSize={11} fill={P.sky}>গ্রিনহাউস গ্যাসের স্তর</text>
            {rays.map((k) => {
              const f = ((t * 0.35 + k / 10) % 1 + 1) % 1;
              const x0 = 100 + k * 50;
              if (f < 0.5) {
                const g = f / 0.5;
                return <circle key={k} cx={x0 - 40 + g * 40} cy={60 + g * 220} r={5} fill={P.yellow} />;
              }
              const g = (f - 0.5) / 0.5;
              const bounced = ((k * 3) % 10) / 10 < trap;
              const y = bounced ? (g < 0.5 ? 280 - g * 2 * 190 : 90 + (g - 0.5) * 2 * 150) : 280 - g * 270;
              return <circle key={k} cx={x0 + g * 30} cy={y} r={5} fill={P.rose} />;
            })}
            <text x={320} y={326} textAnchor="middle" fontSize={11} fill={P.ink}>হলুদ = সূর্যালোক · লাল = ভূপৃষ্ঠ থেকে ফেরা তাপ</text>
          </g>
        );
      }}
    </AnimStage>
  );
}

export default function BioAnim13({ theme }) {
  return (
    <AnimList>
      <Pond theme={theme} />
      <Pyramid theme={theme} />
      <Web theme={theme} />
      <Interactions theme={theme} />
      <Greenhouse theme={theme} />
    </AnimList>
  );
}
