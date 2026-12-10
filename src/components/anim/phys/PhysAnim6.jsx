import React, { useCallback, useRef, useState } from 'react';
import { AnimStage, AnimList, Segmented, Label } from '../kit.jsx';

const N = 40;
const MATERIALS = {
  copper: { label: 'তামা', of: 'তামার', k: 1.0 },
  iron: { label: 'লোহা', of: 'লোহার', k: 0.32 },
  glass: { label: 'কাচ', of: 'কাচের', k: 0.06 },
};
const PINS = [0.15, 0.32, 0.5, 0.68, 0.85];

function heatColor(v) {
  // 0 → cool blue, 0.5 → amber, 1 → red
  const stops = [
    [56, 189, 248],
    [251, 191, 36],
    [239, 68, 68],
  ];
  const k = Math.max(0, Math.min(1, v)) * 2;
  const i = Math.min(1, Math.floor(k));
  const f = k - i;
  const c = stops[i].map((a, j) => Math.round(a + (stops[i + 1][j] - a) * f));
  return `rgb(${c.join(',')})`;
}

function Conduction({ theme }) {
  const [mat, setMat] = useState('copper');
  const sim = useRef(null);
  const init = useCallback(() => {
    sim.current = { T: new Array(N).fill(0), time: 0, dropped: PINS.map(() => null) };
  }, []);
  if (!sim.current) init();

  const tick = (dt) => {
    const s = sim.current;
    const k = MATERIALS[mat].k * 90;
    const sub = 40;
    const h = dt / sub;
    for (let n = 0; n < sub; n++) {
      const T = s.T;
      const next = T.slice();
      next[0] = T[0] + (1 - T[0]) * h * 3; // flame keeps the end hot
      for (let i = 1; i < N - 1; i++) next[i] = T[i] + k * h * (T[i - 1] - 2 * T[i] + T[i + 1]);
      next[N - 1] = T[N - 1] + k * h * (T[N - 2] - T[N - 1]);
      s.T = next;
    }
    s.time += dt;
    PINS.forEach((p, i) => {
      if (s.dropped[i] == null && s.T[Math.round(p * (N - 1))] > 0.3) s.dropped[i] = s.time;
    });
  };

  return (
    <AnimStage
      theme={theme}
      resetKey={mat}
      onReset={init}
      onTick={tick}
      staticT={0}
      title="তাপের পরিবহন: কোন দণ্ডে তাপ সবচেয়ে দ্রুত ছোটে?"
      desc="দণ্ডের এক প্রান্ত শিখায় গরম হচ্ছে। দণ্ডের গায়ে মোম দিয়ে লাগানো পিনগুলো তাপ পৌঁছালে একে একে খসে পড়ে। উপাদান বদলে তুলনা করো।"
      takeaway="পরিবহনে কণাগুলো নিজের জায়গা ছাড়ে না — গরম কণা জোরে কেঁপে পাশের কণাকে ধাক্কা দিয়ে শক্তি দেয়। ধাতুতে মুক্ত ইলেকট্রন থাকায় তাপ দ্রুত ছড়ায়; কাচের মতো অপরিবাহীতে খুব ধীরে।"
      controls={
        <Segmented
          theme={theme}
          label="দণ্ডের উপাদান"
          value={mat}
          onChange={setMat}
          options={Object.entries(MATERIALS).map(([v, o]) => ({ value: v, label: o.label }))}
        />
      }
    >
      {(t, P) => {
        const s = sim.current;
        const x0 = 110;
        const x1 = 590;
        const cw = (x1 - x0) / N;
        const fallen = s.dropped.filter((d) => d != null).length;
        return (
          <g>
            {/* stand + burner */}
            <rect x={96} y={262} width={76} height={16} rx={4} fill={P.muted} />
            <rect x={124} y={222} width={20} height={42} fill={P.muted} />
            {[0, 1, 2].map((i) => {
              const h = 34 + Math.sin(t * 10 + i * 2) * 6;
              return (
                <path
                  key={i}
                  d={`M${122 + i * 8} 222 q-10 -${h * 0.6} ${4} -${h} q14 ${h * 0.4} ${4} ${h}`}
                  fill={i === 1 ? P.amber : P.orange}
                  opacity={0.85}
                />
              );
            })}
            {/* rod cells */}
            {s.T.map((v, i) => (
              <rect key={i} x={x0 + i * cw} y={150} width={cw + 0.5} height={34} fill={heatColor(v)} />
            ))}
            <rect x={x0} y={150} width={x1 - x0} height={34} rx={4} fill="none" stroke={P.muted} strokeWidth={2} />
            {/* vibrating particles */}
            {Array.from({ length: 24 }, (_, i) => {
              const ci = Math.round((i / 23) * (N - 1));
              const amp = 0.6 + s.T[ci] * 4;
              return (
                <circle
                  key={i}
                  cx={x0 + 10 + (i / 23) * (x1 - x0 - 20) + Math.sin(t * 25 + i * 1.7) * amp}
                  cy={167 + Math.cos(t * 23 + i) * amp}
                  r={4.5}
                  fill="#fff"
                  opacity={0.85}
                />
              );
            })}
            {/* wax pins */}
            {PINS.map((p, i) => {
              const x = x0 + p * (x1 - x0);
              const d = s.dropped[i];
              const fall = d == null ? 0 : Math.min(1, (s.time - d) / 0.6);
              const y = 184 + fall * fall * 110;
              return (
                <g key={p} opacity={d == null ? 1 : 1 - Math.max(0, fall - 0.85) * 4}>
                  <circle cx={x} cy={y + 4} r={6} fill="#fef3c7" stroke={P.amber} />
                  <line x1={x} y1={y + 8} x2={x} y2={y + 34} stroke={P.muted} strokeWidth={2.5} />
                </g>
              );
            })}
            <Label x={x1} y={132} P={P} size={14} anchor="end" weight={700}>
              {MATERIALS[mat].of} দণ্ড • {s.time.toFixed(1)} s
            </Label>
            <Label x={x0} y={132} P={P} size={13} anchor="start" color={P.rose} weight={700}>
              গরম প্রান্ত
            </Label>
            <Label x={x0} y={60} P={P} size={15} anchor="start" weight={700} color={fallen === PINS.length ? P.emerald : P.muted}>
              খসে পড়া পিন: {fallen} / {PINS.length}
            </Label>
            {/* legend */}
            <defs>
              <linearGradient id="heatbar">
                <stop offset="0%" stopColor={heatColor(0)} />
                <stop offset="50%" stopColor={heatColor(0.5)} />
                <stop offset="100%" stopColor={heatColor(1)} />
              </linearGradient>
            </defs>
            <rect x={430} y={40} width={160} height={10} rx={5} fill="url(#heatbar)" />
            <Label x={430} y={68} P={P} size={12} anchor="start" color={P.muted}>
              ঠান্ডা
            </Label>
            <Label x={590} y={68} P={P} size={12} anchor="end" color={P.muted}>
              গরম
            </Label>
          </g>
        );
      }}
    </AnimStage>
  );
}

export default function PhysAnim6({ theme }) {
  return (
    <AnimList>
      <Conduction theme={theme} />
    </AnimList>
  );
}
