import React, { useState } from 'react';
import { Zap, Battery } from 'lucide-react';

export default function Chapter10Visuals({ theme }) {
  const [q1, setQ1] = useState(5);
  const [q2, setQ2] = useState(-3);
  const [dist, setDist] = useState(1.0);

  const [capUf, setCapUf] = useState(20);
  const [volt, setVolt] = useState(10);

  const k = 9e9;
  const force = (k * (q1 * 1e-6) * (q2 * 1e-6)) / (dist * dist);
  const eField = (k * Math.abs(q1 * 1e-6)) / (dist * dist);
  const potential = (k * (q1 * 1e-6)) / dist;
  const capEnergyMj = 0.5 * (capUf * 1e-6) * volt * volt * 1000;

  return (
    <div className="space-y-6">
      <div className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${theme.innerBox}`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-bold text-base sm:text-lg flex items-center gap-2 text-emerald-500">
            <Zap className="w-5 h-5" /> কুলম্বের সূত্র, তড়িৎ ক্ষেত্র ও বিভব সিমুলেটর
          </h3>
          <span className={`px-3 py-1 rounded-full text-xs font-mono font-bold border ${theme.badge}`}>
            {force < 0 ? 'আকর্ষণ বল' : force > 0 ? 'বিকর্ষণ বল' : 'বল শূন্য'}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className={`rounded-xl border p-3.5 ${theme.cardStatic}`}>
            <label className="text-xs font-semibold block mb-1">আধান q₁: {q1} μC</label>
            <input type="range" min="-10" max="10" step="1" value={q1} onChange={(e) => setQ1(Number(e.target.value))} className="w-full accent-emerald-500" />
          </div>
          <div className={`rounded-xl border p-3.5 ${theme.cardStatic}`}>
            <label className="text-xs font-semibold block mb-1">আধান q₂: {q2} μC</label>
            <input type="range" min="-10" max="10" step="1" value={q2} onChange={(e) => setQ2(Number(e.target.value))} className="w-full accent-teal-500" />
          </div>
          <div className={`rounded-xl border p-3.5 ${theme.cardStatic}`}>
            <label className="text-xs font-semibold block mb-1">দূরত্ব (r): {dist.toFixed(1)} m</label>
            <input type="range" min="0.2" max="5" step="0.2" value={dist} onChange={(e) => setDist(parseFloat(e.target.value))} className="w-full accent-emerald-500" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center">
          <div className={`rounded-xl border p-3 ${theme.cardStatic}`}>
            <div className={`text-xs ${theme.muted}`}>বৈদ্যুতিক বল (F)</div>
            <div className="text-lg font-bold font-mono text-emerald-500">{force.toFixed(3)} N</div>
          </div>
          <div className={`rounded-xl border p-3 ${theme.cardStatic}`}>
            <div className={`text-xs ${theme.muted}`}>q₁-এর তড়িৎ ক্ষেত্র (E)</div>
            <div className="text-lg font-bold font-mono text-teal-500">{eField.toFixed(0)} N/C</div>
          </div>
          <div className={`rounded-xl border p-3 ${theme.cardStatic}`}>
            <div className={`text-xs ${theme.muted}`}>q₁-এর বিভব (V)</div>
            <div className="text-lg font-bold font-mono">{(potential / 1000).toFixed(1)} kV</div>
          </div>
        </div>
      </div>

      <div className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${theme.innerBox}`}>
        <h3 className="font-bold text-base sm:text-lg flex items-center gap-2 text-emerald-500">
          <Battery className="w-5 h-5" /> ধারকে সঞ্চিত শক্তি (E = ½CV²)
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className={`rounded-xl border p-3.5 ${theme.cardStatic}`}>
            <label className="text-xs font-semibold block mb-1">ধারকত্ব (C): {capUf} μF</label>
            <input type="range" min="5" max="100" step="5" value={capUf} onChange={(e) => setCapUf(Number(e.target.value))} className="w-full accent-emerald-500" />
          </div>
          <div className={`rounded-xl border p-3.5 ${theme.cardStatic}`}>
            <label className="text-xs font-semibold block mb-1">বিভব পার্থক্য (V): {volt} V</label>
            <input type="range" min="5" max="50" step="5" value={volt} onChange={(e) => setVolt(Number(e.target.value))} className="w-full accent-teal-500" />
          </div>
        </div>
        <div className={`rounded-xl border p-4 text-center font-mono text-sm ${theme.cardStatic}`}>
          সঞ্চিত শক্তি = <span className="text-emerald-500 font-bold">{capEnergyMj.toFixed(2)} mJ</span> | সঞ্চিত আধান Q = {(capUf * volt).toLocaleString()} μC
        </div>
      </div>
    </div>
  );
}