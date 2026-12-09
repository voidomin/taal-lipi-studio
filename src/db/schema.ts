import { LayaSubdivision } from '../core/tihai/tihaiCalculator';

export type InstrumentKind = 'tabla';

export type TablaCompositionType =
  | 'kayda'
  | 'rela'
  | 'peshkar'
  | 'tukda'
  | 'chakradar'
  | 'paran'
  | 'gat'
  | 'uthan'
  | 'laggi'
  | 'tihai'
  | 'theka';

export type Gharana =
  | 'Delhi'
  | 'Ajrada'
  | 'Farrukhabad'
  | 'Lucknow'
  | 'Benares'
  | 'Punjab'
  | 'Traditional';

export type SectionRole = 'kayda' | 'palta' | 'tihai' | 'mukhra' | 'body';

export interface CompositionSection {
  id: string;
  role: SectionRole;
  title: string;
  layaMultiplier: LayaSubdivision;
  cells: string[][];
  notes?: string;
}

export type SyllabusLevel = 'foundation' | 'intermediate' | 'concert';

export interface TablaComposition {
  id: string;
  instrument: InstrumentKind;
  title: string;
  type: TablaCompositionType;
  taalId: string;
  gharana: Gharana;
  syllabusLevel?: SyllabusLevel;
  defaultBpm: number;
  tags: string[];
  notes: string;
  isFavorite: boolean;
  sections: CompositionSection[];
  createdAt: number;
  updatedAt: number;
}

export interface RiyaazSessionLog {
  id: string;
  dateKey: string; // YYYY-MM-DD
  taalId: string;
  compositionId?: string;
  compositionTitle: string;
  durationSec: number;
  avartansPlayed: number;
  maxBpm: number;
  createdAt: number;
}

export interface CustomStrokeRecord {
  category: string; // 'na' | 'tin' | 'tun' | 'ti' | 'ge' | 'ke' | 'kat'
  fileName: string;
  audioBlob: Blob;
  updatedAt: number;
}

export interface PracticeAudioTake {
  id: string;
  title: string;
  taalId: string;
  bpm: number;
  durationSec: number;
  layaStabilityPct?: number;
  audioBlob: Blob;
  createdAt: number;
}

export const GHARANAS: Gharana[] = [
  'Delhi',
  'Ajrada',
  'Farrukhabad',
  'Lucknow',
  'Benares',
  'Punjab',
  'Traditional',
];
