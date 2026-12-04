import React, { useState } from 'react';

import { CH12_HOUSEHOLD, CH12_SOAP_VS_DETERGENT, CH12_THEORY_SECTIONS, CH12_MCQS, CH12_CQS, CH12_SHORT_QS } from '../../data/chapters/chapter12.js';

export default function Chapter12Visuals({ theme }) {
  

  return (
    <div className="space-y-8">
                      <div className={`rounded-2xl border p-5 sm:p-6 space-y-3 ${theme.innerBox}`}>
                        <h2 className="text-base sm:text-lg font-bold">১২.১–১২.২ গৃহস্থালি ও পরিষ্কারক রাসায়নিক সামগ্রী (পৃষ্ঠা ২৮৯–৩০০)</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                          {CH12_HOUSEHOLD.map((h) => (
                            <div key={h.name} className={`rounded-xl border p-4 space-y-1.5 ${theme.cardStatic}`}>
                              <div className="font-bold text-sm text-emerald-500">{h.name}</div>
                              <div className="font-mono text-xs text-teal-500">{h.formula}</div>
                              <p className={`text-xs ${theme.subtle}`}><strong>প্রস্তুতি:</strong> {h.prep}</p>
                              <p className={`text-xs ${theme.muted}`}><strong>ব্যবহার:</strong> {h.use}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className={`rounded-2xl border p-5 sm:p-6 space-y-3 ${theme.innerBox}`}>
                        <h2 className="text-base sm:text-lg font-bold">সাবান ও ডিটারজেন্টের পার্থক্য (পৃষ্ঠা ২৯৬)</h2>
                        <div className={`overflow-x-auto rounded-xl border ${theme.borderSubtle}`}>
                          <table className="w-full text-left text-xs sm:text-sm">
                            <thead className={theme.tableHead}>
                              <tr>
                                <th className="px-4 py-2.5">বিষয়</th>
                                <th className="px-4 py-2.5">সাবান</th>
                                <th className="px-4 py-2.5">ডিটারজেন্ট</th>
                              </tr>
                            </thead>
                            <tbody className={`divide-y ${theme.borderSubtle}`}>
                              {CH12_SOAP_VS_DETERGENT.map((r) => (
                                <tr key={r.aspect} className={theme.cardStatic}>
                                  <td className="px-4 py-2.5 font-semibold">{r.aspect}</td>
                                  <td className={`px-4 py-2.5 ${theme.subtle}`}>{r.soap}</td>
                                  <td className={`px-4 py-2.5 ${theme.subtle}`}>{r.det}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>
  );
}
