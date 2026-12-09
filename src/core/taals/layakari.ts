import { ScriptCode } from '../scripts/bolDictionary';

export type LayakariId =
  | 'barabar'     // 1x (Thah)
  | 'dugun'       // 2x
  | 'tigun'       // 3x
  | 'chaugun'     // 4x
  | 'tisra'       // Jati: 3 per matra
  | 'chatusra'    // Jati: 4 per matra
  | 'khanda'      // Jati: 5 per matra
  | 'misra'       // Jati: 7 per matra
  | 'sankeerna'   // Jati: 9 per matra
  | 'kuad'        // 1.25x (5 in 4 matras)
  | 'aad'         // 1.5x  (3 in 2 matras)
  | 'biad';       // 1.75x (7 in 4 matras)

export interface LayakariSpec {
  id: LayakariId;
  category: 'standard' | 'jati' | 'fractional';
  ratio: number;             // Speed multiplier relative to Thah (1.0)
  numerator: number;         // e.g. 3 strokes...
  denominator: number;       // ...over 2 matras (for Aad 3/2)
  labels: Record<ScriptCode, string>;
  shortDesc: Record<ScriptCode, string>;
  demoChant: string[];       // Default rhythmic bol cycle to demonstrate this subdivision!
}

export const LAYAKARI_SPECS: LayakariSpec[] = [
  {
    id: 'barabar',
    category: 'standard',
    ratio: 1,
    numerator: 1,
    denominator: 1,
    labels: {
      en: 'Thah / Barabar (1×)',
      kn: 'ಠಾಹ್ / ಬರಾಬರ್ (1×)',
      hi: 'ठाह / बराबर (1×)',
    },
    shortDesc: {
      en: '1 bol per matra',
      kn: 'ಪ್ರತಿ ಮಾತ್ರೆಗೆ ೧ ಬೋಲ್',
      hi: 'प्रति मात्रा १ बोल',
    },
    demoChant: ['dha'],
  },
  {
    id: 'dugun',
    category: 'standard',
    ratio: 2,
    numerator: 2,
    denominator: 1,
    labels: {
      en: 'Dugun (2×)',
      kn: 'ದುಗುನ್ (2×)',
      hi: 'दुगुन (2×)',
    },
    shortDesc: {
      en: '2 bols per matra',
      kn: 'ಪ್ರತಿ ಮಾತ್ರೆಗೆ ೨ ಬೋಲ್',
      hi: 'प्रति मात्रा २ बोल',
    },
    demoChant: ['dha', 'ge'],
  },
  {
    id: 'tigun',
    category: 'standard',
    ratio: 3,
    numerator: 3,
    denominator: 1,
    labels: {
      en: 'Tigun (3×)',
      kn: 'ತಿಗುನ್ (3×)',
      hi: 'तिगुन (3×)',
    },
    shortDesc: {
      en: '3 bols per matra',
      kn: 'ಪ್ರತಿ ಮಾತ್ರೆಗೆ ೩ ಬೋಲ್',
      hi: 'प्रति मात्रा ३ बोल',
    },
    demoChant: ['dha', 'ti', 'tta'],
  },
  {
    id: 'chaugun',
    category: 'standard',
    ratio: 4,
    numerator: 4,
    denominator: 1,
    labels: {
      en: 'Chaugun (4×)',
      kn: 'ಚೌಗುನ್ (4×)',
      hi: 'चौगुन (4×)',
    },
    shortDesc: {
      en: '4 bols per matra',
      kn: 'ಪ್ರತಿ ಮಾತ್ರೆಗೆ ೪ ಬೋಲ್',
      hi: 'प्रति मात्रा ४ बोल',
    },
    demoChant: ['ti', 'ra', 'ki', 'tta'],
  },
  // Pancha-Jati Subdivisions
  {
    id: 'tisra',
    category: 'jati',
    ratio: 3,
    numerator: 3,
    denominator: 1,
    labels: {
      en: 'Tisra Jati (3)',
      kn: 'ತಿಸ್ರ ಜಾತಿ (೩)',
      hi: 'तिस्र जाति (३)',
    },
    shortDesc: {
      en: 'Dha-Ki-Ta (3 pulses/matra)',
      kn: 'ಧಾ-ಕಿ-ಟ (ಮಾತ್ರೆಗೆ ೩)',
      hi: 'धा-कि-ट (मात्रा में ३)',
    },
    demoChant: ['dha', 'ki', 'tta'],
  },
  {
    id: 'chatusra',
    category: 'jati',
    ratio: 4,
    numerator: 4,
    denominator: 1,
    labels: {
      en: 'Chatusra Jati (4)',
      kn: 'ಚತುಸ್ರ ಜಾತಿ (೪)',
      hi: 'चतुस्र जाति (४)',
    },
    shortDesc: {
      en: 'Dha-Ti-Ra-Ki (4 pulses/matra)',
      kn: 'ಧಾ-ತಿ-ರ-ಕಿ (ಮಾತ್ರೆಗೆ ೪)',
      hi: 'धा-ति-र-कि (मात्रा में ४)',
    },
    demoChant: ['dha', 'ti', 'ra', 'ki'],
  },
  {
    id: 'khanda',
    category: 'jati',
    ratio: 5,
    numerator: 5,
    denominator: 1,
    labels: {
      en: 'Khanda Jati (5)',
      kn: 'ಖಂಡ ಜಾತಿ (೫)',
      hi: 'खण्ड जाति (५)',
    },
    shortDesc: {
      en: 'Dha-Ti-Ge-Na-Ti (5 pulses/matra)',
      kn: 'ಧಾ-ತಿ-ಗೆ-ನಾ-ತಿ (ಮಾತ್ರೆಗೆ ೫)',
      hi: 'धा-ति-गे-ना-ति (मात्रा में ५)',
    },
    demoChant: ['dha', 'ti', 'ge', 'na', 'ti'],
  },
  {
    id: 'misra',
    category: 'jati',
    ratio: 7,
    numerator: 7,
    denominator: 1,
    labels: {
      en: 'Misra Jati (7)',
      kn: 'ಮಿಶ್ರ ಜಾತಿ (೭)',
      hi: 'मिश्र जाति (७)',
    },
    shortDesc: {
      en: '7 pulses per matra (3+4)',
      kn: 'ಪ್ರತಿ ಮಾತ್ರೆಗೆ ೭ (3+4)',
      hi: 'प्रति मात्रा ७ (3+4)',
    },
    demoChant: ['dha', 'ki', 'tta', 'ti', 'ra', 'ki', 'tta'],
  },
  {
    id: 'sankeerna',
    category: 'jati',
    ratio: 9,
    numerator: 9,
    denominator: 1,
    labels: {
      en: 'Sankeerna Jati (9)',
      kn: 'ಸಂಕೀರ್ಣ ಜಾತಿ (೯)',
      hi: 'संकीर्ण जाति (९)',
    },
    shortDesc: {
      en: '9 pulses per matra (4+5)',
      kn: 'ಪ್ರತಿ ಮಾತ್ರೆಗೆ ೯ (4+5)',
      hi: 'प्रति मात्रा ९ (4+5)',
    },
    demoChant: ['dha', 'ti', 'ra', 'ki', 'tta', 'dhage', 'ti', 'ra', 'ki'],
  },
  // Fractional Layakaris (Kuad, Aad, Biad)
  {
    id: 'kuad',
    category: 'fractional',
    ratio: 1.25,
    numerator: 5,
    denominator: 4,
    labels: {
      en: 'Kuad / Savai (1.25× · 5:4)',
      kn: 'ಕುವಾಡ್ / ಸವಾಯಿ (1.25× · 5:4)',
      hi: 'कुआड़ / सवाई (1.25× · 5:4)',
    },
    shortDesc: {
      en: '5 bols evenly across 4 matras',
      kn: '೪ ಮಾತ್ರೆಗಳಲ್ಲಿ ೫ ಬೋಲ್ ಸಮನಾಗಿ',
      hi: '४ मात्राओं में ५ बोल समान रूप से',
    },
    demoChant: ['dha', 'ti', 'ge', 'na', 'tin'],
  },
  {
    id: 'aad',
    category: 'fractional',
    ratio: 1.5,
    numerator: 3,
    denominator: 2,
    labels: {
      en: 'Aad / Dedhgun (1.5× · 3:2)',
      kn: 'ಆಡ್ / ದೇಢ್‌ಗುನ್ (1.5× · 3:2)',
      hi: 'आड़ / डेढ़गुन (1.5× · 3:2)',
    },
    shortDesc: {
      en: '3 bols evenly across 2 matras',
      kn: '೨ ಮಾತ್ರೆಗಳಲ್ಲಿ ೩ ಬೋಲ್ ಸಮನಾಗಿ',
      hi: '२ मात्राओं में ३ बोल समान रूप से',
    },
    demoChant: ['dha', 'dhin', 'na'],
  },
  {
    id: 'biad',
    category: 'fractional',
    ratio: 1.75,
    numerator: 7,
    denominator: 4,
    labels: {
      en: 'Biad / Paune Dugun (1.75× · 7:4)',
      kn: 'ಬಿಯಾಡ್ / ಪೌನೆ ದುಗುನ್ (1.75× · 7:4)',
      hi: 'बियाड़ / पौने दुगुन (1.75× · 7:4)',
    },
    shortDesc: {
      en: '7 bols evenly across 4 matras',
      kn: '೪ ಮಾತ್ರೆಗಳಲ್ಲಿ ೭ ಬೋಲ್ ಸಮನಾಗಿ',
      hi: '४ मात्राओं में ७ बोल समान रूप से',
    },
    demoChant: ['dha', 'ki', 'tta', 'dha', 'ti', 'dha', 'na'],
  },
];

