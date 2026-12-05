import React, { useState } from 'react';
import { Cpu, Receipt } from 'lucide-react';

export default function Chapter11Visuals({ theme }) {
  const [connType, setConnType] = useState('series');
  const [r1, setR1] = useState(3);
  const [r2, setR2] = useState(6);
  const [vSup, setVSup] = useState(6);

  const [watt, setWatt] = useState(60);
  const [hours, setHours] = useState(5);
  const [rate, setRate] = useState(10);

  const rEq = connType === 'series' ? r1 + r2 : (r1 * r2) / (r1 + r2);
  const current = vSup / rEq;
  const power = vSup * current;

  const monthlyUnits = (watt * hours * 30) / 1000;
  const monthlyCost = monthlyUnits * rate;

  return (
    <div className="space-y-6">
      <div className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${theme.innerBox}`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-bold text-base sm:text-lg flex items-center gap-2 text-emerald-500">
            <Cpu className="w-5 h-5" /> ও’মের সূত্র, শ্রেণি ও সমান্তরাল বর্তনী সিমুলেটর
          </h3>
          <div className="flex gap-2">
            {[
              { id: 'series', label: 'শ্রেণি সংযোগ' },
              { id: 'parallel', label: 'সমান্তরাল সংযোগ' },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setConnType(t.id)}
                className={`px-3 py-1 rounded-lg text-xs font-semibold border ${
                  connType === t.id ? 'bg-emerald-600 text-white border-emerald-600' : theme.cardStatic
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className={`rounded-xl border p-3.5 ${theme.cardStatic}`}>
            <label className="text-xs font-semibold block mb-1">রোধ R₁: {r1} Ω</label>
            <input type="range" min="1" max="20" step="1" value={r1} onChange={(e) => setR1(Number(e.target.value))} className="w-full accent-emerald-500" />
          </div>
          <div className={`rounded-xl border p-3.5 ${theme.cardStatic}`}>
            <label className="text-xs font-semibold block mb-1">রোধ R₂: {r2} Ω</label>
            <input type="range" min="1" max="20" step="1" value={r2} onChange={(e) => setR2(Number(e.target.value))} className="w-full accent-teal-500" />
          </div>
          <div className={`rounded-xl border p-3.5 ${theme.cardStatic}`}>
            <label className="text-xs font-semibold block mb-1">ভোল্টেজ (V): {vSup} V</label>
            <input type="range" min="1" max="24" step="1" value={vSup} onChange={(e) => setVSup(Number(e.target.value))} className="w-full accent-emerald-500" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center">
          <div className={`rounded-xl border p-3 ${theme.cardStatic}`}>
            <div className={`text-xs ${theme.muted}`}>তুল্য রোধ (R)</div>
            <div className="text-lg font-bold font-mono text-emerald-500">{rEq.toFixed(2)} Ω</div>
          </div>
          <div className={`rounded-xl border p-3 ${theme.cardStatic}`}>
            <div className={`text-xs ${theme.muted}`}>মোট তড়িৎ প্রবাহ (I = V/R)</div>
            <div className="text-lg font-bold font-mono text-teal-500">{current.toFixed(2)} A</div>
          </div>
          <div className={`rounded-xl border p-3 ${theme.cardStatic}`}>
            <div className={`text-xs ${theme.muted}`}>ক্ষমতা (P = VI)</div>
            <div className="text-lg font-bold font-mono">{power.toFixed(2)} W</div>
          </div>
        </div>
      </div>

      <div className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${theme.innerBox}`}>
        <h3 className="font-bold text-base sm:text-lg flex items-center gap-2 text-emerald-500">
          <Receipt className="w-5 h-5" /> মাসিক বিদ্যুৎ বিল ক্যালকুলেটর (৩০ দিন)
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className={`rounded-xl border p-3.5 ${theme.cardStatic}`}>
            <label className="text-xs font-semibold block mb-1">ক্ষমতা (P): {watt} W</label>
            <input type="range" min="10" max="500" step="10" value={watt} onChange={(e) => setWatt(Number(e.target.value))} className="w-full accent-emerald-500" />
          </div>
          <div className={`rounded-xl border p-3.5 ${theme.cardStatic}`}>
            <label className="text-xs font-semibold block mb-1">দৈনিক ব্যবহার: {hours} ঘণ্টা</label>
            <input type="range" min="1" max="24" step="1" value={hours} onChange={(e) => setHours(Number(e.target.value))} className="w-full accent-teal-500" />
          </div>
          <div className={`rounded-xl border p-3.5 ${theme.cardStatic}`}>
            <label className="text-xs font-semibold block mb-1">প্রতি ইউনিট মূল্য: {rate} টাকা</label>
            <input type="range" min="3" max="15" step="0.5" value={rate} onChange={(e) => setRate(parseFloat(e.target.value))} className="w-full accent-emerald-500" />
          </div>
        </div>
        <div className={`rounded-xl border p-4 text-center font-mono text-sm ${theme.cardStatic}`}>
          মাসিক ব্যয়িত শক্তি = <span className="text-emerald-500 font-bold">{monthlyUnits.toFixed(2)} ইউনিট (kWh)</span> | মোট বিল = <span className="text-teal-500 font-bold">{monthlyCost.toFixed(1)} টাকা</span>
        </div>
      </div>
    </div>
  );
}