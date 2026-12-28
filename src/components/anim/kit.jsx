import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Pause, Play, RotateCcw, Lightbulb, Maximize2, Minimize2 } from 'lucide-react';

/* ------------------------------------------------------------------ */
/* Math helpers                                                        */
/* ------------------------------------------------------------------ */
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, k) => a + (b - a) * k;
export const easeInOut = (k) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
export const easeOut = (k) => 1 - Math.pow(1 - k, 3);
/** progress of t inside window [a, b] → 0..1 */
export const seg = (t, a, b) => clamp((t - a) / (b - a));
/** triangle wave 0..1..0 with period 2 — used for bouncing motion */
export const tri = (x) => {
  const m = ((x % 2) + 2) % 2;
  return m < 1 ? m : 2 - m;
};
/** small deterministic PRNG so every render draws the same "random" scene */
export function rng(seed = 1) {
  let s = seed >>> 0;
  return () => {
    s += 0x6d2b79f5;
    let r = Math.imul(s ^ (s >>> 15), 1 | s);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}
export const bn = (n) => String(n).replace(/[0-9]/g, (d) => '০১২৩৪৫৬৭৮৯'[d]);

/* ------------------------------------------------------------------ */
/* Palette (resolved per theme so SVG never needs CSS vars)            */
/* ------------------------------------------------------------------ */
export function palette(isDark) {
  return isDark
    ? {
        dark: true,
        stage: '#0b1324',
        panel: '#111c33',
        ink: '#e2e8f0',
        muted: '#94a3b8',
        line: '#334155',
        faint: '#1e293b',
        glass: 'rgba(148,163,184,0.18)',
        water: 'rgba(56,189,248,0.22)',
        waterLine: '#38bdf8',
        emerald: '#34d399',
        teal: '#2dd4bf',
        sky: '#38bdf8',
        blue: '#60a5fa',
        amber: '#fbbf24',
        orange: '#fb923c',
        rose: '#fb7185',
        red: '#f87171',
        yellow: '#fde047',
        lime: '#a3e635',
        white: '#f8fafc',
      }
    : {
        dark: false,
        stage: '#f4f7f6',
        panel: '#ffffff',
        ink: '#0f172a',
        muted: '#64748b',
        line: '#cbd5e1',
        faint: '#e2e8f0',
        glass: 'rgba(100,116,139,0.12)',
        water: 'rgba(14,165,233,0.16)',
        waterLine: '#0ea5e9',
        emerald: '#059669',
        teal: '#0d9488',
        sky: '#0284c7',
        blue: '#2563eb',
        amber: '#d97706',
        orange: '#ea580c',
        rose: '#e11d48',
        red: '#dc2626',
        yellow: '#ca8a04',
        lime: '#65a30d',
        white: '#ffffff',
      };
}

/* ------------------------------------------------------------------ */
/* Hooks                                                               */
/* ------------------------------------------------------------------ */
export function useReducedMotion() {
  const [reduced, setReduced] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)').matches : false
  );
  useEffect(() => {
    if (!window.matchMedia) return undefined;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const on = () => setReduced(mq.matches);
    mq.addEventListener?.('change', on);
    return () => mq.removeEventListener?.('change', on);
  }, []);
  return reduced;
}

function useInView(ref) {
  const [inView, setInView] = useState(true);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin: '80px' });
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);
  return inView;
}

/* ------------------------------------------------------------------ */
/* AnimStage — the frame every animated explainer lives in            */
/* ------------------------------------------------------------------ */
/**
 * children: (t, P) => SVG nodes. `t` is seconds of play time.
 * onTick(dt): optional simulation step, called every frame while playing.
 * resetKey: changing it restarts the clock (e.g. when a control changes).
 */
