import React, { useState } from 'react';
import { AnimStage, AnimList, Segmented, Slider, Label, Readout, seg, easeInOut, lerp } from '../kit.jsx';
import { Chips, FigureExplorer, fig } from './bkit.jsx';

const STAGES = [
  { id: 'inter', name: 'ইন্টারফেজ', desc: 'বিভাজনের প্রস্তুতি: DNA অনুলিপি হয়ে প্রতিটি ক্রোমোজোম দুটি ক্রোমাটিডের হয়; ক্রোমোজোম সূক্ষ্ম সুতার মতো ক্রোমাটিন জালিকা হিসেবে থাকে — আলাদা করে দেখা যায় না।' },
  { id: 'pro', name: 'প্রোফেজ', desc: 'প্রথম পর্যায়। নিউক্লিয়াস আকারে বড় হয়; ক্রোমোজোম সংকুচিত হয়ে মোটা ও খাটো হয়, অণুবীক্ষণে দেখা যায়। সেন্ট্রোমিয়ার ছাড়া প্রতিটি ক্রোমোজোম লম্বালম্বি দুই ক্রোমাটিডে বিভক্ত। ক্রোমোজোম জট পাকানো থাকায় গোনা যায় না।' },
  { id: 'prometa', name: 'প্রো-মেটাফেজ', desc: 'দুই মেরুবিশিষ্ট স্পিন্ডল যন্ত্র তৈরি হয় (মাইক্রোটিউবিউল তন্তু); মেরুর মাঝের স্থান ইকুয়েটর। সেন্ট্রোমিয়ার আকর্ষণ তন্তুর (ক্রোমোসোমাল তন্তু) সাথে যুক্ত হয়; নিউক্লিয়ার পর্দা ও নিউক্লিওলাস বিলুপ্ত হতে থাকে। প্রাণিকোষে সেন্ট্রিওল দুই মেরুতে গিয়ে অ্যাস্টার-রে তৈরি করে।' },
  { id: 'meta', name: 'মেটাফেজ', desc: 'সব ক্রোমোজোম বিষুবীয় অঞ্চলে সাজানো; সেন্ট্রোমিয়ার ইকুয়েটরে, বাহু মেরুমুখী। ক্রোমোজোম সর্বাধিক মোটা ও খাটো — গোনার জন্য সেরা সময়। শেষ দিকে সেন্ট্রোমিয়ারের বিভাজন শুরু; নিউক্লিয়ার পর্দা ও নিউক্লিওলাস সম্পূর্ণ বিলুপ্ত।' },
  { id: 'ana', name: 'অ্যানাফেজ', desc: 'সেন্ট্রোমিয়ার দুই ভাগ হয়ে ক্রোমাটিড আলাদা — প্রতিটি এখন অপত্য ক্রোমোজোম। অর্ধেক এক মেরুতে, অর্ধেক অন্য মেরুতে যায়; সেন্ট্রোমিয়ার আগে, বাহু পেছনে — ফলে V, L, J বা I আকৃতি।' },
  { id: 'telo', name: 'টেলোফেজ', desc: 'শেষ পর্যায় — প্রোফেজের উল্টো। ক্রোমোজোম সরু-লম্বা হয়ে নিউক্লিয়ার রেটিকুলাম গঠন করে, নিউক্লিওলাস ও নিউক্লিয়ার পর্দা ফিরে আসে; দুই মেরুতে দুটি অপত্য নিউক্লিয়াস। স্পিন্ডল ভেঙে যায়।' },
  { id: 'cyto', name: 'সাইটোকাইনেসিস', desc: 'সাইটোপ্লাজমের বিভাজন। উদ্ভিদকোষে মাঝখানে কোষপ্লেট তৈরি হয়ে প্রাচীর গড়ে; প্রাণিকোষে কোষঝিল্লি মাঝখান থেকে খাঁজ কেটে ভেতরে ঢুকে দুটি কোষ আলাদা করে। ফল: মাতৃকোষের সমান ক্রোমোজোমবিশিষ্ট দুটি অপত্য কোষ।' },
];

