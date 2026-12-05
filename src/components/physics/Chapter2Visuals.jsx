import React, { useState } from 'react';
import { Gauge, TrendingUp, Compass } from 'lucide-react';

const MOTION_TYPES = [
  { name: 'সরলরৈখিক গতি', en: 'Linear Motion', ex: 'সোজা রাস্তায় গাড়ির গতি বা মুক্তভাবে পড়ন্ত বস্তু।' },
  { name: 'ঘূর্ণন গতি', en: 'Circular Motion', ex: 'বৈদ্যুতিক পাখা বা ঘড়ির কাঁটার গতি।' },
  { name: 'চলন গতি', en: 'Translational Motion', ex: 'বাক্স সোজা ঠেলে নিলে প্রতিটি কণা একই সময়ে সমান দূরত্ব যায়।' },
  { name: 'পর্যাবৃত্ত গতি', en: 'Periodic Motion', ex: 'সূর্যের চারদিকে পৃথিবীর গতি বা হৃদস্পন্দন।' },
  { name: 'সরল স্পন্দন গতি', en: 'Simple Harmonic Motion', ex: 'দোলকের গতি বা স্প্রিং-এর কম্পন।' },
];

export default function Chapter2Visuals({ theme }) {
  const [u, setU] = useState(10);
  const [a, setA] = useState(2);
  const [t, setT] = useState(5);
  const [tableSet, setTableSet] = useState(1);

  const v = u + a * t;
  const s = u * t + 0.5 * a * t * t;
  const vAvg = (u + v) / 2;

  const dataSet1 = [
    { t: 0, d: 0 }, { t: 1, d: 1 }, { t: 2, d: 4 },
    { t: 3, d: 9 }, { t: 4, d: 16 }, { t: 5, d: 25 },
  ];
  const dataSet2 = [
    { t: 0, d: 0 }, { t: 2, d: 6 }, { t: 4, d: 24 },
    { t: 6, d: 54 }, { t: 8, d: 96 }, { t: 10, d: 150 },
  ];
  const activeData = tableSet === 1 ? dataSet1 : dataSet2;
  const maxT = tableSet === 1 ? 5 : 10;
  const maxD = tableSet === 1 ? 25 : 150;

  const polyPoints = activeData
    .map((pt) => `${35 + (pt.t / maxT) * 240},${145 - (pt.d / maxD) * 120}`)
    .join(' ');

  return (
    <div className="space-y-6">
      <div className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${theme.innerBox}`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-bold text-base sm:text-lg flex items-center gap-2 text-emerald-500">
            <Gauge className="w-5 h-5" /> গতির সমীকরণ ক্যালকুলেটর (v = u + at, s = ut + ½at²)
          </h3>
          <button
            type="button"
            onClick={() => { setU(0); setA(9.8); setT(3); }}
            className={`px-3 py-1 rounded-lg text-xs font-semibold border ${theme.badge}`}
          >
            মুক্ত পতন (g = 9.8 m/s²)
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className={`rounded-xl border p-3.5 ${theme.cardStatic}`}>
            <label className="text-xs font-semibold block mb-1">আদিবেগ (u): {u} m/s</label>
            <input type="range" min="0" max="50" step="1" value={u} onChange={(e) => setU(Number(e.target.value))} className="w-full accent-emerald-500" />
          </div>
          <div className={`rounded-xl border p-3.5 ${theme.cardStatic}`}>
            <label className="text-xs font-semibold block mb-1">ত্বরণ (a): {a} m/s²</label>
            <input type="range" min="-10" max="20" step="0.2" value={a} onChange={(e) => setA(Number(e.target.value))} className="w-full accent-teal-500" />
          </div>
          <div className={`rounded-xl border p-3.5 ${theme.cardStatic}`}>
            <label className="text-xs font-semibold block mb-1">সময় (t): {t} s</label>
            <input type="range" min="1" max="20" step="1" value={t} onChange={(e) => setT(Number(e.target.value))} className="w-full accent-emerald-500" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center">
          <div className={`rounded-xl border p-3 ${theme.cardStatic}`}>
            <div className={`text-xs ${theme.muted}`}>শেষ বেগ (v)</div>
            <div className="text-lg font-bold font-mono text-emerald-500">{v.toFixed(2)} m/s</div>
          </div>
          <div className={`rounded-xl border p-3 ${theme.cardStatic}`}>
            <div className={`text-xs ${theme.muted}`}>অতিক্রান্ত দূরত্ব (s)</div>
            <div className="text-lg font-bold font-mono text-teal-500">{s.toFixed(2)} m</div>
          </div>
          <div className={`rounded-xl border p-3 ${theme.cardStatic}`}>
            <div className={`text-xs ${theme.muted}`}>গড় বেগ (V)</div>
            <div className="text-lg font-bold font-mono">{vAvg.toFixed(2)} m/s</div>
          </div>
        </div>
      </div>

      <div className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${theme.innerBox}`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-bold text-base sm:text-lg flex items-center gap-2 text-emerald-500">
            <TrendingUp className="w-5 h-5" /> সময়-দূরত্ব লেখচিত্র (সারণি ২.০১ ও চিত্র ২.০৯)
          </h3>
          <div className="flex gap-2">
            {[1, 2].map((num) => (
              <button
                key={num}
                type="button"
                onClick={() => setTableSet(num)}
                className={`px-3 py-1 rounded-lg text-xs font-semibold border ${
                  tableSet === num ? 'bg-emerald-600 text-white border-emerald-600' : theme.cardStatic
                }`}
              >
                সেট {num} (a = {num === 1 ? '2' : '3'} m/s²)
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
          <div className={`rounded-xl border p-3 flex justify-center ${theme.cardStatic}`}>
            <svg viewBox="0 0 300 170" className="w-full max-w-xs h-auto">
              <line x1="35" y1="20" x2="35" y2="145" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.5" />
              <line x1="35" y1="145" x2="285" y2="145" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.5" />
              <polyline fill="none" stroke="#10b981" strokeWidth="2.5" points={polyPoints} />
              {activeData.map((pt) => {
                const x = 35 + (pt.t / maxT) * 240;
                const y = 145 - (pt.d / maxD) * 120;
                return <circle key={pt.t} cx={x} cy={y} r="3.5" fill="#14b8a6" />;
              })}
              <text x="150" y="164" fontSize="10" fill="currentColor" textAnchor="middle">সময় t (s)</text>
              <text x="12" y="85" fontSize="10" fill="currentColor" transform="rotate(-90 12 85)" textAnchor="middle">দূরত্ব d (m)</text>
            </svg>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {activeData.map((pt) => (
              <div key={pt.t} className={`rounded-lg border p-2.5 text-center ${theme.cardStatic}`}>
                <div className={`text-[11px] ${theme.muted}`}>t = {pt.t} s</div>
                <div className="font-mono font-bold text-sm text-emerald-500">{pt.d} m</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className={`rounded-2xl border p-5 sm:p-6 space-y-3 ${theme.innerBox}`}>
        <h3 className="font-bold text-base sm:text-lg flex items-center gap-2 text-emerald-500">
          <Compass className="w-5 h-5" /> গতির ৫টি প্রকারভেদ (Types of Motion)
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {MOTION_TYPES.map((m) => (
            <div key={m.name} className={`rounded-xl border p-3.5 ${theme.cardStatic}`}>
              <div className="font-bold text-sm text-emerald-500">{m.name}</div>
              <div className={`text-xs font-medium ${theme.muted}`}>{m.en}</div>
              <p className={`text-xs mt-1.5 leading-relaxed ${theme.subtle}`}>{m.ex}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}