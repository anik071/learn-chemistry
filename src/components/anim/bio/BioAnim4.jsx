import React, { useState } from 'react';
import { FigureExplorer, fig } from './bkit.jsx';
import { AnimStage, AnimList, Segmented, Slider, Label, Readout, Arrow, seg, easeInOut } from '../kit.jsx';

/* -------- photosynthesis: rate depends on the factor in shortest supply -------- */
function Photosynthesis({ theme }) {
  const [light, setLight] = useState(60);
  const [co2, setCo2] = useState(40);
  const [temp, setTemp] = useState(28);
  const fL = light / 100;
  const fC = co2 / 100;
  const fT = temp < 10 ? 0.1 : temp <= 22 ? 0.1 + ((temp - 10) / 12) * 0.9 : temp <= 35 ? 1 : temp >= 45 ? 0.05 : 1 - ((temp - 35) / 10) * 0.95;
  const rate = Math.min(fL, fC, fT);
  const limit = rate === fL ? 'আলো' : rate === fC ? 'CO₂' : 'তাপমাত্রা';
  return (
    <AnimStage
      theme={theme}
      resetKey="ps"
      staticT={3}
      title="সালোকসংশ্লেষণ: পাতার ভেতরে কী ঢুকছে, কী বের হচ্ছে"
      desc="পত্ররন্ধ্র দিয়ে CO₂ ঢোকে, মূল থেকে জাইলেম দিয়ে পানি আসে, ক্লোরোফিল আলো শোষণ করে। তৈরি হয় গ্লুকোজ, বের হয় O₂। স্লাইডার বদলাও — যেটি সবচেয়ে কম সরবরাহে আছে সেটিই হার নিয়ন্ত্রণ করে (ব্ল্যাকম্যানের সীমাবদ্ধ প্রভাবক)।"
      takeaway={`6CO₂ + 12H₂O → (আলো, ক্লোরোফিল) → C₆H₁₂O₆ + 6O₂ + 6H₂O। এখন হার ${Math.round(rate * 100)}%, সীমাবদ্ধ প্রভাবক: ${limit}। পরিমিত তাপমাত্রা 22–35°C।`}
      controls={
        <>
          <Slider label="আলোর তীব্রতা" value={light} min={0} max={100} unit="%" onChange={setLight} />
          <Slider label="CO₂ ঘনত্ব" value={co2} min={0} max={100} unit="%" onChange={setCo2} />
          <Slider label="তাপমাত্রা" value={temp} min={0} max={50} unit="°C" onChange={setTemp} />
        </>
      }
      readouts={
        <>
          <Readout label="সালোকসংশ্লেষণের হার" value={`${Math.round(rate * 100)}%`} />
          <Readout label="সীমাবদ্ধ প্রভাবক" value={limit} tone="amber" />
        </>
      }
    >
      {(t, P) => {
        const sp = 0.3 + rate;
        const flow = (k, off = 0) => ((t * sp * 0.6 + off) % 1 + 1) % 1;
        const leaf = 'M60 170 C 120 60, 330 40, 400 170 C 330 300, 120 280, 60 170 Z';
        return (
          <g>
            {/* sun */}
            <g opacity={0.25 + fL * 0.75}>
              <circle cx={520} cy={60} r={26} fill={P.yellow} />
              {Array.from({ length: 10 }, (_, i) => (
                <line key={i} x1={520 + 32 * Math.cos(i * 0.63)} y1={60 + 32 * Math.sin(i * 0.63)} x2={520 + 44 * Math.cos(i * 0.63)} y2={60 + 44 * Math.sin(i * 0.63)} stroke={P.yellow} strokeWidth={3} />
              ))}
            </g>
            {fL > 0 &&
              [0, 0.33, 0.66].map((o) => {
                const f = flow(0, o);
                return <circle key={o} cx={500 - f * 230} cy={80 + f * 70} r={5} fill={P.yellow} stroke={P.amber} />;
              })}
            <path d={leaf} fill={P.emerald} fillOpacity={0.15 + 0.35 * rate} stroke={P.emerald} strokeWidth={3} />
            <path d="M60 170 L400 170" stroke={P.lime} strokeWidth={3} />
            {[110, 170, 230, 290, 350].map((x, i) => (
              <path key={x} d={`M${x} 170 L${x + 30} ${i % 2 ? 120 : 220}`} stroke={P.lime} strokeWidth={1.5} />
            ))}
            {/* stoma */}
            <g transform="translate(250 248)">
              <ellipse rx={18} ry={9} fill={P.panel} stroke={P.emerald} strokeWidth={2} />
              <ellipse rx={6} ry={3 + 2 * fC} fill={P.ink} opacity={0.6} />
            </g>
            <Label x={250} y={282} P={P} size={11} color={P.muted}>পত্ররন্ধ্র</Label>
            {/* CO2 in */}
            {fC > 0 &&
              [0, 0.5].map((o) => {
                const f = flow(0, o);
                return (
                  <g key={o} transform={`translate(${250} ${330 - f * 90})`}>
                    <circle r={11} fill={P.muted} fillOpacity={0.3} stroke={P.muted} />
                    <text textAnchor="middle" y={4} fontSize={9} fontWeight={700} fill={P.ink}>CO₂</text>
                  </g>
                );
              })}
            {/* water up the petiole */}
            {[0, 0.5].map((o) => {
              const f = flow(0, o + 0.2);
              return <circle key={o} cx={30 + f * 60} cy={260 - f * 90} r={6} fill={P.sky} />;
            })}
            <path d="M20 270 Q40 220 64 172" stroke={P.lime} strokeWidth={6} fill="none" />
            <Label x={30} y={300} P={P} size={11} color={P.sky} anchor="start">H₂O (জাইলেম)</Label>
            {/* O2 out */}
            {rate > 0.02 &&
              [0, 0.5].map((o) => {
                const f = flow(0, o + 0.1);
                return (
                  <g key={o} transform={`translate(${290 + f * 120} ${250 + f * 70})`} opacity={1 - f}>
                    <circle r={10} fill={P.sky} fillOpacity={0.25} stroke={P.sky} />
                    <text textAnchor="middle" y={4} fontSize={9} fontWeight={700} fill={P.ink}>O₂</text>
                  </g>
                );
              })}
            {/* glucose */}
            <g transform="translate(220 165)">
              <polygon points="0,-22 19,-11 19,11 0,22 -19,11 -19,-11" fill={P.amber} fillOpacity={0.2 + 0.7 * rate} stroke={P.amber} strokeWidth={2} />
              <text textAnchor="middle" y={4} fontSize={10} fontWeight={700} fill={P.ink}>C₆H₁₂O₆</text>
            </g>
            {/* rate bar */}
            <rect x={460} y={130} width={150} height={190} rx={14} fill={P.panel} stroke={P.line} />
            {[
              ['আলো', fL, P.yellow],
              ['CO₂', fC, P.muted],
              ['তাপ', fT, P.orange],
            ].map(([n, v, c], i) => (
              <g key={n}>
                <rect x={478 + i * 44} y={290 - 130 * v} width={28} height={130 * v} rx={5} fill={c} fillOpacity={0.6} />
                <Label x={492 + i * 44} y={308} P={P} size={11}>{n}</Label>
              </g>
            ))}
            <line x1={470} y1={290 - 130 * rate} x2={600} y2={290 - 130 * rate} stroke={P.rose} strokeWidth={2.5} strokeDasharray="5 4" />
            <Label x={535} y={150} P={P} size={11} color={P.rose}>হার = সবচেয়ে কম</Label>
          </g>
        );
      }}
    </AnimStage>
  );
}

