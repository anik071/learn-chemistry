import React, { useState } from 'react';

import { CH4_TRENDS, CH4_SPECIAL_GROUPS, CH4_POSITION_SAMPLES, CH4_THEORY_SECTIONS, CH4_MCQS, CH4_CQS, CH4_SHORT_QS, CH4_MINI_PERIODIC, CH4_TIMELINE, CH4_LAB_CO2, CH4_SOLVED_ACTIVITIES } from '../../data/chapters/chapter4.js';

export default function Chapter4Visuals({ theme }) {
  const [ch4SelEl, setCh4SelEl] = useState(CH4_MINI_PERIODIC[10]);
  const [ch4TrendIdx, setCh4TrendIdx] = useState(0);

  return (
    <div className="space-y-8">
                      {/* 0. Interactive Element & Position Explorer */}
                      <div className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${theme.innerBox}`}>
                        <div>
                          <h2 className="text-lg font-bold">আধুনিক পর্যায় সারণি ও অবস্থান নির্ণায়ক (পৃষ্ঠা ৬২–৬৮)</h2>
                          <p className={`text-xs sm:text-sm mt-0.5 ${theme.muted}`}>
                            যেকোনো মৌলে ক্লিক করে তার ইলেকট্রন বিন্যাস, পর্যায় ও গ্রুপ নির্ণয়ের নিয়ম দেখো।
                          </p>
                        </div>

                        <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2">
                          {CH4_MINI_PERIODIC.map((el) => {
                            const isSel = ch4SelEl.z === el.z;
                            return (
                              <button
                                key={el.z}
                                type="button"
                                onClick={() => setCh4SelEl(el)}
                                className={`rounded-xl border p-2 text-center transition-all ${
                                  isSel
                                    ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                                    : `${theme.cardStatic} hover:border-emerald-500/50`
                                }`}
                              >
                                <div className={`text-[10px] ${isSel ? 'text-emerald-100' : theme.muted}`}>{el.z}</div>
                                <div className="text-sm font-bold leading-tight">{el.sym}</div>
                                <div className={`text-[10px] truncate ${isSel ? 'text-emerald-50' : theme.muted}`}>
                                  {el.name}
                                </div>
                              </button>
                            );
                          })}
                        </div>

                        <div className={`rounded-xl border p-4 grid grid-cols-1 sm:grid-cols-4 gap-3 ${theme.cardStatic}`}>
                          <div>
                            <span className={`text-xs ${theme.muted}`}>মৌল</span>
                            <div className="font-bold text-base text-emerald-500">
                              {ch4SelEl.name} ({ch4SelEl.sym}, Z={ch4SelEl.z})
                            </div>
                            <div className={`text-xs ${theme.muted}`}>{ch4SelEl.en}</div>
                          </div>
                          <div>
                            <span className={`text-xs ${theme.muted}`}>ইলেকট্রন বিন্যাস</span>
                            <div className="font-mono text-xs sm:text-sm font-semibold mt-0.5">{ch4SelEl.config}</div>
                          </div>
                          <div>
                            <span className={`text-xs ${theme.muted}`}>পর্যায় নম্বর</span>
                            <div className="font-bold text-base mt-0.5">পর্যায় {ch4SelEl.p}</div>
                          </div>
                          <div>
                            <span className={`text-xs ${theme.muted}`}>গ্রুপ ও নিয়ম</span>
                            <div className="font-bold text-sm text-teal-500 mt-0.5">
                              গ্রুপ {ch4SelEl.g} ({ch4SelEl.rule})
                            </div>
                          </div>
                        </div>
                      </div>
                      {/* 1. Interactive Periodic Trends Explorer (চিত্র ৪.০১ & ৪.০২) */}
                      <div className="space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div>
                            <h2 className="text-lg font-bold">৪.৬ মৌলের পর্যায়বৃত্ত ধর্ম (Periodic Trends)</h2>
                            <p className={`text-sm mt-0.5 ${theme.muted}`}>
                              ধর্ম নির্বাচন করে একই পর্যায়ে ও একই গ্রুপে পরিবর্তনের দিক দেখো (পৃষ্ঠা ৭০–৭৩)।
                            </p>
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {CH4_TRENDS.map((tr, idx) => (
                              <button
                                key={tr.en}
                                type="button"
                                onClick={() => setCh4TrendIdx(idx)}
                                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                                  ch4TrendIdx === idx
                                    ? 'bg-emerald-600 text-white border-emerald-600'
                                    : `${theme.cardStatic} hover:border-emerald-500/50`
                                }`}
                              >
                                {tr.en}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${theme.innerBox}`}>
                          <h3 className="text-base font-bold text-emerald-500">
                            {CH4_TRENDS[ch4TrendIdx].name} ({CH4_TRENDS[ch4TrendIdx].en})
                          </h3>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className={`rounded-xl border p-4 ${theme.cardStatic}`}>
                              <span className="text-xs font-bold text-teal-500 block mb-1">একই পর্যায়ে (বাম → ডানে)</span>
                              <p className="text-base font-bold">{CH4_TRENDS[ch4TrendIdx].periodTrend}</p>
                            </div>
                            <div className={`rounded-xl border p-4 ${theme.cardStatic}`}>
                              <span className="text-xs font-bold text-teal-500 block mb-1">একই গ্রুপে (উপর → নিচে)</span>
                              <p className="text-base font-bold">{CH4_TRENDS[ch4TrendIdx].groupTrend}</p>
                            </div>
                          </div>
                          <div className={`rounded-xl border p-4 ${theme.cardStatic}`}>
                            <span className="text-xs font-bold text-emerald-500 block mb-1">বৈজ্ঞানিক কারণ</span>
                            <p className={`text-sm leading-relaxed ${theme.subtle}`}>{CH4_TRENDS[ch4TrendIdx].reason}</p>
                          </div>
                        </div>
                      </div>

                      {/* 2. Special Group Names (৪.৭) */}
                      <div className="space-y-3">
                        <h2 className="text-lg font-bold">৪.৭ বিভিন্ন গ্রুপে উপস্থিত মৌলগুলোর বিশেষ নাম (পৃষ্ঠা ৭৪)</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                          {CH4_SPECIAL_GROUPS.map((g) => (
                            <div key={g.group} className={`rounded-xl border p-4 space-y-1.5 ${theme.innerBox}`}>
                              <span className={`inline-block px-2.5 py-0.5 rounded-md text-xs font-semibold border ${theme.badge}`}>
                                {g.group}
                              </span>
                              <h3 className="font-bold text-sm">{g.name}</h3>
                              <p className="text-xs font-mono text-teal-500">{g.members}</p>
                              <p className={`text-xs leading-relaxed ${theme.muted}`}>{g.note}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* 3. Position Determination Table (টেবিল ৪.০১) */}
                      <div className={`rounded-2xl border p-5 sm:p-6 space-y-3 ${theme.innerBox}`}>
                        <h2 className="text-base sm:text-lg font-bold">
                          টেবিল ৪.০১: ইলেকট্রন বিন্যাস থেকে পর্যায় ও গ্রুপ নির্ণয়
                        </h2>
                        <div className={`overflow-x-auto rounded-xl border ${theme.borderSubtle}`}>
                          <table className="w-full text-left text-xs sm:text-sm">
                            <thead className={theme.tableHead}>
                              <tr>
                                <th className="px-4 py-2.5">মৌল (Z)</th>
                                <th className="px-4 py-2.5">ইলেকট্রন বিন্যাস</th>
                                <th className="px-4 py-2.5">পর্যায়</th>
                                <th className="px-4 py-2.5">গ্রুপ (নিয়ম)</th>
                              </tr>
                            </thead>
                            <tbody className={`divide-y ${theme.borderSubtle}`}>
                              {CH4_POSITION_SAMPLES.map((row) => (
                                <tr key={row.el} className={theme.cardStatic}>
                                  <td className="px-4 py-2.5 font-semibold">{row.el}</td>
                                  <td className="px-4 py-2.5 font-mono text-xs">{row.config}</td>
                                  <td className="px-4 py-2.5">{row.period}</td>
                                  <td className="px-4 py-2.5 text-emerald-500 font-medium">{row.group}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>
  );
}
