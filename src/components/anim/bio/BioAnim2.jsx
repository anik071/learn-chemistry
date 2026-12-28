import React, { useState } from 'react';
import { AnimStage, AnimList, Segmented, Slider, Label, Readout } from '../kit.jsx';
import { Explorer, Tag } from './bkit.jsx';

const CELL_PARTS = [
  { id: 'wall', name: 'কোষপ্রাচীর', plantOnly: true, desc: 'উদ্ভিদকোষের বাইরের জড় আবরণ, প্রধানত সেলুলোজ দিয়ে তৈরি। কোষকে দৃঢ়তা ও নির্দিষ্ট আকার দেয় এবং ভেতরের অংশকে রক্ষা করে। প্রাণিকোষে নেই।' },
  { id: 'membrane', name: 'কোষঝিল্লি', desc: 'প্রোটোপ্লাজমের বাইরের দুই স্তরের স্থিতিস্থাপক পর্দা (প্লাজমালেমা)। প্রধানত লিপিড ও প্রোটিনে গঠিত; বৈষম্যভেদ্য — কোন পদার্থ ঢুকবে বা বের হবে তা নিয়ন্ত্রণ করে।' },
  { id: 'nucleus', name: 'নিউক্লিয়াস', desc: 'কোষের নিয়ন্ত্রণকেন্দ্র। নিউক্লিয়ার ঝিল্লি, নিউক্লিওপ্লাজম, নিউক্লিওলাস ও ক্রোমাটিন জালিকা নিয়ে গঠিত; ক্রোমোজোমে থাকা DNA বংশগত বৈশিষ্ট্য বহন করে। রবার্ট ব্রাউন (1831) আবিষ্কার করেন।' },
  { id: 'mito', name: 'মাইটোকন্ড্রিয়া', desc: 'দুই স্তরের ঝিল্লিঘেরা; ভেতরের ঝিল্লি ভাঁজ হয়ে ক্রিস্টি তৈরি করে, তার গায়ে অক্সিজোম, ভেতরে ম্যাট্রিক্স। শ্বসনের ক্রেবস চক্র ও ইলেকট্রন পরিবহন এখানে ঘটে, শক্তি ATP রূপে জমা হয় — তাই একে কোষের শক্তিঘর বলে। আবিষ্কার: অল্টম্যান (1886/1894), নামকরণ: বেনডা।' },
  { id: 'plastid', name: 'ক্লোরোপ্লাস্ট', plantOnly: true, desc: 'সবুজ প্লাস্টিড; ক্লোরোফিল থাকায় সালোকসংশ্লেষণে খাদ্য তৈরি করে। প্লাস্টিড তিন ধরনের — ক্লোরোপ্লাস্ট (সবুজ), ক্রোমোপ্লাস্ট (রঙিন, ফুল-ফলে), লিউকোপ্লাস্ট (বর্ণহীন, খাদ্য সঞ্চয়)। আর্নস্ট হেকেল (1866) আবিষ্কার করেন।' },
  { id: 'vacuole', name: 'কোষগহ্বর', desc: 'সাইটোপ্লাজমের আপাত ফাঁকা স্থান, কোষরসে পূর্ণ, টনোপ্লাস্ট ঝিল্লিতে ঘেরা। উদ্ভিদকোষে বড় একটি, প্রাণিকোষে ছোট ও অনেকগুলো বা অনুপস্থিত। কোষের রসস্ফীতি বজায় রাখে, পদার্থ জমা রাখে।' },
  { id: 'golgi', name: 'গলজি বস্তু', desc: 'চ্যাপ্টা থলির স্তূপ; প্রধানত প্রাণিকোষে। প্রোটিন ও অন্যান্য পদার্থ প্যাকেট করে ক্ষরণ করে, লাইসোজোম তৈরিতে সাহায্য করে।' },
  { id: 'er', name: 'এন্ডোপ্লাজমিক রেটিকুলাম', desc: 'সাইটোপ্লাজমে ছড়ানো ঝিল্লির জালিকা। গায়ে রাইবোজোম থাকলে অমসৃণ (প্রোটিন সংশ্লেষণ), না থাকলে মসৃণ (লিপিড সংশ্লেষণ)। কোষের ভেতরে পদার্থ পরিবহনের পথ।' },
  { id: 'ribo', name: 'রাইবোজোম', desc: 'ঝিল্লিবিহীন ক্ষুদ্র দানা; প্রোটিন সংশ্লেষণের স্থান। আদিকোষেও থাকে।' },
  { id: 'lyso', name: 'লাইসোজোম', animalOnly: true, desc: 'এক স্তরের ঝিল্লিঘেরা থলি, ভেতরে পাচক উৎসেচক। আগত জীবাণু হজম করে কোষকে রক্ষা করে; পর্দা ফেটে গেলে আশপাশের অঙ্গাণু নষ্ট হয়।' },
  { id: 'centro', name: 'সেন্ট্রোজোম', animalOnly: true, desc: 'নিউক্লিয়াসের কাছে দুটি ফাঁপা নলাকার সেন্ট্রিওল ও চারপাশের সেন্ট্রোস্ফিয়ার। কোষ বিভাজনের সময় অ্যাস্টার রে ও স্পিন্ডল তৈরিতে সাহায্য করে। প্রধানত প্রাণিকোষে।' },
];

