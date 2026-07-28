export interface TheoryTopic {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  content: {
    summary: string;
    subsections: {
      title: string;
      description: string;
      points?: string[];
      table?: { headers: string[]; rows: string[][] };
      formula?: string;
    }[];
  };
}

export const BIOLOGY_THEORY: TheoryTopic[] = [
  {
    id: 'enzim-theory',
    title: '1. Enzim (Biokatalisator Organik)',
    subtitle: 'Struktur, Sifat, Cara Kerja, dan Faktor Pengaruh',
    badge: 'Kinetika Enzim',
    content: {
      summary: 'Enzim adalah protein spesifik yang bertindak sebagai katalisator biologis (biokatalisator) untuk mempercepat laju reaksi metabolisme sel tanpa ikut bereaksi atau berubah secara permanen. Enzim menurunkan Energi Aktivasi (Ea) yang dibutuhkan agar reaksi berjalan lebih cepat.',
      subsections: [
        {
          title: 'Komponen Penyusun Enzim (Holoenzim)',
          description: 'Enzim lengkap yang aktif secara fungsional disebut Holoenzim, terdiri atas dua bagian utama:',
          points: [
            'Apoenzim: Bagian protein yang bersifat termolabil (peka terhadap suhu dan pH) serta menentukan spesifisitas substrat.',
            'Kofaktor: Bagian non-protein yang bersifat termostabil. Terdiri atas Koenzim (molekul organik kompleks seperti NAD+, FAD, Koenzim A, Vitamin B) dan Gugus Prostetik/Ion Logam (molekul anorganik seperti Fe2+, Mg2+, Zn2+).'
          ]
        },
        {
          title: 'Mekanisme Cara Kerja Enzim',
          description: 'Enzim bekerja dengan cara mengikat substrat pada Sisi Aktif (Active Site) untuk membentuk Kompleks Enzim-Substrat.',
          points: [
            'Lock and Key Model (Emil Fischer, 1894): Sisi aktif enzim dianggap kaku (rigid) dan sudah pas secara spesifik dengan bentuk substrat, mirip kunci dengan gemboknya.',
            'Induced Fit Model (Daniel Koshland, 1958): Sisi aktif enzim bersifat fleksibel. Saat substrat mendekat, sisi aktif akan menyesuaikan bentuk konformasinya agar mencengkeram substrat dengan presisi.'
          ]
        },
        {
          title: 'Faktor-Faktor yang Mempengaruhi Aktivitas Enzim',
          description: 'Aktivitas katalitik enzim dipengaruhi secara ketat oleh kondisi fisiologis lingkungan sel:',
          table: {
            headers: ['Faktor', 'Pengaruh & Kondisi Optimum', 'Dampak Kondisi Ekstrem'],
            rows: [
              ['Suhu / Temperatur', 'Aktivitas meningkat hingga suhu optimum (umumnya 35°C–40°C pada manusia).', 'Suhu sangat tinggi (>60°C) menyebabkan Denaturasi (kerusakan struktur 3D protein). Suhu dingin (<0°C) menginaktifkan enzim sementara.'],
              ['pH (Derajat Keasaman)', 'Setiap enzim memiliki pH optimum spesifik (Pepsin: pH 1.5–2, Amylase: pH 6.8–7, Trypsin: pH 8).', 'pH terlalu asam atau basa merusak ikatan ionik dan hidrogen pada apoenzim, memicu denaturasi.'],
              ['Konsentrasi Substrat', 'Laju reaksi meningkat seiring bertambahnya substrat hingga mencapai Vmax (Titik Jenuh/Saturasi).', 'Pada Vmax, seluruh sisi aktif enzim telah terikat oleh substrat, sehingga laju reaksi konstan.'],
              ['Inhibitor (Penghambat)', 'Molekul penekan aktivitas enzim.', 'Inhibitor Kompetitif bersaing merebut sisi aktif. Inhibitor Non-Kompetitif terikat pada sisi Alosterik dan mengubah bentuk sisi aktif.']
            ]
          }
        }
      ]
    }
  },
  {
    id: 'katabolisme-theory',
    title: '2. Katabolisme Karbohidrat',
    subtitle: 'Respirasi Aerob & Anaerob (Fermentasi)',
    badge: 'Bioenergetika Sel',
    content: {
      summary: 'Katabolisme adalah reaksi pemecahan/penguraian molekul kompleks (seperti glukosa) menjadi molekul sederhana disertai pelepasan energi berupa ATP (Eksergonik). Katabolisme karbohidrat terjadi melalui respirasi aerob jika tersedia oksigen, atau respirasi anaerob/fermentasi jika tanpa oksigen.',
      subsections: [
        {
          title: 'Persamaan Reaksi Umum Respirasi Aerob',
          description: 'Pemecahan 1 molekul glukosa memerlukan 6 molekul O2 untuk menghasilkan energi maksimum.',
          formula: 'C6H12O6 + 6 O2 ➔ 6 CO2 + 6 H2O + 38 ATP (Gross) / 36-38 ATP (Net)'
        },
        {
          title: '4 Tahapan Utama Respirasi Aerob',
          description: 'Proses pembentukan ATP secara bertahap dalam sel aerobik:',
          table: {
            headers: ['Tahapan', 'Lokasi Reaksi', 'Bahan Input', 'Hasil Utama & Energi'],
            rows: [
              ['1. Glikolisis', 'Sitosol / Sitolpasma', '1 Glukosa (6C)', '2 Asam Piruvat (3C) + 2 ATP + 2 NADH'],
              ['2. Dekarboksilasi Oksidatif', 'Matriks Mitokondria', '2 Asam Piruvat (3C)', '2 Asetil-KoA (2C) + 2 CO2 + 2 NADH'],
              ['3. Siklus Krebs (Asam Sitrat)', 'Matriks Mitokondria', '2 Asetil-KoA (2C)', '4 CO2 + 2 ATP + 6 NADH + 2 FADH2'],
              ['4. Transpor Elektron & Kemiosmosis', 'Membran Dalam (Krista) Mitokondria', '10 NADH + 2 FADH2 + O2', '34 ATP + 6 H2O (1 NADH = 3 ATP, 1 FADH2 = 2 ATP)']
            ]
          }
        },
        {
          title: 'Respirasi Anaerob / Fermentasi',
          description: 'Jika Oksigen bebas tidak tersedia ($O_2$ tidak ada), sel melakukan fermentasi di sitosol untuk meregenerasi NAD+ agar glikolisis tetap berjalan.',
          points: [
            'Fermentasi Asam Laktat: Glukosa ➔ Glikolisis (2 Piruvat + 2 ATP) ➔ 2 Asam Laktat + 2 ATP (Terjadi pada sel otot saat kerja keras berlebih dan bakteri laktat). Mengakibatkan pegal/kelelahan otot.',
            'Fermentasi Alkohol: Glukosa ➔ Glikolisis (2 Piruvat + 2 ATP) ➔ 2 Asetaldehida + 2 CO2 ➔ 2 Etanol + 2 ATP + 2 CO2 (Terjadi pada khamir Saccharomyces / Ragi roti & tape).'
          ]
        }
      ]
    }
  },
  {
    id: 'anabolisme-theory',
    title: '3. Anabolisme (Fotosintesis & Kemosintesis)',
    subtitle: 'Reaksi Terang, Reaksi Gelap (Calvin), & Kemosintesis',
    badge: 'Asimilasi Karbon',
    content: {
      summary: 'Anabolisme adalah reaksi penyusunan/sintesis molekul sederhana menjadi molekul kompleks yang memerlukan pasokan energi (Endergonik). Contoh utama adalah Fotosintesis pada tumbuhan hijau dan Kemosintesis pada bakteri tertentu.',
      subsections: [
        {
          title: 'Persamaan Reaksi Umum Fotosintesis',
          description: 'Penggunaan energi foton cahaya matahari untuk mereaksikan H2O dan CO2 menjadi Karbohidrat.',
          formula: '6 CO2 + 6 H2O + Energi Cahaya (Foton) ➔ C6H12O6 + 6 O2'
        },
        {
          title: 'Dua Tahapan Fotosintesis',
          description: 'Fotosintesis berlangsung di kloroplas secara terorganisir dalam 2 tahap utama:',
          table: {
            headers: ['Aspek Pembeda', 'Reaksi Terang (Light Reaction)', 'Reaksi Gelap (Siklus Calvin)'],
            rows: [
              ['Lokasi di Kloroplas', 'Membran Tilakoid / Grana', 'Stroma'],
              ['Kebutuhan Cahaya', 'Mutlak memerlukan foton cahaya matahari', 'Tidak butuh cahaya langsung (menggunakan energi Reaksi Terang)'],
              ['Proses Utama', 'Fotolisis air (H2O ➔ 2H+ + 1/2 O2 + 2e-) & Fotofosforilasi Elektron (Siklik & Nonsiklik)', 'Fiksasi CO2 oleh RuBP, Reduksi PGA menjadi PGAL, dan Regenerasi RuBP'],
              ['Bahan Masukan', 'H2O, NADP+, ADP + Pi, Cahaya', 'CO2, ATP, NADPH'],
              ['Hasil Akhir', 'O2, ATP, NADPH', 'Glukosa (G3P / PGAL), ADP, NADP+']
            ]
          }
        },
        {
          title: 'Kemosintesis',
          description: 'Anabolisme yang menggunakan energi kimia hasil oksidasi senyawa anorganik (bukan energi cahaya) untuk menyusun molekul organik.',
          points: [
            'Bakteri Nitrifikasi (Nitrosomonas & Nitrosococcus): Mengoksidasi Amonia (NH3) menjadi Nitrit (HNO2).',
            'Bakteri Nitrat (Nitrobacter): Mengoksidasi Nitrit (HNO2) menjadi Nitrat (HNO3).',
            'Bakteri Belerang (Thiobacillus): Mengoksidasi H2S / Belerang menjadi Asam Sulfat.'
          ]
        }
      ]
    }
  }
];
