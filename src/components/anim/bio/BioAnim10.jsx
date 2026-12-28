import React, { useState } from 'react';
import { AnimStage, AnimList, Segmented, Readout } from '../kit.jsx';
import { Explorer, Chips } from './bkit.jsx';

function Phototropism({ theme }) {
  const [side, setSide] = useState('right');
  const dir = side === 'right' ? 1 : side === 'left' ? -1 : 0;
  return (
    <AnimStage
      theme={theme}
      resetKey={side}
      staticT={6}
      title="ফটোট্রপিজম: অক্সিন কেন গাছকে আলোর দিকে বাঁকায়"
      desc="আলো যেদিকে পড়ে সেদিকের অক্সিন নিষ্ক্রিয় হয় বা ছায়ার দিকে সরে যায়। ছায়ার দিকে অক্সিন বেশি ⇒ সেদিকের কোষ বেশি লম্বা হয় ⇒ কাণ্ডের অগ্রভাগ আলোর দিকে বেঁকে যায়। কাণ্ড আলোর দিকে (ধনাত্মক), মূল মাটির অভিকর্ষের দিকে (ভূ-অভিমুখী) বাড়ে।"
      takeaway="জানালার পাশে টবের চারা এক সপ্তাহে জানালার দিকে বেঁকে যায় — পাঠ্যবইয়ের একক কাজটি এটাই দেখায়।"
      controls={<Segmented theme={theme} label="আলোর উৎস" value={side} onChange={setSide} options={[{ value: 'left', label: 'বামে' }, { value: 'top', label: 'ওপরে' }, { value: 'right', label: 'ডানে' }]} />}
      readouts={<Readout label="বেশি অক্সিন" value={dir === 0 ? 'দুই পাশে সমান' : dir > 0 ? 'বাম (ছায়া) পাশে' : 'ডান (ছায়া) পাশে'} tone="amber" />}
    >
      {(t, P) => {
        const g = Math.min(1, t / 5);
        const bend = dir * 55 * g;
        const baseX = 300, baseY = 300;
        const tipX = baseX + bend, tipY = 110;
        const ctrlX = baseX + bend * 0.15, ctrlY = 190;
        const sunX = dir > 0 ? 560 : dir < 0 ? 60 : 300;
        const sunY = dir === 0 ? 30 : 80;
        const bez = (u) => {
          const a = (1 - u) * (1 - u), b = 2 * (1 - u) * u, c = u * u;
          return [a * baseX + b * ctrlX + c * tipX, a * baseY + b * ctrlY + c * tipY];
        };
        const dots = Array.from({ length: 10 }).map((_, k) => {
          const f = ((t * 0.4 + k / 10) % 1 + 1) % 1;
          const [x, y] = bez(0.95 - f * 0.85);
          const off = dir === 0 ? (k % 2 ? 6 : -6) : -dir * 7;
          return { x: x + off, y };
        });
        return (
          <g>
            <rect x={0} y={300} width={640} height={40} fill={P.amber} fillOpacity={0.2} />
            <path d="M260 300 L340 300 L330 338 L270 338 Z" fill={P.orange} fillOpacity={0.6} />
            <circle cx={sunX} cy={sunY} r={24} fill={P.yellow} />
            {[0, 1, 2].map((k) => (
              <line key={k} x1={sunX - (sunX - tipX) * 0.15} y1={sunY + 10 + k * 14} x2={tipX + (sunX - tipX) * 0.2} y2={tipY + 6 + k * 18} stroke={P.yellow} strokeWidth={3} strokeDasharray="6 6" strokeDashoffset={-t * 30} />
            ))}
            <path d={`M${baseX} ${baseY} Q${ctrlX} ${ctrlY} ${tipX} ${tipY}`} stroke={P.lime} strokeWidth={22} fill="none" strokeLinecap="round" />
            <path d={`M${tipX} ${tipY} q-30 -10 -40 -30 q30 0 40 30`} fill={P.emerald} />
            <path d={`M${tipX} ${tipY} q30 -10 40 -30 q-30 0 -40 30`} fill={P.emerald} />
            {dots.map((d, k) => (
              <circle key={k} cx={d.x} cy={d.y} r={4} fill={P.amber} />
            ))}
            <text x={40} y={330} fontSize={12} fill={P.muted}>● অক্সিন (নিম্নমুখী পরিবাহিত হয়)</text>
          </g>
        );
      }}
    </AnimStage>
  );
}

