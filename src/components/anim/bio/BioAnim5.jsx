import React, { useState } from 'react';
import { AnimStage, AnimList, Segmented, Slider, Label, Readout } from '../kit.jsx';
import { Explorer, FigureExplorer, fig } from './bkit.jsx';

const GUT = [
  { id: 'mouth', name: 'মুখগহ্বর', at: [40, 14], desc: 'দাঁত খাদ্য চিবিয়ে ছোট করে; লালাগ্রন্থির লালারসে টায়ালিন (লালা অ্যামাইলেজ) শ্বেতসারকে মলটোজে পরিণত করে। জিহ্বা খাদ্য লালার সাথে মিশিয়ে গলাধঃকরণে সাহায্য করে।' },
  { id: 'eso', name: 'অন্ননালি', at: [53, 26], desc: 'গলবিল থেকে পাকস্থলী পর্যন্ত নল; কোনো পরিপাক হয় না। পেরিস্ট্যালসিস (ঢেউয়ের মতো সংকোচন-প্রসারণ) খাদ্যকে নিচে ঠেলে দেয়।' },
  { id: 'stomach', name: 'পাকস্থলী', at: [63, 55], desc: 'থলির মতো অঙ্গ; প্রাচীরের গ্যাস্ট্রিক গ্রন্থি থেকে HCl ও পেপসিন নিঃসৃত হয়। HCl খাদ্যের জীবাণু মারে ও পেপসিনকে সক্রিয় করে; পেপসিন আমিষকে পেপটোনে ভাঙে। খাদ্য মণ্ড (কাইম) হয়।' },
  { id: 'liver', name: 'যকৃৎ', at: [42, 47], desc: 'দেহের বৃহত্তম গ্রন্থি; পিত্তরস তৈরি করে (গাঢ় সবুজ, তিক্ত, ক্ষারীয়; পানি, পিত্তলবণ, কোলেস্টেরল ও খনিজ লবণ — কোনো এনজাইম নেই)। এছাড়া গ্লাইকোজেন সঞ্চয়, বিষাক্ত পদার্থ নিষ্ক্রিয় করা, ইউরিয়া তৈরি।' },
  { id: 'gall', name: 'পিত্তথলি', at: [44, 53], desc: 'যকৃতের নিচে থলি; পিত্তরস জমা থাকে এবং পিত্তনালি দিয়ে ডিওডেনামে যায়। পিত্তরস খাদ্যের অম্লতা প্রশমিত করে ক্ষারীয় পরিবেশ দেয় এবং চর্বিকে ক্ষুদ্র দানায় (ইমালসিফিকেশন) ভাঙে।' },
  { id: 'pancreas', name: 'অগ্ন্যাশয়', at: [53, 62], desc: 'মিশ্র গ্রন্থি। অগ্ন্যাশয় রসে ট্রিপসিন (আমিষ → পেপটাইড), অ্যামাইলেজ (শ্বেতসার → মলটোজ) ও লাইপেজ (চর্বি → ফ্যাটি এসিড + গ্লিসারল)। এর আইলেটস অব ল্যাঙ্গারহ্যান্স থেকে ইনসুলিন হরমোনও নিঃসৃত হয়।' },
  { id: 'small', name: 'ক্ষুদ্রান্ত্র', at: [50, 76], desc: 'ডিওডেনাম, জেজুনাম ও ইলিয়াম নিয়ে গঠিত, পৌষ্টিকনালির দীর্ঘতম অংশ। ডিওডেনামে পিত্তরস ও অগ্ন্যাশয় রস মেশে; আন্ত্রিক রসের এনজাইমে পরিপাক সম্পূর্ণ হয়। অন্তঃপ্রাচীরের আঙুলের মতো ভিলাই পরিপাককৃত খাদ্য শোষণ করে।' },
  { id: 'large', name: 'বৃহদন্ত্র', at: [38, 72], desc: 'সিকাম, কোলন ও মলাশয় (রেকটাম)। সিকামের সাথে অ্যাপেন্ডিক্স যুক্ত। এখানে পানি ও খনিজ লবণ শোষিত হয়, অপাচ্য অংশ মল হিসেবে জমা হয়ে পায়ুপথে বের হয়।' },
];

