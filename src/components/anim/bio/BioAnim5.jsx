import React, { useState } from 'react';
import { AnimStage, AnimList, Segmented, Slider, Label, Readout } from '../kit.jsx';
import { Explorer } from './bkit.jsx';

const GUT = [
  { id: 'mouth', name: 'মুখগহ্বর', desc: 'দাঁত খাদ্য চিবিয়ে ছোট করে; লালাগ্রন্থির লালারসে টায়ালিন (লালা অ্যামাইলেজ) শ্বেতসারকে মলটোজে পরিণত করে। জিহ্বা খাদ্য লালার সাথে মিশিয়ে গলাধঃকরণে সাহায্য করে।' },
  { id: 'eso', name: 'অন্ননালি', desc: 'গলবিল থেকে পাকস্থলী পর্যন্ত নল; কোনো পরিপাক হয় না। পেরিস্ট্যালসিস (ঢেউয়ের মতো সংকোচন-প্রসারণ) খাদ্যকে নিচে ঠেলে দেয়।' },
  { id: 'stomach', name: 'পাকস্থলী', desc: 'থলির মতো অঙ্গ; প্রাচীরের গ্যাস্ট্রিক গ্রন্থি থেকে HCl ও পেপসিন নিঃসৃত হয়। HCl খাদ্যের জীবাণু মারে ও পেপসিনকে সক্রিয় করে; পেপসিন আমিষকে পেপটোনে ভাঙে। খাদ্য মণ্ড (কাইম) হয়।' },
  { id: 'liver', name: 'যকৃৎ', desc: 'দেহের বৃহত্তম গ্রন্থি; পিত্তরস তৈরি করে (গাঢ় সবুজ, তিক্ত, ক্ষারীয়; পানি, পিত্তলবণ, কোলেস্টেরল ও খনিজ লবণ — কোনো এনজাইম নেই)। এছাড়া গ্লাইকোজেন সঞ্চয়, বিষাক্ত পদার্থ নিষ্ক্রিয় করা, ইউরিয়া তৈরি।' },
  { id: 'gall', name: 'পিত্তথলি', desc: 'যকৃতের নিচে থলি; পিত্তরস জমা থাকে এবং পিত্তনালি দিয়ে ডিওডেনামে যায়। পিত্তরস খাদ্যের অম্লতা প্রশমিত করে ক্ষারীয় পরিবেশ দেয় এবং চর্বিকে ক্ষুদ্র দানায় (ইমালসিফিকেশন) ভাঙে।' },
  { id: 'pancreas', name: 'অগ্ন্যাশয়', desc: 'মিশ্র গ্রন্থি। অগ্ন্যাশয় রসে ট্রিপসিন (আমিষ → পেপটাইড), অ্যামাইলেজ (শ্বেতসার → মলটোজ) ও লাইপেজ (চর্বি → ফ্যাটি এসিড + গ্লিসারল)। এর আইলেটস অব ল্যাঙ্গারহ্যান্স থেকে ইনসুলিন হরমোনও নিঃসৃত হয়।' },
  { id: 'small', name: 'ক্ষুদ্রান্ত্র', desc: 'ডিওডেনাম, জেজুনাম ও ইলিয়াম নিয়ে গঠিত, পৌষ্টিকনালির দীর্ঘতম অংশ। ডিওডেনামে পিত্তরস ও অগ্ন্যাশয় রস মেশে; আন্ত্রিক রসের এনজাইমে পরিপাক সম্পূর্ণ হয়। অন্তঃপ্রাচীরের আঙুলের মতো ভিলাই পরিপাককৃত খাদ্য শোষণ করে।' },
  { id: 'large', name: 'বৃহদন্ত্র', desc: 'সিকাম, কোলন ও মলাশয় (রেকটাম)। সিকামের সাথে অ্যাপেন্ডিক্স যুক্ত। এখানে পানি ও খনিজ লবণ শোষিত হয়, অপাচ্য অংশ মল হিসেবে জমা হয়ে পায়ুপথে বের হয়।' },
];