function CellExplorer({ theme }) {
  const [kind, setKind] = useState('plant');
  const parts = CELL_PARTS.filter((p) => (kind === 'plant' ? !p.animalOnly : !p.plantOnly));
  return (
    <Explorer
      key={kind}
      theme={theme}
      parts={parts}
      initial="nucleus"
      title={kind === 'plant' ? 'উদ্ভিদকোষ: প্রতিটি অঙ্গাণু ও তার কাজ' : 'প্রাণিকোষ: প্রতিটি অঙ্গাণু ও তার কাজ'}
      desc="অঙ্গাণু বাছাই করো — ছবিতে সেটি উজ্জ্বল হবে আর নিচে তার কাজ দেখাবে। উদ্ভিদ ও প্রাণিকোষ পাল্টে দেখো কোন অঙ্গাণু কোথায় নেই।"
      extraControls={
        <Segmented
          theme={theme}
          label="কোষ"
          value={kind}
          onChange={setKind}
          options={[
            { value: 'plant', label: 'উদ্ভিদকোষ' },
            { value: 'animal', label: 'প্রাণিকোষ' },
          ]}
        />
      }
    >
      {(t, P, active, on) => {
        const plant = kind === 'plant';
        const cx = 220;
        const cy = 172;
        const wob = (k) => Math.sin(t * 1.3 + k) * 2;
        const outline = plant ? <rect x={60} y={40} width={320} height={264} rx={18} /> : <path d={`M${cx - 165} ${cy} C ${cx - 170} ${cy - 120 + wob(1)}, ${cx + 140} ${cy - 150}, ${cx + 168} ${cy - 10} C ${cx + 190} ${cy + 110}, ${cx - 60} ${cy + 150 + wob(2)}, ${cx - 165} ${cy} Z`} />;
        return (
          <g>
            {plant && (
              <g opacity={on('wall')}>
                <rect x={52} y={32} width={336} height={280} rx={22} fill={P.lime} fillOpacity={0.2} stroke={P.lime} strokeWidth={8} />
              </g>
            )}
            <g opacity={on('membrane') > 0.5 ? 1 : 0.6}>
              {React.cloneElement(outline, { fill: P.emerald, fillOpacity: 0.08, stroke: active === 'membrane' ? P.amber : P.emerald, strokeWidth: active === 'membrane' ? 4 : 2.5 })}
            </g>
            {/* vacuole */}
            <g opacity={on('vacuole')}>
              {plant ? (
                <rect x={175} y={70} width={185} height={205} rx={40} fill={P.sky} fillOpacity={0.22} stroke={P.sky} strokeWidth={2} />
              ) : (
                [
                  [300, 230],
                  [150, 110],
                ].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={12} fill={P.sky} fillOpacity={0.25} stroke={P.sky} strokeWidth={1.5} />)
              )}
            </g>
            {/* nucleus */}
            <g opacity={on('nucleus')}>
              <circle cx={plant ? 120 : cx} cy={plant ? 115 : cy} r={34} fill={P.blue} fillOpacity={0.25} stroke={P.blue} strokeWidth={2.5} />
              <circle cx={plant ? 126 : cx + 6} cy={plant ? 110 : cy - 5} r={10} fill={P.blue} />
              <path d={`M${(plant ? 120 : cx) - 20} ${(plant ? 115 : cy) + 8} q8 -10 16 0 t16 0`} fill="none" stroke={P.blue} strokeWidth={1.4} />
            </g>
            {/* mitochondria */}
            {[
              [plant ? 110 : 120, plant ? 250 : 120],
              [plant ? 140 : 300, plant ? 200 : 140],
            ].map(([x, y], i) => (
              <g key={i} opacity={on('mito')} transform={`translate(${x + wob(i)} ${y}) rotate(${20 + i * 40})`}>
                <ellipse rx={22} ry={11} fill={P.orange} fillOpacity={0.35} stroke={P.orange} strokeWidth={2} />
                <path d="M-15 0 l5 -7 l5 14 l5 -14 l5 14 l5 -7" fill="none" stroke={P.orange} strokeWidth={1.4} />
              </g>
            ))}
            {/* chloroplasts */}
            {plant &&
              [
                [90, 175],
                [205, 295],
                [355, 60],
                [80, 280],
              ].map(([x, y], i) => (
                <g key={i} opacity={on('plastid')} transform={`translate(${x + wob(i + 3)} ${y})`}>
                  <ellipse rx={18} ry={10} fill={P.emerald} fillOpacity={0.6} stroke={P.emerald} strokeWidth={1.8} />
                  {[-8, 0, 8].map((d) => (
                    <line key={d} x1={d} y1={-5} x2={d} y2={5} stroke={P.panel} strokeWidth={2} />
                  ))}
                </g>
              ))}
            {/* golgi */}
            <g opacity={on('golgi')} transform={`translate(${plant ? 150 : 280} ${plant ? 160 : 205})`}>
              {[0, 7, 14].map((d) => (
                <path key={d} d={`M-18 ${d} q18 -10 36 0`} fill="none" stroke={P.rose} strokeWidth={3.5} strokeLinecap="round" />
              ))}
            </g>
            {/* ER */}
            <g opacity={on('er')}>
              <path d={plant ? 'M85 140 q10 -12 20 0 t20 0 t20 0' : `M${cx - 30} ${cy + 50} q12 -12 24 0 t24 0 t24 0`} fill="none" stroke={P.teal} strokeWidth={3} />
              <path d={plant ? 'M85 152 q10 -12 20 0 t20 0 t20 0' : `M${cx - 30} ${cy + 62} q12 -12 24 0 t24 0 t24 0`} fill="none" stroke={P.teal} strokeWidth={3} />
            </g>
            {/* ribosomes */}
            <g opacity={on('ribo')}>
              {Array.from({ length: 9 }, (_, i) => (
                <circle key={i} cx={(plant ? 88 : cx - 26) + i * 8} cy={(plant ? 134 : cy + 44) + (i % 2) * 22} r={2.6} fill={P.ink} />
              ))}
            </g>
            {!plant && (
              <>
                <g opacity={on('lyso')}>
                  <circle cx={110} cy={200} r={11} fill={P.red} fillOpacity={0.3} stroke={P.red} strokeWidth={2} />
                  <circle cx={107} cy={197} r={2} fill={P.red} />
                  <circle cx={113} cy={203} r={2} fill={P.red} />
                </g>
                <g opacity={on('centro')} transform={`translate(${cx + 52} ${cy - 46})`}>
                  <rect x={-10} y={-4} width={20} height={8} rx={3} fill={P.amber} />
                  <rect x={-4} y={-12} width={8} height={20} rx={3} fill={P.amber} opacity={0.8} />
                  <circle r={18} fill="none" stroke={P.amber} strokeDasharray="2 4" />
                </g>
              </>
            )}
            {/* label panel */}
            <rect x={410} y={30} width={216} height={280} rx={16} fill={P.panel} stroke={P.line} />
            <Label x={518} y={58} P={P} size={13} color={P.muted}>
              {plant ? 'উদ্ভিদকোষে আছে, প্রাণিকোষে নেই' : 'প্রাণিকোষে আছে, উদ্ভিদকোষে নেই/কম'}
            </Label>
            {(plant ? ['কোষপ্রাচীর (সেলুলোজ)', 'প্লাস্টিড (ক্লোরোপ্লাস্ট)', 'বড় কোষগহ্বর'] : ['সেন্ট্রোজোম', 'লাইসোজোম', 'ছোট বা অনেক কোষগহ্বর']).map((s, i) => (
              <Label key={s} x={518} y={92 + i * 28} P={P} size={13.5} weight={700} color={plant ? P.emerald : P.amber}>
                • {s}
              </Label>
            ))}
            <line x1={428} y1={180} x2={608} y2={180} stroke={P.line} />
            <Label x={518} y={206} P={P} size={13} color={P.muted}>
              দুটোতেই আছে
            </Label>
            {['কোষঝিল্লি, নিউক্লিয়াস', 'মাইটোকন্ড্রিয়া, রাইবোজোম', 'গলজি বস্তু, ER'].map((s, i) => (
              <Label key={s} x={518} y={234 + i * 24} P={P} size={13}>
                {s}
              </Label>
            ))}
          </g>
        );
      }}
    </Explorer>
  );
}

