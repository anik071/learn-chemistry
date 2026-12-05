import React, { useState } from 'react';
import { Radio, Volume2, Activity } from 'lucide-react';

const MEDIA_SPEEDS = [
  { medium: 'বাতাস (Air)', speed: '330 m/s' },
  { medium: 'হাইড্রোজেন', speed: '1,284 m/s' },
  { medium: 'পারদ', speed: '1,450 m/s' },
  { medium: 'পানি', speed: '1,493 m/s' },
  { medium: 'লোহা', speed: '5,130 m/s' },
  { medium: 'হীরা', speed: '12,000 m/s' },
];

export default function Chapter7Visuals({ theme }) {
  const [freq, setFreq] = useState(1000);
  const [tempC, setTempC] = useState(30);
  const [distance, setDistance] = useState(18);
  const [pendLen, setPendLen] = useState(1.0);

  const soundSpeed = 330 * Math.sqrt((tempC + 273) / 273);
  const wavelength = soundSpeed / freq;
  const echoTime = (2 * distance) / soundSpeed;
  const canHearEcho = echoTime >= 0.1;
  const minEchoDist = (soundSpeed * 0.1) / 2;
  const pendulumT = 2 * Math.PI * Math.sqrt(pendLen / 9.8);

  return (
    <div className="space-y-6">
      <div className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${theme.innerBox}`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-bold text-base sm:text-lg flex items-center gap-2 text-emerald-500">
            <Radio className="w-5 h-5" /> তরঙ্গ ও প্রতিধ্বনি সিমুলেটর (v = fλ, t = 2d/v)
          </h3>
          <span className={`px-3 py-1 rounded-full text-xs font-mono font-bold border ${canHearEcho ? theme.badge : theme.comingBadge}`}>
            {canHearEcho ? 'প্রতিধ্বনি শোনা যাবে (t ≥ 0.1 s)' : 'প্রতিধ্বনি শোনা যাবে না'}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className={`rounded-xl border p-3.5 ${theme.cardStatic}`}>
            <label className="text-xs font-semibold block mb-1">কম্পাঙ্ক (f): {freq} Hz</label>
            <input type="range" min="20" max="5000" step="20" value={freq} onChange={(e) => setFreq(Number(e.target.value))} className="w-full accent-emerald-500" />
          </div>
          <div className={`rounded-xl border p-3.5 ${theme.cardStatic}`}>
            <label className="text-xs font-semibold block mb-1">বায়ুর তাপমাত্রা: {tempC} °C</label>
            <input type="range" min="0" max="45" step="1" value={tempC} onChange={(e) => setTempC(Number(e.target.value))} className="w-full accent-teal-500" />
          </div>
          <div className={`rounded-xl border p-3.5 ${theme.cardStatic}`}>
            <label className="text-xs font-semibold block mb-1">প্রতিফলকের দূরত্ব (d): {distance} m</label>
            <input type="range" min="5" max="60" step="1" value={distance} onChange={(e) => setDistance(Number(e.target.value))} className="w-full accent-emerald-500" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center">
          <div className={`rounded-xl border p-3 ${theme.cardStatic}`}>
            <div className={`text-xs ${theme.muted}`}>শব্দের বেগ (v ∝ √T)</div>
            <div className="text-lg font-bold font-mono text-emerald-500">{soundSpeed.toFixed(1)} m/s</div>
          </div>
          <div className={`rounded-xl border p-3 ${theme.cardStatic}`}>
            <div className={`text-xs ${theme.muted}`}>তরঙ্গদৈর্ঘ্য (λ = v/f)</div>
            <div className="text-lg font-bold font-mono text-teal-500">{wavelength.toFixed(3)} m</div>
          </div>
          <div className={`rounded-xl border p-3 ${theme.cardStatic}`}>
            <div className={`text-xs ${theme.muted}`}>প্রতিধ্বনির সময় (ন্যূনতম {minEchoDist.toFixed(1)} m)</div>
            <div className="text-lg font-bold font-mono">{echoTime.toFixed(3)} s</div>
          </div>
        </div>
      </div>

      <div className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${theme.innerBox}`}>
        <h3 className="font-bold text-base sm:text-lg flex items-center gap-2 text-emerald-500">
          <Activity className="w-5 h-5" /> সরল দোলকের দোলনকাল ক্যালকুলেটর (T = 2π√(l/g))
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
          <div className={`rounded-xl border p-3.5 ${theme.cardStatic}`}>
            <label className="text-xs font-semibold block mb-1">সুতোর দৈর্ঘ্য (l): {pendLen.toFixed(2)} m</label>
            <input type="range" min="0.25" max="4" step="0.05" value={pendLen} onChange={(e) => setPendLen(parseFloat(e.target.value))} className="w-full accent-emerald-500" />
          </div>
          <div className={`rounded-xl border p-3.5 text-center font-mono ${theme.cardStatic}`}>
            <div className={`text-xs ${theme.muted}`}>দোলনকাল (T) ও কম্পাঙ্ক (f)</div>
            <div className="text-base font-bold text-emerald-500">T = {pendulumT.toFixed(2)} s | f = {(1 / pendulumT).toFixed(2)} Hz</div>
          </div>
        </div>
      </div>

      <div className={`rounded-2xl border p-5 space-y-3 ${theme.innerBox}`}>
        <h3 className="font-bold text-sm sm:text-base flex items-center gap-2 text-emerald-500">
          <Volume2 className="w-4 h-4" /> বিভিন্ন মাধ্যমে শব্দের বেগ (টেবিল ৭.০১) ও শ্রাব্যতা (20 Hz–20 kHz)
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 text-center">
          {MEDIA_SPEEDS.map((m) => (
            <div key={m.medium} className={`rounded-xl border p-3 ${theme.cardStatic}`}>
              <div className="font-bold text-xs text-emerald-500">{m.medium}</div>
              <div className="text-xs font-mono mt-1">{m.speed}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}