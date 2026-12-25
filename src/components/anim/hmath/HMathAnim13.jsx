import React, { useState } from 'react';
import { AnimStage, AnimList, Slider, Segmented, Readout, Label } from '../kit.jsx';
import { fmt } from '../mkit.jsx';

const ring = (r, y, n = 32) => Array.from({ length: n }, (_, i) => [r * Math.cos((i / n) * 2 * Math.PI), y, r * Math.sin((i / n) * 2 * Math.PI)]);
const loopEdges = (start, n) => Array.from({ length: n }, (_, i) => [start + i, start + ((i + 1) % n)]);

function mesh(kind, a, b, c) {
  if (kind === 'cuboid') {
    const V = [];
    for (const x of [-a / 2, a / 2]) for (const y of [-c / 2, c / 2]) for (const z of [-b / 2, b / 2]) V.push([x, y, z]);
    const E = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
    return { V, E };
  }
  if (kind === 'prism') {
    const tri = [0, 1, 2].map((i) => [(a / Math.sqrt(3)) * Math.cos((i * 2 * Math.PI) / 3 + Math.PI / 2), (a / Math.sqrt(3)) * Math.sin((i * 2 * Math.PI) / 3 + Math.PI / 2)]);
    const V = [...tri.map(([x, z]) => [x, -c / 2, z]), ...tri.map(([x, z]) => [x, c / 2, z])];
    return { V, E: [[0, 1], [1, 2], [2, 0], [3, 4], [4, 5], [5, 3], [0, 3], [1, 4], [2, 5]] };
  }
  if (kind === 'pyramid') {
    const V = [[-a / 2, -c / 2, -a / 2], [a / 2, -c / 2, -a / 2], [a / 2, -c / 2, a / 2], [-a / 2, -c / 2, a / 2], [0, c / 2, 0]];
    return { V, E: [[0, 1], [1, 2], [2, 3], [3, 0], [0, 4], [1, 4], [2, 4], [3, 4]] };
  }
  if (kind === 'cone') {
    const base = ring(a, -c / 2);
    const V = [...base, [0, c / 2, 0]];
    const apex = base.length;
    return { V, E: [...loopEdges(0, base.length), ...[0, 4, 8, 12, 16, 20, 24, 28].map((i) => [i, apex])] };
  }
  // sphere
  const V = [];
  const E = [];
  for (const lat of [-60, -30, 0, 30, 60]) {
    const s = V.length;
    V.push(...ring(a * Math.cos((lat * Math.PI) / 180), a * Math.sin((lat * Math.PI) / 180)));
    E.push(...loopEdges(s, 32));
  }
  for (let k = 0; k < 6; k++) {
    const s = V.length;
    const ph = (k / 6) * Math.PI;
    for (let i = 0; i < 32; i++) {
      const th = (i / 32) * 2 * Math.PI;
      V.push([a * Math.cos(th) * Math.cos(ph), a * Math.sin(th), a * Math.cos(th) * Math.sin(ph)]);
    }
    E.push(...loopEdges(s, 32));
  }
  return { V, E };
}

function stats(kind, a, b, c) {
  if (kind === 'cuboid') return { V: a * b * c, S: 2 * (a * b + b * c + c * a), vf: 'V = abc', sf: 'S = 2(ab + bc + ca)', extra: `কর্ণ = √(a² + b² + c²) = ${fmt(Math.hypot(a, b, c), 2)}` };
  if (kind === 'prism') {
    const B = (Math.sqrt(3) / 4) * a * a;
    return { V: B * c, S: 2 * B + 3 * a * c, vf: 'V = (√3/4)a² × h', sf: 'S = 2·(√3/4)a² + 3ah', extra: `ভূমির ক্ষেত্রফল = ${fmt(B, 2)}` };
  }
  if (kind === 'pyramid') {
    const l = Math.hypot(c, a / 2);
    return { V: (a * a * c) / 3, S: a * a + 2 * a * l, vf: 'V = ⅓a²h', sf: 'S = a² + 2al', extra: `হেলানো উচ্চতা l = ${fmt(l, 2)}` };
  }
  if (kind === 'cone') {
    const l = Math.hypot(a, c);
    return { V: (Math.PI * a * a * c) / 3, S: Math.PI * a * (a + l), vf: 'V = ⅓πr²h', sf: 'S = πr(r + l)', extra: `হেলানো উচ্চতা l = ${fmt(l, 2)}` };
  }
  return { V: (4 / 3) * Math.PI * a ** 3, S: 4 * Math.PI * a * a, vf: 'V = ⁴⁄₃πr³', sf: 'S = 4πr²', extra: 'ঘনক্ষেত্রফল ÷ পৃষ্ঠতল = r/3' };
}

const KINDS = {
  cuboid: 'আয়তাকার ঘনবস্তু',
  prism: 'ত্রিভুজাকার প্রিজম',
  pyramid: 'বর্গাকার পিরামিড',
  cone: 'কোণক',
  sphere: 'গোলক',
};

