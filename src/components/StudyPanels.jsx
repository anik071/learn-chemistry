import React, { useState } from 'react';
import { Lightbulb, ChevronRight, RotateCcw, Search, AlertTriangle, Eye, EyeOff, Target } from 'lucide-react';

function StepExample({ ex, idx, theme }) {
  const [shown, setShown] = useState(0);
  const total = ex.steps.length;
  const done = shown >= total;
  return (
    <article className={`rounded-2xl border p-5 sm:p-6 ${theme.cardStatic}`}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <h3 className="font-bold text-[15px] sm:text-base leading-relaxed max-w-3xl">
          <span className="text-emerald-600 dark:text-emerald-400 mr-1.5">উদাহরণ {idx + 1}.</span>
          {ex.q}
        </h3>
        {ex.ref && <span className={`text-xs px-2 py-1 rounded-lg border ${theme.comingBadge}`}>{ex.ref}</span>}
      </div>
      <ol className="mt-4 space-y-2">
        {ex.steps.slice(0, shown).map((s, i) => (
          <li key={i} className={`fade-in flex gap-3 rounded-xl border p-3 ${theme.innerBox}`}>
            <span className="shrink-0 w-6 h-6 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-xs font-bold inline-flex items-center justify-center">{i + 1}</span>
            <span className="text-[15px] leading-relaxed whitespace-pre-wrap">{s}</span>
          </li>
        ))}
      </ol>
      {done && ex.answer && (
        <p className="fade-in mt-3 rounded-xl px-4 py-3 bg-emerald-500/10 border border-emerald-500/25 font-semibold text-emerald-700 dark:text-emerald-300">
          উত্তর: {ex.answer}
        </p>
      )}
      <div className="mt-4 flex flex-wrap gap-2">
        {!done ? (
          <>
            <button
              type="button"
              onClick={() => setShown((s) => s + 1)}
              className="press inline-flex items-center gap-1.5 h-11 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold"
            >
              পরের ধাপ ({shown + 1}/{total}) <ChevronRight className="w-4 h-4" />
            </button>
            <button type="button" onClick={() => setShown(total)} className={`press h-11 px-4 rounded-xl border text-sm ${theme.cardStatic} hover:border-emerald-500/50`}>
              সব ধাপ দেখাও
            </button>
          </>
        ) : (
          <button
            type="button"
            onClick={() => setShown(0)}
            className={`press inline-flex items-center gap-1.5 h-11 px-4 rounded-xl border text-sm ${theme.cardStatic} hover:border-emerald-500/50`}
          >
            <RotateCcw className="w-4 h-4" /> আবার শুরু
          </button>
        )}
      </div>
      {ex.tip && shown > 0 && (
        <p className={`flex gap-2 text-sm mt-3 ${theme.muted}`}>
          <Lightbulb className="w-4 h-4 mt-0.5 shrink-0 text-amber-500" />
          {ex.tip}
        </p>
      )}
    </article>
  );
}

/** Worked examples revealed one step at a time — made for teaching on the board */
export function ExamplesTab({ examples, theme }) {
  if (!examples?.length) return <p className={theme.muted}>এই অধ্যায়ের উদাহরণ শীঘ্রই যুক্ত হবে।</p>;
  return (
    <div className="space-y-5">
      <p className={`text-sm ${theme.muted}`}>“পরের ধাপ” চেপে একটি একটি ধাপ খোলো — খোলার আগে পরের ধাপটি কী হবে নিজে ভেবে দেখো।</p>
      {examples.map((ex, i) => (
        <StepExample key={i} ex={ex} idx={i} theme={theme} />
      ))}
    </div>
  );
}

