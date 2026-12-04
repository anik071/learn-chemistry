import React, { useState } from 'react';

import { CH3_ELEMENTS_CONFIG, CH3_PARTICLES, CH3_ISOTOPES_EXAMPLES, CH3_RADIOACTIVE_USES, CH3_THEORY_SECTIONS, CH3_MCQS, CH3_CQS, CH3_SHORT_QS, CH3_SUBSHELL_TABLE, CH3_MODEL_COMPARE, CH3_EXTRA_ACTIVITIES } from '../../data/chapters/chapter3.js';

export default function Chapter3Visuals({ theme }) {
  const [ch3ElIdx, setCh3ElIdx] = useState(3);
  const [isoMass1, setIsoMass1] = useState(35);
  const [isoPct1, setIsoPct1] = useState(75);
  const [isoMass2, setIsoMass2] = useState(37);

  return (
    <div className="space-y-8">
                      {/* 1. Interactive Bohr Shell & Subshell Explorer */}
                      <div className="space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div>
                            <h2 className="text-lg font-bold">
                              ৩.৭ পরমাণুর শক্তিস্তরে ও উপশক্তিস্তরে ইলেকট্রন বিন্যাস (টেবিল ৩.০৭)
                            </h2>
                            <p className={`text-sm mt-0.5 ${theme.muted}`}>
                              মৌল নির্বাচন করে বোর শক্তিস্তর (K, L, M, N) ও আউফবাউ অরবিটাল বিন্যাস দেখো (পৃষ্ঠা ৪৬–৫০)।
                            </p>
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {CH3_ELEMENTS_CONFIG.map((el, idx) => (
                              <button
                                key={el.symbol}
                                type="button"
                                onClick={() => setCh3ElIdx(idx)}
                                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                                  ch3ElIdx === idx
                                    ? 'bg-emerald-600 text-white border-emerald-600'
                                    : `${theme.cardStatic} hover:border-emerald-500/50`
                                }`}
                              >
                                {el.symbol} ({el.z})
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className={`rounded-2xl border p-5 sm:p-6 grid grid-cols-1 md:grid-cols-3 gap-5 items-center ${theme.innerBox}`}>
                          {/* Concentric Bohr Model SVG */}
                          <div className={`rounded-xl border p-4 flex flex-col items-center justify-center ${theme.cardStatic}`}>
                            <svg viewBox="0 0 140 140" className="w-36 h-36">
                              <circle cx="70" cy="70" r="12" className="fill-emerald-600" />
                              <text x="70" y="74" textAnchor="middle" fontSize="9" fill="white" fontWeight="bold">
                                {CH3_ELEMENTS_CONFIG[ch3ElIdx].symbol}
                              </text>
                              {CH3_ELEMENTS_CONFIG[ch3ElIdx].shells.map((_, sIdx) => (
                                <circle
                                  key={sIdx}
                                  cx="70"
                                  cy="70"
                                  r={24 + sIdx * 13}
                                  fill="none"
                                  stroke="currentColor"
                                  strokeOpacity="0.35"
                                  strokeWidth="1.5"
                                />
                              ))}
                            </svg>
                            <span className="text-xs font-semibold text-emerald-500 mt-1">
                              {CH3_ELEMENTS_CONFIG[ch3ElIdx].name}
                            </span>
                          </div>

                          <div className="md:col-span-2 space-y-3">
                            <div className={`rounded-xl border p-4 ${theme.cardStatic}`}>
                              <span className="text-xs font-bold text-teal-500 block mb-1">
                                প্রধান শক্তিস্তরে বিন্যাস (K, L, M, N)
                              </span>
                              <div className="flex flex-wrap gap-2 mt-1">
                                {CH3_ELEMENTS_CONFIG[ch3ElIdx].shells.map((cnt, i) => (
                                  <span key={i} className={`px-3 py-1 rounded-lg text-xs font-bold border ${theme.badge}`}>
                                    {['K', 'L', 'M', 'N'][i]}: {cnt}
                                  </span>
                                ))}
                              </div>
                            </div>
                            <div className={`rounded-xl border p-4 ${theme.cardStatic}`}>
                              <span className="text-xs font-bold text-teal-500 block mb-1">
                                উপশক্তিস্তরে বিন্যাস (আউফবাউ নীতি)
                              </span>
                              <p className="font-mono text-sm font-semibold">{CH3_ELEMENTS_CONFIG[ch3ElIdx].sub}</p>
                              <p className={`text-xs mt-1.5 ${theme.muted}`}>{CH3_ELEMENTS_CONFIG[ch3ElIdx].note}</p>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* 2. Fundamental Particles Table (টেবিল ৩.০৫) */}
                      <div className={`rounded-2xl border p-5 sm:p-6 space-y-3 ${theme.innerBox}`}>
                        <h2 className="text-base sm:text-lg font-bold">টেবিল ৩.০৫: পরমাণুর মৌলিক কণিকা (পৃষ্ঠা ৪০)</h2>
                        <div className={`overflow-x-auto rounded-xl border ${theme.borderSubtle}`}>
                          <table className="w-full text-left text-xs sm:text-sm">
                            <thead className={theme.tableHead}>
                              <tr>
                                <th className="px-4 py-2.5">কণিকা (প্রতীক)</th>
                                <th className="px-4 py-2.5">প্রকৃত আধান</th>
                                <th className="px-4 py-2.5">প্রকৃত ভর</th>
                                <th className="px-4 py-2.5">আপেক্ষিক আধান / ভর</th>
                              </tr>
                            </thead>
                            <tbody className={`divide-y ${theme.borderSubtle}`}>
                              {CH3_PARTICLES.map((p) => (
                                <tr key={p.symbol} className={theme.cardStatic}>
                                  <td className="px-4 py-2.5 font-semibold">{p.name} ({p.symbol})</td>
                                  <td className="px-4 py-2.5 font-mono text-xs">{p.charge}</td>
                                  <td className="px-4 py-2.5 font-mono text-xs">{p.mass}</td>
                                  <td className="px-4 py-2.5">{p.relCharge} / {p.relMass}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>

                      {/* 3. Isotopes & Radioactive Uses */}
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                        <div className={`rounded-2xl border p-5 space-y-3 ${theme.innerBox}`}>
                          <h3 className="font-bold text-base">৩.৯.১ আইসোটোপের গড় আপেক্ষিক ভর ক্যালকুলেটর</h3>
                          <div className="grid grid-cols-3 gap-2">
                            <div>
                              <label className={`text-[11px] block mb-1 ${theme.muted}`}>আইসোটোপ-১ ভর</label>
                              <input
                                type="number"
                                value={isoMass1}
                                onChange={(e) => setIsoMass1(Number(e.target.value) || 0)}
                                className={`w-full px-2.5 py-1.5 text-xs rounded-lg border outline-none ${theme.input}`}
                              />
                            </div>
                            <div>
                              <label className={`text-[11px] block mb-1 ${theme.muted}`}>আইসোটোপ-১ (%)</label>
                              <input
                                type="number"
                                min="0"
                                max="100"
                                value={isoPct1}
                                onChange={(e) => setIsoPct1(Math.min(100, Math.max(0, Number(e.target.value) || 0)))}
                                className={`w-full px-2.5 py-1.5 text-xs rounded-lg border outline-none ${theme.input}`}
                              />
                            </div>
                            <div>
                              <label className={`text-[11px] block mb-1 ${theme.muted}`}>আইসোটোপ-২ ভর</label>
                              <input
                                type="number"
                                value={isoMass2}
                                onChange={(e) => setIsoMass2(Number(e.target.value) || 0)}
                                className={`w-full px-2.5 py-1.5 text-xs rounded-lg border outline-none ${theme.input}`}
                              />
                            </div>
                          </div>
                          <div className={`rounded-xl border p-3 text-xs sm:text-sm ${theme.cardStatic}`}>
                            <div className={theme.muted}>
                              ({isoMass1} × {isoPct1}% + {isoMass2} × {100 - isoPct1}%) ÷ 100
                            </div>
                            <div className="text-lg font-bold text-emerald-500 font-mono mt-0.5">
                              গড় আপেক্ষিক ভর = {(((isoMass1 * isoPct1) + (isoMass2 * (100 - isoPct1))) / 100).toFixed(2)}
                            </div>
                          </div>
                          {CH3_ISOTOPES_EXAMPLES.map((ex) => (
                            <div key={ex.name} className={`rounded-xl border p-3 text-xs ${theme.cardStatic}`}>
                              <span className="font-semibold text-teal-500">{ex.name}:</span> {ex.iso1}, {ex.iso2} →{' '}
                              <span className="font-mono font-semibold">{ex.calc}</span>
                            </div>
                          ))}
                        </div>

                        <div className={`rounded-2xl border p-5 space-y-3 ${theme.innerBox}`}>
                          <h3 className="font-bold text-base">৩.১০ তেজস্ক্রিয় আইসোটোপের ব্যবহার</h3>
                          <div className="space-y-2">
                            {CH3_RADIOACTIVE_USES.map((r) => (
                              <div key={r.iso} className={`rounded-xl border p-3 text-xs sm:text-sm ${theme.cardStatic}`}>
                                <div className="font-semibold text-teal-500">{r.iso} — {r.field}</div>
                                <p className={`mt-0.5 ${theme.muted}`}>{r.use}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
  );
}
