import React, { useState } from 'react';

import { CH5_BONDS, CH5_RADICALS, CH5_THEORY_SECTIONS, CH5_MCQS, CH5_CQS, CH5_SHORT_QS } from '../../data/chapters/chapter5.js';

export default function Chapter5Visuals({ theme }) {
  const [ch5BondIdx, setCh5BondIdx] = useState(0);

  return (
    <div className="space-y-8">
                      {/* 1. Interactive Bond Type Explorer */}
                      <div className="space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div>
                            <h2 className="text-lg font-bold">রাসায়নিক বন্ধনের প্রকারভেদ (আয়নিক, সমযোজী ও ধাতব)</h2>
                            <p className={`text-sm mt-0.5 ${theme.muted}`}>
                              বন্ধনের ধরন নির্বাচন করে গঠন কৌশল, উদাহরণ ও বৈশিষ্ট্য দেখো (পৃষ্ঠা ৯৪–১০৫)।
                            </p>
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {CH5_BONDS.map((b, idx) => (
                              <button
                                key={b.id}
                                type="button"
                                onClick={() => setCh5BondIdx(idx)}
                                className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold border transition-all ${
                                  ch5BondIdx === idx
                                    ? 'bg-emerald-600 text-white border-emerald-600'
                                    : `${theme.cardStatic} hover:border-emerald-500/50`
                                }`}
                              >
                                {b.en}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${theme.innerBox}`}>
                          <h3 className="text-base sm:text-lg font-bold text-emerald-500">
                            {CH5_BONDS[ch5BondIdx].bn} ({CH5_BONDS[ch5BondIdx].en})
                          </h3>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                            <div className={`rounded-xl border p-4 ${theme.cardStatic}`}>
                              <span className="text-xs font-bold text-teal-500 block mb-1">গঠন কৌশল</span>
                              <p className={`text-sm leading-relaxed ${theme.subtle}`}>
                                {CH5_BONDS[ch5BondIdx].mechanism}
                              </p>
                            </div>
                            <div className={`rounded-xl border p-4 ${theme.cardStatic}`}>
                              <span className="text-xs font-bold text-teal-500 block mb-1">উদাহরণ</span>
                              <p className="text-sm font-mono font-semibold">{CH5_BONDS[ch5BondIdx].examples}</p>
                            </div>
                            <div className={`rounded-xl border p-4 ${theme.cardStatic}`}>
                              <span className="text-xs font-bold text-teal-500 block mb-1">গলনাঙ্ক ও স্ফুটনাঙ্ক</span>
                              <p className={`text-sm ${theme.subtle}`}>{CH5_BONDS[ch5BondIdx].mpbp}</p>
                            </div>
                            <div className={`rounded-xl border p-4 ${theme.cardStatic}`}>
                              <span className="text-xs font-bold text-teal-500 block mb-1">দ্রাব্যতা ও বিদ্যুৎ পরিবাহিতা</span>
                              <p className={`text-xs sm:text-sm ${theme.subtle}`}>
                                {CH5_BONDS[ch5BondIdx].solubility} • {CH5_BONDS[ch5BondIdx].conductivity}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* 2. Radicals Table (টেবিল ৫.০৪) */}
                      <div className={`rounded-2xl border p-5 sm:p-6 space-y-3 ${theme.innerBox}`}>
                        <h2 className="text-base sm:text-lg font-bold">
                          টেবিল ৫.০৪: বিভিন্ন যৌগমূলকের নাম, সংকেত, আধান ও যোজনী (পৃষ্ঠা ৮৭)
                        </h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                          {CH5_RADICALS.map((r) => (
                            <div
                              key={r.formula}
                              className={`rounded-xl border px-4 py-3 flex items-center justify-between ${theme.cardStatic}`}
                            >
                              <div>
                                <div className="font-semibold text-sm">{r.name}</div>
                                <div className="text-xs font-mono text-emerald-500">{r.formula}</div>
                              </div>
                              <div className="text-right text-xs">
                                <div className={theme.muted}>আধান: {r.charge}</div>
                                <div className="font-bold text-teal-500">যোজনী: {r.valency}</div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
  );
}
