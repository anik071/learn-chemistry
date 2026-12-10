import React, { useMemo } from 'react';
import { AnimStage, AnimList, Label, seg, easeInOut, lerp, rng } from '../kit.jsx';

const N = 12;
const TAIL = 30;

function SoapMolecule({ hx, hy, ang, P }) {
  // ang: direction from head towards tail end
  const dx = Math.cos(ang);
  const dy = Math.sin(ang);
  const px = -dy;
  const py = dx;
  const pts = [[hx, hy]];
  for (let i = 1; i <= 6; i++) {
    const along = (i / 6) * TAIL;
    const side = i % 2 ? 4 : -4;
    pts.push([hx + dx * along + px * side, hy + dy * along + py * side]);
  }
  return (
    <g>
      <polyline points={pts.map((p) => p.join(',')).join(' ')} fill="none" stroke={P.orange} strokeWidth={2.5} strokeLinejoin="round" />
      <circle cx={hx} cy={hy} r={6.5} fill={P.blue} />
      <text x={hx} y={hy + 3.5} fontSize={10} fontWeight={700} textAnchor="middle" fill="#fff">
        −
      </text>
    </g>
  );
}

function Micelle({ theme }) {
  const free = useMemo(() => {
    const r = rng(31);
    return Array.from({ length: N }, () => ({ x: 60 + r() * 520, y: 40 + r() * 110, a: r() * 6.28, w: r() * 6.28 }));
  }, []);
  const CYCLE = 11;
  return (
    <AnimStage
      theme={theme}
      staticT={5}
      title="সাবান কীভাবে তেলের দাগ তোলে? — মিসেল গঠন"
      desc="সাবানের প্রতিটি অণুর একটি পানি-আকর্ষী মাথা (–COO⁻) আর একটি লম্বা তেল-আকর্ষী লেজ আছে। লেজগুলো তেলে ঢুকে যায়, মাথাগুলো পানির দিকে থাকে।"
      takeaway="কাপড় ঘষলে তেলের কণা সাবান-অণুর খোলসে মোড়া ছোট গোলক বা মিসেল হয়ে যায়। বাইরের দিকে ঋণাত্মক মাথা থাকায় মিসেলগুলো পানিতে ভেসে থাকে এবং একে অপরকে বিকর্ষণ করে — পানির সাথে ময়লা ধুয়ে যায়।"
    >
      {(time, P) => {
        const t = time % CYCLE;
        const attach = easeInOut(seg(t, 0.6, 3.2));
        const lift = easeInOut(seg(t, 3.8, 6));
        const away = easeInOut(seg(t, 7, 10));
        // oil blob: ellipse on cloth → sphere floating up → drifts right
        const ox = lerp(320, 560, away);
        const oy = lerp(lerp(238, 150, lift), 120, away);
        const rx = lerp(62, 34, lift);
        const ry = lerp(26, 34, lift);
        const shake = lift > 0 && lift < 1 ? Math.sin(time * 30) * 3 : 0;
        return (
          <g>
            {/* water */}
            <rect x={0} y={0} width={640} height={262} fill={P.water} />
            {/* cloth fibre */}
            <rect x={0} y={262} width={640} height={52} fill={P.dark ? '#334155' : '#e7e5e4'} />
            {Array.from({ length: 22 }, (_, i) => (
              <path key={i} d={`M${i * 30} 262 q15 14 30 0`} fill="none" stroke={P.muted} strokeWidth={1.5} opacity={0.6} />
            ))}
            <Label x={20} y={300} P={P} size={13} anchor="start" color={P.muted}>
              কাপড়ের সুতা
            </Label>

            {/* oil */}
            <ellipse cx={ox + shake} cy={oy} rx={rx} ry={ry} fill="#facc15" opacity={0.9} />
            <ellipse cx={ox + shake - rx * 0.3} cy={oy - ry * 0.35} rx={rx * 0.25} ry={ry * 0.18} fill="#fff" opacity={0.45} />

            {Array.from({ length: N }, (_, i) => {
              const f = free[i];
              // free drift
              const fx = f.x + Math.sin(time * 0.9 + f.w) * 10;
              const fy = f.y + Math.cos(time * 0.7 + f.w) * 8;
              const fa = f.a + time * 0.4;
              // stage 1: on top half of the flat drop
              const a1 = Math.PI + ((i + 0.5) / N) * Math.PI;
              const bx = 320 + Math.cos(a1) * 62;
              const by = 238 + Math.sin(a1) * 26;
              const nx = Math.cos(a1);
              const ny = Math.sin(a1) * 2.2;
              const nl = Math.hypot(nx, ny);
              const ax1 = bx + (nx / nl) * 22;
              const ay1 = by + (ny / nl) * 22;
              const ang1 = Math.atan2(-ny, -nx);
              // stage 2: evenly around the round micelle
              const a2 = (i / N) * Math.PI * 2 - Math.PI / 2;
              const ax2 = ox + shake + Math.cos(a2) * (34 + 22);
              const ay2 = oy + Math.sin(a2) * (34 + 22);
              const ang2 = a2 + Math.PI;
              const hx = lerp(lerp(fx, ax1, attach), ax2, lift);
              const hy = lerp(lerp(fy, ay1, attach), ay2, lift);
              const ang = lerp(lerp(fa, ang1 + Math.round((fa - ang1) / (2 * Math.PI)) * 2 * Math.PI, attach), ang2 + Math.round((ang1 - ang2) / (2 * Math.PI)) * 2 * Math.PI, lift);
              return <SoapMolecule key={i} hx={hx} hy={hy} ang={ang} P={P} />;
            })}

            {/* legend */}
            <g>
              <rect x={432} y={276} width={200} height={54} rx={10} fill={P.panel} stroke={P.line} />
              <circle cx={448} cy={292} r={6} fill={P.blue} />
              <Label x={460} y={297} P={P} size={12} anchor="start">
                মাথা: পানি-আকর্ষী (হাইড্রোফিলিক)
              </Label>
              <polyline points="442,316 446,312 450,320 454,312 458,320" fill="none" stroke={P.orange} strokeWidth={2.5} />
              <Label x={466} y={320} P={P} size={12} anchor="start">
                লেজ: তেল-আকর্ষী (হাইড্রোফোবিক)
              </Label>
            </g>
            {lift >= 1 && (
              <Label x={ox} y={oy - 72} P={P} size={14} weight={700} color={P.emerald}>
                মিসেল
              </Label>
            )}
          </g>
        );
      }}
    </AnimStage>
  );
}

export default function ChemAnim12({ theme }) {
  return (
    <AnimList>
      <Micelle theme={theme} />
    </AnimList>
  );
}
