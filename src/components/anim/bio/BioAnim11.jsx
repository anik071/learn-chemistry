import React, { useState } from 'react';
import { AnimStage, AnimList, Segmented, Slider, Readout } from '../kit.jsx';
import { Explorer, Chips, FigureExplorer, fig } from './bkit.jsx';

const FL = [
  { id: 'pedicel', name: 'বৃন্ত ও পুষ্পাক্ষ', at: [47, 94], desc: 'বৃন্ত ফুলকে কাণ্ডের সাথে যুক্ত রাখে; বৃন্তের মাথার স্ফীত অংশ পুষ্পাক্ষ, যার ওপর চারটি স্তবক সাজানো। ফুল আসলে প্রজননের জন্য রূপান্তরিত বিটপ।' },
  { id: 'calyx', name: 'বৃতি', at: [58, 74], desc: 'সবচেয়ে বাইরের সবুজ স্তবক; প্রতিটি খণ্ড বৃত্যাংশ। কুঁড়ি অবস্থায় ভেতরের অংশ রক্ষা করে, সবুজ হলে খাদ্য তৈরি করে। খণ্ডিত না হলে যুক্তবৃতি, সম্পূর্ণ খণ্ডিত হলে বিযুক্তবৃতি।' },
  { id: 'corolla', name: 'দলমণ্ডল', at: [54, 22], desc: 'বাইরের দিক থেকে দ্বিতীয় স্তবক; প্রতিটি খণ্ড পাপড়ি বা দল। রঙ ও গন্ধে পতঙ্গ আকর্ষণ করে পরাগায়নে সাহায্য করে। পাপড়ি যুক্ত থাকলে যুক্তদল, আলাদা থাকলে বিযুক্তদল।' },
  { id: 'andro', name: 'পুংস্তবক', at: [55, 41], desc: 'তৃতীয় স্তবক, অত্যাবশ্যকীয় অংশ; প্রতিটি অংশ পুংকেশর = পুংদণ্ড (filament) + পরাগধানী (anther)। পরাগধানীতে মিয়োসিসে পরাগরেণু তৈরি হয়। পুংদণ্ড এক গুচ্ছে — একগুচ্ছ (জবা), দুই গুচ্ছে — দ্বিগুচ্ছ (মটর); পরাগধানী যুক্ত — যুক্তধানী; দলের সাথে লাগানো — দললগ্ন (ধুতুরা)।' },
  { id: 'gyno', name: 'স্ত্রীস্তবক', at: [45, 30], desc: 'কেন্দ্রের অত্যাবশ্যকীয় স্তবক; প্রতিটি অংশ গর্ভপত্র = গর্ভমুণ্ড (stigma) + গর্ভদণ্ড (style) + গর্ভাশয় (ovary)। গর্ভপত্রগুলো যুক্ত থাকলে যুক্তগর্ভপত্রী, আলাদা হলে বিযুক্তগর্ভপত্রী।' },
  { id: 'ovule', name: 'ডিম্বক ও ভ্রূণথলি', at: [44, 62], desc: 'গর্ভাশয়ের ভেতরে ডিম্বক; তাতে ভ্রূণথলি — ডিম্বকরন্ধ্রের দিকে গর্ভযন্ত্র (ডিম্বাণু + দুটি সহকারী কোষ), বিপরীত দিকে তিনটি প্রতিপাদ কোষ, কেন্দ্রে গৌণ নিউক্লিয়াস (2n)। নিষেকের পর ডিম্বক বীজে, গর্ভাশয় ফলে পরিণত হয়।' },
];