const PLANT_T = [
  { id: 'paren', name: 'প্যারেনকাইমা', desc: 'সরল স্থায়ী টিস্যু; পাতলা প্রাচীরের সজীব সমব্যাসীয় কোষ, কোষের মাঝে ফাঁক থাকে। খাদ্য তৈরি ও সঞ্চয়। ক্লোরোফিল থাকলে ক্লোরেনকাইমা, জলজ উদ্ভিদে বায়ুকুঠুরিযুক্ত হলে অ্যারেনকাইমা।' },
  { id: 'collen', name: 'কোলেনকাইমা', desc: 'সজীব কোষ; কোষের কোণাগুলোতে সেলুলোজ ও পেকটিন জমে পুরু হয়। বিটপের নরম অংশ ও পাতার বোঁটায় যান্ত্রিক শক্তি দেয়; ক্লোরোপ্লাস্ট থাকলে খাদ্য তৈরি করে।' },
  { id: 'scleren', name: 'স্কেলেরেনকাইমা', desc: 'লিগনিনে পুরু প্রাচীরের মৃত কোষ, প্রোটোপ্লাজম নেই। দুই ধরন — ফাইবার (লম্বা, যেমন পাটের আঁশ) ও স্ক্লেরাইড বা স্টোন সেল। উদ্ভিদকে দৃঢ়তা দেয়।' },
  { id: 'xylem', name: 'জাইলেম', desc: 'জটিল (পরিবহন) টিস্যু; চার উপাদান — ট্রাকিড, ভেসেল (মৃত, ফাঁপা নল), জাইলেম প্যারেনকাইমা ও জাইলেম ফাইবার। মূল থেকে পানি ও খনিজ লবণ পাতায় পাঠায় এবং দৃঢ়তা দেয়।' },
  { id: 'phloem', name: 'ফ্লোয়েম', desc: 'জটিল টিস্যু; সিভনল (ছিদ্রযুক্ত সিভপ্লেট), সঙ্গীকোষ, ফ্লোয়েম প্যারেনকাইমা ও ফ্লোয়েম ফাইবার। পাতায় তৈরি খাদ্য উদ্ভিদের বিভিন্ন অংশে পাঠায়।' },
  { id: 'meri', name: 'ভাজক টিস্যু', desc: 'যে টিস্যুর কোষ বিভাজনে সক্ষম; কোষ ছোট, ঘন সাইটোপ্লাজম ও বড় নিউক্লিয়াস, কোষের মাঝে ফাঁক নেই। মূল ও কাণ্ডের অগ্রভাগে থেকে দৈর্ঘ্যে বৃদ্ধি ঘটায়।' },
];

