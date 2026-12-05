import React, { useState } from 'react';
import { Droplets, ArrowUpDown, Layers } from 'lucide-react';

export default function Chapter5Visuals({ theme }) {
  const [depth, setDepth] = useState(10);
  const [liqDensity, setLiqDensity] = useState(1000);
  const [objDensity, setObjDensity] = useState(500);

  const [a1, setA1] = useState(1);
  const [a2, setA2] = useState(100);
  const [f1, setF1] = useState(10);

  const pressurePa = depth * liqDensity * 9.8;
  const pressureAtm = pressurePa / 101325;
  const floats = objDensity <= liqDensity;
  const submergedPct = floats ? ((objDensity / liqDensity) * 100).toFixed(1) : '100.0';

  const f2 = f1 * (a2 / a1);

  return (
    <div className="space-y-6">
      <div className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${theme.innerBox}`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-bold text-base sm:text-lg flex items-center gap-2 text-emerald-500">
            <Droplets className="w-5 h-5" /> তরলের চাপ (P = hρg) ও প্লবতা/ভাসন সিমুলেটর
          </h3>
          <span className={`px-3 py-1 rounded-full text-xs font-mono font-bold border ${theme.badge}`}>
            {floats ? `ভাসবে (${submergedPct}% নিমজ্জিত)` : 'ডুবে যাবে (100%)'}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className={`rounded-xl border p-3.5 ${theme.cardStatic}`}>
            <label className="text-xs font-semibold block mb-1">গভীরতা (h): {depth} m</label>
            <input type="range" min="1" max="100" step="1" value={depth} onChange={(e) => setDepth(Number(e.target.value))} className="w-full accent-emerald-500" />
          </div>
          <div className={`rounded-xl border p-3.5 ${theme.cardStatic}`}>
            <label className="text-xs font-semibold block mb-1">তরলের ঘনত্ব: {liqDensity} kg/m³</label>
            <div className="flex gap-1.5 mt-1 flex-wrap">
              {[
                { label: 'কেরোসিন (800)', val: 800 },
                { label: 'পানি (1000)', val: 1000 },
                { label: 'সমুদ্র (1030)', val: 1030 },
              ].map((opt) => (
                <button
                  key={opt.val}
                  type="button"
                  onClick={() => setLiqDensity(opt.val)}
                  className={`px-2 py-1 rounded text-[11px] border ${
                    liqDensity === opt.val ? 'bg-emerald-600 text-white border-emerald-600' : theme.innerBox
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
          <div className={`rounded-xl border p-3.5 ${theme.cardStatic}`}>
            <label className="text-xs font-semibold block mb-1">বস্তুর ঘনত্ব (ρ): {objDensity} kg/m³</label>
            <input type="range" min="200" max="2000" step="50" value={objDensity} onChange={(e) => setObjDensity(Number(e.target.value))} className="w-full accent-teal-500" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-center">
          <div className={`rounded-xl border p-3 ${theme.cardStatic}`}>
            <div className={`text-xs ${theme.muted}`}>তরলের ভেতর চাপ (P = hρg)</div>
            <div className="text-lg font-bold font-mono text-emerald-500">{pressurePa.toLocaleString()} Pa ({pressureAtm.toFixed(2)} atm)</div>
          </div>
          <div className={`rounded-xl border p-3 ${theme.cardStatic}`}>
            <div className={`text-xs ${theme.muted}`}>নিমজ্জিত অংশ (ρ / ρ_তরল)</div>
            <div className="text-lg font-bold font-mono text-teal-500">{submergedPct}%</div>
          </div>
        </div>
      </div>

      <div className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${theme.innerBox}`}>
        <h3 className="font-bold text-base sm:text-lg flex items-center gap-2 text-emerald-500">
          <ArrowUpDown className="w-5 h-5" /> প্যাসকেলের সূত্র ও হাইড্রোলিক প্রেস (F₂ = F₁ × A₂ / A₁)
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className={`rounded-xl border p-3.5 ${theme.cardStatic}`}>
            <label className="text-xs font-semibold block mb-1">ছোট পিস্টন (A₁): {a1} cm²</label>
            <input type="range" min="1" max="10" step="1" value={a1} onChange={(e) => setA1(Number(e.target.value))} className="w-full accent-emerald-500" />
          </div>
          <div className={`rounded-xl border p-3.5 ${theme.cardStatic}`}>
            <label className="text-xs font-semibold block mb-1">বড় পিস্টন (A₂): {a2} cm²</label>
            <input type="range" min="10" max="1000" step="10" value={a2} onChange={(e) => setA2(Number(e.target.value))} className="w-full accent-teal-500" />
          </div>
          <div className={`rounded-xl border p-3.5 ${theme.cardStatic}`}>
            <label className="text-xs font-semibold block mb-1">প্রযুক্ত বল (F₁): {f1} N</label>
            <input type="range" min="1" max="100" step="1" value={f1} onChange={(e) => setF1(Number(e.target.value))} className="w-full accent-emerald-500" />
          </div>
        </div>
        <div className={`rounded-xl border p-4 text-center font-mono text-sm ${theme.cardStatic}`}>
          প্রাপ্ত বল F₂ = {f1} × ({a2} / {a1}) = <span className="text-emerald-500 font-bold">{f2.toFixed(1)} N</span> ({(a2 / a1).toFixed(0)} গুণ বল বৃদ্ধি)
        </div>
      </div>

      <div className={`rounded-2xl border p-5 space-y-3 ${theme.innerBox}`}>
        <h3 className="font-bold text-sm sm:text-base flex items-center gap-2 text-emerald-500">
          <Layers className="w-4 h-4" /> পদার্থের ৪র্থ অবস্থা: প্লাজমা ও ইয়াংস মডুলাস (GPa)
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
          {[
            { name: 'রাবার', val: '0.01–0.1 GPa' },
            { name: 'হাড় / কাঠ', val: '9 / 10 GPa' },
            { name: 'লোহা', val: '200 GPa' },
            { name: 'হীরা', val: '1220 GPa' },
          ].map((item) => (
            <div key={item.name} className={`rounded-xl border p-3 ${theme.cardStatic}`}>
              <div className="font-bold text-xs text-emerald-500">{item.name}</div>
              <div className="text-xs font-mono mt-1">{item.val}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}