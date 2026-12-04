import React, { useState, useEffect, Suspense, lazy } from 'react';
import { CHAPTER_FORMULAS } from '../data/chapterFormulas.js';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Calculator,
  Eye,
  FileText,
  HelpCircle,
  ChevronDown,
  ChevronUp,
  Loader2,
} from 'lucide-react';

const CHAPTER_DATA_LOADERS = {
  1: () => import('../data/chapters/chapter1.js'),
  2: () => import('../data/chapters/chapter2.js'),
  3: () => import('../data/chapters/chapter3.js'),
  4: () => import('../data/chapters/chapter4.js'),
  5: () => import('../data/chapters/chapter5.js'),
  6: () => import('../data/chapters/chapter6.js'),
  7: () => import('../data/chapters/chapter7.js'),
  8: () => import('../data/chapters/chapter8.js'),
  9: () => import('../data/chapters/chapter9.js'),
  10: () => import('../data/chapters/chapter10.js'),
  11: () => import('../data/chapters/chapter11.js'),
  12: () => import('../data/chapters/chapter12.js'),
};

const VISUAL_COMPONENTS = {
  1: lazy(() => import('./chapters/Chapter1Visuals.jsx')),
  2: lazy(() => import('./chapters/Chapter2Visuals.jsx')),
  3: lazy(() => import('./chapters/Chapter3Visuals.jsx')),
  4: lazy(() => import('./chapters/Chapter4Visuals.jsx')),
  5: lazy(() => import('./chapters/Chapter5Visuals.jsx')),
  6: lazy(() => import('./chapters/Chapter6Visuals.jsx')),
  7: lazy(() => import('./chapters/Chapter7Visuals.jsx')),
  8: lazy(() => import('./chapters/Chapter8Visuals.jsx')),
  9: lazy(() => import('./chapters/Chapter9Visuals.jsx')),
  10: lazy(() => import('./chapters/Chapter10Visuals.jsx')),
  11: lazy(() => import('./chapters/Chapter11Visuals.jsx')),
  12: lazy(() => import('./chapters/Chapter12Visuals.jsx')),
};

