import React, { useState } from 'react';
import { AnimStage, AnimList, Slider, Segmented, Readout, Label, seg, easeInOut, lerp, bn } from '../kit.jsx';

const ELEMENTS = [
  ['H', 'হাইড্রোজেন', 1], ['He', 'হিলিয়াম', 4], ['Li', 'লিথিয়াম', 7], ['Be', 'বেরিলিয়াম', 9], ['B', 'বোরন', 11],
  ['C', 'কার্বন', 12], ['N', 'নাইট্রোজেন', 14], ['O', 'অক্সিজেন', 16], ['F', 'ফ্লোরিন', 19], ['Ne', 'নিয়ন', 20],
  ['Na', 'সোডিয়াম', 23], ['Mg', 'ম্যাগনেসিয়াম', 24], ['Al', 'অ্যালুমিনিয়াম', 27], ['Si', 'সিলিকন', 28], ['P', 'ফসফরাস', 31],
  ['S', 'সালফার', 32], ['Cl', 'ক্লোরিন', 35], ['Ar', 'আর্গন', 40], ['K', 'পটাশিয়াম', 39], ['Ca', 'ক্যালসিয়াম', 40],
];
const SUB = [['1s', 2], ['2s', 2], ['2p', 6], ['3s', 2], ['3p', 6], ['4s', 2]];
const SUP = { 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶' };

function shells(Z) {
  const caps = Z <= 18 ? [2, 8, 8] : [2, 8, 8, 2];
  const out = [];
  let left = Z;
  for (const c of caps) {
    if (left <= 0) break;
    out.push(Math.min(c, left));
    left -= c;
  }
  return out;
}
function subshells(Z) {
  let left = Z;
  const parts = [];
  for (const [name, cap] of SUB) {
    if (left <= 0) break;
    const n = Math.min(cap, left);
    parts.push(`${name}${SUP[n]}`);
    left -= n;
  }
  return parts.join(' ');
}
const RADII = [46, 78, 110, 142];

function BohrAtom({ theme }) {
  const [Z, setZ] = useState(11);
  const [mode, setMode] = useState('orbit');
  const [sym, name, A] = ELEMENTS[Z - 1];
  const sh = shells(Z);
  const N = A - Z;
  return (
    <AnimStage
      theme={theme}
      resetKey={`${Z}-${mode}`}
      staticT={mode === 'jump' ? 2.2 : 1}
      title="বোর পরমাণু মডেল: শক্তিস্তরে ইলেকট্রন বিন্যাস"
      desc="পারমাণবিক সংখ্যা বদলাও — প্রতিটি শক্তিস্তরে (K, L, M, N) কয়টি ইলেকট্রন ঘোরে তা দেখো। “শক্তি শোষণ-বিকিরণ” চালু করলে ইলেকট্রনের লাফ দেখা যাবে।"
      takeaway="ইলেকট্রন নির্দিষ্ট শক্তিস্তরেই ঘোরে। শক্তি শোষণ করলে উপরের স্তরে লাফ দেয়, ফিরে আসার সময় ঠিক সেই পরিমাণ শক্তি আলো হিসেবে বিকিরণ করে (ΔE = E₂ − E₁ = hν)।"
      readouts={
        <>
          <Readout label="প্রোটন" value={Z} tone="rose" />
          <Readout label="নিউট্রন" value={N} />
          <Readout label="ইলেকট্রন" value={Z} tone="sky" />
          <Readout label="বিন্যাস" value={sh.join(', ')} tone="amber" />
        </>
      }
      controls={
        <>
          <Slider label="পারমাণবিক সংখ্যা (Z)" value={Z} min={1} max={20} onChange={setZ} format={(v) => `${v} — ${ELEMENTS[v - 1][0]}`} />
          <Segmented
            theme={theme}
            label="দেখাও"
            value={mode}
            onChange={setMode}
            options={[
              { value: 'orbit', label: 'কক্ষপথে ঘূর্ণন' },
              { value: 'jump', label: 'শক্তি শোষণ-বিকিরণ' },
            ]}
          />
        </>
      }
    >
      {(time, P) => {
        const cx = 200;
        const cy = 170;
        const nuc = Math.min(A, 40);
        const outer = sh.length - 1;
        const cyc = time % 6;
        const up = easeInOut(seg(cyc, 1, 1.6));
        const down = easeInOut(seg(cyc, 3, 3.5));
        const jumpR = mode === 'jump' ? lerp(RADII[outer], RADII[outer + 1] ?? 164, up - down) : null;
        const absorbing = mode === 'jump' && cyc < 1;
        const emitting = mode === 'jump' && cyc > 3.3 && cyc < 5.5;
        return (
          <g>
            {RADII.map((r, i) => (
              <g key={r}>
                <circle cx={cx} cy={cy} r={r} fill="none" stroke={i < sh.length ? P.line : P.faint} strokeWidth={i < sh.length ? 2 : 1} strokeDasharray={i < sh.length ? '' : '4 6'} />
                <Label x={cx + r * 0.72 + 6} y={cy - r * 0.72 - 2} P={P} size={13} color={P.muted}>
                  {'KLMN'[i]}
                </Label>
              </g>
            ))}
            {/* nucleus */}
            {Array.from({ length: nuc }, (_, i) => {
              const a = i * 2.39996;
              const rr = 3.3 * Math.sqrt(i);
              const isP = (i * Z) % A < Z;
              return <circle key={i} cx={cx + Math.cos(a) * rr} cy={cy + Math.sin(a) * rr} r={4.6} fill={isP ? P.rose : P.muted} stroke={P.stage} strokeWidth={0.8} />;
            })}
            {/* electrons */}
            {sh.map((count, s) =>
              Array.from({ length: count }, (_, i) => {
                const a = (i / count) * Math.PI * 2 + time * (1.5 / (s + 1));
                const r = jumpR && s === outer && i === 0 ? jumpR : RADII[s];
                const hot = jumpR && s === outer && i === 0;
                return (
                  <g key={`${s}-${i}`}>
                    {hot && <circle cx={cx + Math.cos(a) * r} cy={cy + Math.sin(a) * r} r={13} fill={P.amber} opacity={0.3} />}
                    <circle cx={cx + Math.cos(a) * r} cy={cy + Math.sin(a) * r} r={6} fill={hot ? P.amber : P.sky} />
                  </g>
                );
              })
            )}
            {/* photons */}
            {absorbing && (
              <path
                d={Array.from({ length: 30 }, (_, i) => `${i ? 'L' : 'M'}${-40 + cyc * 150 + i * 4} ${60 + Math.sin(i * 0.9 - time * 12) * 7}`).join(' ')}
                fill="none"
                stroke={P.amber}
                strokeWidth={3}
              />
            )}
            {emitting && (
              <path
                d={Array.from({ length: 30 }, (_, i) => `${i ? 'L' : 'M'}${cx + 30 + (cyc - 3.3) * 120 + i * 4} ${300 + Math.sin(i * 0.9 - time * 12) * 7}`).join(' ')}
                fill="none"
                stroke={P.amber}
                strokeWidth={3}
              />
            )}
            {mode === 'jump' && (
              <Label x={cx} y={24} P={P} size={14} color={P.amber} weight={700}>
                {cyc < 1.6 ? 'শক্তি শোষণ → উপরের স্তরে লাফ' : cyc < 3 ? 'উত্তেজিত অবস্থা' : cyc < 5.5 ? 'নিচে নামা → আলো বিকিরণ' : ''}
              </Label>
            )}

            {/* element card */}
            <g>
              <rect x={410} y={52} width={196} height={236} rx={16} fill={P.panel} stroke={P.line} strokeWidth={2} />
              <Label x={428} y={84} P={P} size={16} anchor="start" color={P.muted}>
                Z = {Z}
              </Label>
              <Label x={590} y={84} P={P} size={16} anchor="end" color={P.muted}>
                A = {A}
              </Label>
              <Label x={508} y={156} P={P} size={64} weight={700} color={P.emerald}>
                {sym}
              </Label>
              <Label x={508} y={190} P={P} size={18} weight={700}>
                {name}
              </Label>
              <line x1={428} y1={208} x2={588} y2={208} stroke={P.line} />
              <Label x={508} y={236} P={P} size={15} color={P.muted}>
                {sh.map((n, i) => `${'KLMN'[i]}${bn(n)}`).join('  ')}
              </Label>
              <Label x={508} y={266} P={P} size={14} weight={600}>
                {subshells(Z)}
              </Label>
            </g>
          </g>
        );
      }}
    </AnimStage>
  );
}

export default function ChemAnim3({ theme }) {
  return (
    <AnimList>
      <BohrAtom theme={theme} />
    </AnimList>
  );
}