function Flower({ theme }) {
  return (
    <FigureExplorer
      theme={theme}
      parts={[
        ...FL,
        { id: 'sac', name: 'ডিম্বকের গঠন ও নিষেক', src: fig('247-267'), desc: 'পরাগনালি গর্ভদণ্ড বেয়ে ডিম্বকরন্ধ্র দিয়ে ভ্রূণথলিতে ঢোকে; একটি পুংজনন কোষ ডিম্বাণুর সাথে, অন্যটি গৌণ নিউক্লিয়াসের সাথে মেলে — দ্বিনিষেক।' },
        { id: 'stamens', name: 'পুংস্তবকের প্রকার', src: fig('241-257'), desc: 'পুংকেশর একগুচ্ছ (জবা), দ্বিগুচ্ছ (মটর), বহুগুচ্ছ, পরাগধানী যুক্ত (যুক্তধানী) বা দলমণ্ডলে লাগানো (দললগ্ন) হতে পারে।' },
        { id: 'infl', name: 'পুষ্পমঞ্জরি', src: fig('242-260'), desc: '(ক) অনিয়ত — শীর্ষ বাড়তে থাকে, নিচের ফুল আগে ফোটে; (খ) নিয়ত — শীর্ষে ফুল হয়ে বৃদ্ধি থেমে যায়।' },
      ]}
      src={fig('240-256')}
      initial="gyno"
      chipLabel="অংশ বাছাই করো"
      title="ফুল: উদ্ভিদের প্রজনন অঙ্গ (লম্বচ্ছেদ)"
      desc="ফুলের চারটি স্তবক — বৃতি, দলমণ্ডল, পুংস্তবক ও স্ত্রীস্তবক। পুং ও স্ত্রী দুই স্তবকই থাকলে উভলিঙ্গ (জবা, ধুতুরা), একটি না থাকলে একলিঙ্গ (লাউ, কুমড়া)।"
    />
  );
}

const AG = {
  insect: { name: 'পতঙ্গ/প্রাণী', traits: ['ফুল বড়, রঙিন', 'মধুগ্রন্থি ও সুগন্ধ', 'পরাগ ও গর্ভমুণ্ড আঠালো', 'উদাহরণ: জবা; প্রাণী: কদম, শিমুল'] },
  wind: { name: 'বায়ু', traits: ['ফুল হালকা, মধু-গন্ধহীন', 'পরাগ হালকা, প্রচুর', 'গর্ভমুণ্ড শাখান্বিত, পালকের মতো', 'উদাহরণ: ধান'] },
  water: { name: 'পানি', traits: ['ফুল ক্ষুদ্র ও হালকা', 'পানিতে ভেসে পরাগ যায়', 'পরাগ পানিতে নষ্ট হয় না', 'উদাহরণ: পাতাশেওলা'] },
};

