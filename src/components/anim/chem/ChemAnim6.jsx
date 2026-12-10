import React, { useMemo, useState } from 'react';
import { AnimStage, AnimList, Segmented, Readout, Label, seg, easeInOut, lerp } from '../kit.jsx';

const T = {
  H2: { atoms: [['H', -11, 0], ['H', 11, 0]], bonds: [[0, 1]], M: 2 },
  O2: { atoms: [['O', -14, 0], ['O', 14, 0]], bonds: [[0, 1]], M: 32, double: true },
  N2: { atoms: [['N', -14, 0], ['N', 14, 0]], bonds: [[0, 1]], M: 28, triple: true },
  H2O: { atoms: [['O', 0, -4], ['H', -19, 12], ['H', 19, 12]], bonds: [[0, 1], [0, 2]], M: 18 },
  CH4: { atoms: [['C', 0, 0], ['H', 0, -22], ['H', 22, 0], ['H', 0, 22], ['H', -22, 0]], bonds: [[0, 1], [0, 2], [0, 3], [0, 4]], M: 16 },
  CO2: { atoms: [['O', -28, 0], ['C', 0, 0], ['O', 28, 0]], bonds: [[1, 0], [1, 2]], M: 44 },
  NH3: { atoms: [['N', 0, 2], ['H', -20, 12], ['H', 20, 12], ['H', 0, -20]], bonds: [[0, 1], [0, 2], [0, 3]], M: 17 },
};
const REACTIONS = {
  water: { label: '2H₂ + O₂ → 2H₂O', left: [['H2', 2], ['O2', 1]], right: [['H2O', 2]] },
  methane: { label: 'CH₄ + 2O₂ → CO₂ + 2H₂O', left: [['CH4', 1], ['O2', 2]], right: [['CO2', 1], ['H2O', 2]] },
  ammonia: { label: 'N₂ + 3H₂ → 2NH₃', left: [['N2', 1], ['H2', 3]], right: [['NH3', 2]] },
};
const SUBS = { H2: 'H₂', O2: 'O₂', N2: 'N₂', H2O: 'H₂O', CH4: 'CH₄', CO2: 'CO₂', NH3: 'NH₃' };

function layout(side, x0, x1) {
  const mols = [];
  side.forEach(([f, n]) => {
    for (let i = 0; i < n; i++) mols.push(f);
  });
  const gap = (x1 - x0) / mols.length;
  return mols.map((f, i) => {
    const cx = x0 + gap * (i + 0.5);
    const cy = 150 + (i % 2 ? 34 : -34) * (mols.length > 2 ? 1 : 0);
    return { f, cx, cy, atoms: T[f].atoms.map(([el, dx, dy]) => ({ el, x: cx + dx, y: cy + dy })) };
  });
}

