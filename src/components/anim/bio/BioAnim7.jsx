import React, { useState } from 'react';
import { AnimStage, AnimList, Segmented, Slider, Label, Readout } from '../kit.jsx';
import { Explorer } from './bkit.jsx';

const PARTS = [
  { id: 'nose', name: 'নাসারন্ধ্র ও নাসাপথ', desc: 'বাতাস ঢোকার পথ। লোম ও শ্লেষ্মা ধুলাবালি ও জীবাণু আটকায়; রক্তনালি বাতাসকে উষ্ণ ও আর্দ্র করে। নাক দিয়ে শ্বাস নেওয়া মুখের চেয়ে নিরাপদ।' },
  { id: 'pharynx', name: 'গলবিল', desc: 'নাসাপথ ও মুখগহ্বরের পেছনের সাধারণ পথ — খাদ্য ও বাতাস দুটোই যায়। আলাজিহ্বা (সফট প্যালেট) গলাধঃকরণের সময় নাসাপথের পশ্চাৎপথ বন্ধ করে।' },
  { id: 'larynx', name: 'স্বরযন্ত্র ও উপজিহ্বা', desc: 'গলবিলের নিচে, শ্বাসনালির ওপরে; ভেতরে স্বররজ্জু (ভোকাল কর্ড) কম্পনে শব্দ তৈরি হয়। মুখে ঢাকনার মতো উপজিহ্বা (এপিগ্লটিস) খাবার গেলার সময় পথ বন্ধ করে, শ্বাস নেওয়ার সময় খোলা থাকে।' },
  { id: 'trachea', name: 'শ্বাসনালি', desc: 'খাদ্যনালির সামনে ফাঁপা নল; C-আকৃতির তরুণাস্থির বলয় থাকায় চুপসে যায় না। ভেতরের সিলিয়া ও শ্লেষ্মা ধুলাবালি বাইরে ঠেলে দেয়।' },
  { id: 'bronchi', name: 'ব্রঙ্কাই ও ব্রঙ্কিওল', desc: 'শ্বাসনালি দুই ভাগ হয়ে দুই ফুসফুসে ঢোকে (ব্রঙ্কাস); আরও শাখা-প্রশাখায় ভাগ হয়ে সূক্ষ্ম ব্রঙ্কিওল তৈরি হয়।' },
  { id: 'lung', name: 'ফুসফুস ও অ্যালভিওলাই', desc: 'বক্ষগহ্বরে হৃৎপিণ্ডের দুই পাশে দুটি স্পঞ্জের মতো অঙ্গ, দুই স্তরের প্লুরা পর্দায় ঘেরা; ডান ফুসফুস তিন খণ্ড, বাম ফুসফুস দুই খণ্ড। ব্রঙ্কিওলের প্রান্তে মৌচাকের মতো অসংখ্য বায়ুথলি (অ্যালভিওলাস) — এক কোষ পুরু প্রাচীর ও কৈশিকজালিকায় ঘেরা; এখানেই গ্যাস বিনিময় হয়।' },
  { id: 'diaph', name: 'মধ্যচ্ছদা', desc: 'বক্ষগহ্বর ও উদরগহ্বরকে পৃথককারী গম্বুজাকার পেশিবহুল পর্দা। সংকুচিত হয়ে চ্যাপ্টা হলে বক্ষগহ্বরের আয়তন বাড়ে — প্রশ্বাস; শিথিল হয়ে আবার গম্বুজ হলে — নিশ্বাস।' },
];