function PlantTissue({ theme }) {
  return (
    <Explorer theme={theme} parts={PLANT_T} chipLabel="টিস্যু বাছাই করো" title="উদ্ভিদ টিস্যু: কোষ দেখে চেনো" desc="ভাজক টিস্যুর কোষ বিভাজিত হয়, স্থায়ী টিস্যুর হয় না। স্থায়ী টিস্যু — সরল (একই রকম কোষ) ও জটিল (একাধিক রকম কোষ)। জাইলেমে পানি উপরে, ফ্লোয়েমে খাদ্য দুই দিকে চলছে।">
      {(t, P, active) => {
        const cell = (x, y, w, h, extra = {}) => <rect x={x} y={y} width={w} height={h} rx={extra.rx ?? 10} fill={extra.fill || P.emerald} fillOpacity={extra.fo ?? 0.15} stroke={extra.stroke || P.emerald} strokeWidth={extra.sw ?? 2} />;
        const draw = {
          paren: (
            <g>
              {[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => <circle key={`${r}${c}`} cx={120 + c * 62 + (r % 2) * 18} cy={100 + r * 62} r={28} fill={P.emerald} fillOpacity={0.18} stroke={P.emerald} strokeWidth={2} />))}
              {[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => <circle key={`n${r}${c}`} cx={120 + c * 62 + (r % 2) * 18} cy={100 + r * 62} r={5} fill={P.blue} />))}
            </g>
          ),
          collen: (
            <g>
              {[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => (
                <g key={`${r}${c}`}>
                  {cell(92 + c * 60, 70 + r * 60, 56, 56, { rx: 6, sw: 1.5 })}
                  {[[0, 0], [56, 0], [0, 56], [56, 56]].map(([dx, dy], k) => <circle key={k} cx={92 + c * 60 + dx} cy={70 + r * 60 + dy} r={7} fill={P.lime} />)}
                </g>
              )))}
            </g>
          ),
          scleren: (
            <g>
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <g key={i}>
                  <path d={`M${110 + i * 40} 60 L${126 + i * 40} 40 L${142 + i * 40} 60 L${142 + i * 40} 280 L${126 + i * 40} 300 L${110 + i * 40} 280 Z`} fill={P.amber} fillOpacity={0.3} stroke={P.amber} strokeWidth={5} />
                </g>
              ))}
            </g>
          ),
          xylem: (
            <g>
              {[0, 1].map((i) => (
                <g key={i}>
                  <rect x={130 + i * 110} y={40} width={60} height={270} fill={P.sky} fillOpacity={0.08} stroke={P.sky} strokeWidth={3} />
                  {[80, 140, 200, 260].map((y) => (
                    <line key={y} x1={130 + i * 110} y1={y} x2={190 + i * 110} y2={y} stroke={P.sky} strokeDasharray="4 6" />
                  ))}
                  {[0, 1, 2, 3].map((k) => (
                    <circle key={k} cx={160 + i * 110 + Math.sin(k) * 10} cy={300 - ((t * 60 + k * 70) % 260)} r={5} fill={P.sky} />
                  ))}
                </g>
              ))}
              <path d="M260 50 l0 -14 m-6 6 l6 -6 l6 6" stroke={P.sky} strokeWidth={2} fill="none" />
            </g>
          ),
          phloem: (
            <g>
              <rect x={140} y={40} width={70} height={270} fill={P.orange} fillOpacity={0.08} stroke={P.orange} strokeWidth={3} />
              {[110, 180, 250].map((y) => (
                <g key={y}>
                  <line x1={140} y1={y} x2={210} y2={y} stroke={P.orange} strokeWidth={3} />
                  {[150, 165, 180, 195].map((x) => (
                    <circle key={x} cx={x} cy={y} r={2.5} fill={P.panel} />
                  ))}
                </g>
              ))}
              <rect x={214} y={40} width={22} height={270} rx={8} fill={P.orange} fillOpacity={0.25} stroke={P.orange} strokeWidth={1.5} />
              {[0, 1, 2].map((k) => (
                <circle key={k} cx={175} cy={40 + ((t * 45 + k * 90) % 270)} r={5} fill={P.amber} />
              ))}
              <Label x={250} y={180} P={P} size={12} anchor="start" color={P.muted}>সঙ্গীকোষ</Label>
              <Label x={120} y={120} P={P} size={12} anchor="end" color={P.muted}>সিভপ্লেট</Label>
            </g>
          ),
          meri: (
            <g>
              {[0, 1, 2, 3].map((r) => [0, 1, 2, 3, 4].map((c) => {
                const split = (Math.floor(t * 1.2) + r + c) % 7 === 0;
                return (
                  <g key={`${r}${c}`}>
                    {cell(100 + c * 44, 70 + r * 44, 44, 44, { rx: 2, fo: 0.2, sw: 1.5 })}
                    <circle cx={122 + c * 44} cy={92 + r * 44} r={11} fill={P.blue} fillOpacity={0.8} />
                    {split && <line x1={122 + c * 44} y1={72 + r * 44} x2={122 + c * 44} y2={112 + r * 44} stroke={P.rose} strokeWidth={2.5} />}
                  </g>
                );
              }))}
            </g>
          ),
        }[active];
        const info = PLANT_T.find((p) => p.id === active);
        return (
          <g>
            <rect x={70} y={24} width={300} height={296} rx={18} fill={P.panel} stroke={P.line} />
            {draw}
            <rect x={400} y={24} width={226} height={296} rx={18} fill={P.panel} stroke={P.line} />
            <Label x={513} y={56} P={P} size={16} weight={700} color={P.emerald}>
              {info.name}
            </Label>
            <Label x={513} y={84} P={P} size={12.5} color={P.muted}>
              {['paren', 'collen', 'scleren'].includes(active) ? 'সরল স্থায়ী টিস্যু' : active === 'meri' ? 'ভাজক টিস্যু' : 'জটিল স্থায়ী টিস্যু'}
            </Label>
            {[
              ['কোষ', { paren: 'সজীব', collen: 'সজীব', scleren: 'মৃত', xylem: 'অধিকাংশ মৃত', phloem: 'সজীব', meri: 'সজীব' }[active]],
              ['প্রাচীর', { paren: 'পাতলা', collen: 'কোণে পুরু', scleren: 'লিগনিনে পুরু', xylem: 'লিগনিনযুক্ত', phloem: 'পাতলা', meri: 'খুব পাতলা' }[active]],
              ['প্রধান কাজ', { paren: 'খাদ্য তৈরি ও সঞ্চয়', collen: 'নমনীয় দৃঢ়তা', scleren: 'দৃঢ়তা', xylem: 'পানি পরিবহন', phloem: 'খাদ্য পরিবহন', meri: 'বিভাজন ও বৃদ্ধি' }[active]],
            ].map(([k, v], i) => (
              <g key={k}>
                <Label x={420} y={130 + i * 52} P={P} size={12} anchor="start" color={P.muted}>
                  {k}
                </Label>
                <Label x={420} y={150 + i * 52} P={P} size={15} anchor="start" weight={700}>
                  {v}
                </Label>
              </g>
            ))}
          </g>
        );
      }}
    </Explorer>
  );
}

