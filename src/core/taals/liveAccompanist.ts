import {
  buildLayakariDemoCells,
  LAYAKARI_BY_ID,
  LayakariId,
  LayakariSpec,
} from './layakari';
import {
  buildDefaultPallaBols,
  calculateTihaiSolutions,
} from '../tihai/tihaiCalculator';

export interface LaggiPatternSpec {
  id: string;
  taalId: string;
  label: string;
  description: string;
  cells: string[][];
}

export interface ScheduledFillPlan {
  cells: string[][];
  label: string;
  triggerStep: number;
  waitBeats: number;
  length: number;
}

export interface AutoTihaiPlan extends ScheduledFillPlan {
  pallaUnits: number;
  damUnits: number;
  isBedam: boolean;
}

/**
 * Curated acoustic Laggi patterns matching the auditioned Phase 2 demo pack.
 */
export const LAGGI_PATTERNS: LaggiPatternSpec[] = [
  {
    id: 'keherwa-classic-laggi',
    taalId: 'keherwa',
    label: 'Classic Laggi',
    description: 'DhaTi GeNa DhaTi GeNa · TaTi KeNa DhaTi GeNa (8 matras)',
    cells: [
      ['dhati'],
      ['gena'],
      ['dhati'],
      ['gena'],
      ['tati'],
      ['kena'],
      ['dhati'],
      ['gena'],
    ],
  },
  {
    id: 'dadra-classic-laggi',
    taalId: 'dadra',
    label: 'Dadra Laggi',
    description: 'Dha TiTe GeNa · Ta TiTe GeNa (6 matras)',
    cells: [['dha'], ['tite'], ['gena'], ['ta'], ['tite'], ['gena']],
  },
];

const FALLBACK_LAGGI_BY_MATRAS: Record<number, LaggiPatternSpec> = {
  8: {
    id: 'generic-8-laggi',
    taalId: 'generic-8',
    label: 'Laggi (8)',
    description: 'DhaTi GeNa DhaTi GeNa · TaTi KeNa DhaTi GeNa',
    cells: LAGGI_PATTERNS[0].cells.map((c) => [...c]),
  },
  6: {
    id: 'generic-6-laggi',
    taalId: 'generic-6',
    label: 'Laggi (6)',
    description: 'Dha TiTe GeNa · Ta TiTe GeNa',
    cells: LAGGI_PATTERNS[1].cells.map((c) => [...c]),
  },
};

export function getLaggiPatternForTaal(
  taalId: string,
  matras: number
): LaggiPatternSpec | null {
  const exact = LAGGI_PATTERNS.find((p) => p.taalId === taalId);
  if (exact) return exact;
  return FALLBACK_LAGGI_BY_MATRAS[matras] ?? null;
}

const MUKHDA_8_BEAT: string[][] = [
  ['dhati'],
  ['dhage'],
  ['tirakita'],
  ['dhage'],
  ['na'],
  ['dha'],
  ['tirakita'],
  ['taka'],
];

const MUKHDA_4_BEAT: string[][] = [
  ['dha', 'ti'],
  ['dhage', 'na'],
  ['tirakita'],
  ['taka'],
];

const MUKHDA_2_BEAT: string[][] = [['tirakita'], ['taka']];

function normalizeMatras(taalMatras: number): number {
  return Math.max(1, Math.floor(taalMatras));
}

function normalizeStep(step: number): number {
  return Math.max(0, Math.floor(step));
}

/**
 * Computes remaining beats from `currentZeroBasedStep` to the upcoming Sam (Beat 1).
 * If already on Beat 1, returns `taalMatras` (one full cycle ahead).
 */
export function beatsUntilNextSam(
  currentZeroBasedStep: number,
  taalMatras: number
): number {
  const M = normalizeMatras(taalMatras);
  const curMod = normalizeStep(currentZeroBasedStep) % M;
  return curMod === 0 ? M : M - curMod;
}

