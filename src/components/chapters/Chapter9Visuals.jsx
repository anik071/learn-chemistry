import React, { useState } from 'react';

import { CH9_BODY_PH, CH9_PRECIPITATES, CH9_THEORY_SECTIONS, CH9_MCQS, CH9_CQS, CH9_SHORT_QS } from '../../data/chapters/chapter9.js';

export default function Chapter9Visuals({ theme }) {
  const [ch9PhVal, setCh9PhVal] = useState(7);

  return (
    <div className="space-y-8">
                      {/* Interactive pH Scale (0-14) */}
                      <div className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${theme.innerBox}`}>
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div>
                            <h2 className="text-lg font-bold">চিত্র ৯.০১: ইন্টারেক্টিভ pH স্কেল (0 – 14)</h2>
                            <p className={`text-xs sm:text-sm ${theme.muted}`}>স্লাইডার সরিয়ে [H⁺] ঘনমাত্রা, লিটমাসের রঙ ও প্রকৃতি দেখো (পৃষ্ঠা ২২০)।</p>
                          </div>
                          <span className={`px-3 py-1 rounded-lg text-sm font-bold border ${theme.badge}`}>
                            pH = {ch9PhVal} ({ch9PhVal < 7 ? 'অম্লীয় / Acidic' : ch9PhVal === 7 ? 'নিরপেক্ষ / Neutral' : 'ক্ষারীয় / Alkaline'})
                          </span>
                        </div>
                        <input
                          type="range"
                          min="0"
                          max="14"
                          value={ch9PhVal}
                          onChange={(e) => setCh9PhVal(Number(e.target.value))}
                          className="w-full accent-emerald-600"
                        />
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs sm:text-sm">
                          <div className={`rounded-xl border p-3 ${theme.cardStatic}`}>
                            <span className={theme.muted}>[H⁺] ঘনমাত্রা:</span>{' '}
                            <strong className="font-mono">10⁻{ch9PhVal} M</strong>
                          </div>
                          <div className={`rounded-xl border p-3 ${theme.cardStatic}`}>
                            <span className={theme.muted}>লিটমাস পরীক্ষা:</span>{' '}
                            <strong>{ch9PhVal < 7 ? 'নীল লিটমাস → লাল' : ch9PhVal > 7 ? 'লাল লিটমাস → নীল' : 'বর্ণ অপরিবর্তিত'}</strong>
                          </div>
                          <div className={`rounded-xl border p-3 ${theme.cardStatic}`}>
                            <span className={theme.muted}>উদাহরণ:</span>{' '}
                            <strong>{ch9PhVal <= 2 ? 'পাকস্থলীর HCl' : ch9PhVal < 7 ? 'লেবু / ভিনেগার' : ch9PhVal === 7 ? 'বিশুদ্ধ পানি' : 'সাবান / NaOH'}</strong>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                        <div className={`rounded-2xl border p-5 space-y-3 ${theme.innerBox}`}>
                          <h3 className="font-bold text-base">টেবিল ৯.০১: শরীরের বিভিন্ন অঙ্গের pH (পৃষ্ঠা ২২২)</h3>
                          <div className="space-y-2">
                            {CH9_BODY_PH.map((b) => (
                              <div key={b.organ} className={`rounded-lg border px-4 py-2.5 flex justify-between text-sm ${theme.cardStatic}`}>
                                <span>{b.organ}</span>
                                <span className="font-bold text-emerald-500 font-mono">{b.ph}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className={`rounded-2xl border p-5 space-y-3 ${theme.innerBox}`}>
                          <h3 className="font-bold text-base">৯.২.২ ধাতব লবণের সাথে NaOH-এর অধঃক্ষেপণ (পৃষ্ঠা ২১৫–২১৬)</h3>
                          <div className="space-y-2">
                            {CH9_PRECIPITATES.map((p) => (
                              <div key={p.salt} className={`rounded-lg border px-4 py-2.5 flex flex-wrap justify-between gap-2 text-xs sm:text-sm ${theme.cardStatic}`}>
                                <span className="font-mono">{p.salt}</span>
                                <span className="font-semibold text-teal-500">{p.product} ({p.color})</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
  );
}