function Stoichiometry({ theme }) {
  const [key, setKey] = useState('water');
  const rx = REACTIONS[key];
  const scene = useMemo(() => {
    const L = layout(rx.left, 30, 280);
    const R = layout(rx.right, 360, 610);
    const pool = {};
    R.forEach((m) => m.atoms.forEach((a) => (pool[a.el] = pool[a.el] || []).push(a)));
    const moves = [];
    L.forEach((m) =>
      m.atoms.forEach((a) => {
        const to = pool[a.el].shift();
        moves.push({ el: a.el, from: a, to });
      })
    );
    const count = (side) => {
      const c = {};
      side.forEach((m) => m.atoms.forEach((a) => (c[a.el] = (c[a.el] || 0) + 1)));
      return c;
    };
    const mass = (side) => side.reduce((s, [f, n]) => s + T[f].M * n, 0);
    return { L, R, moves, cl: count(L), mL: mass(rx.left), mR: mass(rx.right) };
  }, [rx]);

  const CYCLE = 9;
  return (
    <AnimStage
      theme={theme}
      resetKey={key}
      staticT={6}
      title="রাসায়নিক বিক্রিয়ায় পরমাণু হারায় না — শুধু নতুন করে সাজে"
      desc="বিক্রিয়কের বন্ধন ভাঙে, পরমাণুগুলো জায়গা বদলে উৎপাদের নতুন বন্ধন গড়ে। দুই পাশে প্রতিটি পরমাণু গুনে দেখো।"
      takeaway="সমতাকৃত সমীকরণের সহগগুলো (2, 3...) অণুর সংখ্যা বোঝায়। দুই পাশে প্রতিটি মৌলের পরমাণু সংখ্যা সমান, তাই মোট ভরও সমান থাকে — এটাই ভরের নিত্যতা সূত্র।"
      controls={<Segmented theme={theme} label="বিক্রিয়া বাছাই করো" value={key} onChange={setKey} options={Object.entries(REACTIONS).map(([v, r]) => ({ value: v, label: r.label }))} />}
      readouts={
        <>
          {Object.entries(scene.cl).map(([el, n]) => (
            <Readout key={el} label={`${el} পরমাণু`} value={`${n} = ${n} ✓`} tone="sky" />
          ))}
          <Readout label="ভর (গ্রাম)" value={`${scene.mL} = ${scene.mR}`} />
        </>
      }
    >
      {(time, P) => {
        const t = time % CYCLE;
        const brk = seg(t, 1.4, 2.1);
        const mv = easeInOut(seg(t, 2.1, 4.3));
        const form = seg(t, 4.3, 4.9);
        const colors = { H: P.white, O: P.rose, C: P.dark ? '#94a3b8' : '#334155', N: P.blue };
        const size = { H: 9, O: 14, C: 14, N: 14 };
        const drawBonds = (mols, op) =>
          mols.map((m, mi) =>
            T[m.f].bonds.map(([a, b], bi) => {
              const A = m.atoms[a];
              const B = m.atoms[b];
              const multi = T[m.f].double ? 2 : T[m.f].triple ? 3 : m.f === 'CO2' ? 2 : 1;
              return Array.from({ length: multi }, (_, k) => {
                const off = (k - (multi - 1) / 2) * 5;
                const ang = Math.atan2(B.y - A.y, B.x - A.x) + Math.PI / 2;
                return (
                  <line
                    key={`${mi}-${bi}-${k}`}
                    x1={A.x + Math.cos(ang) * off}
                    y1={A.y + Math.sin(ang) * off}
                    x2={B.x + Math.cos(ang) * off}
                    y2={B.y + Math.sin(ang) * off}
                    stroke={P.muted}
                    strokeWidth={3}
                    opacity={op}
                  />
                );
              });
            })
          );
        return (
          <g>
            <Label x={155} y={44} P={P} size={15} color={P.muted}>
              বিক্রিয়ক
            </Label>
            <Label x={485} y={44} P={P} size={15} color={P.muted}>
              উৎপাদ
            </Label>
            <line x1={300} y1={150} x2={340} y2={150} stroke={P.muted} strokeWidth={3} />
            <path d="M340,150 l-10,-7 v14 z" fill={P.muted} />
            {drawBonds(scene.L, 1 - brk)}
            {drawBonds(scene.R, form)}
            {scene.moves.map((m, i) => {
              const jig = brk > 0 && mv === 0 ? Math.sin(time * 40 + i) * 2 : 0;
              const x = lerp(m.from.x, m.to.x, mv) + jig;
              const y = lerp(m.from.y, m.to.y, mv) - Math.sin(mv * Math.PI) * (40 + (i % 3) * 18);
              return (
                <g key={i}>
                  <circle cx={x} cy={y} r={size[m.el]} fill={colors[m.el]} stroke={P.muted} strokeWidth={1.5} />
                  <text x={x} y={y + 4} fontSize={m.el === 'H' ? 10 : 12} fontWeight={700} textAnchor="middle" fill={m.el === 'H' ? '#334155' : '#fff'}>
                    {m.el}
                  </text>
                </g>
              );
            })}
            {/* molecule names */}
            {scene.L.map((m, i) => (
              <Label key={`l${i}`} x={m.cx} y={m.cy + 56} P={P} size={13} color={P.muted} opacity={1 - mv}>
                {SUBS[m.f]}
              </Label>
            ))}
            {scene.R.map((m, i) => (
              <Label key={`r${i}`} x={m.cx} y={m.cy + 56} P={P} size={13} color={P.muted} opacity={form}>
                {SUBS[m.f]}
              </Label>
            ))}
            <Label x={320} y={300} P={P} size={20} weight={700} color={P.emerald}>
              {rx.label}
            </Label>
            <Label x={320} y={326} P={P} size={13} color={P.muted}>
              {brk === 0 ? 'বিক্রিয়কের অণু' : mv < 1 ? 'বন্ধন ভাঙছে, পরমাণু নতুন জায়গায় যাচ্ছে' : 'নতুন বন্ধন — উৎপাদ তৈরি'}
            </Label>
          </g>
        );
      }}
    </AnimStage>
  );
}

export default function ChemAnim6({ theme }) {
  return (
    <AnimList>
      <Stoichiometry theme={theme} />
    </AnimList>
  );
}