const BRAIN = [
  { id: 'cerebrum', name: 'সেরিব্রাম (অগ্রমস্তিষ্ক)', desc: 'মস্তিষ্কের সবচেয়ে বড় অংশ; ডান ও বাম হেমিস্ফিয়ার, মাঝে খাঁজ, তবু কর্পাস ক্যালোসাম নামক নিউরনগুচ্ছে যুক্ত। বাইরের কর্টেক্স ধূসর পদার্থ (কোষদেহ), ভেতরে শ্বেত পদার্থ (মায়েলিনে মোড়া অ্যাক্সন)। চিন্তা, বুদ্ধি, স্মৃতি, ইচ্ছাধীন নড়াচড়া ও সব অনুভূতির কেন্দ্র।' },
  { id: 'mid', name: 'মধ্যমস্তিষ্ক', desc: 'অগ্র ও পশ্চাৎ মস্তিষ্কের মাঝে; বিভিন্ন পেশির কাজের সমন্বয় ও ভারসাম্যে সাহায্য করে; দর্শন ও শ্রবণে গুরুত্বপূর্ণ ভূমিকা।' },
  { id: 'cerebellum', name: 'সেরিবেলাম', desc: 'পশ্চাৎমস্তিষ্কের অংশ, পনসের পৃষ্ঠভাগে। পেশির টান নিয়ন্ত্রণ, চলনে সমন্বয়, দেহের ভারসাম্য রক্ষা, দৌড়ানো-লাফানোর পেশির কাজ নিয়ন্ত্রণ।' },
  { id: 'pons', name: 'পনস', desc: 'মেডুলা অবলংগাটা ও মধ্যমস্তিষ্কের মাঝখানে নলাকার স্নায়ুগুচ্ছ; সেরিবেলাম ও মেডুলার মধ্যে সংযোগ স্থাপন করে।' },
  { id: 'medulla', name: 'মেডুলা অবলংগাটা', desc: 'মস্তিষ্কের পেছনের অংশ, নিচে সুষুম্নাকাণ্ডের সাথে যুক্ত। খাদ্য গলাধঃকরণ, হৃৎস্পন্দন, শ্বাসক্রিয়া ইত্যাদি অনৈচ্ছিক কাজ নিয়ন্ত্রণ করে। 12 জোড়া করোটিক স্নায়ুর 8 জোড়া এখান থেকে বের হয়।' },
  { id: 'cord', name: 'সুষুম্নাকাণ্ড (মেরুরজ্জু)', desc: 'করোটির ফোরামেন ম্যাগনাম থেকে মেরুদণ্ডের ভেতর দিয়ে নেমে গেছে; বাইরে শ্বেত পদার্থ, ভেতরে ধূসর পদার্থ (মস্তিষ্কের উল্টো)। 31 জোড়া মেরুরজ্জু স্নায়ু বের হয়। প্রতিবর্তী ক্রিয়ার কেন্দ্র।' },
];