// one chromosome drawn as a pair of chromatids joined at centromere
function Chromo({ x, y, len, angle = 0, color, split = 0, thick = 6, single = false, P }) {
  const r = (angle * Math.PI) / 180;
  const dx = Math.cos(r) * len;
  const dy = Math.sin(r) * len;
  const ox = -Math.sin(r) * (single ? 0 : 4 + split);
  const oy = Math.cos(r) * (single ? 0 : 4 + split);
  return (
    <g strokeLinecap="round">
      <line x1={x - dx + ox} y1={y - dy + oy} x2={x + dx + ox} y2={y + dy + oy} stroke={color} strokeWidth={thick} />
      {!single && <line x1={x - dx - ox} y1={y - dy - oy} x2={x + dx - ox} y2={y + dy - oy} stroke={color} strokeWidth={thick} />}
      <circle cx={x} cy={y} r={thick / 1.6} fill={P.ink} />
    </g>
  );
}

function Mitosis({ theme }) {
  const [pin, setPin] = useState(null);
  const [cell, setCell] = useState('animal');
  const PER = 2.6;
  const info = (t) => (pin != null ? pin : Math.floor(t / PER) % STAGES.length);
  return (
    <AnimStage
      theme={theme}
      resetKey={`${pin}-${cell}`}
      staticT={3 * PER + 1.5}
      title="মাইটোসিস: একটি মাতৃকোষ → সমান ক্রোমোজোমের দুটি অপত্য কোষ"
      desc="এখানে মাতৃকোষে 4টি ক্রোমোজোম (2n = 4, দুই রঙের দুই জোড়া)। পর্যায়গুলো নিজে থেকে চলছে; কোনো পর্যায় বাছাই করলে সেখানে থেমে থাকবে। প্রথমে নিউক্লিয়াসের বিভাজন (ক্যারিওকাইনেসিস), তারপর সাইটোপ্লাজমের (সাইটোকাইনেসিস)।"
      takeaway={null}
      controls={
        <>
          <Chips items={[{ id: 'auto', name: 'নিজে চলুক' }, ...STAGES.map((s, i) => ({ id: String(i), name: s.name }))]} value={pin == null ? 'auto' : String(pin)} onChange={(v) => setPin(v === 'auto' ? null : +v)} label="পর্যায়" />
          <Segmented theme={theme} label="কোষ" value={cell} onChange={setCell} options={[{ value: 'animal', label: 'প্রাণিকোষ' }, { value: 'plant', label: 'উদ্ভিদকোষ' }]} />
        </>
      }
    >
      {(t, P) => {
        const i = info(t);
        const k = pin != null ? 1 : easeInOut(seg(t % PER, 0, PER * 0.6));
        const st = STAGES[i].id;
        const cx = 210;
        const cy = 172;
        const cols = [P.rose, P.rose, P.sky, P.sky];
        const lens = [26, 18, 26, 18];
        const plant = cell === 'plant';
        // positions per stage
        const scattered = [
          [cx - 30, cy - 20, 30],
          [cx + 28, cy - 18, -50],
          [cx - 20, cy + 26, -10],
          [cx + 24, cy + 22, 70],
        ];
        const meta = [0, 1, 2, 3].map((j) => [cx, cy - 66 + j * 44, 0]);
        let body;
        const pinch = st === 'cyto' ? (pin != null ? 1 : k) : 0;
        const cellShape = plant ? (
          <g>
            <rect x={cx - 150} y={cy - 120} width={300} height={240} rx={10} fill={P.emerald} fillOpacity={0.07} stroke={P.lime} strokeWidth={6} />
            {st === 'cyto' && <rect x={cx - 3} y={cy - 120 + 120 * (1 - pinch)} width={6} height={240 * pinch} fill={P.lime} />}
            {st === 'telo' && <line x1={cx} y1={cy - 40} x2={cx} y2={cy + 40} stroke={P.lime} strokeWidth={3} strokeDasharray="3 4" />}
          </g>
        ) : (
          <path
            d={`M${cx - 150} ${cy} C ${cx - 150} ${cy - 130}, ${cx - 20} ${cy - 120 + 60 * pinch}, ${cx} ${cy - 118 + 100 * pinch} C ${cx + 20} ${cy - 120 + 60 * pinch}, ${cx + 150} ${cy - 130}, ${cx + 150} ${cy} C ${cx + 150} ${cy + 130}, ${cx + 20} ${cy + 120 - 60 * pinch}, ${cx} ${cy + 118 - 100 * pinch} C ${cx - 20} ${cy + 120 - 60 * pinch}, ${cx - 150} ${cy + 130}, ${cx - 150} ${cy} Z`}
            fill={P.emerald}
            fillOpacity={0.08}
            stroke={P.emerald}
            strokeWidth={2.5}
          />
        );
        const spindle = (op) => (
          <g opacity={op}>
            {[-90, -60, -30, 0, 30, 60, 90].map((d) => (
              <path key={d} d={`M${cx - 130} ${cy} Q${cx} ${cy + d * 1.1} ${cx + 130} ${cy}`} fill="none" stroke={P.muted} strokeWidth={1} />
            ))}
            {!plant &&
              [cx - 130, cx + 130].map((x) => (
                <g key={x}>
                  {Array.from({ length: 10 }, (_, a) => (
                    <line key={a} x1={x} y1={cy} x2={x + 18 * Math.cos((a / 10) * 6.28)} y2={cy + 18 * Math.sin((a / 10) * 6.28)} stroke={P.amber} strokeWidth={1.2} />
                  ))}
                  <rect x={x - 4} y={cy - 4} width={8} height={8} fill={P.amber} />
                </g>
              ))}
          </g>
        );
        if (st === 'inter') {
          body = (
            <g>
              <circle cx={cx} cy={cy} r={58} fill={P.blue} fillOpacity={0.12} stroke={P.blue} strokeWidth={2} />
              <circle cx={cx + 18} cy={cy - 14} r={12} fill={P.blue} fillOpacity={0.6} />
              {Array.from({ length: 6 }, (_, j) => (
                <path key={j} d={`M${cx - 45 + j * 12} ${cy - 30} q12 20 -4 40 t8 30`} fill="none" stroke={cols[j % 4]} strokeWidth={1.4} opacity={0.8} />
              ))}
            </g>
          );
        } else if (st === 'pro') {
          body = (
            <g>
              <circle cx={cx} cy={cy} r={70} fill={P.blue} fillOpacity={0.1} stroke={P.blue} strokeWidth={2} />
              <circle cx={cx + 30} cy={cy - 40} r={10} fill={P.blue} fillOpacity={0.5 * (1 - k)} />
              {scattered.map(([x, y, a], j) => (
                <Chromo key={j} P={P} x={x} y={y} angle={a} len={lerp(lens[j] * 1.6, lens[j], k)} thick={lerp(2, 6, k)} color={cols[j]} />
              ))}
            </g>
          );
        } else if (st === 'prometa' || st === 'meta') {
          const kk = st === 'meta' ? 1 : k;
          body = (
            <g>
              <circle cx={cx} cy={cy} r={70} fill="none" stroke={P.blue} strokeWidth={2} strokeDasharray="4 6" opacity={st === 'meta' ? 0 : 1 - k} />
              {spindle(st === 'meta' ? 1 : k)}
              {scattered.map(([x, y, a], j) => (
                <Chromo key={j} P={P} x={lerp(x, meta[j][0], kk)} y={lerp(y, meta[j][1], kk)} angle={lerp(a, 0, kk)} len={lens[j]} color={cols[j]} />
              ))}
              {st === 'meta' && (
                <line x1={cx} y1={cy - 100} x2={cx} y2={cy + 100} stroke={P.amber} strokeDasharray="6 5" strokeWidth={1.5} />
              )}
            </g>
          );
        } else if (st === 'ana') {
          body = (
            <g>
              {spindle(1)}
              {meta.map(([, y], j) =>
                [-1, 1].map((sgn) => {
                  const xx = cx + sgn * lerp(4, 95, k);
                  return (
                    <g key={`${j}${sgn}`}>
                      <path d={`M${xx} ${y} q${-sgn * 22} -14 ${-sgn * 34} -${lens[j]} M${xx} ${y} q${-sgn * 22} 14 ${-sgn * 34} ${lens[j]}`} fill="none" stroke={cols[j]} strokeWidth={6} strokeLinecap="round" />
                      <circle cx={xx} cy={y} r={3.8} fill={P.ink} />
                    </g>
                  );
                })
              )}
            </g>
          );
        } else {
          const two = [cx - 95, cx + 95];
          body = (
            <g>
              {two.map((x) => (
                <g key={x}>
                  <circle cx={x} cy={cy} r={lerp(20, 44, st === 'cyto' ? 1 : k)} fill={P.blue} fillOpacity={0.1} stroke={P.blue} strokeWidth={2} />
                  {[0, 1, 2, 3].map((j) => (
                    <path key={j} d={`M${x - 20 + j * 12} ${cy - 18} q8 ${12 + j * 2} -2 ${36}`} fill="none" stroke={cols[j]} strokeWidth={lerp(5, 1.5, st === 'cyto' ? 1 : k)} />
                  ))}
                  <circle cx={x + 14} cy={cy - 14} r={7} fill={P.blue} fillOpacity={st === 'cyto' ? 0.6 : 0.6 * k} />
                </g>
              ))}
            </g>
          );
        }
        return (
          <g>
            {cellShape}
            {body}
            <rect x={392} y={20} width={234} height={300} rx={16} fill={P.panel} stroke={P.line} />
            <Label x={509} y={48} P={P} size={12} color={P.muted}>
              পর্যায় {i + 1}/{STAGES.length}
            </Label>
            <Label x={509} y={76} P={P} size={18} weight={700} color={P.emerald}>
              {STAGES[i].name}
            </Label>
            <foreignObject x={404} y={90} width={212} height={226}>
              <div xmlns="http://www.w3.org/1999/xhtml" style={{ fontSize: 13, lineHeight: 1.55, color: P.ink }}>
                {STAGES[i].desc}
              </div>
            </foreignObject>
          </g>
        );
      }}
    </AnimStage>
  );
}

