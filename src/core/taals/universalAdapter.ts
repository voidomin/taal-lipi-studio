import { CompositionSection, TablaComposition } from '../../db/schema';
import { ScriptCode } from '../scripts/bolDictionary';
import { TaalDefinition } from './taals';

export type TaalAdaptMode =
  | 'vibhag_balance'
  | 'layakari_compress'
  | 'cycle_fit';

export type BolFamilyId =
  | 'tirakita'
  | 'tete_tite'
  | 'dhage_kinara'
  | 'laggi_folk'
  | 'tihai_cadence'
  | 'foundation';

export interface BolFamilyInfo {
  id: BolFamilyId;
  label: string;
  shortLabel: string;
  shortLabels: Record<ScriptCode, string>;
}

export const BOL_FAMILIES: Record<BolFamilyId, BolFamilyInfo> = {
  tirakita: {
    id: 'tirakita',
    label: 'TiRaKiTa Phrases',
    shortLabel: 'TiRaKiTa',
    shortLabels: { en: 'TiRaKiTa', kn: 'ತಿರಕಿಟ', hi: 'तिरकिट' },
  },
  tete_tite: {
    id: 'tete_tite',
    label: 'TeTe / TiTe Phrases',
    shortLabel: 'TeTe',
    shortLabels: { en: 'TeTe', kn: 'ತೇಟೇ', hi: 'तेटे' },
  },
  dhage_kinara: {
    id: 'dhage_kinara',
    label: 'DhaGe & Kinara',
    shortLabel: 'DhaGe',
    shortLabels: { en: 'DhaGe', kn: 'ಧಾಗೆ', hi: 'धागे' },
  },
  laggi_folk: {
    id: 'laggi_folk',
    label: 'Laggi & Light Folk',
    shortLabel: 'Laggi',
    shortLabels: { en: 'Laggi', kn: 'ಲಗ್ಗಿ', hi: 'लग्गी' },
  },
  tihai_cadence: {
    id: 'tihai_cadence',
    label: 'Tihai & Cadences',
    shortLabel: 'Tihai',
    shortLabels: { en: 'Tihai', kn: 'ತಿಹಾಯಿ', hi: 'तिहाई' },
  },
  foundation: {
    id: 'foundation',
    label: 'Foundation / Chalan',
    shortLabel: 'Foundation',
    shortLabels: { en: 'Foundation', kn: 'ಮೂಲ', hi: 'मूल' },
  },
};

export const TAAL_ADAPT_MODES: Array<{
  id: TaalAdaptMode;
  label: string;
  shortLabel: string;
  shortLabels: Record<ScriptCode, string>;
  description: string;
}> = [
  {
    id: 'vibhag_balance',
    label: 'Vibhag Balance',
    shortLabel: 'Vibhag',
    shortLabels: { en: 'Vibhag', kn: 'ವಿಭಾಗ', hi: 'विभाग' },
    description:
      'Maps open Bhari (Dha/Dhin) and closed Khali (Ta/Tin/Na) halves onto the target taal vibhags.',
  },
  {
    id: 'layakari_compress',
    label: 'Layakari Compress',
    shortLabel: 'Compress',
    shortLabels: { en: 'Compress', kn: 'ಸಂಕ್ಷಿಪ್ತ', hi: 'संक्षिप्त' },
    description:
      'Fits the entire phrase cleanly into 1 cycle of the target taal by adjusting bol density.',
  },
  {
    id: 'cycle_fit',
    label: 'Cycle Fit',
    shortLabel: 'Cycle Fit',
    shortLabels: { en: 'Cycle Fit', kn: 'ಆವರ್ತನ', hi: 'आवर्तन' },
    description:
      'Preserves exact bol order and wraps cleanly across full cycles landing on Sam.',
  },
];

/**
 * Classifies any composition or bol matrix into its primary Bol Family so
 * near-identical kaydas across different taals can be grouped cleanly.
 */
export function classifyBolFamily(
  cells: string[][],
  type?: string
): BolFamilyInfo {
  if (type === 'tihai' || type === 'tukda' || type === 'chakradar') {
    return BOL_FAMILIES.tihai_cadence;
  }
  const flat = cells.flat().map((b) => b.toLowerCase());
  const joined = flat.join(' ');
  const count = (tok: string) =>
    flat.filter((x) => x.includes(tok)).length;

  if (count('tirakita') >= 2 || joined.includes('ti ra ki')) {
    return BOL_FAMILIES.tirakita;
  }
  if (count('tete') >= 2 || count('tite') >= 2 || count('tta') >= 3) {
    return BOL_FAMILIES.tete_tite;
  }
  if (count('dhati') >= 2 || count('tati') >= 2 || type === 'laggi') {
    return BOL_FAMILIES.laggi_folk;
  }
  if (count('dhage') >= 2 || count('gena') >= 2) {
    return BOL_FAMILIES.dhage_kinara;
  }
  return BOL_FAMILIES.foundation;
}

