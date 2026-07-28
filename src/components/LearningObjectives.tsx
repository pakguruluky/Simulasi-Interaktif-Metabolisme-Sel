import React from 'react';
import { LEARNING_OBJECTIVES } from '../data/learningObjectives';
import { Target, CheckCircle2, Award, Sparkles, ArrowRight } from 'lucide-react';
import { NavigationTab } from '../types';

interface LearningObjectivesProps {
  onNavigateTab: (tab: NavigationTab) => void;
}

export const LearningObjectives: React.FC<LearningObjectivesProps> = ({ onNavigateTab }) => {
  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <div className="bg-slate-900 p-6 sm:p-8 rounded-xl border border-slate-700 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 text-xs font-semibold">
            <Target className="w-3.5 h-3.5" />
            <span>Capaian Pembelajaran (CP) Biologi SMA</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Tujuan Pembelajaran Metabolisme Sel
          </h2>
          <p className="text-slate-300 text-sm max-w-3xl leading-relaxed">
            Aplikasi simulasi ini dirancang sesuai standar kurikulum Biologi SMA untuk memberikan pemahaman berbasis bukti (*evidence-based learning*) mengenai mekanisme biokimiawi sel: kinetika enzim, reaksi respirasi aerob/anaerob, serta reaksi fotosintesis.
          </p>
        </div>
      </div>

      {/* Grid of Learning Objectives */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {LEARNING_OBJECTIVES.map((item) => (
          <div
            key={item.id}
            className="bg-slate-900 rounded-xl p-5 border border-slate-800 hover:border-indigo-500/50 transition-all duration-300 flex flex-col justify-between group shadow-lg"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-1 text-xs font-bold rounded-md bg-indigo-600/20 text-indigo-300 border border-indigo-500/30">
                  {item.code}
                </span>
                <span className="text-xs text-slate-400 flex items-center gap-1 font-medium">
                  <Award className="w-3.5 h-3.5 text-amber-400" />
                  Target SMA
                </span>
              </div>

              <div>
                <h3 className="text-base font-bold text-white group-hover:text-indigo-400 transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* Indicators Checklist */}
              <div className="pt-3 border-t border-slate-800 space-y-2">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                  Indikator Ketercapaian:
                </span>
                <ul className="space-y-1.5">
                  {item.indicators.map((ind, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{ind}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Competency Badges & Action */}
            <div className="mt-5 pt-3 border-t border-slate-800 space-y-3">
              <div className="flex flex-wrap gap-1.5">
                {item.competencies.map((comp, cIdx) => (
                  <span
                    key={cIdx}
                    className="text-[10px] px-2 py-0.5 rounded bg-slate-950 text-slate-300 border border-slate-800"
                  >
                    {comp}
                  </span>
                ))}
              </div>

              <button
                onClick={() => {
                  if (item.id === 'enzim') onNavigateTab('simulasi-enzim');
                  else if (item.id === 'katabolisme') onNavigateTab('simulasi-katabolisme');
                  else if (item.id === 'anabolisme') onNavigateTab('simulasi-anabolisme');
                }}
                className="w-full py-2 px-3 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-all duration-200 shadow-md shadow-indigo-900/20 cursor-pointer"
              >
                <span>Mulai Lab {item.id.toUpperCase()}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Instruction Callout */}
      <div className="bg-slate-900 rounded-xl p-5 border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center shrink-0">
            <Sparkles className="w-5 h-5 text-indigo-400" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-slate-200">
              Petunjuk Penggunaan Simulasi untuk Siswa & Guru
            </h4>
            <p className="text-xs text-slate-400">
              Pelajari materi konsep terlebih dahulu, jalankan uji eksperimen pada panel simulasi, lalu catat hasil analisis Anda pada modul LKPD Digital untuk siap diunduh/dicetak.
            </p>
          </div>
        </div>

        <button
          onClick={() => onNavigateTab('materi')}
          className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold whitespace-nowrap shadow-md transition-colors cursor-pointer"
        >
          Buka Ringkasan Materi
        </button>
      </div>
    </div>
  );
};