function MitoMeio({ theme }) {
  const [mode, setMode] = useState('compare');
  const [n2, setN2] = useState(4);
  return (
    <AnimStage
      theme={theme}
      resetKey={`${mode}-${n2}`}
      staticT={4}
      title={mode === 'compare' ? 'মাইটোসিস বনাম মিয়োসিস: কয়টি কোষ, কত ক্রোমোজোম?' : 'মিয়োসিস না হলে কী হতো?'}
      desc={mode === 'compare' ? 'মাইটোসিসে নিউক্লিয়াস একবার বিভাজিত হয় — দুটি কোষ, ক্রোমোজোম সমান (সমীকরণিক বিভাজন)। মিয়োসিসে নিউক্লিয়াস দুবার বিভাজিত হয় — চারটি কোষ, ক্রোমোজোম অর্ধেক (হ্রাসমূলক বিভাজন)।' : 'জনন কোষে ক্রোমোজোম অর্ধেক না হলে প্রতি প্রজন্মে জাইগোটে ক্রোমোজোম দ্বিগুণ হতো। মিয়োসিস থাকায় হ্যাপ্লয়েড (n) গ্যামেট মিলে আবার ডিপ্লয়েড (2n) জাইগোট হয় — সংখ্যা বংশপরম্পরায় স্থির থাকে।'}
      takeaway={mode === 'compare' ? `2n = ${n2} হলে মাইটোসিসে 2টি কোষ × ${n2}টি ক্রোমোজোম; মিয়োসিসে 4টি কোষ × ${n2 / 2}টি ক্রোমোজোম। মানুষের দেহকোষে 2n = 46, গ্যামেটে n = 23।` : `মিয়োসিস ছাড়া: ${n2} → ${n2 * 2} → ${n2 * 4} → ${n2 * 8}… মিয়োসিস থাকলে: ${n2} → গ্যামেট ${n2 / 2} + ${n2 / 2} → জাইগোট ${n2}।`}
      controls={
        <>
          <Segmented theme={theme} label="দেখাও" value={mode} onChange={setMode} options={[{ value: 'compare', label: 'তুলনা' }, { value: 'why', label: 'মিয়োসিস কেন' }]} />
          <Slider label="দেহকোষে ক্রোমোজোম (2n)" value={n2} min={2} max={8} step={2} onChange={setN2} />
        </>
      }
      readouts={<Readout label="গ্যামেটে (n)" value={n2 / 2} />}
    >
      {(t, P) => {
        const dots = (x, y, n, r = 26, color = P.rose) => (
          <g>
            <circle cx={x} cy={y} r={r} fill={P.emerald} fillOpacity={0.1} stroke={P.emerald} strokeWidth={2} />
            {Array.from({ length: n }, (_, j) => {
              const a = (j / n) * Math.PI * 2;
              return <rect key={j} x={x + (r * 0.5) * Math.cos(a) - 2.5} y={y + (r * 0.5) * Math.sin(a) - 7} width={5} height={14} rx={2.5} fill={j % 2 ? P.sky : color} />;
            })}
            <Label x={x} y={y + r + 15} P={P} size={12} weight={700}>{n}</Label>
          </g>
        );
        if (mode === 'compare') {
          const k1 = easeInOut(seg(t, 0.5, 1.8));
          const k2 = easeInOut(seg(t, 2, 3.3));
          return (
            <g>
              <Label x={160} y={30} P={P} size={15} weight={700} color={P.emerald}>মাইটোসিস (দেহকোষ)</Label>
              <Label x={470} y={30} P={P} size={15} weight={700} color={P.amber}>মিয়োসিস (জনন মাতৃকোষ)</Label>
              <line x1={320} y1={20} x2={320} y2={330} stroke={P.line} />
              {dots(160, 80, n2)}
              {[-1, 1].map((s) => (
                <g key={s} opacity={k1}>
                  <line x1={160} y1={110} x2={160 + s * 70 * k1} y2={190} stroke={P.muted} />
                  {dots(160 + s * 70, 220, n2)}
                </g>
              ))}
              {dots(470, 80, n2, 26, P.amber)}
              {[-1, 1].map((s) => (
                <g key={s} opacity={k1}>
                  <line x1={470} y1={110} x2={470 + s * 70} y2={160} stroke={P.muted} />
                  {dots(470 + s * 70, 180, n2 / 2, 20, P.amber)}
                  {[-1, 1].map((s2) => (
                    <g key={s2} opacity={k2}>
                      <line x1={470 + s * 70} y1={205} x2={470 + s * 70 + s2 * 32} y2={250} stroke={P.muted} />
                      {dots(470 + s * 70 + s2 * 32, 270, n2 / 2, 16, P.amber)}
                    </g>
                  ))}
                </g>
              ))}
              <Label x={470} y={168} P={P} size={11} color={P.muted} anchor="middle">মিয়োসিস-১ (হ্রাসমূলক)</Label>
              <Label x={470} y={325} P={P} size={11} color={P.muted}>মিয়োসিস-২ (সমবিভাজন)</Label>
              <Label x={160} y={290} P={P} size={13} weight={700}>2টি কোষ, সংখ্যা সমান</Label>
            </g>
          );
        }
        const gen = Math.min(3, Math.floor(t / 1.2));
        return (
          <g>
            <Label x={160} y={30} P={P} size={15} weight={700} color={P.rose}>মিয়োসিস না থাকলে</Label>
            <Label x={480} y={30} P={P} size={15} weight={700} color={P.emerald}>মিয়োসিস থাকলে</Label>
            <line x1={320} y1={20} x2={320} y2={330} stroke={P.line} />
            {[0, 1, 2, 3].map((g) => (
              <g key={g} opacity={g <= gen ? 1 : 0.15}>
                <Label x={40} y={80 + g * 70} P={P} size={12} color={P.muted} anchor="start">প্রজন্ম {g + 1}</Label>
                {dots(200, 75 + g * 70, Math.min(48, n2 * 2 ** g), 24)}
                <Label x={260} y={80 + g * 70} P={P} size={14} weight={700} color={P.rose} anchor="start">{n2 * 2 ** g}</Label>
                <Label x={400} y={80 + g * 70} P={P} size={12} color={P.muted} anchor="middle">n + n</Label>
                {dots(500, 75 + g * 70, n2, 24, P.emerald)}
              </g>
            ))}
          </g>
        );
      }}
    </AnimStage>
  );
}