function Pollination({ theme }) {
  const [kind, setKind] = useState('cross');
  const [ag, setAg] = useState('insect');
  return (
    <AnimStage
      theme={theme}
      resetKey={kind + ag}
      staticT={2}
      title="পরাগায়ন: স্ব-পরাগায়ন বনাম পর-পরাগায়ন"
      desc="পরাগধানী থেকে পরাগরেণু একই ফুলে বা একই প্রজাতির অন্য ফুলের গর্ভমুণ্ডে স্থানান্তর। স্ব-পরাগায়নে অপচয় কম, বাহক লাগে না, প্রজাতির বিশুদ্ধতা বজায় থাকে, কিন্তু নতুন বৈশিষ্ট্য আসে না। পর-পরাগায়নে নতুন বৈশিষ্ট্য, বেশি অঙ্কুরোদগম ও জীবনীশক্তি — কিন্তু বাহকনির্ভর, অপচয় বেশি, বিশুদ্ধতা নষ্ট হতে পারে।"
      takeaway={kind === 'cross' ? `বাহক: ${AG[ag].name} — ${AG[ag].traits.join(' · ')}` : 'একই ফুলের (বা একই গাছের অন্য ফুলের) পরাগ নিজের গর্ভমুণ্ডে পড়ে — বাহকের দরকার নেই।'}
      controls={
        <>
          <Segmented theme={theme} label="ধরন" value={kind} onChange={setKind} options={[{ value: 'self', label: 'স্ব-পরাগায়ন' }, { value: 'cross', label: 'পর-পরাগায়ন' }]} />
          {kind === 'cross' && <Segmented theme={theme} label="বাহক" value={ag} onChange={setAg} options={[{ value: 'insect', label: 'পতঙ্গ' }, { value: 'wind', label: 'বায়ু' }, { value: 'water', label: 'পানি' }]} />}
        </>
      }
    >
      {(t, P) => {
        const fl = (x, col) => (
          <g>
            <path d={`M${x} 330 L${x} 220`} stroke={P.lime} strokeWidth={6} />
            <path d={`M${x - 8} 220 Q${x - 70} 180 ${x - 60} 120 Q${x - 20} 160 ${x} 210 Z`} fill={col} fillOpacity={0.7} />
            <path d={`M${x + 8} 220 Q${x + 70} 180 ${x + 60} 120 Q${x + 20} 160 ${x} 210 Z`} fill={col} fillOpacity={0.7} />
            <path d={`M${x} 214 L${x} 130`} stroke={P.emerald} strokeWidth={4} />
            <ellipse cx={x} cy={126} rx={10} ry={5} fill={P.emerald} />
            <path d={`M${x + 10} 214 Q${x + 26} 170 ${x + 30} 140`} stroke={P.orange} strokeWidth={2.5} fill="none" />
            <ellipse cx={x + 30} cy={136} rx={5} ry={8} fill={P.yellow} stroke={P.orange} />
          </g>
        );
        const f = ((t * 0.3) % 1 + 1) % 1;
        if (kind === 'self') {
          const px = 190 + 30 - f * 30, py = 136 - Math.sin(f * Math.PI) * 30 - f * 10;
          return (
            <g>
              {fl(190, P.rose)}
              <circle cx={px} cy={py} r={4} fill={P.yellow} stroke={P.orange} />
              <text x={190} y={60} textAnchor="middle" fontSize={13} fontWeight={700} fill={P.ink}>একই ফুল</text>
              <path d="M222 136 Q206 100 192 124" stroke={P.amber} strokeDasharray="4 4" fill="none" />
              <rect x={400} y={70} width={220} height={200} rx={14} fill={P.panel} stroke={P.line} />
              {['অপচয় কম', 'বাহক লাগে না', 'বিশুদ্ধতা বজায়', 'নতুন বৈশিষ্ট্য আসে না', 'জীবনীশক্তি কমতে পারে'].map((s, i) => (
                <text key={s} x={416} y={104 + i * 34} fontSize={13} fill={i < 3 ? P.emerald : P.rose}>{i < 3 ? '✓' : '✗'} {s}</text>
              ))}
            </g>
          );
        }
        const x0 = 150, x1 = 430;
        const bx = x0 + 30 + (x1 - x0 - 30) * f;
        const by = ag === 'insect' ? 128 - Math.sin(f * Math.PI) * 45 : ag === 'wind' ? 120 - Math.sin(f * Math.PI) * 40 + Math.sin(t * 6) * 6 : 300;
        return (
          <g>
            {ag === 'water' && <rect x={0} y={290} width={640} height={50} fill={P.sky} fillOpacity={0.25} />}
            {fl(x0, P.rose)}
            {fl(x1, P.rose)}
            {ag === 'insect' && (
              <g transform={`translate(${bx} ${by})`}>
                <ellipse cx={0} cy={0} rx={12} ry={7} fill={P.amber} />
                <path d="M-4 -6 l-6 -10 M4 -6 l6 -10" stroke={P.ink} strokeWidth={1.5} />
                <ellipse cx={-4} cy={-8} rx={8} ry={5} fill={P.white} opacity={0.8} transform={`rotate(${Math.sin(t * 30) * 20} -4 -4)`} />
                <circle cx={6} cy={4} r={3} fill={P.yellow} />
              </g>
            )}
            {ag === 'wind' && [0, 1, 2, 3, 4, 5].map((k) => {
              const ff = ((f + k * 0.08) % 1);
              return <circle key={k} cx={x0 + 30 + (x1 - x0 - 30) * ff} cy={130 + Math.sin(t * 4 + k) * 20 - k * 6} r={3} fill={P.yellow} />;
            })}
            {ag === 'wind' && [0, 1, 2].map((k) => <path key={k} d={`M${60 + ((t * 80 + k * 200) % 560)} ${80 + k * 30} q20 -10 40 0`} stroke={P.muted} fill="none" />)}
            {ag === 'water' && <circle cx={bx} cy={by} r={5} fill={P.yellow} stroke={P.orange} />}
            <text x={290} y={40} textAnchor="middle" fontSize={13} fontWeight={700} fill={P.ink}>একই প্রজাতির দুটি ভিন্ন গাছ</text>
            <rect x={500} y={70} width={130} height={200} rx={14} fill={P.panel} stroke={P.line} />
            {AG[ag].traits.map((s, i) => (
              <foreignObject key={s} x={508} y={78 + i * 48} width={116} height={46}>
                <div xmlns="http://www.w3.org/1999/xhtml" style={{ fontSize: 11, lineHeight: 1.35, color: P.ink }}>{s}</div>
              </foreignObject>
            ))}
          </g>
        );
      }}
    </AnimStage>
  );
}

