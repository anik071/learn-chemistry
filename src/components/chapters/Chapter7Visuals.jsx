import React, { useState } from 'react';

import { CH7_OXIDATION_RULES, CH7_REACTION_TYPES, CH7_LE_CHATELIER, CH7_THEORY_SECTIONS, CH7_MCQS, CH7_CQS, CH7_SHORT_QS } from '../../data/chapters/chapter7.js';

export default function Chapter7Visuals({ theme }) {
  const [ch7CatIdx, setCh7CatIdx] = useState(0);

  return (
    <div className="space-y-8">
                      <div className="space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div>
                            <h2 className="text-lg font-bold">রাসায়নিক বিক্রিয়ার শ্রেণিবিভাগ (পৃষ্ঠা ১৪৮–১৫৭)</h2>
                            <p className={`text-sm mt-0.5 ${theme.muted}`}>রেডক্স, নন-রেডক্স ও বিশেষ বিক্রিয়া নির্বাচন করো।</p>
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {CH7_REACTION_TYPES.map((cat, idx) => (
                              <button
                                key={cat.id}
                                type="button"
                                onClick={() => setCh7CatIdx(idx)}
                                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                                  ch7CatIdx === idx ? 'bg-emerald-600 text-white border-emerald-600' : `${theme.cardStatic} hover:border-emerald-500/50`
                                }`}
                              >
                                {cat.title}
                              </button>
                            ))}
                          </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                          {CH7_REACTION_TYPES[ch7CatIdx].items.map((it) => (
                            <div key={it.name} className={`rounded-xl border p-4 space-y-1.5 ${theme.innerBox}`}>
                              <div className="font-bold text-sm text-emerald-500">{it.name}</div>
                              <div className={`font-mono text-xs sm:text-sm p-2.5 rounded-lg border ${theme.cardStatic}`}>{it.eq}</div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className={`rounded-2xl border p-5 sm:p-6 space-y-3 ${theme.innerBox}`}>
                        <h2 className="text-base sm:text-lg font-bold">টেবিল ৭.০১: জারণ সংখ্যা নির্ণয়ের নিয়মাবলি (পৃষ্ঠা ১৪৯)</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                          {CH7_OXIDATION_RULES.map((r) => (
                            <div key={r.rule} className={`rounded-xl border p-3.5 ${theme.cardStatic}`}>
                              <div className="font-mono text-sm font-bold text-teal-500">{r.val}</div>
                              <p className={`text-xs mt-1 leading-relaxed ${theme.subtle}`}>{r.rule}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className={`rounded-2xl border p-5 sm:p-6 space-y-3 ${theme.innerBox}`}>
                        <h2 className="text-base sm:text-lg font-bold">৭.৫.১ লা-শাতেলিয়ার নীতি (তাপ, চাপ ও ঘনমাত্রার প্রভাব)</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                          {CH7_LE_CHATELIER.map((l) => (
                            <div key={l.factor} className={`rounded-xl border p-4 space-y-2 ${theme.cardStatic}`}>
                              <div className="font-bold text-sm text-emerald-500">{l.factor}</div>
                              <p className={`text-xs leading-relaxed ${theme.subtle}`}>{l.exo}</p>
                              <p className={`text-xs leading-relaxed ${theme.muted}`}>{l.endo}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
  );
}
