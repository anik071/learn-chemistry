import React, { useState } from 'react';
import { AnimStage, AnimList, Segmented, Label } from '../kit.jsx';
import { Chips, Explorer } from './bkit.jsx';

const LEVELS = ['রাজ্য', 'পর্ব', 'শ্রেণি', 'বর্গ', 'গোত্র', 'গণ', 'প্রজাতি'];
const LEVELS_EN = ['Kingdom', 'Phylum', 'Class', 'Order', 'Family', 'Genus', 'Species'];
const ORGS = {
  human: {
    name: 'মানুষ',
    ranks: ['Animalia', 'Chordata', 'Mammalia', 'Primates', 'Hominidae', 'Homo', 'Homo sapiens'],
    why: [
      'সুকেন্দ্রিক কোষবিশিষ্ট, বহুকোষী, পরভোজী এবং জটিল টিস্যুতন্ত্র আছে।',
      'জীবনের কোনো এক পর্যায়ে নটোকর্ড থাকে।',
      'বাচ্চাকে বুকের দুধ খাওয়ায় এবং লোম/চুল আছে।',
      'আঁকড়ে ধরার উপযোগী হাত এবং ঘ্রাণ অপেক্ষা দৃষ্টিশক্তি বেশি উন্নত।',
      'শিম্পাঞ্জি, গরিলা, ওরাংওটাং প্রভৃতির সাথে সাদৃশ্য আছে।',
      'দেহের অনুপাতে মস্তিষ্ক সবচেয়ে বড় এবং খাড়াভাবে দুই পায়ে হাঁটতে পারে।',
      'চওড়া ও খাড়া কপাল, খুলির হাড় Homo গণের অন্য প্রজাতির তুলনায় পাতলা এবং বুদ্ধিবৃত্তিকভাবে উন্নত।',
    ],
  },
  tiger: {
    name: 'রয়েল বেঙ্গল টাইগার',
    ranks: ['Animalia', 'Chordata', 'Mammalia', 'Carnivora', 'Felidae', 'Panthera', 'Panthera tigris'],
    why: [
      'বহুকোষী, পরভোজী, কোষপ্রাচীর নেই।',
      'নটোকর্ড ও পৃষ্ঠীয় ফাঁপা স্নায়ুরজ্জু থেকে মেরুদণ্ড তৈরি হয়।',
      'স্তন্যপায়ী, দেহে লোম আছে।',
      'মাংসাশী; ছেদন দাঁত (শ্বদন্ত) বড় ও ধারালো।',
      'বিড়াল-জাতীয় প্রাণী; গুটিয়ে রাখা যায় এমন নখর।',
      'গর্জন করতে পারে এমন বড় বিড়াল।',
      'দেহে কালো ডোরাকাটা হলুদ-কমলা লোম।',
    ],
  },
  hilsa: {
    name: 'ইলিশ',
    ranks: ['Animalia', 'Chordata', 'Actinopterygii', 'Clupeiformes', 'Clupeidae', 'Tenualosa', 'Tenualosa ilisha'],
    why: [
      'বহুকোষী, পরভোজী প্রাণী।',
      'নটোকর্ড থেকে মেরুদণ্ড গঠিত।',
      'অস্থিময় কঙ্কাল ও রশ্মিযুক্ত পাখনা।',
      'হেরিং-জাতীয় মাছের বর্গ।',
      'চ্যাপ্টা দেহ, পেটের নিচে খাঁজকাটা আঁশ।',
      'সমুদ্র থেকে নদীতে ডিম পাড়তে আসে (অভিপ্রয়াণী)।',
      'বাংলাদেশের জাতীয় মাছ।',
    ],
  },
};

