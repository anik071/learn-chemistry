import React, { useState } from 'react';
import { Zap, Shield, Triangle } from 'lucide-react';

const FORCES = [
  { name: 'মহাকর্ষ বল', strength: '১ (ভিত্তি)', range: 'অসীম', note: 'সবচেয়ে দুর্বল; গ্রহ-নক্ষত্র ধরে রাখে।' },
  { name: 'দুর্বল নিউক্লীয় বল', strength: '10²⁵ × মহাকর্ষ', range: '10⁻¹⁸ m', note: 'বিটা ক্ষয়ের জন্য দায়ী।' },
  { name: 'তড়িৎচৌম্বক বল', strength: '10³⁶ × মহাকর্ষ', range: 'অসীম', note: 'আহিত কণার আকর্ষণ-বিকর্ষণ।' },
  { name: 'সবল নিউক্লীয় বল', strength: '10³⁸ × মহাকর্ষ', range: '10⁻¹⁵ m', note: 'সবচেয়ে শক্তিশালী; নিউক্লিয়াস ধরে রাখে।' },
];

export default function Chapter3Visuals({ theme }) {
  const [m1, setM1] = useState(5000);
  const [u1, setU1] = useState(10);
  const [m2, setM2] = useState(1000);
  const [u2, setU2] = useState(-10);
  const [theta, setTheta] = useState(25);

  const v1 = ((m1 - m2) * u1 + 2 * m2 * u2) / (m1 + m2);
  const v2 = ((m2 - m1) * u2 + 2 * m1 * u1) / (m1 + m2);
  const pBefore = m1 * u1 + m2 * u2;
  const pAfter = m1 * v1 + m2 * v2;
  const muS = Math.tan((theta * Math.PI) / 180).toFixed(3);

  return (
    <div className="space-y-6">
      <div className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${theme.innerBox}`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-bold text-base sm:text-lg flex items-center gap-2 text-emerald-500">
            <Zap className="w-5 h-5" /> স্থিতিস্থাপক সংঘর্ষ ও ভরবেগের সংরক্ষণ সিমুলেটর
          </h3>
          <button
            type="button"
            onClick={() => { setM1(10000); setU1(10); setM2(500); setU2(-10); }}
            className={`px-3 py-1 rounded-lg text-xs font-semibold border ${theme.badge}`}
          >
            ট্রাক বনাম ছোট গাড়ি (v₂ ≈ 3u)
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div className={`rounded-xl border p-3 ${theme.cardStatic}`}>
            <label className="text-xs font-semibold block mb-1">ভর m₁: {m1} kg</label>
            <input type="range" min="100" max="10000" step="100" value={m1} onChange={(e) => setM1(Number(e.target.value))} className="w-full accent-emerald-500" />
          </div>
          <div className={`rounded-xl border p-3 ${theme.cardStatic}`}>
            <label className="text-xs font-semibold block mb-1">আদিবেগ u₁: {u1} m/s</label>
            <input type="range" min="-20" max="20" step="1" value={u1} onChange={(e) => setU1(Number(e.target.value))} className="w-full accent-emerald-500" />
          </div>
          <div className={`rounded-xl border p-3 ${theme.cardStatic}`}>
            <label className="text-xs font-semibold block mb-1">ভর m₂: {m2} kg</label>
            <input type="range" min="100" max="5000" step="100" value={m2} onChange={(e) => setM2(Number(e.target.value))} className="w-full accent-teal-500" />
          </div>
          <div className={`rounded-xl border p-3 ${theme.cardStatic}`}>
            <label className="text-xs font-semibold block mb-1">আদিবেগ u₂: {u2} m/s</label>
            <input type="range" min="-20" max="20" step="1" value={u2} onChange={(e) => setU2(Number(e.target.value))} className="w-full accent-teal-500" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center">
          <div className={`rounded-xl border p-3 ${theme.cardStatic}`}>
            <div className={`text-xs ${theme.muted}`}>সংঘর্ষের পর v₁</div>
            <div className="text-lg font-bold font-mono text-emerald-500">{v1.toFixed(2)} m/s</div>
          </div>
          <div className={`rounded-xl border p-3 ${theme.cardStatic}`}>
            <div className={`text-xs ${theme.muted}`}>সংঘর্ষের পর v₂</div>
            <div className="text-lg font-bold font-mono text-rose-500">{v2.toFixed(2)} m/s</div>
          </div>
          <div className={`rounded-xl border p-3 ${theme.cardStatic}`}>
            <div className={`text-xs ${theme.muted}`}>মোট ভরবেগ (আগে = পরে)</div>
            <div className="text-sm font-bold font-mono">{pBefore.toFixed(0)} = {pAfter.toFixed(0)} kg·m/s</div>
          </div>
        </div>
      </div>

      <div className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${theme.innerBox}`}>
        <h3 className="font-bold text-base sm:text-lg flex items-center gap-2 text-emerald-500">
          <Triangle className="w-5 h-5" /> নত তলে স্থিতি ঘর্ষণ গুণাঙ্ক (μₛ = tanθ, চিত্র ৩.১৮)
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
          <div className={`rounded-xl border p-4 ${theme.cardStatic}`}>
            <label className="text-xs font-semibold block mb-2">পিছলানো শুরু হওয়ার কোণ (θ): {theta}°</label>
            <input type="range" min="5" max="60" step="1" value={theta} onChange={(e) => setTheta(Number(e.target.value))} className="w-full accent-emerald-500" />
            <p className={`text-xs mt-2 ${theme.subtle}`}>
              স্থিতি ঘর্ষণ গুণাঙ্ক <span className="font-mono font-bold text-emerald-500">μₛ = tan({theta}°) = {muS}</span>
            </p>
          </div>
          <div className={`rounded-xl border p-3 flex justify-center ${theme.cardStatic}`}>
            <svg viewBox="0 0 220 110" className="w-full max-w-[220px] h-auto">
              <polygon points={`20,95 190,95 190,${95 - Math.min(75, theta * 1.2)}`} fill="#10b981" fillOpacity="0.18" stroke="#10b981" strokeWidth="2" />
              <text x="58" y="90" fontSize="11" fill="currentColor">{theta}°</text>
            </svg>
          </div>
        </div>
      </div>

      <div className={`rounded-2xl border p-5 sm:p-6 space-y-3 ${theme.innerBox}`}>
        <h3 className="font-bold text-base sm:text-lg flex items-center gap-2 text-emerald-500">
          <Shield className="w-5 h-5" /> প্রকৃতির ৪টি মৌলিক বল (Fundamental Forces)
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {FORCES.map((f) => (
            <div key={f.name} className={`rounded-xl border p-3.5 ${theme.cardStatic}`}>
              <div className="font-bold text-sm text-emerald-500">{f.name}</div>
              <div className="text-xs font-mono mt-0.5">আপেক্ষিক সবলতা: {f.strength} | পাল্লা: {f.range}</div>
              <p className={`text-xs mt-1 ${theme.subtle}`}>{f.note}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}