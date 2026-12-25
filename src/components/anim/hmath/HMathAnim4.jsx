import React, { useState } from 'react';
import { AnimStage, AnimList, Segmented, Label, seg, easeInOut, lerp } from '../kit.jsx';

const U = 42; // px per unit
const O = [110, 270]; // svg position of B
const pt = ([x, y]) => [O[0] + x * U, O[1] - y * U];
const D2R = Math.PI / 180;

function Seg({ a, b, k = 1, color, w = 2.5, dash }) {
  const [x1, y1] = pt(a);
  const [x2, y2] = pt(b);
  return <line x1={x1} y1={y1} x2={lerp(x1, x2, k)} y2={lerp(y1, y2, k)} stroke={color} strokeWidth={w} strokeDasharray={dash} strokeLinecap="round" />;
}
/** compass arc centred at c, radius r (units), from angle a1 to a2 (deg, maths orientation), drawn up to k */
function Arc({ c, r, a1, a2, k = 1, color, w = 2 }) {
  const n = 40;
  const pts = [];
  for (let i = 0; i <= n * k; i++) {
    const a = (a1 + ((a2 - a1) * i) / n) * D2R;
    pts.push(pt([c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)]).join(','));
  }
  return pts.length > 1 ? <polyline points={pts.join(' ')} fill="none" stroke={color} strokeWidth={w} /> : null;
}
function Compass({ c, r, ang, P }) {
  // a small compass glyph: pivot at c, pencil at angle ang
  const p0 = pt(c);
  const a = ang * D2R;
  const p1 = pt([c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)]);
  const top = [(p0[0] + p1[0]) / 2 - Math.sin(a) * 30, (p0[1] + p1[1]) / 2 - Math.cos(a) * 30];
  return (
    <g opacity={0.9}>
      <line x1={p0[0]} y1={p0[1]} x2={top[0]} y2={top[1]} stroke={P.muted} strokeWidth={3} />
      <line x1={p1[0]} y1={p1[1]} x2={top[0]} y2={top[1]} stroke={P.muted} strokeWidth={3} />
      <circle cx={top[0]} cy={top[1]} r={5} fill={P.muted} />
      <circle cx={p1[0]} cy={p1[1]} r={4} fill={P.amber} />
    </g>
  );
}
function Dot({ p, label, P, dx = 0, dy = -12, color }) {
  const [x, y] = pt(p);
  return (
    <g>
      <circle cx={x} cy={y} r={4.5} fill={color || P.ink} />
      {label && (
        <Label x={x + dx} y={y + dy} P={P} size={16} weight={700} color={color}>
          {label}
        </Label>
      )}
    </g>
  );
}

// সম্পাদ্য ১: ভূমি a = 6, ভূমিসংলগ্ন কোণ 50°, উচ্চতা h = 3
const c1 = (() => {
  const B = [0, 0];
  const C = [6, 0];
  const ang = 50;
  const h = 3;
  const A = [h / Math.tan(ang * D2R), h];
  const E = [8 * Math.cos(ang * D2R), 8 * Math.sin(ang * D2R)];
  return { B, C, A, E, H: [0, h], ang, h };
})();

// সম্পাদ্য ২: ভূমি a = 6, শিরঃকোণ 60°, অপর দুই বাহুর সমষ্টি s = 9
const c2 = (() => {
  const s = 9;
  const a = 6;
  const half = 30;
  const dir = [-Math.cos(half * D2R), Math.sin(half * D2R)];
  // |D + t·dir| = a
  const bq = 2 * (s * dir[0]);
  const cq = s * s - a * a;
  const t = (-bq - Math.sqrt(bq * bq - 4 * cq)) / 2;
  const C = [s + t * dir[0], t * dir[1]];
  const xA = (s * s - C[0] * C[0] - C[1] * C[1]) / (2 * (s - C[0]));
  return { B: [0, 0], D: [s, 0], C, A: [xA, 0], E: [s + 7 * dir[0], 7 * dir[1]], s, a };
})();