function Hierarchy({ theme }) {
  const [org, setOrg] = useState('human');
  const [pin, setPin] = useState(null);
  const o = ORGS[org];
  return (
    <AnimStage
      theme={theme}
      resetKey={`${org}-${pin}`}
      staticT={6 * 1.6 + 0.5}
      title="শ্রেণিবিন্যাসের সাত ধাপ: বড় সেট থেকে ছোট সেট"
      desc="প্রতিটি ধাপ তার আগের ধাপের উপসেট (নেস্টেড হায়ারার্কি)। অ্যানিমেশনে রাজ্য থেকে প্রজাতি পর্যন্ত একটি একটি করে ঘর ছোট হয়ে আসছে, আর পাশে লেখা থাকছে কেন জীবটি ওই ধাপে পড়ে।"
      takeaway={`${o.name}: ${o.ranks.map((r, i) => `${LEVELS[i]} ${r}`).join(' → ')}। বৈজ্ঞানিক নাম = গণ + প্রজাতিক পদ: ${o.ranks[6]}।`}
      controls={
        <>
          <Segmented
            theme={theme}
            label="জীব"
            value={org}
            onChange={(v) => {
              setOrg(v);
              setPin(null);
            }}
            options={Object.entries(ORGS).map(([v, x]) => ({ value: v, label: x.name }))}
          />
          <Chips items={[{ id: 'auto', name: 'নিজে চলুক' }, ...LEVELS.map((l, i) => ({ id: String(i), name: l }))]} value={pin == null ? 'auto' : String(pin)} onChange={(v) => setPin(v === 'auto' ? null : +v)} label="ধাপ" />
        </>
      }
    >
      {(t, P) => {
        const lvl = pin != null ? pin : Math.min(6, Math.floor(t / 1.6));
        const cols = [P.sky, P.teal, P.emerald, P.lime, P.amber, P.orange, P.rose];
        return (
          <g>
            {LEVELS.map((l, i) => {
              const x = 14 + i * 22;
              const y = 14 + i * 22;
              const w = 360 - i * 44;
              const h = 312 - i * 44;
              const act = i === lvl;
              const shown = i <= lvl;
              return (
                <g key={l} opacity={shown ? 1 : 0.18}>
                  <rect x={x} y={y} width={w} height={h} rx={16} fill={cols[i]} fillOpacity={act ? 0.22 : 0.07} stroke={cols[i]} strokeWidth={act ? 3 : 1.5} />
                  <text x={x + 10} y={y + 15} fontSize={11.5} fontWeight={700} fill={cols[i]} fontFamily="inherit">
                    {l} · <tspan fontStyle={i >= 5 ? 'italic' : 'normal'}>{o.ranks[i]}</tspan>
                  </text>
                </g>
              );
            })}
            <rect x={392} y={24} width={234} height={292} rx={16} fill={P.panel} stroke={P.line} />
            <Label x={509} y={58} P={P} size={13} color={P.muted}>
              {LEVELS[lvl]} ({LEVELS_EN[lvl]})
            </Label>
            <text x={509} y={90} textAnchor="middle" fontSize={19} fontWeight={700} fill={cols[lvl]} fontStyle={lvl >= 5 ? 'italic' : 'normal'} fontFamily="inherit">
              {o.ranks[lvl]}
            </text>
            <line x1={410} y1={108} x2={608} y2={108} stroke={P.line} />
            <foreignObject x={404} y={116} width={210} height={190}>
              <div xmlns="http://www.w3.org/1999/xhtml" style={{ fontSize: 14, lineHeight: 1.55, color: P.ink }}>
                <b style={{ color: P.muted }}>কারণ: </b>
                {o.why[lvl]}
              </div>
            </foreignObject>
          </g>
        );
      }}
    </AnimStage>
  );
}

