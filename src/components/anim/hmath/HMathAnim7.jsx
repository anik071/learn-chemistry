import React, { useState } from 'react';
import { AnimStage, AnimList, Slider, Readout, Label, Arrow } from '../kit.jsx';
import { fmt } from '../mkit.jsx';

function SquareHalves({ theme }) {
  return (
    <AnimStage
      theme={theme}
      staticT={9}
      title="½ + ¼ + ⅛ + … = 1: একটি বর্গ ভরাট হচ্ছে"
      desc="একক বর্গের অর্ধেক রং করো, বাকি অর্ধেকের অর্ধেক, আবার তার অর্ধেক… অসীম সংখ্যক টুকরো যোগ করলেও মোট ক্ষেত্রফল কখনো 1 ছাড়ায় না।"
      takeaway="অসীম পদের যোগফলও সসীম হতে পারে! এখানে a = ½, r = ½ ⇒ S∞ = a/(1 − r) = (½)/(½) = 1।"
    >
      {(time, P) => {
        const n = Math.min(10, Math.floor((time % 12) / 0.9) + 1);
        const pieces = [];
        let x = 40;
        let y = 20;
        let w = 300;
        let h = 300;
        for (let k = 0; k < n; k++) {
          if (k % 2 === 0) {
            pieces.push({ x, y, w: w / 2, h });
            x += w / 2;
            w /= 2;
          } else {
            pieces.push({ x, y, w, h: h / 2 });
            y += h / 2;
            h /= 2;
          }
        }
        const colors = [P.emerald, P.sky, P.amber, P.teal, P.rose, P.blue, P.lime, P.orange, P.emerald, P.sky];
        const sum = 1 - 1 / 2 ** n;
        return (
          <g>
            <rect x={40} y={20} width={300} height={300} fill={P.panel} stroke={P.ink} strokeWidth={2} />
            {pieces.map((p, i) => (
              <g key={i}>
                <rect x={p.x} y={p.y} width={p.w} height={p.h} fill={colors[i]} opacity={0.75} stroke={P.stage} strokeWidth={1.5} />
                {i < 4 && (
                  <Label x={p.x + p.w / 2} y={p.y + p.h / 2 + 6} P={P} size={[22, 18, 15, 12][i]} weight={700} color="#fff">
                    {['½', '¼', '⅛', '1/16'][i]}
                  </Label>
                )}
              </g>
            ))}
            <Label x={380} y={70} P={P} size={14} anchor="start" color={P.muted}>
              পদ সংখ্যা n = {n}
            </Label>
            <Label x={380} y={110} P={P} size={14} anchor="start" color={P.muted}>
              আংশিক সমষ্টি Sₙ = 1 − (½)ⁿ
            </Label>
            <Label x={380} y={150} P={P} size={30} anchor="start" weight={700} color={P.emerald}>
              {sum.toFixed(6)}
            </Label>
            <Label x={380} y={190} P={P} size={14} anchor="start" color={P.muted}>
              বাকি অংশ = {(1 / 2 ** n).toFixed(6)}
            </Label>
            <Label x={380} y={250} P={P} size={16} anchor="start" weight={700} color={P.amber}>
              n → ∞ হলে Sₙ → 1
            </Label>
          </g>
        );
      }}
    </AnimStage>
  );
}

