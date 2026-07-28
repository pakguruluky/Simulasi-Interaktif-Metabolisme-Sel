import React, { useState } from 'react';
import { StudentIdentity, LkpdAnswers } from '../types';
import { FileText, Printer, Save, UserCheck } from 'lucide-react';

export const LkpdDigital: React.FC = () => {
  const [identity, setIdentity] = useState<StudentIdentity>({
    name: 'Ahmad Fauzi',
    className: 'XII MIPA 1',
    studentNumber: '04',
    school: 'SMA Negeri 1 Jakarta',
    date: new Date().toISOString().split('T')[0]
  });

  const [answers, setAnswers] = useState<LkpdAnswers>({
    exp1TempObs: 'Pada suhu 37°C katalase bekerja paling cepat. Pada suhu 70°C laju reaksi menjadi 0% karena terdenaturasi.',
    exp1PhObs: 'Katalase optimum pada pH 7. Pepsin di lambung optimum pada pH 2.',
    exp1InhibitorObs: 'Inhibitor kompetitif bersaing di sisi aktif, sedangkan non-kompetitif mengubah bentuk sisi aktif dari alosterik.',
    exp1Analysis: 'Enzim Katalase terbukti sensitif terhadap perubahan suhu dan pH karena apoenzim tersusun atas protein.',

    exp2AerobAtp: 'Respirasi aerobik menghasilkan total bersih 36-38 ATP per molekul glukosa.',
    exp2AnaerobAtp: 'Fermentasi asam laktat/alkohol hanya menghasilkan 2 ATP per molekul glukosa.',
    exp2Comparison: 'Respirasi aerob butuh Oksigen di mitokondria, sedangkan fermentasi terjadi anaerob di sitosol.',
    exp2Analysis: 'Efisiensi energi respirasi aerob jauh lebih tinggi (38 ATP vs 2 ATP) dibanding fermentasi.',

    exp3LightObs: 'Intensitas cahaya semakin tinggi meningkatkan laju gelembung O2 hingga titik jenuh (saturasi).',
    exp3SpectrumObs: 'Spektrum cahaya merah dan biru menghasilkan gelembung O2 paling banyak, hijau paling rendah.',
    exp3Co2Obs: 'Penambahan NaHCO3 (sumber CO2) mempercepat laju fotosintesis.',
    exp3Analysis: 'Laju fotosintesis dibatasi oleh faktor intensitas cahaya, spektrum warna, konsentrasi CO2, dan suhu.',

    quiz1: 'Apoenzim adalah bagian protein enzim yang peka suhu, kofaktor adalah komponen non-protein.',
    quiz2: 'Reaksi terang terjadi di membran tilakoid merubah H2O menjadi O2 + ATP + NADPH.',
    quiz3: 'Transpor elektron menghasilkan paling banyak ATP melalui prinsip kemiosmosis ATP Synthase.',
    quiz4: 'Laktat menumpuk di otot saat kerja fisik berat tanpa oksigen memicu pegal.',
    reflection: 'Melalui simulasi ini saya memahami bahwa metabolisme sel diatur secara presisi oleh enzim dan ketersediaan energi.'
  });

  const [isSaved, setIsSaved] = useState(false);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      {/* Action Header & Print Controls (Hidden when printing) */}
      <div className="bg-slate-900 p-6 rounded-xl border border-slate-700 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4 print:hidden">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 text-xs font-semibold mb-2">
            <FileText className="w-3.5 h-3.5" />
            <span>LKPD Interaktif Terintegrasi</span>
          </div>
          <h2 className="text-xl font-bold text-white tracking-tight">
            Lembar Kerja Peserta Didik (LKPD) Digital
          </h2>
          <p className="text-xs text-slate-300 mt-1 max-w-2xl leading-relaxed">
            Isi data identitas, lengkapi hasil pengamatan simulasi laboratorium, dan cetak / unduh sebagai berkas laporan PDF resmi.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => {
              setIsSaved(true);
              setTimeout(() => setIsSaved(false), 3000);
            }}
            className="px-4 py-2.5 rounded-lg bg-slate-950 hover:bg-slate-800 text-slate-200 border border-slate-800 text-xs font-bold flex items-center gap-2 transition-colors cursor-pointer"
          >
            <Save className="w-4 h-4 text-indigo-400" />
            <span>{isSaved ? 'Jawaban Tersimpan!' : 'Simpan Draf'}</span>
          </button>

          <button
            onClick={handlePrint}
            className="px-5 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg text-xs font-bold flex items-center gap-2 transition-all cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>Unduh / Cetak LKPD PDF</span>
          </button>
        </div>
      </div>

      {/* Actual Printable Document Paper */}
      <div className="bg-slate-900 p-6 sm:p-10 rounded-xl border border-slate-800 shadow-2xl space-y-8 print:bg-white print:text-black print:p-0 print:border-none print:shadow-none">
        {/* Official Header */}
        <div className="border-b-2 border-indigo-500 pb-6 text-center space-y-2">
          <h1 className="text-xl sm:text-2xl font-black text-white print:text-black tracking-wide uppercase">
            LEMBAR KERJA PESERTA DIDIK (LKPD)
          </h1>
          <h2 className="text-sm font-bold text-indigo-400 print:text-indigo-900">
            Eksperimentasi Simulasi Biokimia & Metabolisme Sel (Enzim, Katabolisme, Anabolisme)
          </h2>
          <p className="text-xs text-slate-400 print:text-gray-600">
            Mata Pelajaran: Biologi SMA/MA • Tingkat: Kelas XI / XII
          </p>
        </div>

        {/* Student Identity Form Input Grid */}
        <div className="bg-slate-950 p-5 rounded-lg border border-slate-800 print:bg-gray-50 print:border-gray-300 print:text-black space-y-4">
          <h3 className="text-xs font-bold text-white print:text-black uppercase tracking-wider flex items-center gap-2">
            <UserCheck className="w-4 h-4 text-indigo-400 print:text-indigo-600" />
            Identitas Peserta Didik
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-xs">
            <div>
              <label className="block text-slate-300 print:text-gray-700 font-semibold mb-1">Nama Lengkap Siswa:</label>
              <input
                type="text"
                value={identity.name}
                onChange={(e) => setIdentity({ ...identity, name: e.target.value })}
                className="w-full bg-slate-900 print:bg-white border border-slate-800 print:border-gray-400 text-white print:text-black rounded-md p-2 font-medium focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-slate-300 print:text-gray-700 font-semibold mb-1">Kelas / Rombel:</label>
              <input
                type="text"
                value={identity.className}
                onChange={(e) => setIdentity({ ...identity, className: e.target.value })}
                className="w-full bg-slate-900 print:bg-white border border-slate-800 print:border-gray-400 text-white print:text-black rounded-md p-2 font-medium focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-slate-300 print:text-gray-700 font-semibold mb-1">Nomor Absen:</label>
              <input
                type="text"
                value={identity.studentNumber}
                onChange={(e) => setIdentity({ ...identity, studentNumber: e.target.value })}
                className="w-full bg-slate-900 print:bg-white border border-slate-800 print:border-gray-400 text-white print:text-black rounded-md p-2 font-medium focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-slate-300 print:text-gray-700 font-semibold mb-1">Nama Sekolah:</label>
              <input
                type="text"
                value={identity.school}
                onChange={(e) => setIdentity({ ...identity, school: e.target.value })}
                className="w-full bg-slate-900 print:bg-white border border-slate-800 print:border-gray-400 text-white print:text-black rounded-md p-2 font-medium focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-slate-300 print:text-gray-700 font-semibold mb-1">Tanggal Praktikum:</label>
              <input
                type="date"
                value={identity.date}
                onChange={(e) => setIdentity({ ...identity, date: e.target.value })}
                className="w-full bg-slate-900 print:bg-white border border-slate-800 print:border-gray-400 text-white print:text-black rounded-md p-2 font-medium focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>
        </div>

        {/* Section 1: Enzyme Worksheet */}
        <div className="space-y-4">
          <h3 className="text-sm font-bold text-white print:text-indigo-900 border-b border-slate-800 print:border-indigo-200 pb-2">
            KEGIATAN 1: Eksperimen Kinetika Enzim Katalase & Pengaruh Faktor Lingkungan
          </h3>

          <div className="space-y-3 text-xs">
            <div>
              <label className="block text-slate-300 print:text-gray-800 font-semibold mb-1">
                1.1. Hasil Pengamatan Pengaruh Suhu terhadap Laju Reaksi Enzim Katalase:
              </label>
              <textarea
                rows={2}
                value={answers.exp1TempObs}
                onChange={(e) => setAnswers({ ...answers, exp1TempObs: e.target.value })}
                className="w-full bg-slate-950 print:bg-white border border-slate-800 print:border-gray-400 text-slate-200 print:text-black p-2.5 rounded-md focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-slate-300 print:text-gray-800 font-semibold mb-1">
                1.2. Analisis Perbandingan Inhibitor Kompetitif vs Non-Kompetitif:
              </label>
              <textarea
                rows={2}
                value={answers.exp1InhibitorObs}
                onChange={(e) => setAnswers({ ...answers, exp1InhibitorObs: e.target.value })}
                className="w-full bg-slate-950 print:bg-white border border-slate-800 print:border-gray-400 text-slate-200 print:text-black p-2.5 rounded-md focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>
        </div>

        {/* Section 2: Catabolism Worksheet */}
        <div className="space-y-4">
          <h3 className="text-sm font-bold text-white print:text-indigo-900 border-b border-slate-800 print:border-indigo-200 pb-2">
            KEGIATAN 2: Penghitungan Neraca ATP Respirasi Aerob vs Fermentasi
          </h3>

          <div className="space-y-3 text-xs">
            <div>
              <label className="block text-slate-300 print:text-gray-800 font-semibold mb-1">
                2.1. Rincian Jumlah ATP yang Dihasilkan pada Respirasi Aerobik Sempurna (1 Mol Glukosa):
              </label>
              <textarea
                rows={2}
                value={answers.exp2AerobAtp}
                onChange={(e) => setAnswers({ ...answers, exp2AerobAtp: e.target.value })}
                className="w-full bg-slate-950 print:bg-white border border-slate-800 print:border-gray-400 text-slate-200 print:text-black p-2.5 rounded-md focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-slate-300 print:text-gray-800 font-semibold mb-1">
                2.2. Mengapa Fermentasi Asam Laktat Hanya Menghasilkan 2 ATP? Jelaskan Perbedaannya!
              </label>
              <textarea
                rows={2}
                value={answers.exp2Comparison}
                onChange={(e) => setAnswers({ ...answers, exp2Comparison: e.target.value })}
                className="w-full bg-slate-950 print:bg-white border border-slate-800 print:border-gray-400 text-slate-200 print:text-black p-2.5 rounded-md focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>
        </div>

        {/* Section 3: Anabolism Worksheet */}
        <div className="space-y-4">
          <h3 className="text-sm font-bold text-white print:text-indigo-900 border-b border-slate-800 print:border-indigo-200 pb-2">
            KEGIATAN 3: Analisis Faktor Pembatas Fotosintesis (Simulasi Uji Ingenhousz)
          </h3>

          <div className="space-y-3 text-xs">
            <div>
              <label className="block text-slate-300 print:text-gray-800 font-semibold mb-1">
                3.1. Pengaruh Warna Spektrum Cahaya terhadap Gelembung O2 yang Dihasilkan:
              </label>
              <textarea
                rows={2}
                value={answers.exp3SpectrumObs}
                onChange={(e) => setAnswers({ ...answers, exp3SpectrumObs: e.target.value })}
                className="w-full bg-slate-950 print:bg-white border border-slate-800 print:border-gray-400 text-slate-200 print:text-black p-2.5 rounded-md focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-slate-300 print:text-gray-800 font-semibold mb-1">
                3.2. Refleksi dan Kesimpulan Pembelajaran Metabolisme Sel:
              </label>
              <textarea
                rows={3}
                value={answers.reflection}
                onChange={(e) => setAnswers({ ...answers, reflection: e.target.value })}
                className="w-full bg-slate-950 print:bg-white border border-slate-800 print:border-gray-400 text-slate-200 print:text-black p-2.5 rounded-md focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>
        </div>

        {/* Teacher Validation & Signature Block (Visible when printed) */}
        <div className="hidden print:grid grid-cols-2 gap-8 pt-12 border-t border-gray-300 text-center text-xs">
          <div>
            <p className="font-semibold text-gray-700">Paraf / Tanda Tangan Siswa,</p>
            <div className="h-16" />
            <p className="font-bold underline text-black">({identity.name || 'Siswa'})</p>
          </div>

          <div>
            <p className="font-semibold text-gray-700">Tanggal & Penilaian Guru Biologi,</p>
            <div className="h-16" />
            <p className="font-bold underline text-black">(_______________________)</p>
            <p className="text-[10px] text-gray-500">NIP. Guru Pengampu</p>
          </div>
        </div>

        {/* Mandatory Footer string */}
        <div className="pt-6 border-t border-slate-800 print:border-gray-300 text-center text-xs text-slate-400 print:text-gray-700 font-semibold">
          @Copyright by. Pak GuruAI
        </div>
      </div>
    </div>
  );
};