function DoubleFert({ theme }) {
  return (
    <AnimStage
      theme={theme}
      staticT={9}
      title="দ্বিনিষেক: সপুষ্পক উদ্ভিদের বিশেষ ঘটনা"
      desc="গর্ভমুণ্ডে পড়া পরাগরেণু অঙ্কুরিত হয়ে পরাগনালি তৈরি করে; নালি গর্ভদণ্ড বেয়ে ডিম্বকরন্ধ্র দিয়ে ভ্রূণথলিতে ঢোকে এবং দুটি পুংজনন কোষ (n) ছাড়ে। একটি ডিম্বাণুর (n) সাথে মিলে জাইগোট (2n), অন্যটি গৌণ নিউক্লিয়াসের (2n) সাথে মিলে ট্রিপ্লয়েড সস্য নিউক্লিয়াস (3n)।"
      takeaway="প্রায় একই সময়ে দুটি মিলন ঘটে বলে একে দ্বিনিষেক বলে। জাইগোট → ভ্রূণ, সস্য কোষ → বীজের খাদ্যভান্ডার (সস্য), ডিম্বক → বীজ, গর্ভাশয় → ফল।"
    >
      {(t, P) => {
        const T = t % 12;
        const grow = Math.min(1, T / 4);
        const tubeY = 40 + grow * 200;
        const fuse = T > 5 ? Math.min(1, (T - 5) / 2.5) : 0;
        const done = T > 7.8;
        return (
          <g>
            <path d="M200 20 Q250 10 300 20 L280 60 L270 230 Q330 230 340 280 Q340 330 250 330 Q160 330 160 280 Q170 230 230 230 L220 60 Z" fill={P.lime} fillOpacity={0.15} stroke={P.emerald} strokeWidth={2} />
            <circle cx={250} cy={30} r={12} fill={P.yellow} stroke={P.orange} strokeWidth={2} />
            <path d={`M250 40 L250 ${tubeY}`} stroke={P.orange} strokeWidth={5} />
            {!done && grow < 1 && (
              <g>
                <circle cx={250} cy={tubeY - 8} r={4} fill={P.blue} />
                <circle cx={250} cy={tubeY - 20} r={4} fill={P.blue} />
              </g>
            )}
            <ellipse cx={250} cy={280} rx={60} ry={42} fill={P.sky} fillOpacity={0.15} stroke={P.sky} />
            {/* egg at bottom near micropyle? draw egg at top-left of sac, secondary nucleus centre */}
            {!done && <circle cx={230} cy={262} r={10} fill={P.rose} />}
            {!done && <circle cx={272} cy={290} r={12} fill={P.amber} />}
            {grow >= 1 && !done && (
              <g>
                <circle cx={250 + (230 - 250) * fuse} cy={244 + (262 - 244) * fuse} r={4} fill={P.blue} />
                <circle cx={250 + (272 - 250) * fuse} cy={244 + (290 - 244) * fuse} r={4} fill={P.blue} />
              </g>
            )}
            {done && (
              <g>
                <circle cx={230} cy={262} r={13} fill={P.emerald} />
                <text x={230} y={266} textAnchor="middle" fontSize={10} fill={P.white} fontWeight={700}>2n</text>
                <circle cx={272} cy={290} r={15} fill={P.orange} />
                <text x={272} y={294} textAnchor="middle" fontSize={10} fill={P.white} fontWeight={700}>3n</text>
              </g>
            )}
            <text x={318} y={60} fontSize={12} fill={P.orange}>পরাগনালি</text>
            <rect x={400} y={50} width={226} height={250} rx={16} fill={P.panel} stroke={P.line} />
            <text x={416} y={84} fontSize={13} fontWeight={700} fill={P.ink}>প্রথম মিলন</text>
            <text x={416} y={106} fontSize={12.5} fill={P.ink}>পুংজনন কোষ (n) + ডিম্বাণু (n)</text>
            <text x={416} y={126} fontSize={12.5} fill={P.emerald} fontWeight={700}>= জাইগোট (2n) → ভ্রূণ</text>
            <text x={416} y={170} fontSize={13} fontWeight={700} fill={P.ink}>দ্বিতীয় মিলন</text>
            <text x={416} y={192} fontSize={12.5} fill={P.ink}>পুংজনন কোষ (n) + গৌণ নিউক্লিয়াস (2n)</text>
            <text x={416} y={212} fontSize={12.5} fill={P.orange} fontWeight={700}>= সস্য নিউক্লিয়াস (3n)</text>
            <text x={416} y={256} fontSize={11.5} fill={P.muted}>ভ্রূণে: ভিত্তি কোষ → ভ্রূণধারক,</text>
            <text x={416} y={274} fontSize={11.5} fill={P.muted}>এপিক্যাল কোষ → ভ্রূণ</text>
          </g>
        );
      }}
    </AnimStage>
  );
}