function PartialSums({ theme }) {
  const [r, setR] = useState(0.6);
  const [a, setA] = useState(2);
  const conv = Math.abs(r) < 1;
  const limit = conv ? a / (1 - r) : null;
  const N = 14;
  const S = [];
  let s = 0;
  for (let k = 0; k < N; k++) {
    s += a * r ** k;
    S.push(s);
  }
  const ymax = Math.max(...S.map((v) => Math.abs(v)), conv ? Math.abs(limit) : 0, 1) * 1.1;
  const yAt = (v) => 175 - (v / ymax) * 145;
  return (
    <AnimStage
      theme={theme}
      resetKey={`${r}-${a}`}
      staticT={10}
      title="আংশিক সমষ্টির লেখচিত্র: কখন ধারা একটি সংখ্যায় থামে?"
      desc="প্রতিটি নতুন পদ যোগ হলে Sₙ-এর একটি নতুন বিন্দু বসে। |r| < 1 হলে বিন্দুগুলো একটি নির্দিষ্ট রেখার দিকে ঘনিয়ে আসে।"
      takeaway={conv ? `|r| = ${Math.abs(r)} < 1, তাই ধারাটি অভিসারী: S∞ = a/(1 − r) = ${a}/(1 − ${r}) = ${fmt(limit, 3)}। r ঋণাত্মক হলে Sₙ সীমার দুই পাশে দুলতে দুলতে কাছে আসে।` : `|r| ≥ 1, তাই পদগুলো ছোট হয় না — আংশিক সমষ্টি কোনো নির্দিষ্ট সংখ্যার দিকে যায় না। ধারাটি অপসারী, অসীম সমষ্টি নেই।`}
      controls={
        <>
          <Slider label="সাধারণ অনুপাত r" value={r} min={-1.2} max={1.2} step={0.1} onChange={(v) => setR(+v.toFixed(1))} format={(v) => v.toFixed(1)} />
          <Slider label="প্রথম পদ a" value={a} min={1} max={5} onChange={setA} />
        </>
      }
      readouts={<Readout label="S∞" value={conv ? fmt(limit, 4) : 'নেই (অপসারী)'} tone={conv ? 'emerald' : 'rose'} />}
    >
      {(time, P) => {
        const shown = Math.min(N, Math.floor(time / 0.6) + 1);
        const x = (k) => 60 + k * 40;
        return (
          <g>
            <line x1={50} y1={175} x2={620} y2={175} stroke={P.line} strokeWidth={1.5} />
            <line x1={50} y1={20} x2={50} y2={330} stroke={P.line} strokeWidth={1.5} />
            <Label x={58} y={26} P={P} size={12} anchor="start" color={P.muted}>
              Sₙ
            </Label>
            <Label x={616} y={194} P={P} size={12} anchor="end" color={P.muted}>
              n →
            </Label>
            {conv && (
              <g>
                <line x1={50} y1={yAt(limit)} x2={620} y2={yAt(limit)} stroke={P.amber} strokeWidth={2} strokeDasharray="7 6" />
                <Label x={616} y={yAt(limit) - 8} P={P} size={13} anchor="end" weight={700} color={P.amber}>
                  S∞ = {fmt(limit, 3)}
                </Label>
              </g>
            )}
            {S.slice(0, shown).map((v, k) => (
              <g key={k}>
                {k > 0 && <line x1={x(k - 1)} y1={yAt(S[k - 1])} x2={x(k)} y2={yAt(v)} stroke={P.emerald} strokeWidth={1.5} opacity={0.5} />}
                <circle cx={x(k)} cy={Math.max(8, Math.min(332, yAt(v)))} r={6} fill={P.emerald} />
                <Label x={x(k)} y={194} P={P} size={11} color={P.muted}>
                  {k + 1}
                </Label>
              </g>
            ))}
            {shown > 0 && (
              <Label x={x(Math.min(shown - 1, N - 1))} y={Math.max(20, Math.min(320, yAt(S[shown - 1]) - 14))} P={P} size={12} weight={700} color={P.emerald}>
                {fmt(S[shown - 1], 2)}
              </Label>
            )}
            {!conv && shown > 3 && <Arrow x1={560} y1={60} x2={600} y2={30} color={P.rose} />}
          </g>
        );
      }}
    </AnimStage>
  );
}

export default function HMathAnim7({ theme }) {
  return (
    <AnimList>
      <SquareHalves theme={theme} />
      <PartialSums theme={theme} />
    </AnimList>
  );
}
