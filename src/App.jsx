import React, { useState, useMemo, useEffect, useCallback, Suspense, lazy } from 'react';
import {
  FlaskConical,
  Atom,
  Dna,
  Calculator,
  Search,
  Sun,
  Moon,
  BookOpen,
  ArrowRight,
  CheckCircle2,
  Clock,
  X,
  Loader2,
  Clapperboard,
  Sparkles,
  PlayCircle,
  Sigma,
} from 'lucide-react';
import { SUBJECTS as RAW_SUBJECTS, CHAPTERS } from './data/chaptersMeta.js';
import { PHYSICS_CHAPTERS } from './data/physicsChaptersMeta.js';
import { MATH_CHAPTERS, HMATH_CHAPTERS } from './data/mathChaptersMeta.js';
import { BIO_CHAPTERS } from './data/biologyChaptersMeta.js';
import { UPCOMING_SUBJECTS } from './data/upcomingSubjects.js';
import HeroArt from './components/HeroArt.jsx';

const ChapterView = lazy(() => import('./components/ChapterView.jsx'));
const PhysicsChapterView = lazy(() => import('./components/PhysicsChapterView.jsx'));
const MathChapterView = lazy(() => import('./components/MathChapterView.jsx'));
const HigherMathChapterView = lazy(() => import('./components/HigherMathChapterView.jsx'));
const BiologyChapterView = lazy(() => import('./components/BiologyChapterView.jsx'));
const VIEWS = { chemistry: ChapterView, physics: PhysicsChapterView, math: MathChapterView, hmath: HigherMathChapterView, biology: BiologyChapterView };

const ICON_MAP = { chemistry: FlaskConical, physics: Atom, biology: Dna, math: Calculator, hmath: Sigma };
const SUBJECTS = RAW_SUBJECTS.map((s) => ({ ...s, icon: ICON_MAP[s.id] || FlaskConical }));
const LISTS = { chemistry: CHAPTERS, physics: PHYSICS_CHAPTERS, math: MATH_CHAPTERS, hmath: HMATH_CHAPTERS, biology: BIO_CHAPTERS };
const SUBJECT_COPY = {
  chemistry: {
    title: 'রসায়ন - নবম ও দশম শ্রেণি',
    en: 'Chemistry — Class 9–10',
    lead: 'পরমাণুর ভেতর থেকে রান্নাঘরের সাবান পর্যন্ত — প্রতিটি অধ্যায় চলমান অ্যানিমেশন, ইন্টারেক্টিভ ভিজ্যুয়াল আর পরীক্ষার প্রশ্নোত্তরে।',
  },
  math: {
    title: 'গণিত - নবম ও দশম শ্রেণি',
    en: 'Mathematics — Class 9–10',
    lead: 'সংখ্যারেখা থেকে পরিসংখ্যান — প্রতিটি অধ্যায়ে চলমান অ্যানিমেশন, ধাপে ধাপে সমাধান আর কোন প্রশ্ন কীভাবে করবে তার কৌশল।',
  },
  hmath: {
    title: 'উচ্চতর গণিত - নবম ও দশম শ্রেণি',
    en: 'Higher Mathematics — Class 9–10',
    lead: 'ফাংশনের লেখচিত্র, প্যাসকেলের ত্রিভুজ, ভেক্টর আর সম্ভাবনা — নিজে স্লাইডার ঘুরিয়ে দেখো, তারপর ধাপে ধাপে সমাধান মিলিয়ে নাও।',
  },
  biology: {
    title: 'জীববিজ্ঞান - নবম ও দশম শ্রেণি',
    en: 'Biology — Class 9–10',
    lead: 'কোষের ভেতর থেকে বাস্তুতন্ত্র পর্যন্ত — লেবেলযুক্ত চিত্র, চলমান অ্যানিমেশন আর প্রতিটি অধ্যায়ের প্রশ্নের ধরন ও উত্তর লেখার কৌশল।',
  },
  physics: {
    title: 'পদার্থবিজ্ঞান - নবম ও দশম শ্রেণি',
    en: 'Physics — Class 9–10',
    lead: 'ভার্নিয়ার স্কেল থেকে তেজস্ক্রিয় ক্ষয় — স্লাইডার ঘুরিয়ে নিজেই দেখো সূত্রগুলো কীভাবে কাজ করে।',
  },
};