/** One problem type: how to recognise it, the steps to solve it, a worked sample and the usual trap */
function ProblemType({ p, idx, theme }) {
  const [open, setOpen] = useState(false);
  return (
    <article className={`rounded-2xl border p-5 sm:p-6 ${theme.cardStatic}`}>
      <header className="flex flex-wrap items-start justify-between gap-3">
        <h3 className="flex items-start gap-3 font-bold text-base sm:text-lg leading-snug max-w-3xl">
          <span className="shrink-0 inline-flex w-8 h-8 items-center justify-center rounded-xl bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 text-sm font-bold tabular-nums">{idx + 1}</span>
          <span className="pt-0.5">{p.title}</span>
        </h3>
        {p.where && <span className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-sky-500/10 text-sky-700 dark:text-sky-300">{p.where}</span>}
      </header>

      {p.spot && (
        <p className={`mt-4 flex gap-2.5 text-[15px] leading-relaxed ${theme.subtle}`}>
          <Search className="w-4 h-4 mt-1 shrink-0 text-sky-500" />
          <span>
            <span className="font-semibold text-sky-700 dark:text-sky-300">কীভাবে চিনবে: </span>
            {p.spot}
          </span>
        </p>
      )}

      {p.steps?.length > 0 && (
        <div className="mt-4">
          <p className="flex items-center gap-2 text-sm font-semibold text-emerald-700 dark:text-emerald-300 mb-2">
            <Target className="w-4 h-4" /> সমাধানের পথ
          </p>
          <ol className="space-y-2">
            {p.steps.map((s, i) => (
              <li key={i} className={`flex gap-3 rounded-xl border px-3 py-2.5 ${theme.innerBox}`}>
                <span className="shrink-0 w-6 h-6 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-xs font-bold inline-flex items-center justify-center">{i + 1}</span>
                <span className="text-[15px] leading-relaxed whitespace-pre-wrap">{s}</span>
              </li>
            ))}
          </ol>
        </div>
      )}

      {p.example && (
        <div className="mt-4 rounded-xl border border-amber-500/30 bg-amber-500/[0.06] p-4">
          <p className="text-[15px] leading-relaxed">
            <span className="font-semibold text-amber-700 dark:text-amber-300">নমুনা: </span>
            {p.example.q}
          </p>
          {open && (
            <div className="fade-in mt-3 space-y-1.5">
              {p.example.steps?.map((s, i) => (
                <p key={i} className={`text-[15px] leading-relaxed whitespace-pre-wrap ${theme.subtle}`}>
                  → {s}
                </p>
              ))}
              {p.example.a && <p className="font-semibold text-emerald-700 dark:text-emerald-300 text-[15px]">উত্তর: {p.example.a}</p>}
            </div>
          )}
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            className={`press mt-3 inline-flex items-center gap-1.5 h-10 px-3.5 rounded-xl border text-sm font-medium ${theme.cardStatic} hover:border-amber-500/60`}
          >
            {open ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            {open ? 'সমাধান লুকাও' : 'সমাধান দেখাও'}
          </button>
        </div>
      )}

      {p.trap && (
        <p className="mt-4 flex gap-2.5 rounded-xl px-4 py-3 bg-rose-500/[0.07] border border-rose-500/25 text-[15px] leading-relaxed">
          <AlertTriangle className="w-4 h-4 mt-1 shrink-0 text-rose-500" />
          <span>
            <span className="font-semibold text-rose-700 dark:text-rose-300">সাবধান: </span>
            {p.trap}
          </span>
        </p>
      )}
    </article>
  );
}

export function ProblemTypesTab({ types, theme }) {
  if (!types?.length) return <p className={theme.muted}>এই অধ্যায়ের প্রশ্নের ধরন শীঘ্রই যুক্ত হবে।</p>;
  return (
    <div className="space-y-5">
      <p className={`text-sm ${theme.muted}`}>
        এই অধ্যায় থেকে পরীক্ষায় যে ধরনের প্রশ্ন আসে, প্রতিটি কীভাবে চিনবে আর কোন ধাপে সমাধান করবে। নমুনা প্রশ্নটি আগে নিজে চেষ্টা করে তারপর সমাধান খুলে মিলিয়ে নাও।
      </p>
      {types.map((p, i) => (
        <ProblemType key={i} p={p} idx={i} theme={theme} />
      ))}
    </div>
  );
}

/**
 * Gallery of the textbook's own figures for a chapter. Tap a figure to open it
 * large; arrow keys / buttons move between figures, Esc closes.
 */
export function FiguresTab({ figures = [], srcOf, credit, theme }) {
  const [open, setOpen] = React.useState(null);
  const total = figures.length;
  React.useEffect(() => {
    if (open == null) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(null);
      if (e.key === 'ArrowRight') setOpen((i) => (i + 1) % total);
      if (e.key === 'ArrowLeft') setOpen((i) => (i - 1 + total) % total);
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open, total]);
  if (!total) return <p className={theme.muted}>এই অধ্যায়ে পাঠ্যবইয়ের কোনো চিত্র নেই।</p>;
  return (
    <div>
      <div className="mb-4">
        <h3 className="font-bold text-lg">পাঠ্যবইয়ের চিত্র</h3>
        <p className={`text-sm mt-0.5 ${theme.muted}`}>এই অধ্যায়ের {total}টি চিত্র — যেকোনোটিতে ট্যাপ করলে বড় করে দেখাবে। {credit}</p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
        {figures.map(([name, cap], i) => (
          <button
            key={name}
            type="button"
            onClick={() => setOpen(i)}
            className={`press group text-left rounded-xl border overflow-hidden hover:border-emerald-500/60 transition-colors ${theme.cardStatic}`}
          >
            <div className="bg-white aspect-[4/3] flex items-center justify-center p-2 overflow-hidden">
              <img src={srcOf(name)} alt={cap} loading="lazy" className="max-w-full max-h-full object-contain transition-transform duration-300 group-hover:scale-[1.03]" />
            </div>
            <p className="px-3 py-2.5 text-[13px] leading-snug">
              <span className="font-semibold text-emerald-600 dark:text-emerald-400 mr-1">চিত্র {i + 1}.</span>
              {cap}
            </p>
          </button>
        ))}
      </div>
      {open != null && (
        <div role="dialog" aria-modal="true" aria-label={figures[open][1]} className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm flex flex-col" onClick={() => setOpen(null)}>
          <div className="flex items-center justify-between gap-3 px-4 py-3 text-white" onClick={(e) => e.stopPropagation()}>
            <p className="text-sm sm:text-base leading-snug">
              <span className="font-semibold text-emerald-300 mr-1.5">
                চিত্র {open + 1}/{total}
              </span>
              {figures[open][1]}
            </p>
            <button type="button" autoFocus onClick={() => setOpen(null)} aria-label="বন্ধ করো" className="press shrink-0 w-11 h-11 rounded-xl bg-white/10 hover:bg-white/20 text-xl">
              ×
            </button>
          </div>
          <div className="flex-1 min-h-0 flex items-center justify-center px-2 sm:px-16 pb-4 relative">
            <img
              key={open}
              src={srcOf(figures[open][0])}
              alt={figures[open][1]}
              onClick={(e) => e.stopPropagation()}
              className="fade-in max-w-full max-h-full object-contain rounded-lg bg-white p-2 sm:p-4"
              style={{ minWidth: 'min(92vw, 640px)', imageRendering: 'auto' }}
            />
            <button
              type="button"
              aria-label="আগের চিত্র"
              onClick={(e) => {
                e.stopPropagation();
                setOpen((open - 1 + total) % total);
              }}
              className="press absolute left-1 sm:left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/15 hover:bg-white/30 text-white text-2xl"
            >
              ‹
            </button>
            <button
              type="button"
              aria-label="পরের চিত্র"
              onClick={(e) => {
                e.stopPropagation();
                setOpen((open + 1) % total);
              }}
              className="press absolute right-1 sm:right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/15 hover:bg-white/30 text-white text-2xl"
            >
              ›
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
