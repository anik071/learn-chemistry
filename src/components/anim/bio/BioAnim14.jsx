import React, { useState } from 'react';
import { AnimStage, AnimList } from '../kit.jsx';
import { Chips } from './bkit.jsx';

const TC = [
  { id: '0', name: '১. মাতৃ উদ্ভিদ', desc: 'উন্নত গুণসম্পন্ন, স্বাস্থ্যবান ও রোগমুক্ত উদ্ভিদ বাছাই করে তার কোনো অংশ (শীর্ষ বা পার্শ্বমুকুল, পর্ব, মূলাংশ, পরাগরেণু) — এক্সপ্ল্যান্ট — নেওয়া হয়।' },
  { id: '1', name: '২. কালচার মাধ্যম', desc: 'খনিজ পুষ্টি, ভিটামিন, ফাইটোহরমোন, চিনি এবং প্রায়-কঠিন করার জন্য অ্যাগার মিশিয়ে মাধ্যম তৈরি; টেস্টটিউব বা ফ্লাস্কে ঢেলে মুখ বন্ধ করে অটোক্লেভে 121°C তাপমাত্রা ও 15 পাউন্ড/বর্গইঞ্চি চাপে 20 মিনিট রেখে জীবাণুমুক্ত করা হয়।' },
  { id: '2', name: '৩. জীবাণুমুক্ত আবাদ', desc: 'জীবাণুমুক্ত এক্সপ্ল্যান্ট মাধ্যমে বসিয়ে মুখ বন্ধ করে নির্দিষ্ট আলো ও তাপমাত্রার (প্রায় 25°C) নিয়ন্ত্রিত কক্ষে রাখা হয়।' },
  { id: '3', name: '৪. ক্যালাস ও অণুচারা', desc: 'টিস্যু বারবার বিভাজিত হয়ে সরাসরি অণুচারা বা অবয়বহীন টিস্যুমণ্ড (ক্যালাস) তৈরি করে; ক্যালাস থেকে পর্যায়ক্রমে অনেক অণুচারা জন্মায়।' },
  { id: '4', name: '৫. মূল উৎপাদন', desc: 'চারায় মূল না হলে নির্দিষ্ট উচ্চতার পর বিটপ কেটে মূল উৎপাদনকারী মাধ্যমে আবার বসানো হয়।' },
  { id: '5', name: '৬. মাঠে স্থানান্তর', desc: 'চারা পানিতে ধুয়ে অ্যাগারমুক্ত করে মাটিভরা ছোট পাত্রে লাগানো হয়; সবল হলে প্রাকৃতিক পরিবেশে মাটিতে রোপণ।' },
];