const KINGDOMS = [
  { id: 'monera', name: 'মনেরা', desc: 'আদিকোষী (নিউক্লিয়ার পর্দা ও নিউক্লিওলাস নেই), এককোষী, ফিলামেন্টাস বা কলোনিয়াল। প্লাস্টিড, মাইটোকন্ড্রিয়া, এন্ডোপ্লাজমিক জালিকা নেই কিন্তু রাইবোজোম আছে। দ্বিবিভাজনে বংশবৃদ্ধি; প্রধানত শোষণ পদ্ধতিতে খাদ্য গ্রহণ, কেউ কেউ সালোকসংশ্লেষী। উদাহরণ: ব্যাকটেরিয়া, নীলাভ সবুজ শৈবাল (Nostoc)।' },
  { id: 'protista', name: 'প্রোটিস্টা', desc: 'প্রকৃত কোষী, এককোষী বা বহুকোষী, একক বা কলোনিয়াল বা ফিলামেন্টাস। খাদ্য গ্রহণ শোষণ বা সালোকসংশ্লেষণে। মাইটোসিসে অযৌন এবং কনজুগেশনে যৌন প্রজনন; ভ্রূণ গঠিত হয় না। উদাহরণ: অ্যামিবা, প্যারামেসিয়াম, ডায়াটম, এককোষী ও বহুকোষী শৈবাল।' },
  { id: 'fungi', name: 'ফানজাই', desc: 'অধিকাংশ স্থলজ, মৃতজীবী বা পরজীবী। দেহ এককোষী বা মাইসেলিয়াম দিয়ে গঠিত; কোষপ্রাচীর কাইটিনের। ক্লোরোপ্লাস্ট নেই, শোষণ পদ্ধতিতে খাদ্য গ্রহণ। হ্যাপ্লয়েড স্পোর দিয়ে বংশবৃদ্ধি। উদাহরণ: ইস্ট, Penicillium, মাশরুম।' },
  { id: 'plantae', name: 'প্লানটি', desc: 'প্রকৃত নিউক্লিয়াসযুক্ত সালোকসংশ্লেষণকারী বহুকোষী উদ্ভিদ; উন্নত টিস্যুতন্ত্র। জাইগোট থেকে ভ্রূণ ও ডিপ্লয়েড পর্যায়। যৌন জনন অ্যানাইসোগ্যামাস; আর্কিগোনিয়েট। উদাহরণ: উন্নত সবুজ উদ্ভিদ (কাঁঠাল গাছ)।' },
  { id: 'animalia', name: 'অ্যানিমেলিয়া', desc: 'নিউক্লিয়াসবিশিষ্ট বহুকোষী প্রাণী; কোষপ্রাচীর, প্লাস্টিড ও কোষগহ্বর নেই। পরভোজী, খাদ্য গলাধঃকরণ করে; জটিল টিস্যুতন্ত্র। প্রধানত যৌন জনন; ভ্রূণে স্তর সৃষ্টি হয়। উদাহরণ: প্রোটোজোয়া ছাড়া সকল অমেরুদণ্ডী ও মেরুদণ্ডী প্রাণী।' },
];