/* -------- light and dark phases inside a chloroplast -------- */
function Phases({ theme }) {
  const [ph, setPh] = useState('light');
  return (
    <AnimStage
      theme={theme}
      resetKey={ph}
      staticT={4}
      title={ph === 'light' ? 'আলোকনির্ভর পর্যায় (গ্রানায়)' : 'আলোক-নিরপেক্ষ পর্যায়: ক্যালভিন চক্র (স্ট্রোমায়)'}
      desc={ph === 'light' ? 'ক্লোরোফিল ফোটন শোষণ করে। পানি ভেঙে (ফটোলাইসিস) O₂, H⁺ ও ইলেকট্রন হয়; ADP + Pi থেকে ATP (ফটোফসফোরাইলেশন) এবং NADP থেকে NADPH + H⁺ তৈরি হয়। সৌরশক্তি রাসায়নিক শক্তিতে রূপান্তরিত।' : 'আলো সরাসরি লাগে না; আগের পর্যায়ের ATP ও NADPH ব্যবহার করে CO₂ বিজারিত হয়ে শর্করা তৈরি হয়। প্রথম স্থায়ী পদার্থ 3-কার্বনের ফসফোগ্লিসারিক এসিড — তাই C₃ গতিপথ। ক্যালভিন 1961 সালে নোবেল পান।'}
      takeaway={ph === 'light' ? '2H₂O → 4H⁺ + 4e⁻ + O₂ (ফটোলাইসিস)। মুক্ত O₂ আসে পানি থেকে, CO₂ থেকে নয়।' : 'Hatch ও Slack (1966) আবিষ্কার করেন C₄ গতিপথ — প্রথম স্থায়ী পদার্থ 4-কার্বনের অক্সালোঅ্যাসিটিক এসিড; C₄ উদ্ভিদে (যেমন ভুট্টা, আখ) সালোকসংশ্লেষণের হার ও উৎপাদন বেশি।'}
      controls={<Segmented theme={theme} label="পর্যায়" value={ph} onChange={setPh} options={[{ value: 'light', label: 'আলোকনির্ভর' }, { value: 'dark', label: 'ক্যালভিন চক্র' }]} />}
    >
      {(t, P) => {
        if (ph === 'light') {
          const f = (t * 0.5) % 1;
          return (
            <g>
              <ellipse cx={320} cy={175} rx={290} ry={150} fill={P.emerald} fillOpacity={0.06} stroke={P.emerald} strokeWidth={3} />
              {[0, 1, 2].map((s) => (
                <g key={s} transform={`translate(${200 + s * 120} 0)`}>
                  {[0, 1, 2, 3, 4].map((k) => (
                    <rect key={k} x={-40} y={110 + k * 22} width={80} height={16} rx={8} fill={P.emerald} fillOpacity={0.45} stroke={P.emerald} />
                  ))}
                </g>
              ))}
              <Label x={320} y={96} P={P} size={12} color={P.muted}>গ্রানা (থাইলাকয়েডের স্তূপ)</Label>
              {[0, 1, 2].map((k) => (
                <circle key={k} cx={80 + ((f + k / 3) % 1) * 120} cy={60 + ((f + k / 3) % 1) * 60} r={6} fill={P.yellow} stroke={P.amber} />
              ))}
              <Label x={70} y={48} P={P} size={12} color={P.amber} anchor="start">ফোটন</Label>
              <g transform={`translate(200 ${300 - 50 * easeInOut(seg(t % 4, 0, 2))})`}>
                <text textAnchor="middle" fontSize={14} fontWeight={700} fill={P.sky}>2H₂O</text>
              </g>
              <g opacity={seg(t % 4, 2, 2.6)}>
                <text x={130} y={250} fontSize={13} fontWeight={700} fill={P.sky}>O₂ ↑</text>
                <text x={250} y={250} fontSize={13} fontWeight={700} fill={P.rose}>4H⁺ + 4e⁻</text>
              </g>
              <g opacity={seg(t % 4, 2.6, 3.2)}>
                <rect x={430} y={232} width={86} height={28} rx={14} fill={P.amber} />
                <text x={473} y={251} textAnchor="middle" fontSize={13} fontWeight={700} fill="#fff">ATP</text>
                <rect x={430} y={268} width={110} height={28} rx={14} fill={P.blue} />
                <text x={485} y={287} textAnchor="middle" fontSize={13} fontWeight={700} fill="#fff">NADPH+H⁺</text>
              </g>
              <Arrow x1={330} y1={246} x2={420} y2={250} color={P.muted} />
              <Label x={560} y={230} P={P} size={11} color={P.muted}>→ ক্যালভিন চক্রে</Label>
            </g>
          );
        }
        const a = t * 0.9;
        const nodes = [
          ['CO₂ + RuBP', P.muted],
          ['3-PGA (C₃)', P.amber],
          ['বিজারণ (ATP, NADPH)', P.blue],
          ['G3P → গ্লুকোজ', P.emerald],
          ['RuBP পুনর্গঠন', P.teal],
        ];
        return (
          <g>
            <circle cx={260} cy={175} r={120} fill="none" stroke={P.line} strokeWidth={10} />
            <circle cx={260 + 120 * Math.cos(a)} cy={175 + 120 * Math.sin(a)} r={9} fill={P.amber} />
            {nodes.map(([n, c], i) => {
              const ang = -Math.PI / 2 + (i / nodes.length) * Math.PI * 2;
              const x = 260 + 120 * Math.cos(ang);
              const y = 175 + 120 * Math.sin(ang);
              return (
                <g key={n}>
                  <rect x={x - 68} y={y - 15} width={136} height={30} rx={15} fill={P.panel} stroke={c} strokeWidth={2.5} />
                  <text x={x} y={y + 5} textAnchor="middle" fontSize={12} fontWeight={700} fill={P.ink}>
                    {n}
                  </text>
                </g>
              );
            })}
            <Label x={260} y={180} P={P} size={15} weight={700} color={P.emerald}>ক্যালভিন চক্র</Label>
            <rect x={430} y={60} width={196} height={230} rx={14} fill={P.panel} stroke={P.line} />
            {['ATP ও NADPH আসে আলোক পর্যায় থেকে', '6টি CO₂ ⇒ 1 অণু গ্লুকোজ', 'C₃ উদ্ভিদ: ধান, গম, আলু', 'C₄ উদ্ভিদ: ভুট্টা, আখ', 'C₄-এ প্রথম পদার্থ অক্সালোঅ্যাসিটিক এসিড'].map((s, i) => (
              <text key={s} x={446} y={94 + i * 40} fontSize={12} fill={P.ink}>
                • {s}
              </text>
            ))}
          </g>
        );
      }}
    </AnimStage>
  );
}

