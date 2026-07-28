import React from 'react';
import { NavigationTab } from '../types';
import { 
  Target, 
  BookOpen, 
  Zap, 
  Flame, 
  Sun, 
  FileCheck2, 
  Library,
  Dna,
  Activity
} from 'lucide-react';

interface HeaderNavProps {
  activeTab: NavigationTab;
  setActiveTab: (tab: NavigationTab) => void;
}

export const HeaderNav: React.FC<HeaderNavProps> = ({ activeTab, setActiveTab }) => {
  const tabs: { id: NavigationTab; label: string; icon: React.ReactNode; badge?: string }[] = [
    { id: 'tujuan', label: 'Tujuan Belajar', icon: <Target className="w-4 h-4" /> },
    { id: 'materi', label: 'Ringkasan Materi', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'simulasi-enzim', label: 'Lab Enzim', icon: <Zap className="w-4 h-4 text-amber-400" /> },
    { id: 'simulasi-katabolisme', label: 'Lab Katabolisme', icon: <Flame className="w-4 h-4 text-cyan-400" /> },
    { id: 'simulasi-anabolisme', label: 'Lab Fotosintesis', icon: <Sun className="w-4 h-4 text-emerald-400" /> },
    { id: 'lkpd', label: 'LKPD Digital', icon: <FileCheck2 className="w-4 h-4 text-indigo-400" />, badge: 'Interaktif' },
    { id: 'referensi', label: 'Referensi', icon: <Library className="w-4 h-4" /> },
  ];

  return (
    <header className="sticky top-0 z-50 bg-slate-900 border-b border-slate-700/80 shadow-2xl print:hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Title */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold shadow-md shadow-indigo-900/30 shrink-0">
              <Dna className="w-5 h-5 text-indigo-100 animate-pulse" />
            </div>
            <div>
              <h1 className="text-lg sm:text-xl font-bold tracking-tight text-white flex items-center gap-2">
                BioLab Virtual: Metabolisme Sel
                <span className="hidden md:inline-block px-2 py-0.5 text-[10px] font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 rounded">
                  SMA Kurikulum Merdeka
                </span>
              </h1>
              <p className="text-xs text-slate-400 uppercase tracking-wider hidden sm:block">
                Enzim • Respirasi Aerob & Anaerob • Fotosintesis
              </p>
            </div>
          </div>

          {/* System Status Pill */}
          <div className="flex items-center gap-4">
            <div className="hidden lg:flex flex-col text-right">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Status Sistem</span>
              <span className="text-xs text-emerald-400 font-semibold flex items-center justify-end gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                Simulasi Aktif
              </span>
            </div>

            <button 
              onClick={() => setActiveTab('tujuan')}
              className="bg-slate-800 hover:bg-slate-700 border border-slate-600 px-3.5 py-1.5 rounded-md text-xs font-medium text-slate-200 transition-colors hidden sm:block cursor-pointer"
            >
              Panduan
            </button>
          </div>
        </div>

        {/* Navigation Bar */}
        <div className="flex space-x-1.5 overflow-x-auto no-scrollbar py-2 border-t border-slate-800">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-indigo-600/20 text-indigo-300 border border-indigo-500/40 shadow-sm shadow-indigo-950/80 font-semibold'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white border border-transparent'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
                {tab.badge && (
                  <span className="px-1.5 py-0.2 text-[9px] font-bold bg-indigo-500/20 text-indigo-300 rounded border border-indigo-500/30">
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};
