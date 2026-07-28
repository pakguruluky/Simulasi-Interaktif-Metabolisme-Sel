import React, { useState } from 'react';
import { BIOLOGY_THEORY } from '../data/biologyTheory';
import { 
  BookOpen, 
  ChevronDown, 
  ChevronUp, 
  CheckCircle2, 
  HelpCircle,
  FlaskConical,
  Zap,
  Flame,
  Sun
} from 'lucide-react';

export const TheorySection: React.FC = () => {
  const [openTopicId, setOpenTopicId] = useState<string>('enzim-theory');
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});

  const conceptQuizzes = [
    {
      question: 'Manakah pernyataan yang paling tepat mengenai sifat enzim sebagai biokatalisator?',
      options: [
        'Enzim mengubah kesetimbangan reaksi dan habis bereaksi.',
        'Enzim menurunkan energi aktivasi tanpa ikut bereaksi secara permanen.',
        'Enzim hanya dapat bekerja pada suhu sangat tinggi (>80°C).',
        'Enzim dapat bekerja pada semua jenis substrat tanpa spesifisitas.'
      ],
      correct: 1,
      explanation: 'Enzim bekerja dengan cara menurunkan Energi Aktivasi (Ea) reaksi tanpa mengubah kesetimbangan dan tidak habis terpakai (dapat digunakan kembali).'
    },
    {
      question: 'Berapakah jumlah ATP bersih yang dihasilkan dari 1 molekul Glukosa pada respirasi aerob sempurna?',
      options: ['2 ATP', '30 ATP', '36–38 ATP', '100 ATP'],
      correct: 2,
      explanation: 'Respirasi aerob menghasilkan total bersih 36 hingga 38 ATP per molekul glukosa (2 ATP dari Glikolisis, 2 ATP dari Siklus Krebs, dan 32-34 ATP dari Transpor Elektron).'
    },
    {
      question: 'Dimanakah lokasi berlangsungnya Reaksi Terang dan Reaksi Gelap pada kloroplas?',
      options: [
        'Reaksi Terang di Stroma, Reaksi Gelap di Grana',
        'Reaksi Terang di Membran Tilakoid, Reaksi Gelap di Stroma',
        'Kedua reaksi berlangsung di Sitoplasma sel',
        'Reaksi Terang di Mitokondria, Reaksi Gelap di Kloroplas'
      ],
      correct: 1,
      explanation: 'Reaksi Terang terjadi pada membran tilakoid (grana) untuk menangkap foton cahaya, sedangkan Reaksi Gelap (Siklus Calvin) terjadi di stroma kloroplas.'
    }
  ];

  const getTopicIcon = (id: string) => {
    if (id.includes('enzim')) return <Zap className="w-5 h-5 text-amber-400" />;
    if (id.includes('katabolisme')) return <Flame className="w-5 h-5 text-cyan-400" />;
    return <Sun className="w-5 h-5 text-emerald-400" />;
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-slate-900 p-6 sm:p-8 rounded-xl border border-slate-700 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 text-xs font-semibold mb-2">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Materi Pembelajaran Ringkas & Mendalam</span>
          </div>
          <h2 className="text-2xl font-extrabold text-white tracking-tight">
            Konsep Dasar Metabolisme Sel SMA
          </h2>
          <p className="text-xs text-slate-300 mt-1 max-w-2xl leading-relaxed">
            Pahami landasan teori biokimia metabolisme sel sebelum mencoba parameter simulasi untuk hasil laboratorium digital yang optimal.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-slate-950 px-4 py-2.5 rounded-lg border border-slate-800 text-xs text-slate-300 shrink-0">
          <FlaskConical className="w-4 h-4 text-emerald-400" />
          <span>Sesuai Kurikulum Biologi SMA</span>
        </div>
      </div>

      {/* Accordion Topics */}
      <div className="space-y-4">
        {BIOLOGY_THEORY.map((topic) => {
          const isOpen = openTopicId === topic.id;
          return (
            <div
              key={topic.id}
              className={`rounded-xl border transition-all duration-200 overflow-hidden ${
                isOpen
                  ? 'bg-slate-900 border-indigo-500/50 shadow-xl'
                  : 'bg-slate-900/80 border-slate-800 hover:border-slate-700'
              }`}
            >
              {/* Header Accordion Button */}
              <button
                onClick={() => setOpenTopicId(isOpen ? '' : topic.id)}
                className="w-full p-5 text-left flex items-center justify-between gap-4 cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 shrink-0">
                    {getTopicIcon(topic.id)}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-base font-bold text-white">
                        {topic.title}
                      </h3>
                      <span className="px-2 py-0.5 text-[10px] font-semibold bg-indigo-600/20 text-indigo-300 border border-indigo-500/30 rounded-md">
                        {topic.badge}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 mt-0.5">{topic.subtitle}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-slate-400 shrink-0">
                  <span className="text-xs hidden sm:inline-block">
                    {isOpen ? 'Sembunyikan Materi' : 'Buka Detail Materi'}
                  </span>
                  {isOpen ? <ChevronUp className="w-5 h-5 text-indigo-400" /> : <ChevronDown className="w-5 h-5" />}
                </div>
              </button>

              {/* Accordion Content */}
              {isOpen && (
                <div className="px-6 pb-6 pt-2 border-t border-slate-800 space-y-5">
                  {/* Summary Callout */}
                  <div className="bg-slate-950 p-4 rounded-lg border border-indigo-500/20 text-xs text-slate-300 leading-relaxed">
                    <strong className="text-indigo-400 block mb-1">Ringkasan Konsep Utama:</strong>
                    {topic.content.summary}
                  </div>

                  {/* Subsections */}
                  <div className="space-y-4">
                    {topic.content.subsections.map((sub, sIdx) => (
                      <div key={sIdx} className="bg-slate-950 p-4 rounded-lg border border-slate-800 space-y-3">
                        <h4 className="text-sm font-bold text-slate-200 flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-indigo-500" />
                          {sub.title}
                        </h4>

                        <p className="text-xs text-slate-300 leading-relaxed">{sub.description}</p>

                        {/* Formula Box */}
                        {sub.formula && (
                          <div className="bg-slate-900 p-3 rounded-lg border border-indigo-500/30 text-indigo-300 font-mono text-xs text-center shadow-inner my-2">
                            {sub.formula}
                          </div>
                        )}

                        {/* Points List */}
                        {sub.points && (
                          <ul className="space-y-1.5 mt-2">
                            {sub.points.map((pt, pIdx) => (
                              <li key={pIdx} className="flex items-start gap-2 text-xs text-slate-300">
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                                <span>{pt}</span>
                              </li>
                            ))}
                          </ul>
                        )}

                        {/* Summary Table */}
                        {sub.table && (
                          <div className="overflow-x-auto mt-3 rounded-lg border border-slate-800">
                            <table className="w-full text-xs text-left text-slate-300">
                              <thead className="bg-slate-900 text-slate-200 font-semibold border-b border-slate-800">
                                <tr>
                                  {sub.table.headers.map((h, hIdx) => (
                                    <th key={hIdx} className="px-3.5 py-2.5">{h}</th>
                                  ))}
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-slate-800/80 bg-slate-950">
                                {sub.table.rows.map((row, rIdx) => (
                                  <tr key={rIdx} className="hover:bg-slate-900/60">
                                    {row.map((cell, cIdx) => (
                                      <td key={cIdx} className="px-3.5 py-2.5 font-medium">{cell}</td>
                                    ))}
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Interactive Quick Concept Quiz */}
      <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 space-y-4 shadow-lg">
        <div className="flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-indigo-400" />
          <h3 className="text-base font-bold text-white">
            Uji Pemahaman Cepat (Kuis Konsep)
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {conceptQuizzes.map((quiz, qIdx) => {
            const hasAnswered = selectedAnswers[qIdx] !== undefined;
            const isCorrect = selectedAnswers[qIdx] === quiz.correct;

            return (
              <div key={qIdx} className="bg-slate-950 p-4 rounded-lg border border-slate-800 flex flex-col justify-between space-y-3">
                <div className="space-y-2">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-indigo-600/20 text-indigo-300 border border-indigo-500/30">
                    Soal #{qIdx + 1}
                  </span>
                  <p className="text-xs font-semibold text-slate-200 leading-snug">
                    {quiz.question}
                  </p>
                </div>

                <div className="space-y-1.5 pt-2 border-t border-slate-800">
                  {quiz.options.map((opt, oIdx) => (
                    <button
                      key={oIdx}
                      onClick={() => setSelectedAnswers({ ...selectedAnswers, [qIdx]: oIdx })}
                      className={`w-full text-left p-2 rounded text-[11px] font-medium transition-all cursor-pointer ${
                        selectedAnswers[qIdx] === oIdx
                          ? oIdx === quiz.correct
                            ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/50'
                            : 'bg-rose-500/20 text-rose-300 border border-rose-500/50'
                          : 'bg-slate-900 text-slate-300 hover:bg-slate-850 border border-slate-800'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>

                {hasAnswered && (
                  <div className={`p-2.5 rounded text-[11px] ${isCorrect ? 'bg-emerald-950 text-emerald-300 border border-emerald-800' : 'bg-rose-950 text-rose-300 border border-rose-800'}`}>
                    <strong className="block font-bold">{isCorrect ? '✓ Tepat Sekali!' : '✕ Belum Tepat'}</strong>
                    {quiz.explanation}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
