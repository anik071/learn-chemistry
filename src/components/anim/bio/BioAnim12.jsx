import React, { useState } from 'react';
import { AnimStage, AnimList, Segmented, Slider, Readout } from '../kit.jsx';
import { FigureExplorer, fig } from './bkit.jsx';

const PAIR = { A: 'T', T: 'A', G: 'C', C: 'G' };
const SEQ = ['A', 'T', 'G', 'C', 'C', 'A', 'G', 'T', 'A', 'C'];

function DNA({ theme }) {
  const [mode, setMode] = useState('helix');
  return (
    <AnimStage
      theme={theme}
      resetKey={mode}
      staticT={mode === 'helix' ? 1 : 7}
      title={mode === 'helix' ? 'DNA: দ্বিসূত্রক সর্পিল (ডাবল হেলিক্স)' : 'DNA প্রতিলিপন: অর্ধ-রক্ষণশীল পদ্ধতি'}
      desc={
        mode === 'helix'
          ? 'Watson ও Crick (1953) DNA-র ডাবল হেলিক্স কাঠামো বর্ণনা করেন। দুটি পলিনিউক্লিওটাইড সূত্র বিপরীতমুখী (অ্যান্টিপ্যারালাল); বাইরের দণ্ড পর্যায়ক্রমে শর্করা (ডিঅক্সিরাইবোজ) ও ফসফেট, ভেতরে ক্ষারের জোড়া সিঁড়ির ধাপের মতো।'
          : 'হাইড্রোজেন বন্ধন ভেঙে সূত্র দুটি আলাদা হয়; কোষে ভাসমান নিউক্লিওটাইড থেকে A-এর সাথে T, T-এর সাথে A, G-এর সাথে C, C-এর সাথে G যুক্ত হয়ে প্রতিটি পুরোনো সূত্র নিজের পরিপূরক নতুন সূত্র তৈরি করে।'
      }
      takeaway={
        mode === 'helix'
          ? 'A=T (দুটি H-বন্ধন), G≡C (তিনটি H-বন্ধন)। A ও G পিউরিন, C ও T পাইরিমিডিন। এক পূর্ণ ঘূর্ণন 34 Å, তাতে 10টি নিউক্লিওটাইড, তাই পাশাপাশি দুটির দূরত্ব 3.4 Å।'
          : 'নতুন প্রতিটি DNA অণুতে অর্ধেক পুরোনো ও অর্ধেক নতুন সূত্র — তাই অর্ধ-রক্ষণশীল। এভাবেই বংশগতির তথ্য অবিকল পরের কোষে যায়।'
      }
      controls={<Segmented theme={theme} label="দেখাও" value={mode} onChange={setMode} options={[{ value: 'helix', label: 'গঠন' }, { value: 'rep', label: 'প্রতিলিপন' }]} />}
    >
      {(t, P) => {
        const C = { A: P.amber, T: P.emerald, G: P.rose, C: P.sky };
        if (mode === 'helix') {
          return (
            <g>
              {SEQ.map((b, i) => {
                const y = 30 + i * 28;
                const ph = t * 1.2 + i * 0.63;
                const w = 110 * Math.cos(ph);
                const x1 = 260 - w, x2 = 260 + w;
                const front = Math.sin(ph) > 0;
                return (
                  <g key={i} opacity={front ? 1 : 0.45}>
                    <line x1={x1} y1={y} x2={260} y2={y} stroke={C[b]} strokeWidth={6} />
                    <line x1={260} y1={y} x2={x2} y2={y} stroke={C[PAIR[b]]} strokeWidth={6} />
                    <circle cx={x1} cy={y} r={7} fill={P.ink} />
                    <circle cx={x2} cy={y} r={7} fill={P.ink} />
                    {Math.abs(w) > 40 && (
                      <>
                        <text x={(x1 + 260) / 2} y={y - 5} textAnchor="middle" fontSize={11} fontWeight={700} fill={P.ink}>{b}</text>
                        <text x={(x2 + 260) / 2} y={y - 5} textAnchor="middle" fontSize={11} fontWeight={700} fill={P.ink}>{PAIR[b]}</text>
                      </>
                    )}
                  </g>
                );
              })}
              <rect x={430} y={30} width={196} height={280} rx={16} fill={P.panel} stroke={P.line} />
              <text x={446} y={60} fontSize={13} fontWeight={700} fill={P.ink}>নিউক্লিওটাইড =</text>
              <text x={446} y={82} fontSize={12} fill={P.muted}>শর্করা + ফসফেট + ক্ষার</text>
              {[['A', 'এডিনিন'], ['T', 'থায়ামিন'], ['G', 'গুয়ানিন'], ['C', 'সাইটোসিন']].map(([b, n], i) => (
                <g key={b}>
                  <rect x={446} y={104 + i * 30} width={22} height={18} rx={4} fill={C[b]} />
                  <text x={476} y={118 + i * 30} fontSize={12.5} fill={P.ink}>{b} — {n}</text>
                </g>
              ))}
              <text x={446} y={250} fontSize={12} fill={P.ink}>RNA: এক সূত্র, শর্করা রাইবোজ,</text>
              <text x={446} y={270} fontSize={12} fill={P.ink}>T-এর বদলে ইউরাসিল (U)</text>
              <text x={446} y={296} fontSize={11} fill={P.muted}>● = শর্করা-ফসফেট দণ্ড</text>
            </g>
          );
        }
        const open = Math.min(1, t / 3);
        const fill = Math.max(0, Math.min(1, (t - 3) / 3));
        return (
          <g>
            {SEQ.map((b, i) => {
              const y = 30 + i * 28;
              const gap = open * (i < 10 ? 1 : 0);
              const lx = 250 - 20 - gap * 120, rx = 270 + 20 + gap * 120;
              const shown = fill * 10 > i;
              return (
                <g key={i}>
                  <rect x={lx - 26} y={y - 9} width={26} height={18} rx={3} fill={C[b]} />
                  <text x={lx - 13} y={y + 4} textAnchor="middle" fontSize={11} fontWeight={700} fill={P.white}>{b}</text>
                  <rect x={rx} y={y - 9} width={26} height={18} rx={3} fill={C[PAIR[b]]} />
                  <text x={rx + 13} y={y + 4} textAnchor="middle" fontSize={11} fontWeight={700} fill={P.white}>{PAIR[b]}</text>
                  {gap < 0.2 && <line x1={lx} y1={y} x2={rx} y2={y} stroke={P.muted} strokeDasharray="2 3" />}
                  {shown && (
                    <g>
                      <rect x={lx + 4} y={y - 9} width={26} height={18} rx={3} fill={C[PAIR[b]]} fillOpacity={0.55} stroke={C[PAIR[b]]} />
                      <text x={lx + 17} y={y + 4} textAnchor="middle" fontSize={11} fontWeight={700} fill={P.ink}>{PAIR[b]}</text>
                      <rect x={rx - 30} y={y - 9} width={26} height={18} rx={3} fill={C[b]} fillOpacity={0.55} stroke={C[b]} />
                      <text x={rx - 17} y={y + 4} textAnchor="middle" fontSize={11} fontWeight={700} fill={P.ink}>{b}</text>
                    </g>
                  )}
                </g>
              );
            })}
            <text x={100} y={326} textAnchor="middle" fontSize={11} fill={P.muted}>পুরোনো + নতুন</text>
            <text x={420} y={326} textAnchor="middle" fontSize={11} fill={P.muted}>নতুন + পুরোনো</text>
            <rect x={470} y={60} width={156} height={170} rx={14} fill={P.panel} stroke={P.line} />
            <text x={548} y={90} textAnchor="middle" fontSize={13} fontWeight={700} fill={P.ink}>{fill >= 1 ? 'দুটি অভিন্ন DNA' : open < 1 ? 'সূত্র খুলছে' : 'পরিপূরক জুড়ছে'}</text>
            <text x={486} y={124} fontSize={12} fill={P.ink}>গাঢ় = পুরোনো সূত্র</text>
            <text x={486} y={148} fontSize={12} fill={P.ink}>হালকা = নতুন সূত্র</text>
            <text x={486} y={186} fontSize={12} fill={P.ink}>A↔T · G↔C</text>
          </g>
        );
      }}
    </AnimStage>
  );
}