function Tract({ theme }) {
  return (
    <Explorer theme={theme} parts={PARTS} chipLabel="অংশ বাছাই করো" initial="lung" title="মানুষের শ্বসনতন্ত্র" desc="নাসারন্ধ্র, নাসাপথ, গলবিল, স্বরযন্ত্র, শ্বাসনালি, ব্রঙ্কাই, ব্রঙ্কিওল, ফুসফুস (অ্যালভিওলাই) ও মধ্যচ্ছদা নিয়ে শ্বসনতন্ত্র। অংশ বাছাই করলে উজ্জ্বল হবে; ফুসফুস শ্বাসের তালে ফুলছে।">
      {(t, P, active, on) => {
        const br = Math.sin(t * 1.4);
        const s = 1 + 0.06 * br;
        const C = (id, base) => (active === id ? P.amber : base);
        return (
          <g>
            <g opacity={on('nose')}>
              <path d="M180 40 Q200 20 230 30 Q226 60 206 68 L186 66 Z" fill={C('nose', P.rose)} fillOpacity={0.4} stroke={C('nose', P.rose)} strokeWidth={2} />
            </g>
            <g opacity={on('pharynx')}>
              <path d="M200 62 Q186 78 196 108" stroke={C('pharynx', P.rose)} strokeWidth={14} fill="none" strokeLinecap="round" />
            </g>
            <g opacity={on('larynx')}>
              <rect x={186} y={104} width={26} height={22} rx={6} fill={C('larynx', P.orange)} fillOpacity={0.7} />
              <path d={`M190 102 q8 ${-8 - 4 * br} 18 0`} stroke={C('larynx', P.orange)} strokeWidth={3} fill="none" />
            </g>
            <g opacity={on('trachea')}>
              <rect x={191} y={126} width={16} height={70} fill={C('trachea', P.sky)} fillOpacity={0.5} />
              {[132, 144, 156, 168, 180, 192].map((y) => (
                <line key={y} x1={189} y1={y} x2={209} y2={y} stroke={C('trachea', P.sky)} strokeWidth={3} />
              ))}
            </g>
            <g opacity={on('bronchi')}>
              <path d="M199 196 Q170 210 150 236 M199 196 Q228 210 250 236 M150 236 l-18 22 M150 236 l6 28 M250 236 l18 22 M250 236 l-6 28" stroke={C('bronchi', P.sky)} strokeWidth={6} fill="none" strokeLinecap="round" />
            </g>
            <g opacity={on('lung')}>
              <g transform={`translate(150 250) scale(${s}) translate(-150 -250)`}>
                <path d="M182 200 Q120 190 100 250 Q86 310 120 318 Q170 322 184 290 Z" fill={C('lung', P.rose)} fillOpacity={0.3} stroke={C('lung', P.rose)} strokeWidth={2.5} />
              </g>
              <g transform={`translate(250 250) scale(${s}) translate(-250 -250)`}>
                <path d="M216 200 Q280 190 300 250 Q312 310 280 318 Q236 322 214 290 Z" fill={C('lung', P.rose)} fillOpacity={0.3} stroke={C('lung', P.rose)} strokeWidth={2.5} />
              </g>
            </g>
            <g opacity={on('diaph')}>
              <path d={`M90 ${328 + 4 * br} Q200 ${300 + 16 * br} 310 ${328 + 4 * br}`} stroke={C('diaph', P.amber)} strokeWidth={6} fill="none" />
            </g>
            {/* zoomed alveolus */}
            <rect x={360} y={20} width={266} height={300} rx={16} fill={P.panel} stroke={P.line} />
            <text x={376} y={46} fontSize={13} fontWeight={700} fill={P.muted}>বায়ুথলি (অ্যালভিওলাস) — বড় করে</text>
            {[[440, 130], [500, 110], [560, 140], [470, 190], [540, 200]].map(([x, y], i) => (
              <g key={i}>
                <circle cx={x} cy={y} r={30 + 3 * br} fill={P.sky} fillOpacity={0.15} stroke={P.sky} strokeWidth={2} />
                <path d={`M${x - 34} ${y + 6} q34 ${30 + 4 * br} 68 0`} stroke={i % 2 ? P.red : P.blue} strokeWidth={3} fill="none" />
              </g>
            ))}
            <text x={376} y={270} fontSize={12} fill={P.ink}>O₂ বায়ুথলি → রক্ত (হিমোগ্লোবিন)</text>
            <text x={376} y={294} fontSize={12} fill={P.ink}>CO₂ রক্ত → বায়ুথলি → বাইরে</text>
          </g>
        );
      }}
    </Explorer>
  );
}

