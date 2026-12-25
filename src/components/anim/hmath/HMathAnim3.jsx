import React, { useState } from 'react';
import { AnimStage, AnimList, Segmented, Label } from '../kit.jsx';

const B = [110, 235];
const C = [430, 235];
const sub = (p, q) => [p[0] - q[0], p[1] - q[1]];
const add = (p, q) => [p[0] + q[0], p[1] + q[1]];
const mul = (p, k) => [p[0] * k, p[1] * k];
const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];

function circumcenter(a, b, c) {
  const d = 2 * (a[0] * (b[1] - c[1]) + b[0] * (c[1] - a[1]) + c[0] * (a[1] - b[1]));
  const sq = (p) => p[0] * p[0] + p[1] * p[1];
  return [
    (sq(a) * (b[1] - c[1]) + sq(b) * (c[1] - a[1]) + sq(c) * (a[1] - b[1])) / d,
    (sq(a) * (c[0] - b[0]) + sq(b) * (a[0] - c[0]) + sq(c) * (b[0] - a[0])) / d,
  ];
}
function foot(p, a, b) {
  const ab = sub(b, a);
  const k = ((p[0] - a[0]) * ab[0] + (p[1] - a[1]) * ab[1]) / (ab[0] ** 2 + ab[1] ** 2);
  return add(a, mul(ab, k));
}
/** a long line through p in direction d */
function longLine(p, d, L = 900) {
  const n = Math.hypot(d[0], d[1]) || 1;
  const u = [d[0] / n, d[1] / n];
  return [add(p, mul(u, -L)), add(p, mul(u, L))];
}