function Brain({ theme }) {
  return (
    <Explorer theme={theme} parts={BRAIN} initial="cerebrum" chipLabel="অংশ বাছাই করো" title="মস্তিষ্কের লম্বচ্ছেদ" desc="মস্তিষ্ক ও মেরুরজ্জু নিয়ে কেন্দ্রীয় স্নায়ুতন্ত্র; মস্তিষ্ক থেকে 12 জোড়া করোটিক ও মেরুরজ্জু থেকে 31 জোড়া স্নায়ু নিয়ে প্রান্তীয় স্নায়ুতন্ত্র। মস্তিষ্ক তিন ভাগ — অগ্র, মধ্য ও পশ্চাৎ মস্তিষ্ক (সেরিবেলাম, পনস, মেডুলা)।">
      {(t, P, active, on) => {
        const F = (id, c) => (active === id ? P.amber : c);
        return (
          <g>
            <g opacity={on('cerebrum')}>
              <path d="M70 190 C 50 90, 160 30, 270 40 C 380 50, 430 120, 410 190 C 380 200, 320 196, 280 200 C 230 206, 150 220, 70 190 Z" fill={F('cerebrum', P.rose)} fillOpacity={0.4} stroke={F('cerebrum', P.rose)} strokeWidth={3} />
              {[0, 1, 2, 3, 4].map((k) => (
                <path key={k} d={`M${110 + k * 60} ${70 + (k % 2) * 10} q20 30 -5 60`} stroke={P.rose} strokeOpacity={0.6} strokeWidth={2} fill="none" />
              ))}
            </g>
            <g opacity={on('mid')}>
              <ellipse cx={275} cy={210} rx={34} ry={18} fill={F('mid', P.sky)} fillOpacity={0.6} />
            </g>
            <g opacity={on('cerebellum')}>
              <path d="M330 220 C 360 200, 430 205, 430 245 C 430 280, 370 285, 340 262 Z" fill={F('cerebellum', P.orange)} fillOpacity={0.55} stroke={F('cerebellum', P.orange)} strokeWidth={2} />
              {[0, 1, 2].map((k) => (
                <path key={k} d={`M345 ${230 + k * 12} q40 -8 78 4`} stroke={P.orange} strokeWidth={1.5} fill="none" />
              ))}
            </g>
            <g opacity={on('pons')}>
              <ellipse cx={290} cy={248} rx={26} ry={20} fill={F('pons', P.teal)} fillOpacity={0.6} />
            </g>
            <g opacity={on('medulla')}>
              <path d="M280 266 L310 266 L306 300 L284 300 Z" fill={F('medulla', P.blue)} fillOpacity={0.6} />
            </g>
            <g opacity={on('cord')}>
              <rect x={285} y={300} width={20} height={40} fill={F('cord', P.emerald)} fillOpacity={0.7} />
            </g>
            <rect x={460} y={30} width={166} height={286} rx={16} fill={P.panel} stroke={P.line} />
            <text x={543} y={58} textAnchor="middle" fontSize={13} fontWeight={700} fill={P.ink}>ধূসর ও শ্বেত পদার্থ</text>
            <circle cx={510} cy={120} r={36} fill={P.white} stroke={P.muted} strokeWidth={10} />
            <circle cx={510} cy={120} r={31} fill="none" stroke={P.faint} strokeWidth={1} />
            <text x={556} y={112} fontSize={11} fill={P.ink}>মস্তিষ্ক:</text>
            <text x={556} y={128} fontSize={11} fill={P.muted}>বাইরে ধূসর</text>
            <circle cx={510} cy={230} r={36} fill={P.muted} fillOpacity={0.5} />
            <path d="M494 214 L526 246 M526 214 L494 246" stroke={P.ink} strokeWidth={8} opacity={0.6} />
            <circle cx={510} cy={230} r={36} fill="none" stroke={P.white} strokeWidth={14} />
            <text x={556} y={222} fontSize={11} fill={P.ink}>মেরুরজ্জু:</text>
            <text x={556} y={238} fontSize={11} fill={P.muted}>বাইরে শ্বেত</text>
            <text x={543} y={296} textAnchor="middle" fontSize={11} fill={P.muted}>ধূসর = কোষদেহ · শ্বেত = অ্যাক্সন</text>
          </g>
        );
      }}
    </Explorer>
  );
}

