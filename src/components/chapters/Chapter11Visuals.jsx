import React, { useState } from 'react';

import { CH11_FRACTIONS, CH11_HOMOLOGOUS, CH11_POLYMERS, CH11_THEORY_SECTIONS, CH11_MCQS, CH11_CQS, CH11_SHORT_QS } from '../../data/chapters/chapter11.js';

export default function Chapter11Visuals({ theme }) {
  

  return (
    <div className="space-y-8">
                      <div className={`rounded-2xl border p-5 sm:p-6 space-y-3 ${theme.innerBox}`}>
                        <h2 className="text-base sm:text-lg font-bold">চিত্র ১১.০১: পেট্রোলিয়ামের আংশিক পাতন (পৃষ্ঠা ২৬৪–২৬৫)</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                          {CH11_FRACTIONS.map((f) => (
                            <div key={f.name} className={`rounded-xl border p-4 space-y-1 ${theme.cardStatic}`}>
                              <div className="flex items-center justify-between">
                                <span className="font-bold text-sm text-emerald-500">{f.name}</span>
                                <span className="text-xs font-mono text-teal-500">{f.bp}</span>
                              </div>
                              <div className="text-xs font-semibold">কার্বন সংখ্যা: {f.c}</div>
                              <p className={`text-xs ${theme.muted}`}>{f.use}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                        <div className={`rounded-2xl border p-5 space-y-3 ${theme.innerBox}`}>
                          <h3 className="font-bold text-base">টেবিল ১১.০১: সমগোত্রীয় শ্রেণি ও সাধারণ সংকেত (পৃষ্ঠা ২৬৮)</h3>
                          <div className="space-y-2">
                            {CH11_HOMOLOGOUS.map((h) => (
                              <div key={h.name} className={`rounded-lg border px-4 py-2.5 text-xs sm:text-sm ${theme.cardStatic}`}>
                                <div className="flex justify-between font-semibold">
                                  <span>{h.name}</span>
                                  <span className="font-mono text-emerald-500">{h.gen}</span>
                                </div>
                                <div className={`text-xs mt-0.5 ${theme.muted}`}>{h.ex}</div>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className={`rounded-2xl border p-5 space-y-3 ${theme.innerBox}`}>
                          <h3 className="font-bold text-base">টেবিল ১১.০৩: বিভিন্ন পলিমার, মনোমার ও ব্যবহার (পৃষ্ঠা ২৮২)</h3>
                          <div className="space-y-2">
                            {CH11_POLYMERS.map((p) => (
                              <div key={p.name} className={`rounded-lg border px-4 py-2.5 text-xs sm:text-sm ${theme.cardStatic}`}>
                                <div className="font-bold text-teal-500">{p.name} <span className="font-mono text-xs text-emerald-500">({p.mono})</span></div>
                                <div className={`text-xs mt-0.5 ${theme.muted}`}>{p.prop} • ব্যবহার: {p.use}</div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
  );
}
