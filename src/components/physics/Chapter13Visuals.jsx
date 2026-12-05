import React, { useState } from 'react';
import { Radiation, Cpu } from 'lucide-react';

export default function Chapter13Visuals({ theme }) {
  const [initMass, setInitMass] = useState(1000);
  const [halfLife, setHalfLife] = useState(100);
  const [elapsed, setElapsed] = useState(200);

  const nHalfLives = elapsed / halfLife;
  const remaining = initMass * Math.pow(0.5, nHalfLives);

  return (
    <div className="space-y-6">
      <div className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${theme.innerBox}`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-bold text-base sm:text-lg flex items-center gap-2 text-emerald-500">
            <Radiation className="w-5 h-5" /> তেজস্ক্রিয় ক্ষয় ও অর্ধায়ু সিমুলেটর (Half-Life)
          </h3>
          <span className={`px-3 py-1 rounded-full text-xs font-mono font-bold border ${theme.badge}`}>
            অতিক্রান্ত অর্ধায়ু n = {nHalfLives.toFixed(1)}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className={`rounded-xl border p-3.5 ${theme.cardStatic}`}>
            <label className="text-xs font-semibold block mb-1">প্রাথমিক ভর (N₀): {initMass} g</label>
            <input type="range" min="100" max="2000" step="100" value={initMass} onChange={(e) => setInitMass(Number(e.target.value))} className="w-full accent-emerald-500" />
          </div>
          <div className={`rounded-xl border p-3.5 ${theme.cardStatic}`}>
            <label className="text-xs font-semibold block mb-1">অর্ধায়ু (T₁/₂): {halfLife} বছর</label>
            <input type="range" min="50" max="500" step="50" value={halfLife} onChange={(e) => setHalfLife(Number(e.target.value))} className="w-full accent-teal-500" />
          </div>
          <div className={`rounded-xl border p-3.5 ${theme.cardStatic}`}>
            <label className="text-xs font-semibold block mb-1">অতিক্রান্ত সময় (t): {elapsed} বছর</label>
            <input type="range" min="0" max="1000" step="50" value={elapsed} onChange={(e) => setElapsed(Number(e.target.value))} className="w-full accent-emerald-500" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-center">
          <div className={`rounded-xl border p-3 ${theme.cardStatic}`}>
            <div className={`text-xs ${theme.muted}`}>অবশিষ্ট মৌলের ভর</div>
            <div className="text-lg font-bold font-mono text-emerald-500">{remaining.toFixed(1)} g</div>
          </div>
          <div className={`rounded-xl border p-3 ${theme.cardStatic}`}>
            <div className={`text-xs ${theme.muted}`}>ক্ষয়প্রাপ্ত অংশ</div>
            <div className="text-lg font-bold font-mono text-rose-500">{(initMass - remaining).toFixed(1)} g</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className={`rounded-2xl border p-5 space-y-2.5 ${theme.innerBox}`}>
          <h4 className="font-bold text-sm sm:text-base flex items-center gap-2 text-emerald-500">
            <Radiation className="w-4 h-4" /> আলফা, বিটা ও গামা রশ্মির ভেদনক্ষমতা (চিত্র ১৩.০১)
          </h4>
          <div className="space-y-2 text-xs">
            <div className={`rounded-lg border p-2.5 ${theme.cardStatic}`}>
              <strong>আলফা (α):</strong> হিলিয়াম নিউক্লিয়াস (+২ চার্জ) → <span className="text-emerald-500">একটি কাগজ দিয়েই থামানো যায়</span>
            </div>
            <div className={`rounded-lg border p-2.5 ${theme.cardStatic}`}>
              <strong>বিটা (β):</strong> ইলেকট্রন (−১ চার্জ) → <span className="text-teal-500">৩–৫ mm অ্যালুমিনিয়াম পাত লাগে</span>
            </div>
            <div className={`rounded-lg border p-2.5 ${theme.cardStatic}`}>
              <strong>গামা (γ):</strong> তড়িৎচৌম্বক তরঙ্গ (০ চার্জ) → <span className="text-rose-500">৩–৫ cm পুরু সিসার পাত লাগে</span>
            </div>
          </div>
        </div>

        <div className={`rounded-2xl border p-5 space-y-2.5 ${theme.innerBox}`}>
          <h4 className="font-bold text-sm sm:text-base flex items-center gap-2 text-emerald-500">
            <Cpu className="w-4 h-4" /> সেমিকন্ডাক্টর (n-টাইপ ও p-টাইপ)
          </h4>
          <div className="space-y-2 text-xs">
            <div className={`rounded-lg border p-2.5 ${theme.cardStatic}`}>
              <strong>n-টাইপ:</strong> সিলিকনে (৪ ইলেকট্রন) <strong>ফসফরাস</strong> (৫ ইলেকট্রন) মেশালে বাড়তি মুক্ত ইলেকট্রন তৈরি হয়।
            </div>
            <div className={`rounded-lg border p-2.5 ${theme.cardStatic}`}>
              <strong>p-টাইপ:</strong> সিলিকনে <strong>বোরন</strong> (৩ ইলেকট্রন) মেশালে ধনাত্মক <strong>হোল (Hole)</strong> তৈরি হয়।
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}