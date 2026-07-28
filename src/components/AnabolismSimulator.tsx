import React, { useState, useMemo } from 'react';
import { AnabolismState, LightSpectrum, PlantType } from '../types';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { Sun, CheckCircle2 } from 'lucide-react';

export const AnabolismSimulator: React.FC = () => {
  const [state, setState] = useState<AnabolismState>({
    lightIntensity: 500,
    spectrum: 'putih',
    co2Concentration: 400,
    temperature: 25,
    waterAvailability: 100,
    plantType: 'C3'
  });

  // Calculate Photosynthesis Rate (0 - 100%)
  const rateCalculations = useMemo(() => {
    const { lightIntensity, spectrum, co2Concentration, temperature, plantType } = state;

    // 1. Light Spectrum Efficiency Multiplier
    let spectrumEff = 1.0;
    if (spectrum === 'merah') spectrumEff = 1.25;
    else if (spectrum === 'biru') spectrumEff = 1.15;
    else if (spectrum === 'hijau') spectrumEff = 0.15;

    // 2. Light Saturation Curve
    const maxLight = plantType === 'C4' ? 800 : 500;
    const lightFactor = lightIntensity / (lightIntensity + maxLight * 0.3);

    // 3. CO2 Factor
    const maxCo2 = plantType === 'C4' ? 300 : 600;
    const co2Factor = co2Concentration / (co2Concentration + maxCo2 * 0.4);

    // 4. Temperature Factor
    let optTemp = 25;
    if (plantType === 'C4') optTemp = 35;
    else if (plantType === 'CAM') optTemp = 20;

    const tempDiff = Math.abs(temperature - optTemp);
    const tempFactor = Math.max(0, 1 - Math.pow(tempDiff / 20, 2));

    let rawRate = 100 * lightFactor * co2Factor * tempFactor * spectrumEff;

    if (plantType === 'kemosintesis') {
      rawRate = 60 * co2Factor * tempFactor;
    }

    const rate = Math.min(100, Math.max(0, Math.round(rawRate)));
    const bubbleSpeed = Math.max(0, Math.round(rate / 10));

    return {
      rate,
      bubbleSpeed,
      spectrumEff,
      lightFactor,
      co2Factor,
      tempFactor
    };
  }, [state]);

  // Chart Data: Rate vs Light Intensity
  const chartData = useMemo(() => {
    const data = [];
    const { spectrum, co2Concentration, temperature } = state;
    for (let lux = 0; lux <= 1000; lux += 100) {
      const spectrumEff = spectrum === 'hijau' ? 0.15 : spectrum === 'merah' ? 1.25 : 1.0;
      const lightFactor = lux / (lux + 300);
      const co2Factor = co2Concentration / (co2Concentration + 300);
      const tempFactor = Math.max(0, 1 - Math.pow(Math.abs(temperature - 25) / 20, 2));
      const r = Math.min(100, Math.round(100 * lightFactor * co2Factor * tempFactor * spectrumEff));
      data.push({ lux, rate: r });
    }
    return data;
  }, [state]);

  // Diagnosis
  const diagnosis = useMemo(() => {
    if (state.spectrum === 'hijau') {
      return {
        title: 'Cahaya Hijau Dipantulkan!',
        color: 'text-amber-300 bg-amber-950/80 border-amber-800',
        desc: 'Pigmen Klorofil memantulkan gelombang hijau (530 nm). Laju reaksi terang fotolisis air sangat terhambat karena foton hijau tidak diserap.'
      };
    }
    if (state.temperature >= 40) {
      return {
        title: 'Suhu Sangat Tinggi (Denaturasi Enzim RuBP Carboxylase)',
        color: 'text-rose-300 bg-rose-950/80 border-rose-800',
        desc: 'Enzim Rubisco pada stroma mengalami denaturasi. Stomata menutup rapat untuk mencegah transpirasi air, menghentikan fiksasi CO2.'
      };
    }
    if (rateCalculations.rate >= 75) {
      return {
        title: 'Fotosintesis Sangat Maksimal!',
        color: 'text-emerald-300 bg-emerald-950/80 border-emerald-800',
        desc: 'Fotolisis air pada tilakoid menghasilkan melimpah O2, ATP, dan NADPH untuk mendorong fiksasi CO2 pada Siklus Calvin.'
      };
    }
    return {
      title: 'Fotosintesis Berlangsung Moderat',
      color: 'text-indigo-300 bg-slate-900 border-indigo-500/40',
      desc: 'Tingkatkan intensitas cahaya atau konsentrasi CO2 untuk mengoptimalkan laju fiksasi karbon.'
    };
  }, [state, rateCalculations]);

  return (
    <div className="space-y-6">
      {/* Title Header */}
      <div className="bg-slate-900 p-6 rounded-xl border border-slate-700 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-emerald-400 text-xs font-semibold mb-1">
            <Sun className="w-4 h-4 text-emerald-400" />
            <span>Laboratorium Anabolisme & Ingenhousz Digital</span>
          </div>
          <h2 className="text-xl font-bold text-white tracking-tight">
            Simulasi Fotosintesis (Reaksi Terang & Gelap) & Kemosintesis
          </h2>
          <p className="text-xs text-slate-300 mt-1 max-w-2xl leading-relaxed">
            Uji variabel spektrum cahaya, intensitas, CO₂, dan tipe adaptasi tumbuhan (C3, C4, CAM).
          </p>
        </div>

        {/* Plant Type Selector */}
        <div className="flex bg-slate-950 p-1 rounded-lg border border-slate-800 shrink-0">
          {[
            { id: 'C3', label: 'Tumbuhan C3 (Padi)' },
            { id: 'C4', label: 'Tumbuhan C4 (Jagung)' },
            { id: 'CAM', label: 'CAM (Kaktus)' },
            { id: 'kemosintesis', label: 'Kemosintesis' }
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setState({ ...state, plantType: item.id as PlantType })}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all cursor-pointer ${
                state.plantType === item.id
                  ? 'bg-emerald-600 text-white shadow font-bold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Parameter Controls (5 cols) */}
        <div className="lg:col-span-5 bg-slate-900 p-5 rounded-xl border border-slate-800 space-y-5 shadow-lg">
          <span className="text-sm font-bold text-white block border-b border-slate-800 pb-3">
            Panel Parameter Eksperimen Uji Ingenhousz
          </span>

          {/* Light Spectrum Color Picker */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300">Warna Spektrum Cahaya (Panjang Gelombang):</label>
            <div className="grid grid-cols-4 gap-1.5">
              {[
                { id: 'putih', label: 'Putih (Full)', bg: 'bg-slate-200 text-slate-900' },
                { id: 'merah', label: 'Merah (680nm)', bg: 'bg-rose-600 text-white' },
                { id: 'biru', label: 'Biru (430nm)', bg: 'bg-blue-600 text-white' },
                { id: 'hijau', label: 'Hijau (530nm)', bg: 'bg-emerald-600 text-white' }
              ].map((spec) => (
                <button
                  key={spec.id}
                  onClick={() => setState({ ...state, spectrum: spec.id as LightSpectrum })}
                  className={`py-1.5 px-2 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${spec.bg} ${
                    state.spectrum === spec.id ? 'ring-2 ring-indigo-400 scale-105' : 'opacity-70 hover:opacity-100'
                  }`}
                >
                  {spec.label}
                </button>
              ))}
            </div>
          </div>

          {/* Light Intensity */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="text-slate-300 font-semibold">Intensitas Cahaya</span>
              <span className="font-mono font-bold text-amber-400">{state.lightIntensity} Lux</span>
            </div>
            <input
              type="range"
              min="0"
              max="1000"
              step="50"
              value={state.lightIntensity}
              onChange={(e) => setState({ ...state, lightIntensity: Number(e.target.value) })}
              className="w-full h-1.5 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-amber-500"
            />
          </div>

          {/* CO2 Concentration */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="text-slate-300 font-semibold">Konsentrasi CO₂ Terlarut</span>
              <span className="font-mono font-bold text-indigo-400">{state.co2Concentration} ppm</span>
            </div>
            <input
              type="range"
              min="0"
              max="1000"
              step="50"
              value={state.co2Concentration}
              onChange={(e) => setState({ ...state, co2Concentration: Number(e.target.value) })}
              className="w-full h-1.5 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-indigo-500"
            />
          </div>

          {/* Temperature */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="text-slate-300 font-semibold">Suhu Lingkungan Air</span>
              <span className="font-mono font-bold text-rose-400">{state.temperature} °C</span>
            </div>
            <input
              type="range"
              min="10"
              max="50"
              step="1"
              value={state.temperature}
              onChange={(e) => setState({ ...state, temperature: Number(e.target.value) })}
              className="w-full h-1.5 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-rose-500"
            />
          </div>

          {/* Summary Hero Metric */}
          <div className="bg-slate-950 p-4 rounded-xl border border-emerald-500/30 text-center space-y-1 shadow-inner">
            <span className="text-[11px] font-bold text-emerald-400 tracking-wider uppercase block">
              Laju Fotosintesis Akhir
            </span>
            <div className="text-3xl font-extrabold text-white font-mono">
              {rateCalculations.rate} %
            </div>
            <p className="text-[11px] text-emerald-300">
              Produksi Gelembung O₂: ~{rateCalculations.bubbleSpeed} gelembung/detik
            </p>
          </div>
        </div>

        {/* Right Column: Ingenhousz Beaker Simulator & Recharts (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Ingenhousz Beaker Visualizer */}
          <div className="bg-slate-900 p-5 rounded-xl border border-slate-800 shadow-xl space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-white">
                Visualisasi Simulasi Praktikum Uji Ingenhousz (Hydrilla verticillata)
              </span>
              <span className="text-[11px] font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/30 font-bold">
                Gelembung O₂: {rateCalculations.bubbleSpeed} /dtk
              </span>
            </div>

            {/* SVG Ingenhousz Beaker */}
            <div className="w-full h-56 bg-slate-950 rounded-lg border border-slate-800 relative overflow-hidden flex items-center justify-center">
              <svg className="w-full h-full" viewBox="0 0 400 220">
                {/* Water Body */}
                <rect x="100" y="40" width="200" height="160" fill="#0284c7" opacity="0.25" rx="8" />

                {/* Light Source Lamp Rays */}
                {state.lightIntensity > 0 && (
                  <g transform="translate(30, 20)">
                    <circle r="18" fill={state.spectrum === 'merah' ? '#e11d48' : state.spectrum === 'biru' ? '#2563eb' : state.spectrum === 'hijau' ? '#16a34a' : '#f59e0b'} opacity="0.8" />
                    <line x1="18" y1="10" x2="100" y2="60" stroke="#fef08a" strokeWidth="2" strokeDasharray="3,3" className="animate-pulse" />
                    <line x1="18" y1="20" x2="100" y2="100" stroke="#fef08a" strokeWidth="2" strokeDasharray="3,3" className="animate-pulse" />
                  </g>
                )}

                {/* Glass Inverted Test Tube & Funnel */}
                <path d="M 180,30 L 180,110 L 160,150 L 240,150 L 220,110 L 220,30 Z" fill="none" stroke="#94a3b8" strokeWidth="2" />
                {/* Gas Trapped in Top Test Tube */}
                <rect x="182" y="32" width="36" height="30" fill="#38bdf8" opacity="0.4" />
                <text x="200" y="50" fontSize="8" fill="#ffffff" fontWeight="bold" textAnchor="middle">Gas O₂</text>

                {/* Hydrilla Plant inside Funnel */}
                <g transform="translate(180, 140)">
                  <path d="M 20,0 C 10,-20 0,-40 20,-60 C 30,-30 20,-10 20,0" fill="#16a34a" />
                  <path d="M 20,0 C 30,-20 40,-40 20,-60" fill="#22c55e" />
                </g>

                {/* Rising Gas Bubbles */}
                {Array.from({ length: Math.min(10, rateCalculations.bubbleSpeed) }).map((_, i) => (
                  <circle
                    key={i}
                    cx={195 + (i % 3) * 5}
                    cy={120 - i * 9}
                    r={3 + (i % 2)}
                    fill="#38bdf8"
                    className="animate-bounce"
                    style={{ animationDuration: `${1 + (i % 2)}s` }}
                  />
                ))}
              </svg>
            </div>
          </div>

          {/* Recharts Curve: Rate vs Lux */}
          <div className="bg-slate-900 p-5 rounded-xl border border-slate-800 shadow-xl space-y-3">
            <span className="text-xs font-bold text-white block">
              Grafik Hubungan Laju Fotosintesis vs Intensitas Cahaya (Lux)
            </span>

            <div className="h-40 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData} margin={{ top: 10, right: 20, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="lux" stroke="#94a3b8" fontSize={10} unit=" lux" />
                  <YAxis stroke="#94a3b8" fontSize={10} domain={[0, 100]} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', fontSize: '11px', color: '#f8fafc' }}
                  />
                  <Line type="monotone" dataKey="rate" name="Laju Fotosintesis (%)" stroke="#10b981" strokeWidth={2.5} dot={{ r: 3 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Feedback Box */}
          <div className={`p-4 rounded-xl border ${diagnosis.color} flex items-start gap-3 shadow-md`}>
            <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 text-emerald-400" />
            <div>
              <h4 className="text-xs font-extrabold uppercase tracking-wider mb-0.5">
                {diagnosis.title}
              </h4>
              <p className="text-xs leading-relaxed opacity-95">
                {diagnosis.desc}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
