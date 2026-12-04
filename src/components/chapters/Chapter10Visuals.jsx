import React, { useState } from 'react';

import { CH10_REACTIVITY, CH10_ALLOYS, CH10_THEORY_SECTIONS, CH10_MCQS, CH10_CQS, CH10_SHORT_QS } from '../../data/chapters/chapter10.js';

export default function Chapter10Visuals({ theme }) {
  

  return (
    <div className="space-y-8">
                      <div className={`rounded-2xl border p-5 sm:p-6 space-y-3 ${theme.innerBox}`}>
                        <h2 className="text-base sm:text-lg font-bold">টেবিল ১০.০১: ধাতুর সক্রিয়তা সিরিজ ও বিজারণ পদ্ধতি (পৃষ্ঠা ২৪২)</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {CH10_REACTIVITY.map((r) => (
                            <div key={r.group} className={`rounded-xl border p-4 space-y-1 ${theme.cardStatic}`}>
                              <div className="text-xs font-bold text-teal-500">{r.group}</div>
                              <div className="font-mono font-bold text-sm text-emerald-500">{r.metals}</div>
                              <p className={`text-xs ${theme.subtle}`}>{r.method}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className={`rounded-2xl border p-5 sm:p-6 space-y-3 ${theme.innerBox}`}>
                        <h2 className="text-base sm:text-lg font-bold">টেবিল ১০.০২: বিভিন্ন সংকর ধাতু ও তার ব্যবহার (পৃষ্ঠা ২৪৯)</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                          {CH10_ALLOYS.map((a) => (
                            <div key={a.name} className={`rounded-xl border p-4 space-y-1 ${theme.cardStatic}`}>
                              <div className="font-bold text-sm text-emerald-500">{a.name}</div>
                              <div className="text-xs font-semibold">{a.comp}</div>
                              <p className={`text-xs ${theme.muted}`}>{a.use}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
  );
}
