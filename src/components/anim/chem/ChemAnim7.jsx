import React, { useCallback, useRef, useState } from 'react';
import { AnimStage, AnimList, Slider, Segmented, Label, rng } from '../kit.jsx';

const BOX = { x0: 20, y0: 20, x1: 380, y1: 320 };
const R = 9;

function makeSim(conc, temp) {
  const r = rng(conc * 13 + temp);
  const k = 0.6 + temp / 60; // temperature → speed factor
  const ps = [];
  for (let i = 0; i < conc * 2; i++) {
    const a = r() * Math.PI * 2;
    const v = 55 * k * (0.35 + r() * 1.3);
    ps.push({
      x: BOX.x0 + 20 + r() * (BOX.x1 - BOX.x0 - 40),
      y: BOX.y0 + 20 + r() * (BOX.y1 - BOX.y0 - 40),
      vx: Math.cos(a) * v,
      vy: Math.sin(a) * v,
      type: i % 2 ? 'B' : 'A',
      flash: 0,
    });
  }
  return { ps, time: 0, made: 0, hits: 0, history: [[0, 0]], sparks: [] };
}

function step(s, dt, ea) {
  s.time += dt;
  const ps = s.ps;
  for (const p of ps) {
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    const rr = p.type === 'P' ? R * 1.3 : R;
    if (p.x < BOX.x0 + rr) (p.x = BOX.x0 + rr), (p.vx = Math.abs(p.vx));
    if (p.x > BOX.x1 - rr) (p.x = BOX.x1 - rr), (p.vx = -Math.abs(p.vx));
    if (p.y < BOX.y0 + rr) (p.y = BOX.y0 + rr), (p.vy = Math.abs(p.vy));
    if (p.y > BOX.y1 - rr) (p.y = BOX.y1 - rr), (p.vy = -Math.abs(p.vy));
    p.flash = Math.max(0, p.flash - dt * 2);
  }
  for (let i = 0; i < ps.length; i++) {
    for (let j = i + 1; j < ps.length; j++) {
      const a = ps[i];
      const b = ps[j];
      if (!a || !b) continue;
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const d = Math.hypot(dx, dy);
      if (d === 0 || d > R * 2.1) continue;
      const nx = dx / d;
      const ny = dy / d;
      const rel = (a.vx - b.vx) * nx + (a.vy - b.vy) * ny;
      if (rel <= 0) continue; // already separating
      s.hits += 1;
      const pair = (a.type === 'A' && b.type === 'B') || (a.type === 'B' && b.type === 'A');
      if (pair && rel > ea) {
        // successful collision → product
        a.type = 'P';
        a.vx = (a.vx + b.vx) / 2;
        a.vy = (a.vy + b.vy) / 2;
        a.flash = 1;
        s.sparks.push({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, t: s.time });
        ps.splice(j, 1);
        s.made += 1;
        j -= 1;
        continue;
      }
      // elastic bounce (equal masses)
      a.vx -= rel * nx;
      a.vy -= rel * ny;
      b.vx += rel * nx;
      b.vy += rel * ny;
    }
  }
  s.sparks = s.sparks.filter((sp) => s.time - sp.t < 0.6);
  const last = s.history[s.history.length - 1];
  if (s.time - last[0] > 0.25) s.history.push([s.time, s.made]);
}