function Breathing({ theme }) {
  const [rate, setRate] = useState(16);
  return (
    <AnimStage
      theme={theme}
      resetKey={rate}
      staticT={1}
      title="প্রশ্বাস ও নিশ্বাস: বেলুন-বেলজার মডেল"
      desc="প্রশ্বাসে মধ্যচ্ছদা সংকুচিত হয়ে নিচে নামে ও চ্যাপ্টা হয়, পর্শুকার পেশি পাঁজর ওপরে-বাইরে তোলে — বক্ষগহ্বরের আয়তন বাড়ে, চাপ কমে, বাইরের বাতাস ফুসফুসে ঢোকে। নিশ্বাসে উল্টোটা — আয়তন কমে, চাপ বাড়ে, বাতাস বের হয়।"
      takeaway={`প্রতি মিনিটে প্রায় ${rate} বার শ্বাস (বিশ্রামে স্বাভাবিক 12–20)। প্রশ্বাস সক্রিয় (পেশি সংকোচন), সাধারণ নিশ্বাস নিষ্ক্রিয় (পেশি শিথিল)। ফুসফুসে বাতাস আসা-যাওয়া হলো বহিঃশ্বসন।`}
      controls={<Slider label="শ্বাসের হার (প্রতি মিনিটে)" value={rate} min={8} max={40} onChange={setRate} />}
    >
      {(t, P) => {
        const ph = Math.sin((t * rate * Math.PI * 2) / 60);
        const inh = ph > 0;
        const lungS = 1 + 0.18 * (ph + 1) / 2;
        const dy = 22 * (ph + 1) / 2;
        return (
          <g>
            <path d="M150 40 L150 70 L80 110 L80 300 L320 300 L320 110 L250 70 L250 40" fill={P.panel} fillOpacity={0.4} stroke={P.ink} strokeWidth={3} />
            <rect x={188} y={20} width={24} height={60} fill={P.sky} fillOpacity={0.4} stroke={P.sky} />
            <path d="M200 80 L160 120 M200 80 L240 120" stroke={P.sky} strokeWidth={6} />
            {[150, 250].map((x) => (
              <ellipse key={x} cx={x} cy={170} rx={42 * lungS} ry={58 * lungS} fill={P.rose} fillOpacity={0.35} stroke={P.rose} strokeWidth={2.5} />
            ))}
            <path d={`M80 ${270 + dy} Q200 ${(inh ? 270 : 230) + dy} 320 ${270 + dy}`} stroke={P.amber} strokeWidth={8} fill="none" />
            <text x={200} y={325} textAnchor="middle" fontSize={12} fill={P.amber} fontWeight={700}>মধ্যচ্ছদা</text>
            {[0, 1, 2].map((k) => {
              const u = ((t * rate / 60 + k / 3) % 1 + 1) % 1;
              const y = inh ? 0 + u * 90 : 90 - u * 90;
              return <circle key={k} cx={200} cy={y} r={5} fill={inh ? P.sky : P.muted} />;
            })}
            <rect x={380} y={60} width={240} height={220} rx={16} fill={P.panel} stroke={P.line} />
            <text x={500} y={98} textAnchor="middle" fontSize={20} fontWeight={700} fill={inh ? P.emerald : P.rose}>
              {inh ? 'প্রশ্বাস' : 'নিশ্বাস'}
            </text>
            {(inh
              ? ['মধ্যচ্ছদা সংকুচিত → নিচে নামে', 'পাঁজর ওপরে-বাইরে ওঠে', 'বক্ষগহ্বরের আয়তন ↑', 'চাপ ↓ → বাতাস ভেতরে']
              : ['মধ্যচ্ছদা শিথিল → গম্বুজ হয়', 'পাঁজর নিচে-ভেতরে নামে', 'বক্ষগহ্বরের আয়তন ↓', 'চাপ ↑ → বাতাস বাইরে']
            ).map((s, i) => (
              <text key={s} x={398} y={140 + i * 34} fontSize={13} fill={P.ink}>
                {i + 1}. {s}
              </text>
            ))}
          </g>
        );
      }}
    </AnimStage>
  );
}

