import React from 'react';
import { Dna } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 py-6 px-4 mt-12 print:hidden">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center">
            <Dna className="w-4 h-4 text-indigo-400" />
          </div>
          <div>
            <span className="text-xs font-bold text-slate-200 block">
              Simulasi Interaktif Metabolisme Sel (SMA Biologi)
            </span>
            <span className="text-[11px] text-slate-400">
              Media Pembelajaran Digital Enzim, Katabolisme, & Anabolisme
            </span>
          </div>
        </div>

        <div className="text-xs font-semibold text-slate-400">
          @Copyright by. Pak GuruAI
        </div>
      </div>
    </footer>
  );
};