export function AnimStage({
  title,
  desc,
  takeaway,
  theme,
  controls,
  readouts,
  viewBox = '0 0 640 340',
  staticT = 2.5,
  onTick,
  onReset,
  resetKey,
  tag = 'লাইভ অ্যানিমেশন',
  children,
}) {
  const reduced = useReducedMotion();
  const wrapRef = useRef(null);
  const inView = useInView(wrapRef);
  const [playing, setPlaying] = useState(!reduced);
  const [t, setT] = useState(reduced ? staticT : 0);
  const [full, setFull] = useState(false);
  useEffect(() => {
    const on = () => setFull(document.fullscreenElement === wrapRef.current);
    document.addEventListener('fullscreenchange', on);
    return () => document.removeEventListener('fullscreenchange', on);
  }, []);
  const toggleFull = () => {
    try {
      if (document.fullscreenElement) document.exitFullscreen();
      else wrapRef.current?.requestFullscreen?.();
    } catch {
      /* fullscreen not allowed */
    }
  };
  const tickRef = useRef(onTick);
  tickRef.current = onTick;
  const P = palette(Boolean(theme?.isDark));

  const restart = useCallback(() => {
    onReset?.();
    setT(reduced && !playing ? staticT : 0);
  }, [onReset, reduced, playing, staticT]);

  useEffect(() => {
    restart();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resetKey]);

  useEffect(() => {
    if (!playing || !inView) return undefined;
    let raf;
    let last = performance.now();
    const loop = (now) => {
      const dt = Math.max(0, Math.min(0.05, (now - last) / 1000));
      last = now;
      tickRef.current?.(dt);
      setT((p) => p + dt);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [playing, inView]);

  return (
    <figure ref={wrapRef} className={`rounded-2xl border overflow-hidden ${theme.innerBox}`}>
      <figcaption className="px-4 sm:px-5 pt-4 sm:pt-5 pb-3 flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 max-w-2xl">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            <span className="relative flex w-2 h-2">
              {playing && <span className="absolute inset-0 rounded-full bg-emerald-500 pulse-ring" />}
              <span className="relative w-2 h-2 rounded-full bg-emerald-500" />
            </span>
            {tag}
          </span>
          <h3 className="font-bold text-base sm:text-lg leading-snug mt-1">{title}</h3>
          {desc && <p className={`text-sm mt-1 leading-relaxed ${theme.muted}`}>{desc}</p>}
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? 'অ্যানিমেশন থামাও' : 'অ্যানিমেশন চালাও'}
            className="press inline-flex items-center justify-center gap-1.5 h-11 px-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold"
          >
            {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            <span className="hidden sm:inline">{playing ? 'থামাও' : 'চালাও'}</span>
          </button>
          <button
            type="button"
            onClick={restart}
            aria-label="শুরু থেকে আবার দেখাও"
            className={`press inline-flex items-center justify-center w-11 h-11 rounded-xl border ${theme.cardStatic} hover:border-emerald-500/60`}
          >
            <RotateCcw className="w-4 h-4" />
          </button>
          {typeof document !== 'undefined' && document.fullscreenEnabled && (
            <button
              type="button"
              onClick={toggleFull}
              aria-label={full ? 'প্রজেক্টর মোড বন্ধ করো' : 'প্রজেক্টর মোডে বড় করে দেখাও'}
              className={`press inline-flex items-center justify-center gap-1.5 h-11 px-3 rounded-xl border ${theme.cardStatic} hover:border-emerald-500/60`}
            >
              {full ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
              <span className="hidden lg:inline text-sm">{full ? 'ছোট করো' : 'প্রজেক্টর'}</span>
            </button>
          )}
        </div>
      </figcaption>

      <div className="px-3 sm:px-5">
        <div className="rounded-xl overflow-x-auto overflow-y-hidden no-scrollbar border border-black/5 dark:border-white/5" style={{ background: P.stage }}>
          <svg viewBox={viewBox} className={`w-full min-w-[520px] mx-auto h-auto block select-none ${full ? 'max-w-[min(100%,135vh)]' : 'max-w-[860px]'}`} role="img" aria-label={title}>
            {children(t, P)}
          </svg>
        </div>
        <p className={`sm:hidden text-xs text-center mt-1.5 ${theme.muted}`}>← পাশে সরিয়ে পুরো ছবি দেখো →</p>
      </div>

      {(controls || readouts) && (
        <div className="px-4 sm:px-5 pt-4 space-y-3">
          {readouts && <div className="flex flex-wrap gap-2">{readouts}</div>}
          {controls && <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-3">{controls}</div>}
        </div>
      )}

      {takeaway && (
        <div className="px-4 sm:px-5 py-4">
          <div className="flex gap-2.5 rounded-xl px-3.5 py-3 bg-amber-500/10 border border-amber-500/20">
            <Lightbulb className="w-4 h-4 mt-0.5 shrink-0 text-amber-500" />
            <p className={`text-sm leading-relaxed ${theme.subtle}`}>
              <span className="font-semibold text-amber-600 dark:text-amber-400 mr-1">মূল কথা:</span>
              {takeaway}
            </p>
          </div>
        </div>
      )}
      {!takeaway && <div className="h-4" />}
    </figure>
  );
}

/* ------------------------------------------------------------------ */
/* Controls                                                            */
/* ------------------------------------------------------------------ */
export function Slider({ label, value, min, max, step = 1, onChange, unit = '', format }) {
  const id = useRef(`s-${Math.random().toString(36).slice(2, 8)}`).current;
  const fill = ((value - min) / (max - min)) * 100;
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-sm font-medium">
          {label}
        </label>
        <span className="font-mono text-sm font-semibold text-emerald-600 dark:text-emerald-400 tabular-nums">
          {format ? format(value) : value}
          {unit && <span className="ml-0.5 opacity-80">{unit}</span>}
        </span>
      </div>
      <input
        id={id}
        type="range"
        className="range"
        min={min}
        max={max}
        step={step}
        value={value}
        style={{ '--fill': `${fill}%` }}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </div>
  );
}

export function Segmented({ label, options, value, onChange, theme }) {
  return (
    <div>
      {label && <div className="text-sm font-medium mb-1.5">{label}</div>}
      <div role="radiogroup" aria-label={label} className={`inline-flex flex-wrap gap-1 p-1 rounded-xl border ${theme.tabBar}`}>
        {options.map((o) => {
          const active = o.value === value;
          return (
            <button
              key={String(o.value)}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => onChange(o.value)}
              className={`press min-h-[40px] px-3 rounded-lg text-sm font-medium ${active ? theme.tabActive : theme.tabInactive}`}
            >
              {o.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function Readout({ label, value, tone = 'emerald' }) {
  const tones = {
    emerald: 'text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
    sky: 'text-sky-600 dark:text-sky-400 bg-sky-500/10 border-sky-500/20',
    amber: 'text-amber-600 dark:text-amber-400 bg-amber-500/10 border-amber-500/20',
    rose: 'text-rose-600 dark:text-rose-400 bg-rose-500/10 border-rose-500/20',
  };
  return (
    <div className={`inline-flex items-baseline gap-2 rounded-lg border px-3 py-1.5 ${tones[tone]}`}>
      <span className="text-xs font-medium opacity-90">{label}</span>
      <span className="font-mono text-sm font-semibold tabular-nums">{value}</span>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* SVG helpers                                                         */
/* ------------------------------------------------------------------ */
export function Arrow({ x1, y1, x2, y2, color, width = 2.5, head = 9, dash, opacity = 1 }) {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const hx1 = x2 - head * Math.cos(a - 0.45);
  const hy1 = y2 - head * Math.sin(a - 0.45);
  const hx2 = x2 - head * Math.cos(a + 0.45);
  const hy2 = y2 - head * Math.sin(a + 0.45);
  return (
    <g opacity={opacity}>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={width} strokeDasharray={dash} strokeLinecap="round" />
      <path d={`M${x2},${y2} L${hx1},${hy1} L${hx2},${hy2} Z`} fill={color} />
    </g>
  );
}

export function Label({ x, y, children, P, size = 14, color, anchor = 'middle', weight = 600, opacity = 1 }) {
  return (
    <text
      x={x}
      y={y}
      fontSize={size}
      fontWeight={weight}
      textAnchor={anchor}
      fill={color || P.ink}
      opacity={opacity}
      style={{ fontFamily: '"Hind Siliguri", "Anek Bangla", system-ui, sans-serif' }}
    >
      {children}
    </text>
  );
}

/** Wrapper used by each chapter's animation file */
export function AnimList({ children }) {
  return <div className="space-y-6">{children}</div>;
}