const STAGES = [
  ['নিষিক্তকরণ', 'ডিম্বনালিতে শুক্রাণু (n) ও ডিম্বাণু (n) মিলে জাইগোট (2n)।'],
  ['≈ 36 ঘণ্টা', 'নিষিক্ত ডিম্বাণুর প্রথম বিভাজন — দুটি কোষ।'],
  ['≈ 72 ঘণ্টা', '16 কোষের গঠন (মরুলা), পরে বলের মতো আকার — জরায়ুর দিকে এগোয়।'],
  ['4 সপ্তাহ', 'ভ্রূণ তরলের মধ্যে ভাসে; হৃৎস্পন্দন ও মস্তিষ্কের গঠন শুরু।'],
  ['5 সপ্তাহ', 'ভ্রূণের বৃদ্ধি চলতে থাকে; হাত ও পায়ের গঠনের জন্য মুকুলের মতো অঙ্গাণু তৈরি হয়।'],
  ['8 সপ্তাহ', 'ভ্রূণকে এখন ফিটাস বলে; অঙ্গগুলো তৈরি কিন্তু ছোট।'],
  ['28 সপ্তাহ', 'ফিটাস পূর্ণাঙ্গতা পায়; দৈহিক বৃদ্ধি চলে।'],
  ['38 সপ্তাহ', 'মাথা নিচের দিকে ঘুরে যায়; প্রসবের প্রস্তুতি। গড়ে ≈ 40 সপ্তাহ মাতৃগর্ভে।'],
];

