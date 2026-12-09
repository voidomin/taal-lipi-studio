import { TaalDefinition } from '../taals/taals';

export type LayaSubdivision = 1 | 2 | 3 | 4;

export const LAYA_OPTIONS: Array<{ value: LayaSubdivision; name: string; label: string }> = [
  { value: 1, name: 'Barabar (1×)', label: '1 bol / matra' },
  { value: 2, name: 'Dugun (2×)', label: '2 bols / matra' },
  { value: 3, name: 'Tigun (3×)', label: '3 bols / matra' },
  { value: 4, name: 'Chaugun (4×)', label: '4 bols / matra' },
];

export interface TihaiQuery {
  matrasInTaal: number;
  startMatra: number;
  targetMatra: number;
  avartans: number;
  subdivision: LayaSubdivision;
}

export interface TihaiSolution {
  pallaUnits: number;
  damUnits: number;
  isBedam: boolean;
  totalUnits: number;
  matrasBeforeTarget: number;
  pallaMatras: number;
  damMatras: number;
  subdivision: LayaSubdivision;
  avartans: number;
  startMatra: number;
  targetMatra: number;
}

export interface ChakradarSolution {
  chakraTotalUnits: number;   // Length B of 1 full Chakra (Repeated 3 times: 3B + 2*macroDam = totalUnits)
  macroDamUnits: number;      // Gap between Chakras (0 = Bedam Chakradar)
  mukhraUnits: number;        // Tukda body K inside each Chakra
  innerPallaUnits: number;    // Inner Tihai palla p (K + 3p + 2d = B)
  innerDamUnits: number;      // Inner Tihai dam d
  isKamaali?: boolean;        // Kamaali Chakradar: each inner palla ends with 3 consecutive Dhas (9 Dhas total!)
  totalUnits: number;
  avartans: number;
  subdivision: LayaSubdivision;
}

export type TihaiSegmentRole =
  | 'lead_rest'
  | 'palla1'
  | 'dam1'
  | 'palla2'
  | 'dam2'
  | 'palla3'
  | 'sam_hit';

export interface TihaiPreviewStep {
  avartan: number;
  matra: number;
  subBeat: number;
  role: TihaiSegmentRole;
  bol: string;
}

export function computeMatrasBeforeTarget(
  matrasInTaal: number,
  startMatra: number,
  targetMatra: number,
  avartans: number
): number {
  const s = Math.max(1, Math.min(matrasInTaal, startMatra));
  const t = Math.max(1, Math.min(matrasInTaal, targetMatra));
  const c = Math.max(1, avartans);

  const firstCycleSpan = t > s ? t - s : matrasInTaal - s + t;
  return firstCycleSpan + (c - 1) * matrasInTaal;
}

export function calculateTihaiSolutions(query: TihaiQuery): TihaiSolution[] {
  const matrasBeforeTarget = computeMatrasBeforeTarget(
    query.matrasInTaal,
    query.startMatra,
    query.targetMatra,
    query.avartans
  );
  const totalUnits = matrasBeforeTarget * query.subdivision + 1;
  const solutions: TihaiSolution[] = [];

  for (let damUnits = 0; damUnits <= Math.floor((totalUnits - 6) / 2); damUnits++) {
    const rem = totalUnits - 2 * damUnits;
    if (rem > 0 && rem % 3 === 0) {
      const pallaUnits = rem / 3;
      if (pallaUnits >= 2) {
        solutions.push({
          pallaUnits,
          damUnits,
          isBedam: damUnits === 0,
          totalUnits,
          matrasBeforeTarget,
          pallaMatras: Number((pallaUnits / query.subdivision).toFixed(2)),
          damMatras: Number((damUnits / query.subdivision).toFixed(2)),
          subdivision: query.subdivision,
          avartans: query.avartans,
          startMatra: query.startMatra,
          targetMatra: query.targetMatra,
        });
      }
    }
  }

  return solutions;
}

/**
 * Solves 3×3 Chakradar Tihai structures:
 * 3 * B + 2 * macroDam = totalUnits, where B = mukhraUnits + 3 * innerPalla + 2 * innerDam.
 */