function Solids({ theme }) {
  const [kind, setKind] = useState('cone');
  const [a, setA] = useState(3);
  const [b, setB] = useState(2);
  const [c, setC] = useState(4);
  const st = stats(kind, a, b, c);
  const aLabel = kind === 'cone' || kind === 'sphere' ? 'ব্যাসার্ধ r' : kind === 'cuboid' ? 'দৈর্ঘ্য a' : 'ভূমির বাহু a';
  return (
    <AnimStage
      theme={theme}
      resetKey={kind}
      staticT={2}
      title="ঘনবস্তু ঘুরিয়ে দেখো — আয়তন ও পৃষ্ঠতল"
      desc="ঘনবস্তু বাছাই করে মাপ বদলাও। ঘুরন্ত কাঠামো থেকে বাহু, তল ও শীর্ষ গুনতে পারবে; ডানে সূত্রে বসানো মান।"
      takeaway="প্রিজমের আয়তন = ভূমির ক্ষেত্রফল × উচ্চতা; পিরামিড ও কোণকের আয়তন একই ভূমি ও উচ্চতার প্রিজম/বেলনের ⅓। গোলকের আয়তন ⁴⁄₃πr³ — তিনটি সূত্রই “ভূমি × উচ্চতা”-এর আত্মীয়।"
      controls={
        <>
          <Segmented theme={theme} label="ঘনবস্তু" value={kind} onChange={setKind} options={Object.entries(KINDS).map(([v, l]) => ({ value: v, label: l }))} />
          <Slider label={aLabel} value={a} min={1} max={5} step={0.5} onChange={setA} format={(v) => v.toFixed(1)} />
          {kind === 'cuboid' && <Slider label="প্রস্থ b" value={b} min={1} max={5} step={0.5} onChange={setB} format={(v) => v.toFixed(1)} />}
          {kind !== 'sphere' && <Slider label={kind === 'cuboid' ? 'উচ্চতা c' : 'উচ্চতা h'} value={c} min={1} max={6} step={0.5} onChange={setC} format={(v) => v.toFixed(1)} />}
        </>
      }
      readouts={
        <>
          <Readout label="আয়তন" value={`${fmt(st.V, 2)} ঘন একক`} />
          <Readout label="সমগ্র পৃষ্ঠতল" value={`${fmt(st.S, 2)} বর্গ একক`} tone="sky" />
        </>
      }
    >
      {(t, P) => {
        const { V, E } = mesh(kind, a, b, c);
        const yaw = t * 0.6;
        const pitch = 0.42;
        const size = Math.max(a * (kind === 'cuboid' ? 1 : 2), b, c, kind === 'sphere' ? 2 * a : 0) || 1;
        const s = 210 / size;
        const proj = ([x, y, z]) => {
          const x1 = x * Math.cos(yaw) - z * Math.sin(yaw);
          const z1 = x * Math.sin(yaw) + z * Math.cos(yaw);
          const y2 = y * Math.cos(pitch) - z1 * Math.sin(pitch);
          const z2 = y * Math.sin(pitch) + z1 * Math.cos(pitch);
          return [220 + x1 * s, 175 - y2 * s, z2];
        };
        const Pv = V.map(proj);
        return (
          <g>
            <ellipse cx={220} cy={175 + (kind === 'sphere' ? a : c / 2) * s * Math.cos(pitch) + 14} rx={150} ry={14} fill={P.ink} opacity={0.06} />
            {E.map(([i, j], n) => {
              const back = (Pv[i][2] + Pv[j][2]) / 2 > 0;
              return (
                <line
                  key={n}
                  x1={Pv[i][0]}
                  y1={Pv[i][1]}
                  x2={Pv[j][0]}
                  y2={Pv[j][1]}
                  stroke={kind === 'sphere' ? P.sky : P.emerald}
                  strokeWidth={kind === 'sphere' ? 1.6 : back ? 1.6 : 3}
                  strokeDasharray={back && kind !== 'sphere' ? '5 4' : ''}
                  opacity={back ? 0.55 : 1}
                />
              );
            })}
            <rect x={436} y={20} width={196} height={190} rx={14} fill={P.panel} stroke={P.line} />
            <Label x={450} y={46} P={P} size={14} anchor="start" weight={700}>
              {KINDS[kind]}
            </Label>
            <Label x={450} y={78} P={P} size={13} anchor="start" color={P.muted}>
              {st.vf}
            </Label>
            <Label x={450} y={102} P={P} size={18} anchor="start" weight={700} color={P.emerald}>
              = {fmt(st.V, 2)}
            </Label>
            <Label x={450} y={134} P={P} size={13} anchor="start" color={P.muted}>
              {st.sf}
            </Label>
            <Label x={450} y={158} P={P} size={18} anchor="start" weight={700} color={P.sky}>
              = {fmt(st.S, 2)}
            </Label>
            <Label x={450} y={192} P={P} size={12} anchor="start" color={P.muted}>
              {st.extra}
            </Label>
            <Label x={220} y={330} P={P} size={12} color={P.muted}>
              ভাঙা রেখা = পেছনের (লুকানো) ধার
            </Label>
          </g>
        );
      }}
    </AnimStage>
  );
}

export default function HMathAnim13({ theme }) {
  return (
    <AnimList>
      <Solids theme={theme} />
    </AnimList>
  );
}
