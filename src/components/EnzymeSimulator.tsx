import React, { useState, useMemo } from 'react';
import { EnzymeState, EnzymeType, InhibitorType } from '../types';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { Zap, AlertTriangle, CheckCircle2, RotateCcw, Sliders, Activity } from 'lucide-react';

export const EnzymeSimulator: React.FC = () => {
  const [state, setState] = useState<EnzymeState>({
    type: 'katalase',
    temperature: 37,
    ph: 7.0,
    substrateConc: 50,
    enzymeConc: 50,
    inhibitorType: 'none',
    inhibitorConc: 0,
    model: 'lock-key'
  });

  // Enzyme Preset Parameters
  const presets: Record<EnzymeType, { name: string; optTemp: number; optPh: number; substrateName: string; productName: string; desc: string }> = {
    katalase: {
      name: 'Enzim Katalase (Sel Hati / Peroksisom)',
      optTemp: 37,
      optPh: 7.0,
      substrateName: 'Hidrogen Peroksida (H₂O₂)',
      productName: 'Air (H₂O) + Gelembung Oksigen (O₂)',
      desc: 'Menetralkan racun metobolisme H2O2 menjadi air dan oksigen.'
    },
    pepsin: {
      name: 'Enzim Pepsin (Lambung)',
      optTemp: 37,
      optPh: 2.0,
      substrateName: 'Protein Polipeptida',
      productName: 'Pepton & Peptida Pendek',
      desc: 'Bekerja efektif pada suasana sangat asam di lambung.'
    },
    amilase: {
      name: 'Enzim Amilase / Ptialin (Air Liur / Mulut)',
      optTemp: 37,
      optPh: 6.8,
      substrateName: 'Amilum / Starch',
      productName: 'Maltosa & Glukosa',
      desc: 'Mencerna karbohidrat kompleks pada suasana mendekati netral.'
    },
    tripsin: {
      name: 'Enzim Tripsin (Pankreas / Usus Halus)',
      optTemp: 37,
      optPh: 8.0,
      substrateName: 'Pepton & Protein',
      productName: 'Asam Amino',
      desc: 'Aktif mendegradasi protein pada suasana sedikit basa di usus halus.'
    }
  };

  const currentPreset = presets[state.type];

  // Mathematical Calculation of Kinetics
  const kinetics = useMemo(() => {
    const { optTemp, optPh } = currentPreset;
    const { temperature, ph, substrateConc, enzymeConc, inhibitorType, inhibitorConc } = state;

    // 1. Temperature Factor
    let tempFactor = 0;
    if (temperature < optTemp) {
      tempFactor = Math.pow(1.8, (temperature - optTemp) / 10);
    } else {
      const diff = temperature - optTemp;
      tempFactor = Math.max(0, 1 - Math.pow(diff / 20, 2));
    }

    // 2. pH Factor
    const phDiff = ph - optPh;
    const phFactor = Math.max(0, Math.exp(-0.8 * phDiff * phDiff));

    // 3. Denaturation check
    const isDenatured = temperature >= 55 || ph <= Math.max(0.5, optPh - 3.5) || ph >= Math.min(14, optPh + 3.5);

    // 4. Michaelis-Menten Kinetics
    const Vmax = (enzymeConc / 50) * 100 * (isDenatured ? 0 : tempFactor * phFactor);
    const Km = 20;
    const Ki = 15;

    let effectiveKm = Km;
    let effectiveVmax = Vmax;

    if (inhibitorType === 'kompetitif') {
      effectiveKm = Km * (1 + inhibitorConc / Ki);
    } else if (inhibitorType === 'non-kompetitif') {
      effectiveVmax = Vmax / (1 + inhibitorConc / Ki);
    }

    const rate = effectiveVmax > 0 ? (effectiveVmax * substrateConc) / (effectiveKm + substrateConc) : 0;

    return {
      rate: Math.min(100, Math.max(0, rate)),
      isDenatured,
      isInactiveCold: temperature <= 10 && !isDenatured,
      tempFactor,
      phFactor,
      effectiveVmax,
      effectiveKm
    };
  }, [state, currentPreset]);

  // Chart Data: Reaction Rate vs Substrate Conc
  const chartData = useMemo(() => {
    const data = [];
    const { effectiveVmax, effectiveKm } = kinetics;
    for (let s = 0; s <= 100; s += 10) {
      const v = effectiveVmax > 0 ? (effectiveVmax * s) / (effectiveKm + s) : 0;
      data.push({ substrate: s, rate: Math.min(100, Math.round(v * 10) / 10) });
    }
    return data;
  }, [kinetics]);

  // Analysis Diagnostic Text
  const diagnosis = useMemo(() => {
    if (kinetics.isDenatured) {
      return {
        status: 'Denaturasi Enzim!',
        color: 'text-rose-400 bg-rose-950/80 border-rose-800',
        message: `Struktur tersier apoenzim mengalami kerusakan permanen akibat ${state.temperature >= 55 ? 'suhu terlalu tinggi' : 'ekstremitas pH'}. Sisi aktif berubah bentuk total sehingga substrat tidak dapat terikat.`
      };
    }
    if (kinetics.isInactiveCold) {
      return {
        status: 'Enzim Inaktif (Suhu Dingin)',
        color: 'text-amber-400 bg-amber-950/80 border-amber-800',
        message: 'Suhu lingkungan sangat rendah menurunkan energi kinetik molekul. Frekuensi tumbukan antara enzim dan substrat sangat lambat (inaktif sementara, tidak rusak).'
      };
    }
    if (state.inhibitorType === 'kompetitif' && state.inhibitorConc > 0) {
      return {
        status: 'Terinhibisi Kompetitif',
        color: 'text-amber-300 bg-amber-950/80 border-amber-800',
        message: `Inhibitor bersaing merebut Sisi Aktif enzim. Nilai Km meningkat menjadi ${Math.round(kinetics.effectiveKm)}. Laju reaksi dapat dipulihkan dengan menambah konsentrasi substrat.`
      };
    }
    if (state.inhibitorType === 'non-kompetitif' && state.inhibitorConc > 0) {
      return {
        status: 'Terinhibisi Non-Kompetitif',
        color: 'text-rose-300 bg-rose-950/80 border-rose-800',
        message: `Inhibitor terikat pada Sisi Alosterik, mengubah bentuk sisi aktif secara ireversibel/reversibel. Vmax turun menjadi ${Math.round(kinetics.effectiveVmax)}. Penambahan substrat tidak dapat memulihkan Vmax.`
      };
    }
    if (kinetics.rate >= 80) {
      return {
        status: 'Aktivitas Enzim Optimal!',
        color: 'text-emerald-300 bg-emerald-950/80 border-emerald-800',
        message: `Kondisi suhu (${state.temperature}°C) dan pH (${state.ph}) mendekati kondisi fisiologis ideal. Pembentukan Kompleks Enzim-Substrat berlangsung cepat.`
      };
    }
    return {
      status: 'Aktivitas Enzim Sedang',
      color: 'text-cyan-300 bg-slate-900 border-indigo-500/40',
      message: 'Enzim bekerja dengan laju moderat. Sesuaikan suhu, pH, atau tingkatkan substrat untuk mencapai Vmax.'
    };
  }, [kinetics, state]);

  return (
    <div className="space-y-6">
      {/* Title Bar */}
      <div className="bg-slate-900 p-6 rounded-xl border border-slate-700 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-amber-400 text-xs font-semibold mb-1">
            <Zap className="w-4 h-4" />
            <span>Laboratorium Kinetika Enzim Digital</span>
          </div>
          <h2 className="text-xl font-bold text-white tracking-tight">
            Simulasi Sifat, Cara Kerja, dan Faktor Pengaruh Enzim
          </h2>
          <p className="text-xs text-slate-300 mt-1 max-w-2xl leading-relaxed">
            Uji variabel lingkungan dan inhibitor terhadap pembentukan Kompleks Enzim-Substrat secara real-time.
          </p>
        </div>

        {/* Preset Selector */}
        <div className="flex items-center gap-2 shrink-0">
          <label className="text-xs text-slate-300 font-medium whitespace-nowrap">Pilih Jenis Enzim:</label>
          <select
            value={state.type}
            onChange={(e) => {
              const newType = e.target.value as EnzymeType;
              const p = presets[newType];
              setState({
                ...state,
                type: newType,
                temperature: p.optTemp,
                ph: p.optPh
              });
            }}
            className="bg-slate-950 border border-slate-700 text-slate-200 text-xs rounded-lg px-3 py-2 font-semibold focus:outline-none focus:border-amber-500 cursor-pointer shadow-sm"
          >
            {Object.entries(presets).map(([key, val]) => (
              <option key={key} value={key}>{val.name}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Interactive Controls (5 cols) */}
        <div className="lg:col-span-5 bg-slate-900 p-5 rounded-xl border border-slate-800 space-y-5 shadow-lg">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2 text-white text-sm font-bold">
              <Sliders className="w-4 h-4 text-amber-400" />
              <span>Panel Parameter Lingkungan</span>
            </div>
            <button
              onClick={() => setState({
                type: 'katalase',
                temperature: 37,
                ph: 7.0,
                substrateConc: 50,
                enzymeConc: 50,
                inhibitorType: 'none',
                inhibitorConc: 0,
                model: 'lock-key'
              })}
              className="text-xs text-slate-400 hover:text-indigo-400 flex items-center gap-1 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>

          {/* Model Switcher */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300">Model Hipotesis Cara Kerja:</label>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setState({ ...state, model: 'lock-key' })}
                className={`py-2 px-3 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                  state.model === 'lock-key'
                    ? 'bg-amber-500/20 text-amber-300 border-amber-500/50'
                    : 'bg-slate-950 text-slate-400 border-slate-800 hover:bg-slate-850'
                }`}
              >
                Lock and Key (Kaku)
              </button>
              <button
                onClick={() => setState({ ...state, model: 'induced-fit' })}
                className={`py-2 px-3 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                  state.model === 'induced-fit'
                    ? 'bg-amber-500/20 text-amber-300 border-amber-500/50'
                    : 'bg-slate-950 text-slate-400 border-slate-800 hover:bg-slate-850'
                }`}
              >
                Induced Fit (Induksi Pas)
              </button>
            </div>
          </div>

          {/* Temperature Slider */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="font-semibold text-slate-300">Suhu Lingkungan (°C)</span>
              <span className={`font-mono font-bold ${state.temperature >= 55 ? 'text-rose-400' : 'text-amber-400'}`}>
                {state.temperature} °C (Optimum: {currentPreset.optTemp}°C)
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              step="1"
              value={state.temperature}
              onChange={(e) => setState({ ...state, temperature: Number(e.target.value) })}
              className="w-full h-1.5 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-amber-500"
            />
          </div>

          {/* pH Slider */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="font-semibold text-slate-300">Derajat Keasaman (pH)</span>
              <span className="font-mono font-bold text-indigo-400">
                pH {state.ph} (Optimum: pH {currentPreset.optPh})
              </span>
            </div>
            <input
              type="range"
              min="1"
              max="14"
              step="0.1"
              value={state.ph}
              onChange={(e) => setState({ ...state, ph: Number(e.target.value) })}
              className="w-full h-1.5 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-indigo-500"
            />
          </div>

          {/* Substrate Concentration Slider */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="font-semibold text-slate-300">Konsentrasi Substrat [S]</span>
              <span className="font-mono font-bold text-emerald-400">{state.substrateConc} mM</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              step="5"
              value={state.substrateConc}
              onChange={(e) => setState({ ...state, substrateConc: Number(e.target.value) })}
              className="w-full h-1.5 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-emerald-500"
            />
          </div>

          {/* Inhibitor Options */}
          <div className="space-y-2 pt-2 border-t border-slate-800">
            <label className="text-xs font-semibold text-slate-300">Penambahan Inhibitor (Penghambat):</label>
            <div className="grid grid-cols-3 gap-1.5">
              {[
                { id: 'none', label: 'Tanpa' },
                { id: 'kompetitif', label: 'Kompetitif' },
                { id: 'non-kompetitif', label: 'Non-Kompetitif' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => setState({ ...state, inhibitorType: item.id as InhibitorType })}
                  className={`py-1.5 px-2 rounded-lg text-[11px] font-semibold border transition-all cursor-pointer ${
                    state.inhibitorType === item.id
                      ? 'bg-rose-500/20 text-rose-300 border-rose-500/50'
                      : 'bg-slate-950 text-slate-400 border-slate-800'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {state.inhibitorType !== 'none' && (
              <div className="space-y-1.5 pt-2">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-400">Konsentrasi Inhibitor [I]</span>
                  <span className="font-mono text-rose-400">{state.inhibitorConc} uM</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="50"
                  step="2"
                  value={state.inhibitorConc}
                  onChange={(e) => setState({ ...state, inhibitorConc: Number(e.target.value) })}
                  className="w-full h-1.5 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-rose-500"
                />
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Visualizer, Graph & Feedback (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Active Site Visualizer Canvas Card */}
          <div className="bg-slate-900 p-5 rounded-xl border border-slate-800 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-white flex items-center gap-2">
                <Activity className="w-4 h-4 text-indigo-400" />
                Visualisasi Mikro Sisi Aktif Enzim ({state.model === 'lock-key' ? 'Lock & Key' : 'Induced Fit'})
              </span>
              <span className="text-[11px] font-mono text-amber-400 bg-amber-500/10 px-2.5 py-0.5 rounded-full border border-amber-500/30 font-bold">
                Laju Reaksi: {Math.round(kinetics.rate)} %
              </span>
            </div>

            {/* SVG Interactive Animation Stage */}
            <div className="relative w-full h-56 bg-slate-950 rounded-lg border border-slate-800 overflow-hidden flex items-center justify-center">
              <svg className="w-full h-full" viewBox="0 0 500 220">
                <defs>
                  <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                    <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#1e293b" strokeWidth="0.5" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)" />

                {/* Substrate Molecules Floating */}
                {!kinetics.isDenatured && Array.from({ length: Math.min(12, Math.floor(state.substrateConc / 8)) }).map((_, i) => {
                  const x = 40 + (i * 35) % 420;
                  const y = 30 + ((i * 27) % 50);
                  return (
                    <g key={i} className="animate-bounce" style={{ animationDuration: `${2 + (i % 3)}s` }}>
                      <polygon points={`${x},${y} ${x + 12},${y - 8} ${x + 24},${y} ${x + 18},${y + 14} ${x + 6},${y + 14}`} fill="#10b981" opacity="0.8" />
                      <text x={x + 4} y={y + 8} fontSize="8" fill="#ffffff" fontWeight="bold">S</text>
                    </g>
                  );
                })}

                {/* Main Enzyme Body */}
                <g transform="translate(170, 80)">
                  {kinetics.isDenatured ? (
                    <path
                      d="M 10,20 Q 40,-10 80,30 T 140,10 Q 170,60 120,90 T 30,100 Z"
                      fill="#881337"
                      stroke="#f43f5e"
                      strokeWidth="3"
                      strokeDasharray="4,4"
                      className="animate-pulse"
                    />
                  ) : (
                    <path
                      d={
                        state.model === 'lock-key'
                          ? "M 0,20 C 30,-10 130,-10 160,20 L 160,100 C 120,110 40,110 0,100 Z"
                          : "M 0,25 C 40,5 120,5 160,25 L 160,95 Q 80,115 0,95 Z"
                      }
                      fill="#1e293b"
                      stroke={kinetics.rate > 50 ? '#6366f1' : '#f59e0b'}
                      strokeWidth="3"
                    />
                  )}

                  {/* Active Site Notch */}
                  {!kinetics.isDenatured && (
                    <g transform="translate(55, 0)">
                      <path
                        d="M 0,20 L 15,45 L 35,45 L 50,20 Z"
                        fill="#0f172a"
                        stroke="#f59e0b"
                        strokeWidth="2"
                      />

                      {/* Substrate Bound */}
                      {kinetics.rate > 10 && (
                        <g className="animate-pulse">
                          <polygon
                            points="5,22 18,40 32,40 45,22"
                            fill="#10b981"
                            stroke="#34d399"
                            strokeWidth="1.5"
                          />
                          <text x="18" y="34" fontSize="10" fill="#ffffff" fontWeight="bold">SUBSTRAT</text>
                        </g>
                      )}

                      {/* Competitive Inhibitor Blockage */}
                      {state.inhibitorType === 'kompetitif' && state.inhibitorConc > 0 && (
                        <g>
                          <polygon points="5,22 18,40 32,40 45,22" fill="#f43f5e" />
                          <text x="12" y="34" fontSize="9" fill="#ffffff" fontWeight="bold">INHIBITOR</text>
                        </g>
                      )}
                    </g>
                  )}

                  {/* Non-Competitive Allosteric Site */}
                  {!kinetics.isDenatured && state.inhibitorType === 'non-kompetitif' && state.inhibitorConc > 0 && (
                    <g transform="translate(60, 85)">
                      <circle r="12" fill="#f43f5e" stroke="#fda4af" strokeWidth="2" />
                      <text x="-8" y="4" fontSize="8" fill="#ffffff" fontWeight="bold">ALOST</text>
                    </g>
                  )}

                  <text x="45" y="75" fontSize="11" fill="#94a3b8" fontWeight="bold" textAnchor="middle">
                    {kinetics.isDenatured ? 'ENZIM DENATURASI' : 'APOENZIM'}
                  </text>
                </g>

                {/* Product Bubbles */}
                {!kinetics.isDenatured && kinetics.rate > 20 && (
                  <g transform="translate(360, 100)" className="animate-pulse">
                    <circle r="16" fill="#6366f1" opacity="0.8" />
                    <text x="-12" y="4" fontSize="9" fill="#ffffff" fontWeight="bold">PRODUK</text>
                  </g>
                )}
              </svg>
            </div>

            <div className="flex items-center justify-between text-[11px] text-slate-300">
              <span>Substrat: <strong className="text-emerald-400">{currentPreset.substrateName}</strong></span>
              <span>Hasil: <strong className="text-indigo-400">{currentPreset.productName}</strong></span>
            </div>
          </div>

          {/* Recharts Kinetics Curve */}
          <div className="bg-slate-900 p-5 rounded-xl border border-slate-800 shadow-xl space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-white">
                Grafik Laju Reaksi vs Konsentrasi Substrat [S] (Michaelis-Menten)
              </span>
              <span className="text-[10px] text-slate-400 font-mono">
                Vmax = {Math.round(kinetics.effectiveVmax)} | Km = {Math.round(kinetics.effectiveKm)}
              </span>
            </div>

            <div className="h-44 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData} margin={{ top: 10, right: 20, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="substrate" stroke="#94a3b8" fontSize={10} unit="mM" />
                  <YAxis stroke="#94a3b8" fontSize={10} domain={[0, 100]} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', fontSize: '11px', color: '#f8fafc' }}
                  />
                  <Line type="monotone" dataKey="rate" name="Laju Reaksi (%)" stroke="#f59e0b" strokeWidth={2.5} dot={{ r: 3 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Clinical Diagnostic Feedback Box */}
          <div className={`p-4 rounded-xl border ${diagnosis.color} flex items-start gap-3 shadow-md`}>
            {kinetics.isDenatured ? (
              <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5 text-rose-400" />
            ) : (
              <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 text-emerald-400" />
            )}
            <div>
              <h4 className="text-xs font-extrabold uppercase tracking-wider mb-0.5">
                Analisis Laboratorium: {diagnosis.status}
              </h4>
              <p className="text-xs leading-relaxed opacity-95">
                {diagnosis.message}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