function Shapes({ theme }) {
  const [pos, setPos] = useState(50);
  const name = pos >= 45 ? 'মেটাসেন্ট্রিক (V)' : pos >= 25 ? 'সাবমেটাসেন্ট্রিক (L)' : pos >= 8 ? 'অ্যাক্রোসেন্ট্রিক (J)' : 'টেলোসেন্ট্রিক (I)';
  return (
    <AnimStage
      theme={theme}
      resetKey={pos}
      staticT={2}
      title="সেন্ট্রোমিয়ারের অবস্থান ক্রোমোজোমের আকৃতি ঠিক করে"
      desc="অ্যানাফেজে অপত্য ক্রোমোজোম মেরুর দিকে যাওয়ার সময় সেন্ট্রোমিয়ার আগে থাকে, বাহু পেছনে ঝুলে পড়ে। সেন্ট্রোমিয়ার ক্রোমোজোমের কোথায় আছে তা স্লাইডারে বদলাও।"
      takeaway={`${name}: মাঝখানে হলে V, একটু পাশে হলে L, প্রান্তের কাছে হলে J, একেবারে প্রান্তে হলে I আকৃতি।`}
      controls={<Slider label="সেন্ট্রোমিয়ার প্রান্ত থেকে কত দূরে (%)" value={pos} min={0} max={50} onChange={setPos} />}
      readouts={<Readout label="ধরন" value={name} />}
    >
      {(t, P) => {
        const L = 200;
        const a = (L * pos) / 100;
        const b = L - a;
        const x = 470 - ((t * 40) % 160);
        const sag = 0.85;
        return (
          <g>
            <Label x={170} y={40} P={P} size={13} color={P.muted}>সোজা অবস্থায়</Label>
            <line x1={70} y1={170} x2={70 + L} y2={170} stroke={P.sky} strokeWidth={10} strokeLinecap="round" />
            <circle cx={70 + a} cy={170} r={8} fill={P.ink} />
            <Label x={70 + a} y={200} P={P} size={12} weight={700}>সেন্ট্রোমিয়ার</Label>
            <Label x={470} y={40} P={P} size={13} color={P.muted}>অ্যানাফেজে মেরুর দিকে টান</Label>
            <line x1={330} y1={170} x2={620} y2={170} stroke={P.muted} strokeDasharray="4 6" />
            <path d={`M${x} 170 L${x + a * sag} ${170 - a * 0.55} M${x} 170 L${x + b * sag} ${170 + b * 0.55}`} stroke={P.sky} strokeWidth={10} strokeLinecap="round" fill="none" />
            <circle cx={x} cy={170} r={8} fill={P.ink} />
            <path d={`M${x - 4} 170 L330 170`} stroke={P.amber} strokeWidth={2} />
            <Label x={330} y={160} P={P} size={12} color={P.amber} anchor="start">মেরু ←</Label>
          </g>
        );
      }}
    </AnimStage>
  );
}

