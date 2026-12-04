import React, { useState } from 'react';

import { CH2_STATES, CH2_HEATING_STAGES, CH2_GAS_MASSES, CH2_VOLATILE_SUBSTANCES, CH2_THEORY_SECTIONS, CH2_MCQS, CH2_CQS, CH2_SHORT_QS } from '../../data/chapters/chapter2.js';

export default function Chapter2Visuals({ theme }) {
  const [ch2StateIdx, setCh2StateIdx] = useState(0);
  const [ch2HeatStageIdx, setCh2HeatStageIdx] = useState(1);

  return (
    <div className="space-y-8">
                      {/* 1. Kinetic Theory Interactive Explorer (চিত্র ২.০১) */}
                      <div className="space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div>
                            <h2 className="text-lg font-bold">চিত্র ২.০১: কণার গতিতত্ত্ব (Kinetic Theory)</h2>
                            <p className={`text-sm mt-0.5 ${theme.muted}`}>
                              পদার্থের অবস্থা নির্বাচন করে কণার সজ্জা, আন্তঃকণা আকর্ষণ ও গতিশক্তি দেখো (পৃষ্ঠা ২০)।
                            </p>
                          </div>
                          <div className="flex gap-1.5">
                            {CH2_STATES.map((st, idx) => (
                              <button
                                key={st.id}
                                type="button"
                                onClick={() => setCh2StateIdx(idx)}
                                className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold border transition-all ${
                                  ch2StateIdx === idx
                                    ? 'bg-emerald-600 text-white border-emerald-600'
                                    : `${theme.cardStatic} hover:border-emerald-500/50`
                                }`}
                              >
                                {st.bn}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className={`rounded-2xl border p-5 sm:p-6 grid grid-cols-1 md:grid-cols-3 gap-5 items-center ${theme.innerBox}`}>
                          {/* Particle Box SVG */}
                          <div className={`rounded-xl border p-4 flex flex-col items-center justify-center ${theme.cardStatic}`}>
                            <svg viewBox="0 0 120 100" className="w-36 h-28">
                              <rect
                                x="6"
                                y="6"
                                width="108"
                                height="88"
                                rx="8"
                                fill="none"
                                stroke="currentColor"
                                strokeOpacity="0.25"
                                strokeWidth="2"
                              />
                              {ch2StateIdx === 0 &&
                                [25, 45, 65, 85].map((cx) =>
                                  [26, 48, 70].map((cy) => (
                                    <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="7.5" className="fill-emerald-500" />
                                  ))
                                )}
                              {ch2StateIdx === 1 &&
                                [
                                  [26, 48],
                                  [44, 56],
                                  [62, 46],
                                  [80, 58],
                                  [94, 48],
                                  [34, 72],
                                  [54, 76],
                                  [74, 72],
                                  [90, 76],
                                ].map(([cx, cy], i) => (
                                  <circle key={i} cx={cx} cy={cy} r="7" className="fill-teal-500" />
                                ))}
                              {ch2StateIdx === 2 &&
                                [
                                  [24, 24],
                                  [88, 22],
                                  [54, 45],
                                  [26, 74],
                                  [92, 72],
                                  [65, 80],
                                ].map(([cx, cy], i) => (
                                  <circle key={i} cx={cx} cy={cy} r="6.5" className="fill-emerald-400" />
                                ))}
                            </svg>
                            <span className="text-xs font-semibold text-emerald-500 mt-1">
                              {CH2_STATES[ch2StateIdx].bn} ({CH2_STATES[ch2StateIdx].en})
                            </span>
                          </div>

                          {/* Properties */}
                          <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div className={`rounded-xl border p-3.5 ${theme.cardStatic}`}>
                              <span className="text-xs font-bold text-teal-500 block mb-1">আন্তঃকণা আকর্ষণ বল</span>
                              <p className="text-sm">{CH2_STATES[ch2StateIdx].force}</p>
                            </div>
                            <div className={`rounded-xl border p-3.5 ${theme.cardStatic}`}>
                              <span className="text-xs font-bold text-teal-500 block mb-1">কণার গতিশক্তি</span>
                              <p className="text-sm">{CH2_STATES[ch2StateIdx].ke}</p>
                            </div>
                            <div className={`rounded-xl border p-3.5 ${theme.cardStatic}`}>
                              <span className="text-xs font-bold text-teal-500 block mb-1">আকার ও আয়তন</span>
                              <p className="text-sm">{CH2_STATES[ch2StateIdx].shape}</p>
                            </div>
                            <div className={`rounded-xl border p-3.5 ${theme.cardStatic}`}>
                              <span className="text-xs font-bold text-teal-500 block mb-1">উদাহরণ</span>
                              <p className="text-sm">{CH2_STATES[ch2StateIdx].examples}</p>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* 2. Heating Curve of Water (চিত্র ২.০৯) */}
                      <div className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${theme.innerBox}`}>
                        <div>
                          <h2 className="text-base sm:text-lg font-bold">
                            চিত্র ২.০৯: বরফে তাপ প্রদানের লেখচিত্র (-40°C থেকে 140°C)
                          </h2>
                          <p className={`text-xs sm:text-sm mt-0.5 ${theme.muted}`}>
                            প্রতিটি ধাপে ক্লিক করে গলনাঙ্ক রেখা (AB) ও স্ফুটনাঙ্ক রেখা (CD) বুঝে নাও (পৃষ্ঠা ২৯)।
                          </p>
                        </div>

                        <div className="flex flex-wrap gap-2">
                          {CH2_HEATING_STAGES.map((st, idx) => (
                            <button
                              key={st.id}
                              type="button"
                              onClick={() => setCh2HeatStageIdx(idx)}
                              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                                ch2HeatStageIdx === idx
                                  ? 'bg-teal-600 text-white border-teal-600'
                                  : `${theme.cardStatic} hover:border-teal-500/50`
                              }`}
                            >
                              {st.label}
                            </button>
                          ))}
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-center">
                          <div className={`rounded-xl border p-4 ${theme.cardStatic}`}>
                            <svg viewBox="0 0 300 170" className="w-full h-44">
                              {/* Axes */}
                              <line x1="35" y1="15" x2="35" y2="150" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.5" />
                              <line x1="35" y1="150" x2="285" y2="150" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.5" />
                              <text x="8" y="22" fontSize="9" fill="currentColor" opacity="0.7">140°C</text>
                              <text x="8" y="55" fontSize="9" fill="currentColor" opacity="0.7">100°C</text>
                              <text x="16" y="115" fontSize="9" fill="currentColor" opacity="0.7">0°C</text>
                              <text x="6" y="148" fontSize="9" fill="currentColor" opacity="0.7">-40°C</text>
                              <text x="140" y="165" fontSize="9" fill="currentColor" opacity="0.7">সময় (তাপ শোষণ) →</text>

                              {/* Curve segments */}
                              <line x1="40" y1="142" x2="75" y2="112" stroke={ch2HeatStageIdx === 0 ? '#10b981' : '#64748b'} strokeWidth={ch2HeatStageIdx === 0 ? 4 : 2.5} />
                              <line x1="75" y1="112" x2="130" y2="112" stroke={ch2HeatStageIdx === 1 ? '#10b981' : '#64748b'} strokeWidth={ch2HeatStageIdx === 1 ? 4 : 2.5} />
                              <line x1="130" y1="112" x2="180" y2="52" stroke={ch2HeatStageIdx === 2 ? '#10b981' : '#64748b'} strokeWidth={ch2HeatStageIdx === 2 ? 4 : 2.5} />
                              <line x1="180" y1="52" x2="245" y2="52" stroke={ch2HeatStageIdx === 3 ? '#10b981' : '#64748b'} strokeWidth={ch2HeatStageIdx === 3 ? 4 : 2.5} />
                              <line x1="245" y1="52" x2="275" y2="20" stroke={ch2HeatStageIdx === 4 ? '#10b981' : '#64748b'} strokeWidth={ch2HeatStageIdx === 4 ? 4 : 2.5} />

                              {/* Labels A, B, C, D */}
                              <text x="72" y="126" fontSize="9" fill="currentColor">A</text>
                              <text x="128" y="126" fontSize="9" fill="currentColor">B</text>
                              <text x="175" y="46" fontSize="9" fill="currentColor">C</text>
                              <text x="243" y="46" fontSize="9" fill="currentColor">D</text>
                            </svg>
                          </div>

                          <div className={`rounded-xl border p-5 space-y-2 ${theme.cardStatic}`}>
                            <span className={`inline-block px-2.5 py-0.5 rounded-md text-xs font-semibold border ${theme.badge}`}>
                              অবস্থা: {CH2_HEATING_STAGES[ch2HeatStageIdx].state}
                            </span>
                            <h3 className="text-base font-bold">{CH2_HEATING_STAGES[ch2HeatStageIdx].title}</h3>
                            <p className={`text-sm leading-relaxed ${theme.subtle}`}>
                              {CH2_HEATING_STAGES[ch2HeatStageIdx].desc}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* 3. Two-Gas Diffusion & Sublimation (চিত্র ২.০৪ & ২.১১) */}
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                        <div className={`rounded-2xl border p-5 space-y-3 ${theme.innerBox}`}>
                          <h3 className="font-bold text-base">চিত্র ২.০৪: দুটি গ্যাসের ব্যাপন (HCl বনাম NH₃)</h3>
                          <p className={`text-xs sm:text-sm leading-relaxed ${theme.muted}`}>
                            NH₃-এর আণবিক ভর (১৭) HCl-এর (৩৬.৫) চেয়ে কম হওয়ায় এটি দ্রুত ব্যাপিত হয় এবং HCl-প্রান্তের কাছাকাছি NH₄Cl-এর সাদা ধোঁয়া তৈরি করে।
                          </p>
                          <div className={`rounded-xl border p-3 flex items-center justify-between text-xs font-semibold ${theme.cardStatic}`}>
                            <span className="text-amber-500">HCl তুলা (ভর ৩৬.৫)</span>
                            <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-500">NH₄Cl সাদা ধোঁয়া</span>
                            <span className="text-teal-500">NH₄OH তুলা (ভর ১৭)</span>
                          </div>
                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {CH2_GAS_MASSES.map((g) => (
                              <span key={g.formula} className={`px-2.5 py-1 rounded-lg text-xs border ${theme.cardStatic}`}>
                                {g.formula}: <strong>{g.mass}</strong>
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className={`rounded-2xl border p-5 space-y-3 ${theme.innerBox}`}>
                          <h3 className="font-bold text-base">চিত্র ২.১১: ঊর্ধ্বপাতন ও উদ্বায়ী পদার্থসমূহ</h3>
                          <p className={`text-xs sm:text-sm leading-relaxed ${theme.muted}`}>
                            তাপ প্রয়োগে কঠিন থেকে তরলে না গিয়ে সরাসরি বাষ্পে পরিণত হয়। (পাতন = বাষ্পীভবন + ঘনীভবন)
                          </p>
                          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-1">
                            {CH2_VOLATILE_SUBSTANCES.map((v) => (
                              <div key={v.formula} className={`rounded-lg border px-3 py-2 text-xs ${theme.cardStatic}`}>
                                <div className="font-semibold">{v.name}</div>
                                <div className="text-emerald-500 font-mono">{v.formula}</div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
  );
}
