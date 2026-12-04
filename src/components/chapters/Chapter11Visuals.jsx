import React, { useState } from 'react';

import { CH11_FRACTIONS, CH11_HOMOLOGOUS, CH11_POLYMERS, CH11_THEORY_SECTIONS, CH11_MCQS, CH11_CQS, CH11_SHORT_QS } from '../../data/chapters/chapter11.js';

export default function Chapter11Visuals({ theme }) {
  const [nC, setNC] = useState(2);
const PREFIX_BN = ['', 'মিথ', 'ইথ', 'প্রোপ', 'বিউট', 'পেন্ট', 'হেক্স', 'হেপ্ট', 'অক্ট', 'নন', 'ডেক'];
const PREFIX_EN = ['', 'Meth', 'Eth', 'Prop', 'But', 'Pent', 'Hex', 'Hept', 'Oct', 'Non', 'Dec'];
const subN = (num) => String(num).replace(/\d/g, (d) => '₀₁₂₃₄₅₆₇₈₉'[d]);
  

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
                      <div className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${theme.innerBox}`}>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <h2 className="text-base sm:text-lg font-bold">লাইভ সমগোত্রীয় শ্রেণি ও নামকরণ (n = 1 – 10, পৃষ্ঠা ২৭০)</h2>
                          <p className={`text-xs sm:text-sm ${theme.muted}`}>কার্বন সংখ্যা (n) পরিবর্তন করে অ্যালকেন, অ্যালকিন, অ্যালকাইন ও অ্যালকোহলের সংকেত দেখো।</p>
                        </div>
                        <span className={`px-3 py-1 rounded-lg text-sm font-bold border ${theme.badge}`}>কার্বন সংখ্যা n = {nC}</span>
                      </div>
                      <input type="range" min="1" max="10" value={nC} onChange={(e) => setNC(Number(e.target.value))} className="w-full accent-emerald-600" />
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs sm:text-sm">
                        <div className={`rounded-xl border p-3.5 ${theme.cardStatic}`}>
                          <div className="text-teal-500 font-bold text-xs">অ্যালকেন (CₙH₂ₙ₊₂)</div>
                          <div className="font-mono font-bold text-base text-emerald-500 mt-1">C{nC === 1 ? '' : subN(nC)}H{subN(2 * nC + 2)}</div>
                          <div className="mt-1">{PREFIX_BN[nC]}েন ({PREFIX_EN[nC]}ane)</div>
                        </div>
                        <div className={`rounded-xl border p-3.5 ${theme.cardStatic}`}>
                          <div className="text-teal-500 font-bold text-xs">অ্যালকিন (CₙH₂ₙ)</div>
                          <div className="font-mono font-bold text-base text-emerald-500 mt-1">{nC === 1 ? 'n ≥ 2 প্রয়োজন' : `C${subN(nC)}H${subN(2 * nC)}`}</div>
                          <div className="mt-1">{nC === 1 ? '—' : `${PREFIX_BN[nC]}িন (${PREFIX_EN[nC]}ene)`}</div>
                        </div>
                        <div className={`rounded-xl border p-3.5 ${theme.cardStatic}`}>
                          <div className="text-teal-500 font-bold text-xs">অ্যালকাইন (CₙH₂ₙ₋₂)</div>
                          <div className="font-mono font-bold text-base text-emerald-500 mt-1">{nC === 1 ? 'n ≥ 2 প্রয়োজন' : `C${subN(nC)}H${subN(2 * nC - 2)}`}</div>
                          <div className="mt-1">{nC === 1 ? '—' : `${PREFIX_BN[nC]}াইন (${PREFIX_EN[nC]}yne)`}</div>
                        </div>
                        <div className={`rounded-xl border p-3.5 ${theme.cardStatic}`}>
                          <div className="text-teal-500 font-bold text-xs">অ্যালকোহল (CₙH₂ₙ₊₁OH)</div>
                          <div className="font-mono font-bold text-base text-emerald-500 mt-1">C{nC === 1 ? '' : subN(nC)}H{subN(2 * nC + 1)}OH</div>
                          <div className="mt-1">{PREFIX_BN[nC]}ানল ({PREFIX_EN[nC]}anol)</div>
                        </div>
                      </div>
                    </div>
                    </div>
  );
}