function Neuron({ theme }) {
  return (
    <AnimStage
      theme={theme}
      staticT={1.3}
      title="নিউরন ও সিন্যাপস: তাড়না কীভাবে চলে"
      desc="নিউরন স্নায়ুতন্ত্রের গঠনগত ও কার্যগত একক — কোষদেহ (নিউক্লিয়াসসহ) ও প্রলম্বিত অংশ। ছোট ছোট শাখা ডেনড্রন (তার সূক্ষ্ম শাখা ডেনড্রাইট) অন্য নিউরন থেকে তাড়না গ্রহণ করে; একটি লম্বা অ্যাক্সন তাড়না বয়ে নেয়, তার আবরণ মায়েলিন। দুটি নিউরন সরাসরি যুক্ত নয় — মাঝের সূক্ষ্ম ফাঁকা সংযোগস্থল সিন্যাপস।"
      takeaway="তাড়নার দিক সবসময় একমুখী: ডেনড্রাইট → কোষদেহ → অ্যাক্সন → অ্যাক্সন টারমিনাল → সিন্যাপস (রাসায়নিক বার্তাবাহক) → পরের নিউরনের ডেনড্রাইট।"
    >
      {(t, P) => {
        const f = ((t * 0.35) % 1 + 1) % 1;
        const px = f < 0.7 ? 70 + (f / 0.7) * 400 : null;
        const syn = f >= 0.7 && f < 0.85 ? (f - 0.7) / 0.15 : null;
        const nx = f >= 0.85 ? 520 + ((f - 0.85) / 0.15) * 90 : null;
        return (
          <g>
            {[-50, -20, 20, 50].map((a, k) => (
              <path key={k} d={`M80 170 l${-40} ${a} m20 ${-a / 2} l-18 ${a > 0 ? 14 : -14}`} stroke={P.sky} strokeWidth={4} fill="none" strokeLinecap="round" />
            ))}
            <circle cx={90} cy={170} r={30} fill={P.sky} fillOpacity={0.35} stroke={P.sky} strokeWidth={3} />
            <circle cx={90} cy={170} r={10} fill={P.blue} />
            <line x1={120} y1={170} x2={470} y2={170} stroke={P.ink} strokeWidth={4} />
            {[0, 1, 2, 3, 4, 5].map((k) => (
              <rect key={k} x={140 + k * 54} y={158} width={42} height={24} rx={12} fill={P.yellow} fillOpacity={0.7} stroke={P.amber} />
            ))}
            {[-24, 0, 24].map((a, k) => (
              <g key={k}>
                <path d={`M470 170 L${500} ${170 + a}`} stroke={P.ink} strokeWidth={3} />
                <circle cx={503} cy={170 + a} r={7} fill={P.teal} />
              </g>
            ))}
            <path d="M530 140 L530 200" stroke={P.rose} strokeWidth={4} />
            <path d="M530 170 L610 170" stroke={P.rose} strokeWidth={4} />
            {px != null && <circle cx={px} cy={170} r={9} fill={P.amber} stroke={P.white} strokeWidth={2} />}
            {syn != null && [0, 1, 2, 3].map((k) => <circle key={k} cx={510 + syn * 18} cy={150 + k * 13} r={3} fill={P.emerald} />)}
            {nx != null && <circle cx={nx} cy={170} r={8} fill={P.amber} />}
            <text x={40} y={110} fontSize={12} fill={P.sky} fontWeight={700}>ডেনড্রাইট</text>
            <text x={70} y={230} fontSize={12} fill={P.blue} fontWeight={700}>কোষদেহ</text>
            <text x={240} y={142} fontSize={12} fill={P.amber} fontWeight={700}>মায়েলিন আবরণ</text>
            <text x={250} y={206} fontSize={12} fill={P.ink} fontWeight={700}>অ্যাক্সন</text>
            <text x={455} y={230} fontSize={12} fill={P.teal} fontWeight={700}>অ্যাক্সন টারমিনাল</text>
            <text x={520} y={128} fontSize={12} fill={P.emerald} fontWeight={700}>সিন্যাপস</text>
            <text x={560} y={200} fontSize={11} fill={P.rose}>পরের নিউরন</text>
            <rect x={60} y={262} width={540} height={52} rx={12} fill={P.panel} stroke={P.line} />
            <text x={330} y={284} textAnchor="middle" fontSize={12.5} fill={P.ink}>সংবেদী নিউরন: গ্রাহক অঙ্গ → কেন্দ্রীয় স্নায়ুতন্ত্র</text>
            <text x={330} y={304} textAnchor="middle" fontSize={12.5} fill={P.ink}>মোটর (আজ্ঞাবাহী) নিউরন: কেন্দ্রীয় স্নায়ুতন্ত্র → পেশি/গ্রন্থি</text>
          </g>
        );
      }}
    </AnimStage>
  );
}