export function calculateChakradarSolutions(query: TihaiQuery): ChakradarSolution[] {
  const matrasBeforeTarget = computeMatrasBeforeTarget(
    query.matrasInTaal,
    query.startMatra,
    query.targetMatra,
    query.avartans
  );
  const totalUnits = matrasBeforeTarget * query.subdivision + 1;
  const results: ChakradarSolution[] = [];

  for (let macroDam = 0; macroDam <= 4; macroDam++) {
    const rem = totalUnits - 2 * macroDam;
    if (rem <= 0 || rem % 3 !== 0) continue;
    const B = rem / 3;
    if (B < 9) continue;

    // Decompose B = K + 3p + 2d with sensible Tukda body K >= 2 and inner palla p >= 2
    for (const innerDam of [0, 1, 2]) {
      for (let innerPalla = Math.floor((B - 2) / 3); innerPalla >= 2; innerPalla--) {
        const mukhraUnits = B - (3 * innerPalla + 2 * innerDam);
        if (mukhraUnits >= 2 && mukhraUnits <= B * 0.65) {
          results.push({
            chakraTotalUnits: B,
            macroDamUnits: macroDam,
            mukhraUnits,
            innerPallaUnits: innerPalla,
            innerDamUnits: innerDam,
            totalUnits,
            avartans: query.avartans,
            subdivision: query.subdivision,
          });
          break; // Keep richest inner-palla split per (macroDam, innerDam)
        }
      }
    }
  }

  return results;
}

export function buildChakradarGridCells(sol: ChakradarSolution): string[][] {
  const L = sol.subdivision;
  const mukhraBols = buildDefaultPallaBols(sol.mukhraUnits);
  if (mukhraBols.length > 1) {
    mukhraBols[mukhraBols.length - 1] = 'tirakita';
  }
  const innerPallaBols =
    sol.isKamaali && sol.innerPallaUnits >= 4
      ? [
          ...buildDefaultPallaBols(sol.innerPallaUnits - 2).slice(0, -1),
          'dha',
          'dha',
          'dha',
        ]
      : buildDefaultPallaBols(sol.innerPallaUnits);

  const oneChakraUnits: string[] = [...mukhraBols];
  for (let rep = 0; rep < 3; rep++) {
    oneChakraUnits.push(...innerPallaBols);
    if (rep < 2) {
      for (let d = 0; d < sol.innerDamUnits; d++) {
        oneChakraUnits.push('avagraha');
      }
    }
  }

  const stream: string[] = [];
  for (let c = 0; c < 3; c++) {
    stream.push(...oneChakraUnits);
    if (c < 2) {
      for (let md = 0; md < sol.macroDamUnits; md++) {
        stream.push('avagraha');
      }
    }
  }

  while (stream.length % L !== 0) {
    stream.push('avagraha');
  }

  const totalMatras = stream.length / L;
  const cells: string[][] = [];
  for (let m = 0; m < totalMatras; m++) {
    const slice = stream.slice(m * L, (m + 1) * L);
    cells.push(slice.every((x) => x === 'avagraha') ? ['avagraha'] : slice);
  }
  return cells;
}

export function calculateKamaaliChakradarSolutions(query: TihaiQuery): ChakradarSolution[] {
  return calculateChakradarSolutions(query)
    .filter((s) => s.innerPallaUnits >= 4)
    .map((s) => ({ ...s, isKamaali: true }));
}

export function buildDefaultPallaBols(pallaUnits: number): string[] {
  if (pallaUnits <= 1) return ['dha'];
  if (pallaUnits === 2) return ['tita', 'dha'];
  if (pallaUnits === 3) return ['tirakita', 'ta', 'dha'];
  if (pallaUnits === 4) return ['ti', 'ra', 'ki', 'dha'];
  if (pallaUnits === 5) return ['ti', 'ra', 'ki', 'tta', 'dha'];
  if (pallaUnits === 6) return ['dha', 'ti', 'ra', 'ki', 'tta', 'dha'];
  if (pallaUnits === 7) return ['ti', 'ra', 'ki', 'tta', 'ta', 'ka', 'dha'];

  const pattern = ['dha', 'ti', 'ra', 'ki', 'tta', 'ta', 'ka', 'tita'];
  const out: string[] = [];
  for (let i = 0; i < pallaUnits - 1; i++) {
    out.push(pattern[i % pattern.length]);
  }
  out.push('dha');
  return out;
}