function Gut({ theme }) {
  return (
    <Explorer theme={theme} parts={GUT} chipLabel="অঙ্গ বাছাই করো" initial="stomach" title="মানুষের পরিপাকতন্ত্র: খাদ্য কোথায় কীভাবে ভাঙে" desc="পরিপাকতন্ত্রের দুটি অংশ — পৌষ্টিকনালি (মুখ থেকে পায়ু) ও পৌষ্টিক গ্রন্থি (লালাগ্রন্থি, যকৃৎ, অগ্ন্যাশয়, গ্যাস্ট্রিক ও আন্ত্রিক গ্রন্থি)। হলুদ বিন্দুটি খাদ্যের গ্রাস — পুরো পথ ঘুরে দেখাচ্ছে।">
      {(t, P, active, on) => {
        const path = 'M150 40 L150 70 L152 130 Q150 150 158 160 Q210 150 225 185 Q220 215 180 212 L175 226 Q120 232 128 250 Q140 262 175 256 Q210 250 214 266 Q208 282 168 280 Q130 284 140 296 L100 296 L96 210 Q100 200 120 198 L240 198 Q262 200 262 220 L262 296 L210 300 L212 326';
        const pts = [
          [150, 40], [150, 70], [152, 130], [168, 160], [215, 178], [195, 212], [150, 236], [175, 256], [205, 270], [160, 282], [130, 296], [98, 260], [100, 205], [180, 198], [258, 210], [262, 280], [212, 312],
        ];
        const u = (t * 0.12) % 1;
        const fi = u * (pts.length - 1);
        const i0 = Math.floor(fi);
        const fr = fi - i0;
        const bx = pts[i0][0] + (pts[i0 + 1][0] - pts[i0][0]) * fr;
        const by = pts[i0][1] + (pts[i0 + 1][1] - pts[i0][1]) * fr;
        const C = (id) => (active === id ? P.amber : P.rose);
        return (
          <g>
            {/* head outline */}
            <path d="M115 20 Q150 -6 185 20 L188 52 Q172 70 150 70 Q128 70 112 52 Z" fill={P.rose} fillOpacity={0.06} stroke={P.line} />
            <g opacity={on('mouth')}>
              <path d="M128 46 Q150 58 172 46" fill="none" stroke={C('mouth')} strokeWidth={5} strokeLinecap="round" />
              <circle cx={122} cy={58} r={6} fill={P.sky} fillOpacity={0.5} />
            </g>
            <g opacity={on('eso')}>
              <path d="M150 66 L151 158" stroke={C('eso')} strokeWidth={9} strokeLinecap="round" />
            </g>
            <g opacity={on('liver')}>
              <path d="M70 140 Q120 118 168 136 Q160 176 110 182 Q72 180 70 140 Z" fill={C('liver')} fillOpacity={0.55} stroke={C('liver')} strokeWidth={2} />
            </g>
            <g opacity={on('gall')}>
              <ellipse cx={128} cy={186} rx={9} ry={12} fill={active === 'gall' ? P.amber : P.lime} />
            </g>
            <g opacity={on('stomach')}>
              <path d="M152 156 Q205 140 228 178 Q232 216 188 214 Q170 212 172 196 Q178 172 152 162 Z" fill={C('stomach')} fillOpacity={0.45} stroke={C('stomach')} strokeWidth={2.5} />
            </g>
            <g opacity={on('pancreas')}>
              <path d="M178 226 Q210 218 238 226 Q236 236 206 236 Q184 238 178 226 Z" fill={active === 'pancreas' ? P.amber : P.orange} fillOpacity={0.7} />
            </g>
            <g opacity={on('large')}>
              <path d="M100 296 L96 206 Q100 198 120 196 L240 196 Q262 198 262 220 L262 294 Q240 300 214 300 L212 330" fill="none" stroke={C('large')} strokeWidth={16} strokeLinecap="round" strokeOpacity={0.55} />
            </g>
            <g opacity={on('small')}>
              <path d="M175 226 Q120 232 128 250 Q140 262 175 256 Q210 250 214 266 Q208 282 168 280 Q130 284 140 292" fill="none" stroke={C('small')} strokeWidth={9} strokeLinecap="round" />
            </g>
            <circle cx={bx} cy={by} r={7} fill={P.yellow} stroke={P.amber} strokeWidth={2} />
            {void path}
            {/* enzyme table */}
            <rect x={300} y={20} width={326} height={300} rx={16} fill={P.panel} stroke={P.line} />
            <text x={316} y={48} fontSize={13} fontWeight={700} fill={P.muted}>কোন এনজাইম কী ভাঙে</text>
            {[
              ['মুখ', 'টায়ালিন', 'শ্বেতসার → মলটোজ'],
              ['পাকস্থলী', 'পেপসিন (+HCl)', 'আমিষ → পেপটোন'],
              ['ডিওডেনাম', 'ট্রিপসিন', 'আমিষ → পেপটাইড'],
              ['ডিওডেনাম', 'অ্যামাইলেজ', 'শ্বেতসার → মলটোজ'],
              ['ডিওডেনাম', 'লাইপেজ (+পিত্ত)', 'চর্বি → ফ্যাটি এসিড + গ্লিসারল'],
              ['ক্ষুদ্রান্ত্র', 'মলটেজ, ইরেপসিন', 'মলটোজ → গ্লুকোজ; পেপটাইড → অ্যামাইনো এসিড'],
            ].map(([w, e, r], i) => (
              <g key={i}>
                <text x={316} y={80 + i * 38} fontSize={11.5} fill={P.muted}>{w}</text>
                <text x={384} y={80 + i * 38} fontSize={12.5} fontWeight={700} fill={P.ink}>{e}</text>
                <text x={384} y={96 + i * 38} fontSize={11} fill={P.emerald}>{r}</text>
              </g>
            ))}
          </g>
        );
      }}
    </Explorer>
  );
}

