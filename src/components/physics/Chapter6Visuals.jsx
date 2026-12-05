import React, { useState } from 'react';
import { Thermometer, Maximize2, Flame } from 'lucide-react';

export default function Chapter6Visuals({ theme }) {
  const [celsius, setCelsius] = useState(30);
  const [l1, setL1] = useState(10);
  const [deltaT, setDeltaT] = useState(100);
  const [alphaExp, setAlphaExp] = useState(16.7);

  const kelvin = celsius + 273.15;
  const fahrenheit = (celsius * 9) / 5 + 32;
  const deltaL = l1 * (alphaExp * 1e-6) * deltaT;
  const l2 = l1 + deltaL;

  return (
    <div className="space-y-6">
      <div className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${theme.innerBox}`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-bold text-base sm:text-lg flex items-center gap-2 text-emerald-500">
            <Thermometer className="w-5 h-5" /> তাপমাত্রা স্কেল রূপান্তর (°C ↔ K ↔ °F)
          </h3>
          <div className="flex flex-wrap gap-1.5">
            {[
              { label: 'পরম শূন্য (-273.15°C)', val: -273.15 },
              { label: '-40°C = -40°F', val: -40 },
              { label: 'ত্রৈধ বিন্দু (0.01°C)', val: 0.01 },
              { label: 'সুস্থ দেহ (36.89°C)', val: 36.89 },
            ].map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => setCelsius(p.val)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border ${theme.badge}`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <div className={`rounded-xl border p-3.5 ${theme.cardStatic}`}>
          <label className="text-xs font-semibold block mb-1">সেলসিয়াস তাপমাত্রা (T_C): {celsius.toFixed(2)} °C</label>
          <input type="range" min="-273.15" max="200" step="0.5" value={celsius} onChange={(e) => setCelsius(parseFloat(e.target.value))} className="w-full accent-emerald-500" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center">
          <div className={`rounded-xl border p-3 ${theme.cardStatic}`}>
            <div className={`text-xs ${theme.muted}`}>সেলসিয়াস (°C)</div>
            <div className="text-lg font-bold font-mono text-emerald-500">{celsius.toFixed(2)} °C</div>
          </div>
          <div className={`rounded-xl border p-3 ${theme.cardStatic}`}>
            <div className={`text-xs ${theme.muted}`}>কেলভিন (K)</div>
            <div className="text-lg font-bold font-mono text-teal-500">{kelvin.toFixed(2)} K</div>
          </div>
          <div className={`rounded-xl border p-3 ${theme.cardStatic}`}>
            <div className={`text-xs ${theme.muted}`}>ফারেনহাইট (°F)</div>
            <div className="text-lg font-bold font-mono">{fahrenheit.toFixed(2)} °F</div>
          </div>
        </div>
      </div>

      <div className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${theme.innerBox}`}>
        <h3 className="font-bold text-base sm:text-lg flex items-center gap-2 text-emerald-500">
          <Maximize2 className="w-5 h-5" /> কঠিন পদার্থের তাপীয় প্রসারণ (α, β = 2α, γ = 3α)
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className={`rounded-xl border p-3.5 ${theme.cardStatic}`}>
            <label className="text-xs font-semibold block mb-1">আদি দৈর্ঘ্য (L₁): {l1} m</label>
            <input type="range" min="1" max="50" step="1" value={l1} onChange={(e) => setL1(Number(e.target.value))} className="w-full accent-emerald-500" />
          </div>
          <div className={`rounded-xl border p-3.5 ${theme.cardStatic}`}>
            <label className="text-xs font-semibold block mb-1">তাপমাত্রা বৃদ্ধি (ΔT): {deltaT} K</label>
            <input type="range" min="10" max="200" step="5" value={deltaT} onChange={(e) => setDeltaT(Number(e.target.value))} className="w-full accent-teal-500" />
          </div>
          <div className={`rounded-xl border p-3.5 ${theme.cardStatic}`}>
            <label className="text-xs font-semibold block mb-1">দৈর্ঘ্য প্রসারণ সহগ α: {alphaExp}×10⁻⁶ K⁻¹</label>
            <div className="flex gap-1.5 mt-1">
              {[
                { name: 'তামা (16.7)', val: 16.7 },
                { name: 'সোনা (14)', val: 14 },
                { name: 'লোহা (11.5)', val: 11.5 },
              ].map((m) => (
                <button
                  key={m.name}
                  type="button"
                  onClick={() => setAlphaExp(m.val)}
                  className={`px-2 py-1 rounded text-[11px] border ${
                    alphaExp === m.val ? 'bg-emerald-600 text-white border-emerald-600' : theme.innerBox
                  }`}
                >
                  {m.name}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className={`rounded-xl border p-4 font-mono text-xs sm:text-sm text-center ${theme.cardStatic}`}>
          দৈর্ঘ্য বৃদ্ধি ΔL = <span className="text-emerald-500 font-bold">{(deltaL * 1000).toFixed(2)} mm</span> | নতুন দৈর্ঘ্য L₂ = <span className="text-teal-500 font-bold">{l2.toFixed(4)} m</span> | β = {(2 * alphaExp).toFixed(1)}×10⁻⁶, γ = {(3 * alphaExp).toFixed(1)}×10⁻⁶ K⁻¹
        </div>
      </div>

      <div className={`rounded-2xl border p-5 sm:p-6 space-y-3 ${theme.innerBox}`}>
        <h3 className="font-bold text-base sm:text-lg flex items-center gap-2 text-emerald-500">
          <Flame className="w-5 h-5" /> অবস্থার পরিবর্তন ও সুপ্ততাপ লেখচিত্র (চিত্র ৬.০৮)
        </h3>
        <div className={`rounded-xl border p-4 flex flex-col sm:flex-row items-center gap-4 ${theme.cardStatic}`}>
          <svg viewBox="0 0 300 130" className="w-full max-w-xs h-auto shrink-0">
            <line x1="30" y1="15" x2="30" y2="110" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.5" />
            <line x1="30" y1="110" x2="285" y2="110" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.5" />
            <polyline fill="none" stroke="#10b981" strokeWidth="2.5" points="35,105 70,85 125,85 185,35 245,35 275,18" />
            <text x="97" y="78" fontSize="9" fill="#14b8a6" textAnchor="middle">গলন (0°C)</text>
            <text x="215" y="28" fontSize="9" fill="#14b8a6" textAnchor="middle">স্ফুটন (100°C)</text>
            <text x="155" y="125" fontSize="9" fill="currentColor" textAnchor="middle">সময় (s)</text>
          </svg>
          <p className={`text-xs sm:text-sm leading-relaxed ${theme.subtle}`}>
            গলনাঙ্ক (0°C) এবং স্ফুটনাঙ্কে (100°C) তাপ প্রয়োগ করা সত্ত্বেও তাপমাত্রা বাড়ে না—এই সুপ্ততাপ কেবল পদার্থের অণুগুলোর মধ্যকার বন্ধন শিথিল করতে ব্যয় হয়।
          </p>
        </div>
      </div>
    </div>
  );
}