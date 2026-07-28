export type NavigationTab = 
  | 'tujuan' 
  | 'materi' 
  | 'simulasi-enzim' 
  | 'simulasi-katabolisme' 
  | 'simulasi-anabolisme' 
  | 'lkpd' 
  | 'referensi';

// --- Enzyme Simulator State ---
export type EnzymeType = 'katalase' | 'pepsin' | 'amilase' | 'tripsin';
export type InhibitorType = 'none' | 'kompetitif' | 'non-kompetitif';
export type EnzymeModel = 'lock-key' | 'induced-fit';

export interface EnzymeState {
  type: EnzymeType;
  temperature: number; // 0 - 100 °C
  ph: number; // 1 - 14
  substrateConc: number; // 0 - 100 mM
  enzymeConc: number; // 10 - 100 uM
  inhibitorType: InhibitorType;
  inhibitorConc: number; // 0 - 50 uM
  model: EnzymeModel;
}

// --- Catabolism Simulator State ---
export type RespirationPath = 'aerob' | 'laktat' | 'alkohol';

export interface CatabolismState {
  glucoseMoles: number; // 1 - 10 mol
  oxygenAvailable: boolean; // O2 presence
  mitochondriaHealth: number; // 0 - 100 %
  pathway: RespirationPath;
  currentStep: number; // 0: Glikolisis, 1: Dekarboksilasi Oksidatif, 2: Siklus Krebs, 3: Transpor Elektron
}

// --- Anabolism Simulator State ---
export type LightSpectrum = 'putih' | 'merah' | 'biru' | 'hijau';
export type PlantType = 'C3' | 'C4' | 'CAM' | 'kemosintesis';

export interface AnabolismState {
  lightIntensity: number; // 0 - 1000 lux
  spectrum: LightSpectrum;
  co2Concentration: number; // 0 - 1000 ppm
  temperature: number; // 10 - 50 °C
  waterAvailability: number; // 0 - 100 %
  plantType: PlantType;
}

// --- LKPD State ---
export interface StudentIdentity {
  name: string;
  className: string;
  studentNumber: string;
  school: string;
  date: string;
}

export interface LkpdAnswers {
  // Experiment 1: Enzyme
  exp1TempObs: string;
  exp1PhObs: string;
  exp1InhibitorObs: string;
  exp1Analysis: string;
  
  // Experiment 2: Catabolism
  exp2AerobAtp: string;
  exp2AnaerobAtp: string;
  exp2Comparison: string;
  exp2Analysis: string;

  // Experiment 3: Anabolism
  exp3LightObs: string;
  exp3SpectrumObs: string;
  exp3Co2Obs: string;
  exp3Analysis: string;

  // Synthesis & Quiz
  quiz1: string;
  quiz2: string;
  quiz3: string;
  quiz4: string;
  reflection: string;
}