const GUT_MORE = [
  { id: 'teeth', name: 'দাঁতের প্রকার', src: fig('117-132'), desc: 'দুধদাঁত 20টি; 18 বছরের মধ্যে মোট 28–32টি স্থায়ী দাঁত ওঠে — 8টি কর্তন, 4টি ছেদন, 8টি অগ্রপেষণ, 8টি পেষণ এবং 0–4টি আক্কেল দাঁত; খাদ্য কেটে, ছিঁড়ে ও পিষে পরিপাক শুরু করে।' },
  { id: 'tooth', name: 'দাঁতের গঠন', src: fig('117-131'), desc: 'মুকুট, গ্রীবা ও মূল। বাইরে শক্ত এনামেল, ভেতরে ডেন্টিন, মাঝে রক্তনালি ও স্নায়ুযুক্ত পাল্প গহ্বর; মূল সিমেন্টে চোয়ালের হাড়ে আটকানো।' },
  { id: 'glands', name: 'যকৃৎ ও অগ্ন্যাশয়ের নালি', src: fig('119-133'), desc: 'পিত্তথলির পিত্তনালি ও অগ্ন্যাশয়ের নালি মিলে ডিওডেনামে খোলে — পিত্তরস ও অগ্ন্যাশয় রস এখানে খাদ্যের সাথে মেশে।' },
  { id: 'villi', name: 'ভিলাই: শোষণ', src: fig('122-135'), desc: 'ক্ষুদ্রান্ত্রের প্রাচীরে আঙুলের মতো অসংখ্য ভিলাই শোষণতল বাড়ায়; গ্লুকোজ ও অ্যামাইনো এসিড কৈশিক জালিকায়, ফ্যাটি এসিড ও গ্লিসারল ল্যাকটিয়ালে শোষিত হয়।' },
];
const ENZ = [
  ['মুখ', 'টায়ালিন', 'শ্বেতসার → মলটোজ'],
  ['পাকস্থলী', 'পেপসিন (+HCl)', 'আমিষ → পেপটোন'],
  ['ডিওডেনাম', 'ট্রিপসিন', 'আমিষ → পেপটাইড'],
  ['ডিওডেনাম', 'অ্যামাইলেজ', 'শ্বেতসার → মলটোজ'],
  ['ডিওডেনাম', 'লাইপেজ (+পিত্ত)', 'চর্বি → ফ্যাটি এসিড + গ্লিসারল'],
  ['ক্ষুদ্রান্ত্র', 'মলটেজ, ইরেপসিন', 'মলটোজ → গ্লুকোজ; পেপটাইড → অ্যামাইনো এসিড'],
];

function EnzymeTable() {
  return (
    <div className="md:col-span-2 overflow-x-auto">
      <p className="text-xs font-semibold mb-2 opacity-70">কোন এনজাইম কী ভাঙে</p>
      <table className="w-full text-sm border-collapse">
        <tbody>
          {ENZ.map(([w, e, r], i) => (
            <tr key={i} className="border-t border-slate-300/40 dark:border-slate-600/50">
              <td className="py-1.5 pr-3 opacity-70 whitespace-nowrap">{w}</td>
              <td className="py-1.5 pr-3 font-semibold whitespace-nowrap">{e}</td>
              <td className="py-1.5 text-emerald-700 dark:text-emerald-400">{r}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Gut({ theme }) {
  return (
    <FigureExplorer
      theme={theme}
      parts={[...GUT, ...GUT_MORE]}
      src={fig('116-130')}
      initial="stomach"
      chipLabel="অঙ্গ বাছাই করো"
      title="মানুষের পরিপাকতন্ত্র: খাদ্য কোথায় কীভাবে ভাঙে"
      desc="পরিপাকতন্ত্রের দুটি অংশ — পৌষ্টিকনালি (মুখ থেকে পায়ু) ও পৌষ্টিক গ্রন্থি (লালাগ্রন্থি, যকৃৎ, অগ্ন্যাশয়, গ্যাস্ট্রিক ও আন্ত্রিক গ্রন্থি)। পাঠ্যবইয়ের চিত্রে নম্বর বা নাম বাছাই করো; দাঁত, ভিলাই ইত্যাদির কাছের চিত্রও আছে।"
      extra={<EnzymeTable />}
    />
  );
}

const PYR = [
  { id: 'carb', name: 'শর্করা (ভাত, রুটি, আলু)', at: [50, 66], desc: 'পিরামিডের সবচেয়ে চওড়া, নিচের স্তর — সবচেয়ে বেশি খেতে হবে। প্রধান শক্তির উৎস (1 গ্রাম = 4 কিলোক্যালরি)।' },
  { id: 'veg', name: 'শাকসবজি ও ফল', at: [36, 50], desc: 'দ্বিতীয় স্তর — ভাত-রুটির চেয়ে কম। ভিটামিন, খনিজ লবণ ও আঁশ (রাফেজ) দেয়; কোষ্ঠকাঠিন্য প্রতিরোধ করে।' },
  { id: 'prot', name: 'আমিষ (মাছ, মাংস, ডিম, দুধ, ডাল)', at: [52, 36], desc: 'তৃতীয় স্তর — আরও কম। দেহের বৃদ্ধি ও ক্ষয়পূরণ (1 গ্রাম = 4 কিলোক্যালরি)।' },
  { id: 'fat', name: 'তেল, চর্বি ও মিষ্টি', at: [47, 21], desc: 'সবচেয়ে উপরের সরু অংশ — সবচেয়ে কম খেতে হবে। বেশি শক্তি (1 গ্রাম = 9 কিলোক্যালরি); বেশি খেলে মেদ জমে, হৃদরোগের ঝুঁকি বাড়ে।' },
];

function Pyramid({ theme }) {
  return (
    <FigureExplorer
      theme={theme}
      parts={PYR}
      src={fig('101-118')}
      initial="carb"
      chipLabel="স্তর বাছাই করো"
      title="আদর্শ খাদ্য পিরামিড"
      desc="পিরামিডের নিচের স্তরের খাবার বেশি, ওপরের দিকে যত যাবে তত কম খেতে হবে। পাঠ্যবইয়ের চিত্রে প্রতিটি স্তর বাছাই করে দেখো কোন খাবার কতটা দরকার।"
    />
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