const MICRO = [
  { id: 'inter', name: 'ইন্টারফেজ', at: [14, 20], desc: 'দুই বিভাজনের মাঝের দশা। নিউক্লিয়াস স্পষ্ট ও গাঢ়; ক্রোমোজোম সূক্ষ্ম সুতার মতো বলে আলাদা চোখে পড়ে না। DNA-র অনুলিপন এ সময়েই হয়।' },
  { id: 'pro', name: 'প্রোফেজ', at: [45, 18], desc: 'ক্রোমোজোম কুণ্ডলী পাকিয়ে খাটো ও মোটা হয়ে দৃশ্যমান হয় — ছবিতে প্যাঁচানো সুতার জট।' },
  { id: 'meta', name: 'মেটাফেজ', at: [83, 18], desc: 'ক্রোমোজোমগুলো কোষের মাঝ বরাবর (বিষুবীয় অঞ্চলে) সারি বেঁধে দাঁড়ায় — ক্রোমোজোম গোনা ও দেখার সবচেয়ে ভালো সময়।' },
  { id: 'ana', name: 'অ্যানাফেজ', at: [15, 66], desc: 'সেন্ট্রোমিয়ার ভাগ হয়ে অপত্য ক্রোমোজোমগুলো দুই মেরুর দিকে সরে যায় — ছবিতে V আকৃতির দুই দল।' },
  { id: 'telo', name: 'টেলোফেজ', at: [50, 66], desc: 'দুই মেরুতে ক্রোমোজোম জমা হয়ে আবার সরু হতে থাকে; চারপাশে নতুন নিউক্লিয়ার ঝিল্লি তৈরি হয়।' },
  { id: 'daughter', name: 'অপত্য কোষ', at: [83, 66], desc: 'সাইটোকাইনেসিসে সাইটোপ্লাজম ভাগ হয়ে দুটি অপত্য কোষ — প্রতিটিতে মাতৃকোষের সমান সংখ্যক ক্রোমোজোম।' },
];

function Micrograph({ theme }) {
  return (
    <FigureExplorer
      theme={theme}
      parts={MICRO}
      src={fig('061-071')}
      initial="meta"
      chipLabel="দশা বাছাই করো"
      title="অণুবীক্ষণে আসল মাইটোসিস (পেঁয়াজের মূলের কোষ)"
      desc="উপরের অ্যানিমেশনে যা দেখলে, অণুবীক্ষণ যন্ত্রে সেটি আসলে এমন দেখায়। প্রতিটি দশা চিনে নাও, তারপর ‘নিজেকে যাচাই’ দিয়ে পরীক্ষা করো।"
    />
  );
}

export default function BioAnim3({ theme }) {
  return (
    <AnimList>
      <Mitosis theme={theme} />
      <Micrograph theme={theme} />
      <MitoMeio theme={theme} />
      <Shapes theme={theme} />
    </AnimList>
  );
}
