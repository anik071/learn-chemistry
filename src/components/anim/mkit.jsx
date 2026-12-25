import React from 'react';
import { Label } from './kit.jsx';

/** Linear map from math coordinates to an SVG box. */
export function scale(box, xr, yr) {
  const [l, t, w, h] = box;
  const X = (x) => l + ((x - xr[0]) / (xr[1] - xr[0])) * w;
  const Y = (y) => t + h - ((y - yr[0]) / (yr[1] - yr[0])) * h;
  const ix = (px) => xr[0] + ((px - l) / w) * (xr[1] - xr[0]);
  return { X, Y, ix, box, xr, yr };
}

/** Grid + axes + integer ticks for a scale created with scale(). */
export function Axes({ S, P, step = 1, labelEvery = 1, xLabel = 'x', yLabel = 'y', grid = true, ticks = true }) {
  const [l, t, w, h] = S.box;
  const xs = [];
  const ys = [];
  for (let x = Math.ceil(S.xr[0] / step) * step; x <= S.xr[1] + 1e-9; x += step) xs.push(+x.toFixed(6));
  for (let y = Math.ceil(S.yr[0] / step) * step; y <= S.yr[1] + 1e-9; y += step) ys.push(+y.toFixed(6));
  const ox = Math.min(Math.max(S.X(0), l), l + w);
  const oy = Math.min(Math.max(S.Y(0), t), t + h);
  return (
    <g>
      {grid &&
        xs.map((x) => <line key={`gx${x}`} x1={S.X(x)} y1={t} x2={S.X(x)} y2={t + h} stroke={P.faint} strokeWidth={1} />)}
      {grid &&
        ys.map((y) => <line key={`gy${y}`} x1={l} y1={S.Y(y)} x2={l + w} y2={S.Y(y)} stroke={P.faint} strokeWidth={1} />)}
      <line x1={l} y1={oy} x2={l + w} y2={oy} stroke={P.muted} strokeWidth={1.8} />
      <line x1={ox} y1={t} x2={ox} y2={t + h} stroke={P.muted} strokeWidth={1.8} />
      <path d={`M${l + w} ${oy} l-8 -4 v8 z`} fill={P.muted} />
      <path d={`M${ox} ${t} l-4 8 h8 z`} fill={P.muted} />
      <Label x={l + w - 4} y={oy - 8} P={P} size={13} anchor="end" color={P.muted}>
        {xLabel}
      </Label>
      <Label x={ox + 8} y={t + 14} P={P} size={13} anchor="start" color={P.muted}>
        {yLabel}
      </Label>
      {ticks &&
        xs
          .filter((x) => x !== 0 && Math.round(x / step) % labelEvery === 0)
          .map((x) => (
            <Label key={`tx${x}`} x={S.X(x)} y={oy + 15} P={P} size={11} color={P.muted} weight={500}>
              {x}
            </Label>
          ))}
      {ticks &&
        ys
          .filter((y) => y !== 0 && Math.round(y / step) % labelEvery === 0)
          .map((y) => (
            <Label key={`ty${y}`} x={ox - 6} y={S.Y(y) + 4} P={P} size={11} anchor="end" color={P.muted} weight={500}>
              {y}
            </Label>
          ))}
    </g>
  );
}

/** SVG path for y = fn(x); breaks the stroke where the function leaves the plot or jumps. */
export function fnPath(fn, S, n = 240, from = S.xr[0], to = S.xr[1]) {
  let d = '';
  let pen = false;
  const [, t, , h] = S.box;
  for (let i = 0; i <= n; i++) {
    const x = from + ((to - from) * i) / n;
    const y = fn(x);
    const py = S.Y(y);
    const ok = Number.isFinite(y) && py > t - 400 && py < t + h + 400;
    if (!ok) {
      pen = false;
      continue;
    }
    d += `${pen ? 'L' : 'M'}${S.X(x).toFixed(1)} ${py.toFixed(1)} `;
    pen = true;
  }
  return d;
}

/** Clip rectangle helper: <ClipBox id S /> then clipPath={`url(#id)`} */
export function ClipBox({ id, S }) {
  const [l, t, w, h] = S.box;
  return (
    <defs>
      <clipPath id={id}>
        <rect x={l} y={t} width={w} height={h} />
      </clipPath>
    </defs>
  );
}

export const fmt = (v, d = 2) => {
  if (!Number.isFinite(v)) return '∞';
  const r = +v.toFixed(d);
  return Object.is(r, -0) ? '0' : String(r);
};

/** angle arc path at vertex (cx,cy) from angle a1 to a2 (radians, SVG coords), radius r */
export function arcPath(cx, cy, r, a1, a2) {
  const x1 = cx + r * Math.cos(a1);
  const y1 = cy + r * Math.sin(a1);
  const x2 = cx + r * Math.cos(a2);
  const y2 = cy + r * Math.sin(a2);
  let d = a2 - a1;
  while (d < 0) d += Math.PI * 2;
  const large = d > Math.PI ? 1 : 0;
  return `M${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2}`;
}