function Exchange({ theme }) {
  const [where, setWhere] = useState('lung');
  return (
    <AnimStage
      theme={theme}
      resetKey={where}
      staticT={2}
      title={where === 'lung' ? 'বায়ুথলিতে গ্যাস বিনিময় (ব্যাপন)' : 'টিস্যুতে গ্যাস বিনিময় (অন্তঃশ্বসন)'}
      desc={where === 'lung' ? 'বায়ুথলিতে O₂-এর চাপ বেশি, রক্তে কম — O₂ ব্যাপনে রক্তে যায় এবং হিমোগ্লোবিনের সাথে অস্থায়ী অক্সিহিমোগ্লোবিন তৈরি করে। রক্তে CO₂ বেশি — তা বায়ুথলিতে বেরিয়ে নিশ্বাসে বের হয়।' : 'কৈশিকনালিতে অক্সিহিমোগ্লোবিন ভেঙে O₂ মুক্ত হয়, লোহিত কণিকার আবরণ ও কৈশিকনালির প্রাচীর পেরিয়ে লসিকা হয়ে কোষে ঢোকে। কোষের তৈরি CO₂ রক্তে আসে — প্রধানত সোডিয়াম বাইকার্বনেট (রক্তরসে) ও পটাশিয়াম বাইকার্বনেট (লোহিত কণিকায়) রূপে।'}
      takeaway="হিমোগ্লোবিন + O₂ ⇌ অক্সিহিমোগ্লোবিন। গ্যাস সবসময় বেশি আংশিক চাপ থেকে কম আংশিক চাপের দিকে ব্যাপিত হয় — কোনো শক্তি খরচ হয় না।"
      controls={<Segmented theme={theme} label="স্থান" value={where} onChange={setWhere} options={[{ value: 'lung', label: 'ফুসফুসে' }, { value: 'tissue', label: 'টিস্যুতে' }]} />}
    >
      {(t, P) => {
        const lung = where === 'lung';
        return (
          <g>
            <rect x={40} y={40} width={250} height={250} rx={30} fill={lung ? P.sky : P.emerald} fillOpacity={0.12} stroke={lung ? P.sky : P.emerald} strokeWidth={2.5} />
            <text x={165} y={30} textAnchor="middle" fontSize={13} fontWeight={700} fill={P.ink}>{lung ? 'বায়ুথলি (O₂ বেশি)' : 'দেহকোষ (CO₂ বেশি)'}</text>
            <rect x={330} y={110} width={290} height={110} rx={55} fill={P.red} fillOpacity={0.08} stroke={P.red} strokeWidth={2} />
            <text x={475} y={100} textAnchor="middle" fontSize={13} fontWeight={700} fill={P.ink}>কৈশিকনালির রক্ত</text>
            {[0, 1, 2, 3].map((k) => {
              const u = ((t * 0.4 + k / 4) % 1 + 1) % 1;
              const o2x = lung ? 160 + u * 280 : 440 - u * 280;
              const co2x = lung ? 440 - u * 280 : 160 + u * 280;
              return (
                <g key={k}>
                  <g transform={`translate(${o2x} ${130 + k * 14})`}>
                    <circle r={10} fill={P.sky} fillOpacity={0.4} stroke={P.sky} />
                    <text textAnchor="middle" y={4} fontSize={9} fontWeight={700} fill={P.ink}>O₂</text>
                  </g>
                  <g transform={`translate(${co2x} ${200 - k * 14})`}>
                    <circle r={11} fill={P.muted} fillOpacity={0.35} stroke={P.muted} />
                    <text textAnchor="middle" y={4} fontSize={8.5} fontWeight={700} fill={P.ink}>CO₂</text>
                  </g>
                </g>
              );
            })}
            {[0, 1, 2].map((k) => (
              <ellipse key={k} cx={((t * 40 + k * 100) % 290) + 330} cy={165} rx={16} ry={11} fill={P.red} fillOpacity={0.7} />
            ))}
            <text x={475} y={250} textAnchor="middle" fontSize={12} fill={P.muted}>লোহিত কণিকা → (হিমোগ্লোবিন)</text>
          </g>
        );
      }}
    </AnimStage>
  );
}

export default function BioAnim7({ theme }) {
  return (
    <AnimList>
      <Tract theme={theme} />
      <Breathing theme={theme} />
      <Exchange theme={theme} />
    </AnimList>
  );
}