function SexDet({ theme }) {
  const [n, setN] = useState(20);
  return (
    <AnimStage
      theme={theme}
      resetKey={n}
      staticT={2}
      title="সন্তান ছেলে না মেয়ে — কে ঠিক করে?"
      desc="মানুষের দেহকোষে 23 জোড়া ক্রোমোজোম: 22 জোড়া অটোসোম (লিঙ্গ নির্ধারণে ভূমিকা নেই) ও 1 জোড়া সেক্স ক্রোমোজোম — নারী XX, পুরুষ XY (Y, X-এর চেয়ে কিছুটা ছোট)। মিয়োসিসে প্রতিটি ডিম্বাণু একটি X পায়; শুক্রাণুর অর্ধেক X, অর্ধেক Y বহন করে।"
      takeaway="X-বাহী শুক্রাণু নিষেক ঘটালে জাইগোট XX — কন্যা; Y-বাহী শুক্রাণু হলে XY — পুত্র। তাই সন্তানের লিঙ্গ নির্ধারণ করে বাবার শুক্রাণু; প্রতিবার সম্ভাবনা 50 : 50, মায়ের কোনো ভূমিকা নেই।"
      controls={<Slider label="কতজন শিশুর হিসাব" value={n} min={4} max={40} step={4} unit="" onChange={setN} />}
    >
      {(t, P) => {
        let seed = n * 7 + 3;
        const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
        const kids = Array.from({ length: n }).map(() => (rnd() < 0.5 ? 'XX' : 'XY'));
        const shown = Math.min(n, Math.floor(t * 6));
        const girls = kids.slice(0, shown).filter((k) => k === 'XX').length;
        return (
          <g>
            <text x={130} y={36} textAnchor="middle" fontSize={13} fontWeight={700} fill={P.ink}>পানেট বর্গ</text>
            <rect x={60} y={50} width={60} height={50} fill={P.faint} />
            <text x={90} y={80} textAnchor="middle" fontSize={11} fill={P.muted}>♀ \ ♂</text>
            {['X', 'Y'].map((s, i) => (
              <g key={s}>
                <rect x={120 + i * 80} y={50} width={80} height={50} fill={P.sky} fillOpacity={0.2} stroke={P.line} />
                <text x={160 + i * 80} y={82} textAnchor="middle" fontSize={16} fontWeight={700} fill={P.sky}>{s}</text>
              </g>
            ))}
            {[0, 1].map((r) => (
              <g key={r}>
                <rect x={60} y={100 + r * 60} width={60} height={60} fill={P.rose} fillOpacity={0.2} stroke={P.line} />
                <text x={90} y={136 + r * 60} textAnchor="middle" fontSize={16} fontWeight={700} fill={P.rose}>X</text>
                {['XX', 'XY'].map((g, i) => (
                  <g key={g}>
                    <rect x={120 + i * 80} y={100 + r * 60} width={80} height={60} fill={P.panel} stroke={P.line} />
                    <text x={160 + i * 80} y={130 + r * 60} textAnchor="middle" fontSize={16} fontWeight={700} fill={g === 'XX' ? P.rose : P.sky}>{g}</text>
                    <text x={160 + i * 80} y={148 + r * 60} textAnchor="middle" fontSize={11} fill={P.muted}>{g === 'XX' ? 'কন্যা' : 'পুত্র'}</text>
                  </g>
                ))}
              </g>
            ))}
            <text x={160} y={250} textAnchor="middle" fontSize={12} fill={P.ink}>কন্যা : পুত্র = 2 : 2 = 1 : 1</text>
            <text x={460} y={36} textAnchor="middle" fontSize={13} fontWeight={700} fill={P.ink}>{n} জন শিশু (দৈবভাবে)</text>
            {kids.slice(0, shown).map((k, i) => {
              const cx = 340 + (i % 8) * 32, cy = 64 + Math.floor(i / 8) * 40;
              return (
                <g key={i}>
                  <circle cx={cx} cy={cy} r={12} fill={k === 'XX' ? P.rose : P.sky} fillOpacity={0.8} />
                  <text x={cx} y={cy + 4} textAnchor="middle" fontSize={9} fontWeight={700} fill={P.white}>{k}</text>
                </g>
              );
            })}
            <text x={460} y={290} textAnchor="middle" fontSize={13} fill={P.ink}>কন্যা {girls} · পুত্র {shown - girls}</text>
            <text x={460} y={312} textAnchor="middle" fontSize={11} fill={P.muted}>ছোট দলে অনুপাত হুবহু 1:1 হয় না — এটা সম্ভাবনা</text>
          </g>
        );
      }}
    </AnimStage>
  );
}