const REF = [
  { id: 'r0', name: '১. গ্রাহক', desc: 'সুচ ফুটল — আঙুলের ত্বক গ্রাহক অঙ্গ হিসেবে উদ্দীপনা গ্রহণ করে।' },
  { id: 'r1', name: '২. সংবেদী নিউরন', desc: 'উদ্দীপনা সংবেদী নিউরনের অ্যাক্সন বেয়ে মেরুরজ্জুর ধূসর অংশে পৌঁছায়।' },
  { id: 'r2', name: '৩. মধ্যবর্তী নিউরন', desc: 'মেরুরজ্জুর ধূসর অংশে তড়িৎ-রাসায়নিকভাবে উদ্দীপনা মধ্যবর্তী (রিলে) নিউরনে যায় — মস্তিষ্কে যাওয়ার অপেক্ষা নেই।' },
  { id: 'r3', name: '৪. মোটর নিউরন', desc: 'মধ্যবর্তী নিউরন থেকে আজ্ঞাবাহী (মোটর) নিউরন হয়ে নির্দেশ হাতের পেশিতে যায়।' },
  { id: 'r4', name: '৫. সাড়া', desc: 'পেশি (কার্যকারক) সংকুচিত হয় — হাত সাথে সাথে সরে আসে। ব্যথার অনুভূতি মস্তিষ্কে পৌঁছায় পরে।' },
];

function Reflex({ theme }) {
  const [pin, setPin] = useState('auto');
  return (
    <AnimStage
      theme={theme}
      resetKey={pin}
      staticT={5}
      title="প্রতিবর্তী ক্রিয়া: সুচ ফুটলে হাত সরে যায়"
      desc="উদ্দীপনার আকস্মিকতায় স্বয়ংক্রিয়, অনৈচ্ছিক প্রতিক্রিয়া — নিয়ন্ত্রণ করে মস্তিষ্ক নয়, সুষুম্নাকাণ্ড। চাইলেও আমরা একে থামাতে পারি না। গ্রাহক → সংবেদী নিউরন → মধ্যবর্তী নিউরন → মোটর নিউরন → কার্যকারক পেশি: এই পথ প্রতিবর্তী চাপ।"
      takeaway={null}
      controls={<Chips items={[{ id: 'auto', name: 'নিজে চলুক' }, ...REF]} value={pin} onChange={setPin} label="ধাপ" />}
    >
      {(t, P) => {
        const i = pin === 'auto' ? Math.floor(t / 1.6) % 5 : REF.findIndex((r) => r.id === pin);
        const seg = [
          'M150 250 L150 250',
          'M150 250 C 220 250, 300 210, 378 180',
          'M378 180 L410 210',
          'M410 210 C 330 260, 240 290, 200 290',
          'M200 290 L200 290',
        ];
        const col = (k) => (k <= i ? P.amber : P.line);
        const withdraw = i >= 4 ? -40 : 0;
        return (
          <g>
            <g transform={`translate(${withdraw} 0)`}>
              <path d="M60 240 L170 240 Q190 255 170 270 L60 270 Z" fill={P.orange} fillOpacity={0.35} stroke={P.orange} />
              <ellipse cx={130} cy={300} rx={70} ry={14} fill={P.rose} fillOpacity={i >= 4 ? 0.7 : 0.3} />
              <text x={70} y={328} fontSize={11} fill={P.rose}>পেশি</text>
            </g>
            <path d="M190 255 L240 255" stroke={P.muted} strokeWidth={2} />
            <path d="M178 255 l12 -4 l0 8 Z" fill={P.muted} />
            <text x={200} y={246} fontSize={11} fill={P.muted}>সুচ</text>
            <circle cx={400} cy={180} r={64} fill={P.white} stroke={P.muted} strokeWidth={2} />
            <path d="M372 150 L428 150 L414 180 L428 210 L372 210 L386 180 Z" fill={P.muted} fillOpacity={0.4} />
            <text x={400} y={262} textAnchor="middle" fontSize={11} fill={P.muted}>মেরুরজ্জু (প্রস্থচ্ছেদ)</text>
            <path d={seg[1]} stroke={col(1)} strokeWidth={4} fill="none" />
            <path d={seg[2]} stroke={col(2)} strokeWidth={4} fill="none" />
            <path d={seg[3]} stroke={col(3)} strokeWidth={4} fill="none" />
            <circle cx={150} cy={250} r={8} fill={col(0)} />
            <circle cx={300} cy={206} r={7} fill={i >= 1 ? P.sky : P.line} />
            <text x={250} y={196} fontSize={11} fill={P.sky}>সংবেদী</text>
            <text x={250} y={300} fontSize={11} fill={P.rose}>মোটর</text>
            <circle cx={410} cy={210} r={6} fill={i >= 2 ? P.emerald : P.line} />
            <path d="M400 116 L400 60" stroke={P.faint} strokeWidth={4} strokeDasharray="4 6" />
            <text x={390} y={70} textAnchor="end" fontSize={11} fill={P.muted}>মস্তিষ্কে (পরে) — ব্যথা টের পাই</text>
            <rect x={470} y={60} width={156} height={230} rx={14} fill={P.panel} stroke={P.line} />
            <text x={548} y={88} textAnchor="middle" fontSize={14} fontWeight={700} fill={P.amber}>{REF[i].name}</text>
            <foreignObject x={480} y={98} width={136} height={188}>
              <div xmlns="http://www.w3.org/1999/xhtml" style={{ fontSize: 12, lineHeight: 1.5, color: P.ink }}>{REF[i].desc}</div>
            </foreignObject>
          </g>
        );
      }}
    </AnimStage>
  );
}