/* -------- respiration pathway with ATP counter -------- */
function Respiration({ theme }) {
  const [kind, setKind] = useState('aerobic');
  const aerobic = kind === 'aerobic';
  const steps = aerobic
    ? [
        { n: 'গ্লাইকোলাইসিস', where: 'সাইটোপ্লাজম', out: '2 পাইরুভিক এসিড, 2 NADH+H⁺', atp: 2 },
        { n: 'অ্যাসিটাইল Co-A সৃষ্টি', where: 'মাইটোকন্ড্রিয়ার ম্যাট্রিক্স', out: '2 অ্যাসিটাইল Co-A, 2 CO₂, 2 NADH+H⁺', atp: 0 },
        { n: 'ক্রেবস চক্র', where: 'মাইটোকন্ড্রিয়া', out: '4 CO₂, 6 NADH+H⁺, 2 FADH₂, 2 GTP/ATP', atp: 2 },
        { n: 'ইলেকট্রন প্রবাহতন্ত্র', where: 'মাইটোকন্ড্রিয়ার অন্তঃঝিল্লি', out: 'NADH ও FADH₂ জারিত, O₂ গ্রহণ করে H₂O', atp: 34 },
      ]
    : [
        { n: 'গ্লুকোজের অসম্পূর্ণ জারণ', where: 'সাইটোপ্লাজম', out: '2 পাইরুভিক এসিড, 4 ATP (2 খরচ), 2 NADH+H⁺', atp: 2 },
        { n: 'পাইরুভিক এসিডের বিজারণ', where: 'সাইটোপ্লাজম', out: 'ইস্টে: ইথাইল অ্যালকোহল + CO₂; পেশি/ব্যাকটেরিয়ায়: ল্যাকটিক এসিড', atp: 0 },
      ];
  const total = steps.reduce((s, x) => s + x.atp, 0);
  const PER = 2.2;
  return (
    <AnimStage
      theme={theme}
      resetKey={kind}
      staticT={steps.length * PER + 0.5}
      title={aerobic ? 'সবাত শ্বসন: এক অণু গ্লুকোজ থেকে 38 ATP' : 'অবাত শ্বসন: অক্সিজেন ছাড়া মাত্র 2 ATP'}
      desc={aerobic ? 'গ্লুকোজ ধাপে ধাপে সম্পূর্ণ জারিত হয়ে CO₂ ও পানি হয়। ক্রেবস চক্র আবিষ্কার করেন স্যার হ্যান্স ক্রেবস। ডানের মিটারে ATP জমছে।' : 'অক্সিজেনের অভাবে গ্লুকোজ আংশিক জারিত হয়। ইস্টের অবাত শ্বসনে অ্যালকোহল ও CO₂ — রুটি ফোলে ও মদ তৈরি হয়; ল্যাকটিক এসিড গাঁজনে দই ও পনির তৈরি হয়।'}
      takeaway={aerobic ? 'C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + শক্তি (38 ATP)। প্রতি মোল ATP-এর প্রান্তীয় ফসফেটে প্রায় 7.3 কিলোক্যালরি (≈ 30.55 kJ) শক্তি থাকে।' : 'C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂ + শক্তি (2 ATP)। সবাতের তুলনায় শক্তি অনেক কম, কারণ গ্লুকোজ সম্পূর্ণ জারিত হয় না।'}
      controls={<Segmented theme={theme} label="শ্বসন" value={kind} onChange={setKind} options={[{ value: 'aerobic', label: 'সবাত' }, { value: 'anaerobic', label: 'অবাত' }]} />}
      readouts={<Readout label="নিট ATP" value={total} />}
    >
      {(t, P) => {
        const cur = Math.min(steps.length - 1, Math.floor(t / PER));
        const done = steps.slice(0, cur + (t >= steps.length * PER ? 1 : 0)).reduce((s, x) => s + x.atp, 0);
        const k = seg(t - cur * PER, 0, PER * 0.6);
        const shown = done + (t < steps.length * PER ? steps[cur].atp * k : 0);
        const h = (shown / 38) * 230;
        return (
          <g>
            {steps.map((s, i) => {
              const y = 36 + i * (aerobic ? 72 : 110);
              const on = i <= cur;
              return (
                <g key={s.n} opacity={on ? 1 : 0.3}>
                  <rect x={20} y={y} width={420} height={aerobic ? 60 : 92} rx={14} fill={P.panel} stroke={i === cur ? P.amber : P.line} strokeWidth={i === cur ? 3 : 1.5} />
                  <text x={36} y={y + 24} fontSize={14} fontWeight={700} fill={P.ink}>
                    {i + 1}. {s.n}
                  </text>
                  <text x={424} y={y + 24} textAnchor="end" fontSize={11} fill={P.muted}>
                    {s.where}
                  </text>
                  <foreignObject x={34} y={y + 30} width={396} height={aerobic ? 28 : 60}>
                    <div xmlns="http://www.w3.org/1999/xhtml" style={{ fontSize: 12, lineHeight: 1.4, color: P.muted }}>
                      {s.out}
                      {s.atp ? ` · +${s.atp} ATP` : ''}
                    </div>
                  </foreignObject>
                </g>
              );
            })}
            <rect x={500} y={50} width={70} height={240} rx={16} fill={P.panel} stroke={P.line} strokeWidth={2} />
            <rect x={505} y={285 - h} width={60} height={h} rx={12} fill={P.amber} fillOpacity={0.75} />
            <Label x={535} y={40} P={P} size={13} weight={700} color={P.amber}>ATP</Label>
            <Label x={535} y={318} P={P} size={18} weight={700}>{Math.round(shown)}</Label>
            <Label x={600} y={290 - (2 / 38) * 230} P={P} size={10} color={P.muted}>2</Label>
            <Label x={600} y={60} P={P} size={10} color={P.muted}>38</Label>
          </g>
        );
      }}
    </AnimStage>
  );
}

