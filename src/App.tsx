import React, { useState } from 'react';
import { NavigationTab } from './types';
import { HeaderNav } from './components/HeaderNav';
import { LearningObjectives } from './components/LearningObjectives';
import { TheorySection } from './components/TheorySection';
import { EnzymeSimulator } from './components/EnzymeSimulator';
import { CatabolismSimulator } from './components/CatabolismSimulator';
import { AnabolismSimulator } from './components/AnabolismSimulator';
import { LkpdDigital } from './components/LkpdDigital';
import { ReferencesSection } from './components/ReferencesSection';
import { Footer } from './components/Footer';

export default function App() {
  const [activeTab, setActiveTab] = useState<NavigationTab>('tujuan');

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-indigo-500 selection:text-white flex flex-col justify-between">
      {/* Top Header & Navigation */}
      <HeaderNav activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full flex-grow">
        {activeTab === 'tujuan' && (
          <LearningObjectives onNavigateTab={(tab) => setActiveTab(tab)} />
        )}

        {activeTab === 'materi' && (
          <TheorySection />
        )}

        {activeTab === 'simulasi-enzim' && (
          <EnzymeSimulator />
        )}

        {activeTab === 'simulasi-katabolisme' && (
          <CatabolismSimulator />
        )}

        {activeTab === 'simulasi-anabolisme' && (
          <AnabolismSimulator />
        )}

        {activeTab === 'lkpd' && (
          <LkpdDigital />
        )}

        {activeTab === 'referensi' && (
          <ReferencesSection />
        )}
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