/* ---------------- hash routing: #/physics/3 ---------------- */
function parseHash() {
  const [, subject, ch] = (window.location.hash || '').replace(/^#/, '').split('/');
  const valid = SUBJECTS.some((s) => s.id === subject);
  return { subject: valid ? subject : 'chemistry', chapterId: ch ? Number(ch) : null };
}

function readVisited() {
  try {
    return JSON.parse(localStorage.getItem('nctb_visited') || '{}');
  } catch {
    return {};
  }
}

function makeTheme(isDark) {
  return isDark
    ? {
        isDark: true,
        page: 'bg-[#070d1a] text-slate-100',
        nav: 'bg-[#070d1a]/80 border-slate-800/80',
        card: 'bg-slate-900/70 border-slate-800 hover:border-emerald-500/50 hover:shadow-[0_12px_32px_-16px_rgba(16,185,129,0.45)]',
        cardStatic: 'bg-slate-900/70 border-slate-800',
        muted: 'text-slate-400',
        subtle: 'text-slate-300',
        input: 'bg-slate-900 border-slate-700 text-slate-100 placeholder-slate-500 focus:border-emerald-500',
        pillInactive: 'text-slate-300 hover:bg-white/5 hover:text-white',
        hero: 'bg-gradient-to-br from-slate-900 via-[#0b1628] to-emerald-950/70 border-slate-800',
        badge: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
        comingBadge: 'bg-slate-800 text-slate-400 border-slate-700',
        tabBar: 'bg-slate-900/85 border-slate-800',
        tabActive: 'bg-emerald-600 text-white shadow-sm',
        tabInactive: 'text-slate-300 hover:text-white hover:bg-white/5',
        innerBox: 'bg-slate-950/50 border-slate-800',
        borderSubtle: 'border-slate-800',
        divide: 'divide-slate-800',
      }
    : {
        isDark: false,
        page: 'bg-[#f5f7f6] text-slate-900',
        nav: 'bg-white/80 border-slate-200/80',
        card: 'bg-white border-slate-200 hover:border-emerald-400 hover:shadow-[0_14px_32px_-18px_rgba(5,150,105,0.45)]',
        cardStatic: 'bg-white border-slate-200',
        muted: 'text-slate-500',
        subtle: 'text-slate-700',
        input: 'bg-white border-slate-200 text-slate-900 placeholder-slate-400 focus:border-emerald-500',
        pillInactive: 'text-slate-600 hover:bg-slate-100 hover:text-slate-900',
        hero: 'bg-gradient-to-br from-white via-emerald-50/60 to-teal-50/90 border-slate-200',
        badge: 'bg-emerald-50 text-emerald-700 border-emerald-200',
        comingBadge: 'bg-slate-100 text-slate-600 border-slate-200',
        tabBar: 'bg-white/85 border-slate-200',
        tabActive: 'bg-emerald-600 text-white shadow-sm',
        tabInactive: 'text-slate-600 hover:text-slate-900 hover:bg-slate-100',
        innerBox: 'bg-slate-50/80 border-slate-200',
        borderSubtle: 'border-slate-200',
        divide: 'divide-slate-200',
      };
}

export default function App() {
  const [isDark, setIsDark] = useState(() => {
    try {
      return localStorage.getItem('nctb_chem_theme') === 'dark';
    } catch {
      return false;
    }
  });
  const [route, setRoute] = useState(parseHash);
  const [searchQuery, setSearchQuery] = useState('');
  const [visited, setVisited] = useState(readVisited);

  const activeSubject = route.subject;
  const chapterList = LISTS[activeSubject];
  const selectedChapter = chapterList && route.chapterId ? chapterList.find((c) => c.id === route.chapterId) || null : null;

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    try {
      localStorage.setItem('nctb_chem_theme', isDark ? 'dark' : 'light');
    } catch {}
  }, [isDark]);

  useEffect(() => {
    const onHash = () => setRoute(parseHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const navigate = useCallback((subject, chapterId = null) => {
    const hash = chapterId ? `#/${subject}/${chapterId}` : `#/${subject}`;
    if (window.location.hash !== hash) window.location.hash = hash;
    setRoute({ subject, chapterId });
    setSearchQuery('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // remember opened chapters
  useEffect(() => {
    if (!selectedChapter) return;
    setVisited((prev) => {
      const list = prev[activeSubject] || [];
      if (list.includes(selectedChapter.id) && prev[`${activeSubject}_last`] === selectedChapter.id) return prev;
      const next = { ...prev, [activeSubject]: Array.from(new Set([...list, selectedChapter.id])), [`${activeSubject}_last`]: selectedChapter.id };
      try {
        localStorage.setItem('nctb_visited', JSON.stringify(next));
      } catch {}
      return next;
    });
  }, [selectedChapter, activeSubject]);

  useEffect(() => {
    const subj = SUBJECTS.find((s) => s.id === activeSubject);
    document.title = selectedChapter
      ? `${selectedChapter.bnTitle} — ${subj?.labelBn} | NCTB Science Lab`
      : `${subj?.labelBn} — নবম ও দশম শ্রেণি | NCTB Science Lab`;
  }, [activeSubject, selectedChapter]);

  const filteredChapters = useMemo(() => {
    if (!chapterList) return [];
    const q = searchQuery.trim().toLowerCase();
    if (!q) return chapterList;
    return chapterList.filter(
      (ch) =>
        ch.enTitle.toLowerCase().includes(q) ||
        ch.bnTitle.toLowerCase().includes(q) ||
        ch.summary?.toLowerCase().includes(q) ||
        String(ch.id) === q ||
        ch.bnNumber === q
    );
  }, [searchQuery, chapterList]);

  const theme = makeTheme(isDark);
  const isSupported = Boolean(chapterList);
  const visitedList = visited[activeSubject] || [];
  const lastId = visited[`${activeSubject}_last`];
  const lastChapter = chapterList?.find((c) => c.id === lastId);
  const copy = SUBJECT_COPY[activeSubject];
  const upcoming = UPCOMING_SUBJECTS[activeSubject];

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-300 ${theme.page}`}>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-emerald-600 focus:text-white"
      >
        মূল অংশে যাও
      </a>

      <header className={`sticky top-0 z-30 border-b backdrop-blur-xl ${theme.nav}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-3 h-16">
            <button type="button" onClick={() => navigate(activeSubject)} className="press flex items-center gap-2.5 text-left shrink-0" aria-label="হোম">
              <span className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-700 flex items-center justify-center text-white shadow-[0_6px_16px_-6px_rgba(5,150,105,0.7)]">
                <Atom className="w-5 h-5" />
              </span>
              <span>
                <span className="font-display font-bold text-base sm:text-lg block leading-none">NCTB Science Lab</span>
                <span className={`text-xs ${theme.muted}`}>নবম–দশম শ্রেণি • ২০২৬</span>
              </span>
            </button>

            <nav className="hidden md:flex items-center gap-1" aria-label="বিষয়">
              {SUBJECTS.map((subj) => {
                const Icon = subj.icon;
                const isSel = activeSubject === subj.id;
                return (
                  <button
                    key={subj.id}
                    type="button"
                    aria-current={isSel ? 'page' : undefined}
                    onClick={() => navigate(subj.id)}
                    className={`press flex items-center gap-1.5 h-10 px-3.5 rounded-xl text-sm font-semibold whitespace-nowrap ${
                      isSel ? 'bg-emerald-600 text-white shadow-sm' : theme.pillInactive
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{subj.labelBn}</span>
                    {!LISTS[subj.id] && <span className={`ml-0.5 text-[10px] font-medium ${isSel ? 'text-emerald-100' : theme.muted}`}>শীঘ্রই</span>}
                  </button>
                );
              })}
            </nav>

            <button
              type="button"
              onClick={() => setIsDark((p) => !p)}
              aria-label={isDark ? 'লাইট মোড চালু করো' : 'ডার্ক মোড চালু করো'}
              className={`press w-11 h-11 inline-flex items-center justify-center rounded-xl border ${
                isDark ? 'bg-slate-900 border-slate-700 text-amber-300' : 'bg-white border-slate-200 text-slate-700'
              }`}
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
          {/* mobile subject switcher */}
          <nav className="md:hidden flex gap-1 pb-2.5 overflow-x-auto no-scrollbar" aria-label="বিষয়">
            {SUBJECTS.map((subj) => {
              const Icon = subj.icon;
              const isSel = activeSubject === subj.id;
              return (
                <button
                  key={subj.id}
                  type="button"
                  aria-current={isSel ? 'page' : undefined}
                  onClick={() => navigate(subj.id)}
                  className={`press flex-1 flex items-center justify-center gap-1.5 h-10 px-3 rounded-xl text-sm font-semibold whitespace-nowrap ${
                    isSel ? 'bg-emerald-600 text-white' : theme.pillInactive
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {subj.labelBn}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      <main id="main" className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {isSupported && selectedChapter ? (
          <Suspense
            fallback={
              <div className="py-24 flex justify-center">
                <Loader2 className="w-7 h-7 animate-spin text-emerald-500" />
              </div>
            }
          >
            {(() => {
              const View = VIEWS[activeSubject];
              return (
                <View
                  chapter={selectedChapter}
                  totalChapters={chapterList.length}
                  onBack={() => navigate(activeSubject)}
                  onSelectChapter={(id) => navigate(activeSubject, id)}
                  theme={theme}
                />
              );
            })()}
          </Suspense>
        ) : (
          <div className="space-y-8 sm:space-y-10">
            {/* Hero */}
            <section className={`enter relative overflow-hidden rounded-3xl border ${theme.hero}`}>
              <div className="absolute inset-0 lab-grid pointer-events-none" aria-hidden="true" />
              <div className="relative grid md:grid-cols-[1.25fr_1fr] items-center gap-6 p-6 sm:p-10">
                <div className="space-y-4">
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold border bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/25">
                    <Sparkles className="w-3.5 h-3.5" /> NCTB পাঠ্যবই অনুসারে • ২০২৬ শিক্ষাবর্ষ
                  </span>
                  <h1 className="text-3xl sm:text-5xl font-extrabold leading-[1.1] tracking-tight">
                    {isSupported ? copy.title : upcoming.title}
                  </h1>
                  <p className={`text-base sm:text-lg font-medium ${theme.subtle}`}>{isSupported ? copy.en : upcoming.enTitle}</p>
                  {isSupported ? (
                    <>
                      <p className={`text-[15px] sm:text-base leading-relaxed max-w-xl ${theme.muted}`}>{copy.lead}</p>
                      <div className="flex flex-wrap items-center gap-3 pt-1">
                        <button
                          type="button"
                          onClick={() => navigate(activeSubject, lastChapter ? lastChapter.id : 1)}
                          className="press inline-flex items-center gap-2 h-12 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold shadow-[0_10px_24px_-10px_rgba(5,150,105,0.8)]"
                        >
                          <PlayCircle className="w-5 h-5" />
                          {lastChapter ? `চালিয়ে যাও: অধ্যায় ${lastChapter.bnNumber}` : 'অধ্যায় ১ থেকে শুরু করো'}
                        </button>
                        <span className={`inline-flex items-center gap-2 text-sm ${theme.muted}`}>
                          <span className="font-mono font-semibold text-emerald-600 dark:text-emerald-400">
                            {visitedList.length}/{chapterList.length}
                          </span>
                          অধ্যায় দেখা হয়েছে
                        </span>
                      </div>
                    </>
                  ) : (
                    <p className={`text-[15px] sm:text-base leading-relaxed max-w-xl ${theme.muted}`}>
                      এই বিষয়ের অধ্যায়ের তালিকা প্রস্তুত — পাঠ, অ্যানিমেশন ও প্রশ্নোত্তর শীঘ্রই যুক্ত হবে। ততক্ষণ রসায়ন বা পদার্থবিজ্ঞান ঘুরে দেখো।
                    </p>
                  )}
                </div>
                <div className="hidden sm:flex justify-center md:justify-end">
                  <HeroArt subject={activeSubject} />
                </div>
              </div>
            </section>

            {isSupported ? (
              <section aria-labelledby="chapters-heading" className="space-y-5">
                <div className="flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <h2 id="chapters-heading" className="text-xl sm:text-2xl font-bold">
                      অধ্যায়সমূহ
                    </h2>
                    <p className={`text-sm ${theme.muted}`}>{chapterList.length}টি অধ্যায় • প্রতিটিতে লাইভ অ্যানিমেশন</p>
                  </div>
                  <div className="relative w-full sm:w-80">
                    <label htmlFor="chapter-search" className="sr-only">
                      অধ্যায় খোঁজো
                    </label>
                    <Search className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 ${theme.muted}`} />
                    <input
                      id="chapter-search"
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="অধ্যায়ের নাম, বিষয় বা নম্বর..."
                      className={`w-full h-11 pl-10 pr-10 text-sm rounded-xl border outline-none transition-colors ${theme.input}`}
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        aria-label="খোঁজা মুছে ফেলো"
                        onClick={() => setSearchQuery('')}
                        className={`absolute right-1 top-1/2 -translate-y-1/2 w-9 h-9 inline-flex items-center justify-center rounded-lg ${theme.muted}`}
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>

                {filteredChapters.length === 0 ? (
                  <div className={`rounded-2xl border p-10 text-center ${theme.cardStatic}`}>
                    <p className="font-semibold">“{searchQuery}” নামে কোনো অধ্যায় পাওয়া যায়নি</p>
                    <p className={`text-sm mt-1 ${theme.muted}`}>অন্য শব্দে চেষ্টা করো, যেমন “বন্ধন” বা “আলো”।</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                    {filteredChapters.map((ch, idx) => {
                      const seen = visitedList.includes(ch.id);
                      return (
                        <button
                          key={ch.id}
                          type="button"
                          onClick={() => navigate(activeSubject, ch.id)}
                          style={{ '--i': idx }}
                          className={`enter lift press group text-left rounded-2xl border p-5 flex flex-col ${theme.card}`}
                        >
                          <div className="flex items-start justify-between gap-3">
                            <span className="font-display text-4xl font-extrabold leading-none text-emerald-600/90 dark:text-emerald-400/90 tabular-nums">
                              {ch.bnNumber.padStart(2, '০')}
                            </span>
                            {seen ? (
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/10 text-emerald-700 dark:text-emerald-300">
                                <CheckCircle2 className="w-3 h-3" /> দেখা হয়েছে
                              </span>
                            ) : (
                              <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium border ${theme.comingBadge}`}>
                                <Clapperboard className="w-3 h-3" /> অ্যানিমেশন
                              </span>
                            )}
                          </div>
                          <h3 className="text-lg font-bold mt-3 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">{ch.bnTitle}</h3>
                          <p className={`text-sm font-medium ${theme.subtle}`}>{ch.enTitle}</p>
                          <p className={`text-sm mt-2 leading-relaxed line-clamp-2 ${theme.muted}`}>{ch.summary}</p>
                          <div className={`mt-auto pt-4 flex items-center justify-between text-xs font-medium ${theme.muted}`}>
                            <span className="inline-flex items-center gap-1.5 mt-3">
                              <BookOpen className="w-3.5 h-3.5 text-teal-500" /> পৃষ্ঠা {ch.page}
                            </span>
                            <span className="inline-flex items-center gap-1 mt-3 font-semibold text-emerald-600 dark:text-emerald-400">
                              পড়ো <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </section>
            ) : (
              <section aria-labelledby="outline-heading" className="space-y-5">
                <div>
                  <h2 id="outline-heading" className="text-xl sm:text-2xl font-bold">
                    অধ্যায়ের তালিকা
                  </h2>
                  <p className={`text-sm ${theme.muted}`}>{upcoming.chapters.length}টি অধ্যায় • কনটেন্ট তৈরি হচ্ছে</p>
                </div>
                <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {upcoming.chapters.map((ch, idx) => (
                    <li
                      key={ch.id}
                      style={{ '--i': idx }}
                      className={`enter rounded-2xl border border-dashed p-4 flex items-center gap-4 ${theme.cardStatic}`}
                    >
                      <span className="font-display text-2xl font-extrabold w-10 text-slate-400 dark:text-slate-600 tabular-nums">{ch.bnNumber.padStart(2, '০')}</span>
                      <span className="min-w-0">
                        <span className="block font-semibold">{ch.bnTitle}</span>
                        <span className={`block text-sm ${theme.muted}`}>{ch.enTitle}</span>
                      </span>
                      <Clock className={`w-4 h-4 ml-auto shrink-0 ${theme.muted}`} aria-label="শীঘ্রই" />
                    </li>
                  ))}
                </ol>
              </section>
            )}
          </div>
        )}
      </main>

      <footer className={`border-t ${theme.borderSubtle}`}>
        <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-sm flex flex-wrap items-center justify-between gap-2 ${theme.muted}`}>
          <span>NCTB নবম–দশম শ্রেণির পাঠ্যবই (২০২৬ শিক্ষাবর্ষ) অনুসারে তৈরি</span>
          <span>রসায়ন • পদার্থবিজ্ঞান • জীববিজ্ঞান • গণিত • উচ্চতর গণিত</span>
        </div>
      </footer>
    </div>
  );
}
