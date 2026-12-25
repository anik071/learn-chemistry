import React, { useState } from 'react';
import { AnimStage, AnimList, Slider, Segmented, Readout, Label } from '../kit.jsx';
import { scale, Axes, fnPath, ClipBox, fmt } from '../mkit.jsx';

function ExpLog({ theme }) {
  const [mode, setMode] = useState('explog');
  const [a, setA] = useState(2);
  const [h, setH] = useState(1);
  const base = Math.abs(a - 1) < 1e-9 ? 1.01 : a;
  const S = scale([40, 14, 440, 308], [-5, 6], [-4, 6]);
  const exp = (x) => base ** x;
  const log = (x) => (x > 0 ? Math.log(x) / Math.log(base) : NaN);
  return (
    <AnimStage
      theme={theme}
      resetKey={`${mode}-${a}-${h}`}
      staticT={4}
      title={mode === 'explog' ? 'y = aˣ ও y = logₐx: একে অপরের আয়না' : 'পরমমান ফাংশন y = |x − h|'}
      desc={
        mode === 'explog'
          ? 'ভিত্তি a বদলাও। সবুজ রেখা সূচকীয় ফাংশন, নীল রেখা লগারিদমীয় ফাংশন — দুটিই y = x রেখার সাপেক্ষে প্রতিফলিত। একটি বিন্দু সবুজ রেখা বরাবর চলছে, তার আয়না-বিন্দু নীল রেখায়।'
          : 'h বদলাও। |x| মানে দূরত্ব — তাই লেখচিত্র সবসময় x-অক্ষের উপরে বা স্পর্শে, আর শীর্ষ (h, 0) বিন্দুতে V আকৃতি।'
      }
      takeaway={
        mode === 'explog'
          ? `y = aˣ-এর ডোমেন R, রেঞ্জ (0, ∞), সবসময় (0, 1) বিন্দু দিয়ে যায়। y = logₐx-এর ডোমেন (0, ∞), রেঞ্জ R, সবসময় (1, 0) দিয়ে যায়। a > 1 হলে দুটিই ঊর্ধ্বমুখী, 0 < a < 1 হলে নিম্নমুখী।`
          : 'y = |x − h|-এর ডোমেন R, রেঞ্জ [0, ∞)। x ≥ h হলে y = x − h, আর x < h হলে y = −(x − h)।'
      }
      controls={
        <>
          <Segmented
            theme={theme}
            label="ফাংশন"
            value={mode}
            onChange={setMode}
            options={[
              { value: 'explog', label: 'সূচক ও লগারিদম' },
              { value: 'abs', label: 'পরমমান' },
            ]}
          />
          {mode === 'explog' ? (
            <Slider label="ভিত্তি a" value={a} min={0.3} max={4} step={0.1} onChange={(v) => setA(Math.abs(v - 1) < 0.05 ? 1.1 : +v.toFixed(1))} format={(v) => v.toFixed(1)} />
          ) : (
            <Slider label="h (ডানে সরানো)" value={h} min={-3} max={4} step={0.5} onChange={setH} format={(v) => v.toFixed(1)} />
          )}
        </>
      }
      readouts={
        mode === 'explog' ? (
          <>
            <Readout label="y = aˣ" value={`a = ${a}`} />
            <Readout label="logₐ8" value={fmt(Math.log(8) / Math.log(base), 3)} tone="sky" />
            <Readout label="আচরণ" value={a > 1 ? 'বর্ধমান' : 'হ্রাসমান'} tone="amber" />
          </>
        ) : (
          <Readout label="শীর্ষবিন্দু" value={`(${h}, 0)`} />
        )
      }
    >
      {(t, P) => {
        if (mode === 'abs') {
          const f = (x) => Math.abs(x - h);
          const u = Math.sin(t * 0.8) * 4 + h;
          return (
            <g>
              <ClipBox id="abs-clip" S={S} />
              <Axes S={S} P={P} />
              <g clipPath="url(#abs-clip)">
                <path d={fnPath((x) => Math.abs(x), S)} stroke={P.muted} strokeWidth={2} strokeDasharray="5 5" fill="none" />
                <path d={fnPath(f, S)} stroke={P.emerald} strokeWidth={3.5} fill="none" />
                <line x1={S.X(u)} y1={S.Y(0)} x2={S.X(u)} y2={S.Y(f(u))} stroke={P.amber} strokeWidth={3} />
                <line x1={S.X(h)} y1={S.Y(0) + 10} x2={S.X(u)} y2={S.Y(0) + 10} stroke={P.sky} strokeWidth={3} />
                <circle cx={S.X(u)} cy={S.Y(f(u))} r={6} fill={P.emerald} />
                <circle cx={S.X(h)} cy={S.Y(0)} r={6} fill={P.rose} />
              </g>
              <Label x={500} y={60} P={P} size={14} anchor="start" weight={700} color={P.emerald}>
                x = {fmt(u, 1)}
              </Label>
              <Label x={500} y={88} P={P} size={14} anchor="start" weight={700} color={P.amber}>
                y = |{fmt(u, 1)} − {h}|
              </Label>
              <Label x={500} y={114} P={P} size={20} anchor="start" weight={700} color={P.amber}>
                = {fmt(f(u), 2)}
              </Label>
              <Label x={500} y={150} P={P} size={12} anchor="start" color={P.muted}>
                নীল দাগ = h থেকে x-এর দূরত্ব
              </Label>
              <Label x={500} y={170} P={P} size={12} anchor="start" color={P.muted}>
                ড্যাশ রেখা = y = |x|
              </Label>
            </g>
          );
        }
        const u = Math.sin(t * 0.7) * 2.2;
        const pv = exp(u);
        return (
          <g>
            <ClipBox id="el-clip" S={S} />
            <Axes S={S} P={P} />
            <g clipPath="url(#el-clip)">
              <path d={fnPath((x) => x, S)} stroke={P.muted} strokeWidth={2} strokeDasharray="6 6" fill="none" />
              <path d={fnPath(exp, S, 300)} stroke={P.emerald} strokeWidth={3.5} fill="none" />
              <path d={fnPath(log, S, 600, 0.001, S.xr[1])} stroke={P.sky} strokeWidth={3.5} fill="none" />
              <line x1={S.X(u)} y1={S.Y(pv)} x2={S.X(pv)} y2={S.Y(u)} stroke={P.amber} strokeDasharray="4 4" strokeWidth={2} />
              <circle cx={S.X(u)} cy={S.Y(pv)} r={6} fill={P.emerald} />
              <circle cx={S.X(pv)} cy={S.Y(u)} r={6} fill={P.sky} />
              <circle cx={S.X(0)} cy={S.Y(1)} r={5} fill="none" stroke={P.emerald} strokeWidth={2.5} />
              <circle cx={S.X(1)} cy={S.Y(0)} r={5} fill="none" stroke={P.sky} strokeWidth={2.5} />
            </g>
            <Label x={500} y={50} P={P} size={15} anchor="start" weight={700} color={P.emerald}>
              y = {a}ˣ
            </Label>
            <Label x={500} y={74} P={P} size={13} anchor="start" color={P.muted}>
              ({fmt(u, 2)}, {fmt(pv, 2)})
            </Label>
            <Label x={500} y={110} P={P} size={15} anchor="start" weight={700} color={P.sky}>
              y = logₐx  (a = {a})
            </Label>
            <Label x={500} y={134} P={P} size={13} anchor="start" color={P.muted}>
              ({fmt(pv, 2)}, {fmt(u, 2)})
            </Label>
            <Label x={500} y={176} P={P} size={12} anchor="start" color={P.muted}>
              ○ (0, 1) ও (1, 0) বিন্দু
            </Label>
            <Label x={500} y={194} P={P} size={12} anchor="start" color={P.muted}>
              যেকোনো ভিত্তিতে থাকে
            </Label>
          </g>
        );
      }}
    </AnimStage>
  );
}

export default function HMathAnim9({ theme }) {
  return (
    <AnimList>
      <ExpLog theme={theme} />
    </AnimList>
  );
}
