import React, { useState } from 'react';
import { Lightbulb, Target, Clock3, AlertTriangle, MessageCircleQuestion, Users, BookMarked, Check, X, ChevronRight, Eye, RotateCcw } from 'lucide-react';

function Card({ theme, icon: Icon, title, tone = 'emerald', children }) {
  const tones = {
    emerald: 'text-emerald-600 dark:text-emerald-400 bg-emerald-500/10',
    amber: 'text-amber-600 dark:text-amber-400 bg-amber-500/10',
    rose: 'text-rose-600 dark:text-rose-400 bg-rose-500/10',
    sky: 'text-sky-600 dark:text-sky-400 bg-sky-500/10',
  };
  return (
    <section className={`rounded-2xl border p-5 sm:p-6 ${theme.cardStatic}`}>
      <h2 className="flex items-center gap-2.5 text-base sm:text-lg font-bold mb-4">
        <span className={`inline-flex w-9 h-9 items-center justify-center rounded-xl ${tones[tone]}`}>
          <Icon className="w-[18px] h-[18px]" />
        </span>
        {title}
      </h2>
      {children}
    </section>
  );
}

function AskQuestion({ q, a, theme, idx }) {
  const [open, setOpen] = useState(false);
  return (
    <li className={`rounded-xl border p-4 ${theme.innerBox}`}>
      <p className="font-medium text-[15px]">
        <span className="font-semibold text-sky-600 dark:text-sky-400 mr-1.5">প্রশ্ন {idx + 1}.</span>
        {q}
      </p>
      {open ? (
        <p className={`fade-in text-sm mt-2 leading-relaxed ${theme.subtle}`}>
          <span className="font-semibold text-emerald-600 dark:text-emerald-400 mr-1">প্রত্যাশিত উত্তর:</span>
          {a}
        </p>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className={`press mt-2 inline-flex items-center gap-1.5 min-h-[40px] px-3 rounded-lg border text-sm ${theme.cardStatic} hover:border-emerald-500/50`}
        >
          <Eye className="w-4 h-4" /> উত্তর দেখাও
        </button>
      )}
    </li>
  );
}

/** Teacher's guide: outcomes, a timed 40-minute lesson, misconceptions, check questions, activity, homework */
export function TeachTab({ teach, theme }) {
  if (!teach) return null;
  const total = (teach.flow || []).reduce((s, f) => s + (f.min || 0), 0) || 40;
  return (
    <div className="space-y-5">
      <div className={`rounded-2xl border p-4 sm:p-5 flex flex-wrap items-center gap-3 ${theme.innerBox}`}>
        <span className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">শিক্ষকের জন্য</span>
        <span className={`text-sm ${theme.muted}`}>
          এক পিরিয়ডের ({total} মিনিট) পাঠ পরিকল্পনা। ক্লাসে অ্যানিমেশন বড় পর্দায় দেখাতে অ্যানিমেশন ট্যাবের “প্রজেক্টর” বোতাম চাপুন।
        </span>
      </div>

      {teach.outcomes?.length > 0 && (
        <Card theme={theme} icon={Target} title="পাঠ শেষে শিক্ষার্থীরা পারবে">
          <ul className="grid sm:grid-cols-2 gap-2.5">
            {teach.outcomes.map((o) => (
              <li key={o} className={`flex gap-2.5 rounded-xl border p-3 text-[15px] ${theme.innerBox}`}>
                <Check className="w-4 h-4 mt-1 shrink-0 text-emerald-500" />
                <span>{o}</span>
              </li>
            ))}
          </ul>
        </Card>
      )}

      {teach.flow?.length > 0 && (
        <Card theme={theme} icon={Clock3} title="ক্লাস যেভাবে চালাবেন" tone="sky">
          <div className="flex h-3 rounded-full overflow-hidden mb-5" aria-hidden="true">
            {teach.flow.map((f, i) => (
              <div key={i} style={{ width: `${(f.min / total) * 100}%` }} className={['bg-emerald-500', 'bg-sky-500', 'bg-amber-500', 'bg-teal-500', 'bg-rose-400', 'bg-lime-500'][i % 6]} />
            ))}
          </div>
          <ol className="relative space-y-4 pl-6 border-l-2 border-dashed border-slate-300 dark:border-slate-700">
            {teach.flow.map((f, i) => (
              <li key={i} className="relative">
                <span className="absolute -left-[33px] top-0.5 w-4 h-4 rounded-full border-2 border-sky-500 bg-white dark:bg-slate-900" />
                <div className="flex flex-wrap items-baseline gap-2">
                  <span className="tabular-nums text-xs font-semibold px-2 py-0.5 rounded-md bg-sky-500/10 text-sky-700 dark:text-sky-300">{f.min} মিনিট</span>
                  <h3 className="font-bold">{f.title}</h3>
                </div>
                <p className={`text-[15px] mt-1 leading-relaxed ${theme.subtle}`}>{f.do}</p>
                {f.board && (
                  <pre className="mt-2 rounded-xl px-4 py-3 bg-slate-900 text-emerald-200 dark:bg-black/40 font-mono text-[13px] leading-relaxed whitespace-pre-wrap overflow-x-auto">
                    {f.board}
                  </pre>
                )}
              </li>
            ))}
          </ol>
        </Card>
      )}

      {teach.mistakes?.length > 0 && (
        <Card theme={theme} icon={AlertTriangle} title="শিক্ষার্থীরা যেসব ভুল বেশি করে" tone="rose">
          <div className="space-y-3">
            {teach.mistakes.map((m, i) => (
              <div key={i} className="grid sm:grid-cols-2 gap-2">
                <div className="flex gap-2 rounded-xl border border-rose-500/30 bg-rose-500/5 p-3 text-[15px]">
                  <X className="w-4 h-4 mt-1 shrink-0 text-rose-500" />
                  <span>{m.wrong}</span>
                </div>
                <div className="flex gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-3 text-[15px]">
                  <Check className="w-4 h-4 mt-1 shrink-0 text-emerald-500" />
                  <span>{m.right}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {teach.ask?.length > 0 && (
        <Card theme={theme} icon={MessageCircleQuestion} title="ক্লাসে যা জিজ্ঞেস করবেন" tone="sky">
          <ol className="space-y-3">
            {teach.ask.map((x, i) => (
              <AskQuestion key={i} idx={i} q={x.q} a={x.a} theme={theme} />
            ))}
          </ol>
        </Card>
      )}

      <div className="grid md:grid-cols-2 gap-5">
        {teach.activity && (
          <Card theme={theme} icon={Users} title="দলগত কাজ / হাতে-কলমে" tone="amber">
            <p className={`text-[15px] leading-relaxed ${theme.subtle}`}>{teach.activity}</p>
          </Card>
        )}
        {teach.homework && (
          <Card theme={theme} icon={BookMarked} title="বাড়ির কাজ">
            <p className={`text-[15px] leading-relaxed ${theme.subtle}`}>{teach.homework}</p>
          </Card>
        )}
      </div>
    </div>
  );
}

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
      <p className={`text-sm ${theme.muted}`}>“পরের ধাপ” চেপে চেপে বোর্ডে লেখার মতো করে একটি একটি ধাপ খুলুন — শিক্ষার্থীদের আগে পরের ধাপটি অনুমান করতে বলুন।</p>
      {examples.map((ex, i) => (
        <StepExample key={i} ex={ex} idx={i} theme={theme} />
      ))}
    </div>
  );
}
