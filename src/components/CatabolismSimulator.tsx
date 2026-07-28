import React, { useState, useMemo } from 'react';
import { CatabolismState } from '../types';
import { Flame, Zap } from 'lucide-react';

export const CatabolismSimulator: React.FC = () => {
  const [state, setState] = useState<CatabolismState>({
    glucoseMoles: 1,
    oxygenAvailable: true,
    mitochondriaHealth: 100,
    pathway: 'aerob',
    currentStep: 0
  });

  // Calculate Net ATP Balance Sheet per mole of glucose
  const balanceSheet = useMemo(() => {
    const moles = state.glucoseMoles;
    const { pathway, oxygenAvailable, mitochondriaHealth } = state;

    if (!oxygenAvailable || pathway !== 'aerob') {
      // Anaerobic Fermentation
      if (pathway === 'laktat') {
        return {
          glycolysisAtp: 2 * moles,
          glycolysisNadh: 2 * moles,
          doAtp: 0,
          doNadh: 0,
          doCo2: 0,
          krebsAtp: 0,
          krebsNadh: 0,
          krebsFadh2: 0,
          krebsCo2: 0,
          etcAtp: 0,
          lactateMoles: 2 * moles,
          alcoholMoles: 0,
          co2Total: 0,
          netAtp: 2 * moles,
          pathName: 'Fermentasi Asam Laktat (Otot)'
        };
      } else {
        // Alkohol
        return {
          glycolysisAtp: 2 * moles,
          glycolysisNadh: 2 * moles,
          doAtp: 0,
          doNadh: 0,
          doCo2: 0,
          krebsAtp: 0,
          krebsNadh: 0,
          krebsFadh2: 0,
          krebsCo2: 0,
          etcAtp: 0,
          lactateMoles: 0,
          alcoholMoles: 2 * moles,
          co2Total: 2 * moles,
          netAtp: 2 * moles,
          pathName: 'Fermentasi Alkohol (Khamir / Ragi)'
        };
      }
    }

    // Aerobic Respiration
    const healthFactor = mitochondriaHealth / 100;
    const glycolysisAtp = 2 * moles;
    const glycolysisNadh = 2 * moles;
    
    const doAtp = 0;
    const doNadh = 2 * moles * healthFactor;
    const doCo2 = 2 * moles;

    const krebsAtp = 2 * moles * healthFactor;
    const krebsNadh = 6 * moles * healthFactor;
    const krebsFadh2 = 2 * moles * healthFactor;
    const krebsCo2 = 4 * moles;

    const totalNadh = glycolysisNadh + doNadh + krebsNadh;
    const totalFadh2 = krebsFadh2;

    const etcAtp = Math.round((totalNadh * 3 + totalFadh2 * 2) * healthFactor);
    const netAtp = glycolysisAtp + krebsAtp + etcAtp;

    return {
      glycolysisAtp,
      glycolysisNadh,
      doAtp,
      doNadh,
      doCo2,
      krebsAtp,
      krebsNadh,
      krebsFadh2,
      krebsCo2,
      etcAtp,
      lactateMoles: 0,
      alcoholMoles: 0,
      co2Total: doCo2 + krebsCo2,
      netAtp: Math.round(netAtp),
      pathName: 'Respirasi Aerobik Sempurna'
    };
  }, [state]);

  const stepsInfo = [
    {
      title: '1. Glikolisis',
      location: 'Sitosol / Sitoplasma (Di luar Mitokondria)',
      equation: '1 Glukosa (6C) ➔ 2 Asam Piruvat (3C) + 2 ATP + 2 NADH',
      desc: 'Penguraian molekul glukosa secara anaerobik di sitosol tanpa memerlukan oksigen.'
    },
    {
      title: '2. Dekarboksilasi Oksidatif (DO)',
      location: 'Matriks Mitokondria',
      equation: '2 Asam Piruvat (3C) ➔ 2 Asetil-KoA (2C) + 2 CO₂ + 2 NADH',
      desc: 'Pengubahan asam piruvat menjadi Asetil-KoA sebelum memasuki siklus Krebs.'
    },
    {
      title: '3. Siklus Krebs (Siklus Asam Sitrat)',
      location: 'Matriks Mitokondria',
      equation: '2 Asetil-KoA (2C) ➔ 4 CO₂ + 2 ATP + 6 NADH + 2 FADH₂',
      desc: 'Oksidasi gugus asetil menghasilkan donor elektron NADH, FADH2, dan CO2.'
    },
    {
      title: '4. Transpor Elektron & Kemiosmosis',
      location: 'Membran Dalam / Krista Mitokondria',
      equation: '10 NADH (x3) + 2 FADH₂ (x2) + O₂ ➔ 34 ATP + 6 H₂O',
      desc: 'Aliran elektron memompa proton H+ membentuk gradien untuk memutar ATP Synthase.'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Title Header */}
      <div className="bg-slate-900 p-6 rounded-xl border border-slate-700 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-indigo-400 text-xs font-semibold mb-1">
            <Flame className="w-4 h-4 text-indigo-400" />
            <span>Laboratorium Katabolisme Karbohidrat</span>
          </div>
          <h2 className="text-xl font-bold text-white tracking-tight">
            Simulasi Respirasi Aerob, Anaerob, & Neraca ATP
          </h2>
          <p className="text-xs text-slate-300 mt-1 max-w-2xl leading-relaxed">
            Hitung perolehan energi bersih (ATP) dari pemecahan glukosa melalui tahapan metabolik sel.
          </p>
        </div>

        {/* Respiration Mode Switch */}
        <div className="flex bg-slate-950 p-1 rounded-lg border border-slate-800 shrink-0">
          <button
            onClick={() => setState({ ...state, pathway: 'aerob', oxygenAvailable: true })}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all cursor-pointer ${
              state.pathway === 'aerob' && state.oxygenAvailable
                ? 'bg-indigo-600 text-white shadow'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Respirasi Aerob (O₂)
          </button>
          <button
            onClick={() => setState({ ...state, pathway: 'laktat', oxygenAvailable: false })}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all cursor-pointer ${
              state.pathway === 'laktat'
                ? 'bg-rose-600 text-white shadow'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Fermentasi Laktat
          </button>
          <button
            onClick={() => setState({ ...state, pathway: 'alkohol', oxygenAvailable: false })}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all cursor-pointer ${
              state.pathway === 'alkohol'
                ? 'bg-amber-600 text-white shadow'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Fermentasi Alkohol
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Parameter Inputs (4 cols) */}
        <div className="lg:col-span-4 bg-slate-900 p-5 rounded-xl border border-slate-800 space-y-5 shadow-lg">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <span className="text-sm font-bold text-white flex items-center gap-2">
              <Zap className="w-4 h-4 text-indigo-400" />
              <span>Input Substrat & Lingkungan</span>
            </span>
          </div>

          {/* Glucose Moles */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="text-slate-300 font-semibold">Jumlah Substrat Glukosa</span>
              <span className="font-mono font-bold text-indigo-400">{state.glucoseMoles} Mol</span>
            </div>
            <input
              type="range"
              min="1"
              max="10"
              step="1"
              value={state.glucoseMoles}
              onChange={(e) => setState({ ...state, glucoseMoles: Number(e.target.value) })}
              className="w-full h-1.5 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-indigo-500"
            />
          </div>

          {/* Oxygen Availability Toggle */}
          <div className="flex items-center justify-between bg-slate-950 p-3 rounded-lg border border-slate-800">
            <span className="text-xs font-semibold text-slate-300">Ketersediaan Oksigen (O₂)</span>
            <button
              onClick={() => {
                const nextO2 = !state.oxygenAvailable;
                setState({
                  ...state,
                  oxygenAvailable: nextO2,
                  pathway: nextO2 ? 'aerob' : 'laktat'
                });
              }}
              className={`px-3 py-1 rounded-md text-xs font-bold transition-colors cursor-pointer ${
                state.oxygenAvailable
                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                  : 'bg-rose-500/20 text-rose-400 border border-rose-500/40'
              }`}
            >
              {state.oxygenAvailable ? 'Melimpah (Aerob)' : 'Anoksia (Tanpa O₂)'}
            </button>
          </div>

          {/* Mitochondria Health */}
          {state.oxygenAvailable && (
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="text-slate-300 font-semibold">Kondisi / Efisiensi Mitokondria</span>
                <span className="font-mono font-bold text-emerald-400">{state.mitochondriaHealth}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                step="10"
                value={state.mitochondriaHealth}
                onChange={(e) => setState({ ...state, mitochondriaHealth: Number(e.target.value) })}
                className="w-full h-1.5 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-emerald-500"
              />
            </div>
          )}

          {/* Total Net ATP Hero Badge */}
          <div className="bg-slate-950 p-5 rounded-xl border border-indigo-500/30 text-center space-y-1 shadow-inner">
            <span className="text-[11px] font-bold text-indigo-400 tracking-wider uppercase block">
              Total Hasil Energi Bersih
            </span>
            <div className="text-4xl font-extrabold text-white font-mono tracking-tight my-1">
              {balanceSheet.netAtp} <span className="text-lg text-indigo-400">ATP</span>
            </div>
            <p className="text-[11px] text-slate-400">
              dari {state.glucoseMoles} mol Glukosa ({balanceSheet.pathName})
            </p>
          </div>
        </div>

        {/* Right Column: Interactive Stepper & Mitochondria Visualizer (8 cols) */}
        <div className="lg:col-span-8 space-y-6">
          {/* Pathway Stepper */}
          <div className="bg-slate-900 p-5 rounded-xl border border-slate-800 space-y-4 shadow-xl">
            <span className="text-xs font-bold text-white block">
              Alur Tahapan Reaksi Metabolisme:
            </span>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {stepsInfo.map((step, idx) => {
                const isActive = state.currentStep === idx;
                const isDisabled = !state.oxygenAvailable && idx > 0;

                return (
                  <button
                    key={idx}
                    disabled={isDisabled}
                    onClick={() => setState({ ...state, currentStep: idx })}
                    className={`p-3 rounded-lg border text-left transition-all cursor-pointer relative ${
                      isDisabled
                        ? 'opacity-40 bg-slate-950 border-slate-800 cursor-not-allowed'
                        : isActive
                        ? 'bg-indigo-950/80 border-indigo-500 shadow-md'
                        : 'bg-slate-950 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <span className="text-[10px] font-bold text-indigo-400 block mb-1">
                      Tahap {idx + 1}
                    </span>
                    <h4 className="text-xs font-bold text-white truncate">{step.title}</h4>
                    <p className="text-[10px] text-slate-400 truncate mt-0.5">{step.location}</p>
                  </button>
                );
              })}
            </div>

            {/* Step Detail Card */}
            <div className="bg-slate-950 p-4 rounded-lg border border-slate-800 space-y-2">
              <h4 className="text-xs font-bold text-indigo-400">
                {stepsInfo[state.currentStep].title} — <span className="text-slate-300 font-normal">{stepsInfo[state.currentStep].location}</span>
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                {stepsInfo[state.currentStep].desc}
              </p>
              <div className="bg-slate-900 p-2.5 rounded-lg border border-indigo-500/30 text-xs font-mono text-indigo-300">
                {stepsInfo[state.currentStep].equation}
              </div>
            </div>
          </div>

          {/* Mitochondria & ATP Synthase Rotor Diagram Canvas */}
          <div className="bg-slate-900 p-5 rounded-xl border border-slate-800 shadow-xl space-y-3">
            <span className="text-xs font-bold text-white block">
              Diagram Fisiologi Krista Mitokondria & Rotor ATP Synthase
            </span>

            <div className="w-full h-48 bg-slate-950 rounded-lg border border-slate-800 relative overflow-hidden flex items-center justify-center">
              <svg className="w-full h-full" viewBox="0 0 500 200">
                {/* Inner Membrane Bar */}
                <rect x="0" y="90" width="500" height="20" fill="#1e293b" />
                <text x="20" y="82" fontSize="9" fill="#818cf8" fontWeight="bold">Ruang Antarmembran (Tinggi H+)</text>
                <text x="20" y="125" fontSize="9" fill="#34d399" fontWeight="bold">Matriks Mitokondria (Rendah H+)</text>

                {/* Proton H+ Particles */}
                {state.oxygenAvailable && Array.from({ length: 12 }).map((_, i) => (
                  <circle
                    key={i}
                    cx={30 + i * 38}
                    cy={35 + (i % 3) * 12}
                    r="6"
                    fill="#818cf8"
                    className="animate-pulse"
                  />
                ))}

                {/* Proton Pump Complexes */}
                <rect x="120" y="70" width="25" height="60" rx="4" fill="#4f46e5" />
                <rect x="220" y="70" width="25" height="60" rx="4" fill="#4f46e5" />
                <rect x="320" y="70" width="25" height="60" rx="4" fill="#4f46e5" />

                {/* ATP Synthase Rotor */}
                <g transform="translate(420, 100)">
                  <circle r="22" fill="#f59e0b" stroke="#fef08a" strokeWidth="2" className={state.oxygenAvailable ? "animate-spin" : ""} style={{ animationDuration: '3s' }} />
                  <path d="M 0,-22 L 0,22 M -22,0 L 22,0" stroke="#78350f" strokeWidth="2" />
                  <text x="-16" y="32" fontSize="9" fill="#f59e0b" fontWeight="bold">ATP SYNTHASE</text>
                </g>

                {/* Proton Flow Arrow into Rotor */}
                {state.oxygenAvailable && (
                  <path
                    d="M 380,40 Q 420,40 420,78"
                    fill="none"
                    stroke="#818cf8"
                    strokeWidth="3"
                    strokeDasharray="4,4"
                    className="animate-pulse"
                  />
                )}
              </svg>
            </div>
          </div>

          {/* Energetics ATP Balance Table */}
          <div className="bg-slate-900 p-5 rounded-xl border border-slate-800 shadow-xl overflow-x-auto">
            <span className="text-xs font-bold text-white block mb-3">
              Tabel Neraca Pembentukan Energi (ATP, NADH, FADH₂)
            </span>

            <table className="w-full text-xs text-left text-slate-300">
              <thead className="bg-slate-950 text-slate-200 font-semibold border-b border-slate-800">
                <tr>
                  <th className="p-2.5">Tahapan Respirasi</th>
                  <th className="p-2.5">ATP Langsung</th>
                  <th className="p-2.5">NADH (x3)</th>
                  <th className="p-2.5">FADH₂ (x2)</th>
                  <th className="p-2.5">Hasil Akhir ATP</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 bg-slate-950/60 font-mono">
                <tr>
                  <td className="p-2.5 font-sans font-medium text-slate-200">Glikolisis</td>
                  <td className="p-2.5 text-emerald-400">+{balanceSheet.glycolysisAtp} ATP</td>
                  <td className="p-2.5 text-indigo-400">+{balanceSheet.glycolysisNadh} NADH</td>
                  <td className="p-2.5 text-slate-500">0</td>
                  <td className="p-2.5 font-bold text-white">{balanceSheet.glycolysisAtp + balanceSheet.glycolysisNadh * 3} ATP</td>
                </tr>
                {state.oxygenAvailable && (
                  <>
                    <tr>
                      <td className="p-2.5 font-sans font-medium text-slate-200">Dekarboksilasi Oksidatif</td>
                      <td className="p-2.5 text-slate-500">0</td>
                      <td className="p-2.5 text-indigo-400">+{balanceSheet.doNadh} NADH</td>
                      <td className="p-2.5 text-slate-500">0</td>
                      <td className="p-2.5 font-bold text-white">{balanceSheet.doNadh * 3} ATP</td>
                    </tr>
                    <tr>
                      <td className="p-2.5 font-sans font-medium text-slate-200">Siklus Krebs</td>
                      <td className="p-2.5 text-emerald-400">+{balanceSheet.krebsAtp} ATP</td>
                      <td className="p-2.5 text-indigo-400">+{balanceSheet.krebsNadh} NADH</td>
                      <td className="p-2.5 text-amber-400">+{balanceSheet.krebsFadh2} FADH₂</td>
                      <td className="p-2.5 font-bold text-white">{balanceSheet.krebsAtp + balanceSheet.krebsNadh * 3 + balanceSheet.krebsFadh2 * 2} ATP</td>
                    </tr>
                  </>
                )}
                <tr className="bg-slate-950 font-bold text-indigo-300">
                  <td className="p-2.5 font-sans">TOTAL ENERGI BERSIH</td>
                  <td className="p-2.5" colSpan={3}>
                    {state.oxygenAvailable ? 'Melalui Kemiosmosis Membran Mitokondria' : 'Hasil Anaerobik'}
                  </td>
                  <td className="p-2.5 text-sm font-mono text-emerald-400">{balanceSheet.netAtp} ATP</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
