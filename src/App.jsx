import React, { useState, useMemo, useEffect, Suspense, lazy } from 'react';
import {
  FlaskConical, Atom, Dna, Calculator, Search, Sun, Moon, BookOpen,
  Eye, FileText, HelpCircle, ArrowRight, ArrowLeft, CheckCircle2, Clock, Sparkles, X, Layers, Loader2,
} from 'lucide-react';
import { SUBJECTS as RAW_SUBJECTS, CHAPTERS } from './data/chaptersMeta.js';
import { PHYSICS_CHAPTERS } from './data/physicsChaptersMeta.js';

const ChapterView = lazy(() => import('./components/ChapterView.jsx'));
const PhysicsChapterView = lazy(() => import('./components/PhysicsChapterView.jsx'));

const ICON_MAP = { chemistry: FlaskConical, physics: Atom, biology: Dna, math: Calculator };
const SUBJECTS = RAW_SUBJECTS.map((s) => ({ ...s, icon: ICON_MAP[s.id] || FlaskConical }));

export default function App() {
  const [isDark, setIsDark] = useState(() => {
    try { return localStorage.getItem('nctb_chem_theme') === 'dark'; } catch { return false; }
  });
  const [activeSubject, setActiveSubject] = useState('chemistry');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedChapter, setSelectedChapter] = useState(null);

  useEffect(() => {
    try { localStorage.setItem('nctb_chem_theme', isDark ? 'dark' : 'light'); } catch {}
  }, [isDark]);

  const activeChapterList = activeSubject === 'physics' ? PHYSICS_CHAPTERS : CHAPTERS;

  const filteredChapters = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return activeChapterList;
    return activeChapterList.filter(
      (ch) =>
        ch.enTitle.toLowerCase().includes(q) ||
        ch.bnTitle.toLowerCase().includes(q) ||
        ch.bnOrdinal.toLowerCase().includes(q) ||
        String(ch.id) === q ||
        ch.bnNumber === q ||
        `chapter ${ch.id}`.includes(q)
    );
  }, [searchQuery, activeChapterList]);

  const theme = isDark
    ? {
        page: 'bg-slate-950 text-slate-100',
        nav: 'bg-slate-900/90 border-slate-800',
        card: 'bg-slate-900 border-slate-800 hover:border-emerald-500/50',
        cardStatic: 'bg-slate-900 border-slate-800',
        muted: 'text-slate-400',
        subtle: 'text-slate-300',
        input: 'bg-slate-800/80 border-slate-700 text-slate-100 placeholder-slate-400 focus:border-emerald-500',
        pillInactive: 'text-slate-300 hover:bg-slate-800 hover:text-white',
        hero: 'bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950/50 border-slate-800',
        badge: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
        comingBadge: 'bg-slate-800 text-slate-400 border-slate-700',
        tabBar: 'bg-slate-800/70 border-slate-700',
        tabActive: 'bg-emerald-600 text-white shadow-sm',
        tabInactive: 'text-slate-300 hover:text-white',
        innerBox: 'bg-slate-800/50 border-slate-700/70',
        borderSubtle: 'border-slate-800',
      }
    : {
        page: 'bg-slate-50 text-slate-900',
        nav: 'bg-white/90 border-slate-200',
        card: 'bg-white border-slate-200 hover:border-emerald-400 hover:shadow-md',
        cardStatic: 'bg-white border-slate-200',
        muted: 'text-slate-500',
        subtle: 'text-slate-600',
        input: 'bg-slate-100 border-slate-200 text-slate-900 placeholder-slate-400 focus:bg-white focus:border-emerald-500',
        pillInactive: 'text-slate-600 hover:bg-slate-100 hover:text-slate-900',
        hero: 'bg-gradient-to-br from-white via-emerald-50/40 to-teal-50/70 border-slate-200',
        badge: 'bg-emerald-50 text-emerald-700 border-emerald-200',
        comingBadge: 'bg-slate-100 text-slate-600 border-slate-200',
        tabBar: 'bg-slate-100 border-slate-200',
        tabActive: 'bg-white text-emerald-700 shadow-sm',
        tabInactive: 'text-slate-600 hover:text-slate-900',
        innerBox: 'bg-slate-50 border-slate-200/80',
        borderSubtle: 'border-slate-200',
      };

  const activeSubjectObj = SUBJECTS.find((s) => s.id === activeSubject);
  const isSupportedSubject = activeSubject === 'chemistry' || activeSubject === 'physics';

  return (
    <div className={`min-h-screen transition-colors duration-200 ${theme.page}`}>
      <header className={`sticky top-0 z-30 border-b backdrop-blur-md ${theme.nav}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3 py-3">
            <button
              type="button"
              onClick={() => { setActiveSubject('chemistry'); setSelectedChapter(null); setSearchQuery(''); }}
              className="flex items-center gap-2.5 text-left"
            >
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white">
                {activeSubject === 'physics' ? <Atom className="w-5 h-5" /> : <FlaskConical className="w-5 h-5" />}
              </div>
              <div>
                <span className="font-bold text-base sm:text-lg block leading-none">NCTB Science</span>
                <span className={`text-xs ${theme.muted}`}>Class 9–10 • ২০২৬ শিক্ষাবর্ষ</span>
              </div>
            </button>

            <nav className="flex items-center gap-1 overflow-x-auto">
              {SUBJECTS.map((subj) => {
                const Icon = subj.icon;
                const isSelected = activeSubject === subj.id;
                return (
                  <button
                    key={subj.id}
                    type="button"
                    onClick={() => { setActiveSubject(subj.id); setSelectedChapter(null); setSearchQuery(''); }}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap ${
                      isSelected ? 'bg-emerald-600 text-white shadow-sm' : theme.pillInactive
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{subj.label}</span>
                  </button>
                );
              })}
            </nav>

            <div className="flex items-center gap-2.5 w-full sm:w-auto justify-end">
              {isSupportedSubject && !selectedChapter && (
                <div className="relative flex-1 sm:w-64">
                  <Search className={`w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 ${theme.muted}`} />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search chapter name or #..."
                    className={`w-full pl-9 pr-8 py-1.5 text-sm rounded-lg border outline-none ${theme.input}`}
                  />
                  {searchQuery && (
                    <button type="button" onClick={() => setSearchQuery('')} className={`absolute right-2.5 top-1/2 -translate-y-1/2 ${theme.muted}`}>
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              )}
              <button
                type="button"
                onClick={() => setIsDark((p) => !p)}
                className={`p-2 rounded-lg border ${isDark ? 'bg-slate-800 border-slate-700 text-amber-400' : 'bg-slate-100 border-slate-200 text-slate-700'}`}
              >
                {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!isSupportedSubject ? (
          <section className={`rounded-2xl border p-10 text-center max-w-2xl mx-auto ${theme.cardStatic}`}>
            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs border mb-3 ${theme.comingBadge}`}>
              <Clock className="w-3.5 h-3.5" /> Coming Soon
            </span>
            <h1 className="text-2xl font-bold mb-2">{activeSubjectObj?.labelBn} ({activeSubjectObj?.label})</h1>
            <p className={`text-sm mb-6 ${theme.muted}`}>Chapters are currently in preparation.</p>
            <button type="button" onClick={() => setActiveSubject('chemistry')} className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 text-white text-sm font-medium">
              <ArrowLeft className="w-4 h-4" /> Back to Chemistry
            </button>
          </section>
        ) : selectedChapter ? (
          <Suspense fallback={<div className="py-12 flex justify-center"><Loader2 className="w-7 h-7 animate-spin text-emerald-500" /></div>}>
            {activeSubject === 'physics' ? (
              <PhysicsChapterView
                chapter={selectedChapter}
                totalChapters={PHYSICS_CHAPTERS.length}
                onBack={() => setSelectedChapter(null)}
                onSelectChapter={(id) => setSelectedChapter(PHYSICS_CHAPTERS.find((c) => c.id === id) || null)}
                theme={theme}
              />
            ) : (
              <ChapterView
                chapter={selectedChapter}
                totalChapters={CHAPTERS.length}
                onBack={() => setSelectedChapter(null)}
                onSelectChapter={(id) => setSelectedChapter(CHAPTERS.find((c) => c.id === id) || null)}
                theme={theme}
              />
            )}
          </Suspense>
        ) : (
          <div className="space-y-8">
            <section className={`rounded-2xl border p-6 sm:p-8 ${theme.hero}`}>
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                <div className="space-y-2.5">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold border bg-emerald-500/10 text-emerald-500 border-emerald-500/25">
                    <Sparkles className="w-3.5 h-3.5" /> NCTB Bangladesh Curriculum • {activeSubject === 'physics' ? '২০২৫/২০২৬ শিক্ষাবর্ষ' : '২০২৬ শিক্ষাবর্ষ'}
                  </div>
                  <h1 className="text-2xl sm:text-3xl font-bold">
                    {activeSubject === 'physics' ? 'পদার্থবিজ্ঞান - নবম ও দশম শ্রেণি' : 'রসায়ন - নবম ও দশম শ্রেণি'}
                  </h1>
                  <p className={`text-base sm:text-lg font-medium ${theme.subtle}`}>
                    {activeSubject === 'physics' ? 'Physics — Class 9–10' : 'Chemistry — Class 9–10'}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs border ${theme.cardStatic}`}><Eye className="w-3.5 h-3.5 text-emerald-500" /> Visual Concepts</span>
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs border ${theme.cardStatic}`}><FileText className="w-3.5 h-3.5 text-teal-500" /> Theory Notes</span>
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs border ${theme.cardStatic}`}><HelpCircle className="w-3.5 h-3.5 text-emerald-500" /> Exam Q&A</span>
                  </div>
                </div>
                <div className={`rounded-2xl border px-6 py-4 flex items-center gap-4 ${theme.cardStatic}`}>
                  <Layers className="w-7 h-7 text-emerald-500" />
                  <div>
                    <div className="text-2xl font-bold">{activeChapterList.length} Chapters</div>
                    <div className={`text-xs ${theme.muted}`}>
                      {activeSubject === 'physics' ? '১৩টি অধ্যায় • Lazy-Loaded' : '১২টি অধ্যায় • Lazy-Loaded'}
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredChapters.map((ch) => {
                const isReady = ch.status !== 'coming_soon';
                return (
                  <article key={ch.id} className={`group rounded-2xl border p-5 flex flex-col justify-between transition-all ${theme.card}`}>
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3.5">
                        <span className={`px-2.5 py-1 rounded-lg text-xs font-semibold border ${theme.badge}`}>অধ্যায় {ch.bnNumber} / Chapter {ch.id}</span>
                        <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium border ${isReady ? theme.badge : theme.comingBadge}`}>
                          {isReady ? <CheckCircle2 className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
                          {isReady ? 'Ready' : 'Coming Soon'}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold group-hover:text-emerald-500 transition-colors">{ch.bnOrdinal}: {ch.bnTitle}</h3>
                      <p className={`text-sm font-medium mt-1 ${theme.subtle}`}>{ch.enTitle}</p>
                    </div>
                    <div className={`mt-5 pt-4 border-t flex items-center justify-between ${theme.borderSubtle}`}>
                      <span className={`inline-flex items-center gap-1.5 text-xs font-medium ${theme.muted}`}><BookOpen className="w-3.5 h-3.5 text-teal-500" /> Page {ch.page}</span>
                      <button
                        type="button"
                        onClick={() => setSelectedChapter(ch)}
                        className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-semibold ${
                          isReady ? 'bg-emerald-600 hover:bg-emerald-700 text-white' : 'bg-slate-600 hover:bg-slate-700 text-white'
                        }`}
                      >
                        <span>{isReady ? 'Explore Chapter' : 'View Outline'}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}