export function buildTihaiGridCells(
  taal: TaalDefinition,
  solution: TihaiSolution,
  customPallaBols?: string[]
): {
  cells: string[][];
  steps: TihaiPreviewStep[];
  totalMatrasRendered: number;
} {
  const L = solution.subdivision;
  const M = taal.matras;
  const pallaBols =
    customPallaBols && customPallaBols.length === solution.pallaUnits
      ? customPallaBols
      : buildDefaultPallaBols(solution.pallaUnits);

  const leadMatras = solution.startMatra - 1;
  const leadUnits = leadMatras * L;

  const unitStream: Array<{ role: TihaiSegmentRole; bol: string }> = [];

  for (let i = 0; i < leadUnits; i++) {
    unitStream.push({ role: 'lead_rest', bol: 'avagraha' });
  }

  pallaBols.forEach((bol) => unitStream.push({ role: 'palla1', bol }));
  for (let d = 0; d < solution.damUnits; d++) {
    unitStream.push({ role: 'dam1', bol: 'avagraha' });
  }
  pallaBols.forEach((bol) => unitStream.push({ role: 'palla2', bol }));
  for (let d = 0; d < solution.damUnits; d++) {
    unitStream.push({ role: 'dam2', bol: 'avagraha' });
  }
  pallaBols.forEach((bol, idx) => {
    const isLast = idx === pallaBols.length - 1;
    unitStream.push({ role: isLast ? 'sam_hit' : 'palla3', bol });
  });

  while (unitStream.length % L !== 0) {
    unitStream.push({ role: 'lead_rest', bol: 'avagraha' });
  }

  const totalMatrasRendered = unitStream.length / L;
  const cells: string[][] = [];
  const steps: TihaiPreviewStep[] = [];

  for (let mIdx = 0; mIdx < totalMatrasRendered; mIdx++) {
    const avartan = Math.floor(mIdx / M) + 1;
    const matra = (mIdx % M) + 1;
    const cellTokens: string[] = [];

    for (let s = 0; s < L; s++) {
      const item = unitStream[mIdx * L + s];
      cellTokens.push(item.bol);
      steps.push({
        avartan,
        matra,
        subBeat: s,
        role: item.role,
        bol: item.bol,
      });
    }

    const allRest = cellTokens.every((t) => t === 'avagraha');
    cells.push(allRest ? ['avagraha'] : cellTokens);
  }

  return { cells, steps, totalMatrasRendered };
}

export function findStartMatraForPhrase(
  matrasInTaal: number,
  pallaUnits: number,
  damUnits: number,
  subdivision: LayaSubdivision,
  targetMatra = 1
): {
  exactMatra: number | null;
  subBeatOffset: number;
  totalUnitsBeforeSam: number;
  avartansNeeded: number;
} {
  const totalUnits = 3 * pallaUnits + 2 * damUnits;
  const unitsBeforeTarget = totalUnits - 1;
  const avartansNeeded = Math.max(1, Math.ceil(unitsBeforeTarget / (matrasInTaal * subdivision)));
  const cycleUnits = matrasInTaal * subdivision;
  const targetZeroIdx = (targetMatra - 1) * subdivision;

  const startSubIndex =
    ((targetZeroIdx - (unitsBeforeTarget % cycleUnits)) + cycleUnits) % cycleUnits;

  const startMatra = Math.floor(startSubIndex / subdivision) + 1;
  const subBeatOffset = startSubIndex % subdivision;

  return {
    exactMatra: startMatra,
    subBeatOffset,
    totalUnitsBeforeSam: unitsBeforeTarget,
    avartansNeeded,
  };
}
