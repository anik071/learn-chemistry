import React, { useState } from 'react';
import { Sparkles, Glasses } from 'lucide-react';

export default function Chapter9Visuals({ theme }) {
  const [n1, setN1] = useState(1.52);
  const [n2, setN2] = useState(1.0);
  const [theta1, setTheta1] = useState(30);
  const [powerD, setPowerD] = useState(2.5);

  const sinTheta2 = (n1 / n2) * Math.sin((theta1 * Math.PI) / 180);
  const isTIR = sinTheta2 > 1;
  const theta2 = isTIR ? null : (Math.asin(sinTheta2) * 180) / Math.PI;
  const hasCritical = n1 > n2;
  const criticalAngle = hasCritical ? (Math.asin(n2 / n1) * 180) / Math.PI : null;
  const focalM = powerD !== 0 ? 1 / powerD : Infinity;

  return (
    <div className="space-y-6">
      <div className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${theme.innerBox}`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-bold text-base sm:text-lg flex items-center gap-2 text-emerald-500">
            <Sparkles className="w-5 h-5" /> স্নেলের সূত্র ও পূর্ণ অভ্যন্তরীণ প্রতিফলন (n₁sinθ₁ = n₂sinθ₂)
          </h3>
          <span className={`px-3 py-1 rounded-full text-xs font-mono font-bold border ${isTIR ? 'bg-rose-500/15 text-rose-500 border-rose-500/30' : theme.badge}`}>
            {isTIR ? 'পূর্ণ অভ্যন্তরীণ প্রতিফলন (TIR)!' : `প্রতিসরণ কোণ θ₂ = ${theta2.toFixed(1)}°`}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className={`rounded-xl border p-3.5 ${theme.cardStatic}`}>
            <label className="text-xs font-semibold block mb-1">১ম মাধ্যম (n₁): {n1}</label>
            <div className="flex gap-1.5 flex-wrap mt-1">
              {[
                { label: 'বাতাস (1.0)', val: 1.0 },
                { label: 'পানি (1.33)', val: 1.33 },
                { label: 'কাচ (1.52)', val: 1.52 },
                { label: 'হীরা (2.42)', val: 2.42 },
              ].map((m) => (
                <button
                  key={m.label}
                  type="button"
                  onClick={() => setN1(m.val)}
                  className={`px-2 py-1 rounded text-[11px] border ${
                    n1 === m.val ? 'bg-emerald-600 text-white border-emerald-600' : theme.innerBox
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>
          <div className={`rounded-xl border p-3.5 ${theme.cardStatic}`}>
            <label className="text-xs font-semibold block mb-1">২য় মাধ্যম (n₂): {n2}</label>
            <div className="flex gap-1.5 flex-wrap mt-1">
              {[
                { label: 'বাতাস (1.0)', val: 1.0 },
                { label: 'পানি (1.33)', val: 1.33 },
                { label: 'কাচ (1.52)', val: 1.52 },
              ].map((m) => (
                <button
                  key={m.label}
                  type="button"
                  onClick={() => setN2(m.val)}
                  className={`px-2 py-1 rounded text-[11px] border ${
                    n2 === m.val ? 'bg-teal-600 text-white border-teal-600' : theme.innerBox
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>
          <div className={`rounded-xl border p-3.5 ${theme.cardStatic}`}>
            <label className="text-xs font-semibold block mb-1">আপতন কোণ (θ₁): {theta1}°</label>
            <input type="range" min="0" max="85" step="1" value={theta1} onChange={(e) => setTheta1(Number(e.target.value))} className="w-full accent-emerald-500" />
          </div>
        </div>

        <div className={`rounded-xl border p-4 text-center font-mono text-xs sm:text-sm ${theme.cardStatic}`}>
          {hasCritical
            ? `সংকট কোণ θ_c = ${criticalAngle.toFixed(1)}° | আলোর বেগ v₁ = ${(3e8 / n1 / 1e8).toFixed(2)}×10⁸ m/s`
            : `হালকা থেকে ঘন মাধ্যমে প্রবেশ করছে (সংকট কোণ নেই) | v₂ = ${(3e8 / n2 / 1e8).toFixed(2)}×10⁸ m/s`}
        </div>
      </div>

      <div className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${theme.innerBox}`}>
        <h3 className="font-bold text-base sm:text-lg flex items-center gap-2 text-emerald-500">
          <Glasses className="w-5 h-5" /> লেন্সের ক্ষমতা ক্যালকুলেটর (P = 1/f)
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
          <div className={`rounded-xl border p-3.5 ${theme.cardStatic}`}>
            <label className="text-xs font-semibold block mb-1">লেন্সের ক্ষমতা (P): {powerD > 0 ? `+${powerD}` : powerD} D</label>
            <input type="range" min="-5" max="5" step="0.5" value={powerD} onChange={(e) => setPowerD(parseFloat(e.target.value))} className="w-full accent-emerald-500" />
          </div>
          <div className={`rounded-xl border p-3.5 text-center font-mono ${theme.cardStatic}`}>
            <div className={`text-xs ${theme.muted}`}>ফোকাস দূরত্ব (f) ও লেন্সের ধরন</div>
            <div className="text-base font-bold text-emerald-500">
              {powerD === 0 ? 'সমতল কাচ (f = ∞)' : `f = ${focalM.toFixed(2)} m (${powerD > 0 ? 'উত্তল লেন্স' : 'অবতল লেন্স'})`}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}