const MOM = { n: ['X', 'X'], c: ['X', "X'"], a: ["X'", "X'"] };
const DAD = { n: ['X', 'Y'], a: ["X'", 'Y'] };
const label = (a, b) => {
  const g = [a, b].sort().join('');
  const hasY = g.includes('Y');
  const k = (g.match(/'/g) || []).length;
  if (hasY) return k ? ['অসুস্থ ছেলে', 'rose'] : ['সুস্থ ছেলে', 'emerald'];
  return k === 2 ? ['অসুস্থ মেয়ে', 'rose'] : k === 1 ? ['বাহক মেয়ে', 'amber'] : ['সুস্থ মেয়ে', 'emerald'];
};

function ColorBlind({ theme }) {
  const [m, setM] = useState('c');
  const [d, setD] = useState('a');
  const cells = MOM[m].flatMap((x) => DAD[d].map((y) => [x, y]));
  const tally = {};
  cells.forEach(([x, y]) => {
    const [l] = label(x, y);
    tally[l] = (tally[l] || 0) + 1;
  });
  return (
    <AnimStage
      theme={theme}
      resetKey={m + d}
      staticT={1}
      title="লিঙ্গ-সংযুক্ত রোগ: বর্ণান্ধতার পানেট বর্গ"
      desc="বর্ণান্ধতায় চোখের রং-শনাক্তকারী পিগমেন্টের অভাব থাকে; এক পিগমেন্ট না থাকলে লাল-সবুজ আলাদা করতে পারে না। জিনটি X ক্রোমোজোমে (X′ = ত্রুটিপূর্ণ)। ছেলের X মাত্র একটি, তাই একটি X′ পেলেই অসুস্থ; মেয়ের দুটিই X′ হলে তবে অসুস্থ, একটি হলে বাহক।"
      takeaway={`সম্ভাব্য অনুপাত: ${Object.entries(tally).map(([k, v]) => `${k} ${v}/4`).join(' · ')} — প্রতিটি ঘর 25% সম্ভাবনা, নিশ্চয়তা নয়। পুরুষে প্রায় প্রতি 10 জনে 1 জন বর্ণান্ধ, নারীতে খুব কম।`}
      controls={
        <>
          <Segmented theme={theme} label="মা" value={m} onChange={setM} options={[{ value: 'n', label: 'সুস্থ XX' }, { value: 'c', label: "বাহক XX′" }, { value: 'a', label: "অসুস্থ X′X′" }]} />
          <Segmented theme={theme} label="বাবা" value={d} onChange={setD} options={[{ value: 'n', label: 'সুস্থ XY' }, { value: 'a', label: "অসুস্থ X′Y" }]} />
        </>
      }
    >
      {(t, P) => (
        <g>
          <rect x={120} y={30} width={80} height={50} fill={P.faint} />
          <text x={160} y={60} textAnchor="middle" fontSize={11} fill={P.muted}>মা \ বাবা</text>
          {DAD[d].map((s, i) => (
            <g key={i}>
              <rect x={200 + i * 120} y={30} width={120} height={50} fill={P.sky} fillOpacity={0.2} stroke={P.line} />
              <text x={260 + i * 120} y={62} textAnchor="middle" fontSize={18} fontWeight={700} fill={s.includes("'") ? P.rose : P.sky}>{s.replace("'", '′')}</text>
            </g>
          ))}
          {MOM[m].map((s, r) => (
            <g key={r}>
              <rect x={120} y={80 + r * 110} width={80} height={110} fill={P.rose} fillOpacity={0.15} stroke={P.line} />
              <text x={160} y={142 + r * 110} textAnchor="middle" fontSize={18} fontWeight={700} fill={s.includes("'") ? P.rose : P.ink}>{s.replace("'", '′')}</text>
              {DAD[d].map((y, i) => {
                const [l, tone] = label(s, y);
                const pop = Math.min(1, Math.max(0, t * 2 - (r * 2 + i) * 0.3));
                return (
                  <g key={i} opacity={pop}>
                    <rect x={200 + i * 120} y={80 + r * 110} width={120} height={110} fill={P[tone]} fillOpacity={0.15} stroke={P.line} />
                    <text x={260 + i * 120} y={128 + r * 110} textAnchor="middle" fontSize={18} fontWeight={700} fill={P.ink}>{(s + y).replace(/'/g, '′')}</text>
                    <text x={260 + i * 120} y={154 + r * 110} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={P[tone]}>{l}</text>
                  </g>
                );
              })}
            </g>
          ))}
          <g>
            <image href={fig('272-297')} x={490} y={60} width={140} height={140} preserveAspectRatio="xMidYMid meet" />
            <text x={560} y={218} textAnchor="middle" fontSize={11} fill={P.muted}>ইশিহারা প্লেট (পাঠ্যবই)</text>
            <text x={560} y={234} textAnchor="middle" fontSize={11} fill={P.muted}>বর্ণান্ধ চোখে সংখ্যা মিলিয়ে যায়</text>
          </g>
        </g>
      )}
    </AnimStage>
  );
}

function Selection({ theme }) {
  const [env, setEnv] = useState('green');
  const [gen, setGen] = useState(0);
  const start = 0.2;
  const s = 0.35;
  let p = env === 'green' ? start : 1 - start;
  for (let g = 0; g < gen; g++) {
    const wG = env === 'green' ? 1 : 1 - s;
    const wB = env === 'green' ? 1 - s : 1;
    p = (p * wG) / (p * wG + (1 - p) * wB);
  }
  const greenFrac = env === 'green' ? p : p;
  return (
    <AnimStage
      theme={theme}
      resetKey={env + gen}
      staticT={1}
      title="প্রাকৃতিক নির্বাচন: পরিবেশের সাথে মানানসইরা টিকে যায়"
      desc="ডারউইনের মতবাদ (1859, Origin of Species): (১) অত্যধিক হারে বংশবৃদ্ধি, (২) সীমিত খাদ্য ও বাসস্থান, (৩) অস্তিত্বের জন্য সংগ্রাম, (৪) প্রকরণ — কোনো দুটি জীব হুবহু এক নয়, (৫) প্রাকৃতিক নির্বাচন — অনুকূল প্রকরণের জীব বেশি টিকে থাকে ও বংশবিস্তার করে, (৬) নতুন প্রজাতির উৎপত্তি।"
      takeaway="সবুজ পাতায় সবুজ পোকা পাখির চোখ এড়িয়ে যায়, বাদামি পোকা ধরা পড়ে — প্রজন্মে প্রজন্মে সবুজের অনুপাত (অ্যালিল ফ্রিকোয়েন্সি) বাড়ে। আধুনিক সংজ্ঞায় জৈব অভিব্যক্তি = প্রজন্ম থেকে প্রজন্মে অ্যালিল ফ্রিকোয়েন্সির পরিবর্তন।"
      controls={
        <>
          <Segmented theme={theme} label="পরিবেশ" value={env} onChange={(v) => { setEnv(v); setGen(0); }} options={[{ value: 'green', label: 'সবুজ পাতা' }, { value: 'brown', label: 'শুকনো বাকল' }]} />
          <Slider label="প্রজন্ম" value={gen} min={0} max={12} step={1} unit="" onChange={setGen} />
        </>
      }
      readouts={
        <>
          <Readout label="সবুজ পোকা" value={`${Math.round(greenFrac * 100)}%`} tone="emerald" />
          <Readout label="বাদামি পোকা" value={`${Math.round((1 - greenFrac) * 100)}%`} tone="amber" />
        </>
      }
    >
      {(t, P) => {
        const N = 40;
        const nG = Math.round(greenFrac * N);
        let seed = 11;
        const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
        const bugs = Array.from({ length: N }).map((_, i) => ({ x: 30 + rnd() * 380, y: 30 + rnd() * 270, g: i < nG }));
        const bg = env === 'green' ? P.lime : P.orange;
        const target = bugs.find((b) => (env === 'green' ? !b.g : b.g));
        const f = ((t * 0.4) % 1 + 1) % 1;
        return (
          <g>
            <rect x={10} y={10} width={420} height={310} rx={16} fill={bg} fillOpacity={0.35} />
            {bugs.map((b, i) => (
              <g key={i} transform={`translate(${b.x} ${b.y})`}>
                <ellipse cx={0} cy={0} rx={10} ry={6} fill={b.g ? P.emerald : '#8a5a2b'} />
                <line x1={-6} y1={-6} x2={-10} y2={-11} stroke={P.ink} strokeWidth={1} />
                <line x1={6} y1={-6} x2={10} y2={-11} stroke={P.ink} strokeWidth={1} />
              </g>
            ))}
            {target && (
              <g transform={`translate(${460 - (460 - target.x) * f} ${40 + (target.y - 40) * f})`}>
                <path d="M0 0 l-18 -8 l6 8 l-6 8 Z" fill={P.ink} />
                <circle cx={4} cy={-2} r={7} fill={P.ink} />
                <path d="M10 -2 l8 2 l-8 2 Z" fill={P.amber} />
              </g>
            )}
            <rect x={450} y={60} width={176} height={240} rx={16} fill={P.panel} stroke={P.line} />
            <text x={538} y={88} textAnchor="middle" fontSize={13} fontWeight={700} fill={P.ink}>প্রজন্ম {gen}</text>
            <rect x={470} y={110} width={136} height={24} rx={6} fill={P.faint} />
            <rect x={470} y={110} width={136 * greenFrac} height={24} rx={6} fill={P.emerald} />
            <text x={538} y={156} textAnchor="middle" fontSize={11.5} fill={P.muted}>সবুজের অনুপাত</text>
            <text x={466} y={196} fontSize={11.5} fill={P.ink}>অনুকূল প্রকরণ →</text>
            <text x={466} y={216} fontSize={11.5} fill={P.ink}>বেশি টিকে থাকা →</text>
            <text x={466} y={236} fontSize={11.5} fill={P.ink}>বেশি বংশবিস্তার →</text>
            <text x={466} y={256} fontSize={11.5} fill={P.emerald} fontWeight={700}>বৈশিষ্ট্য ছড়িয়ে পড়ে</text>
          </g>
        );
      }}
    </AnimStage>
  );
}

function Book12({ theme }) {
  return (
    <FigureExplorer
      theme={theme}
      parts={[
        { id: 'chromo', name: 'নিউক্লিয়াস → ক্রোমোজোম → DNA', src: fig('261-282'), desc: 'নিউক্লিয়াসের ভেতরে ক্রোমাটিন সুতা; প্রতিটি ক্রোমোজোম DNA অণু ও হিস্টোন প্রোটিন প্যাঁচিয়ে তৈরি।' },
        { id: 'dna', name: 'DNA-র গঠন', src: fig('262-284'), desc: 'দুই সূত্রের মই — পাশের দণ্ড শর্করা (S) ও ফসফেট (P), ধাপগুলো ক্ষারের জোড়া: A–T ও G–C; পুরোটা প্যাঁচিয়ে ডাবল হেলিক্স।' },
        { id: 'model', name: 'DNA মডেল তৈরি', src: fig('264-286'), desc: 'স্ট্র, তার ও রঙিন কাগজ দিয়ে মই বানিয়ে প্যাঁচালে ডাবল হেলিক্সের মডেল — পাঠ্যবইয়ের একক কাজ।' },
        { id: 'rna', name: 'RNA', src: fig('266-287'), desc: 'এক সূত্রের নিউক্লিক এসিড; থায়ামিনের বদলে ইউরাসিল (U), শর্করা রাইবোজ।' },
        { id: 'rep', name: 'DNA অনুলিপন', src: fig('269-290'), desc: 'দুই সূত্র খুলে যায়, প্রতিটি সূত্রের পাশে পরিপূরক নতুন সূত্র তৈরি হয় — অর্ধ-রক্ষণশীল পদ্ধতি।' },
        { id: 'mendel', name: 'মেন্ডেলের পরীক্ষা', src: fig('268-288'), desc: 'খাঁটি লম্বা (TT) × খাঁটি খাটো (tt) মটরগাছ → F1 সবই লম্বা (Tt) → F2-এ লম্বা : খাটো = 3 : 1।' },
        { id: 'karyo', name: 'মানুষের 23 জোড়া ক্রোমোজোম', src: fig('270-291'), desc: '22 জোড়া অটোসোম + 1 জোড়া সেক্স ক্রোমোজোম: মেয়েদের XX, ছেলেদের XY।' },
        { id: 'sex', name: 'লিঙ্গ নির্ধারণ', src: fig('271-294'), desc: 'বাবার শুক্রাণু X বা Y, মায়ের ডিম্বাণু সবসময় X; X + X = মেয়ে, X + Y = ছেলে।' },
        { id: 'finger', name: 'DNA ফিঙ্গারপ্রিন্টিং', src: fig('270-292'), desc: 'অপরাধস্থলের (Crime Scene) নমুনার DNA ব্যান্ডের নকশা সন্দেহভাজনদের নকশার সাথে মিলিয়ে দেখা হয় — যার সাথে হুবহু মেলে, অপরাধস্থলে তার উপস্থিতির প্রমাণ মেলে।' },
        { id: 'thal', name: 'থ্যালাসেমিয়ার উত্তরাধিকার', src: fig('274-300'), desc: 'বাহক বাবা ও বাহক মায়ের সন্তান: 25% সুস্থ, 50% বাহক, 25% থ্যালাসেমিয়া রোগী।' },
        { id: 'tree', name: 'জৈব অভিব্যক্তির বৃক্ষ', src: fig('277-301'), desc: 'একই আদি পূর্বপুরুষ থেকে শাখা-প্রশাখায় বিভিন্ন জীবগোষ্ঠীর উৎপত্তি।' },
        { id: 'select', name: 'প্রাকৃতিক নির্বাচন', src: fig('280-302'), desc: 'পাখি সহজে চোখে পড়ে এমন পোকা খেয়ে ফেলে; পরিবেশের সাথে মেলে এমন রঙের পোকা বেঁচে থেকে বংশবৃদ্ধি করে।' },
      ]}
      chipLabel="চিত্র বাছাই করো"
      title="পাঠ্যবইয়ের চিত্রে বংশগতি ও অভিব্যক্তি"
      desc="ক্রোমোজোম থেকে DNA, মেন্ডেলের পরীক্ষা, লিঙ্গ নির্ধারণ, DNA টেস্ট ও বিবর্তন — বইয়ের আসল চিত্র।"
    />
  );
}

export default function BioAnim12({ theme }) {
  return (
    <AnimList>
      <Book12 theme={theme} />
      <DNA theme={theme} />
      <SexDet theme={theme} />
      <ColorBlind theme={theme} />
      <Selection theme={theme} />
    </AnimList>
  );
}
