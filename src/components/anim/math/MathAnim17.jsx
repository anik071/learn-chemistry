import React, { useState } from 'react';
import { AnimStage, AnimList, Segmented, Label, Readout, seg, easeInOut, easeOut } from '../kit.jsx';

// Marks of 50 students
const CLASSES = [
  [31, 40, 4],
  [41, 50, 8],
  [51, 60, 12],
  [61, 70, 14],
  [71, 80, 7],
  [81, 90, 5],
];
const N = CLASSES.reduce((s, c) => s + c[2], 0);
const mids = CLASSES.map(([a, b]) => (a + b) / 2);
const MEAN = CLASSES.reduce((s, c, i) => s + c[2] * mids[i], 0) / N;
const cum = CLASSES.reduce((acc, c) => [...acc, (acc[acc.length - 1] || 0) + c[2]], []);
const mi = cum.findIndex((c) => c >= N / 2);
const MEDIAN = CLASSES[mi][0] - 0.5 + ((N / 2 - (cum[mi - 1] || 0)) / CLASSES[mi][2]) * 10;
const mo = CLASSES.reduce((b, c, i) => (c[2] > CLASSES[b][2] ? i : b), 0);
const f1 = CLASSES[mo][2] - (CLASSES[mo - 1]?.[2] || 0);
const f2 = CLASSES[mo][2] - (CLASSES[mo + 1]?.[2] || 0);
const MODE = CLASSES[mo][0] - 0.5 + (f1 / (f1 + f2)) * 10;

