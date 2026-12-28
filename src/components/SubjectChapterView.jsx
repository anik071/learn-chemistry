import React, { useState, useEffect, Suspense } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calculator,
  Clapperboard,
  Eye,
  FileText,
  HelpCircle,
  ChevronDown,
  Loader2,
  Clock,
  Trophy,
  ListOrdered,
  Puzzle,
  Images,
} from 'lucide-react';
import { ExamplesTab, ProblemTypesTab, FiguresTab } from './StudyPanels.jsx';

const TABS = [
  { id: 'animation', label: 'Live Animation', bn: 'অ্যানিমেশন', icon: Clapperboard },
  { id: 'figures', label: 'Figures', bn: 'চিত্র', icon: Images },
  { id: 'types', label: 'Problem Types', bn: 'প্রশ্নের ধরন', icon: Puzzle },
  { id: 'examples', label: 'Worked Examples', bn: 'উদাহরণ', icon: ListOrdered },
  { id: 'visuals', label: 'Visuals', bn: 'ভিজ্যুয়াল', icon: Eye },
  { id: 'theory', label: 'Theory', bn: 'তত্ত্ব', icon: FileText },
  { id: 'formulas', label: 'Formulas', bn: 'সূত্র', icon: Calculator },
  { id: 'qa', label: 'Exam Q&A', bn: 'প্রশ্নোত্তর', icon: HelpCircle },
];

function Loading({ theme, text }) {
  return (
    <div className="py-16 flex flex-col items-center justify-center gap-3" role="status">
      <Loader2 className="w-7 h-7 animate-spin text-emerald-500" />
      <p className={`text-sm ${theme.muted}`}>{text}</p>
    </div>
  );
}

function SectionHeading({ title, sub, theme }) {
  return (
    <div className="mb-4">
      <h2 className="text-lg sm:text-xl font-bold">{title}</h2>
      {sub && <p className={`text-sm mt-0.5 ${theme.muted}`}>{sub}</p>}
    </div>
  );
}