const PYR = [
  { id: 'carb', name: 'শর্করা (ভাত, রুটি, আলু)', desc: 'পিরামিডের সবচেয়ে চওড়া, নিচের স্তর — সবচেয়ে বেশি খেতে হবে। প্রধান শক্তির উৎস (1 গ্রাম = 4 কিলোক্যালরি)।' },
  { id: 'veg', name: 'শাকসবজি ও ফল', desc: 'দ্বিতীয় স্তর — ভাত-রুটির চেয়ে কম। ভিটামিন, খনিজ লবণ ও আঁশ (রাফেজ) দেয়; কোষ্ঠকাঠিন্য প্রতিরোধ করে।' },
  { id: 'prot', name: 'আমিষ (মাছ, মাংস, ডিম, দুধ, ডাল)', desc: 'তৃতীয় স্তর — আরও কম। দেহের বৃদ্ধি ও ক্ষয়পূরণ (1 গ্রাম = 4 কিলোক্যালরি)।' },
  { id: 'fat', name: 'তেল, চর্বি ও মিষ্টি', desc: 'সবচেয়ে উপরের সরু অংশ — সবচেয়ে কম খেতে হবে। বেশি শক্তি (1 গ্রাম = 9 কিলোক্যালরি); বেশি খেলে মেদ জমে, হৃদরোগের ঝুঁকি বাড়ে।' },
];