const BOOK4 = [
  { id: 'leaf', name: 'পাতা থেকে ক্লোরোপ্লাস্ট', src: fig('073-088'), desc: 'পাতার মেসোফিল কোষে অসংখ্য ক্লোরোপ্লাস্ট; ক্লোরোপ্লাস্টের গ্রানায় ক্লোরোফিল আলো শোষণ করে — সালোকসংশ্লেষণের আসল কারখানা।' },
  { id: 'stoma', name: 'পত্ররন্ধ্র', src: fig('074-089'), desc: 'দুটি বৃক্কাকার রক্ষীকোষে ঘেরা ছিদ্র; এ পথে CO₂ ঢোকে আর O₂ ও জলীয় বাষ্প বের হয়।' },
  { id: 'chloro', name: 'ক্লোরোপ্লাস্টের গঠন', src: fig('029-029'), desc: 'দুই স্তরের আবরণী, ভেতরে স্ট্রোমা; থাইলাকয়েডের স্তূপ গ্রানা। গ্রানায় আলোক পর্যায়, স্ট্রোমায় অন্ধকার পর্যায় (ক্যালভিন চক্র)।' },
  { id: 'phases', name: 'দুই পর্যায়', src: fig('075-090'), desc: 'আলোক নির্ভর পর্যায়ে পানি ভেঙে O₂ বের হয়, ATP ও NADPH তৈরি হয়; আলোক নিরপেক্ষ পর্যায়ে সেগুলো দিয়ে CO₂ থেকে শর্করা তৈরি হয়।' },
  { id: 'atp', name: 'ATP ও ADP', src: fig('071-087'), desc: 'ADP-র সাথে একটি ফসফেট যুক্ত হয়ে শক্তি জমা থাকে ATP-তে; ATP ভেঙে ADP হলে প্রায় 7.3 কিলোক্যালরি শক্তি মুক্ত হয় — কোষের “শক্তির মুদ্রা”।' },
  { id: 'starch', name: 'আলোর প্রয়োজনীয়তার পরীক্ষা', src: fig('079-091'), desc: 'টবের গাছের একটি পাতার অংশ কালো কাগজে ঢেকে রোদে রাখলে, আয়োডিন পরীক্ষায় ঢাকা অংশে শ্বেতসার পাওয়া যায় না — সালোকসংশ্লেষণে আলো লাগে।' },
  { id: 'aerobic', name: 'সবাত শ্বসনের ধাপ', src: fig('082-094'), desc: 'গ্লাইকোলাইসিস (সাইটোপ্লাজমে) → অ্যাসিটাইল কো-এ → ক্রেবস চক্র ও ইলেকট্রন পরিবহন (মাইটোকন্ড্রিয়ায়); শেষে CO₂, পানি ও 38 ATP।' },
  { id: 'flask', name: 'থার্মোফ্লাস্ক পরীক্ষা', src: fig('086-096'), desc: 'অঙ্কুরিত ছোলার ফ্লাস্কে তাপমাত্রা বাড়ে, কিন্তু মারকিউরিক ক্লোরাইডে ডোবানো (মৃত) ছোলার ফ্লাস্কে বাড়ে না — শ্বসনে তাপ উৎপন্ন হয়।' },
];

function Book4({ theme }) {
  return (
    <FigureExplorer
      theme={theme}
      parts={BOOK4}
      chipLabel="চিত্র বাছাই করো"
      title="পাঠ্যবইয়ের চিত্রে সালোকসংশ্লেষণ ও শ্বসন"
      desc="অ্যানিমেশনে দেখা প্রক্রিয়াগুলো পাঠ্যবইয়ের আসল চিত্রে — পাতা, পত্ররন্ধ্র, ক্লোরোপ্লাস্ট এবং বইয়ের দুটি পরীক্ষা।"
    />
  );
}

export default function BioAnim4({ theme }) {
  return (
    <AnimList>
      <Book4 theme={theme} />
      <Photosynthesis theme={theme} />
      <Phases theme={theme} />
      <Respiration theme={theme} />
    </AnimList>
  );
}
