import React, { useState } from 'react';
import { Zap, BatteryCharging, Leaf, Flame } from 'lucide-react';

export default function Chapter4Visuals({ theme }) {
  const [mass, setMass] = useState(10);
  const [vel, setVel] = useState(10);
  const [kSpring, setKSpring] = useState(100000);

  const [motorPower, setMotorPower] = useState(1000);
  const [liftMass, setLiftMass] = useState(10);
  const [liftHeight, setLiftHeight] = useState(10);
  const [liftTime, setLiftTime] = useState(15);

  const ke = 0.5 * mass * vel * vel;
  const maxH = (vel * vel) / (2 * 9.8);
  const springX = Math.sqrt((2 * ke) / kSpring);

  const usefulWork = liftMass * 9.8 * liftHeight;
  const inputEnergy = motorPower * liftTime;
  const loss = Math.max(0, inputEnergy - usefulWork);
  const efficiency = inputEnergy > 0 ? Math.min(100, (usefulWork / inputEnergy) * 100) : 0;

  return (
    <div className="space-y-6">
      <div className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${theme.innerBox}`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-bold text-base sm:text-lg flex items-center gap-2 text-emerald-500">
            <Zap className="w-5 h-5" /> গতিশক্তি, বিভবশক্তি ও স্প্রিং সংকোচন সিমুলেটর
          </h3>
          <span className={`px-3 py-1 rounded-full text-xs font-mono font-bold border ${theme.badge}`}>
            T = {ke.toFixed(0)} J
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className={`rounded-xl border p-3.5 ${theme.cardStatic}`}>
            <label className="text-xs font-semibold block mb-1">ভর (m): {mass} kg</label>
            <input type="range" min="1" max="50" step="1" value={mass} onChange={(e) => setMass(Number(e.target.value))} className="w-full accent-emerald-500" />
          </div>
          <div className={`rounded-xl border p-3.5 ${theme.cardStatic}`}>
            <label className="text-xs font-semibold block mb-1">বেগ (v): {vel} m/s</label>
            <input type="range" min="1" max="100" step="1" value={vel} onChange={(e) => setVel(Number(e.target.value))} className="w-full accent-teal-500" />
          </div>
          <div className={`rounded-xl border p-3.5 ${theme.cardStatic}`}>
            <label className="text-xs font-semibold block mb-1">স্প্রিং ধ্রুবক (k): {kSpring.toLocaleString()} J/m²</label>
            <input type="range" min="10000" max="200000" step="10000" value={kSpring} onChange={(e) => setKSpring(Number(e.target.value))} className="w-full accent-emerald-500" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center">
          <div className={`rounded-xl border p-3 ${theme.cardStatic}`}>
            <div className={`text-xs ${theme.muted}`}>গতিশক্তি (½mv²)</div>
            <div className="text-lg font-bold font-mono text-emerald-500">{ke.toLocaleString()} J</div>
          </div>
          <div className={`rounded-xl border p-3 ${theme.cardStatic}`}>
            <div className={`text-xs ${theme.muted}`}>ওপরে নিক্ষেপে সর্বোচ্চ উচ্চতা</div>
            <div className="text-lg font-bold font-mono text-teal-500">{maxH.toFixed(2)} m</div>
          </div>
          <div className={`rounded-xl border p-3 ${theme.cardStatic}`}>
            <div className={`text-xs ${theme.muted}`}>স্প্রিং সংকোচন (x)</div>
            <div className="text-lg font-bold font-mono">{springX.toFixed(3)} m</div>
          </div>
        </div>
      </div>

      <div className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${theme.innerBox}`}>
        <h3 className="font-bold text-base sm:text-lg flex items-center gap-2 text-emerald-500">
          <BatteryCharging className="w-5 h-5" /> মোটরের ক্ষমতা ও কর্মদক্ষতা ক্যালকুলেটর (η)
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div className={`rounded-xl border p-3 ${theme.cardStatic}`}>
            <label className="text-xs font-semibold block mb-1">ক্ষমতা (P): {motorPower} W</label>
            <input type="range" min="200" max="3000" step="100" value={motorPower} onChange={(e) => setMotorPower(Number(e.target.value))} className="w-full accent-emerald-500" />
          </div>
          <div className={`rounded-xl border p-3 ${theme.cardStatic}`}>
            <label className="text-xs font-semibold block mb-1">ভর (m): {liftMass} kg</label>
            <input type="range" min="5" max="100" step="5" value={liftMass} onChange={(e) => setLiftMass(Number(e.target.value))} className="w-full accent-teal-500" />
          </div>
          <div className={`rounded-xl border p-3 ${theme.cardStatic}`}>
            <label className="text-xs font-semibold block mb-1">উচ্চতা (h): {liftHeight} m</label>
            <input type="range" min="2" max="50" step="1" value={liftHeight} onChange={(e) => setLiftHeight(Number(e.target.value))} className="w-full accent-emerald-500" />
          </div>
          <div className={`rounded-xl border p-3 ${theme.cardStatic}`}>
            <label className="text-xs font-semibold block mb-1">সময় (t): {liftTime} s</label>
            <input type="range" min="5" max="60" step="1" value={liftTime} onChange={(e) => setLiftTime(Number(e.target.value))} className="w-full accent-teal-500" />
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center">
          <div className={`rounded-xl border p-3 ${theme.cardStatic}`}>
            <div className={`text-xs ${theme.muted}`}>কার্যকর কাজ / প্রদত্ত শক্তি</div>
            <div className="text-sm font-bold font-mono">{usefulWork.toFixed(0)} J / {inputEnergy.toLocaleString()} J</div>
          </div>
          <div className={`rounded-xl border p-3 ${theme.cardStatic}`}>
            <div className={`text-xs ${theme.muted}`}>শক্তির অপচয়</div>
            <div className="text-lg font-bold font-mono text-rose-500">{loss.toFixed(0)} J</div>
          </div>
          <div className={`rounded-xl border p-3 ${theme.cardStatic}`}>
            <div className={`text-xs ${theme.muted}`}>কর্মদক্ষতা (η)</div>
            <div className="text-lg font-bold font-mono text-emerald-500">{efficiency.toFixed(1)}%</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className={`rounded-2xl border p-5 space-y-2.5 ${theme.innerBox}`}>
          <h4 className="font-bold text-sm sm:text-base flex items-center gap-2 text-rose-500">
            <Flame className="w-4 h-4" /> অনবায়নযোগ্য শক্তি (Non-Renewable)
          </h4>
          <p className={`text-xs sm:text-sm leading-relaxed ${theme.subtle}`}>
            তেল, প্রাকৃতিক গ্যাস (মিথেন CH₄), কয়লা ও নিউক্লীয় জ্বালানি (²³⁵U)। ব্যবহার করলে ফুরিয়ে যায় এবং ফসিল জ্বালানি CO₂ নিঃসরণ করে বৈশ্বিক উষ্ণতা বাড়ায়।
          </p>
        </div>
        <div className={`rounded-2xl border p-5 space-y-2.5 ${theme.innerBox}`}>
          <h4 className="font-bold text-sm sm:text-base flex items-center gap-2 text-emerald-500">
            <Leaf className="w-4 h-4" /> নবায়নযোগ্য শক্তি (Renewable)
          </h4>
          <p className={`text-xs sm:text-sm leading-relaxed ${theme.subtle}`}>
            জলবিদ্যুৎ, বায়োমাস, সৌরশক্তি (~১০০০ MW/km²), বায়ুশক্তি, বায়োফুয়েল ও ভূতাপীয় শক্তি (Geothermal)। পরিবেশবান্ধব ও অফুরন্ত।
          </p>
        </div>
      </div>
    </div>
  );
}