function TissueCulture({ theme }) {
  const [pin, setPin] = useState('auto');
  return (
    <AnimStage
      theme={theme}
      resetKey={pin}
      staticT={10}
      title="টিস্যু কালচার: এক টুকরো থেকে হাজার চারা"
      desc="উদ্ভিদের বিভিন্ন অংশে টোটিপোটেন্ট (সর্বক্ষম) কোষ থাকায় প্রায় যেকোনো অংশ থেকে হুবহু আরেকটি পূর্ণাঙ্গ উদ্ভিদ জন্মানো যায় — এটাই মূলনীতি। জীবাণুমুক্ত পুষ্টিবর্ধক মাধ্যমে টিস্যু বাড়ানোর প্রক্রিয়াই টিস্যু কালচার।"
      takeaway={null}
      controls={<Chips items={[{ id: 'auto', name: 'নিজে চলুক' }, ...TC]} value={pin} onChange={setPin} label="ধাপ" />}
    >
      {(t, P) => {
        const i = pin === 'auto' ? Math.floor(t / 2) % 6 : +pin;
        const g = pin === 'auto' ? (t % 2) / 2 : 1;
        const flask = (x, children, medium = true) => (
          <g>
            <path d={`M${x - 16} 120 L${x - 16} 170 L${x - 60} 290 Q${x - 64} 304 ${x - 50} 304 L${x + 50} 304 Q${x + 64} 304 ${x + 60} 290 L${x + 16} 170 L${x + 16} 120`} fill={P.sky} fillOpacity={0.08} stroke={P.sky} strokeWidth={2.5} />
            <rect x={x - 20} y={108} width={40} height={14} rx={4} fill={P.faint} stroke={P.muted} />
            {medium && <path d={`M${x - 52} 270 L${x + 52} 270 L${x + 58} 290 Q${x + 60} 300 ${x + 50} 300 L${x - 50} 300 Q${x - 60} 300 ${x - 58} 290 Z`} fill={P.amber} fillOpacity={0.35} />}
            {children}
          </g>
        );
        let scene;
        if (i === 0) {
          scene = (
            <g>
              <path d="M200 300 L200 140" stroke={P.emerald} strokeWidth={8} />
              {[0, 1, 2, 3].map((k) => (
                <ellipse key={k} cx={200 + (k % 2 ? 30 : -30)} cy={170 + k * 30} rx={28} ry={10} fill={P.emerald} />
              ))}
              <circle cx={200} cy={134} r={10} fill={P.lime} stroke={P.amber} strokeWidth={3} />
              <path d={`M220 130 L${260 + g * 60} ${110 - g * 20}`} stroke={P.muted} strokeWidth={2} strokeDasharray="4 4" />
              <circle cx={260 + g * 60} cy={110 - g * 20} r={8} fill={P.lime} />
              <text x={330} y={80} fontSize={12} fill={P.amber} fontWeight={700}>এক্সপ্ল্যান্ট</text>
            </g>
          );
        } else if (i === 1) {
          scene = (
            <g>
              {flask(200, null)}
              <rect x={330} y={150} width={110} height={130} rx={14} fill={P.panel} stroke={P.line} strokeWidth={2} />
              <text x={385} y={200} textAnchor="middle" fontSize={13} fontWeight={700} fill={P.ink}>অটোক্লেভ</text>
              <text x={385} y={222} textAnchor="middle" fontSize={12} fill={P.rose}>121°C</text>
              <text x={385} y={240} textAnchor="middle" fontSize={11} fill={P.muted}>15 lb/in² · 20 মি.</text>
              {[0, 1, 2].map((k) => <path key={k} d={`M${360 + k * 20} 146 q5 -10 0 -20 q-5 -10 0 -20`} stroke={P.muted} fill="none" opacity={0.5 + 0.5 * Math.sin(t * 4 + k)} />)}
            </g>
          );
        } else if (i === 2) {
          scene = flask(240, <circle cx={240} cy={266} r={8} fill={P.lime} />);
        } else if (i === 3) {
          const n = Math.floor(3 + g * 14);
          scene = flask(
            240,
            <g>
              {Array.from({ length: n }).map((_, k) => <circle key={k} cx={240 + Math.cos(k * 2.3) * (6 + k * 1.6)} cy={262 - Math.abs(Math.sin(k * 1.7)) * (4 + k)} r={5} fill={P.lime} stroke={P.emerald} />)}
              {g > 0.5 && [-20, 0, 20].map((dx) => <path key={dx} d={`M${240 + dx} 250 l0 -${30 * (g - 0.5) * 2} m0 0 l-8 -6 m8 6 l8 -6`} stroke={P.emerald} strokeWidth={3} fill="none" />)}
            </g>
          );
        } else if (i === 4) {
          scene = flask(
            240,
            <g>
              <path d="M240 268 L240 200" stroke={P.emerald} strokeWidth={4} />
              <ellipse cx={226} cy={210} rx={14} ry={6} fill={P.emerald} />
              <ellipse cx={254} cy={222} rx={14} ry={6} fill={P.emerald} />
              {[-1, 0, 1].map((k) => <path key={k} d={`M240 268 q${k * 10} ${10 * g} ${k * 18} ${24 * g}`} stroke={P.orange} strokeWidth={2} fill="none" />)}
            </g>
          );
        } else {
          scene = (
            <g>
              {[120, 240, 360].map((x, k) => (
                <g key={x}>
                  <path d={`M${x - 40} 240 L${x + 40} 240 L${x + 30} 300 L${x - 30} 300 Z`} fill={P.orange} fillOpacity={0.5} />
                  <path d={`M${x} 240 L${x} ${200 - g * 30}`} stroke={P.emerald} strokeWidth={4} />
                  <ellipse cx={x - 14} cy={210 - g * 20} rx={14} ry={6} fill={P.emerald} />
                  <ellipse cx={x + 14} cy={220 - g * 10} rx={14} ry={6} fill={P.emerald} />
                </g>
              ))}
              <text x={240} y={326} textAnchor="middle" fontSize={11} fill={P.muted}>মাতৃ উদ্ভিদের হুবহু অনুলিপি</text>
            </g>
          );
        }
        return (
          <g>
            {scene}
            <rect x={460} y={40} width={166} height={270} rx={14} fill={P.panel} stroke={P.line} />
            <text x={543} y={68} textAnchor="middle" fontSize={14} fontWeight={700} fill={P.emerald}>{TC[i].name}</text>
            <foreignObject x={470} y={78} width={146} height={226}>
              <div xmlns="http://www.w3.org/1999/xhtml" style={{ fontSize: 12, lineHeight: 1.5, color: P.ink }}>{TC[i].desc}</div>
            </foreignObject>
          </g>
        );
      }}
    </AnimStage>
  );
}

