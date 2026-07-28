import React from 'react';
import { REFERENCES_LIST } from '../data/referencesData';
import { Library, ShieldCheck } from 'lucide-react';

export const ReferencesSection: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Title Header */}
      <div className="bg-slate-900 p-6 rounded-xl border border-slate-700 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 text-xs font-semibold mb-2">
            <Library className="w-3.5 h-3.5" />
            <span>Daftar Pustaka & Referensi Kredibel</span>
          </div>
          <h2 className="text-xl font-bold text-white tracking-tight">
            Sumber Belajar Biologi Standar Nasional & Internasional
          </h2>
          <p className="text-xs text-slate-300 mt-1 max-w-2xl leading-relaxed">
            Seluruh materi, parameter kinetika enzim, neraca stoikiometri ATP, dan kurva fotosintesis pada aplikasi ini dikembangkan berdasarkan acuan literatur terpercaya.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-emerald-500/10 px-3.5 py-2 rounded-lg border border-emerald-500/30 text-xs text-emerald-400 font-semibold shrink-0">
          <ShieldCheck className="w-4 h-4" />
          <span>Tervalidasi Kurikulum Biologi SMA</span>
        </div>
      </div>

      {/* Grid of References */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {REFERENCES_LIST.map((ref) => (
          <div
            key={ref.id}
            className="bg-slate-900 p-5 rounded-xl border border-slate-800 hover:border-indigo-500/50 transition-all duration-200 space-y-3 shadow-lg"
          >
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-1 text-[10px] font-bold rounded-md bg-indigo-600/20 text-indigo-300 border border-indigo-500/30">
                {ref.category}
              </span>
              <span className="text-xs font-mono font-bold text-slate-400">
                Tahun {ref.year}
              </span>
            </div>

            <div>
              <h3 className="text-sm font-bold text-white">
                {ref.title}
              </h3>
              <p className="text-xs font-semibold text-indigo-400 mt-0.5">
                {ref.authors}
              </p>
              <p className="text-xs text-slate-400 italic">
                {ref.publisher}
              </p>
            </div>

            <p className="text-xs text-slate-300 pt-2 border-t border-slate-800 leading-relaxed">
              {ref.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};
