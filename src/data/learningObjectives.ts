export interface LearningObjective {
  id: string;
  code: string;
  title: string;
  description: string;
  indicators: string[];
  competencies: string[];
}

export const LEARNING_OBJECTIVES: LearningObjective[] = [
  {
    id: 'enzim',
    code: 'TP 3.1',
    title: 'Menganalisis Struktur, Sifat, Cara Kerja, dan Faktor yang Mempengaruhi Enzim',
    description: 'Peserta didik dapat menganalisis komponen biokatalisator sel (enzim), mekanisme kerja substrat-enzim (Lock & Key dan Induced Fit), serta pengaruh variabel lingkungan terhadap laju reaksi enzimatis melalui simulasi laboratorium digital.',
    indicators: [
      'Menjelaskan komponen penyusun enzim (Apoenzim dan Koenzim/Kofaktor/Gugus Prostetik).',
      'Membandingkan hipotesis Lock and Key (Kunci dan Gembok) dengan Induced Fit (Induksi Pas).',
      'Menganalisis grafik hubungan antara suhu, pH, konsentrasi substrat, dan inhibitor terhadap laju reaksi.',
      'Membedakan mekanisme dan dampak Inhibitor Kompetitif vs Inhibitor Non-Kompetitif.'
    ],
    competencies: ['Sains & Penalaran Kritis', 'Analisis Grafik Biokimia', 'Eksperimentasi Simulatif']
  },
  {
    id: 'katabolisme',
    code: 'TP 3.2',
    title: 'Menganalisis Tahapan Katabolisme Karbohidrat (Respirasi Aerob & Anaerob)',
    description: 'Peserta didik dapat menguraikan tahapan jalur pemecahan glukosa pada respirasi aerob (Glikolisis, Dekarboksilasi Oksidatif, Siklus Krebs, Transpor Elektron) dan respirasi anaerob (Fermentasi Asam Laktat & Alkohol) beserta neraca pembentukan ATP.',
    indicators: [
      'Mengidentifikasi lokasi, bahan dasar, hasil akhir, dan jumlah energi (ATP, NADH, FADH2) pada setiap tahapan respirasi aerob.',
      'Menghitung total perolehan energi bersih (36 - 38 ATP) melalui mekanisme kemiosmosis transpor elektron.',
      'Membandingkan respirasi aerob dan anaerob dari aspek kebutuhan Oksigen, lokasi reaksi, acceptor elektron akhir, dan efisiensi produksi ATP.',
      'Menganalisis proses fermentasi asam laktat pada sel otot dan fermentasi alkohol pada khamir (Saccharomyces cerevisiae).'
    ],
    competencies: ['Penghitungan Neraca Energi', 'Pemetaan Jalur Metabolik', 'Analisis Fisiologis Sel']
  },
  {
    id: 'anabolisme',
    code: 'TP 3.3',
    title: 'Menganalisis Proses Anabolisme (Fotosintesis dan Kemosintesis)',
    description: 'Peserta didik mampu menganalisis mekanisme pembentukan molekul kompleks glukosa pada tumbuhan melalui Reaksi Terang (Fotofosforilasi) dan Reaksi Gelap (Siklus Calvin), serta memahami jalur kemosintesis pada mikroorganisme.',
    indicators: [
      'Menjelaskan peran klorofil dan spektrum gelombang cahaya dalam reaksi fotolisis air dan transpor elektron nonsiklik/siklik.',
      'Menguraikan tahapan Reaksi Gelap (Fiksasi CO2 oleh RuBP, Reduksi PGA menjadi PGAL, dan Regenerasi RuBP).',
      'Menganalisis pengaruh variabel intensitas cahaya, warna spektrum cahaya, konsentrasi CO2, dan suhu terhadap laju fotosintesis (Simulasi Uji Ingenhousz).',
      'Membedakan proses fotosintesis pada tumbuhan C3, C4, CAM serta mekanisme kemosintesis pada bakteri nitrifikasi.'
    ],
    competencies: ['Observasi Eksperimen Digital', 'Pemahaman Bioenergetika', 'Sintesis Konsep Biologi Sel']
  }
];