const RD = [
  { id: '0', name: '১. DNA পৃথক', desc: 'দাতা কোষ (যেমন মানুষের কোষ) থেকে কাঙ্ক্ষিত জিনসহ DNA এবং বাহক হিসেবে E. coli ব্যাকটেরিয়ার প্লাজমিড পৃথক করা হয়। প্লাজমিড = ব্যাকটেরিয়ার ক্রোমোজোমের বাইরের ছোট বৃত্তাকার, স্ববিভাজনক্ষম DNA।' },
  { id: '1', name: '২. কাটা', desc: 'রেস্ট্রিকশন এনজাইম (বিশেষ উৎসেচক) দিয়ে দাতা DNA ও প্লাজমিড দুটোকেই নির্দিষ্ট স্থানে কাটা হয়; দাতা DNA-র একটি খণ্ডে কাঙ্ক্ষিত জিন থাকে।' },
  { id: '2', name: '৩. জোড়া', desc: 'লাইগেজ এনজাইম “আঠার” মতো কাজ করে জিনটিকে প্লাজমিডের কাটা দুই প্রান্তের মাঝে বসিয়ে দেয় — তৈরি হলো রিকম্বিন্যান্ট DNA (রিকম্বিন্যান্ট প্লাজমিড)।' },
  { id: '3', name: '৪. ট্রান্সফরমেশন', desc: 'রিকম্বিন্যান্ট প্লাজমিড ব্যাকটেরিয়ার ভেতরে প্রবেশ করানো হয় — এ পদ্ধতি ট্রান্সফরমেশন। নতুন জিন পাওয়া ব্যাকটেরিয়া ট্রান্সজেনিক জীব।' },
  { id: '4', name: '৫. জিন ক্লোনিং', desc: 'জিনবাহী ব্যাকটেরিয়া শনাক্ত করে আলাদা করে ব্যাপক বংশবৃদ্ধি ঘটানো হয় — প্রত্যেকটিতে এখন সেই জিন। এটাই জিন ক্লোনিং।' },
  { id: '5', name: '৬. উৎপাদন', desc: 'ব্যাকটেরিয়াগুলো জিনের নির্দেশে প্রোটিন বানায় — যেমন মানুষের ইনসুলিন জিনবাহী E. coli ও ইস্ট থেকে বাণিজ্যিক ইনসুলিন, যা ডায়াবেটিসের চিকিৎসায় ব্যবহৃত।' },
];