function Kingdoms({ theme }) {
  return (
    <Explorer
      theme={theme}
      parts={KINGDOMS}
      chipLabel="রাজ্য বাছাই করো"
      title="মারগুলিসের পাঁচ রাজ্য (১৯৭৪): দুই সুপার কিংডমে"
      desc="হুইটেকারের পাঁচ রাজ্যকে মারগুলিস দুটি সুপার কিংডমে রাখেন — প্রোক্যারিওটা (আদিকোষী) ও ইউক্যারিওটা (প্রকৃতকোষী)। একটি রাজ্য বাছাই করলে তার বৈশিষ্ট্য দেখাবে।"
    >
      {(t, P, active, on) => {
        const bob = (i) => Math.sin(t * 2 + i) * 3;
        const card = (i, x, id, label, art) => (
          <g key={id} opacity={on(id)} transform={`translate(0 ${active === id ? bob(i) : 0})`}>
            <rect x={x} y={92} width={104} height={178} rx={16} fill={P.panel} stroke={active === id ? P.amber : P.line} strokeWidth={active === id ? 3 : 1.5} />
            <g transform={`translate(${x + 52} 170)`}>{art}</g>
            <Label x={x + 52} y={252} P={P} size={13.5} weight={700}>
              {label}
            </Label>
          </g>
        );
        return (
          <g>
            <rect x={12} y={30} width={128} height={260} rx={18} fill={P.sky} fillOpacity={0.07} stroke={P.sky} strokeDasharray="6 5" />
            <Label x={76} y={56} P={P} size={12.5} weight={700} color={P.sky}>
              প্রোক্যারিওটা
            </Label>
            <rect x={152} y={30} width={476} height={260} rx={18} fill={P.emerald} fillOpacity={0.06} stroke={P.emerald} strokeDasharray="6 5" />
            <Label x={390} y={56} P={P} size={12.5} weight={700} color={P.emerald}>
              ইউক্যারিওটা (প্রকৃত কোষী)
            </Label>
            {card(0, 24, 'monera', 'মনেরা', (
              <g>
                <rect x={-30} y={-14} width={60} height={28} rx={14} fill={P.sky} fillOpacity={0.35} stroke={P.sky} strokeWidth={2} />
                <path d="M-18 0 q6 -8 12 0 t12 0" fill="none" stroke={P.ink} strokeWidth={1.5} />
                <path d={`M30 0 q10 ${6 * Math.sin(t * 6)} 20 0`} fill="none" stroke={P.sky} strokeWidth={2} />
              </g>
            ))}
            {card(1, 164, 'protista', 'প্রোটিস্টা', (
              <g>
                <path d={`M-30 0 C-30 -26 ${-6 + 4 * Math.sin(t * 2)} -34 16 -24 C 36 -14 30 10 ${20 + 4 * Math.sin(t * 2.4)} 22 C 0 34 -30 22 -30 0 Z`} fill={P.teal} fillOpacity={0.3} stroke={P.teal} strokeWidth={2} />
                <circle cx={0} cy={0} r={8} fill={P.teal} />
              </g>
            ))}
            {card(2, 280, 'fungi', 'ফানজাই', (
              <g>
                <path d="M-34 -4 Q0 -46 34 -4 Z" fill={P.orange} fillOpacity={0.55} stroke={P.orange} strokeWidth={2} />
                <rect x={-7} y={-4} width={14} height={34} rx={4} fill={P.orange} fillOpacity={0.35} stroke={P.orange} strokeWidth={2} />
              </g>
            ))}
            {card(3, 396, 'plantae', 'প্লানটি', (
              <g>
                <rect x={-4} y={-6} width={8} height={36} fill={P.amber} />
                <circle cx={0} cy={-18} r={22} fill={P.emerald} fillOpacity={0.55} stroke={P.emerald} strokeWidth={2} />
                <circle cx={-16} cy={-4} r={13} fill={P.emerald} fillOpacity={0.45} />
                <circle cx={16} cy={-4} r={13} fill={P.emerald} fillOpacity={0.45} />
              </g>
            ))}
            {card(4, 512, 'animalia', 'অ্যানিমেলিয়া', (
              <g>
                <ellipse cx={0} cy={6} rx={30} ry={16} fill={P.amber} fillOpacity={0.5} stroke={P.amber} strokeWidth={2} />
                <circle cx={-30} cy={-8} r={12} fill={P.amber} fillOpacity={0.6} stroke={P.amber} strokeWidth={2} />
                {[-12, 0, 12].map((x) => (
                  <path key={x} d={`M${x} -8 l3 26`} stroke={P.ink} strokeWidth={2.5} />
                ))}
                <path d={`M30 4 q14 ${-10 * Math.sin(t * 3)} 18 -16`} fill="none" stroke={P.amber} strokeWidth={3} />
              </g>
            ))}
          </g>
        );
      }}
    </Explorer>
  );
}

export default function BioAnim1({ theme }) {
  return (
    <AnimList>
      <Hierarchy theme={theme} />
      <Kingdoms theme={theme} />
    </AnimList>
  );
}