const GL = [
  { id: 'pit', name: 'পিটুইটারি', desc: 'মস্তিষ্কের নিচে; “প্রভু গ্রন্থি” — হরমোনের সংখ্যা বেশি এবং অন্য গ্রন্থির ওপর প্রভাবও বেশি। নিঃসরণ: সোমাটোট্রপিক (বৃদ্ধি), গোনাডোট্রপিক, থাইরয়েড উদ্দীপক (TSH), অ্যাডরেনোকর্টিকোট্রপিক ইত্যাদি।' },
  { id: 'thy', name: 'থাইরয়েড', desc: 'গলায় ট্রাকিয়ার ওপরের অংশে; থাইরক্সিন — স্বাভাবিক বৃদ্ধি ও বিপাক নিয়ন্ত্রণ। আয়োডিনের অভাবে গলগণ্ড (গলা ফোলা) হয় — সমুদ্র থেকে দূরের পাহাড়ি এলাকায় বেশি; আয়োডিনযুক্ত লবণ প্রতিরোধ করে।' },
  { id: 'para', name: 'প্যারাথাইরয়েড', desc: 'সাধারণত চারটি, থাইরয়েডের পেছনে; প্যারাথরমোন — রক্তে ক্যালসিয়াম ও ফসফরাসের বিপাক নিয়ন্ত্রণ।' },
  { id: 'thym', name: 'থাইমাস', desc: 'গ্রীবা-বক্ষ অঞ্চলে; দেহের রোগ প্রতিরোধ ক্ষমতা বিকাশে সাহায্য করে।' },
  { id: 'adr', name: 'অ্যাডরেনাল', desc: 'কিডনির ওপরে (সুপ্রারেনাল); অ্যাডরেনালিন — ভয়, রাগ, বিপদে হৃৎস্পন্দন ও রক্তে গ্লুকোজ বাড়িয়ে দেহকে প্রস্তুত করে।' },
  { id: 'isl', name: 'আইলেটস অব ল্যাঙ্গারহ্যানস', desc: 'অগ্ন্যাশয়ের মাঝে নালিহীন কোষগুচ্ছ; ইনসুলিন (রক্তের গ্লুকোজ কমায়) ও গ্লুকাগন (বাড়ায়) — শর্করা বিপাক নিয়ন্ত্রণ। ইনসুলিনের অভাবে ডায়াবেটিস।' },
  { id: 'gon', name: 'জনন গ্রন্থি', desc: 'শুক্রাশয় থেকে টেস্টোস্টেরন, ডিম্বাশয় থেকে ইস্ট্রোজেন — বয়ঃসন্ধির পর পরিণত বয়সের বৈশিষ্ট্য বিকাশ।' },
];