function Stats({ theme }) {
  const [view, setView] = useState('hist');
  const info = {
    hist: { t: 'আয়তলেখ ও প্রচুরক নির্ণয়', d: 'প্রতিটি শ্রেণির গণসংখ্যা একটি আয়তের উচ্চতা। সর্বোচ্চ আয়তের (প্রচুরক শ্রেণি) দুই কোণা থেকে পাশের আয়তের কোণায় আড়াআড়ি রেখা টানলে ছেদবিন্দুর নিচের মানই প্রচুরক।' },
    poly: { t: 'গণসংখ্যা বহুভুজ ও গড়', d: 'প্রতিটি আয়তের উপরের মধ্যবিন্দু যোগ করলে গণসংখ্যা বহুভুজ। গড় হলো ভারসাম্য বিন্দু — শ্রেণিমধ্যবিন্দু × গণসংখ্যার যোগফলকে মোট গণসংখ্যা দিয়ে ভাগ।' },
    ogive: { t: 'অজিভ (ক্রমযোজিত গণসংখ্যা রেখা) ও মধ্যক', d: 'প্রতিটি শ্রেণির উচ্চসীমায় ক্রমযোজিত গণসংখ্যা বসিয়ে রেখা টানলে অজিভ। n/2 = 25 থেকে আনুভূমিক রেখা অজিভকে যেখানে কাটে, তার নিচের মানই মধ্যক।' },
  }[view];
  return (
    <AnimStage
      theme={theme}
      resetKey={view}
      staticT={6}
      title={info.t}
      desc={`${info.d} (উপাত্ত: ${N} জন শিক্ষার্থীর গণিতের নম্বর)`}
      takeaway={`গড় ≈ ${MEAN.toFixed(2)}, মধ্যক ≈ ${MEDIAN.toFixed(2)}, প্রচুরক ≈ ${MODE.toFixed(2)}। তিনটি কাছাকাছি হলেও আলাদা — উপাত্ত সামান্য বামে হেলানো।`}
      controls={
        <Segmented
          theme={theme}
          label="লেখচিত্র"
          value={view}
          onChange={setView}
          options={[
            { value: 'hist', label: 'আয়তলেখ · প্রচুরক' },
            { value: 'poly', label: 'বহুভুজ · গড়' },
            { value: 'ogive', label: 'অজিভ · মধ্যক' },
          ]}
        />
      }
      readouts={
        <>
          <Readout label="গড়" value={MEAN.toFixed(2)} />
          <Readout label="মধ্যক" value={MEDIAN.toFixed(2)} tone="sky" />
          <Readout label="প্রচুরক" value={MODE.toFixed(2)} tone="amber" />
        </>
      }
    >
      {(t, P) => {
        const l = 70;
        const r = 600;
        const b = 300;
        const top = 34;
        const X = (v) => l + ((v - 25.5) / (95.5 - 25.5)) * (r - l);
        const maxY = view === 'ogive' ? 50 : 16;
        const Y = (v) => b - (v / maxY) * (b - top);
        const ticks = view === 'ogive' ? [0, 10, 20, 30, 40, 50] : [0, 4, 8, 12, 16];
        const axes = (
          <g>
            {ticks.map((v) => (
              <g key={v}>
                <line x1={l} y1={Y(v)} x2={r} y2={Y(v)} stroke={P.faint} />
                <Label x={l - 8} y={Y(v) + 4} P={P} size={11} anchor="end" color={P.muted}>{v}</Label>
              </g>
            ))}
            <line x1={l} y1={b} x2={r} y2={b} stroke={P.muted} strokeWidth={1.8} />
            <line x1={l} y1={top} x2={l} y2={b} stroke={P.muted} strokeWidth={1.8} />
            {CLASSES.map(([a2]) => (
              <Label key={a2} x={X(a2 - 0.5)} y={b + 16} P={P} size={11} color={P.muted}>{a2 - 0.5}</Label>
            ))}
            <Label x={X(90.5)} y={b + 16} P={P} size={11} color={P.muted}>90.5</Label>
            <Label x={(l + r) / 2} y={b + 34} P={P} size={12} color={P.muted}>নম্বর (শ্রেণিসীমা)</Label>
            <Label x={l + 8} y={top - 12} P={P} size={12} color={P.muted} anchor="start">{view === 'ogive' ? 'ক্রমযোজিত' : 'গণসংখ্যা'}</Label>
          </g>
        );
        if (view === 'ogive') {
          const pts = [[30.5, 0], ...CLASSES.map(([, hi], i) => [hi + 0.5, cum[i]])];
          const k = easeOut(seg(t, 0.2, 2.4));
          const nShow = 1 + (pts.length - 1) * k;
          const whole = Math.floor(nShow);
          const path = pts.slice(0, whole).map(([x, y], i) => `${i ? 'L' : 'M'}${X(x)} ${Y(y)}`).join(' ');
          let tail = '';
          if (whole < pts.length) {
            const f = nShow - whole;
            const [x1, y1] = pts[whole - 1];
            const [x2, y2] = pts[whole];
            tail = ` L${X(x1 + (x2 - x1) * f)} ${Y(y1 + (y2 - y1) * f)}`;
          }
          const m = easeInOut(seg(t, 2.6, 4));
          return (
            <g>
              {axes}
              <path d={path + tail} fill="none" stroke={P.sky} strokeWidth={3} strokeLinejoin="round" />
              {pts.slice(0, whole).map(([x, y], i) => (
                <g key={i}>
                  <circle cx={X(x)} cy={Y(y)} r={4.5} fill={P.sky} />
                  {i > 0 && <Label x={X(x) - 6} y={Y(y) - 10} P={P} size={11} weight={700} anchor="end">{y}</Label>}
                </g>
              ))}
              {m > 0 && (
                <g>
                  <line x1={l} y1={Y(N / 2)} x2={l + (X(MEDIAN) - l) * m} y2={Y(N / 2)} stroke={P.rose} strokeWidth={2} strokeDasharray="6 4" />
                  {m >= 1 && <line x1={X(MEDIAN)} y1={Y(N / 2)} x2={X(MEDIAN)} y2={b} stroke={P.rose} strokeWidth={2} strokeDasharray="6 4" />}
                  <Label x={l + 6} y={Y(N / 2) - 6} P={P} size={12} weight={700} color={P.rose} anchor="start">n/2 = {N / 2}</Label>
                  {m >= 1 && <Label x={X(MEDIAN) + 6} y={b - 8} P={P} size={13} weight={700} color={P.rose} anchor="start">মধ্যক ≈ {MEDIAN.toFixed(1)}</Label>}
                </g>
              )}
            </g>
          );
        }
        const bars = CLASSES.map(([lo, hi, f], i) => {
          const g = easeOut(seg(t, i * 0.25, i * 0.25 + 0.8));
          return (
            <g key={lo}>
              <rect x={X(lo - 0.5)} y={Y(f * g)} width={X(hi + 0.5) - X(lo - 0.5)} height={b - Y(f * g)} fill={i === mo && view === 'hist' ? P.amber : P.emerald} fillOpacity={0.4} stroke={i === mo && view === 'hist' ? P.amber : P.emerald} strokeWidth={1.5} />
              <Label x={X(mids[i])} y={Y(f * g) - 6} P={P} size={12} weight={700} opacity={g}>{f}</Label>
            </g>
          );
        });
        if (view === 'hist') {
          const k = easeInOut(seg(t, 2.2, 3.6));
          const [lo, hi, f] = CLASSES[mo];
          const fp = CLASSES[mo - 1][2];
          const fn = CLASSES[mo + 1][2];
          const L1 = [X(lo - 0.5), Y(f)];
          const R1 = [X(hi + 0.5), Y(f)];
          const Lp = [X(lo - 0.5), Y(fp)];
          const Rn = [X(hi + 0.5), Y(fn)];
          const ln = (p, q) => <line x1={p[0]} y1={p[1]} x2={p[0] + (q[0] - p[0]) * k} y2={p[1] + (q[1] - p[1]) * k} stroke={P.rose} strokeWidth={2.2} />;
          const m = seg(t, 3.7, 4.4);
          return (
            <g>
              {axes}
              {bars}
              {k > 0 && ln(L1, Rn)}
              {k > 0 && ln(R1, Lp)}
              {m > 0 && (
                <g opacity={m}>
                  <line x1={X(MODE)} y1={Y(f) + ((f - fp) / (f - fp + f - fn)) * (Y(fn) - Y(f))} x2={X(MODE)} y2={b} stroke={P.rose} strokeWidth={2} strokeDasharray="5 4" />
                  <Label x={X(MODE) + 6} y={b - 10} P={P} size={13} weight={700} color={P.rose} anchor="start">প্রচুরক ≈ {MODE.toFixed(1)}</Label>
                </g>
              )}
            </g>
          );
        }
        const k = easeOut(seg(t, 1.8, 3.4));
        const pp = [[25.5, 0], ...CLASSES.map(([, , f], i) => [mids[i], f]), [95.5, 0]];
        const len = pp.length - 1;
        const upto = 1 + len * k;
        const w = Math.floor(upto);
        let dd = pp.slice(0, w).map(([x, y], i) => `${i ? 'L' : 'M'}${X(x)} ${Y(y)}`).join(' ');
        if (w <= len) {
          const fr = upto - w;
          const [x1, y1] = pp[w - 1];
          const [x2, y2] = pp[w];
          dd += ` L${X(x1 + (x2 - x1) * fr)} ${Y(y1 + (y2 - y1) * fr)}`;
        }
        const mm = seg(t, 3.6, 4.4);
        return (
          <g>
            {axes}
            <g opacity={0.5}>{bars}</g>
            <path d={dd} fill="none" stroke={P.sky} strokeWidth={3} strokeLinejoin="round" />
            {pp.slice(0, w).map(([x, y], i) => <circle key={i} cx={X(x)} cy={Y(y)} r={4} fill={P.sky} />)}
            {mm > 0 && (
              <g opacity={mm}>
                <path d={`M${X(MEAN)} ${b + 2} l-10 16 h20 Z`} fill={P.rose} />
                <line x1={X(MEAN)} y1={top} x2={X(MEAN)} y2={b} stroke={P.rose} strokeWidth={2} strokeDasharray="5 4" />
                <Label x={X(MEAN) + 6} y={top + 14} P={P} size={13} weight={700} color={P.rose} anchor="start">গড় ≈ {MEAN.toFixed(1)} (ভারসাম্য বিন্দু)</Label>
              </g>
            )}
          </g>
        );
      }}
    </AnimStage>
  );
}

export default function MathAnim17({ theme }) {
  return (
    <AnimList>
      <Stats theme={theme} />
    </AnimList>
  );
}
