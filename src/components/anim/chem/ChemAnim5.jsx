import React, { useState } from 'react';
import { AnimStage, AnimList, Segmented, Label, Arrow, seg, easeInOut, lerp } from '../kit.jsx';

const SHELL_R = [20, 38, 56];

function Atom({ cx, cy, shells, P, color, time, skipSlot, fadeOuter = 1, label, charge }) {
  return (
    <g>
      {shells.map((count, s) => {
        const R = SHELL_R[s];
        const outer = s === shells.length - 1;
        return (
          <g key={s} opacity={outer ? fadeOuter : 1}>
            <circle cx={cx} cy={cy} r={R} fill="none" stroke={P.line} strokeWidth={1.8} />
            {Array.from({ length: count }, (_, i) => {
              const slots = outer && skipSlot != null ? 8 : count;
              let idx = i;
              if (outer && skipSlot != null && i >= skipSlot) idx = i + 1;
              const a = (idx / slots) * Math.PI * 2 + (outer ? 0 : time * 0.8);
              return <circle key={i} cx={cx + Math.cos(a) * R} cy={cy + Math.sin(a) * R} r={4.5} fill={color} />;
            })}
          </g>
        );
      })}
      <circle cx={cx} cy={cy} r={11} fill={P.rose} opacity={0.9} />
      <Label x={cx} y={cy + 92} P={P} size={18} weight={700}>
        {label}
        {charge && <tspan fill={charge === '+' ? P.rose : P.blue}>{charge === '+' ? '⁺' : '⁻'}</tspan>}
      </Label>
    </g>
  );
}