function Collisions({ theme }) {
  const [temp, setTemp] = useState(30);
  const [conc, setConc] = useState(12);
  const [cat, setCat] = useState(false);
  const sim = useRef(null);
  const init = useCallback(() => {
    sim.current = makeSim(conc, temp);
  }, [conc, temp]);
  if (!sim.current) init();
  const ea = cat ? 70 : 118;

  return (
    <AnimStage
      theme={theme}
      viewBox="0 0 640 340"
      resetKey={`${temp}-${conc}-${cat}`}
      onReset={init}
      onTick={(dt) => step(sim.current, dt, ea)}
      staticT={0}
      title="সংঘর্ষ তত্ত্ব: বিক্রিয়ার হার কীসে বাড়ে?"
      desc="লাল (A) আর নীল (B) কণা ছুটে বেড়ায়। যথেষ্ট জোরে (সক্রিয়ন শক্তির বেশি) ধাক্কা লাগলেই তারা জুড়ে সবুজ উৎপাদ (AB) হয়। তাপমাত্রা, ঘনমাত্রা আর প্রভাবক বদলে ডানের লেখচিত্রে হার তুলনা করো।"
      takeaway="তাপমাত্রা বাড়ালে কণা দ্রুত চলে, বেশি সংঘর্ষ সক্রিয়ন শক্তি পার হয়। ঘনমাত্রা বাড়ালে সংঘর্ষ বেশি হয়। প্রভাবক সক্রিয়ন শক্তি কমিয়ে দেয় — নিজে খরচ না হয়েও বিক্রিয়া দ্রুত করে।"
      controls={
        <>
          <Slider label="তাপমাত্রা" value={temp} min={10} max={90} step={10} unit="°C" onChange={setTemp} />
          <Slider label="ঘনমাত্রা (প্রতিটি বিক্রিয়ক কণা)" value={conc} min={6} max={20} onChange={setConc} />
          <Segmented
            theme={theme}
            label="প্রভাবক"
            value={cat}
            onChange={setCat}
            options={[
              { value: false, label: 'ছাড়া' },
              { value: true, label: 'সহ (Ea কম)' },
            ]}
          />
        </>
      }
    >
      {(t, P) => {
        const s = sim.current;
        const gx0 = 420;
        const gx1 = 620;
        const gy0 = 290;
        const gy1 = 60;
        const maxT = Math.max(20, s.time);
        const pts = s.history.map(([ht, n]) => `${gx0 + (ht / maxT) * (gx1 - gx0)},${gy0 - (n / conc) * (gy0 - gy1)}`).join(' ');
        return (
          <g>
            <rect x={BOX.x0} y={BOX.y0} width={BOX.x1 - BOX.x0} height={BOX.y1 - BOX.y0} rx={10} fill={P.panel} stroke={P.line} strokeWidth={2} />
            {s.sparks.map((sp, i) => (
              <circle key={i} cx={sp.x} cy={sp.y} r={10 + (s.time - sp.t) * 40} fill="none" stroke={P.amber} strokeWidth={3} opacity={1 - (s.time - sp.t) / 0.6} />
            ))}
            {s.ps.map((p, i) =>
              p.type === 'P' ? (
                <g key={i}>
                  <circle cx={p.x - 5} cy={p.y} r={R} fill={P.emerald} />
                  <circle cx={p.x + 5} cy={p.y} r={R} fill={P.emerald} />
                  {p.flash > 0 && <circle cx={p.x} cy={p.y} r={18} fill={P.amber} opacity={p.flash * 0.4} />}
                </g>
              ) : (
                <circle key={i} cx={p.x} cy={p.y} r={R} fill={p.type === 'A' ? P.rose : P.blue} />
              )
            )}

            {/* product-vs-time graph */}
            <line x1={gx0} y1={gy0} x2={gx1} y2={gy0} stroke={P.line} strokeWidth={2} />
            <line x1={gx0} y1={gy0} x2={gx0} y2={gy1} stroke={P.line} strokeWidth={2} />
            <polyline points={pts} fill="none" stroke={P.emerald} strokeWidth={3} strokeLinejoin="round" />
            <Label x={gx0} y={44} P={P} size={13} anchor="start" color={P.muted}>
              উৎপাদ (AB) সংখ্যা
            </Label>
            <Label x={gx1} y={312} P={P} size={13} anchor="end" color={P.muted}>
              সময় →
            </Label>
            <Label x={gx0 + 8} y={gy1 + 22} P={P} size={26} weight={700} anchor="start" color={P.emerald}>
              {s.made}
            </Label>
            <Label x={gx0 + 8} y={gy1 + 42} P={P} size={12} anchor="start" color={P.muted}>
              সফল সংঘর্ষ / মোট {s.hits}
            </Label>
            <Label x={gx1} y={gy1 + 22} P={P} size={13} anchor="end" color={P.muted}>
              {s.time.toFixed(0)} s
            </Label>
          </g>
        );
      }}
    </AnimStage>
  );
}

export default function ChemAnim7({ theme }) {
  return (
    <AnimList>
      <Collisions theme={theme} />
    </AnimList>
  );
}