const ANIMAL_T = [
  { id: 'epi', name: 'আবরণী টিস্যু', desc: 'কোষগুলো ঘন সন্নিবেশিত, ভিত্তিপর্দার ওপর বিন্যস্ত, মাঝে প্রায় কোনো ফাঁক নেই। অঙ্গের আবরণ হিসেবে রক্ষা, ক্ষরণ, শোষণ ও পরিবহন। আকৃতি অনুযায়ী স্কোয়ামাস (চ্যাপ্টা, আঁশের মতো), কিউবয়ডাল (ঘনকাকার) ও কলামনার (স্তম্ভাকার)।' },
  { id: 'bone', name: 'যোজক: অস্থি', desc: 'স্কেলিটাল যোজক টিস্যু; ম্যাট্রিক্স ক্যালসিয়াম লবণে শক্ত, অস্থিকোষ ল্যাকুনায় থাকে, মাঝে হ্যাভারসিয়ান নালি। দেহের কাঠামো, সুরক্ষা ও চলন। তরুণাস্থি নমনীয় স্কেলিটাল যোজক টিস্যু।' },
  { id: 'blood', name: 'যোজক: রক্ত', desc: 'তরল যোজক টিস্যু। রক্তরস (55%) ও রক্তকণিকা (45%) — লোহিত কণিকা, শ্বেত কণিকা ও অণুচক্রিকা। পুষ্টি, গ্যাস, হরমোন ও বর্জ্য পরিবহন; রোগ প্রতিরোধ ও রক্ত জমাট বাঁধানো। লসিকাও তরল যোজক টিস্যু।' },
  { id: 'muscle', name: 'পেশি টিস্যু', desc: 'সংকোচন-প্রসারণে সক্ষম। ঐচ্ছিক (ডোরাকাটা, বহু নিউক্লিয়াস, ইচ্ছাধীন — হাত-পা), অনৈচ্ছিক (মসৃণ, মাকু আকৃতি, একটি নিউক্লিয়াস — পাকস্থলী, রক্তনালি), হৃৎপেশি (ডোরাকাটা কিন্তু অনৈচ্ছিক, ইন্টারক্যালেটেড ডিস্ক আছে)।' },
  { id: 'nerve', name: 'স্নায়ু টিস্যু', desc: 'নিউরন দিয়ে গঠিত — কোষদেহ, ডেনড্রাইট ও অ্যাক্সন। উদ্দীপনা গ্রহণ করে মস্তিষ্কে পাঠায় ও সাড়া দেয়। দুটি নিউরনের সংযোগস্থল সিন্যাপস। নিউরনে সেন্ট্রিওল নেই বলে নিউরন বিভাজিত হয় না।' },
];