function Disclosure({ title, open, onToggle, theme, children, strong }) {
  return (
    <div className={`rounded-xl border overflow-hidden transition-colors ${theme.innerBox} ${open ? 'border-emerald-500/40' : ''}`}>
      <button
        type="button"
        aria-expanded={open}
        onClick={onToggle}
        className={`w-full min-h-[52px] px-4 sm:px-5 py-3.5 text-left flex items-center justify-between gap-4 text-sm sm:text-base ${strong ? 'font-semibold' : 'font-medium'}`}
      >
        <span>{title}</span>
        <ChevronDown className={`w-4 h-4 shrink-0 transition-transform duration-300 ${open ? 'rotate-180 text-emerald-500' : theme.muted}`} />
      </button>
      <div className={`grid transition-[grid-template-rows] duration-300 ease-out ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
        <div className="overflow-hidden">
          <div className={`px-4 sm:px-5 pb-4 pt-3 border-t ${theme.borderSubtle}`}>{children}</div>
        </div>
      </div>
    </div>
  );
}

/**
 * Shared chapter page for every subject. Subject-specific bits come in `config`.
 */
export default function SubjectChapterView({ chapter, totalChapters, onBack, onSelectChapter, theme, config }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('animation');
  const [mcqAnswers, setMcqAnswers] = useState({});
  const [openCqId, setOpenCqId] = useState(null);
  const [openShortIdx, setOpenShortIdx] = useState(0);
  const [typesBook, setTypesBook] = useState(null);

  const loader = config.dataLoaders[chapter.id];
  const isReady = chapter.status !== 'coming_soon' && Boolean(loader);
  const AnimComp = config.anims?.[chapter.id];
  const VisualsComp = config.visuals?.[chapter.id];
  const formulas = config.formulas?.[chapter.id] || data?.formulas || [];
  const tabs = TABS.filter((tb) => {
    if (tb.id === 'animation') return Boolean(AnimComp);
    if (tb.id === 'visuals') return Boolean(VisualsComp);
    if (tb.id === 'types') return Boolean(config.problemTypes || config.typesInData);
    if (tb.id === 'examples') return Boolean(config.hasExamples);
    if (tb.id === 'figures') return Boolean(config.figures?.[chapter.id]?.length);
    return true;
  });

  useEffect(() => {
    if (!config.problemTypes || typesBook) return undefined;
    let cancelled = false;
    config
      .problemTypes()
      .then((m) => !cancelled && setTypesBook(m.default))
      .catch(() => {});
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [config]);

  useEffect(() => {
    let cancelled = false;
    setActiveTab(AnimComp ? 'animation' : VisualsComp ? 'visuals' : 'theory');
    setMcqAnswers({});
    setOpenShortIdx(0);
    if (!isReady) {
      setData(null);
      setLoading(false);
      return undefined;
    }
    setLoading(true);
    loader()
      .then((mod) => {
        if (cancelled) return;
        setData(mod.default);
        setOpenCqId(mod.default.cqs?.[0]?.id ?? null);
        setLoading(false);
      })
      .catch(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chapter.id, isReady]);

  const mcqTotal = data?.mcqs?.length || 0;
  const mcqDone = Object.keys(mcqAnswers).length;
  const mcqRight = data?.mcqs?.filter((m) => mcqAnswers[m.id] === m.correct).length || 0;

  const titleOf = (id) => {
    const c = config.chapters?.find((x) => x.id === id);
    return c ? `${c.bnNumber}. ${c.bnTitle}` : `অধ্যায় ${id}`;
  };

  const goTab = (id) => {
    setActiveTab(id);
  };

  const onTabKey = (e) => {
    const idx = tabs.findIndex((tb) => tb.id === activeTab);
    if (e.key === 'ArrowRight') goTab(tabs[(idx + 1) % tabs.length].id);
    if (e.key === 'ArrowLeft') goTab(tabs[(idx - 1 + tabs.length) % tabs.length].id);
  };

  return (
    <section className="space-y-6">
      {/* Top navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className={`press inline-flex items-center gap-2 h-11 px-4 rounded-xl border text-sm font-medium ${theme.cardStatic} hover:border-emerald-500/50`}
        >
          <ArrowLeft className="w-4 h-4 text-emerald-500" />
          সব অধ্যায় ({totalChapters})
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={chapter.id <= 1}
            onClick={() => onSelectChapter(chapter.id - 1)}
            aria-label="আগের অধ্যায়"
            className={`press inline-flex items-center gap-1.5 h-11 px-3.5 rounded-xl border text-sm font-medium disabled:opacity-40 disabled:pointer-events-none ${theme.cardStatic} hover:border-emerald-500/50`}
          >
            <ArrowLeft className="w-4 h-4" /> <span className="hidden sm:inline">অধ্যায়</span> {chapter.id - 1 > 0 ? chapter.id - 1 : ''}
          </button>
          <button
            type="button"
            disabled={chapter.id >= totalChapters}
            onClick={() => onSelectChapter(chapter.id + 1)}
            aria-label="পরের অধ্যায়"
            className={`press inline-flex items-center gap-1.5 h-11 px-3.5 rounded-xl border text-sm font-medium disabled:opacity-40 disabled:pointer-events-none ${theme.cardStatic} hover:border-emerald-500/50`}
          >
            <span className="hidden sm:inline">অধ্যায়</span> {chapter.id < totalChapters ? chapter.id + 1 : ''} <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Chapter banner */}
      <header className={`enter relative overflow-hidden rounded-3xl border p-6 sm:p-8 ${theme.hero}`}>
        <div className="absolute inset-0 lab-grid opacity-70 pointer-events-none" aria-hidden="true" />
        <div
          className="absolute -right-6 -top-10 sm:right-4 sm:top-1/2 sm:-translate-y-1/2 font-display font-extrabold leading-none select-none pointer-events-none text-emerald-500/10 dark:text-emerald-400/10"
          style={{ fontSize: 'clamp(140px, 22vw, 240px)' }}
          aria-hidden="true"
        >
          {chapter.bnNumber}
        </div>
        <div className="relative">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className={`px-3 py-1 rounded-lg text-xs font-semibold border ${theme.badge}`}>
              {config.subjectBn} • অধ্যায় {chapter.bnNumber}
            </span>
            <span className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-lg border ${theme.cardStatic} ${theme.muted}`}>
              <BookOpen className="w-3.5 h-3.5 text-teal-500" />
              পাঠ্যবই পৃষ্ঠা {chapter.page}
            </span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-bold tracking-tight max-w-3xl">{chapter.bnTitle}</h1>
          <p className={`text-base sm:text-lg font-medium mt-1 ${theme.subtle}`}>{chapter.enTitle}</p>
          <p className={`text-sm sm:text-[15px] mt-3 max-w-3xl leading-relaxed ${theme.muted}`}>{chapter.summary}</p>
        </div>
      </header>

      {!isReady ? (
        <div className={`rounded-2xl border p-10 text-center ${theme.cardStatic}`}>
          <Clock className="w-8 h-8 mx-auto mb-3 text-slate-400" />
          <h2 className="text-lg font-bold mb-1">অধ্যায় {chapter.bnNumber} শীঘ্রই যুক্ত হবে</h2>
          <p className={`text-sm ${theme.muted}`}>এই অধ্যায়ের ভিজ্যুয়াল, সূত্র, তত্ত্ব ও প্রশ্নোত্তর তৈরি হচ্ছে।</p>
        </div>
      ) : (
        <>
          {/* Tabs */}
          <div className="md:sticky md:top-[64px] z-20 py-1 md:py-2 md:backdrop-blur-md">
            <div
              role="tablist"
              aria-label="অধ্যায়ের অংশ"
              onKeyDown={onTabKey}
              className={`flex gap-1 p-1 rounded-2xl border overflow-x-auto no-scrollbar ${theme.tabBar}`}
            >
              {tabs.map((tab) => {
                const TabIcon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    tabIndex={active ? 0 : -1}
                    onClick={() => goTab(tab.id)}
                    className={`press flex-1 min-w-max inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-xl text-sm font-semibold ${
                      active ? theme.tabActive : theme.tabInactive
                    }`}
                  >
                    <TabIcon className="w-4 h-4" />
                    <span>{config.tabLabels?.[tab.id] || tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div key={activeTab} className="fade-in">
            {activeTab === 'animation' && AnimComp && (
              <div>
                <SectionHeading
                  theme={theme}
                  title="অ্যানিমেশনে দেখে বুঝি"
                  sub="চালাও/থামাও বোতাম আর স্লাইডার দিয়ে নিজে পরীক্ষা করো — প্রতিটি দৃশ্য পাঠ্যবইয়ের মূল ধারণা ধরে বানানো।"
                />
                <Suspense fallback={<Loading theme={theme} text="অ্যানিমেশন লোড হচ্ছে..." />}>
                  <AnimComp theme={theme} />
                </Suspense>
              </div>
            )}

            {activeTab === 'visuals' && (
              <div className={`rounded-2xl border p-5 sm:p-8 ${theme.cardStatic}`}>
                {VisualsComp ? (
                  <Suspense fallback={<Loading theme={theme} text={`অধ্যায় ${chapter.bnNumber}-এর ভিজ্যুয়াল লোড হচ্ছে...`} />}>
                    <VisualsComp theme={theme} />
                  </Suspense>
                ) : (
                  <p className={theme.muted}>এই অধ্যায়ের ভিজ্যুয়াল শীঘ্রই আসছে।</p>
                )}
              </div>
            )}

            {activeTab === 'figures' && (
              <div className={`rounded-2xl border p-4 sm:p-6 ${theme.cardStatic}`}>
                <FiguresTab figures={config.figures[chapter.id]} srcOf={config.figureSrc} credit={config.figureCredit} theme={theme} />
              </div>
            )}

            {activeTab === 'types' &&
              (config.typesInData ? (
                !loading && data ? <ProblemTypesTab types={data.problemTypes} theme={theme} /> : <Loading theme={theme} text="প্রশ্নের ধরন লোড হচ্ছে…" />
              ) : typesBook ? (
                <ProblemTypesTab types={typesBook[chapter.id]} theme={theme} />
              ) : (
                <Loading theme={theme} text="প্রশ্নের ধরন লোড হচ্ছে…" />
              ))}
            {activeTab === 'examples' && !loading && data && <ExamplesTab examples={data.examples} theme={theme} />}

            {activeTab === 'formulas' && (config.formulas || (!loading && data)) && (
              <div className={`rounded-2xl border p-5 sm:p-8 ${theme.cardStatic}`}>
                <SectionHeading theme={theme} title={config.formulasTitle || "গুরুত্বপূর্ণ সূত্র, সমীকরণ ও উদাহরণ"} sub={config.formulasSub(chapter)} />
                {formulas.length === 0 ? (
                  <p className={`text-sm ${theme.muted}`}>এই অধ্যায়ের সূত্র শীঘ্রই যুক্ত হবে।</p>
                ) : (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    {formulas.map((f, idx) => (
                      <article key={idx} className={`enter rounded-2xl border p-5 space-y-3 ${theme.innerBox}`} style={{ '--i': idx }}>
                        <h3 className="font-bold text-sm sm:text-base text-emerald-600 dark:text-emerald-400">{f.title}</h3>
                        <div className={`rounded-xl border px-4 py-3.5 ${config.plainFacts ? "" : "font-mono"} text-[13px] sm:text-sm font-semibold leading-relaxed overflow-x-auto ${theme.cardStatic}`}>
                          {f.formula}
                        </div>
                        <p className={`text-sm leading-relaxed ${theme.subtle}`}>
                          <span className="font-semibold text-teal-600 dark:text-teal-400 mr-1.5">উদাহরণ / নোট:</span>
                          {f.example}
                        </p>
                      </article>
                    ))}
                  </div>
                )}
              </div>
            )}

            {(['theory', 'qa', 'examples'].includes(activeTab) || (activeTab === 'formulas' && !config.formulas)) && (loading || !data) && (
              <div className={`rounded-2xl border ${theme.cardStatic}`}>
                <Loading theme={theme} text={`অধ্যায় ${chapter.bnNumber} লোড হচ্ছে...`} />
              </div>
            )}

            {activeTab === 'theory' && !loading && data && (
              <div className="space-y-5">
                {data.theorySections.map((sec, sIdx) => (
                  <article key={sec.id} className={`enter rounded-2xl border p-5 sm:p-7 ${theme.cardStatic}`} style={{ '--i': sIdx }}>
                    <h2 className="text-base sm:text-xl font-bold mb-4 flex items-start gap-3">
                      <span className="mt-1.5 w-1.5 h-5 rounded-full bg-emerald-500 shrink-0" aria-hidden="true" />
                      {sec.title}
                    </h2>
                    <dl className="space-y-3">
                      {sec.items.map((item) => (
                        <div key={item.label} className={`rounded-xl border p-4 ${theme.innerBox}`}>
                          <dt className="text-sm font-bold text-teal-600 dark:text-teal-400 mb-1">{item.label}</dt>
                          <dd className={`text-[15px] leading-relaxed ${theme.subtle}`}>{item.text}</dd>
                        </div>
                      ))}
                    </dl>
                    {sec.tableRows && (
                      <div className="pt-5">
                        <h3 className="text-sm font-semibold mb-2.5">{sec.tableTitle}</h3>
                        <div className={`overflow-x-auto rounded-xl border ${theme.borderSubtle}`}>
                          <table className="w-full text-left text-sm">
                            <thead className="bg-emerald-500/10">
                              <tr>
                                <th className="px-4 py-2.5 font-semibold w-1/3">{config.tableCols[0]}</th>
                                <th className="px-4 py-2.5 font-semibold">{config.tableCols[1]}</th>
                              </tr>
                            </thead>
                            <tbody className={`divide-y ${theme.divide}`}>
                              {sec.tableRows.map((row, rIdx) => (
                                <tr key={rIdx}>
                                  <td className="px-4 py-3 font-medium align-top">{row.col1}</td>
                                  <td className={`px-4 py-3 leading-relaxed ${theme.subtle}`}>{row.col2}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    )}
                  </article>
                ))}
              </div>
            )}

            {activeTab === 'qa' && !loading && data && (
              <div className="space-y-6">
                <div className={`rounded-2xl border p-5 sm:p-7 ${theme.cardStatic}`}>
                  <div className="flex flex-wrap items-end justify-between gap-3 mb-4">
                    <SectionHeading theme={theme} title="বহুনির্বাচনি প্রশ্ন (MCQ)" sub="উত্তরে চাপ দাও — সঙ্গে সঙ্গে ব্যাখ্যা দেখাবে।" />
                    <div className="flex items-center gap-2 mb-4">
                      <div className={`inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-sm ${theme.innerBox}`}>
                        <Trophy className="w-4 h-4 text-amber-500" />
                        <span className="font-mono font-semibold tabular-nums">
                          {mcqRight}/{mcqTotal}
                        </span>
                        <span className={theme.muted}>সঠিক</span>
                      </div>
                      {mcqDone > 0 && (
                        <button
                          type="button"
                          onClick={() => setMcqAnswers({})}
                          className={`press h-10 px-3 rounded-xl border text-sm ${theme.cardStatic} hover:border-emerald-500/50`}
                        >
                          আবার চেষ্টা
                        </button>
                      )}
                    </div>
                  </div>
                  <div className="h-1.5 rounded-full bg-slate-500/15 overflow-hidden mb-5" aria-hidden="true">
                    <div
                      className="h-full rounded-full bg-emerald-500 transition-[width] duration-500 ease-out"
                      style={{ width: `${mcqTotal ? (mcqDone / mcqTotal) * 100 : 0}%` }}
                    />
                  </div>
                  <ol className="space-y-4">
                    {data.mcqs.map((mcq, qi) => {
                      const chosen = mcqAnswers[mcq.id];
                      const hasAnswered = chosen !== undefined;
                      return (
                        <li key={mcq.id} className={`rounded-xl border p-4 sm:p-5 ${theme.innerBox}`}>
                          <p className="font-semibold text-[15px] sm:text-base mb-3">
                            {!/^\s*[0-9০-৯]/.test(mcq.q) && <span className="text-emerald-600 dark:text-emerald-400 mr-1.5 font-mono">{qi + 1}.</span>}
                            {mcq.q}
                          </p>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {mcq.options.map((opt, oIdx) => {
                              let btnStyle = `${theme.cardStatic} hover:border-emerald-500/60`;
                              if (hasAnswered) {
                                if (mcq.correct === oIdx) btnStyle = 'bg-emerald-500/15 border-emerald-500 text-emerald-700 dark:text-emerald-300 font-semibold';
                                else if (chosen === oIdx) btnStyle = 'bg-rose-500/10 border-rose-500 text-rose-700 dark:text-rose-300';
                                else btnStyle = `${theme.cardStatic} opacity-70`;
                              }
                              return (
                                <button
                                  key={oIdx}
                                  type="button"
                                  disabled={hasAnswered}
                                  onClick={() => setMcqAnswers((p) => ({ ...p, [mcq.id]: oIdx }))}
                                  className={`press min-h-[44px] px-3.5 py-2.5 rounded-lg border text-left text-sm ${btnStyle}`}
                                >
                                  {!/^\s*\(/.test(opt) && <span className="font-mono mr-2 opacity-60">{'কখগঘ'[oIdx]}.</span>}
                                  {opt}
                                </button>
                              );
                            })}
                          </div>
                          {hasAnswered && (
                            <p className={`fade-in text-sm mt-3 pt-3 border-t leading-relaxed ${theme.borderSubtle} ${theme.subtle}`}>
                              <span className="font-semibold text-emerald-600 dark:text-emerald-400 mr-1.5">ব্যাখ্যা:</span>
                              {mcq.exp}
                            </p>
                          )}
                        </li>
                      );
                    })}
                  </ol>
                </div>

                <div className={`rounded-2xl border p-5 sm:p-7 ${theme.cardStatic}`}>
                  <SectionHeading theme={theme} title="সৃজনশীল প্রশ্ন (CQ)" />
                  <div className="space-y-3">
                    {data.cqs.map((cq) => (
                      <Disclosure
                        key={cq.id}
                        strong
                        theme={theme}
                        title={cq.title}
                        open={openCqId === cq.id}
                        onToggle={() => setOpenCqId(openCqId === cq.id ? null : cq.id)}
                      >
                        <div className="space-y-3">
                          {cq.parts.map((p, idx) => (
                            <div key={idx} className={`rounded-lg border p-3.5 ${theme.cardStatic}`}>
                              <p className="font-semibold text-sm text-emerald-600 dark:text-emerald-400">{p.label}</p>
                              <p className={`text-sm mt-1 leading-relaxed ${theme.subtle}`}>{p.ans}</p>
                            </div>
                          ))}
                        </div>
                      </Disclosure>
                    ))}
                  </div>
                </div>

                <div className={`rounded-2xl border p-5 sm:p-7 ${theme.cardStatic}`}>
                  <SectionHeading theme={theme} title={config.shortTitle} />
                  <div className="space-y-3">
                    {data.shortQs.map((item, idx) => (
                      <Disclosure
                        key={idx}
                        theme={theme}
                        title={item.q}
                        open={openShortIdx === idx}
                        onToggle={() => setOpenShortIdx(openShortIdx === idx ? -1 : idx)}
                      >
                        <p className={`text-sm leading-relaxed ${theme.subtle}`}>
                          <span className="font-semibold text-emerald-600 dark:text-emerald-400 mr-1.5">{config.answerLabel}</span>
                          {item.a}
                        </p>
                      </Disclosure>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Bottom pager */}
          <nav className="grid grid-cols-2 gap-3 pt-2" aria-label="অধ্যায় পরিবর্তন">
            {chapter.id > 1 ? (
              <button
                type="button"
                onClick={() => {
                  onSelectChapter(chapter.id - 1);
                  window.scrollTo({ top: 0 });
                }}
                className={`lift press text-left rounded-2xl border p-4 ${theme.card}`}
              >
                <span className={`text-xs ${theme.muted}`}>← আগের অধ্যায়</span>
                <span className="block font-display font-semibold mt-0.5">{titleOf(chapter.id - 1)}</span>
              </button>
            ) : (
              <span />
            )}
            {chapter.id < totalChapters && (
              <button
                type="button"
                onClick={() => {
                  onSelectChapter(chapter.id + 1);
                  window.scrollTo({ top: 0 });
                }}
                className={`lift press text-right rounded-2xl border p-4 ${theme.card}`}
              >
                <span className={`text-xs ${theme.muted}`}>পরের অধ্যায় →</span>
                <span className="block font-display font-semibold mt-0.5">{titleOf(chapter.id + 1)}</span>
              </button>
            )}
          </nav>
        </>
      )}
    </section>
  );
}
