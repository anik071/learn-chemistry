import React, { useState } from 'react';
import { RefreshCw, Magnet } from 'lucide-react';

export default function Chapter12Visuals({ theme }) {
  const [vp, setVp] = useState(240);
  const [np, setNp] = useState(100);
  const [ns, setNs] = useState(50);
  const [ip, setIp] = useState(1.0);

  const vs = (ns / np) * vp;
  const is = (np / ns) * ip;
  const isStepUp = ns > np;

  return (
    <div className="space-y-6">
      <div className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${theme.innerBox}`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-bold text-base sm:text-lg flex items-center gap-2 text-emerald-500">
            <RefreshCw className="w-5 h-5" /> ট্রান্সফরমার সিমুলেটর (V_S / V_P = n_S / n_P)
          </h3>
          <span className={`px-3 py-1 rounded-full text-xs font-mono font-bold border ${theme.badge}`}>
            {np === ns ? 'আইসোলেশন (1:1)' : isStepUp ? 'স্টেপ-আপ ট্রান্সফরমার' : 'স্টেপ-ডাউন ট্রান্সফরমার'}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div className={`rounded-xl border p-3 ${theme.cardStatic}`}>
            <label className="text-xs font-semibold block mb-1">প্রাইমারি ভোল্টেজ V_P: {vp} V AC</label>
            <input type="range" min="12" max="440" step="12" value={vp} onChange={(e) => setVp(Number(e.target.value))} className="w-full accent-emerald-500" />
          </div>
          <div className={`rounded-xl border p-3 ${theme.cardStatic}`}>
            <label className="text-xs font-semibold block mb-1">প্রাইমারি পাক n_P: {np}</label>
            <input type="range" min="50" max="1000" step="50" value={np} onChange={(e) => setNp(Number(e.target.value))} className="w-full accent-teal-500" />
          </div>
          <div className={`rounded-xl border p-3 ${theme.cardStatic}`}>
            <label className="text-xs font-semibold block mb-1">সেকেন্ডারি পাক n_S: {ns}</label>
            <input type="range" min="50" max="1000" step="50" value={ns} onChange={(e) => setNs(Number(e.target.value))} className="w-full accent-emerald-500" />
          </div>
          <div className={`rounded-xl border p-3 ${theme.cardStatic}`}>
            <label className="text-xs font-semibold block mb-1">প্রাইমারি প্রবাহ I_P: {ip.toFixed(1)} A</label>
            <input type="range" min="0.5" max="10" step="0.5" value={ip} onChange={(e) => setIp(parseFloat(e.target.value))} className="w-full accent-teal-500" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center">
          <div className={`rounded-xl border p-3 ${theme.cardStatic}`}>
            <div className={`text-xs ${theme.muted}`}>সেকেন্ডারি ভোল্টেজ (V_S)</div>
            <div className="text-lg font-bold font-mono text-emerald-500">{vs.toFixed(1)} V AC</div>
          </div>
          <div className={`rounded-xl border p-3 ${theme.cardStatic}`}>
            <div className={`text-xs ${theme.muted}`}>সেকেন্ডারি প্রবাহ (I_S)</div>
            <div className="text-lg font-bold font-mono text-teal-500">{is.toFixed(2)} A</div>
          </div>
          <div className={`rounded-xl border p-3 ${theme.cardStatic}`}>
            <div className={`text-xs ${theme.muted}`}>ক্ষমতা (V_P I_P = V_S I_S)</div>
            <div className="text-lg font-bold font-mono">{(vp * ip).toFixed(0)} W</div>
          </div>
        </div>
      </div>

      <div className={`rounded-2xl border p-5 space-y-2 ${theme.innerBox}`}>
        <h4 className="font-bold text-sm sm:text-base flex items-center gap-2 text-emerald-500">
          <Magnet className="w-4 h-4" /> ডানহাতি নিয়ম, ডিসি মোটর ও জেনারেটর
        </h4>
        <p className={`text-xs sm:text-sm leading-relaxed ${theme.subtle}`}>
          তারের মধ্য দিয়ে বিদ্যুৎ প্রবাহিত হলে চারপাশে বৃত্তাকার চৌম্বক ক্ষেত্র তৈরি হয়। ডিসি মোটর বৈদ্যুতিক শক্তিকে যান্ত্রিক শক্তিতে (কমিউটেটরের সাহায্যে) এবং জেনারেটর তড়িৎচৌম্বক আবেশের মাধ্যমে যান্ত্রিক শক্তিকে বৈদ্যুতিক শক্তিতে রূপান্তর করে। ট্রান্সফরমার কেবল AC ভোল্টেজে কাজ করে।
        </p>
      </div>
    </div>
  );
}