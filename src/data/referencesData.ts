export interface ReferenceItem {
  id: string;
  authors: string;
  year: string;
  title: string;
  publisher: string;
  category: string;
  description: string;
}

export const REFERENCES_LIST: ReferenceItem[] = [
  {
    id: 'campbell',
    authors: 'Urry, L. A., Cain, M. L., Wasserman, S. A., Minorsky, P. V., & Orr, R. B.',
    year: '2021',
    title: 'Campbell Biology (12th Edition)',
    publisher: 'Pearson Education, Inc., New York',
    category: 'Buku Teks Biologi Internasional',
    description: 'Acuan utama pemahaman mekanisme metabolisme sel, kinetika enzim, respirasi seluler, dan jalur fotosintesis tingkat universitas dan Olimpiade Biologi.'
  },
  {
    id: 'kemendikbud',
    authors: 'Kementerian Pendidikan, Kebudayaan, Riset, dan Teknologi RI',
    year: '2022',
    title: 'Buku Teks Utama Biologi SMA/MA Kelas XI & XII (Kurikulum Merdeka)',
    publisher: 'Pusat Perbukuan Badan Standar, Kurikulum, dan Asesmen Pendidikan Kemendikbudristek, Jakarta',
    category: 'Kurikulum Nasional Indonesia',
    description: 'Panduan standar Capaian Pembelajaran (CP) dan Alur Tujuan Pembelajaran (ATP) Biologi SMA tingkat nasional.'
  },
  {
    id: 'alberts',
    authors: 'Alberts, B., Heald, R., Johnson, A., Morgan, D., Raff, M., Roberts, K., & Walter, P.',
    year: '2022',
    title: 'Molecular Biology of the Cell (7th Edition)',
    publisher: 'W. W. Norton & Company, London',
    category: 'Biologi Seluler & Biokimia',
    description: 'Rujukan mendalam mengenai struktur mitokondria, kloroplas, kemiosmosis, dan kompleks ATP Synthase.'
  },
  {
    id: 'erlangga',
    authors: 'Irnaningtyas & Istiadi, Y.',
    year: '2023',
    title: 'Biologi untuk SMA/MA Kelas XII',
    publisher: 'Penerbit Erlangga, Jakarta',
    category: 'Buku Pendamping Pembelajaran SMA',
    description: 'Buku acuan latihan soal, panduan praktikum enzim katatase, uji Ingenhousz, dan perhitungan ATP respirasi.'
  }
];
