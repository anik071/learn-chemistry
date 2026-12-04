import React, { useState } from 'react';

import { CH8_BOND_ENERGIES, CH8_CELL_COMPARE, CH8_THEORY_SECTIONS, CH8_MCQS, CH8_CQS, CH8_SHORT_QS } from '../../data/chapters/chapter8.js';

export default function Chapter8Visuals({ theme }) {
  

  return (
    <div className="space-y-8">
                      <div className={`rounded-2xl border p-5 sm:p-6 space-y-3 ${theme.innerBox}`}>
                        <h2 className="text-base sm:text-lg font-bold">টেবিল ৮.০১: বন্ধন শক্তি (kJ/mol) ও ΔH হিসাব (পৃষ্ঠা ১৭৫)</h2>
                        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-2.5">
                          {CH8_BOND_ENERGIES.map((b) => (
                            <div key={b.bond} className={`rounded-xl border p-3 text-center ${theme.cardStatic}`}>
                              <div className="font-mono font-bold text-sm text-emerald-500">{b.bond}</div>
                              <div className="text-xs font-semibold mt-0.5">{b.val} kJ/mol</div>
                            </div>
                          ))}
                        </div>
                        <div className={`rounded-xl border p-3.5 text-xs sm:text-sm font-mono ${theme.cardStatic}`}>
                          উদাহরণ: CH₄ + Cl₂ → CH₃Cl + HCl | ΔH = B₁(414 + 244) - B₂(326 + 431) = 658 - 757 = -99 kJ/mol (তাপোৎপাদী)
                        </div>
                      </div>

                      <div className={`rounded-2xl border p-5 sm:p-6 space-y-3 ${theme.innerBox}`}>
                        <h2 className="text-base sm:text-lg font-bold">টেবিল ৮.০৩: তড়িৎ বিশ্লেষ্য কোষ ও গ্যালভানিক কোষের পার্থক্য (পৃষ্ঠা ১৯২)</h2>
                        <div className={`overflow-x-auto rounded-xl border ${theme.borderSubtle}`}>
                          <table className="w-full text-left text-xs sm:text-sm">
                            <thead className={theme.tableHead}>
                              <tr>
                                <th className="px-4 py-2.5">বিষয়</th>
                                <th className="px-4 py-2.5">তড়িৎ বিশ্লেষ্য কোষ</th>
                                <th className="px-4 py-2.5">গ্যালভানিক কোষ</th>
                              </tr>
                            </thead>
                            <tbody className={`divide-y ${theme.borderSubtle}`}>
                              {CH8_CELL_COMPARE.map((r) => (
                                <tr key={r.aspect} className={theme.cardStatic}>
                                  <td className="px-4 py-2.5 font-semibold">{r.aspect}</td>
                                  <td className={`px-4 py-2.5 ${theme.subtle}`}>{r.electrolytic}</td>
                                  <td className={`px-4 py-2.5 ${theme.subtle}`}>{r.galvanic}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>
  );
}
