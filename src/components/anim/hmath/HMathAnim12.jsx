import React, { useState } from 'react';
import { AnimStage, AnimList, Slider, Segmented, Readout, Label, Arrow, seg, easeInOut, lerp } from '../kit.jsx';
import { scale, Axes, fmt } from '../mkit.jsx';

function Vectors({ theme }) {
  const [mode, setMode] = useState('add');
  const [ux, setUx] = useState(4);
  const [uy, setUy] = useState(1);
  const [vx, setVx] = useState(1);
  const [vy, setVy] = useState(3);
  const [k, setK] = useState(2);
  const S = scale([40, 14, 420, 310], [-6, 8], [-5, 7]);
  const len = (x, y) => Math.hypot(x, y);
  const res = mode === 'add' ? [ux + vx, uy + vy] : mode === 'sub' ? [ux - vx, uy - vy] : [k * ux, k * uy];
  return (
    <AnimStage
      theme={theme}
      resetKey={mode}
      staticT={4}
      title={mode === 'add' ? 'ভেক্টর যোগ: ত্রিভুজ ও সামান্তরিক বিধি' : mode === 'sub' ? 'ভেক্টর বিয়োগ: u − v = u + (−v)' : 'স্কেলার গুণিতক: k·u'}
      desc={mode === 'add' ? 'v ভেক্টরটি সরে গিয়ে u-এর মাথায় বসে (ত্রিভুজ বিধি)। আবার u ও v একই বিন্দু থেকে শুরু করলে সামান্তরিকের কর্ণই লব্ধি (সামান্তরিক বিধি)।' : mode === 'sub' ? 'v-কে উল্টে (−v) বানিয়ে u-এর সাথে যোগ করো। লব্ধি v-এর মাথা থেকে u-এর মাথা পর্যন্ত।' : 'k ধনাত্মক হলে দিক একই থাকে, দৈর্ঘ্য |k| গুণ হয়; k ঋণাত্মক হলে দিক উল্টে যায়।'}
      takeaway="ভেক্টরের মান ও দিক দুটোই আছে, তাই সাধারণ সংখ্যার মতো যোগ হয় না — মাথা-লেজ জুড়ে যোগ হয়। উপাংশে লিখলে সহজ: (a, b) + (c, d) = (a + c, b + d), আর u + v = v + u (বিনিময়)।"
      controls={
        <>
          <Segmented theme={theme} label="প্রক্রিয়া" value={mode} onChange={setMode} options={[{ value: 'add', label: 'u + v' }, { value: 'sub', label: 'u − v' }, { value: 'scale', label: 'k·u' }]} />
          <Slider label="u = (uₓ, …)" value={ux} min={-4} max={6} onChange={setUx} />
          <Slider label="u = (…, uᵧ)" value={uy} min={-4} max={5} onChange={setUy} />
          {mode === 'scale' ? (
            <Slider label="k" value={k} min={-2} max={2} step={0.5} onChange={setK} format={(x) => x.toFixed(1)} />
          ) : (
            <>
              <Slider label="v = (vₓ, …)" value={vx} min={-4} max={6} onChange={setVx} />
              <Slider label="v = (…, vᵧ)" value={vy} min={-4} max={5} onChange={setVy} />
            </>
          )}
        </>
      }
      readouts={
        <>
          <Readout label="|u|" value={fmt(len(ux, uy), 2)} />
          {mode !== 'scale' && <Readout label="|v|" value={fmt(len(vx, vy), 2)} tone="sky" />}
          <Readout label="লব্ধি" value={`(${fmt(res[0], 1)}, ${fmt(res[1], 1)}), মান ${fmt(len(res[0], res[1]), 2)}`} tone="amber" />
        </>
      }
    >
      {(t, P) => {
        const T = t % 7;
        const slide = easeInOut(seg(T, 0.6, 2));
        const para = seg(T, 2.6, 3.4);
        const O = [0, 0];
        const A = (p, q, color, w = 3.5, dash) => <Arrow x1={S.X(p[0])} y1={S.Y(p[1])} x2={S.X(q[0])} y2={S.Y(q[1])} color={color} width={w} head={12} dash={dash} />;
        if (mode === 'scale') {
          const kk = lerp(1, k, easeInOut(seg(T, 0.8, 2.6)));
          return (
            <g>
              <Axes S={S} P={P} />
              {A(O, [ux, uy], P.emerald, 3, '6 4')}
              {A(O, [kk * ux, kk * uy], P.amber, 4.5)}
              <Label x={S.X(kk * ux) + 10} y={S.Y(kk * uy) - 8} P={P} size={15} weight={700} anchor="start" color={P.amber}>
                {fmt(kk, 1)}·u
              </Label>
              <Label x={S.X(ux / 2) - 10} y={S.Y(uy / 2) + 18} P={P} size={14} weight={700} color={P.emerald}>
                u
              </Label>
            </g>
          );
        }
        const vv = mode === 'add' ? [vx, vy] : [-vx, -vy];
        const vStart = [lerp(0, ux, slide), lerp(0, uy, slide)];
        const vEnd = [vStart[0] + vv[0], vStart[1] + vv[1]];
        return (
          <g>
            <Axes S={S} P={P} />
            {para > 0 && (
              <polygon
                points={[O, [ux, uy], res, vv].map((p) => `${S.X(p[0])},${S.Y(p[1])}`).join(' ')}
                fill={P.amber}
                opacity={0.1 * para}
                stroke={P.muted}
                strokeDasharray="4 4"
                strokeOpacity={para}
              />
            )}
            {mode === 'sub' && A(O, [vx, vy], P.sky, 2.5, '5 4')}
            {para > 0 && A(O, vv, P.sky, 2.5, '3 3')}
            {A(O, [ux, uy], P.emerald)}
            {A(vStart, vEnd, P.sky)}
            {slide >= 1 && A(O, res, P.amber, 4.5)}
            <Label x={S.X(ux / 2)} y={S.Y(uy / 2) + 20} P={P} size={15} weight={700} color={P.emerald}>
              u
            </Label>
            <Label x={S.X((vStart[0] + vEnd[0]) / 2) + 12} y={S.Y((vStart[1] + vEnd[1]) / 2)} P={P} size={15} weight={700} anchor="start" color={P.sky}>
              {mode === 'add' ? 'v' : '−v'}
            </Label>
            {slide >= 1 && (
              <Label x={S.X(res[0]) + 10} y={S.Y(res[1]) - 10} P={P} size={15} weight={700} anchor="start" color={P.amber}>
                {mode === 'add' ? 'u + v' : 'u − v'}
              </Label>
            )}
            <Label x={470} y={40} P={P} size={13} anchor="start" color={P.muted}>
              উপাংশে:
            </Label>
            <Label x={470} y={66} P={P} size={14} anchor="start" weight={700}>
              ({ux}, {uy}) {mode === 'add' ? '+' : '−'} ({vx}, {vy})
            </Label>
            <Label x={470} y={94} P={P} size={18} anchor="start" weight={700} color={P.amber}>
              = ({res[0]}, {res[1]})
            </Label>
          </g>
        );
      }}
    </AnimStage>
  );
}

export default function HMathAnim12({ theme }) {
  return (
    <AnimList>
      <Vectors theme={theme} />
    </AnimList>
  );
}