function AnimalTissue({ theme }) {
  return (
    <Explorer theme={theme} parts={ANIMAL_T} chipLabel="টিস্যু বাছাই করো" title="প্রাণিটিস্যুর চার প্রধান ধরন" desc="গঠনকারী কোষের সংখ্যা, বৈশিষ্ট্য ও নিঃসৃত পদার্থের ভিত্তিতে প্রাণিটিস্যু চার ধরনের: আবরণী, যোজক, পেশি ও স্নায়ু টিস্যু।">
      {(t, P, active) => {
        const art = {
          epi: (
            <g>
              {['স্কোয়ামাস', 'কিউবয়ডাল', 'কলামনার'].map((n, k) => {
                const h = [18, 40, 70][k];
                return (
                  <g key={n} transform={`translate(${86 + k * 100} 0)`}>
                    {[0, 1, 2].map((i) => (
                      <g key={i}>
                        <rect x={i * 28} y={250 - h} width={28} height={h} fill={P.rose} fillOpacity={0.2} stroke={P.rose} strokeWidth={1.8} />
                        <ellipse cx={i * 28 + 14} cy={250 - h / 2} rx={6} ry={Math.min(6, h / 4)} fill={P.blue} />
                      </g>
                    ))}
                    <line x1={-4} y1={252} x2={88} y2={252} stroke={P.ink} strokeWidth={3} />
                    <Label x={42} y={280} P={P} size={12} weight={700}>{n}</Label>
                  </g>
                );
              })}
              <Label x={220} y={300} P={P} size={11} color={P.muted}>নিচের মোটা রেখা = ভিত্তিপর্দা</Label>
            </g>
          ),
          bone: (
            <g>
              {[30, 52, 74, 96].map((r) => (
                <circle key={r} cx={220} cy={170} r={r} fill="none" stroke={P.amber} strokeWidth={2} />
              ))}
              <circle cx={220} cy={170} r={12} fill={P.rose} fillOpacity={0.6} />
              {Array.from({ length: 16 }, (_, i) => {
                const a = (i / 16) * Math.PI * 2;
                const r = 41 + (i % 3) * 22;
                return <ellipse key={i} cx={220 + r * Math.cos(a)} cy={170 + r * Math.sin(a)} rx={5} ry={3} fill={P.ink} transform={`rotate(${(a * 180) / Math.PI} ${220 + r * Math.cos(a)} ${170 + r * Math.sin(a)})`} />;
              })}
              <Tag x={220} y={170} tx={360} ty={86} text="হ্যাভারসিয়ান নালি" P={P} />
              <Tag x={262} y={170} tx={360} ty={250} text="অস্থিকোষ (ল্যাকুনায়)" P={P} />
            </g>
          ),
          blood: (
            <g>
              <rect x={80} y={60} width={280} height={220} rx={20} fill={P.yellow} fillOpacity={0.12} stroke={P.amber} strokeDasharray="5 5" />
              {Array.from({ length: 12 }, (_, i) => {
                const x = 100 + ((i * 53 + t * 30) % 250);
                const y = 90 + ((i * 37) % 170);
                return (
                  <g key={i}>
                    <ellipse cx={x} cy={y} rx={14} ry={10} fill={P.red} fillOpacity={0.7} />
                    <ellipse cx={x} cy={y} rx={6} ry={4} fill={P.panel} fillOpacity={0.35} />
                  </g>
                );
              })}
              <circle cx={200 + Math.sin(t) * 30} cy={170} r={18} fill={P.white} stroke={P.blue} strokeWidth={2} />
              <path d={`M${190 + Math.sin(t) * 30} 166 q6 -8 10 0 q4 8 10 0`} fill="none" stroke={P.blue} strokeWidth={3} />
              {[0, 1, 2].map((k) => (
                <circle key={k} cx={300 + k * 12} cy={250} r={3} fill={P.rose} />
              ))}
              <Label x={220} y={304} P={P} size={12} color={P.muted}>লাল = লোহিত কণিকা · সাদা = শ্বেত কণিকা · ছোট দানা = অণুচক্রিকা</Label>
            </g>
          ),
          muscle: (
            <g>
              {[0, 1, 2].map((k) => {
                const s = 1 + 0.08 * Math.sin(t * 3 + k);
                return (
                  <g key={k} transform={`translate(${220} ${85 + k * 80}) scale(${s} 1)`}>
                    {k === 1 ? (
                      <path d="M-120 0 Q-60 -20 0 -18 Q60 -20 120 0 Q60 20 0 18 Q-60 20 -120 0 Z" fill={P.rose} fillOpacity={0.25} stroke={P.rose} strokeWidth={2} />
                    ) : (
                      <rect x={-120} y={-20} width={240} height={40} rx={10} fill={P.rose} fillOpacity={0.22} stroke={P.rose} strokeWidth={2} />
                    )}
                    {k !== 1 && Array.from({ length: 16 }, (_, i) => <line key={i} x1={-112 + i * 15} y1={-18} x2={-112 + i * 15} y2={18} stroke={P.rose} strokeWidth={1.4} />)}
                    {(k === 0 ? [-80, -20, 40, 90] : [0]).map((x) => (
                      <ellipse key={x} cx={x} cy={k === 0 ? -14 : 0} rx={7} ry={4} fill={P.blue} />
                    ))}
                    {k === 2 && [-60, 50].map((x) => <rect key={x} x={x} y={-20} width={5} height={40} fill={P.ink} />)}
                  </g>
                );
              })}
              {['ঐচ্ছিক (ডোরাকাটা)', 'অনৈচ্ছিক (মসৃণ)', 'হৃৎপেশি'].map((n, k) => (
                <Label key={n} x={220} y={124 + k * 80} P={P} size={12} weight={700}>{n}</Label>
              ))}
            </g>
          ),
          nerve: (
            <g>
              <circle cx={120} cy={170} r={30} fill={P.sky} fillOpacity={0.25} stroke={P.sky} strokeWidth={2.5} />
              <circle cx={120} cy={170} r={10} fill={P.blue} />
              {[0, 1, 2, 3, 4].map((i) => {
                const a = Math.PI * (0.6 + i * 0.2);
                const x1 = 120 + 30 * Math.cos(a);
                const y1 = 170 + 30 * Math.sin(a);
                const x2 = 120 + 62 * Math.cos(a);
                const y2 = 170 + 62 * Math.sin(a);
                return (
                  <g key={i} stroke={P.sky} strokeWidth={2.5} fill="none">
                    <line x1={x1} y1={y1} x2={x2} y2={y2} />
                    <line x1={x2} y1={y2} x2={x2 + 16 * Math.cos(a - 0.5)} y2={y2 + 16 * Math.sin(a - 0.5)} />
                    <line x1={x2} y1={y2} x2={x2 + 16 * Math.cos(a + 0.5)} y2={y2 + 16 * Math.sin(a + 0.5)} />
                  </g>
                );
              })}
              <line x1={150} y1={170} x2={330} y2={170} stroke={P.sky} strokeWidth={4} />
              {[175, 215, 255, 295].map((x) => (
                <rect key={x} x={x} y={162} width={32} height={16} rx={8} fill={P.amber} fillOpacity={0.5} />
              ))}
              {[-20, 0, 20].map((d) => (
                <path key={d} d={`M330 170 l30 ${d}`} stroke={P.sky} strokeWidth={2.5} />
              ))}
              <circle cx={150 + ((t * 90) % 210)} cy={170} r={6} fill={P.yellow} stroke={P.amber} />
              <Tag x={120} y={170} tx={120} ty={250} text="কোষদেহ" P={P} anchor="middle" />
              <Tag x={230} y={178} tx={230} ty={250} text="অ্যাক্সন (মায়েলিন আবরণ)" P={P} anchor="middle" />
              <Tag x={90} y={142} tx={60} ty={80} text="ডেনড্রাইট" P={P} />
            </g>
          ),
        }[active];
        return (
          <g>
            <rect x={60} y={24} width={330} height={296} rx={18} fill={P.panel} stroke={P.line} />
            {art}
            <rect x={410} y={24} width={216} height={296} rx={18} fill={P.panel} stroke={P.line} />
            <Label x={518} y={58} P={P} size={13} color={P.muted}>প্রাণিটিস্যু</Label>
            {ANIMAL_T.map((p, i) => (
              <Label key={p.id} x={518} y={100 + i * 44} P={P} size={15} weight={p.id === active ? 700 : 500} color={p.id === active ? P.emerald : P.muted}>
                {p.id === active ? '▶ ' : ''}
                {p.name}
              </Label>
            ))}
          </g>
        );
      }}
    </Explorer>
  );
}

