import React, { useState } from 'react';
import { Ruler, Calculator, Globe, Sparkles, Radio } from 'lucide-react';

const SI_UNITS = [
  { name: 'দৈর্ঘ্য (Length)', unit: 'মিটার (m)', constVal: 'c = 299,792,458 m/s' },
  { name: 'ভর (Mass)', unit: 'কিলোগ্রাম (kg)', constVal: 'h = 6.62607015×10⁻³⁴ Js' },
  { name: 'সময় (Time)', unit: 'সেকেন্ড (s)', constVal: 'ΔνCs = 9,192,631,770 Hz' },
  { name: 'তড়িৎ প্রবাহ (Current)', unit: 'অ্যাম্পিয়ার (A)', constVal: 'e = 1.602176634×10⁻¹⁹ C' },
  { name: 'তাপমাত্রা (Temp)', unit: 'কেলভিন (K)', constVal: 'kB = 1.380649×10⁻²³ J/K' },
  { name: 'পদার্থের পরিমাণ', unit: 'মোল (mol)', constVal: 'NA = 6.02214076×10²³ mol⁻¹' },
  { name: 'দীপন তীব্রতা', unit: 'ক্যান্ডেলা (cd)', constVal: 'Kcd = 683 lm/W' },
];

const PREFIXES = [
  { sym: 'E', name: 'এক্সা (Exa)', exp: 18 },
  { sym: 'P', name: 'পেটা (Peta)', exp: 15 },
  { sym: 'T', name: 'টেরা (Tera)', exp: 12 },
  { sym: 'G', name: 'গিগা (Giga)', exp: 9 },
  { sym: 'M', name: 'মেগা (Mega)', exp: 6 },
  { sym: 'k', name: 'কিলো (Kilo)', exp: 3 },
  { sym: 'm', name: 'মিলি (Milli)', exp: -3 },
  { sym: 'μ', name: 'মাইক্রো (Micro)', exp: -6 },
  { sym: 'n', name: 'ন্যানো (Nano)', exp: -9 },
  { sym: 'p', name: 'পিকো (Pico)', exp: -12 },
  { sym: 'f', name: 'ফেমটো (Femto)', exp: -15 },
  { sym: 'a', name: 'অ্যাটো (Atto)', exp: -18 },
];

