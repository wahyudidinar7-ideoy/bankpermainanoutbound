export type AgeCategory =
  | 'Anak-anak (6–11 th)'
  | 'Remaja (12–17 th)'
  | 'Dewasa / Korporat (18+ th)'
  | 'Semua Usia';

export type DifficultyLevel = 'Mudah' | 'Menengah' | 'Menantang';

export type GameFunction =
  | 'Ice Breaking'
  | 'Kerjasama Tim'
  | 'Komunikasi Efektif'
  | 'Kepemimpinan'
  | 'Problem Solving'
  | 'Trust Building'
  | 'Fokus & Ketangkasan';

export type EquipmentTier =
  | 'Tanpa Alat'
  | 'Alat Sederhana'
  | 'Alat Khusus Outbound';

export type RiskLevel =
  | 'Rendah'
  | 'Sedang'
  | 'Tinggi (Pengawasan Ketat)';

export type StepPhase =
  | 'Persiapan'
  | 'Briefing & Aturan'
  | 'Pelaksanaan'
  | 'Debriefing';

export interface GameStep {
  phase: StepPhase;
  title: string;
  instruction: string;
}

export interface SafetyGuide {
  riskLevel: RiskLevel;
  areaRequirements: string;
  precautions: string[];
  contraindications: string[];
}

export type VisualFormation =
  | 'circle'
  | 'relay'
  | 'arena'
  | 'two-rows'
  | 'station'
  | 'assembly';

export interface VisualBlueprint {
  formation: VisualFormation;
  dimensions: string;
  keyElements: string[];
  flowCaption: string;
}

export interface OutboundGame {
  id: string;
  title: string;
  summary: string;
  ageCategory: AgeCategory;
  durationMinutes: {
    min: number;
    max: number;
  };
  participants: {
    min: number;
    max: number;
  };
  difficulty: DifficultyLevel;
  functions: GameFunction[];
  equipmentTier: EquipmentTier;
  equipment: string[];
  purpose: string;
  learningOutcomes: string[];
  steps: GameStep[];
  safetyGuide: SafetyGuide;
  facilitatorTips: string;
  visualBlueprint?: VisualBlueprint;
  source: 'kurasi' | 'ai';
  createdAt: string;
}

export interface GenerateGameRequest {
  focusFunction: GameFunction;
  ageCategory: AgeCategory;
  durationTarget: number;
  difficulty: DifficultyLevel;
  availableEquipment: string;
  participantCount: string;
  extraContext: string;
}

export const AGE_CATEGORIES: AgeCategory[] = [
  'Anak-anak (6–11 th)',
  'Remaja (12–17 th)',
  'Dewasa / Korporat (18+ th)',
  'Semua Usia',
];

export const DIFFICULTY_LEVELS: DifficultyLevel[] = [
  'Mudah',
  'Menengah',
  'Menantang',
];

export const GAME_FUNCTIONS: GameFunction[] = [
  'Ice Breaking',
  'Kerjasama Tim',
  'Komunikasi Efektif',
  'Kepemimpinan',
  'Problem Solving',
  'Trust Building',
  'Fokus & Ketangkasan',
];

export const EQUIPMENT_TIERS: EquipmentTier[] = [
  'Tanpa Alat',
  'Alat Sederhana',
  'Alat Khusus Outbound',
];