export const LAYAKARI_BY_ID: Record<LayakariId, LayakariSpec> = Object.fromEntries(
  LAYAKARI_SPECS.map((s) => [s.id, s])
) as Record<LayakariId, LayakariSpec>;

/**
 * Generates a 1-avartan visual demonstration grid of a Taal's base Theka (or Jati chant)
 * rendered at the chosen Layakari so the practitioner can both SEE and HEAR the subdivision!
 */
export function buildLayakariDemoCells(
  baseTheka: string[][],
  spec: LayakariSpec
): string[][] {
  const M = baseTheka.length;
  const flatTheka = baseTheka.map((c) => c[0] ?? 'dha');

  if (spec.category === 'standard') {
    const mult = spec.numerator; // 1, 2, 3, or 4 repeats of the theka cycle inside 1 avartan!
    if (mult === 1) return baseTheka.map((c) => [...c]);

    const repeatedStream: string[] = [];
    for (let r = 0; r < mult; r++) {
      repeatedStream.push(...flatTheka);
    }
    const cells: string[][] = [];
    for (let m = 0; m < M; m++) {
      cells.push(repeatedStream.slice(m * mult, (m + 1) * mult));
    }
    return cells;
  }

  if (spec.category === 'jati') {
    // Each matra gets the Jati pulse group (3, 4, 5, 7, or 9)
    return Array.from({ length: M }, (_, mIdx) => {
      const leadBol = flatTheka[mIdx] ?? 'dha';
      return [leadBol, ...spec.demoChant.slice(1)];
    });
  }

  // Fractional Layakari (5:4 Kuad, 3:2 Aad, 7:4 Biad):
  // Group visually over denominator-sized spans, showing exactbols per matra slot
  const cells: string[][] = [];
  let thekaCursor = 0;
  for (let m = 0; m < M; m++) {
    // Represent fractional stream clearly
    const countInThisBeat =
      Math.floor(((m + 1) * spec.numerator) / spec.denominator) -
      Math.floor((m * spec.numerator) / spec.denominator);
    const cellTokens: string[] = [];
    for (let k = 0; k < Math.max(1, countInThisBeat); k++) {
      cellTokens.push(flatTheka[thekaCursor % flatTheka.length]);
      thekaCursor += 1;
    }
    cells.push(cellTokens);
  }
  return cells;
}