function Pyramid({ theme }) {
  return (
    <Explorer theme={theme} parts={PYR} chipLabel="স্তর বাছাই করো" initial="carb" title="আদর্শ খাদ্য পিরামিড" desc="শর্করাকে নিচে রেখে পরিমাণ অনুযায়ী শাকসবজি-ফল, আমিষ এবং তেল-চর্বি সাজালে কাল্পনিক পিরামিড তৈরি হয় — নিচে চওড়া (বেশি খাবে), ওপরে সরু (কম খাবে)।">
      {(t, P, active, on) => {
        const layers = [
          ['carb', 250, 310, P.amber],
          ['veg', 190, 250, P.emerald],
          ['prot', 130, 190, P.rose],
          ['fat', 70, 130, P.yellow],
        ];
        const apex = [240, 30];
        const half = (y) => ((y - apex[1]) / (310 - apex[1])) * 200;
        return (
          <g>
            {layers.map(([id, y1, y2, c], i) => (
              <g key={id} opacity={on(id)} transform={active === id ? `translate(${Math.sin(t * 3) * 2} 0)` : ''}>
                <path d={`M${apex[0] - half(y1)} ${y1} L${apex[0] + half(y1)} ${y1} L${apex[0] + half(y2)} ${y2} L${apex[0] - half(y2)} ${y2} Z`} fill={c} fillOpacity={0.45} stroke={c} strokeWidth={active === id ? 3 : 1.5} />
                <text x={apex[0]} y={(y1 + y2) / 2 + 5} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={P.ink}>
                  {PYR[i].name.split(' (')[0]}
                </text>
              </g>
            ))}
            <path d={`M${apex[0]} ${apex[1]} L${apex[0] + half(70)} 70 L${apex[0] - half(70)} 70 Z`} fill={P.panel} stroke={P.line} />
            <text x={470} y={70} fontSize={13} fontWeight={700} fill={P.muted}>কম খাবে ↑</text>
            <text x={470} y={300} fontSize={13} fontWeight={700} fill={P.muted}>বেশি খাবে ↓</text>
            <line x1={500} y1={84} x2={500} y2={280} stroke={P.muted} strokeWidth={2} />
          </g>
        );
      }}
    </Explorer>
  );
}