const CONS = {
  one: {
    label: 'সম্পাদ্য ১',
    given: 'ভূমি a = 6, ভূমিসংলগ্ন কোণ ∠x = 50°, উচ্চতা h = 3',
    steps: [
      { text: '১. যেকোনো রশ্মি থেকে ভূমি BC = a কেটে নিই।', draw: (k, P) => <Seg a={c1.B} b={c1.C} k={k} color={P.ink} w={3} /> },
      {
        text: '২. B বিন্দুতে ∠CBE = ∠x আঁকি।',
        draw: (k, P) => (
          <g>
            <Seg a={c1.B} b={c1.E} k={k} color={P.sky} />
            <Arc c={c1.B} r={1} a1={0} a2={c1.ang} k={k} color={P.sky} />
          </g>
        ),
      },
      {
        text: '৩. B বিন্দুতে BC-এর উপর লম্ব BF আঁকি এবং কম্পাস দিয়ে BH = h কেটে নিই।',
        draw: (k, P) => (
          <g>
            <Seg a={c1.B} b={[0, 4.6]} k={Math.min(1, k * 2)} color={P.muted} dash="5 4" />
            <Arc c={c1.B} r={c1.h} a1={70} a2={110} k={seg(k, 0.4, 1)} color={P.amber} />
            {k > 0.4 && k < 1 && <Compass c={c1.B} r={c1.h} ang={lerp(70, 110, seg(k, 0.4, 1))} P={P} />}
          </g>
        ),
      },
      { text: '৪. H বিন্দু দিয়ে BC-এর সমান্তরাল রেখা টানি; এটি BE-কে A বিন্দুতে ছেদ করে।', draw: (k, P) => <Seg a={[-0.5, c1.h]} b={[lerp(-0.5, 7, k), c1.h]} color={P.muted} dash="6 4" /> },
      { text: '৫. A, C যোগ করি। ABC-ই নির্ণেয় ত্রিভুজ।', draw: (k, P) => <Seg a={c1.A} b={c1.C} k={k} color={P.emerald} w={3} /> },
    ],
    points: (P, n) => (
      <g>
        <Dot p={c1.B} label="B" P={P} dx={-10} dy={18} />
        <Dot p={c1.C} label="C" P={P} dx={10} dy={18} />
        {n >= 2 && <Dot p={c1.H} label="H" P={P} dx={-14} dy={4} />}
        {n >= 3 && <Dot p={c1.A} label="A" P={P} color={P.emerald} />}
      </g>
    ),
    tri: [c1.A, c1.B, c1.C],
    check: 'যাচাই: A থেকে BC-এর লম্ব দূরত্ব = 3 = h এবং ∠ABC = 50°।',
  },
  two: {
    label: 'সম্পাদ্য ২',
    given: 'ভূমি a = 6, শিরঃকোণ ∠x = 60°, অপর দুই বাহুর সমষ্টি s = 9',
    steps: [
      { text: '১. যেকোনো রশ্মি থেকে BD = s কেটে নিই।', draw: (k, P) => <Seg a={c2.B} b={c2.D} k={k} color={P.ink} w={3} /> },
      {
        text: '২. D বিন্দুতে ∠BDE = ½∠x (= 30°) আঁকি।',
        draw: (k, P) => (
          <g>
            <Seg a={c2.D} b={c2.E} k={k} color={P.sky} />
            <Arc c={c2.D} r={1.2} a1={150} a2={180} k={k} color={P.sky} />
          </g>
        ),
      },
      {
        text: '৩. B কেন্দ্র করে a ব্যাসার্ধ নিয়ে বৃত্তচাপ আঁকি; এটি DE-কে C বিন্দুতে ছেদ করে।',
        draw: (k, P) => (
          <g>
            <Arc c={c2.B} r={c2.a} a1={0} a2={35} k={k} color={P.amber} />
            {k < 1 && <Compass c={c2.B} r={c2.a} ang={35 * k} P={P} />}
          </g>
        ),
      },
      { text: '৪. B, C যোগ করি।', draw: (k, P) => <Seg a={c2.B} b={c2.C} k={k} color={P.ink} w={3} /> },
      {
        text: '৫. C বিন্দুতে ∠DCA = ∠CDA আঁকি; CA রেখা BD-কে A বিন্দুতে ছেদ করে (তাই AC = AD)।',
        draw: (k, P) => <Seg a={c2.C} b={c2.A} k={k} color={P.emerald} w={3} />,
      },
    ],
    points: (P, n) => (
      <g>
        <Dot p={c2.B} label="B" P={P} dx={-10} dy={18} />
        <Dot p={c2.D} label="D" P={P} dx={10} dy={18} />
        {n >= 2 && <Dot p={c2.C} label="C" P={P} dx={4} dy={-12} />}
        {n >= 4 && <Dot p={c2.A} label="A" P={P} dy={22} color={P.emerald} />}
      </g>
    ),
    tri: [c2.A, c2.B, c2.C],
    check: `যাচাই: AB + AC = AB + AD = BD = 9 এবং বহিঃস্থ কোণ ∠BAC = 30° + 30° = 60°।`,
  },
};

function Construction({ theme }) {
  const [k, setK] = useState('one');
  const c = CONS[k];
  const STEP = 2.2;
  return (
    <AnimStage
      theme={theme}
      resetKey={k}
      staticT={c.steps.length * STEP + 1}
      title="জ্যামিতিক অঙ্কন: কম্পাস আর রুলারে ধাপে ধাপে"
      desc={`প্রদত্ত উপাত্ত — ${c.given}। প্রতিটি ধাপ আলাদা রঙে আঁকা হচ্ছে, নিচে ধাপের বর্ণনা।`}
      takeaway="সম্পাদ্যের তিনটি অংশ খাতায় সবসময় লিখবে: (১) অঙ্কনের বিবরণ, (২) প্রমাণ — কেন এটি ঠিক, (৩) যথার্থতা যাচাই। অ্যানিমেশন থামিয়ে প্রতিটি ধাপে শিক্ষার্থীদের পরের ধাপ অনুমান করতে বলুন।"
      controls={<Segmented theme={theme} label="অঙ্কন" value={k} onChange={setK} options={Object.entries(CONS).map(([v, o]) => ({ value: v, label: o.label }))} />}
    >
      {(time, P) => {
        const total = c.steps.length * STEP + 3;
        const t = time % total;
        const cur = Math.min(c.steps.length - 1, Math.floor(t / STEP));
        const k = easeInOut(seg(t - cur * STEP, 0, STEP * 0.8));
        const done = t >= c.steps.length * STEP;
        const tri = c.tri.map(pt);
        return (
          <g>
            {done && <polygon points={tri.map((p) => p.join(',')).join(' ')} fill={P.emerald} opacity={0.14} />}
            {c.steps.map((s, i) => (i < cur || done ? <g key={i}>{s.draw(1, P)}</g> : i === cur ? <g key={i}>{s.draw(k, P)}</g> : null))}
            {c.points(P, done ? 99 : cur)}
            <rect x={14} y={296} width={612} height={36} rx={10} fill={P.panel} stroke={P.line} />
            <Label x={26} y={319} P={P} size={13} anchor="start" weight={600} color={done ? P.emerald : P.ink}>
              {done ? c.check : c.steps[cur].text}
            </Label>
          </g>
        );
      }}
    </AnimStage>
  );
}

export default function HMathAnim4({ theme }) {
  return (
    <AnimList>
      <Construction theme={theme} />
    </AnimList>
  );
}
