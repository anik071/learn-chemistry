import React, { useState } from 'react';
import { Thermometer, ShieldCheck } from 'lucide-react';
import { CH1_RESEARCH_STEPS, CH1_NH4CL_EXPERIMENT, CH1_PPE, CH1_HAZARD_SYMBOLS, CH1_THEORY_SECTIONS, CH1_MCQS, CH1_CQS, CH1_SHORT_QS } from '../../data/chapters/chapter1.js';

export default function Chapter1Visuals({ theme }) {
  const [selectedStep, setSelectedStep] = useState(0);
  const [selectedGramIdx, setSelectedGramIdx] = useState(0);
  const currentExp = CH1_NH4CL_EXPERIMENT[selectedGramIdx];

  return (
    <div className="space-y-8">
                      {/* 1. Research Process Interactive Flowchart (চিত্র ১.০২) */}
                      <div className="space-y-4">
                        <div>
                          <h2 className="text-lg font-bold">
                            চিত্র ১.০২: রসায়নে অনুসন্ধান বা গবেষণা প্রক্রিয়ার ৬টি ধাপ
                          </h2>
                          <p className={`text-sm mt-1 ${theme.muted}`}>
                            প্রতিটি ধাপে ক্লিক করে বিস্তারিত দেখো (NCTB পৃষ্ঠা ১১)।
                          </p>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
                          {CH1_RESEARCH_STEPS.map((item, idx) => {
                            const isSel = selectedStep === idx;
                            return (
                              <button
                                key={item.step}
                                type="button"
                                onClick={() => setSelectedStep(idx)}
                                className={`rounded-xl border p-3 text-left transition-all ${
                                  isSel
                                    ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                                    : `${theme.innerBox} hover:border-emerald-500/50`
                                }`}
                              >
                                <div
                                  className={`text-xs font-bold mb-1 ${
                                    isSel ? 'text-emerald-100' : 'text-emerald-500'
                                  }`}
                                >
                                  ধাপ {item.step}
                                </div>
                                <div className="text-xs sm:text-sm font-semibold leading-snug">{item.title}</div>
                              </button>
                            );
                          })}
                        </div>

                        <div className={`rounded-xl border p-4 sm:p-5 ${theme.innerBox}`}>
                          <div className="flex items-center gap-2 text-xs font-semibold text-emerald-500 mb-1">
                            <span>ধাপ {CH1_RESEARCH_STEPS[selectedStep].step}</span>
                            <span>•</span>
                            <span>{CH1_RESEARCH_STEPS[selectedStep].en}</span>
                          </div>
                          <h3 className="font-bold text-base">{CH1_RESEARCH_STEPS[selectedStep].title}</h3>
                          <p className={`text-sm mt-1 leading-relaxed ${theme.subtle}`}>
                            {CH1_RESEARCH_STEPS[selectedStep].detail}
                          </p>
                        </div>
                      </div>

                      {/* 2. Interactive Experiment: NH4Cl in Water (টেবিল ১.০৩) */}
                      <div className={`rounded-2xl border p-5 sm:p-6 ${theme.innerBox}`}>
                        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                          <div>
                            <h2 className="text-base sm:text-lg font-bold flex items-center gap-2">
                              <Thermometer className="w-5 h-5 text-teal-500" />
                              টেবিল ১.০৩: অ্যামোনিয়াম ক্লোরাইড (NH₄Cl) পানিতে দ্রবীভূতকরণ
                            </h2>
                            <p className={`text-xs sm:text-sm mt-0.5 ${theme.muted}`}>
                              ২৫০ মিলি পানিতে NH₄Cl-এর পরিমাণ পরিবর্তন করে তাপমাত্রার পরিবর্তন পর্যবেক্ষণ করো (পৃষ্ঠা ১০)।
                            </p>
                          </div>

                          <div className="flex items-center gap-1.5">
                            {CH1_NH4CL_EXPERIMENT.map((row, idx) => (
                              <button
                                key={row.grams}
                                type="button"
                                onClick={() => setSelectedGramIdx(idx)}
                                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                                  selectedGramIdx === idx
                                    ? 'bg-teal-600 text-white border-teal-600'
                                    : `${theme.cardStatic} hover:border-teal-500/50`
                                }`}
                              >
                                {row.grams}g
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
                          <div className={`rounded-xl border p-4 text-center ${theme.cardStatic}`}>
                            <div className={`text-xs ${theme.muted}`}>দ্রবীভূত NH₄Cl</div>
                            <div className="text-2xl font-bold text-emerald-500 mt-1">{currentExp.grams} গ্রাম</div>
                          </div>
                          <div className={`rounded-xl border p-4 text-center ${theme.cardStatic}`}>
                            <div className={`text-xs ${theme.muted}`}>দ্রবণের তাপমাত্রা</div>
                            <div className="text-2xl font-bold text-teal-500 mt-1">{currentExp.temp}°C</div>
                          </div>
                          <div className={`rounded-xl border p-4 ${theme.cardStatic}`}>
                            <div className="text-xs font-semibold text-emerald-500 mb-1">পর্যবেক্ষণ</div>
                            <p className={`text-xs sm:text-sm leading-relaxed ${theme.subtle}`}>{currentExp.note}</p>
                          </div>
                        </div>
                      </div>

                      {/* 3. Lab PPE (চিত্র ১.০৩) */}
                      <div className="space-y-4">
                        <div>
                          <h2 className="text-lg font-bold flex items-center gap-2">
                            <ShieldCheck className="w-5 h-5 text-emerald-500" />
                            চিত্র ১.০৩: পরীক্ষাগারের ব্যক্তিগত সুরক্ষা সামগ্রী (Safety Gear)
                          </h2>
                          <p className={`text-sm mt-1 ${theme.muted}`}>
                            রসায়ন গবেষণাগারে নিরাপদ কাজের জন্য অপরিহার্য ৪টি উপকরণ (NCTB পৃষ্ঠা ১২)।
                          </p>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                          {CH1_PPE.map((gear) => {
                            const GearIcon = gear.icon;
                            return (
                              <div key={gear.name} className={`rounded-xl border p-4 ${theme.innerBox}`}>
                                <div className="w-9 h-9 rounded-lg bg-emerald-500/10 text-emerald-500 flex items-center justify-center mb-3">
                                  <GearIcon className="w-5 h-5" />
                                </div>
                                <h3 className="font-semibold text-sm">{gear.name}</h3>
                                <p className={`text-xs mt-1.5 leading-relaxed ${theme.muted}`}>{gear.desc}</p>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {/* 4. All 8 GHS Hazard Symbols (টেবিল ১.০৪) */}
                      <div className="space-y-4">
                        <div>
                          <h2 className="text-lg font-bold">
                            টেবিল ১.০৪: গ্লোবালি হারমোনাইজড সিস্টেম (GHS) — ৮টি সাংকেতিক চিহ্ন
                          </h2>
                          <p className={`text-sm mt-1 ${theme.muted}`}>
                            রাসায়নিক দ্রব্যের বোতল বা কৌটার লেবেলে ব্যবহৃত আন্তর্জাতিক সতর্কতা চিহ্নসমূহ (NCTB পৃষ্ঠা ১৩–১৪)।
                          </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {CH1_HAZARD_SYMBOLS.map((sym) => {
                            const SymIcon = sym.icon;
                            return (
                              <div key={sym.en} className={`rounded-xl border p-4 flex items-start gap-4 ${theme.innerBox}`}>
                                {/* Authentic GHS Yellow Diamond Badge */}
                                <div className="w-12 h-12 shrink-0 flex items-center justify-center mt-1">
                                  <div className="w-10 h-10 rotate-45 bg-amber-300 border-2 border-slate-900 rounded-sm flex items-center justify-center shadow-sm">
                                    <SymIcon className="-rotate-45 w-5 h-5 text-slate-900" />
                                  </div>
                                </div>

                                <div className="space-y-1">
                                  <h3 className="font-bold text-sm sm:text-base">
                                    {sym.bn} <span className={`font-normal text-xs ${theme.muted}`}>({sym.en})</span>
                                  </h3>
                                  <p className="text-xs font-medium text-emerald-500">উদাহরণ: {sym.examples}</p>
                                  <p className={`text-xs sm:text-sm leading-relaxed ${theme.muted}`}>{sym.precaution}</p>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>
  );
}