function BmiBmr({ theme }) {
  const [sex, setSex] = useState('f');
  const [w, setW] = useState(50);
  const [h, setH] = useState(155);
  const [age, setAge] = useState(15);
  const [act, setAct] = useState(1.375);
  const bmi = w / ((h / 100) * (h / 100));
  const bmr = sex === 'f' ? 655 + 9.6 * w + 1.8 * h - 4.7 * age : 66 + 13.7 * w + 5 * h - 6.8 * age;
  const need = bmr * act;
  const cat = bmi < 18.5 ? ['ওজন কম — পরিমিত খেয়ে ওজন বাড়াতে হবে', 'sky'] : bmi < 25 ? ['আদর্শ (18.5–24.9)', 'emerald'] : bmi < 30 ? ['অতিরিক্ত ওজন — ব্যায়াম দরকার', 'amber'] : bmi < 35 ? ['মোটা হওয়ার প্রথম স্তর', 'rose'] : bmi < 40 ? ['মোটা হওয়ার দ্বিতীয় স্তর', 'rose'] : ['অতিরিক্ত মোটা — ডাক্তারের পরামর্শ', 'rose'];
  return (
    <AnimStage
      theme={theme}
      resetKey="bmi"
      staticT={1}
      title="BMI ও BMR: আমার ওজন ঠিক আছে কি, কত কিলোক্যালরি খাব?"
      desc="BMI = ওজন (কেজি) ÷ উচ্চতা² (মিটার)। BMR হলো বিশ্রামরত অবস্থায় দেহের শক্তি খরচ — হ্যারিস-বেনেডিক্ট সূত্রে বের করে কাজের মাত্রা দিয়ে গুণ করলে দৈনিক ক্যালরি চাহিদা।"
      takeaway={`BMI = ${w} ÷ ${(h / 100).toFixed(2)}² = ${bmi.toFixed(1)} → ${cat[0]}। BMR = ${sex === 'f' ? `655 + 9.6×${w} + 1.8×${h} − 4.7×${age}` : `66 + 13.7×${w} + 5×${h} − 6.8×${age}`} = ${bmr.toFixed(1)} কিলোক্যালরি; দৈনিক চাহিদা ≈ ${bmr.toFixed(0)} × ${act} = ${need.toFixed(0)} কিলোক্যালরি।`}
      controls={
        <>
          <Segmented theme={theme} label="লিঙ্গ" value={sex} onChange={setSex} options={[{ value: 'f', label: 'মেয়ে' }, { value: 'm', label: 'ছেলে' }]} />
          <Slider label="ওজন" value={w} min={25} max={110} unit=" কেজি" onChange={setW} />
          <Slider label="উচ্চতা" value={h} min={120} max={190} unit=" সেমি" onChange={setH} />
          <Slider label="বয়স" value={age} min={10} max={60} unit=" বছর" onChange={setAge} />
          <Segmented
            theme={theme}
            label="পরিশ্রম"
            value={act}
            onChange={setAct}
            options={[
              { value: 1.2, label: 'কম ×1.2' },
              { value: 1.375, label: 'হালকা ×1.375' },
              { value: 1.55, label: 'মাঝারি ×1.55' },
              { value: 1.725, label: 'বেশি ×1.725' },
              { value: 1.9, label: 'অত্যধিক ×1.9' },
            ]}
          />
        </>
      }
      readouts={
        <>
          <Readout label="BMI" value={bmi.toFixed(1)} tone={cat[1]} />
          <Readout label="BMR" value={`${bmr.toFixed(0)} kcal`} tone="sky" />
          <Readout label="দৈনিক চাহিদা" value={`${need.toFixed(0)} kcal`} tone="amber" />
        </>
      }
    >
      {(t, P) => {
        const X = (v) => 40 + ((Math.min(45, Math.max(10, v)) - 10) / 35) * 560;
        const bands = [
          [10, 18.5, P.sky, 'কম'],
          [18.5, 25, P.emerald, 'আদর্শ'],
          [25, 30, P.amber, 'বেশি'],
          [30, 35, P.orange, 'স্থূল-১'],
          [35, 40, P.rose, 'স্থূল-২'],
          [40, 45, P.red, 'অতি'],
        ];
        const pulse = 1 + 0.06 * Math.sin(t * 4);
        return (
          <g>
            {bands.map(([a, b, c, n]) => (
              <g key={n}>
                <rect x={X(a)} y={80} width={X(b) - X(a)} height={40} fill={c} fillOpacity={0.5} />
                <text x={(X(a) + X(b)) / 2} y={140} textAnchor="middle" fontSize={12} fill={P.ink}>
                  {n}
                </text>
                <text x={X(a)} y={72} textAnchor="middle" fontSize={11} fill={P.muted}>
                  {a}
                </text>
              </g>
            ))}
            <g transform={`translate(${X(bmi)} 100) scale(${pulse})`}>
              <path d="M0 -38 l-10 -16 h20 Z" fill={P.ink} />
              <circle r={8} fill={P.panel} stroke={P.ink} strokeWidth={3} />
            </g>
            <text x={X(bmi)} y={40} textAnchor="middle" fontSize={16} fontWeight={700} fill={P.ink}>
              BMI {bmi.toFixed(1)}
            </text>
            {/* body figure scales with bmi */}
            <g transform={`translate(110 ${190})`}>
              <circle cx={0} cy={12} r={14} fill={P.muted} />
              <ellipse cx={0} cy={70} rx={10 + Math.min(30, (bmi - 12) * 1.2)} ry={40} fill={P.muted} fillOpacity={0.7} />
              <rect x={-14} y={106} width={10} height={36} rx={4} fill={P.muted} />
              <rect x={4} y={106} width={10} height={36} rx={4} fill={P.muted} />
            </g>
            <rect x={220} y={180} width={400} height={140} rx={14} fill={P.panel} stroke={P.line} />
            <text x={236} y={208} fontSize={12} fill={P.muted}>দৈনিক খাদ্যশক্তির চাহিদা (কিলোক্যালরি)</text>
            <rect x={236} y={222} width={(bmr / 4000) * 360} height={26} rx={6} fill={P.sky} fillOpacity={0.6} />
            <text x={242 + (bmr / 4000) * 360} y={240} fontSize={12} fontWeight={700} fill={P.ink}>
              BMR {bmr.toFixed(0)}
            </text>
            <rect x={236} y={260} width={(need / 4000) * 360} height={26} rx={6} fill={P.amber} fillOpacity={0.7} />
            <text x={242 + (need / 4000) * 360} y={278} fontSize={12} fontWeight={700} fill={P.ink}>
              চাহিদা {need.toFixed(0)}
            </text>
            <text x={236} y={306} fontSize={11} fill={P.muted}>চাহিদার বেশি খেলে বাড়তি শক্তি মেদ হিসেবে জমে।</text>
          </g>
        );
      }}
    </AnimStage>
  );
}