function Recombinant({ theme }) {
  const [pin, setPin] = useState('auto');
  return (
    <AnimStage
      theme={theme}
      resetKey={pin}
      staticT={9}
      title="জিন প্রকৌশল: রিকম্বিন্যান্ট DNA ও ইনসুলিন"
      desc="এক জীব থেকে নির্দিষ্ট জিনবাহী DNA খণ্ড আলাদা করে অন্য জীবে স্থানান্তরের কৌশল জিন প্রকৌশল। মানুষের অন্ত্রের ব্যাকটেরিয়া Escherichia coli নিয়ে গবেষণা থেকেই এর অধিকাংশ কৌশল আবিষ্কৃত।"
      takeaway={null}
      controls={<Chips items={[{ id: 'auto', name: 'নিজে চলুক' }, ...RD]} value={pin} onChange={setPin} label="ধাপ" />}
    >
      {(t, P) => {
        const i = pin === 'auto' ? Math.floor(t / 2) % 6 : +pin;
        const g = pin === 'auto' ? (t % 2) / 2 : 1;
        const plasmid = (cx, cy, r, open, gene) => (
          <g>
            <circle cx={cx} cy={cy} r={r} fill="none" stroke={P.sky} strokeWidth={6} strokeDasharray={open ? `${2 * Math.PI * r * 0.85} ${2 * Math.PI * r * 0.15}` : undefined} transform={`rotate(-60 ${cx} ${cy})`} />
            {gene && <path d={`M${cx + r * Math.cos(-1.2)} ${cy + r * Math.sin(-1.2)} A ${r} ${r} 0 0 1 ${cx + r * Math.cos(-0.25)} ${cy + r * Math.sin(-0.25)}`} stroke={P.rose} strokeWidth={7} fill="none" />}
          </g>
        );
        const dna = (x, y, cut) => (
          <g>
            <line x1={x} y1={y} x2={x + 90 - (cut ? 10 : 0)} y2={y} stroke={P.ink} strokeWidth={6} />
            <line x1={x + 90 + (cut ? 10 : 0)} y1={y} x2={x + 140 - (cut ? 10 : 0)} y2={y} stroke={P.rose} strokeWidth={7} />
            <line x1={x + 140 + (cut ? 10 : 0)} y1={y} x2={x + 230} y2={y} stroke={P.ink} strokeWidth={6} />
            <text x={x + 115} y={y - 12} textAnchor="middle" fontSize={11} fill={P.rose} fontWeight={700}>কাঙ্ক্ষিত জিন</text>
          </g>
        );
        let scene;
        if (i === 0) {
          scene = (
            <g>
              <ellipse cx={130} cy={110} rx={90} ry={60} fill={P.rose} fillOpacity={0.1} stroke={P.rose} />
              <text x={130} y={70} textAnchor="middle" fontSize={12} fill={P.rose}>দাতা কোষ</text>
              {dna(40, 110 + g * 60, false)}
              <rect x={300} y={60} width={150} height={90} rx={40} fill={P.emerald} fillOpacity={0.1} stroke={P.emerald} />
              <text x={375} y={52} textAnchor="middle" fontSize={12} fill={P.emerald}>E. coli</text>
              {plasmid(375 + g * 0, 105 + g * 120, 22, false, false)}
              <text x={420} y={240} fontSize={11} fill={P.sky}>প্লাজমিড</text>
            </g>
          );
        } else if (i === 1) {
          scene = (
            <g>
              {dna(40, 140, g > 0.4)}
              {plasmid(375, 150, 40, g > 0.4, false)}
              {[150, 210, 350].map((x, k) => (
                <g key={k} transform={`translate(${x} ${100 - (1 - g) * 40}) rotate(${g * 40})`}>
                  <path d="M0 0 l-8 -16 M0 0 l8 -16" stroke={P.amber} strokeWidth={3} />
                  <circle cx={-8} cy={-20} r={5} fill="none" stroke={P.amber} strokeWidth={2} />
                  <circle cx={8} cy={-20} r={5} fill="none" stroke={P.amber} strokeWidth={2} />
                </g>
              ))}
              <text x={240} y={60} textAnchor="middle" fontSize={12} fill={P.amber} fontWeight={700}>রেস্ট্রিকশন এনজাইম (কাঁচি)</text>
            </g>
          );
        } else if (i === 2) {
          scene = (
            <g>
              <line x1={140 + g * 180} y1={170 - g * 70} x2={190 + g * 180} y2={170 - g * 70} stroke={P.rose} strokeWidth={7} opacity={1 - g} />
              {plasmid(330, 170, 56, g < 1, g >= 0.95)}
              {g > 0.6 && [0, 1].map((k) => <circle key={k} cx={330 + 56 * Math.cos(-1.2 + k * 0.95)} cy={170 + 56 * Math.sin(-1.2 + k * 0.95)} r={6} fill={P.amber} />)}
              <text x={330} y={260} textAnchor="middle" fontSize={12} fill={P.amber} fontWeight={700}>লাইগেজ = আঠা</text>
              <text x={330} y={176} textAnchor="middle" fontSize={11} fill={P.ink}>রিকম্বিন্যান্ট</text>
            </g>
          );
        } else if (i === 3) {
          scene = (
            <g>
              <rect x={160} y={100} width={240} height={140} rx={70} fill={P.emerald} fillOpacity={0.12} stroke={P.emerald} strokeWidth={2} />
              <text x={280} y={92} textAnchor="middle" fontSize={12} fill={P.emerald}>ব্যাকটেরিয়া</text>
              {plasmid(80 + g * 200, 170, 24, false, true)}
              <text x={280} y={270} textAnchor="middle" fontSize={12} fill={P.ink}>ট্রান্সফরমেশন → ট্রান্সজেনিক ব্যাকটেরিয়া</text>
            </g>
          );
        } else if (i === 4) {
          const n = Math.min(16, Math.floor(1 + g * 16));
          scene = (
            <g>
              {Array.from({ length: n }).map((_, k) => {
                const x = 80 + (k % 4) * 90, y = 80 + Math.floor(k / 4) * 60;
                return (
                  <g key={k}>
                    <rect x={x} y={y} width={70} height={36} rx={18} fill={P.emerald} fillOpacity={0.15} stroke={P.emerald} />
                    {plasmid(x + 35, y + 18, 9, false, true)}
                  </g>
                );
              })}
              <text x={240} y={330} textAnchor="middle" fontSize={12} fill={P.ink}>জিন ক্লোনিং — প্রতিটিতে একই জিন</text>
            </g>
          );
        } else {
          scene = (
            <g>
              <path d="M120 120 L120 260 Q120 300 160 300 L320 300 Q360 300 360 260 L360 120" fill={P.amber} fillOpacity={0.12} stroke={P.amber} strokeWidth={3} />
              <text x={240} y={110} textAnchor="middle" fontSize={12} fill={P.amber} fontWeight={700}>ফারমেন্টার</text>
              {Array.from({ length: 10 }).map((_, k) => <rect key={k} x={140 + (k % 5) * 40} y={180 + Math.floor(k / 5) * 50} width={30} height={16} rx={8} fill={P.emerald} fillOpacity={0.5} />)}
              {Array.from({ length: 6 }).map((_, k) => {
                const f = ((t * 0.5 + k / 6) % 1 + 1) % 1;
                return <circle key={k} cx={150 + k * 34} cy={280 - f * 150} r={5} fill={P.sky} opacity={1 - f} />;
              })}
              <text x={400} y={200} fontSize={13} fontWeight={700} fill={P.sky}>ইনসুলিন</text>
              <path d="M370 196 L392 196" stroke={P.sky} strokeWidth={2} />
            </g>
          );
        }
        return (
          <g>
            {scene}
            <rect x={460} y={40} width={166} height={270} rx={14} fill={P.panel} stroke={P.line} />
            <text x={543} y={68} textAnchor="middle" fontSize={14} fontWeight={700} fill={P.emerald}>{RD[i].name}</text>
            <foreignObject x={470} y={78} width={146} height={226}>
              <div xmlns="http://www.w3.org/1999/xhtml" style={{ fontSize: 12, lineHeight: 1.5, color: P.ink }}>{RD[i].desc}</div>
            </foreignObject>
          </g>
        );
      }}
    </AnimStage>
  );
}