/**
 * Builds an Any-Beat Mukhda pickup that begins on or before the next Sam
 * and resolves cleanly onto Beat 1 (Sam).
 */
export function buildMukhdaPickup(
  taalMatras: number,
  currentZeroBasedStep: number,
  preferredLength?: 2 | 4 | 8
): ScheduledFillPlan {
  const M = normalizeMatras(taalMatras);
  const step = normalizeStep(currentZeroBasedStep);
  const rem = beatsUntilNextSam(step, M);

  let chosenLen: number;
  if (preferredLength && preferredLength <= rem) {
    chosenLen = preferredLength;
  } else if (rem >= 8) {
    chosenLen = 8;
  } else if (rem >= 4) {
    chosenLen = 4;
  } else if (rem >= 2) {
    chosenLen = 2;
  } else {
    chosenLen = 1;
  }

  let cells: string[][];
  if (chosenLen === 8) {
    cells = MUKHDA_8_BEAT.map((c) => [...c]);
  } else if (chosenLen === 4) {
    cells = MUKHDA_4_BEAT.map((c) => [...c]);
  } else if (chosenLen === 2) {
    cells = MUKHDA_2_BEAT.map((c) => [...c]);
  } else {
    cells = [['tirakita']];
  }

  const waitBeats = rem - chosenLen;
  return {
    cells,
    label: `Mukhda → Sam (${chosenLen}m)`,
    triggerStep: step + waitBeats,
    waitBeats,
    length: chosenLen,
  };
}

/**
 * Builds a classic 11-beat Damdar Tihai: [Dha TiRaKiTa Dha] S × 3 (11 units total,
 * where the final Dha lands dead-on Beat 1 Sam).
 */
const CLASSIC_11_BEAT_DAMDAR: string[][] = [
  ['dha'],
  ['tirakita'],
  ['dha'],
  ['avagraha'],
  ['dha'],
  ['tirakita'],
  ['dha'],
  ['avagraha'],
  ['dha'],
  ['tirakita'],
  ['dha'],
];

/**
 * Builds a mathematically exact Damdar or Bedam Auto-Tihai starting from the
 * current position (or the closest valid beat) whose final Dha hits Sam (Beat 1).
 *
 * Notice: when used as a live in-time fill (`triggerOneShotFill`), we drop the
 * final Sam beat from the fill array so the engine's own Sam Beat 1 plays with
 * full Sam clap / ghungroo / accent and seamlessly returns to the Theka.
 */