function Bonds({ theme }) {
  const [mode, setMode] = useState('ionic');
  const CYCLE = 10;
  return (
    <AnimStage
      theme={theme}
      resetKey={mode}
      staticT={7}
      title={mode === 'ionic' ? 'আয়নিক বন্ধন: Na ইলেকট্রন দেয়, Cl নেয়' : 'সমযোজী বন্ধন: দুই H পরমাণু ইলেকট্রন ভাগাভাগি করে'}
      desc={
        mode === 'ionic'
          ? 'সোডিয়ামের শেষ স্তরের একমাত্র ইলেকট্রন ক্লোরিনে চলে যায়। দুজনেই নিকটতম নিষ্ক্রিয় গ্যাসের মতো স্থিতিশীল ইলেকট্রন বিন্যাস পায়, তারপর বিপরীত আধানের আকর্ষণে কাছে আসে।'
        : 'প্রতিটি H পরমাণুর একটি করে ইলেকট্রন আছে। কাছে এলে কক্ষপথ মিশে যায় আর ইলেকট্রন জোড়া দুই নিউক্লিয়াসের চারপাশেই ঘোরে।'
      }
      takeaway={
        mode === 'ionic'
          ? 'ধাতু (Na: 2,8,1) ইলেকট্রন ত্যাগ করে Na⁺ (2,8) এবং অধাতু (Cl: 2,8,7) ইলেকট্রন গ্রহণ করে Cl⁻ (2,8,8) হয়। বিপরীত আধানের স্থির বৈদ্যুতিক আকর্ষণই আয়নিক বন্ধন।'
          : 'সমযোজী বন্ধনে ইলেকট্রন কেউ পুরোপুরি নেয় না — জোড়ায় ভাগ করে। ফলে প্রতিটি H দুটি ইলেকট্রন পেয়ে হিলিয়ামের মতো স্থিতিশীল হয়।'
      }
      controls={
        <Segmented
          theme={theme}
          label="বন্ধনের ধরন"
          value={mode}
          onChange={setMode}
          options={[
            { value: 'ionic', label: 'আয়নিক (NaCl)' },
            { value: 'covalent', label: 'সমযোজী (H₂)' },
          ]}
        />
      }
    >
      {(time, P) => {
        const t = time % CYCLE;
        if (mode === 'ionic') {
          const move = easeInOut(seg(t, 1.4, 3.4));
          const ionize = seg(t, 3.4, 4.2);
          const close = easeInOut(seg(t, 4.6, 6.2));
          const naX = lerp(170, 262, close);
          const clX = lerp(460, 372, close);
          const start = { x: naX + SHELL_R[2], y: 160 };
          const end = { x: clX - SHELL_R[2], y: 160 };
          const ex =
            move < 1
              ? (1 - move) ** 2 * start.x + 2 * (1 - move) * move * 315 + move ** 2 * end.x
              : end.x;
          const ey = move < 1 ? (1 - move) ** 2 * start.y + 2 * (1 - move) * move * 50 + move ** 2 * end.y : end.y;
          return (
            <g>
              <Atom cx={naX} cy={160} shells={[2, 8, 0]} P={P} color={P.sky} time={time} fadeOuter={1 - ionize} label="Na" charge={ionize > 0.5 ? '+' : null} />
              <Atom cx={clX} cy={160} shells={[2, 8, 7]} P={P} color={P.emerald} time={time} skipSlot={4} label="Cl" charge={ionize > 0.5 ? '−' : null} />
              {/* the travelling electron (hides Na's own valence dot once it leaves) */}
              {move > 0 && <circle cx={ex} cy={ey} r={13} fill={P.amber} opacity={0.25} />}
              <circle cx={move > 0 ? ex : naX + SHELL_R[2]} cy={move > 0 ? ey : 160} r={5.5} fill={P.amber} />
              {t < 1.4 && (
                <Label x={315} y={40} P={P} size={14} color={P.muted}>
                  Na: ২, ৮, ১ &nbsp;&nbsp;|&nbsp;&nbsp; Cl: ২, ৮, ৭
                </Label>
              )}
              {move > 0 && move < 1 && (
                <Label x={315} y={36} P={P} size={14} weight={700} color={P.amber}>
                  e⁻ স্থানান্তর
                </Label>
              )}
              {ionize >= 1 && close < 1 && (
                <g>
                  <Arrow x1={naX + 70} y1={300} x2={naX + 110} y2={300} color={P.rose} />
                  <Arrow x1={clX - 70} y1={300} x2={clX - 110} y2={300} color={P.blue} />
                  <Label x={315} y={305} P={P} size={13} color={P.muted}>
                    আকর্ষণ
                  </Label>
                </g>
              )}
              {close >= 1 && (
                <Label x={317} y={36} P={P} size={16} weight={700} color={P.emerald}>
                  Na⁺Cl⁻ — আয়নিক বন্ধন
                </Label>
              )}
            </g>
          );
        }
        // covalent H2
        const approach = easeInOut(seg(t, 1, 3.2));
        const aX = lerp(150, 284, approach);
        const bX = lerp(490, 356, approach);
        const mid = (aX + bX) / 2;
        const shared = seg(t, 3.2, 3.8);
        const R = 44;
        const electron = (k) => {
          if (shared <= 0) {
            const cx = k === 0 ? aX : bX;
            const a = time * 2.2 + k * Math.PI;
            return [cx + Math.cos(a) * R, 160 + Math.sin(a) * R];
          }
          const s = time * 2.2 + k * Math.PI;
          const A = (bX - aX) / 2 + R;
          const d = 1 + Math.sin(s) ** 2;
          const fx = mid + (A * Math.cos(s)) / d;
          const fy = 160 + (A * Math.sin(s) * Math.cos(s)) / d * 1.6;
          const ox = k === 0 ? aX + Math.cos(s) * R : bX + Math.cos(s) * R;
          const oy = 160 + Math.sin(s) * R;
          return [lerp(ox, fx, shared), lerp(oy, fy, shared)];
        };
        const [e1x, e1y] = electron(0);
        const [e2x, e2y] = electron(1);
        return (
          <g>
            <ellipse cx={mid} cy={160} rx={(bX - aX) / 2 + R + 8} ry={R + 12} fill={P.emerald} opacity={0.1 * shared} />
            <circle cx={aX} cy={160} r={R} fill={P.sky} opacity={0.1} stroke={P.line} strokeWidth={1.8} />
            <circle cx={bX} cy={160} r={R} fill={P.sky} opacity={0.1} stroke={P.line} strokeWidth={1.8} />
            <circle cx={aX} cy={160} r={10} fill={P.rose} />
            <circle cx={bX} cy={160} r={10} fill={P.rose} />
            <circle cx={e1x} cy={e1y} r={6} fill={P.sky} />
            <circle cx={e2x} cy={e2y} r={6} fill={P.amber} />
            <Label x={aX} y={250} P={P} size={18} weight={700}>
              H
            </Label>
            <Label x={bX} y={250} P={P} size={18} weight={700}>
              H
            </Label>
            {shared >= 1 && (
              <g>
                <Label x={mid} y={300} P={P} size={22} weight={700} color={P.emerald}>
                  H — H
                </Label>
                <Label x={mid} y={52} P={P} size={15} weight={700} color={P.emerald}>
                  ভাগাভাগি করা ইলেকট্রন জোড় = একটি সমযোজী বন্ধন
                </Label>
              </g>
            )}
          </g>
        );
      }}
    </AnimStage>
  );
}

export default function ChemAnim5({ theme }) {
  return (
    <AnimList>
      <Bonds theme={theme} />
    </AnimList>
  );
}