/**
 * Resamples a flat array of cells into exactly `targetLen` beats by
 * evenly distributing source beats across target slots.
 */
function resampleCells(source: string[][], targetLen: number): string[][] {
  const safeLen = Math.max(1, targetLen);
  if (source.length === 0) {
    return Array.from({ length: safeLen }, () => ['dha']);
  }
  if (source.length === safeLen) {
    return source.map((c) => [...c]);
  }
  const out: string[][] = Array.from({ length: safeLen }, () => []);
  for (let i = 0; i < source.length; i++) {
    const dest = Math.min(safeLen - 1, Math.floor((i * safeLen) / source.length));
    out[dest].push(...source[i]);
  }
  for (let d = 0; d < safeLen; d++) {
    if (out[d].length === 0) {
      out[d] = [...source[Math.min(source.length - 1, Math.floor((d * source.length) / safeLen))]];
    }
  }
  return out;
}

/**
 * Adapts any matra cell sequence to fit cleanly inside `targetTaal`.
 */
export function adaptCellsToTaal(
  sourceCells: string[][],
  targetTaal: TaalDefinition,
  mode: TaalAdaptMode = 'vibhag_balance'
): string[][] {
  const M = Math.max(1, targetTaal.matras);
  if (sourceCells.length === 0) {
    return targetTaal.theka.map((c) => [...c]);
  }
  if (sourceCells.length === M) {
    return sourceCells.map((c) => [...c]);
  }

  if (mode === 'layakari_compress') {
    return resampleCells(sourceCells, M);
  }

  if (mode === 'cycle_fit') {
    // Wrap into full integer cycles of the target taal, never cutting mid-vibhag.
    const cycles = Math.max(1, Math.ceil(sourceCells.length / M));
    const totalLen = cycles * M;
    return Array.from({ length: totalLen }, (_, i) => [
      ...sourceCells[i % sourceCells.length],
    ]);
  }

  // Default: 'vibhag_balance' — map Bhari (open bass first half) & Khali
  // (closed second half) onto the target taal's Tali/Sam vs Khali vibhags!
  const mid = Math.max(1, Math.floor(sourceCells.length / 2));
  const bhariHalf = sourceCells.slice(0, mid);
  const khaliHalf = sourceCells.slice(mid);

  const out: string[][] = [];
  let bhariCursor = 0;
  let khaliCursor = 0;

  for (const vibhag of targetTaal.vibhags) {
    const isKhali = vibhag.marker.kind === 'khali';
    const srcPool = isKhali && khaliHalf.length > 0 ? khaliHalf : bhariHalf;
    const needed = Math.max(1, vibhag.beats);

    if (needed <= srcPool.length) {
      for (let i = 0; i < needed; i++) {
        const idx = isKhali
          ? (khaliCursor + i) % srcPool.length
          : (bhariCursor + i) % srcPool.length;
        out.push([...srcPool[idx]]);
      }
      if (isKhali) khaliCursor += needed;
      else bhariCursor += needed;
    } else {
      const resampled = resampleCells(srcPool, needed);
      resampled.forEach((cell) => out.push(cell));
    }
  }

  // Guarantee exact multiple of targetTaal.matras
  return out.length === M ? out : resampleCells(out, M);
}

/**
 * Produces a reversible, non-mutating adapted copy of any `TablaComposition`
 * mapped onto `targetTaal`. Original compositions are never modified.
 */
export function adaptCompositionToTaal(
  comp: TablaComposition,
  targetTaal: TaalDefinition,
  mode: TaalAdaptMode = 'vibhag_balance'
): TablaComposition {
  if (comp.taalId === targetTaal.id) return comp;
  const adaptedSections: CompositionSection[] = comp.sections.map((sec) => ({
    ...sec,
    cells: adaptCellsToTaal(sec.cells, targetTaal, mode),
  }));
  return {
    ...comp,
    taalId: targetTaal.id,
    sections: adaptedSections,
    notes: comp.notes
      ? `${comp.notes}\nAdapted from ${comp.taalId} → ${targetTaal.name} (${mode}).`
      : `Adapted from ${comp.taalId} → ${targetTaal.name} (${mode}).`,
  };
}