export function buildSmartAutoTihai(
  taalMatras: number,
  currentZeroBasedStep: number,
  options?: { preferDamdar?: boolean; includeSamHit?: boolean }
): AutoTihaiPlan {
  const M = normalizeMatras(taalMatras);
  const step = normalizeStep(currentZeroBasedStep);
  const preferDamdar = options?.preferDamdar ?? true;
  const includeSamHit = options?.includeSamHit ?? true;

  const curMod = step % M;
  const startMatra = curMod + 1;
  const remToSam = beatsUntilNextSam(step, M);

  // Use the auditioned classic 11-beat Teentaal Damdar Tihai when >= 10 beats remain
  if (remToSam >= 10 && preferDamdar) {
    const waitBeats = remToSam - 10;
    const cells = CLASSIC_11_BEAT_DAMDAR.map((c) => [...c]);
    const finalCells = includeSamHit ? cells : cells.slice(0, -1);
    return {
      cells: finalCells,
      label: 'Auto-Tihai · Damdar (3×3+2 → Sam)',
      triggerStep: step + waitBeats,
      waitBeats,
      length: finalCells.length,
      pallaUnits: 3,
      damUnits: 1,
      isBedam: false,
    };
  }

  // Solve mathematically using the existing tihaiCalculator for any remaining span
  const avartans = remToSam >= 5 ? 1 : 2;
  const solutions = calculateTihaiSolutions({
    matrasInTaal: M,
    startMatra,
    targetMatra: 1,
    avartans,
    subdivision: 1,
  });

  let chosen = solutions.find((s) => (preferDamdar ? !s.isBedam && s.damUnits <= 2 : s.isBedam));
  if (!chosen) chosen = solutions.find((s) => s.damUnits <= 2);
  if (!chosen) chosen = solutions[0];

  if (!chosen) {
    // Graceful compact fallback: 3× Dha landing on Sam
    const waitBeats = Math.max(0, remToSam - 2);
    const fallbackCells: string[][] = [['dha'], ['dha'], ['dha']];
    const finalCells = includeSamHit ? fallbackCells : fallbackCells.slice(0, -1);
    return {
      cells: finalCells,
      label: 'Auto-Tihai · Bedam (3×1 → Sam)',
      triggerStep: step + waitBeats,
      waitBeats,
      length: finalCells.length,
      pallaUnits: 1,
      damUnits: 0,
      isBedam: true,
    };
  }

  const palla = buildDefaultPallaBols(chosen.pallaUnits);
  const fullCells: string[][] = [];
  for (let rep = 0; rep < 3; rep++) {
    palla.forEach((bol) => fullCells.push([bol]));
    if (rep < 2) {
      for (let d = 0; d < chosen.damUnits; d++) {
        fullCells.push(['avagraha']);
      }
    }
  }

  const finalCells = includeSamHit ? fullCells : fullCells.slice(0, -1);
  const kindLabel = chosen.isBedam ? 'Bedam' : 'Damdar';
  return {
    cells: finalCells,
    label: `Auto-Tihai · ${kindLabel} (3×${chosen.pallaUnits}${chosen.damUnits > 0 ? `+${chosen.damUnits}` : ''} → Sam)`,
    triggerStep: step,
    waitBeats: 0,
    length: finalCells.length,
    pallaUnits: chosen.pallaUnits,
    damUnits: chosen.damUnits,
    isBedam: chosen.isBedam,
  };
}

/**
 * Phase 2 Layakari Trainer modes (NO Sawal-Jawab).
 */
export const PHASE2_LAYAKARI_IDS = [
  'barabar',
  'aad',
  'dugun',
  'tigun',
  'chaugun',
] as const satisfies readonly LayakariId[];

export type Phase2LayakariId = (typeof PHASE2_LAYAKARI_IDS)[number];

export interface LayakariTrainerOption {
  id: Phase2LayakariId;
  badge: string;
  name: string;
  ratioLabel: string;
  spec: LayakariSpec;
}

export const LAYAKARI_TRAINER_OPTIONS: LayakariTrainerOption[] = [
  {
    id: 'barabar',
    badge: '1×',
    name: 'Thah',
    ratioLabel: '1:1',
    spec: LAYAKARI_BY_ID.barabar,
  },
  {
    id: 'aad',
    badge: '1.5×',
    name: 'Aad',
    ratioLabel: '3:2',
    spec: LAYAKARI_BY_ID.aad,
  },
  {
    id: 'dugun',
    badge: '2×',
    name: 'Dugun',
    ratioLabel: '2:1',
    spec: LAYAKARI_BY_ID.dugun,
  },
  {
    id: 'tigun',
    badge: '3×',
    name: 'Tigun',
    ratioLabel: '3:1',
    spec: LAYAKARI_BY_ID.tigun,
  },
  {
    id: 'chaugun',
    badge: '4×',
    name: 'Chaugun',
    ratioLabel: '4:1',
    spec: LAYAKARI_BY_ID.chaugun,
  },
];

export function buildLayakariTrainerCells(
  baseTheka: string[][],
  id: Phase2LayakariId
): string[][] {
  if (id === 'barabar') {
    return baseTheka.map((c) => [...c]);
  }
  return buildLayakariDemoCells(baseTheka, LAYAKARI_BY_ID[id]);
}