function Embryo({ theme }) {
  const at = [[12, 20], [33, 20], [57, 20], [82, 20], [12, 65], [35, 65], [57, 65], [82, 65]];
  return (
    <FigureExplorer
      theme={theme}
      parts={[
        ...STAGES.map(([name, desc], i) => ({ id: `s${i}`, name, desc, at: at[i] })),
        { id: 'placenta', name: 'অমরা ও নাভিরজ্জু', src: fig('252-269'), desc: 'অমরার মাধ্যমে মায়ের রক্ত থেকে খাদ্য ও O₂ ভ্রূণে যায়, CO₂ ও বর্জ্য মায়ের রক্তে ফেরে; আম্বিলিক্যাল কর্ড অমরাকে ভ্রূণের নাভির সাথে যুক্ত করে।' },
        { id: 'steps', name: 'মানব প্রজননের ধাপ', src: fig('249-268'), desc: 'শুক্রাণু মাতৃকোষ ও ডিম্বাণু মাতৃকোষ মিয়োসিসে হ্যাপ্লয়েড শুক্রাণু ও ডিম্বাণু তৈরি করে; নিষেকে ডিপ্লয়েড জাইগোট।' },
        { id: 'hiv', name: 'HIV ভাইরাস', src: fig('254-271'), desc: 'RNA ও রিভার্স ট্রান্সক্রিপটেজ এনজাইমবাহী ভাইরাস; গায়ে GP120 ও GP41 গ্লাইকোপ্রোটিন দিয়ে শ্বেত কণিকায় (CD4) লেগে যায়।' },
      ]}
      src={fig('253-270')}
      initial="s3"
      chipLabel="ধাপ বাছাই করো"
      title="মাতৃগর্ভে ভ্রূণের বিকাশ"
      desc="জাইগোট বিভাজিত হতে হতে জরায়ুতে পৌঁছে প্রাচীরে সংস্থাপিত হয় — গর্ভধারণ। পাঠ্যবইয়ের চিত্রে নিষেক থেকে 38 সপ্তাহ পর্যন্ত আটটি ধাপ।"
    />
  );
}

export default function BioAnim11({ theme }) {
  return (
    <AnimList>
      <Flower theme={theme} />
      <Pollination theme={theme} />
      <FigureExplorer
        theme={theme}
        parts={[
          { id: 'sc', name: 'স্ব ও পর-পরাগায়ন', src: fig('243-262'), desc: 'একই ফুলে বা একই গাছের ফুলে পরাগ পড়লে স্ব-পরাগায়ন; একই প্রজাতির ভিন্ন গাছের ফুলে পড়লে পর-পরাগায়ন।' },
          { id: 'bee', name: 'পতঙ্গপরাগী ফুল', src: fig('243-261'), desc: 'রঙিন, সুগন্ধী, মধুযুক্ত ফুলে মৌমাছি মধু খেতে বসে; গায়ে লেগে থাকা পরাগ অন্য ফুলের গর্ভমুণ্ডে পৌঁছে যায়।' },
          { id: 'bird', name: 'প্রাণীপরাগী ফুল', src: fig('244-263'), desc: 'পাখি মধু খাওয়ার সময় ঠোঁট ও মাথায় পরাগ লেগে যায় — কদম, শিমুল, কচু ইত্যাদি প্রাণীপরাগী।' },
          { id: 'male', name: 'পুং-গ্যামেটোফাইট', src: fig('244-264'), desc: 'পরাগরেণুর নিউক্লিয়াস ভাগ হয়ে নালিকা নিউক্লিয়াস ও জনন নিউক্লিয়াস; পরাগনালিতে জনন নিউক্লিয়াস থেকে দুটি পুং গ্যামেট।' },
          { id: 'female', name: 'স্ত্রী-গ্যামেটোফাইট', src: fig('245-265'), desc: 'স্ত্রীরেণু মাতৃকোষ মিয়োসিসে চারটি কোষ দেয়, তিনটি নষ্ট হয়; বাকিটি থেকে 8 নিউক্লিয়াসের ভ্রূণথলি।' },
          { id: 'cycle', name: 'সপুষ্পক উদ্ভিদের জীবনচক্র', src: fig('246-266'), desc: 'স্পোরোফাইট (2n) উদ্ভিদ → ফুলে মিয়োসিসে গ্যামেটোফাইট (n) → গ্যামেট → নিষেক → জাইগোট (2n) → ভ্রূণ → বীজ → নতুন উদ্ভিদ।' },
        ]}
        chipLabel="চিত্র বাছাই করো"
        title="পাঠ্যবইয়ের চিত্রে পরাগায়ন ও গ্যামেটোফাইট"
        desc="পরাগায়নের আসল ছবি এবং পরাগরেণু ও ভ্রূণথলি তৈরির ধাপ।"
      />
      <DoubleFert theme={theme} />
      <Embryo theme={theme} />
    </AnimList>
  );
}