export default function Chapter1Visuals({ theme }) {
  const [mainScale, setMainScale] = useState(1.0);
  const [vernierDiv, setVernierDiv] = useState(3);
  const [vc, setVc] = useState(0.01);
  const [sideLen, setSideLen] = useState(10);
  const [errPct, setErrPct] = useState(10);

  const totalReading = (mainScale + vernierDiv * vc).toFixed(3);
  const actualArea = sideLen * sideLen;
  const maxSide = sideLen * (1 + errPct / 100);
  const maxArea = maxSide * maxSide;
  const areaErrPct = (((maxArea - actualArea) / actualArea) * 100).toFixed(1);

  return (
    <div className="space-y-6">
      <div className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${theme.innerBox}`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-bold text-base sm:text-lg flex items-center gap-2 text-emerald-500">
            <Ruler className="w-5 h-5" /> ইন্টারেক্টিভ ভার্নিয়ার ক্যালিপার্স (Vernier Calipers)
          </h3>
          <span className={`px-3 py-1 rounded-full text-xs font-mono font-bold border ${theme.badge}`}>
            L = {totalReading} cm
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className={`rounded-xl border p-3.5 ${theme.cardStatic}`}>
            <label className="text-xs font-semibold block mb-1">প্রধান স্কেল পাঠ (M): {mainScale.toFixed(1)} cm</label>
            <input type="range" min="0" max="5" step="0.1" value={mainScale} onChange={(e) => setMainScale(parseFloat(e.target.value))} className="w-full accent-emerald-500" />
          </div>
          <div className={`rounded-xl border p-3.5 ${theme.cardStatic}`}>
            <label className="text-xs font-semibold block mb-1">ভার্নিয়ার সমপাতন (V): {vernierDiv}</label>
            <input type="range" min="0" max="9" step="1" value={vernierDiv} onChange={(e) => setVernierDiv(parseInt(e.target.value, 10))} className="w-full accent-teal-500" />
          </div>
          <div className={`rounded-xl border p-3.5 ${theme.cardStatic}`}>
            <label className="text-xs font-semibold block mb-1">ভার্নিয়ার ধ্রুবক (VC)</label>
            <div className="flex gap-2 mt-1">
              {[0.01, 0.005].map((val) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setVc(val)}
                  className={`px-3 py-1 rounded-lg text-xs font-mono border ${
                    vc === val ? 'bg-emerald-600 text-white border-emerald-600' : theme.innerBox
                  }`}
                >
                  {val} cm
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className={`rounded-xl border p-4 font-mono text-xs sm:text-sm ${theme.cardStatic}`}>
          পাঠ L = M + V × VC = {mainScale.toFixed(1)} + {vernierDiv} × {vc} = <span className="text-emerald-500 font-bold">{totalReading} cm</span> (চিত্র ১.০৬-এর উদাহরণ: M=1.0, V=3, VC=0.01 → 1.03 cm)
        </div>
      </div>

      <div className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${theme.innerBox}`}>
        <h3 className="font-bold text-base sm:text-lg flex items-center gap-2 text-emerald-500">
          <Calculator className="w-5 h-5" /> পরিমাপে ত্রুটির বিস্তার (বর্গক্ষেত্রের ক্ষেত্রফল)
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className={`rounded-xl border p-3.5 ${theme.cardStatic}`}>
            <label className="text-xs font-semibold block mb-1">বাহুর দৈর্ঘ্য (a): {sideLen} cm</label>
            <input type="range" min="5" max="30" step="1" value={sideLen} onChange={(e) => setSideLen(Number(e.target.value))} className="w-full accent-emerald-500" />
          </div>
          <div className={`rounded-xl border p-3.5 ${theme.cardStatic}`}>
            <label className="text-xs font-semibold block mb-1">দৈর্ঘ্যে শতকরা ত্রুটি: ±{errPct}%</label>
            <input type="range" min="1" max="20" step="1" value={errPct} onChange={(e) => setErrPct(Number(e.target.value))} className="w-full accent-rose-500" />
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center">
          <div className={`rounded-xl border p-3 ${theme.cardStatic}`}>
            <div className={`text-xs ${theme.muted}`}>প্রকৃত ক্ষেত্রফল</div>
            <div className="text-lg font-bold font-mono">{actualArea} cm²</div>
          </div>
          <div className={`rounded-xl border p-3 ${theme.cardStatic}`}>
            <div className={`text-xs ${theme.muted}`}>ত্রুটিসহ সর্বোচ্চ ক্ষেত্রফল</div>
            <div className="text-lg font-bold font-mono">{maxArea.toFixed(1)} cm²</div>
          </div>
          <div className={`rounded-xl border p-3 ${theme.cardStatic}`}>
            <div className={`text-xs ${theme.muted}`}>ক্ষেত্রফলে শতকরা ত্রুটি</div>
            <div className="text-lg font-bold font-mono text-rose-500">+{areaErrPct}%</div>
          </div>
        </div>
      </div>

      <div className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${theme.innerBox}`}>
        <h3 className="font-bold text-base sm:text-lg flex items-center gap-2 text-emerald-500">
          <Globe className="w-5 h-5" /> ৭টি মৌলিক রাশি, SI একক ও সংজ্ঞায়নকারী ধ্রুবক (সারণি ১.০১ ও ১.০৩)
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {SI_UNITS.map((u) => (
            <div key={u.unit} className={`rounded-xl border p-3.5 ${theme.cardStatic}`}>
              <div className="font-bold text-sm text-emerald-500">{u.name}</div>
              <div className="text-xs font-semibold mt-0.5">{u.unit}</div>
              <div className={`text-xs font-mono mt-1.5 ${theme.muted}`}>{u.constVal}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className={`rounded-2xl border p-5 space-y-3 ${theme.innerBox}`}>
          <h3 className="font-bold text-sm sm:text-base flex items-center gap-2 text-emerald-500">
            <Sparkles className="w-4 h-4" /> বৈজ্ঞানিক উপসর্গ (সারণি ১.০৫)
          </h3>
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
            {PREFIXES.map((p) => (
              <div key={p.sym} className={`rounded-lg border p-2 text-center ${theme.cardStatic}`}>
                <div className="font-bold text-sm text-teal-500">{p.sym}</div>
                <div className="text-[11px] font-mono">10^{p.exp}</div>
                <div className={`text-[10px] truncate ${theme.muted}`}>{p.name.split(' ')[0]}</div>
              </div>
            ))}
          </div>
        </div>

        <div className={`rounded-2xl border p-5 space-y-3 ${theme.innerBox}`}>
          <h3 className="font-bold text-sm sm:text-base flex items-center gap-2 text-emerald-500">
            <Radio className="w-4 h-4" /> স্যার জগদীশচন্দ্র বসু (১৮৫৮–১৯৩৭)
          </h3>
          <p className={`text-xs sm:text-sm leading-relaxed ${theme.subtle}`}>
            ১৮৯৫ সালে তিনি প্রথম তারবিহীন বেতার তরঙ্গ (প্রায় ৫ মিমি মাইক্রোওয়েভ) প্রেরণ করেন এবং অর্ধপরিবাহী জাংশন ডিটেক্টর উদ্ভাবন করেন। উদ্ভিদের সংবেদনশীলতা ও বৃদ্ধি পরিমাপের জন্য <strong>ক্রেস্কোগ্রাফ (Crescograph)</strong> তৈরি করেন এবং ১৯১৭ সালে <strong>বসু বিজ্ঞান মন্দির</strong> প্রতিষ্ঠা করেন।
          </p>
        </div>
      </div>
    </div>
  );
}