const APPS = [
  { id: 'bt', name: 'Bt ফসল', icon: '🌽', desc: 'Bacillus thuringiensis ব্যাকটেরিয়ার জিন ঢুকিয়ে Bt Corn, Bt Cotton, বিটি ধান (চীনে); বাংলাদেশে বিটি কটন ও বিটি বেগুন চাষ হচ্ছে — মথ (লেপিডোপটেরা) ও গুবরে পোকা (কলিওপটেরা) প্রতিরোধী।' },
  { id: 'virus', name: 'ভাইরাস প্রতিরোধী', icon: '🍅', desc: 'ভাইরাল কোট প্রোটিন জিন স্থানান্তরে ToMV, TMV, TMGMV প্রতিরোধী ফসল; রিং স্পট ভাইরাস প্রতিরোধী পেঁপে; লেট ব্লাইট প্রতিরোধী আলু নিয়ে গবেষণা চলছে।' },
  { id: 'herb', name: 'আগাছানাশক সহিষ্ণু', icon: '🌱', desc: 'ভুট্টা, তুলা, টমেটো, সয়াবিন, ক্যানোলা — আগাছানাশক দিলেও ফসল মরে না; তুলা ও ভুট্টায় একসাথে আগাছানাশক সহিষ্ণুতা ও পোকা প্রতিরোধ।' },
  { id: 'animal', name: 'পশু', icon: '🐑', desc: 'গরুর দুধে আমিষ বাড়াতে জিন স্থানান্তর (গবেষণা পর্যায়ে); মানুষের বৃদ্ধি হরমোনের জিনে ভেড়ার আকার ও মাংস বৃদ্ধি; ব্যাকটেরিয়ার CysE ও CysM জিনে ভেড়ার পশমের পরিমাণ ও মান বৃদ্ধি।' },
  { id: 'fish', name: 'মাছ', icon: '🐟', desc: 'মাগুর, কমন কার্প, তেলাপিয়া ইত্যাদি মাছে স্যামন মাছের বৃদ্ধি হরমোনের জিন স্থানান্তরে আকার প্রায় 60% বড়।' },
  { id: 'med', name: 'চিকিৎসা', icon: '💉', desc: 'E. coli ও ইস্ট থেকে ইনসুলিন (ডায়াবেটিস), মানব বৃদ্ধি হরমোন (বামনত্ব), ইন্টারফেরন ও হেপাটাইটিস-বি টিকা, GM-CSF (ক্যানসার, এইডস, ভাইরাসজনিত রোগ)।' },
];

