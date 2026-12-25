import React, { useState } from 'react';
import { AnimStage, AnimList, Slider, Segmented, Label, seg, easeInOut, lerp } from '../kit.jsx';

function Rect({ x, y, w, h, fill, P, label, op = 1, stroke }) {
  return (
    <g opacity={op}>
      <rect x={x} y={y} width={Math.max(0, w)} height={Math.max(0, h)} fill={fill} fillOpacity={0.35} stroke={stroke || fill} strokeWidth={2} />
      {label && w > 26 && h > 18 && (
        <Label x={x + w / 2} y={y + h / 2 + 6} P={P} size={Math.min(18, Math.max(12, Math.min(w, h) / 3))} weight={700} color={stroke || fill}>
          {label}
        </Label>
      )}
    </g>
  );
}

function Identities({ theme }) {
  const [mode, setMode] = useState('sum');
  const [a, setA] = useState(5);
  const [b, setB] = useState(2);
  const bb = Math.min(b, a - 1);
  const U = Math.min(44, 250 / (mode === 'sum' ? a + bb : a));
  const A = a * U;
  const B = bb * U;
  const x0 = 70;
  const y0 = 40;
  const info = {
    sum: { f: '(a + b)² = a² + 2ab + b²', v: `(${a} + ${bb})² = ${a * a} + ${2 * a * bb} + ${bb * bb} = ${(a + bb) ** 2}` },
    diff: { f: '(a − b)² = a² − 2ab + b²', v: `(${a} − ${bb})² = ${a * a} − ${2 * a * bb} + ${bb * bb} = ${(a - bb) ** 2}` },
    sq: { f: 'a² − b² = (a + b)(a − b)', v: `${a * a} − ${bb * bb} = ${a + bb} × ${a - bb} = ${a * a - bb * bb}` },
  }[mode];
  return (
    <AnimStage
      theme={theme}
      resetKey={`${mode}-${a}-${b}`}
      staticT={6}
      title="বীজগাণিতিক সূত্রের জ্যামিতিক ব্যাখ্যা"
      desc="প্রতিটি পদ একটি আয়তক্ষেত্রের ক্ষেত্রফল। টুকরোগুলো সরে-কেটে-জুড়ে কীভাবে সূত্রটি তৈরি হয় দেখো; a ও b বদলে সংখ্যা দিয়েও যাচাই করো।"
      takeaway={`${info.f}। সংখ্যায়: ${info.v}।`}
      controls={
        <>
          <Segmented
            theme={theme}
            label="সূত্র"
            value={mode}
            onChange={setMode}
            options={[
              { value: 'sum', label: '(a + b)²' },
              { value: 'diff', label: '(a − b)²' },
              { value: 'sq', label: 'a² − b²' },
            ]}
          />
          <Slider label="a" value={a} min={3} max={7} onChange={setA} />
          <Slider label="b" value={b} min={1} max={4} onChange={setB} />
        </>
      }
    >
      {(time, P) => {
        const t = time % 9;
        if (mode === 'sum') {
          const k = easeInOut(seg(t, 0.4, 2.2));
          const gap = lerp(18, 0, k);
          return (
            <g>
              <Rect x={x0} y={y0} w={A} h={A} fill={P.emerald} P={P} label="a²" />
              <Rect x={x0 + A + gap} y={y0} w={B} h={A} fill={P.sky} P={P} label="ab" />
              <Rect x={x0} y={y0 + A + gap} w={A} h={B} fill={P.sky} P={P} label="ab" />
              <Rect x={x0 + A + gap} y={y0 + A + gap} w={B} h={B} fill={P.amber} P={P} label="b²" />
              {k >= 1 && <rect x={x0} y={y0} width={A + B} height={A + B} fill="none" stroke={P.ink} strokeWidth={3} />}
              <Label x={x0 + A / 2} y={y0 - 10} P={P} size={14} weight={700}>
                a
              </Label>
              <Label x={x0 + A + gap + B / 2} y={y0 - 10} P={P} size={14} weight={700}>
                b
              </Label>
            </g>
          );
        }
        if (mode === 'diff') {
          const k1 = seg(t, 0.5, 1.7);
          const k2 = seg(t, 2, 3.2);
          const k3 = seg(t, 3.5, 4.7);
          const small = A - B;
          return (
            <g>
              <Rect x={x0} y={y0} w={A} h={A} fill={P.emerald} P={P} label={k1 < 1 ? 'a²' : ''} />
              {k1 > 0 && <Rect x={x0 + small} y={y0} w={B} h={A} fill={P.rose} P={P} op={k1} label="−ab" />}
              {k2 > 0 && <Rect x={x0} y={y0 + small} w={A} h={B} fill={P.rose} P={P} op={k2} label="−ab" />}
              {k3 > 0 && <Rect x={x0 + small} y={y0 + small} w={B} h={B} fill={P.amber} P={P} op={k3} label="+b²" stroke={P.amber} />}
              {k3 >= 1 && (
                <g className="fade-in">
                  <rect x={x0} y={y0} width={small} height={small} fill="none" stroke={P.ink} strokeWidth={3.5} />
                  <Label x={x0 + small / 2} y={y0 + small / 2 + 6} P={P} size={16} weight={700}>
                    (a − b)²
                  </Label>
                </g>
              )}
              <Label x={x0 + A + 16} y={y0 + 20} P={P} size={13} anchor="start" color={P.muted}>
                b² অংশটি দুবার বাদ পড়েছিল — তাই একবার যোগ
              </Label>
            </g>
          );
        }
        // a² − b²: cut L-shape, move the strip to form (a+b)(a−b)
        const cut = seg(t, 0.4, 1.4);
        const mv = easeInOut(seg(t, 1.8, 3.8));
        const W = A - B;
        // strip: right part of width B, height (A − B) at top-right → rotate to sit below the left block
        const sx = lerp(x0 + W, x0, mv);
        const sy = lerp(y0, y0 + A, mv);
        const sw = lerp(B, A - B, mv);
        const sh = lerp(A - B, B, mv);
        return (
          <g>
            <Rect x={x0} y={y0} w={W} h={A} fill={P.emerald} P={P} label="" />
            <Rect x={sx} y={sy} w={sw} h={sh} fill={P.sky} P={P} label="" />
            <Rect x={x0 + W} y={y0 + W} w={B} h={B} fill={P.rose} P={P} op={1 - cut} label="b²" />
            {cut > 0 && cut < 1 && <line x1={x0 + W} y1={y0 + W} x2={x0 + A} y2={y0 + W} stroke={P.rose} strokeWidth={3} strokeDasharray="5 4" />}
            {mv >= 1 && (
              <g className="fade-in">
                <rect x={x0} y={y0} width={W} height={A + B} fill="none" stroke={P.ink} strokeWidth={3.5} />
                <Label x={x0 + W + 14} y={y0 + (A + B) / 2} P={P} size={15} anchor="start" weight={700}>
                  দৈর্ঘ্য a + b
                </Label>
                <Label x={x0 + W / 2} y={y0 + A + B + 22} P={P} size={15} weight={700}>
                  প্রস্থ a − b
                </Label>
              </g>
            )}
          </g>
        );
      }}
    </AnimStage>
  );
}

export default function MathAnim3({ theme }) {
  return (
    <AnimList>
      <Identities theme={theme} />
    </AnimList>
  );
}