function FoodEnergy({ theme }) {
  const [c, setC] = useState(15.4);
  const [p, setP] = useState(1.32);
  const [f, setF] = useState(0.24);
  const kc = c * 4;
  const kp = p * 4;
  const kf = f * 9;
  const tot = kc + kp + kf;
  return (
    <AnimStage
      theme={theme}
      resetKey="fe"
      staticT={1}
      title="খাদ্যে কত কিলোক্যালরি? শর্করা 4, আমিষ 4, চর্বি 9"
      desc="1 গ্রাম শর্করা বা আমিষ থেকে 4 এবং 1 গ্রাম চর্বি থেকে 9 খাদ্য ক্যালরি (কিলোক্যালরি) শক্তি পাওয়া যায়। প্রাথমিক মান পাঠ্যবইয়ের 20 গ্রাম চিড়ার উদাহরণ (শর্করা 15.4 g, আমিষ 1.32 g, চর্বি 0.24 g)।"
      takeaway={`${c} × 4 + ${p} × 4 + ${f} × 9 = ${kc.toFixed(2)} + ${kp.toFixed(2)} + ${kf.toFixed(2)} = ${tot.toFixed(2)} কিলোক্যালরি। 1 খাদ্য ক্যালরি = 1 কিলোক্যালরি = 4.2 কিলোজুল ⇒ ${(tot * 4.2).toFixed(1)} kJ।`}
      controls={
        <>
          <Slider label="শর্করা" value={c} min={0} max={100} step={0.1} unit=" g" onChange={setC} />
          <Slider label="আমিষ" value={p} min={0} max={50} step={0.01} unit=" g" onChange={setP} />
          <Slider label="চর্বি" value={f} min={0} max={40} step={0.01} unit=" g" onChange={setF} />
        </>
      }
      readouts={<Readout label="মোট" value={`${tot.toFixed(1)} kcal`} />}
    >
      {(t, P) => {
        const sc = 500 / Math.max(80, tot);
        const segs = [
          [kc, P.amber, 'শর্করা'],
          [kp, P.rose, 'আমিষ'],
          [kf, P.yellow, 'চর্বি'],
        ];
        let x = 60;
        return (
          <g>
            {segs.map(([v, col, n]) => {
              const w = v * sc;
              const g = (
                <g key={n}>
                  <rect x={x} y={140} width={Math.max(0, w)} height={60} fill={col} fillOpacity={0.7} />
                  {w > 50 && (
                    <text x={x + w / 2} y={176} textAnchor="middle" fontSize={12} fontWeight={700} fill={P.ink}>
                      {n} {v.toFixed(1)}
                    </text>
                  )}
                </g>
              );
              x += w;
              return g;
            })}
            <rect x={60} y={140} width={Math.max(1, tot * sc)} height={60} fill="none" stroke={P.ink} strokeWidth={2} />
            <text x={60} y={120} fontSize={14} fontWeight={700} fill={P.ink}>
              মোট {tot.toFixed(2)} কিলোক্যালরি
            </text>
            {[['শর্করা ×4', P.amber], ['আমিষ ×4', P.rose], ['চর্বি ×9', P.yellow]].map(([n, col], i) => (
              <g key={n}>
                <rect x={60 + i * 150} y={240} width={18} height={18} rx={4} fill={col} />
                <text x={86 + i * 150} y={254} fontSize={13} fill={P.ink}>
                  {n}
                </text>
              </g>
            ))}
            <circle cx={60 + tot * sc} cy={170} r={6 + 2 * Math.sin(t * 4)} fill={P.ink} />
          </g>
        );
      }}
    </AnimStage>
  );
}

export default function BioAnim5({ theme }) {
  return (
    <AnimList>
      <Gut theme={theme} />
      <Pyramid theme={theme} />
      <BmiBmr theme={theme} />
      <FoodEnergy theme={theme} />
    </AnimList>
  );
}