function Applications({ theme }) {
  const [a, setA] = useState('bt');
  const it = APPS.find((x) => x.id === a);
  return (
    <AnimStage
      theme={theme}
      resetKey={a}
      staticT={1}
      title="জীবপ্রযুক্তির প্রয়োগ"
      desc="জীবপ্রযুক্তি = Biology + Technology; 1919 সালে হাঙ্গেরীয় প্রকৌশলী কার্ল এরেকি শব্দটি প্রবর্তন করেন। গাঁজন ও চোলাইকরণ মানুষ হাজার হাজার বছর ধরে জানে; আধুনিক জিন প্রকৌশল নতুন ও উন্নত বৈশিষ্ট্যের জীব তৈরি করে। বাংলাদেশের জুট জিনোম প্রকল্প পাটের জিনোম সিকোয়েন্স উন্মোচন করেছে।"
      takeaway={`${it.name}: ${it.desc} তবে GMO-র পরিবেশ, প্রকৃতি ও মানবস্বাস্থ্যে ঝুঁকি থাকতে পারে, তাই বাংলাদেশসহ সারা বিশ্বে জীব নিরাপত্তা নীতিমালা (Biosafety guidelines) মানা হয়।`}
      controls={<Chips items={APPS} value={a} onChange={setA} label="ক্ষেত্র" />}
    >
      {(t, P) => (
        <g>
          {APPS.map((x, k) => {
            const ang = (k / APPS.length) * Math.PI * 2 - Math.PI / 2;
            const cx = 320 + 200 * Math.cos(ang), cy = 178 + 104 * Math.sin(ang);
            const on = x.id === a;
            return (
              <g key={x.id} opacity={on ? 1 : 0.45}>
                <line x1={320} y1={170} x2={cx} y2={cy} stroke={on ? P.amber : P.line} strokeWidth={on ? 3 : 1.5} />
                {on && <circle cx={320 + (cx - 320) * (((t * 0.6) % 1 + 1) % 1)} cy={170 + (cy - 170) * (((t * 0.6) % 1 + 1) % 1)} r={5} fill={P.amber} />}
                <circle cx={cx} cy={cy} r={on ? 38 : 32} fill={P.panel} stroke={on ? P.amber : P.line} strokeWidth={2} />
                <text x={cx} y={cy + 2} textAnchor="middle" fontSize={22}>{x.icon}</text>
                <text x={cx} y={Math.sin(ang) < -0.5 ? cy - 46 : cy + 56} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={P.ink}>{x.name}</text>
              </g>
            );
          })}
          <circle cx={320} cy={170} r={44} fill={P.panel} />
          <circle cx={320} cy={170} r={44} fill={P.emerald} fillOpacity={0.15} stroke={P.emerald} strokeWidth={2} />
          <text x={320} y={166} textAnchor="middle" fontSize={12} fontWeight={700} fill={P.ink}>জিন</text>
          <text x={320} y={182} textAnchor="middle" fontSize={12} fontWeight={700} fill={P.ink}>প্রকৌশল</text>
        </g>
      )}
    </AnimStage>
  );
}

export default function BioAnim14({ theme }) {
  return (
    <AnimList>
      <TissueCulture theme={theme} />
      <Recombinant theme={theme} />
      <Applications theme={theme} />
    </AnimList>
  );
}