function Microscope({ theme }) {
  const [obj, setObj] = useState(40);
  const [eye, setEye] = useState(10);
  const mag = obj * eye;
  return (
    <AnimStage
      theme={theme}
      resetKey={`${obj}-${eye}`}
      staticT={2}
      title="যৌগিক অণুবীক্ষণ যন্ত্র: মোট বিবর্ধন = অবজেকটিভ × আইপিস"
      desc="নোজপিসে লো পাওয়ার (10x–12x), হাই পাওয়ার (40x–45x) ও অয়েল ইমারশন (100x) অবজেকটিভ থাকে; আইপিস সাধারণত 10x। দুটি লেন্সের বিবর্ধন গুণ করলে মোট বিবর্ধন।"
      takeaway={`${obj}x অবজেকটিভ × ${eye}x আইপিস = ${mag}x বিবর্ধন। খুব ছোট বস্তু (ভাইরাস, অঙ্গাণুর সূক্ষ্ম গঠন) দেখতে আলোর বদলে ইলেকট্রন তরঙ্গ ব্যবহারকারী ইলেকট্রন অণুবীক্ষণ যন্ত্র লাগে।`}
      controls={
        <>
          <Segmented theme={theme} label="অবজেকটিভ" value={obj} onChange={setObj} options={[4, 10, 40, 100].map((v) => ({ value: v, label: `${v}x` }))} />
          <Slider label="আইপিস" value={eye} min={5} max={15} step={5} unit="x" onChange={setEye} />
        </>
      }
      readouts={<Readout label="মোট বিবর্ধন" value={`${mag}x`} />}
    >
      {(t, P) => {
        const r = Math.min(120, 20 + mag / 13);
        return (
          <g>
            <g transform="translate(40 10)">
              <rect x={60} y={290} width={140} height={20} rx={6} fill={P.muted} />
              <path d="M150 290 L150 180 Q150 120 110 100" fill="none" stroke={P.muted} strokeWidth={16} strokeLinecap="round" />
              <rect x={70} y={60} width={34} height={110} rx={6} fill={P.ink} transform="rotate(-18 87 115)" />
              <rect x={56} y={28} width={30} height={40} rx={5} fill={P.sky} transform="rotate(-18 71 48)" />
              <Label x={20} y={36} P={P} size={12} anchor="end" color={P.sky}>আইপিস</Label>
              <rect x={95} y={168} width={22} height={24} rx={4} fill={P.amber} transform="rotate(-18 106 180)" />
              <Label x={60} y={200} P={P} size={12} anchor="end" color={P.amber}>অবজেকটিভ</Label>
              <rect x={60} y={214} width={120} height={8} rx={3} fill={P.ink} />
              <rect x={98} y={208} width={44} height={6} fill={P.sky} fillOpacity={0.5} />
              <Label x={40} y={222} P={P} size={12} anchor="end" color={P.muted}>স্টেজ</Label>
              <ellipse cx={120} cy={262} rx={16} ry={5} fill={P.yellow} opacity={0.6 + 0.3 * Math.sin(t * 3)} />
              <Label x={40} y={266} P={P} size={12} anchor="end" color={P.muted}>দর্পণ/আলো</Label>
            </g>
            <circle cx={460} cy={170} r={130} fill={P.panel} stroke={P.line} strokeWidth={3} />
            <clipPath id="mscope">
              <circle cx={460} cy={170} r={128} />
            </clipPath>
            <g clipPath="url(#mscope)">
              {[0, 1, 2].map((i) => (
                <g key={i}>
                  <rect x={460 - r * 1.6 + i * r * 1.1} y={170 - r * 0.45} width={r * 1.05} height={r * 0.9} rx={r * 0.12} fill={P.emerald} fillOpacity={0.15} stroke={P.emerald} strokeWidth={2} />
                  <circle cx={460 - r * 1.1 + i * r * 1.1} cy={170} r={r * 0.14} fill={P.blue} fillOpacity={0.8} />
                </g>
              ))}
            </g>
            <Label x={460} y={326} P={P} size={13} color={P.muted}>
              পেঁয়াজের খোসার কোষ, {mag}x
            </Label>
          </g>
        );
      }}
    </AnimStage>
  );
}

export default function BioAnim2({ theme }) {
  return (
    <AnimList>
      <CellExplorer theme={theme} />
      <PlantTissue theme={theme} />
      <AnimalTissue theme={theme} />
      <Microscope theme={theme} />
    </AnimList>
  );
}