function Centers({ theme }) {
  const [show, setShow] = useState('all');
  return (
    <AnimStage
      theme={theme}
      staticT={3}
      title="পরিকেন্দ্র, ভরকেন্দ্র ও লম্ববিন্দু — সবসময় এক রেখায়"
      desc="শীর্ষ A নিজে থেকে ঘুরছে — ত্রিভুজ কখনো সূক্ষ্মকোণী, কখনো স্থূলকোণী হচ্ছে। লক্ষ করো O, G, H কোথায় যায় আর তারা এক রেখায় থাকে কি না।"
      takeaway="উপপাদ্য ১০: যেকোনো ত্রিভুজের পরিকেন্দ্র (O), ভরকেন্দ্র (G) ও লম্ববিন্দু (H) সমরেখ এবং OG : GH = 1 : 2। স্থূলকোণী ত্রিভুজে O ও H ত্রিভুজের বাইরে চলে যায়, কিন্তু G সবসময় ভেতরে থাকে।"
      controls={
        <Segmented
          theme={theme}
          label="কী দেখাবে?"
          value={show}
          onChange={setShow}
          options={[
            { value: 'all', label: 'সব + অয়লার রেখা' },
            { value: 'G', label: 'মধ্যমা → G' },
            { value: 'O', label: 'লম্বদ্বিখণ্ডক → O' },
            { value: 'H', label: 'লম্ব → H' },
          ]}
        />
      }
    >
      {(t, P) => {
        const A = [270 + 200 * Math.sin(t * 0.35), 125 - 60 * Math.cos(t * 0.23)];
        const G = mul(add(add(A, B), C), 1 / 3);
        const O = circumcenter(A, B, C);
        const H = sub(mul(G, 3), mul(O, 2));
        const R = dist(O, A);
        const sides = [
          [A, B, C],
          [B, C, A],
          [C, A, B],
        ];
        const D = mid(B, C);
        const lhs = dist(A, B) ** 2 + dist(A, C) ** 2;
        const rhs = 2 * (dist(A, D) ** 2 + dist(B, D) ** 2);
        const on = (k) => show === 'all' || show === k;
        const euler = longLine(O, sub(H, O));
        return (
          <g>
            <defs>
              <clipPath id="tc-clip">
                <rect x={0} y={0} width={640} height={340} />
              </clipPath>
            </defs>
            <g clipPath="url(#tc-clip)">
              {on('O') && <circle cx={O[0]} cy={O[1]} r={R} fill="none" stroke={P.sky} strokeWidth={1.5} opacity={0.5} />}
              <polygon points={[A, B, C].map((p) => p.join(',')).join(' ')} fill={P.emerald} fillOpacity={0.07} stroke={P.ink} strokeWidth={2.5} strokeLinejoin="round" />
              {/* medians */}
              {on('G') &&
                sides.map(([v, p, q], i) => {
                  const m = mid(p, q);
                  return <line key={`m${i}`} x1={v[0]} y1={v[1]} x2={m[0]} y2={m[1]} stroke={P.emerald} strokeWidth={1.8} strokeDasharray={show === 'G' ? '' : '5 4'} />;
                })}
              {/* perpendicular bisectors */}
              {on('O') &&
                sides.map(([, p, q], i) => {
                  const m = mid(p, q);
                  const d = sub(q, p);
                  const [l1, l2] = longLine(m, [-d[1], d[0]]);
                  return <line key={`o${i}`} x1={l1[0]} y1={l1[1]} x2={l2[0]} y2={l2[1]} stroke={P.sky} strokeWidth={1.3} strokeDasharray="5 5" opacity={0.8} />;
                })}
              {/* altitudes */}
              {on('H') &&
                sides.map(([v, p, q], i) => {
                  const f = foot(v, p, q);
                  const [l1, l2] = longLine(f, sub(v, f));
                  return (
                    <g key={`h${i}`}>
                      <line x1={l1[0]} y1={l1[1]} x2={l2[0]} y2={l2[1]} stroke={P.rose} strokeWidth={1.3} strokeDasharray="3 5" opacity={0.75} />
                      <line x1={v[0]} y1={v[1]} x2={f[0]} y2={f[1]} stroke={P.rose} strokeWidth={2} />
                    </g>
                  );
                })}
              {show === 'all' && <line x1={euler[0][0]} y1={euler[0][1]} x2={euler[1][0]} y2={euler[1][1]} stroke={P.amber} strokeWidth={3} opacity={0.85} />}
              {on('O') && <circle cx={O[0]} cy={O[1]} r={7} fill={P.sky} />}
              {on('G') && <circle cx={G[0]} cy={G[1]} r={7} fill={P.emerald} />}
              {on('H') && <circle cx={H[0]} cy={H[1]} r={7} fill={P.rose} />}
              {on('O') && (
                <Label x={O[0] + 10} y={O[1] - 10} P={P} size={15} weight={700} color={P.sky} anchor="start">
                  O
                </Label>
              )}
              {on('G') && (
                <Label x={G[0] + 10} y={G[1] + 18} P={P} size={15} weight={700} color={P.emerald} anchor="start">
                  G
                </Label>
              )}
              {on('H') && (
                <Label x={H[0] - 10} y={H[1] - 10} P={P} size={15} weight={700} color={P.rose} anchor="end">
                  H
                </Label>
              )}
            </g>
            <Label x={A[0]} y={A[1] - 12} P={P} size={16} weight={700}>
              A
            </Label>
            <Label x={B[0] - 14} y={B[1] + 18} P={P} size={16} weight={700}>
              B
            </Label>
            <Label x={C[0] + 14} y={C[1] + 18} P={P} size={16} weight={700}>
              C
            </Label>
            {/* live checks */}
            <rect x={470} y={14} width={162} height={110} rx={12} fill={P.panel} stroke={P.line} />
            <Label x={482} y={36} P={P} size={12} anchor="start" color={P.muted}>
              OG : GH
            </Label>
            <Label x={482} y={56} P={P} size={16} anchor="start" weight={700} color={P.amber}>
              1 : {(dist(G, H) / Math.max(0.001, dist(O, G))).toFixed(2)}
            </Label>
            <Label x={482} y={82} P={P} size={12} anchor="start" color={P.muted}>
              AB²+AC² = 2(AD²+BD²)
            </Label>
            <Label x={482} y={104} P={P} size={14} anchor="start" weight={700} color={P.emerald}>
              {Math.round(lhs / 100)} = {Math.round(rhs / 100)}
            </Label>
          </g>
        );
      }}
    </AnimStage>
  );
}

export default function HMathAnim3({ theme }) {
  return (
    <AnimList>
      <Centers theme={theme} />
    </AnimList>
  );
}
