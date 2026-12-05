import React, { useState } from 'react';
import { Eye, Sun, Sparkles } from 'lucide-react';

export default function Chapter8Visuals({ theme }) {
  const [mirrorType, setMirrorType] = useState('concave');
  const [fMag, setFMag] = useState(20);
  const [u, setU] = useState(30);
  const [personH, setPersonH] = useState(1.5);

  const f = mirrorType === 'concave' ? fMag : -fMag;
  const isAtFocus = mirrorType === 'concave' && u === fMag;
  const v = isAtFocus ? Infinity : (u * f) / (u - f);
  const m = isAtFocus ? Infinity : -v / u;

  return (
    <div className="space-y-6">
      <div className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${theme.innerBox}`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-bold text-base sm:text-lg flex items-center gap-2 text-emerald-500">
            <Eye className="w-5 h-5" /> গোলীয় দর্পণ ও প্রতিবিম্ব সিমুলেটর (1/u + 1/v = 1/f)
          </h3>
          <div className="flex gap-2">
            {[
              { id: 'concave', label: 'অবতল দর্পণ' },
              { id: 'convex', label: 'উত্তল দর্পণ' },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setMirrorType(t.id)}
                className={`px-3 py-1 rounded-lg text-xs font-semibold border ${
                  mirrorType === t.id ? 'bg-emerald-600 text-white border-emerald-600' : theme.cardStatic
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className={`rounded-xl border p-3.5 ${theme.cardStatic}`}>
            <label className="text-xs font-semibold block mb-1">ফোকাস দূরত্ব |f|: {fMag} cm (r = {2 * fMag} cm)</label>
            <input type="range" min="10" max="50" step="5" value={fMag} onChange={(e) => setFMag(Number(e.target.value))} className="w-full accent-emerald-500" />
          </div>
          <div className={`rounded-xl border p-3.5 ${theme.cardStatic}`}>
            <label className="text-xs font-semibold block mb-1">বস্তুর দূরত্ব (u): {u} cm</label>
            <input type="range" min="5" max="100" step="5" value={u} onChange={(e) => setU(Number(e.target.value))} className="w-full accent-teal-500" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center">
          <div className={`rounded-xl border p-3 ${theme.cardStatic}`}>
            <div className={`text-xs ${theme.muted}`}>প্রতিবিম্বের দূরত্ব (v)</div>
            <div className="text-lg font-bold font-mono text-emerald-500">
              {isAtFocus ? '∞ (অসীম)' : `${v.toFixed(1)} cm`}
            </div>
          </div>
          <div className={`rounded-xl border p-3 ${theme.cardStatic}`}>
            <div className={`text-xs ${theme.muted}`}>বিবর্ধন |m|</div>
            <div className="text-lg font-bold font-mono text-teal-500">
              {isAtFocus ? '∞' : `${Math.abs(m).toFixed(2)}×`}
            </div>
          </div>
          <div className={`rounded-xl border p-3 ${theme.cardStatic}`}>
            <div className={`text-xs ${theme.muted}`}>প্রকৃতি</div>
            <div className="text-sm font-bold">
              {isAtFocus ? 'কোনো প্রতিবিম্ব নেই' : v > 0 ? 'বাস্তব ও উল্টো' : 'অবাস্তব ও সোজা'}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className={`rounded-2xl border p-5 space-y-3 ${theme.innerBox}`}>
          <h4 className="font-bold text-sm sm:text-base flex items-center gap-2 text-emerald-500">
            <Sparkles className="w-4 h-4" /> পূর্ণদৈর্ঘ্য প্রতিবিম্বের জন্য সমতল আয়না (চিত্র ৮.১২)
          </h4>
          <div className={`rounded-xl border p-3 ${theme.cardStatic}`}>
            <label className="text-xs font-semibold block mb-1">ব্যক্তির উচ্চতা: {personH.toFixed(2)} m</label>
            <input type="range" min="1.0" max="2.2" step="0.1" value={personH} onChange={(e) => setPersonH(parseFloat(e.target.value))} className="w-full accent-emerald-500" />
          </div>
          <div className={`rounded-xl border p-3 text-center font-mono text-xs sm:text-sm ${theme.cardStatic}`}>
            ন্যূনতম আয়নার দৈর্ঘ্য = L/2 = <span className="text-emerald-500 font-bold">{(personH / 2).toFixed(2)} m</span>
          </div>
        </div>

        <div className={`rounded-2xl border p-5 space-y-3 ${theme.innerBox}`}>
          <h4 className="font-bold text-sm sm:text-base flex items-center gap-2 text-emerald-500">
            <Sun className="w-4 h-4" /> দৃশ্যমান আলোর বর্ণালি (400 nm – 700 nm)
          </h4>
          <div className="h-6 rounded-lg bg-gradient-to-r from-violet-600 via-green-500 to-red-600" />
          <div className="flex justify-between text-[11px] font-mono">
            <span>বেগুনি (400 nm)</span>
            <span>সবুজ (550 nm)</span>
            <span>লাল (700 nm)</span>
          </div>
          <p className={`text-xs ${theme.subtle}`}>
            ৪০০ nm-এর কম: UV, X-ray, Gamma | ৭০০ nm-এর বেশি: IR, Microwave, Radio
          </p>
        </div>
      </div>
    </div>
  );
}