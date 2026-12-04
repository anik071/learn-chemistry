import React, { useState } from 'react';

import { CH5_BONDS, CH5_RADICALS, CH5_THEORY_SECTIONS, CH5_MCQS, CH5_CQS, CH5_SHORT_QS } from '../../data/chapters/chapter5.js';

export default function Chapter5Visuals({ theme }) {
const [ch5BondIdx, setCh5BondIdx] = useState(0);
const [catIdx, setCatIdx] = useState(2);
const [anIdx, setAnIdx] = useState(2);

const CATIONS = [
  { sym: 'Na', v: 1, name: 'সোডিয়াম' },
  { sym: 'Ca', v: 2, name: 'ক্যালসিয়াম' },
  { sym: 'Al', v: 3, name: 'অ্যালুমিনিয়াম' },
  { sym: 'Mg', v: 2, name: 'ম্যাগনেসিয়াম' },
  { sym: 'Fe', v: 2, name: 'আয়রন (II)' },
  { sym: 'Fe', v: 3, name: 'আয়রন (III)' },
  { sym: 'NH₄', v: 1, poly: true, name: 'অ্যামোনিয়াম' },
];
const ANIONS = [
  { sym: 'Cl', v: 1, name: 'ক্লোরাইড' },
  { sym: 'O', v: 2, name: 'অক্সাইড' },
  { sym: 'SO₄', v: 2, poly: true, name: 'সালফেট' },
  { sym: 'NO₃', v: 1, poly: true, name: 'নাইট্রেট' },
  { sym: 'PO₄', v: 3, poly: true, name: 'ফসফেট' },
  { sym: 'CO₃', v: 2, poly: true, name: 'কার্বনেট' },
];
const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
const cat = CATIONS[catIdx];
const an = ANIONS[anIdx];
const g = gcd(cat.v, an.v);
const cSub = an.v / g;
const aSub = cat.v / g;
const subStr = (n) => (n === 1 ? '' : String(n).replace(/\d/g, (d) => '₀₁₂₃₄₅₆₇₈₉'[d]));
const builtFormula =
  (cat.poly && cSub > 1 ? `(${cat.sym})` : cat.sym) +
  subStr(cSub) +
  (an.poly && aSub > 1 ? `(${an.sym})` : an.sym) +
  subStr(aSub);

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
                      <div className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${theme.innerBox}`}>
                      <div>
                        <h2 className="text-base sm:text-lg font-bold">৫.৪ লাইভ রাসায়নিক সংকেত নির্মাতা (পৃষ্ঠা ৮৮)</h2>
                        <p className={`text-xs sm:text-sm ${theme.muted}`}>ক্যাটায়ন ও অ্যানায়ন/যৌগমূলক নির্বাচন করে যোজনী বিনিময় ও সংকেত দেখো।</p>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <div className="text-xs font-semibold text-teal-500 mb-1.5">ধনাত্মক আয়ন (ক্যাটায়ন)</div>
                          <div className="flex flex-wrap gap-1.5">
                            {CATIONS.map((c, i) => (
                              <button key={c.name} type="button" onClick={() => setCatIdx(i)} className={`px-2.5 py-1 rounded-lg text-xs border font-semibold ${catIdx === i ? 'bg-emerald-600 text-white border-emerald-600' : theme.cardStatic}`}>
                                {c.sym} (যোজনী {c.v})
                              </button>
                            ))}
                          </div>
                        </div>
                        <div>
                          <div className="text-xs font-semibold text-teal-500 mb-1.5">ঋণাত্মক আয়ন (অ্যানায়ন)</div>
                          <div className="flex flex-wrap gap-1.5">
                            {ANIONS.map((a, i) => (
                              <button key={a.name} type="button" onClick={() => setAnIdx(i)} className={`px-2.5 py-1 rounded-lg text-xs border font-semibold ${anIdx === i ? 'bg-teal-600 text-white border-teal-600' : theme.cardStatic}`}>
                                {a.sym} (যোজনী {a.v})
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                      <div className={`rounded-xl border p-4 flex flex-wrap items-center justify-between gap-3 ${theme.cardStatic}`}>
                        <div className="text-xs sm:text-sm">
                          {cat.name} (যোজনী {cat.v}) + {an.name} (যোজনী {an.v}) {g > 1 ? `→ সাধারণ গুণনীয়ক ${g} দ্বারা ভাগ` : ''}
                        </div>
                        <div className="text-xl font-bold text-emerald-500 font-mono">{builtFormula}</div>
                      </div>
                    </div>
                    </div>
  );
}
