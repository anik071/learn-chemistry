import React, { useState } from 'react';
import { AnimStage } from '../kit.jsx';

/** Row of selectable chips for picking a part of a diagram */
export function Chips({ items, value, onChange, label = 'অংশ বাছাই করো' }) {
  return (
    <div className="w-full">
      <p className="text-xs font-semibold mb-2 opacity-70">{label}</p>
      <div className="flex flex-wrap gap-2" role="radiogroup" aria-label={label}>
        {items.map((it) => {
          const on = it.id === value;
          return (
            <button
              key={it.id}
              type="button"
              role="radio"
              aria-checked={on}
              onClick={() => onChange(it.id)}
              className={`press min-h-[40px] px-3 py-1.5 rounded-xl border text-sm font-medium transition-colors ${
                on ? 'bg-emerald-600 border-emerald-600 text-white' : 'border-slate-300/60 dark:border-slate-600/70 hover:border-emerald-500/60'
              }`}
            >
              {it.name}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/**
 * A labelled diagram the student can explore: pick a part, it lights up and its
 * description appears below. children: (t, P, activeId, on) => SVG, where on(id)
 * returns 1 for the chosen part (or for every part when nothing is chosen) and a
 * dimmed opacity otherwise.
 */
export function Explorer({ theme, title, desc, parts, initial, staticT = 3, chipLabel, extraControls, children }) {
  const [active, setActive] = useState(initial ?? parts[0].id);
  const part = parts.find((p) => p.id === active);
  const on = (id) => (id === active ? 1 : 0.28);
  return (
    <AnimStage
      theme={theme}
      title={title}
      desc={desc}
      staticT={staticT}
      tag="লেবেলযুক্ত চিত্র"
      takeaway={part ? `${part.name}: ${part.desc}` : undefined}
      controls={
        <>
          <Chips items={parts} value={active} onChange={setActive} label={chipLabel} />
          {extraControls}
        </>
      }
    >
      {(t, P) => children(t, P, active, on)}
    </AnimStage>
  );
}

/** Pulsing ring that marks the selected part */
export function Glow({ cx, cy, r, P, t, color }) {
  const k = 0.5 + 0.5 * Math.sin(t * 4);
  return <circle cx={cx} cy={cy} r={r + 3 * k} fill="none" stroke={color || P.amber} strokeWidth={2.5} opacity={0.5 + 0.4 * k} />;
}

/** Leader line + label used on diagrams */
export function Tag({ x, y, tx, ty, text, P, active = true, anchor }) {
  const a = anchor || (tx < x ? 'end' : 'start');
  return (
    <g opacity={active ? 1 : 0.45}>
      <line x1={x} y1={y} x2={tx} y2={ty} stroke={P.muted} strokeWidth={1.2} />
      <circle cx={x} cy={y} r={2.5} fill={P.muted} />
      <text x={tx + (a === 'end' ? -4 : 4)} y={ty + 4} textAnchor={a} fontSize={12.5} fontWeight={active ? 700 : 500} fill={active ? P.ink : P.muted} fontFamily="inherit">
        {text}
      </text>
    </g>
  );
}

/** Stepper: cycles through stages automatically, or lets the student pick one */
export function useStage(n, per = 2.4) {
  const [pinned, setPinned] = useState(null);
  const at = (t) => (pinned != null ? pinned : Math.floor(t / per) % n);
  return { pinned, setPinned, at };
}

/** URL of a textbook figure copied into public/figs/bio */
export const fig = (name) => `${import.meta.env.BASE_URL}figs/bio/${name}.webp`;
export const BOOK_CREDIT = 'চিত্র: জীববিজ্ঞান, নবম-দশম শ্রেণি (NCTB)';

/**
 * A real textbook figure the student can explore. Each part can carry a hotspot
 * (`at: [x%, y%]`, or `{ viewId: [x%, y%] }` when there are several views) and/or
 * its own picture (`src`). Picking a chip or a numbered hotspot highlights the
 * part and shows its explanation. "নিজেকে যাচাই" asks for parts one by one.
 */
export function FigureExplorer({ theme, title, desc, parts, initial, chipLabel = 'অংশ বাছাই করো', src, views, initialView, credit = BOOK_CREDIT, extra, maxH = 500 }) {
  const [view, setView] = useState(initialView ?? views?.[0]?.id);
  const [active, setActive] = useState(initial ?? parts[0].id);
  const [quiz, setQuiz] = useState(null); // { target, result, score, total }
  const [nat, setNat] = useState(null);
  const [full, setFull] = useState(false);
  const wrapRef = React.useRef(null);
  React.useEffect(() => {
    const on = () => setFull(document.fullscreenElement === wrapRef.current);
    document.addEventListener('fullscreenchange', on);
    return () => document.removeEventListener('fullscreenchange', on);
  }, []);

  const visible = parts.filter((p) => !p.views || p.views.includes(view));
  const part = visible.find((p) => p.id === active) || visible[0];
  const posOf = (p) => (Array.isArray(p.at) ? p.at : p.at?.[view]);
  const viewSrc = views ? views.find((v) => v.id === view)?.src : src;
  const shown = part?.src || viewSrc;
  const spots = visible.filter((p) => posOf(p) && (!p.src || p.src === shown) && (part?.src ? p.id === part.id : !p.src));
  const quizzable = visible.filter((p) => posOf(p) && !p.src);

  const pickTarget = (prev) => {
    const pool = quizzable.filter((p) => p.id !== prev);
    return pool[Math.floor(Math.random() * pool.length)]?.id;
  };
  const startQuiz = () => {
    setActive(quizzable[0]?.id);
    setQuiz({ target: pickTarget(null), result: null, score: 0, total: 0 });
  };
  const choose = (id) => {
    if (quiz && !quiz.result) {
      const ok = id === quiz.target;
      setQuiz({ ...quiz, result: ok ? 'ok' : 'bad', picked: id, score: quiz.score + (ok ? 1 : 0), total: quiz.total + 1 });
      setActive(quiz.target);
      return;
    }
    setActive(id);
  };
  const next = () => setQuiz({ ...quiz, target: pickTarget(quiz.target), result: null, picked: null });
  const toggleFull = () => {
    try {
      if (document.fullscreenElement) document.exitFullscreen();
      else wrapRef.current?.requestFullscreen?.();
    } catch {
      /* not allowed */
    }
  };
  const nameOf = (id) => parts.find((p) => p.id === id)?.name;
  const limitH = full ? '80vh' : `${maxH}px`;
  const width = nat ? `min(100%, ${Math.round(nat.w * 1.8)}px, calc(${limitH} * ${(nat.w / nat.h).toFixed(4)}))` : '100%';

  return (
    <figure ref={wrapRef} className={`rounded-2xl border overflow-hidden ${theme.innerBox} ${full ? 'overflow-y-auto' : ''}`}>
      <figcaption className="px-4 sm:px-5 pt-4 sm:pt-5 pb-3 flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 max-w-2xl">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            পাঠ্যবইয়ের চিত্র
          </span>
          <h3 className="font-bold text-base sm:text-lg leading-snug mt-1">{title}</h3>
          {desc && <p className={`text-sm mt-1 leading-relaxed ${theme.muted}`}>{desc}</p>}
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          {quizzable.length > 2 && (
            <button
              type="button"
              onClick={() => (quiz ? setQuiz(null) : startQuiz())}
              className={`press inline-flex items-center justify-center h-11 px-3.5 rounded-xl text-sm font-semibold ${quiz ? 'bg-amber-500 text-white' : 'bg-emerald-600 hover:bg-emerald-700 text-white'}`}
            >
              {quiz ? 'যাচাই শেষ' : 'নিজেকে যাচাই'}
            </button>
          )}
          {typeof document !== 'undefined' && document.fullscreenEnabled && (
            <button
              type="button"
              onClick={toggleFull}
              aria-label={full ? 'প্রজেক্টর মোড বন্ধ করো' : 'প্রজেক্টর মোডে বড় করে দেখাও'}
              className={`press inline-flex items-center justify-center h-11 px-3 rounded-xl border text-sm ${theme.cardStatic} hover:border-emerald-500/60`}
            >
              {full ? 'ছোট করো' : 'প্রজেক্টর'}
            </button>
          )}
        </div>
      </figcaption>

      {quiz && (
        <div className="mx-4 sm:mx-5 mb-3 rounded-xl px-3.5 py-2.5 bg-amber-500/10 border border-amber-500/30 text-sm flex flex-wrap items-center gap-x-3 gap-y-2">
          {!quiz.result && (
            <span>
              চিত্রে <b>{nameOf(quiz.target)}</b> কোথায়? নম্বরে ট্যাপ করো।
            </span>
          )}
          {quiz.result === 'ok' && <span className="font-semibold text-emerald-600 dark:text-emerald-400">ঠিক! এটাই {nameOf(quiz.target)}।</span>}
          {quiz.result === 'bad' && (
            <span className="font-semibold text-rose-600 dark:text-rose-400">
              হয়নি — ওটা {nameOf(quiz.picked)}। {nameOf(quiz.target)} জ্বলজ্বল করছে।
            </span>
          )}
          <span className={theme.muted}>
            স্কোর {quiz.score}/{quiz.total}
          </span>
          {quiz.result && (
            <button type="button" onClick={next} className="press ml-auto h-9 px-3 rounded-lg bg-amber-500 text-white font-semibold">
              পরের প্রশ্ন
            </button>
          )}
        </div>
      )}

      <div className="px-3 sm:px-5">
        <div className="rounded-xl bg-white border border-black/5 dark:border-white/10 p-2 sm:p-3 flex justify-center">
          <div className="relative" style={{ width }}>
            <img
              key={shown}
              src={shown}
              alt={part?.src ? part.name : title}
              onLoad={(e) => setNat({ w: e.currentTarget.naturalWidth, h: e.currentTarget.naturalHeight })}
              className="block w-full h-auto select-none fade-in"
              draggable={false}
            />
            {spots.map((p) => {
              const [x, y] = posOf(p);
              const on = p.id === part?.id && !(quiz && !quiz.result);
              const n = visible.indexOf(p) + 1;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => choose(p.id)}
                  aria-label={quiz && !quiz.result ? `চিহ্ন ${n}` : p.name}
                  className="absolute -translate-x-1/2 -translate-y-1/2 p-1.5"
                  style={{ left: `${x}%`, top: `${y}%` }}
                >
                  <span className="relative flex items-center justify-center">
                    {on && <span className="absolute w-9 h-9 rounded-full bg-amber-400/50 animate-ping" />}
                    <span
                      className={`relative flex items-center justify-center w-6 h-6 rounded-full text-[11px] font-bold border-2 shadow transition-all ${
                        on ? 'bg-amber-500 border-white text-white scale-125' : 'bg-white/95 border-emerald-600 text-emerald-700'
                      }`}
                    >
                      {n}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
        <p className={`text-[11px] mt-1.5 text-right ${theme.muted}`}>{credit}</p>
      </div>

      <div className="px-4 sm:px-5 pt-3 space-y-3">
        {views && (
          <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="চিত্র বাছাই">
            {views.map((v) => (
              <button
                key={v.id}
                type="button"
                role="radio"
                aria-checked={v.id === view}
                onClick={() => {
                  setView(v.id);
                  setQuiz(null);
                }}
                className={`press min-h-[40px] px-3.5 py-1.5 rounded-xl text-sm font-semibold border ${v.id === view ? 'bg-sky-600 border-sky-600 text-white' : 'border-slate-300/60 dark:border-slate-600/70'}`}
              >
                {v.name}
              </button>
            ))}
          </div>
        )}
        {!quiz && <Chips items={visible.map((p, i) => ({ id: p.id, name: posOf(p) && !p.src && !/^[০-৯0-9]/.test(p.name) ? `${i + 1}. ${p.name}` : p.name }))} value={part?.id} onChange={choose} label={chipLabel} />}
        {extra}
      </div>

      {part && (!quiz || quiz.result) && (
        <div className="px-4 sm:px-5 py-4">
          <div className="rounded-xl px-3.5 py-3 bg-amber-500/10 border border-amber-500/20">
            <p className={`text-sm leading-relaxed ${theme.subtle}`}>
              <span className="font-semibold text-amber-600 dark:text-amber-400 mr-1">{part.name}:</span>
              {part.desc}
            </p>
          </div>
        </div>
      )}
      {quiz && !quiz.result && <div className="h-4" />}
    </figure>
  );
}