function Glands({ theme }) {
  const POS = { pit: [200, 58], thy: [200, 108], para: [212, 114], thym: [200, 140], adr: [222, 206], isl: [186, 218], gon: [200, 286] };
  return (
    <Explorer theme={theme} parts={GL} initial="pit" chipLabel="গ্রন্থি বাছাই করো" title="অন্তঃক্ষরা (নালিবিহীন) গ্রন্থি ও হরমোন" desc="হরমোন বা প্রাণরস নালিবিহীন গ্রন্থি থেকে সরাসরি রক্তে মেশে, রক্তের মাধ্যমে দূরবর্তী অঙ্গে গিয়ে কাজ নিয়ন্ত্রণ করে — স্নায়ুর চেয়ে ধীর, কিন্তু দীর্ঘস্থায়ী।">
      {(t, P, active, on) => (
        <g>
          <ellipse cx={200} cy={52} rx={34} ry={38} fill={P.faint} stroke={P.line} strokeWidth={2} />
          <path d="M186 88 L214 88 L218 110 L270 124 L262 300 L230 330 L170 330 L138 300 L130 124 L182 110 Z" fill={P.faint} stroke={P.line} strokeWidth={2} />
          {GL.map((g) => {
            const [x, y] = POS[g.id];
            const big = active === g.id;
            const pulse = big ? 2 + Math.sin(t * 4) * 2 : 0;
            return (
              <g key={g.id} opacity={on(g.id)}>
                {g.id === 'thy' ? (
                  <path d={`M${x - 18} ${y} q8 -12 18 0 q10 -12 18 0 q-8 14 -18 4 q-10 10 -18 -4 Z`} fill={P.rose} />
                ) : g.id === 'isl' ? (
                  <path d={`M${x - 30} ${y} q30 -14 60 -4 q-30 14 -60 4 Z`} fill={P.amber} />
                ) : g.id === 'gon' ? (
                  <g><circle cx={x - 16} cy={y} r={8} fill={P.sky} /><circle cx={x + 16} cy={y} r={8} fill={P.sky} /></g>
                ) : g.id === 'adr' ? (
                  <g><path d={`M${x - 52} ${y - 2} l8 -10 l8 10 Z`} fill={P.orange} /><path d={`M${x} ${y - 2} l8 -10 l8 10 Z`} fill={P.orange} /></g>
                ) : (
                  <circle cx={x} cy={y} r={7 + pulse} fill={g.id === 'pit' ? P.red : g.id === 'para' ? P.blue : P.teal} />
                )}
                {big && <circle cx={x} cy={y} r={22 + pulse * 2} fill="none" stroke={P.amber} strokeWidth={2} />}
              </g>
            );
          })}
          <rect x={330} y={40} width={296} height={270} rx={16} fill={P.panel} stroke={P.line} />
          <text x={348} y={70} fontSize={14} fontWeight={700} fill={P.emerald}>দুই সমন্বয় ব্যবস্থা</text>
          {[
            ['স্নায়ু', 'তড়িৎ-রাসায়নিক তাড়না', 'মুহূর্তে, স্বল্পস্থায়ী'],
            ['হরমোন', 'রক্তে রাসায়নিক বার্তা', 'ধীরে, দীর্ঘস্থায়ী'],
          ].map(([a, b, c], i) => (
            <g key={a}>
              <text x={348} y={108 + i * 70} fontSize={13} fontWeight={700} fill={P.ink}>{a}</text>
              <text x={348} y={128 + i * 70} fontSize={12} fill={P.muted}>{b}</text>
              <text x={348} y={146 + i * 70} fontSize={12} fill={P.muted}>{c}</text>
            </g>
          ))}
          <text x={348} y={260} fontSize={12} fill={P.ink}>ডায়াবেটিস নিয়ন্ত্রণের তিন D:</text>
          <text x={348} y={282} fontSize={12} fill={P.amber} fontWeight={700}>শৃঙ্খলা · খাদ্য নিয়ন্ত্রণ · ওষুধ</text>
        </g>
      )}
    </Explorer>
  );
}

export default function BioAnim10({ theme }) {
  return (
    <AnimList>
      <Phototropism theme={theme} />
      <Brain theme={theme} />
      <Neuron theme={theme} />
      <Reflex theme={theme} />
      <Glands theme={theme} />
    </AnimList>
  );
}