export default function ChapterView({ chapter, totalChapters, onBack, onSelectChapter, theme }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('visuals');
  const [mcqAnswers, setMcqAnswers] = useState({});
  const [openCqId, setOpenCqId] = useState(null);
  const [openShortIdx, setOpenShortIdx] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setActiveTab('visuals');
    setMcqAnswers({});
    setOpenShortIdx(0);
    CHAPTER_DATA_LOADERS[chapter.id]()
      .then((mod) => {
        if (!cancelled) {
          const chData = mod.default;
          setData(chData);
          setOpenCqId(chData.cqs?.[0]?.id ?? null);
          setLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [chapter.id]);

  const VisualsComp = VISUAL_COMPONENTS[chapter.id] ||[
  { id: 'visuals', label: 'Visuals', icon: Eye },
  { id: 'theory', label: 'Theory Summary', icon: FileText },
  { id: 'formulas', label: 'Formulas & Equations', icon: Calculator },
  { id: 'qa', label: 'Exam Q&A', icon: HelpCircle },
];

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-sm font-medium transition-colors ${theme.cardStatic} hover:border-emerald-500/50`}
        >
          <ArrowLeft className="w-4 h-4 text-emerald-500" />
          All {totalChapters} Chapters
        </button>

        <div className="flex items-center gap-2">
          {chapter.id > 1 && (
            <button
              type="button"
              onClick={() => onSelectChapter(chapter.id - 1)}
              className={`px-3 py-1.5 rounded-lg border text-xs font-medium ${theme.cardStatic} hover:border-emerald-500/50`}
            >
              ← Chapter {chapter.id - 1}
            </button>
          )}
          {chapter.id < totalChapters && (
            <button
              type="button"
              onClick={() => onSelectChapter(chapter.id + 1)}
              className={`px-3 py-1.5 rounded-lg border text-xs font-medium ${theme.cardStatic} hover:border-emerald-500/50`}
            >
              Chapter {chapter.id + 1} →
            </button>
          )}
        </div>
      </div>

      {/* Chapter Banner */}
      <div className={`rounded-2xl border p-6 sm:p-8 ${theme.hero}`}>
        <div className="flex flex-wrap items-center gap-2.5 mb-3">
          <span className={`px-3 py-1 rounded-lg text-xs font-semibold border ${theme.badge}`}>
            অধ্যায় {chapter.bnNumber} / Chapter {chapter.id}
          </span>
          <span className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-lg border ${theme.cardStatic} ${theme.muted}`}>
            <BookOpen className="w-3.5 h-3.5 text-teal-500" />
            NCTB Textbook Page {chapter.page}
          </span>
          <span className={`inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full border ${theme.badge}`}>
            <CheckCircle2 className="w-3.5 h-3.5" />
            Lazy-Loaded Module
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
          {chapter.bnOrdinal}: {chapter.bnTitle}
        </h1>
        <p className={`text-base sm:text-lg font-medium mt-1 ${theme.subtle}`}>{chapter.enTitle}</p>
        <p className={`text-sm mt-3 max-w-3xl leading-relaxed ${theme.muted}`}>{chapter.summary}</p>
      </div>

      {/* Tabs */}
      <div className={`inline-flex p-1 rounded-xl border ${theme.tabBar}`}>
        {[
          { id: 'visuals', label: 'Visuals', icon: Eye },
          { id: 'theory', label: 'Theory Summary', icon: FileText },
          { id: 'qa', label: 'Exam Q&A', icon: HelpCircle },
        ].map((tab) => {
          const TabIcon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                active ? theme.tabActive : theme.tabInactive
              }`}
            >
              <TabIcon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Dynamic Content */}
      <div className={`rounded-2xl border p-6 sm:p-8 ${theme.cardStatic}`}>
        {activeTab === 'visuals' && VisualsComp && (
          <Suspense
            fallback={
              <div className="py-12 flex flex-col items-center justify-center gap-3">
                <Loader2 className="w-7 h-7 animate-spin text-emerald-500" />
                <p className={`text-sm ${theme.muted}`}>Loading Chapter {chapter.id} visuals...</p>
              </div>
            }
          >
            <VisualsComp theme={theme} />
          </Suspense>
        )}
        {activeTab === 'formulas' && (
  <div className="space-y-4">
    <div>
      <h2 className="text-lg font-bold">গুরুত্বপূর্ণ সূত্র, সমীকরণ ও উদাহরণ (Formulas & Equations)</h2>
      <p className={`text-sm mt-0.5 ${theme.muted}`}>
        অধ্যায় {chapter.bnNumber}-এর পরীক্ষার জন্য প্রয়োজনীয় সকল সূত্র ও রাসায়নিক সমীকরণ।
      </p>
    </div>
    <div className="space-y-3.5">
      {formulas.map((f, idx) => (
        <div key={idx} className={`rounded-2xl border p-5 space-y-2.5 ${theme.innerBox}`}>
          <h3 className="font-bold text-sm sm:text-base text-emerald-500">{f.title}</h3>
          <div className={`rounded-xl border p-3.5 font-mono text-xs sm:text-sm font-semibold ${theme.cardStatic}`}>
            {f.formula}
          </div>
          <p className={`text-xs sm:text-sm leading-relaxed ${theme.subtle}`}>
            <span className="font-semibold text-teal-500 mr-1.5">উদাহরণ / নোট:</span>
            {f.example}
          </p>
        </div>
      ))}
    </div>
  </div>
)}
        {(activeTab === 'theory' || activeTab === 'qa') && (loading || !data) && (
          <div className="py-12 flex flex-col items-center justify-center gap-3">
            <Loader2 className="w-7 h-7 animate-spin text-emerald-500" />
            <p className={`text-sm ${theme.muted}`}>Loading Chapter {chapter.id} module...</p>
          </div>
        )}

        {activeTab === 'theory' && !loading && data && (
          <div className="space-y-6">
            {data.theorySections.map((sec) => (
              <div key={sec.id} className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${theme.innerBox}`}>
                <h2 className="text-base sm:text-lg font-bold text-emerald-500">{sec.title}</h2>
                <div className="space-y-3">
                  {sec.items.map((item) => (
                    <div key={item.label} className={`rounded-xl border p-3.5 ${theme.cardStatic}`}>
                      <span className="text-xs font-bold text-teal-500 block mb-1">{item.label}</span>
                      <p className={`text-sm leading-relaxed ${theme.subtle}`}>{item.text}</p>
                    </div>
                  ))}
                </div>
                {sec.tableRows && (
                  <div className="pt-2">
                    <h3 className="text-sm font-semibold mb-2.5">{sec.tableTitle}</h3>
                    <div className={`overflow-x-auto rounded-xl border ${theme.borderSubtle}`}>
                      <table className="w-full text-left text-xs sm:text-sm">
                        <thead className="bg-emerald-500/10">
                          <tr>
                            <th className="px-4 py-2.5 font-semibold w-1/3">বিষয় / পদার্থ</th>
                            <th className="px-4 py-2.5 font-semibold">রসায়নের দৃষ্টিতে ব্যাখ্যা</th>
                          </tr>
                        </thead>
                        <tbody className={`divide-y ${theme.borderSubtle}`}>
                          {sec.tableRows.map((row, rIdx) => (
                            <tr key={rIdx} className={theme.cardStatic}>
                              <td className="px-4 py-3 font-medium align-top">{row.col1}</td>
                              <td className={`px-4 py-3 leading-relaxed ${theme.subtle}`}>{row.col2}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {activeTab === 'qa' && !loading && data && (
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-lg font-bold">বহুনির্বাচনি প্রশ্ন (MCQs)</h2>
              {data.mcqs.map((mcq) => {
                const chosen = mcqAnswers[mcq.id];
                const hasAnswered = chosen !== undefined;
                return (
                  <div key={mcq.id} className={`rounded-xl border p-4 sm:p-5 ${theme.innerBox}`}>
                    <p className="font-semibold text-sm sm:text-base mb-3">{mcq.q}</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {mcq.options.map((opt, oIdx) => {
                        let btnStyle = `${theme.cardStatic} hover:border-emerald-500/50`;
                        if (hasAnswered) {
                          if (mcq.correct === oIdx) btnStyle = 'bg-emerald-500/15 border-emerald-500 text-emerald-500 font-semibold';
                          else if (chosen === oIdx) btnStyle = 'bg-rose-500/15 border-rose-500 text-rose-500';
                        }
                        return (
                          <button
                            key={oIdx}
                            type="button"
                            onClick={() => setMcqAnswers((p) => ({ ...p, [mcq.id]: oIdx }))}
                            className={`px-3.5 py-2.5 rounded-lg border text-left text-xs sm:text-sm ${btnStyle}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {hasAnswered && (
                      <p className={`text-xs sm:text-sm mt-3 pt-2 border-t ${theme.borderSubtle} ${theme.subtle}`}>
                        <span className="font-semibold text-emerald-500 mr-1.5">ব্যাখ্যা:</span>
                        {mcq.exp}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="space-y-3">
              <h2 className="text-lg font-bold">সৃজনশীল প্রশ্ন (Creative Questions)</h2>
              {data.cqs.map((cq) => {
                const isOpen = openCqId === cq.id;
                return (
                  <div key={cq.id} className={`rounded-xl border overflow-hidden ${theme.innerBox}`}>
                    <button
                      type="button"
                      onClick={() => setOpenCqId(isOpen ? null : cq.id)}
                      className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-semibold text-sm sm:text-base"
                    >
                      <span>{cq.title}</span>
                      {isOpen ? <ChevronUp className="w-4 h-4 text-emerald-500 shrink-0" /> : <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />}
                    </button>
                    {isOpen && (
                      <div className={`px-5 pb-5 pt-2 space-y-3 border-t ${theme.borderSubtle}`}>
                        {cq.parts.map((p, idx) => (
                          <div key={idx} className={`rounded-lg border p-3.5 ${theme.cardStatic}`}>
                            <p className="font-semibold text-sm text-emerald-500">{p.label}</p>
                            <p className={`text-xs sm:text-sm mt-1 leading-relaxed ${theme.subtle}`}>{p.ans}</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="space-y-3">
              <h2 className="text-lg font-bold">সংক্ষিপ্ত-উত্তর প্রশ্ন (Short Q&A)</h2>
              {data.shortQs.map((item, idx) => {
                const isOpen = openShortIdx === idx;
                return (
                  <div key={idx} className={`rounded-xl border overflow-hidden ${theme.innerBox}`}>
                    <button
                      type="button"
                      onClick={() => setOpenShortIdx(isOpen ? -1 : idx)}
                      className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-medium text-sm sm:text-base"
                    >
                      <span>{item.q}</span>
                      {isOpen ? <ChevronUp className="w-4 h-4 text-emerald-500 shrink-0" /> : <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />}
                    </button>
                    {isOpen && (
                      <div className={`px-5 pb-4 pt-2 text-xs sm:text-sm border-t ${theme.borderSubtle} ${theme.subtle}`}>
                        <span className="font-semibold text-emerald-500 mr-1.5">উত্তর:</span>
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
