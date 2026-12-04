import React, { useState } from 'react';

import { CH6_FORMULAS, CH6_EXPERIMENTS, CH6_THEORY_SECTIONS, CH6_MCQS, CH6_CQS, CH6_SHORT_QS } from '../../data/chapters/chapter6.js';

export default function Chapter6Visuals({ theme }) {
  const [ch6MolS, setCh6MolS] = useState(0.1);
  const [ch6MolV, setCh6MolV] = useState(250);
  const [ch6MolM, setCh6MolM] = useState(106);

  return (
    <div className="space-y-8">
                      {/* 1. Interactive Molarity Calculator (w = SVM / 1000) */}
                      <div className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${theme.innerBox}`}>
                        <div>
                          <h2 className="text-lg font-bold">৬.১.৩ মোলারিটি ও দ্রব প্রস্তুতি ক্যালকুলেটর (w = SVM / 1000)</h2>
                          <p className={`text-xs sm:text-sm mt-0.5 ${theme.muted}`}>
                            মোলারিটি (S), আয়তন (V mL) এবং আণবিক ভর (M) পরিবর্তন করে প্রয়োজনীয় দ্রবের ভর হিসাব করো (পৃষ্ঠা ১১৬–১১৯)।
                          </p>
                        </div>

                        <div className="flex flex-wrap gap-2">
                          {[
                            { label: '0.1M Na₂CO₃ (250 mL)', s: 0.1, v: 250, m: 106 },
                            { label: '0.2M NaCl (250 mL)', s: 0.2, v: 250, m: 58.5 },
                            { label: '0.5M Na₂CO₃ (200 mL)', s: 0.5, v: 200, m: 106 },
                            { label: '0.1M H₂SO₄ (100 mL)', s: 0.1, v: 100, m: 98 },
                          ].map((preset) => (
                            <button
                              key={preset.label}
                              type="button"
                              onClick={() => {
                                setCh6MolS(preset.s);
                                setCh6MolV(preset.v);
                                setCh6MolM(preset.m);
                              }}
                              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${theme.cardStatic} hover:border-emerald-500/50`}
                            >
                              {preset.label}
                            </button>
                          ))}
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          <div>
                            <label className={`text-xs block mb-1 ${theme.muted}`}>মোলারিটি S (M)</label>
                            <input
                              type="number"
                              step="0.05"
                              value={ch6MolS}
                              onChange={(e) => setCh6MolS(Math.max(0, Number(e.target.value) || 0))}
                              className={`w-full px-3 py-2 text-sm rounded-lg border outline-none ${theme.input}`}
                            />
                          </div>
                          <div>
                            <label className={`text-xs block mb-1 ${theme.muted}`}>আয়তন V (mL)</label>
                            <input
                              type="number"
                              step="10"
                              value={ch6MolV}
                              onChange={(e) => setCh6MolV(Math.max(0, Number(e.target.value) || 0))}
                              className={`w-full px-3 py-2 text-sm rounded-lg border outline-none ${theme.input}`}
                            />
                          </div>
                          <div>
                            <label className={`text-xs block mb-1 ${theme.muted}`}>আণবিক ভর M (g/mol)</label>
                            <input
                              type="number"
                              step="0.5"
                              value={ch6MolM}
                              onChange={(e) => setCh6MolM(Math.max(0, Number(e.target.value) || 0))}
                              className={`w-full px-3 py-2 text-sm rounded-lg border outline-none ${theme.input}`}
                            />
                          </div>
                        </div>

                        <div className={`rounded-xl border p-4 flex flex-wrap items-center justify-between gap-3 ${theme.cardStatic}`}>
                          <div className="font-mono text-xs sm:text-sm">
                            w = ({ch6MolS} × {ch6MolV} × {ch6MolM}) / 1000
                          </div>
                          <div className="text-xl font-bold text-emerald-500 font-mono">
                            w = {((ch6MolS * ch6MolV * ch6MolM) / 1000).toFixed(3)} g
                          </div>
                        </div>
                      </div>

                      {/* 2. Key Formulas Grid */}
                      <div className="space-y-3">
                        <h2 className="text-lg font-bold">রাসায়নিক গণনার প্রধান সূত্রসমূহ</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                          {CH6_FORMULAS.map((f) => (
                            <div key={f.name} className={`rounded-xl border p-4 space-y-1.5 ${theme.innerBox}`}>
                              <div className="text-xs font-bold text-teal-500">{f.name}</div>
                              <div className="font-mono text-sm font-bold text-emerald-500">{f.eq}</div>
                              <p className={`text-xs ${theme.muted}`}>{f.note}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* 3. Lab Experiments */}
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                        {CH6_EXPERIMENTS.map((exp) => (
                          <div key={exp.title} className={`rounded-2xl border p-5 space-y-2.5 ${theme.innerBox}`}>
                            <h3 className="font-bold text-sm sm:text-base">{exp.title}</h3>
                            <div className={`rounded-lg border p-3 font-mono text-xs sm:text-sm text-emerald-500 ${theme.cardStatic}`}>
                              {exp.eq}
                            </div>
                            <p className={`text-xs sm:text-sm leading-relaxed ${theme.muted}`}>{exp.note}</p>
                          </div>
                        ))}
                      </div>
                    </div>
  );
}
