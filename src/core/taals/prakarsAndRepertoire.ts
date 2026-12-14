import { ScriptCode } from '../scripts/bolDictionary';
import { CompositionSection, Gharana, SyllabusLevel, TablaCompositionType } from '../../db/schema';
import { BEGINNER_PRARAMBHIK_KAYDAS } from './beginnerPrarambhikSyllabus';
import { V6_FOUNDATION_AND_GHARANA_PRESETS } from './foundationAndGharanaPresets';
import {
  GURU_NOTEBOOK_PRAKARS,
  GURU_NOTEBOOK_PRESETS,
  GURU_NOTEBOOK_TIHAIS,
} from './guruNotebookSyllabus';
import type { TaalDefinition } from './taals';

export type LayaBand = 'vilambit' | 'madhya' | 'drut' | 'ati_drut' | 'bhajan_laggi';

export interface BpmRange {
  min: number;
  max: number;
  recommended: number;
}

export interface ThekaPrakar {
  id: string;
  taalId: string;
  layaBand?: LayaBand;
  bpmRange?: BpmRange;
  lockLayaRange?: boolean;
  source?: 'guru' | 'classical' | 'custom';
  names: Record<ScriptCode, string>;
  descriptions: Record<ScriptCode, string>;
  cells: string[][];
}

export interface ThekaEnding {
  id: string;
  taalId: string;
  kind: 'tihai' | 'chakradar' | 'cadence';
  source?: 'guru' | 'classical' | 'custom';
  names: Record<ScriptCode, string>;
  descriptions: Record<ScriptCode, string>;
  /** 1 cell = 1 matra (sub-beats allowed); final stroke lands squarely on Sam (Beat 1)! */
  cells: string[][];
}

/**
 * Resolves explicit or inferred Laya band, safe BPM boundaries, and whether
 * Vilambit tempo lock should guard against accidental fast playback.
 */
const DEFAULT_TAAL_BASE_BPM: Record<string, number> = {
  teentaal: 96,
  ektaal: 88,
  jhaptaal: 96,
  rupak: 92,
  keherwa: 112,
  dadra: 100,
  tilwada: 34,
  jhoomra: 28,
  deepchandi: 84,
  adachautaal: 92,
  dhamar: 84,
  chautaal: 88,
  sooltaal: 96,
  tivra: 100,
  pashto: 104,
};

export function getPrakarLayaMeta(
  prakar: ThekaPrakar,
  taal?: TaalDefinition
): { layaBand: LayaBand; bpmRange: BpmRange; lockLayaRange: boolean } {
  if (prakar.layaBand && prakar.bpmRange) {
    return {
      layaBand: prakar.layaBand,
      bpmRange: prakar.bpmRange,
      lockLayaRange:
        prakar.lockLayaRange ?? prakar.layaBand === 'vilambit',
    };
  }
  const haystack = `${prakar.id} ${prakar.names.en}`.toLowerCase();
  const baseBpm = (taal ? DEFAULT_TAAL_BASE_BPM[taal.id] : undefined) ?? 96;

  if (
    /vilambit|bada-khayal|tilwada|jhoomra|50-bpm|60-bpm/.test(haystack) ||
    prakar.taalId === 'tilwada' ||
    prakar.taalId === 'jhoomra'
  ) {
    const rec = Math.min(55, Math.max(18, Math.min(baseBpm, 42)));
    return {
      layaBand: prakar.layaBand ?? 'vilambit',
      bpmRange: prakar.bpmRange ?? { min: 12, max: 60, recommended: rec },
      lockLayaRange: prakar.lockLayaRange ?? true,
    };
  }
  if (/ati-drut|ati_drut|tarana|jhalla|300|400/.test(haystack)) {
    return {
      layaBand: prakar.layaBand ?? 'ati_drut',
      bpmRange: prakar.bpmRange ?? { min: 240, max: 420, recommended: 300 },
      lockLayaRange: prakar.lockLayaRange ?? false,
    };
  }
  if (/bhajan|laggi|dhumali|qawwali|garba|khemta|folk/.test(haystack)) {
    return {
      layaBand: prakar.layaBand ?? 'bhajan_laggi',
      bpmRange: prakar.bpmRange ?? { min: 80, max: 240, recommended: 132 },
      lockLayaRange: prakar.lockLayaRange ?? false,
    };
  }
  if (/drut|chalti|fast|2nd-kaala|dugun|200/.test(haystack)) {
    return {
      layaBand: prakar.layaBand ?? 'drut',
      bpmRange: prakar.bpmRange ?? { min: 140, max: 280, recommended: 185 },
      lockLayaRange: prakar.lockLayaRange ?? false,
    };
  }
  return {
    layaBand: prakar.layaBand ?? 'madhya',
    bpmRange: prakar.bpmRange ?? {
      min: 55,
      max: 165,
      recommended: Math.max(60, Math.min(150, baseBpm)),
    },
    lockLayaRange: prakar.lockLayaRange ?? false,
  };
}

/**
 * Computes the upcoming zero-based step index at which an ending sequence of
 * `endingLength` matras must begin so its final Sam stroke lands on Beat 1.
 */
export function computeEndingTriggerStep(
  currentZeroBasedStep: number,
  taalMatras: number,
  endingLength: number
): { triggerStep: number; waitBeats: number; neededStartMatra: number } {
  const M = Math.max(1, taalMatras);
  const L = Math.max(1, endingLength);
  const neededMod = (M - ((L - 1) % M)) % M;
  const curMod = ((currentZeroBasedStep % M) + M) % M;
  const delta = (neededMod - curMod + M) % M;
  return {
    triggerStep: currentZeroBasedStep + delta,
    waitBeats: delta,
    neededStartMatra: neededMod + 1,
  };
}

export interface ComposedTihaiPreset {
  id: string;
  taalId: string;
  kind: 'damdar' | 'bedam' | 'chakradar';
  names: Record<ScriptCode, string>;
  descriptions: Record<ScriptCode, string>;
  startMatra: number;
  layaMultiplier: 1 | 2 | 3 | 4;
  cells: string[][];
}

export interface ComposedKaydaPreset {
  id: string;
  taalId: string;
  type: TablaCompositionType;
  gharana: Gharana;
  syllabusLevel?: SyllabusLevel;
  titles: Record<ScriptCode, string>;
  descriptions: Record<ScriptCode, string>;
  defaultBpm: number;
  kaydaSection: CompositionSection;
  paltas: CompositionSection[];
  tihaiSection: CompositionSection;
}

export const THEKA_PRAKARS: ThekaPrakar[] = [
  {
    id: 'teentaal-shuddha',
    taalId: 'teentaal',
    names: {
      en: 'Shuddha Theka (Classic Base)',
      kn: 'ಶುದ್ಧ ಥೇಕಾ (ಮೂಲ ಸ್ವರೂಪ)',
      hi: 'शुद्ध ठेका (मूल स्वरूप)',
    },
    descriptions: {
      en: 'Standard 16-matra Teentaal Theka for solo & accompaniment.',
      kn: '೧೬ ಮಾತ್ರೆಯ ಸಾಂಪ್ರದಾಯಿಕ ಮೂಲ ತೀನ್‌ತಾಲ್ ಥೇಕಾ.',
      hi: '१६ मात्रा का मानक तीनताल ठेका।',
    },
    cells: [
      ['dha'], ['dhin'], ['dhin'], ['dha'],
      ['dha'], ['dhin'], ['dhin'], ['dha'],
      ['dha'], ['tin'], ['tin'], ['ta'],
      ['ta'], ['dhin'], ['dhin'], ['dha'],
    ],
  },
  {
    id: 'teentaal-prakar-ornate',
    taalId: 'teentaal',
    names: {
      en: 'Prakar 1 — Madhya Laya Bharav',
      kn: 'ಪ್ರಕಾರ ೧ — ಮಧ್ಯ ಲಯ ಭರಾವ್ ಪ್ರಕಾರ',
      hi: 'प्रकार १ — मध्यलय भराव प्रकार',
    },
    descriptions: {
      en: 'Graceful TiRaKiTa & DhaGe pickup on vibhag endings.',
      kn: 'ಸಮ್ ಮತ್ತು ವಿಭಾಗಗಳಿಗೆ ಮೆರುಗು ನೀಡುವ ತಿರಕಿಟ ಸಹಿತ ಪ್ರಕಾರ.',
      hi: 'सम और विभाग को उभारने वाला तिरकिट युक्त प्रकार।',
    },
    cells: [
      ['dha'], ['dhin'], ['dhin'], ['dha', 'tirakita'],
      ['dha'], ['dhin'], ['dhin'], ['dha', 'dhage'],
      ['dha'], ['tin'], ['tin'], ['ta', 'tirakita'],
      ['ta'], ['dhin'], ['dhin'], ['dha', 'dhage'],
    ],
  },
  {
    id: 'teentaal-sitarkhani',
    taalId: 'teentaal',
    names: {
      en: 'Prakar 2 — Sitarkhani / Punjabi Ang',
      kn: 'ಪ್ರಕಾರ ೨ — ಸಿತಾರ್‌ಖಾನಿ / ಪಂಜಾಬಿ ಶೈಲಿ',
      hi: 'प्रकार २ — सितारखानी / पंजाबी अंग',
    },
    descriptions: {
      en: 'Syncopated off-beat Ge/Ka lilt used in Thumri, Ghazal & light classical.',
      kn: 'ಲಘು ಶಾಸ್ತ್ರೀಯ ಮತ್ತು ಗಜಲ್ ಸಂಗೀತಕ್ಕೆ ಬಳಸುವ ಸಿತಾರ್‌ಖಾನಿ ಪ್ರಕಾರ.',
      hi: 'ठुमरी व सुगम संगीत में प्रयुक्त लयबद्ध सितारखानी प्रकार।',
    },
    cells: [
      ['dha'], ['avagraha', 'dhin'], ['avagraha', 'ga'], ['dha'],
      ['dha'], ['avagraha', 'dhin'], ['avagraha', 'ga'], ['dha'],
      ['dha'], ['avagraha', 'tin'], ['avagraha', 'ka'], ['ta'],
      ['ta'], ['avagraha', 'dhin'], ['avagraha', 'ga'], ['dha'],
    ],
  },
  {
    id: 'teentaal-drut-chalti',
    taalId: 'teentaal',
    names: {
      en: 'Prakar 3 — Drut Chalti Accompaniment',
      kn: 'ಪ್ರಕಾರ ೩ — ದ್ರುತ್ ಚಲ್ತಿ ಪ್ರಕಾರ',
      hi: 'प्रकार ३ — द्रुत चलती प्रकार',
    },
    descriptions: {
      en: 'Crisp Na-Dhin-Dhin-Na articulation for brisk Khayal or Sitar Jhala.',
      kn: 'ವೇಗದ ದ್ರುತ್ ಗಾಯನ ಮತ್ತು ವಾದ್ಯ ಸಂಗೀತದ ಸಾಥ್‌ಗಾಗಿ.',
      hi: 'द्रुत ख़याल और गत संगति के लिए उपयुक्त प्रकार।',
    },
    cells: [
      ['na'], ['dhin'], ['dhin'], ['na'],
      ['na'], ['dhin'], ['dhin'], ['na'],
      ['na'], ['tin'], ['tin'], ['na'],
      ['tita', 'dhin'], ['dhin'], ['dhin'], ['na'],
    ],
  },
  {
    id: 'teentaal-vilambit-badhat',
    taalId: 'teentaal',
    names: {
      en: 'Prakar 4 — Vilambit Badhat (Bada Khayal)',
      kn: 'ಪ್ರಕಾರ ೪ — ವಿಲಂಬಿತ್ ಬಢತ್ (ಬಡಾ ಖಯಾಲ್)',
      hi: 'प्रकार ४ — विलंबित बढ़त (बड़ा ख़याल)',
    },
    descriptions: {
      en: 'Spacious Vilambit accompaniment with DhaGe-TiRaKiTa weight before each vibhag.',
      kn: 'ವಿಲಂಬಿತ್ ಖಯಾಲ್ ಸಾಥ್‌ಗಾಗಿ ಗಂಭೀರ ಧಾಗೆ-ತಿರಕಿಟ ವಜನ್ ಸಹಿತ ಪ್ರಕಾರ.',
      hi: 'विलंबित ख़याल संगति हेतु गंभीर धागे-तिरकिट वज़न।',
    },
    cells: [
      ['dha'], ['avagraha', 'dhin'], ['dhin'], ['dhage', 'dha'],
      ['dha'], ['avagraha', 'dhin'], ['dhin'], ['dhage', 'tirakita'],
      ['dha'], ['avagraha', 'tin'], ['tin'], ['ta', 'tirakita'],
      ['ta'], ['dhin', 'dhin'], ['dhage', 'dhin'], ['dhage', 'dha'],
    ],
  },
  {
    id: 'teentaal-jat-16',
    taalId: 'teentaal',
    names: {
      en: 'Prakar 5 — 16-Matra Jat Ang (Bol-Banav Thumri)',
      kn: 'ಪ್ರಕಾರ ೫ — ೧೬-ಮಾತ್ರೆಯ ಜತ್ ಅಂಗ್ (ಠುಮ್ರಿ ಶೈಲಿ)',
      hi: 'प्रकार ५ — १६-मात्रा जत अंग (बोल-बनाव ठुमरी)',
    },
    descriptions: {
      en: 'Poised pauses on beats 3, 7, 11, 15 giving space for expressive Thumri bol-banav.',
      kn: 'ಭಾವಪೂರ್ಣ ಠುಮ್ರಿ ಗಾಯನಕ್ಕೆ ಅವಕಾಶ ನೀಡುವ ಸುಂದರ ಜತ್ ಪ್ರಕಾರ.',
      hi: 'बोल-बनाव ठुमरी के लिए ठहराव युक्त मधुर जत प्रकार।',
    },
    cells: [
      ['dha'], ['dhin'], ['avagraha'], ['dha'],
      ['dha'], ['dhin'], ['avagraha'], ['dha'],
      ['dha'], ['tin'], ['avagraha'], ['ta'],
      ['ta'], ['dhin'], ['avagraha'], ['dha'],
    ],
  },
  {
    id: 'teentaal-bhajani-16',
    taalId: 'teentaal',
    names: {
      en: 'Prakar 6 — 16-Matra Bhajani / Santavaani Ang',
      kn: 'ಪ್ರಕಾರ ೬ — ೧೬-ಮಾತ್ರೆಯ ಭಜನಿ / ಸಂತವಾಣಿ ಪ್ರಕಾರ',
      hi: 'प्रकार ६ — १६-मात्रा भजनी / संतवाणी अंग',
    },
    descriptions: {
      en: 'Flowing devotional Teentaal lilt for Bhajans & Dasara Padas set to 16 beats.',
      kn: '೧೬ ಮಾತ್ರೆಯ ಭಜನೆ ಮತ್ತು ದಾಸರ ಪದಗಳಿಗೆ ಹೊಂದುವ ಭಜನಿ ನಡೆ.',
      hi: '१६ मात्रा भजन एवं अभंग संगति हेतु लयबद्ध प्रकार।',
    },
    cells: [
      ['dhin', 'na'], ['dhin', 'dhin'], ['dhage', 'ti'], ['dhin', 'na'],
      ['dhin', 'na'], ['dhin', 'dhin'], ['dhage', 'ti'], ['dhin', 'na'],
      ['tin', 'na'], ['tin', 'tin'], ['take', 'ti'], ['tin', 'na'],
      ['dhin', 'na'], ['dhin', 'dhin'], ['dhage', 'ti'], ['dhin', 'na'],
    ],
  },
  {
    id: 'jhaptaal-shuddha',
    taalId: 'jhaptaal',
    names: { en: 'Shuddha Jhaptaal Theka', kn: 'ಶುದ್ಧ ಝಪ್‌ತಾಲ್ ಥೇಕಾ', hi: 'शुद्ध झपताल ठेका' },
    descriptions: {
      en: 'Classic 2+3+2+3 Khanda-jati Jhaptaal Theka.',
      kn: '೨+೩+೨+೩ ವಿಭಾಗಗಳ ಮೂಲ ಝಪ್‌ತಾಲ್ ಥೇಕಾ.',
      hi: '२+३+२+३ विभागों का मूल झपताल ठेका।',
    },
    cells: [
      ['dhi'], ['na'],
      ['dhi'], ['dhi'], ['na'],
      ['ti'], ['na'],
      ['dhi'], ['dhi'], ['na'],
    ],
  },
  {
    id: 'jhaptaal-prakar-1',
    taalId: 'jhaptaal',
    names: {
      en: 'Prakar 1 — TiRaKiTa Alankarik Prakar',
      kn: 'ಪ್ರಕಾರ ೧ — ತಿರಕಿಟ ಅಲಂಕಾರಿಕ ಪ್ರಕಾರ',
      hi: 'प्रकार १ — तिरकिट अलंकारिक प्रकार',
    },
    descriptions: {
      en: 'Adds graceful Kat and TiRaKiTa pickup before Sam and Khali.',
      kn: 'ಸಮ್ ಮತ್ತು ಖಾಲಿಗೆ ಮೊದಲು ತಿರಕಿಟ ಅಲಂಕಾರ ಸಹಿತ.',
      hi: 'सम और खाली से पूर्व मधुर तिरकिट भराव।',
    },
    cells: [
      ['dhi'], ['na', 'kat'],
      ['dhi'], ['dhi', 'tirakita'], ['na'],
      ['ti'], ['na', 'kat'],
      ['dhi'], ['dhi', 'tirakita'], ['na'],
    ],
  },
  {
    id: 'jhaptaal-vilambit',
    taalId: 'jhaptaal',
    names: {
      en: 'Prakar 2 — Vilambit Khayal Bharav',
      kn: 'ಪ್ರಕಾರ ೨ — ವಿಲಂಬಿತ್ ಖಯಾಲ್ ಭರಾವ್',
      hi: 'प्रकार २ — विलंबित ख़याल भराव',
    },
    descriptions: {
      en: 'Deep Bayan DhaGe swells filling slow Jhaptaal Khayal cycles.',
      kn: 'ನಿಧಾನ ಗತಿಯ ಝಪ್‌ತಾಲ್ ಖಯಾಲ್‌ಗೆ ಆಳವಾದ ಬಾಯನ್ ಭರಾವ್ ಪ್ರಕಾರ.',
      hi: 'विलंबित झपताल ख़याल हेतु गहरे बायाँ भराव वाला प्रकार।',
    },
    cells: [
      ['dhin'], ['dhage', 'na'],
      ['dhin'], ['dhin', 'dhage'], ['dhin', 'na'],
      ['tin'], ['take', 'na'],
      ['dhin'], ['dhage', 'tirakita'], ['dhin', 'na'],
    ],
  },
  {
    id: 'jhaptaal-drut',
    taalId: 'jhaptaal',
    names: {
      en: 'Prakar 3 — Drut Instrumental Chalti',
      kn: 'ಪ್ರಕಾರ ೩ — ದ್ರುತ್ ಚಲ್ತಿ ಝಪ್‌ತಾಲ್',
      hi: 'प्रकार ३ — द्रुत चलती झपताल',
    },
    descriptions: {
      en: 'Light fingered articulation for fast Sadra & Sitar Gat.',
      kn: 'ವೇಗದ ಗತ್ ಮತ್ತು ಸಾದ್ರಾ ಸಾಥ್‌ಗಾಗಿ ಚುರುಕಾದ ಪ್ರಕಾರ.',
      hi: 'द्रुत गत एवं सादरा संगति हेतु हल्का व स्पष्ट प्रकार।',
    },
    cells: [
      ['dhi'], ['na'],
      ['dhi', 'na'], ['dhi'], ['na'],
      ['ti'], ['na'],
      ['dhi', 'na'], ['dhi'], ['na'],
    ],
  },
  {
    id: 'ektaal-shuddha',
    taalId: 'ektaal',
    names: { en: 'Shuddha Ektaal Theka', kn: 'ಶುದ್ಧ ಏಕ್‌ತಾಲ್ ಥೇಕಾ', hi: 'शुद्ध एकताल ठेका' },
    descriptions: {
      en: 'Majestic 12-matra Khayal & solo Ektaal Theka.',
      kn: '೧೨ ಮಾತ್ರೆಯ ಗಂಭೀರ ಏಕ್‌ತಾಲ್ ಮೂಲ ಥೇಕಾ.',
      hi: '१२ मात्रा का गंभीर एकताल मूल ठेका।',
    },
    cells: [
      ['dhin'], ['dhin'], ['dhage'], ['tirakita'],
      ['tun'], ['na'], ['kat'], ['ta'],
      ['dhage'], ['tirakita'], ['dhin'], ['na'],
    ],
  },
  {
    id: 'ektaal-drut-prakar',
    taalId: 'ektaal',
    names: { en: 'Prakar 1 — Drut Ektaal', kn: 'ಪ್ರಕಾರ ೧ — ದ್ರುತ್ ಏಕ್‌ತಾಲ್', hi: 'प्रकार १ — द्रुत एकताल' },
    descriptions: {
      en: 'Crisp articulation used in fast Drut Ektaal bandishes.',
      kn: 'ದ್ರುತ್ ಲಯದ ಬಂದಿಶ್‌ಗಳಿಗೆ ಸೂಕ್ತವಾದ ಚುರುಕಾದ ಪ್ರಕಾರ.',
      hi: 'द्रुत लय की बंदिशों के लिए उपयुक्त प्रकार।',
    },
    cells: [
      ['dhin'], ['dhin'], ['dha', 'ge'], ['tita'],
      ['tun'], ['na'], ['kat'], ['ta'],
      ['dha', 'ge'], ['tita'], ['dhin', 'dhin'], ['na'],
    ],
  },
  {
    id: 'ektaal-vilambit',
    taalId: 'ektaal',
    names: {
      en: 'Prakar 2 — Ati-Vilambit Bada Khayal Bharav',
      kn: 'ಪ್ರಕಾರ ೨ — ಅತಿ-ವಿಲಂಬಿತ್ ಬಡಾ ಖಯಾಲ್ ಪ್ರಕಾರ',
      hi: 'प्रकार २ — अति-विलंबित बड़ा ख़याल प्रकार',
    },
    descriptions: {
      en: 'Subdivided micro-pulse guiding ultra-slow Vilambit Ektaal.',
      kn: 'ಅತಿ ನಿಧಾನ ಗತಿಯ ಏಕ್‌ತಾಲ್‌ನಲ್ಲಿ ಮಾತ್ರೆಯ ಸ್ಪಷ್ಟತೆ ನೀಡುವ ಪ್ರಕಾರ.',
      hi: 'अति-विलंबित एकताल में प्रत्येक मात्रा को संभालने वाला भराव।',
    },
    cells: [
      ['dhin', 'dhage'], ['dhin', 'dhage'], ['dhage', 'tete'], ['tirakita', 'taka'],
      ['tun', 'avagraha'], ['na', 'kena'], ['kat', 'avagraha'], ['ta', 'tirakita'],
      ['dhage', 'tete'], ['tirakita', 'taka'], ['dhin', 'dhage'], ['na', 'gena'],
    ],
  },
  {
    id: 'ektaal-madhya',
    taalId: 'ektaal',
    names: {
      en: 'Prakar 3 — Madhya Laya Kda-Dhin Accompaniment',
      kn: 'ಪ್ರಕಾರ ೩ — ಮಧ್ಯ ಲಯ ಕ್ಡ-ಧಿನ್ ಪ್ರಕಾರ',
      hi: 'प्रकार ३ — मध्यलय क्ड-धिन् प्रकार',
    },
    descriptions: {
      en: 'Graceful Kda-Dhin accentuation on Sam and 9th matra.',
      kn: 'ಸಮ್ ಮತ್ತು ೯ನೇ ಮಾತ್ರೆಗೆ ವಿಶೇಷ ವಜನ್ ನೀಡುವ ಮಧ್ಯಲಯ ಪ್ರಕಾರ.',
      hi: 'सम और ९वीं मात्रा पर आकर्षक क्ड-धिन् वज़न।',
    },
    cells: [
      ['kda', 'dhin'], ['dhin'], ['dhage'], ['tirakita'],
      ['tun'], ['na'], ['kat'], ['ta'],
      ['dhage', 'tete'], ['tirakita'], ['kda', 'dhin'], ['na'],
    ],
  },
  {
    id: 'rupak-shuddha',
    taalId: 'rupak',
    names: { en: 'Shuddha Rupak Theka', kn: 'ಶುದ್ಧ ರೂಪಕ್ ಥೇಕಾ', hi: 'शुद्ध रूपक ठेका' },
    descriptions: {
      en: '7-matra cycle (3+2+2) opening with Tin-Tin-Na on Sam/Khali.',
      kn: '೭ ಮಾತ್ರೆಯ (೩+೨+೨) ಮೂಲ ರೂಪಕ್ ಥೇಕಾ.',
      hi: '७ मात्रा (३+२+२) का मूल रूपक ठेका।',
    },
    cells: [['tin'], ['tin'], ['na'], ['dhin'], ['na'], ['dhin'], ['na']],
  },
  {
    id: 'rupak-prakar-1',
    taalId: 'rupak',
    names: {
      en: 'Prakar 1 — Ghazal / Bhavgeet Bharav',
      kn: 'ಪ್ರಕಾರ ೧ — ಭಾವಗೀತೆ / ಗಜಲ್ ಪ್ರಕಾರ',
      hi: 'प्रकार १ — ग़ज़ल / सुगम प्रकार',
    },
    descriptions: {
      en: 'Expressive DhaGe pickup into Sam.',
      kn: 'ಗಜಲ್ ಮತ್ತು ಭಾವಗೀತೆಗಳಿಗೆ ಹೊಂದುವ ಮಧುರ ಪ್ರಕಾರ.',
      hi: 'ग़ज़ल और भावगीत संगति हेतु मधुर प्रकार।',
    },
    cells: [['tin'], ['ti', 'ra'], ['ki', 'tta'], ['dhin'], ['dhin'], ['dha', 'dhage'], ['dhin', 'na']],
  },
  {
    id: 'rupak-drut-khayal',
    taalId: 'rupak',
    names: {
      en: 'Prakar 2 — Drut Khayal / Gat Accompaniment',
      kn: 'ಪ್ರಕಾರ ೨ — ದ್ರುತ್ ಖಯಾಲ್ / ಗತ್ ಪ್ರಕಾರ',
      hi: 'प्रकार २ — द्रुत ख़याल / गत प्रकार',
    },
    descriptions: {
      en: 'Crisp Dhin-DhaGe-Na bounce on beats 4–7.',
      kn: 'ಶಾಸ್ತ್ರೀಯ ಖಯಾಲ್ ಮತ್ತು ಸಿತಾರ್ ಗತ್ ಸಾಥ್‌ಗಾಗಿ ರೂಪಕ್ ಪ್ರಕಾರ.',
      hi: 'ख़याल व सितार गत संगति हेतु स्पष्ट रूपक प्रकार।',
    },
    cells: [['tin'], ['tin'], ['na', 'kat'], ['dhin', 'na'], ['dhage', 'na'], ['dhin', 'na'], ['dhage', 'na']],
  },
  {
    id: 'rupak-addha',
    taalId: 'rupak',
    names: {
      en: 'Prakar 3 — Syncopated Addha / Thumri Lilt',
      kn: 'ಪ್ರಕಾರ ೩ — ಅದ್ಧಾ / ಠುಮ್ರಿ ಲಯಬದ್ಧ ಪ್ರಕಾರ',
      hi: 'प्रकार ३ — अद्धा / ठुमरी लोचदार प्रकार',
    },
    descriptions: {
      en: 'Off-beat Bayan Ge inflection beloved in Ghazal accompaniment.',
      kn: 'ಗಜಲ್ ಸಾಥ್‌ನಲ್ಲಿ ಬಳಸುವ ಆಕರ್ಷಕ ಬಾಯನ್ ಗೆ ಲಯವಿನ್ಯಾಸ.',
      hi: 'ग़ज़ल संगति में प्रयुक्त लोचदार बायाँ गे प्रकार।',
    },
    cells: [['tin'], ['avagraha', 'tin'], ['na'], ['dhin'], ['avagraha', 'ge'], ['dhin'], ['na', 'gena']],
  },
  {
    id: 'dadra-shuddha',
    taalId: 'dadra',
    names: { en: 'Shuddha Dadra Theka', kn: 'ಶುದ್ಧ ದಾದ್ರಾ ಥೇಕಾ', hi: 'शुद्ध दादरा ठेका' },
    descriptions: { en: '6-matra (3+3) Dadra Theka.', kn: '೬ ಮಾತ್ರೆಯ ಮೂಲ ದಾದ್ರಾ ಥೇಕಾ.', hi: '६ मात्रा मूल दादरा ठेका।' },
    cells: [['dha'], ['dhin'], ['na'], ['dha'], ['tun'], ['na']],
  },
  {
    id: 'dadra-khemta',
    taalId: 'dadra',
    names: { en: 'Prakar 1 — Khemta / Laggi Lilt', kn: 'ಪ್ರಕಾರ ೧ — ಖೇಮ್ಟಾ / ಲಗ್ಗಿ ಪ್ರಕಾರ', hi: 'प्रकार १ — खेमटा / लग्गी' },
    descriptions: {
      en: 'Doubled swing for devotional & light classical.',
      kn: 'ದಾಸರ ಪದ ಮತ್ತು ಭಜನೆಗಳಿಗೆ ಬಳಸುವ ಉತ್ಸಾಹಭರಿತ ಪ್ರಕಾರ.',
      hi: 'भजन एवं ठुमरी में प्रयुक्त लोचदार प्रकार।',
    },
    cells: [['dha', 'te'], ['dhin', 'na'], ['dhage', 'ti'], ['ta', 'te'], ['tin', 'na'], ['dhage', 'dhin']],
  },
  {
    id: 'dadra-garba',
    taalId: 'dadra',
    names: {
      en: 'Prakar 2 — Garba / Folk Bounce',
      kn: 'ಪ್ರಕಾರ ೨ — ಗರ್ಬಾ / ಜಾನಪದ ಪ್ರಕಾರ',
      hi: 'प्रकार २ — गरबा / लोक छंद प्रकार',
    },
    descriptions: {
      en: 'Festive 3+3 folk & devotional Dadra groove.',
      kn: 'ಜಾನಪದ ಗೀತೆ ಮತ್ತು ಉತ್ಸವದ ಹಾಡುಗಳಿಗೆ ಹೊಂದುವ ದಾದ್ರಾ ಪ್ರಕಾರ.',
      hi: 'लोक संगीत एवं उत्सव गीतों हेतु ऊर्जावान दादरा प्रकार।',
    },
    cells: [['dha'], ['dhin', 'na'], ['dha'], ['ta'], ['tin', 'na'], ['dha']],
  },
  {
    id: 'dadra-ghazal',
    taalId: 'dadra',
    names: {
      en: 'Prakar 3 — Ghazal Vilambit Bharav',
      kn: 'ಪ್ರಕಾರ ೩ — ಗಜಲ್ ವಿಲಂಬಿತ್ ಪ್ರಕಾರ',
      hi: 'प्रकार ३ — ग़ज़ल विलंबित भराव',
    },
    descriptions: {
      en: 'Intimate slow Dadra with soft TiRaKiTa pickup.',
      kn: 'ನಿಧಾನ ಗತಿಯ ಭಾವಗೀತೆ ಮತ್ತು ಗಜಲ್‌ಗೆ ಮೃದುವಾದ ದಾದ್ರಾ ಪ್ರಕಾರ.',
      hi: 'धीमी गति की ग़ज़ल एवं गीत हेतु कोमल दादरा प्रकार।',
    },
    cells: [['dha'], ['avagraha', 'dhin'], ['na', 'dhage'], ['dha'], ['tun', 'na'], ['tirakita', 'dhin']],
  },
  {
    id: 'dadra-drut-laggi',
    taalId: 'dadra',
    names: {
      en: 'Prakar 4 — Drut Dadra Laggi',
      kn: 'ಪ್ರಕಾರ ೪ — ದ್ರುತ್ ದಾದ್ರಾ ಲಗ್ಗಿ',
      hi: 'प्रकार ४ — द्रुत दादरा लग्गी',
    },
    descriptions: {
      en: 'Sparkling fast accompaniment for Dadra/Thumri climax.',
      kn: 'ದಾದ್ರಾ ಮತ್ತು ಠುಮ್ರಿ ಅಂತ್ಯದ ವೇಗದ ಲಗ್ಗಿ ಪ್ರಕಾರ.',
      hi: 'दादरा व ठुमरी के समापन अंश हेतु तेज़ लग्गी प्रकार।',
    },
    cells: [['dhage', 'ti'], ['na', 'kena'], ['dhin', 'na'], ['take', 'ti'], ['na', 'kena'], ['dhin', 'na']],
  },
  {
    id: 'keherwa-shuddha',
    taalId: 'keherwa',
    names: { en: 'Shuddha Keherwa Theka', kn: 'ಶುದ್ಧ ಕಹೆರ್ವಾ ಥೇಕಾ', hi: 'शुद्ध कहरवा ठेका' },
    descriptions: { en: '8-matra (4+4) Keherwa Theka.', kn: '೮ ಮಾತ್ರೆಯ ಮೂಲ ಕಹೆರ್ವಾ ಥೇಕಾ.', hi: '८ मात्रा मूल कहरवा ठेका।' },
    cells: [['dha'], ['ge'], ['na'], ['ti'], ['na'], ['ka'], ['dhin'], ['na']],
  },
  {
    id: 'keherwa-bhajani',
    taalId: 'keherwa',
    names: {
      en: 'Prakar 1 — Bhajani Theka (Dasara Pada / Abhang)',
      kn: 'ಪ್ರಕಾರ ೧ — ಭಜನಿ ಥೇಕಾ (ದಾಸರ ಪದ / ಅಭಂಗ್)',
      hi: 'प्रकार १ — भजनी ठेका (अभंग / भजन)',
    },
    descriptions: {
      en: 'Devotional Bhajani Theka beloved across Karnataka & Maharashtra.',
      kn: 'ಕರ್ನಾಟಕದ ದಾಸರ ಪದ, ವಚನ ಮತ್ತು ಭಜನೆಗಳಲ್ಲಿ ಅತಿ ಜನಪ್ರಿಯವಾದ ಭಜನಿ ಥೇಕಾ.',
      hi: 'भजन व अभंग में अत्यंत लोकप्रिय भजनी ठेका।',
    },
    cells: [
      ['dhin', 'na'], ['dhin', 'dhin'], ['dhage', 'ti'], ['dhin', 'na'],
      ['tin', 'na'], ['tin', 'tin'], ['take', 'ti'], ['dhin', 'na'],
    ],
  },
  {
    id: 'keherwa-qawwali',
    taalId: 'keherwa',
    names: {
      en: 'Prakar 2 — Qawwali / Sufi Duff Ang',
      kn: 'ಪ್ರಕಾರ ೨ — ಖವ್ವಾಲಿ / ಸೂಫಿ ಶೈಲಿ',
      hi: 'प्रकार २ — क़व्वाली / सूफ़ी अंग',
    },
    descriptions: {
      en: 'Driving Kat & Dha accentuation matching group claps.',
      kn: 'ಚಪ್ಪಾಳೆಯೊಂದಿಗೆ ಬೆರೆಯುವ ಉತ್ಸಾಹಭರಿತ ಖವ್ವಾಲಿ ಕಹೆರ್ವಾ.',
      hi: 'ताली के साथ गूँजने वाला ऊर्जावान क़व्वाली ठेका।',
    },
    cells: [
      ['dha', 'kat'], ['dha', 'dhin'], ['ta', 'kat'], ['dha', 'dhin'],
      ['dha', 'kat'], ['tin', 'na'], ['ta', 'kat'], ['dhin', 'na'],
    ],
  },
  {
    id: 'keherwa-dhumali',
    taalId: 'keherwa',
    names: {
      en: 'Prakar 3 — Dhumali Ang (8-Matra)',
      kn: 'ಪ್ರಕಾರ ೩ — ಧುಮಾಲಿ ಅಂಗ್ (೮ ಮಾತ್ರೆ)',
      hi: 'प्रकार ३ — धुमाली अंग (८ मात्रा)',
    },
    descriptions: {
      en: 'Classic Dha-Dhin-Dha-Tin Dhumali cadence for Geet & Bhajan.',
      kn: 'ಗೀತೆ ಮತ್ತು ಭಜನೆಗಳಿಗೆ ಬಳಸುವ ಸಾಂಪ್ರದಾಯಿಕ ಧುಮಾಲಿ ಪ್ರಕಾರ.',
      hi: 'गीत व भजन में प्रयुक्त पारंपरिक धुमाली प्रकार।',
    },
    cells: [
      ['dha'], ['dhin'], ['dha'], ['tin'],
      ['tita'], ['dhin'], ['dhage', 'tita'], ['dhin', 'na'],
    ],
  },
  {
    id: 'keherwa-ghazal-vilambit',
    taalId: 'keherwa',
    names: {
      en: 'Prakar 4 — Ghazal / Bhavgeet Vilambit Swing',
      kn: 'ಪ್ರಕಾರ ೪ — ಗಜಲ್ / ಭಾವಗೀತೆ ವಿಲಂಬಿತ್ ಕಹೆರ್ವಾ',
      hi: 'प्रकार ४ — ग़ज़ल विलंबित झूमता प्रकार',
    },
    descriptions: {
      en: 'Poetic Bayan meend pocket for slow Ghazals & Kannada Bhavgeete.',
      kn: 'ಭಾವಗೀತೆ ಮತ್ತು ನಿಧಾನ ಗಜಲ್‌ಗಳಿಗೆ ಹೇಳಿಮಾಡಿಸಿದ ಮಧುರ ಪ್ರಕಾರ.',
      hi: 'ग़ज़ल संगति के लिए मींड युक्त मधुर विलंबित प्रकार।',
    },
    cells: [
      ['dha'], ['avagraha', 'ge'], ['na', 'ti'], ['na', 'dhage'],
      ['tin'], ['avagraha', 'ke'], ['dhin', 'na'], ['dhage', 'na'],
    ],
  },
  {
    id: 'keherwa-punjabi',
    taalId: 'keherwa',
    names: {
      en: 'Prakar 5 — Punjabi / Folk Bounce',
      kn: 'ಪ್ರಕಾರ ೫ — ಪಂಜಾಬಿ ಜಾನಪದ ನಡೆ',
      hi: 'प्रकार ५ — पंजाबी लोक ठेका',
    },
    descriptions: {
      en: 'Upbeat syncopated Bayan-Chanti folk groove.',
      kn: 'ಲವಲವಿಕೆಯ ಪಂಜಾಬಿ ಮತ್ತು ಜಾನಪದ ಲಯ ಪ್ರಕಾರ.',
      hi: 'उल्लासपूर्ण पंजाबी लोक छंद प्रकार।',
    },
    cells: [
      ['dha'], ['avagraha', 'dhin'], ['na', 'dha'], ['dhin'],
      ['ta'], ['avagraha', 'tin'], ['na', 'dha'], ['dhin'],
    ],
  },
  {
    id: 'keherwa-chalti-laggi',
    taalId: 'keherwa',
    names: {
      en: 'Prakar 6 — Chalti Laggi Theka',
      kn: 'ಪ್ರಕಾರ ೬ — ಚಲ್ತಿ ಲಗ್ಗಿ ಪ್ರಕಾರ',
      hi: 'प्रकार ६ — चलती लग्गी प्रकार',
    },
    descriptions: {
      en: 'Rolling DhaGe-TiNa-KeNa accompaniment for brisk tempo.',
      kn: 'ವೇಗದ ಕಹೆರ್ವಾ ಸಾಥ್‌ಗಾಗಿ ನಿರಂತರ ಉರುಳುವ ಲಗ್ಗಿ ಪ್ರಕಾರ.',
      hi: 'तेज़ गति संगति हेतु निरंतर बहने वाला लग्गी ठेका।',
    },
    cells: [
      ['dhage', 'ti'], ['na', 'ke'], ['na', 'dhin'], ['na', 'gena'],
      ['take', 'ti'], ['na', 'ke'], ['na', 'dhin'], ['na', 'gena'],
    ],
  },
  {
    id: 'tilwada-shuddha',
    taalId: 'tilwada',
    names: { en: 'Shuddha Tilwada Theka', kn: 'ಶುದ್ಧ ತಿಲ್ವಾಡಾ ಥೇಕಾ', hi: 'शुद्ध तिलवाड़ा ठेका' },
    descriptions: {
      en: 'Grand 16-matra Vilambit Khayal Theka.',
      kn: '೧೬ ಮಾತ್ರೆಯ ಬಡಾ ಖಯಾಲ್ ಮೂಲ ತಿಲ್ವಾಡಾ ಥೇಕಾ.',
      hi: '१६ मात्रा विलंबित ख़याल मूल तिलवाड़ा ठेका।',
    },
    cells: [
      ['dha'], ['tirakita'], ['dhin'], ['dhin'],
      ['dha'], ['dha'], ['tin'], ['tin'],
      ['ta'], ['tirakita'], ['dhin'], ['dhin'],
      ['dha'], ['dha'], ['dhin'], ['dhin'],
    ],
  },
  {
    id: 'tilwada-vilambit-bharav',
    taalId: 'tilwada',
    names: {
      en: 'Prakar 1 — Alankarik Vilambit Tilwada',
      kn: 'ಪ್ರಕಾರ ೧ — ಅಲಂಕಾರಿಕ ವಿಲಂಬಿತ್ ತಿಲ್ವಾಡಾ',
      hi: 'प्रकार १ — अलंकारिक विलंबित तिलवाड़ा',
    },
    descriptions: {
      en: 'Subtle DhaGe & TiRaKiTaTaKa poise for slow Khayal badhat.',
      kn: 'ವಿಲಂಬಿತ್ ಗಾಯನಕ್ಕೆ ಆಧಾರ ನೀಡುವ ಸೂಕ್ಷ್ಮ ಭರಾವ್ ಪ್ರಕಾರ.',
      hi: 'विलंबित गायकी को संभालने वाला सूक्ष्म भराव प्रकार।',
    },
    cells: [
      ['dha'], ['tirakitataka'], ['dhin', 'dhage'], ['dhin', 'dhage'],
      ['dha', 'dhage'], ['dha'], ['tin', 'na'], ['tin', 'kena'],
      ['ta'], ['tirakitataka'], ['dhin', 'dhage'], ['dhin', 'dhage'],
      ['dha', 'dhage'], ['dha'], ['dhin', 'dhage'], ['dhin', 'gena'],
    ],
  },
  {
    id: 'jhoomra-shuddha',
    taalId: 'jhoomra',
    names: { en: 'Shuddha Jhoomra Theka', kn: 'ಶುದ್ಧ ಝೂಮ್ರಾ ಥೇಕಾ', hi: 'शुद्ध झूमरा ठेका' },
    descriptions: {
      en: '14-matra (3+4+3+4) majestic Vilambit Khayal cycle.',
      kn: '೧೪ ಮಾತ್ರೆಯ (೩+೪+೩+೪) ಗಂಭೀರ ಮೂಲ ಝೂಮ್ರಾ ಥೇಕಾ.',
      hi: '१४ मात्रा (३+४+३+४) गंभीर मूल झूमरा ठेका।',
    },
    cells: [
      ['dhin'], ['dha'], ['tirakita'],
      ['dhin'], ['dhin'], ['dhage'], ['tirakita'],
      ['tin'], ['ta'], ['tirakita'],
      ['dhin'], ['dhin'], ['dhage'], ['tirakita'],
    ],
  },
  {
    id: 'jhoomra-vilambit',
    taalId: 'jhoomra',
    names: {
      en: 'Prakar 1 — Vilambit Badhat Jhoomra',
      kn: 'ಪ್ರಕಾರ ೧ — ವಿಲಂಬಿತ್ ಬಢತ್ ಝೂಮ್ರಾ',
      hi: 'प्रकार १ — विलंबित बढ़त झूमरा',
    },
    descriptions: {
      en: 'Swaying avagraha pause on Beat 2 (Dhin — Dha TiRaKiTa) traditional in Kirana/Agra Khayal.',
      kn: 'ಕಿರಾನಾ ಮತ್ತು ಆಗ್ರಾ ಖಯಾಲ್ ಶೈಲಿಯ ತೂಗು ನಡಿಗೆಯ ಝೂಮ್ರಾ ಪ್ರಕಾರ.',
      hi: 'किराना व आगरा ख़याल परंपरा का झूमता हुआ झूमरा प्रकार।',
    },
    cells: [
      ['dhin'], ['avagraha', 'dha'], ['tirakita'],
      ['dhin', 'dhage'], ['dhin'], ['dhage', 'tete'], ['tirakita'],
      ['tin'], ['avagraha', 'ta'], ['tirakita'],
      ['dhin', 'dhage'], ['dhin'], ['dhage', 'tete'], ['tirakita'],
    ],
  },
  {
    id: 'deepchandi-shuddha',
    taalId: 'deepchandi',
    names: { en: 'Shuddha Deepchandi Theka', kn: 'ಶುದ್ಧ ದೀಪ್‌ಚಂದಿ ಥೇಕಾ', hi: 'शुद्ध दीपचंदी ठेका' },
    descriptions: {
      en: 'Classic 14-matra (3+4+3+4) Thumri & Hori Theka.',
      kn: '೧೪ ಮಾತ್ರೆಯ ಮೂಲ ದೀಪ್‌ಚಂದಿ ಥೇಕಾ.',
      hi: '१४ मात्रा का मूल दीपचंदी ठेका।',
    },
    cells: [
      ['dha'], ['dhin'], ['avagraha'],
      ['dha'], ['dha'], ['tin'], ['avagraha'],
      ['ta'], ['tin'], ['avagraha'],
      ['dha'], ['dha'], ['dhin'], ['avagraha'],
    ],
  },
  {
    id: 'deepchandi-chanchar',
    taalId: 'deepchandi',
    names: {
      en: 'Prakar 1 — Banarasi Chanchar / Thumri Ang',
      kn: 'ಪ್ರಕಾರ ೧ — ಬನಾರಸಿ ಚಾಂಚರ್ / ಠುಮ್ರಿ ಶೈಲಿ',
      hi: 'प्रकार १ — बनारसी चाँचर / ठुमरी अंग',
    },
    descriptions: {
      en: 'Graceful DhaGe & TiRaKiTa flourishes on the silent avagraha beats.',
      kn: 'ವಿರಾಮದ ಮಾತ್ರೆಗಳಲ್ಲಿ ಮಧುರ ಧಾಗೆ ಮತ್ತು ತಿರಕಿಟ ಅಲಂಕಾರ ಸಹಿತ ಚಾಂಚರ್ ಪ್ರಕಾರ.',
      hi: 'अवग्रह मात्राओं पर मधुर धागे व तिरकिट अलंकरण युक्त चाँचर प्रकार।',
    },
    cells: [
      ['dha'], ['dhin'], ['avagraha', 'dhage'],
      ['dha'], ['dha'], ['tin'], ['tirakita'],
      ['ta'], ['tin'], ['avagraha', 'take'],
      ['dha'], ['dha'], ['dhin'], ['dhage', 'dha'],
    ],
  },
  {
    id: 'deepchandi-jat',
    taalId: 'deepchandi',
    names: {
      en: 'Prakar 2 — 14-Matra Jat Ang',
      kn: 'ಪ್ರಕಾರ ೨ — ೧೪-ಮಾತ್ರೆಯ ಜತ್ ಪ್ರಕಾರ',
      hi: 'प्रकार २ — १४-मात्रा जत अंग',
    },
    descriptions: {
      en: 'Heavy Bayan Gumak stroke on Beat 4 & 11 for expressive Purab Thumri.',
      kn: 'ಪೂರಬ್ ಅಂಗ್ ಠುಮ್ರಿ ಗಾಯನಕ್ಕೆ ಆಳವಾದ ಬಾಯನ್ ವಜನ್ ನೀಡುವ ಜತ್ ಪ್ರಕಾರ.',
      hi: 'पूरब अंग ठुमरी हेतु गंभीर बायाँ गुमक वाला जत प्रकार।',
    },
    cells: [
      ['dha'], ['dhin'], ['avagraha'],
      ['dha', 'ge'], ['dhin'], ['tin'], ['avagraha'],
      ['ta'], ['tin'], ['avagraha'],
      ['dha', 'ge'], ['dhin'], ['dhin'], ['avagraha'],
    ],
  },
  {
    id: 'adachautaal-shuddha',
    taalId: 'adachautaal',
    names: { en: 'Shuddha Ada Chautaal Theka', kn: 'ಶುದ್ಧ ಆಡಾ ಚೌತಾಲ್ ಥೇಕಾ', hi: 'शुद्ध आड़ा चौताल ठेका' },
    descriptions: {
      en: '14-matra (2×7 vibhags) Khayal & solo cycle.',
      kn: '೧೪ ಮಾತ್ರೆಯ (೭ ವಿಭಾಗಗಳ) ಮೂಲ ಆಡಾ ಚೌತಾಲ್ ಥೇಕಾ.',
      hi: '१४ मात्रा (७ विभाग) का मूल आड़ा चौताल ठेका।',
    },
    cells: [
      ['dhin'], ['tirakita'], ['dhin'], ['na'],
      ['tun'], ['na'], ['kat'], ['ta'],
      ['tirakita'], ['dhin'], ['na'], ['dhin'],
      ['dhin'], ['na'],
    ],
  },
  {
    id: 'adachautaal-madhya',
    taalId: 'adachautaal',
    names: {
      en: 'Prakar 1 — Madhya Laya Alankarik Prakar',
      kn: 'ಪ್ರಕಾರ ೧ — ಮಧ್ಯ ಲಯ ಅಲಂಕಾರಿಕ ಪ್ರಕಾರ',
      hi: 'प्रकार १ — मध्यलय अलंकारिक प्रकार',
    },
    descriptions: {
      en: 'Enriched with DhaGe-TiRaKiTa before Sam.',
      kn: 'ಸಮ್ ಮುನ್ನ ಧಾಗೆ-ತಿರಕಿಟ ಮೆರುಗು ನೀಡುವ ಆಡಾ ಚೌತಾಲ್ ಪ್ರಕಾರ.',
      hi: 'सम से पूर्व धागे-तिरकिट भराव सहित आड़ा चौताल प्रकार।',
    },
    cells: [
      ['dhin'], ['tirakita'], ['dhin'], ['na'],
      ['tun'], ['na'], ['kat'], ['ta'],
      ['dhage', 'tirakita'], ['dhin'], ['na'], ['dhage', 'tirakita'],
      ['dhin'], ['na'],
    ],
  },
  {
    id: 'dhamar-shuddha',
    taalId: 'dhamar',
    names: { en: 'Shuddha Dhamar Theka', kn: 'ಶುದ್ಧ ಧಮಾರ್ ಥೇಕಾ', hi: 'शुद्ध धमार ठेका' },
    descriptions: { en: '14-matra (5+2+3+4) Dhamar cycle.', kn: '೧೪ ಮಾತ್ರೆಯ ಸಾಂಪ್ರದಾಯಿಕ ಧಮಾರ್ ಥೇಕಾ.', hi: '१४ मात्रा पारंपरिक धमार ठेका।' },
    cells: [
      ['ka'], ['dhi'], ['tta'], ['dhi'], ['tta'],
      ['dha'], ['avagraha'],
      ['ga'], ['ti'], ['tta'],
      ['ti'], ['tta'], ['ta'], ['avagraha'],
    ],
  },
  {
    id: 'dhamar-pakhawaj',
    taalId: 'dhamar',
    names: {
      en: 'Prakar 1 — Pakhawaj Open-Baaj Bharav',
      kn: 'ಪ್ರಕಾರ ೧ — ಪಖಾವಜ್ ಅಂಗ್ ಭರಾವ್ ಪ್ರಕಾರ',
      hi: 'प्रकार १ — पखावज अंग खुला भराव',
    },
    descriptions: {
      en: 'Resonant Dhet & GaDiGaNa pickup into Beat 1 Ka-Dhi-Ṭa.',
      kn: 'ಧೇತ್ ಮತ್ತು ಗದಿಗನ ಸಹಿತ ಗಂಭೀರ ಧಮಾರ್ ಪ್ರಕಾರ.',
      hi: 'धेत् एवं गदिगन युक्त ओजस्वी धमार प्रकार।',
    },
    cells: [
      ['ka'], ['dhi'], ['tta'], ['dhi'], ['tta'],
      ['dha'], ['dhet'],
      ['ga'], ['ti'], ['tta'],
      ['ti'], ['tta'], ['ta'], ['gadigana'],
    ],
  },
  {
    id: 'chautaal-shuddha',
    taalId: 'chautaal',
    names: { en: 'Shuddha Chautaal Theka', kn: 'ಶುದ್ಧ ಚೌತಾಲ್ ಥೇಕಾ', hi: 'शुद्ध चौताल ठेका' },
    descriptions: {
      en: '12-matra ancient Dhrupad & Paran cycle.',
      kn: '೧೨ ಮಾತ್ರೆಯ ಧ್ರುಪದ್ ಮತ್ತು ಪರನ್ ಮೂಲ ಚೌತಾಲ್ ಥೇಕಾ.',
      hi: '१२ मात्रा प्राचीन ध्रुपद व परन मूल चौताल ठेका।',
    },
    cells: [
      ['dha'], ['dha'], ['din'], ['ta'],
      ['tita'], ['dha'], ['din'], ['ta'],
      ['tita'], ['kat'], ['gadigana'], ['dha'],
    ],
  },
  {
    id: 'chautaal-dhrupad',
    taalId: 'chautaal',
    names: {
      en: 'Prakar 1 — Dhrupad Open-Hand Prakar',
      kn: 'ಪ್ರಕಾರ ೧ — ಧ್ರುಪದ್ ತೆರೆದ ಹಸ್ತದ ಪ್ರಕಾರ',
      hi: 'प्रकार १ — ध्रुपद खुला बाज प्रकार',
    },
    descriptions: {
      en: 'Adds DhumKiTa & TiRaKiTaTaKa grandeur in the 5th & 6th vibhags.',
      kn: 'ಧುಮ್‌ಕಿಟ ಮತ್ತು ಗದಿಗನ ಮೆರುಗು ನೀಡುವ ಭವ್ಯ ಚೌತಾಲ್ ಪ್ರಕಾರ.',
      hi: 'धुमकिट व गदिगन से युक्त भव्य चौताल प्रकार।',
    },
    cells: [
      ['dha'], ['dha'], ['din'], ['ta'],
      ['dhumkita'], ['dha'], ['din'], ['ta'],
      ['tirakitataka'], ['kat'], ['gadigana'], ['dha'],
    ],
  },
  {
    id: 'sooltaal-shuddha',
    taalId: 'sooltaal',
    names: { en: 'Shuddha Sooltaal Theka', kn: 'ಶುದ್ಧ ಸೂಲ್‌ತಾಲ್ ಥೇಕಾ', hi: 'शुद्ध सूलताल ठेका' },
    descriptions: {
      en: '10-matra (2×5) vigorous Dhrupad Taal.',
      kn: '೧೦ ಮಾತ್ರೆಯ ಉತ್ಸಾಹಭರಿತ ಮೂಲ ಸೂಲ್‌ತಾಲ್ ಥೇಕಾ.',
      hi: '१० मात्रा का ओजस्वी मूल सूलताल ठेका।',
    },
    cells: [
      ['dha'], ['dha'], ['din'], ['ta'], ['tita'],
      ['dha'], ['tita'], ['kat'], ['gadigana'], ['dha'],
    ],
  },
  {
    id: 'sooltaal-paran-ang',
    taalId: 'sooltaal',
    names: {
      en: 'Prakar 1 — Vigorous DhumKiTa Sooltaal',
      kn: 'ಪ್ರಕಾರ ೧ — ಧುಮ್‌ಕಿಟ ಪರನ್-ಅಂಗ್ ಸೂಲ್‌ತಾಲ್',
      hi: 'प्रकार १ — धुमकिट परन-अंग सूलताल',
    },
    descriptions: {
      en: 'Brisk Pakhawaj-ang Sooltaal variation.',
      kn: 'ಪಖಾವಜ್ ಶೈಲಿಯ ತೇಜಸ್ವಿ ಸೂಲ್‌ತಾಲ್ ಪ್ರಕಾರ.',
      hi: 'पखावज शैली का ओजस्वी सूलताल प्रकार।',
    },
    cells: [
      ['dha'], ['dhet'], ['din'], ['ta'], ['dhumkita'],
      ['dha'], ['tirakita'], ['kat'], ['gadigana'], ['dha'],
    ],
  },
  {
    id: 'pashto-shuddha',
    taalId: 'pashto',
    names: { en: 'Shuddha Pashto / Tivra Theka', kn: 'ಶುದ್ಧ ಪಶ್ತೋ / ತೀವ್ರಾ ಥೇಕಾ', hi: 'शुद्ध पश्तो / तीव्रा ठेका' },
    descriptions: {
      en: '7-matra (3+2+2) cycle with bold Sam clap on Beat 1.',
      kn: '೧ನೇ ಮಾತ್ರೆಯ ಸಮ್ ತಾಳಿ ಸಹಿತ ೭ ಮಾತ್ರೆಯ ಮೂಲ ತೀವ್ರಾ/ಪಶ್ತೋ ಥೇಕಾ.',
      hi: 'प्रथम मात्रा पर सम ताली सहित ७ मात्रा का मूल तीव्रा/पश्तो ठेका।',
    },
    cells: [['dha'], ['din'], ['ta'], ['tita'], ['kat'], ['gadigana'], ['dha']],
  },
  {
    id: 'pashto-folk',
    taalId: 'pashto',
    names: {
      en: 'Prakar 1 — Energetic Pashto Folk Lilt',
      kn: 'ಪ್ರಕಾರ ೧ — ಚುರುಕಾದ ಪಶ್ತೋ ಪ್ರಕಾರ',
      hi: 'प्रकार १ — ऊर्जावान पश्तो लोक प्रकार',
    },
    descriptions: {
      en: 'Crisp Tabla-oriented Dha-Dhin-Na Pashto accompaniment.',
      kn: 'ಸುಗಮ ಮತ್ತು ಜಾನಪದ ಗೀತೆಗಳಿಗೆ ಹೊಂದುವ ಚುರುಕಾದ ಪಶ್ತೋ ನಡೆ.',
      hi: 'सुगम व लोक संगीत हेतु तराशा हुआ पश्तो प्रकार।',
    },
    cells: [['dha'], ['dhin', 'na'], ['ta'], ['dhage'], ['na'], ['dhin', 'na'], ['dha']],
  },
  // --- CLASSICAL VILAMBIT, MADHYA, DRUT & 300-420 BPM ATI-DRUT PRAKARS ACROSS ALL 15 TAALS ---
  {
    id: 'teentaal-vilambit-bada-khayal',
    taalId: 'teentaal',
    layaBand: 'vilambit',
    bpmRange: { min: 20, max: 56, recommended: 36 },
    lockLayaRange: true,
    source: 'classical',
    names: {
      en: 'Vilambit Khayal Teentaal (20–56 BPM)',
      kn: 'ವಿಲಂಬಿತ್ ಖಯಾಲ್ ತೀನ್‌ತಾಲ್ (20–56 BPM)',
      hi: 'विलंबित ख़याल तीनताल (20–56 BPM)',
    },
    descriptions: {
      en: 'Spacious slow-tempo Khayal accompaniment with cushioned DhaGe-TiRaKiTa fillers.',
      kn: 'ನಿಧಾನ ಗತಿಯ ವಿಲಂಬಿತ್ ಖಯಾಲ್ ಗಾಯನಕ್ಕೆ ಧಾಗೆ-ತಿರಕಿಟ ಭರಾವ್ ಸಹಿತ ತೀನ್‌ತಾಲ್.',
      hi: 'विलंबित ख़याल गायन हेतु धागे-तिरकिट भराव युक्त तीनताल।',
    },
    cells: [
      ['dha', 'avagraha'], ['dhin', 'tirakita'], ['dhin', 'avagraha'], ['dha', 'dhage'],
      ['dha', 'avagraha'], ['dhin', 'tirakita'], ['dhin', 'avagraha'], ['dha', 'gina'],
      ['dha', 'avagraha'], ['tin', 'tirakita'], ['tin', 'avagraha'], ['ta', 'kina'],
      ['ta', 'avagraha'], ['dhin', 'tirakita'], ['dhin', 'avagraha'], ['dha', 'dhage'],
    ],
  },
  {
    id: 'teentaal-ati-drut-400',
    taalId: 'teentaal',
    layaBand: 'ati_drut',
    bpmRange: { min: 240, max: 420, recommended: 320 },
    lockLayaRange: false,
    source: 'classical',
    names: {
      en: 'Ati-Drut Tarana Teentaal (240–420 BPM)',
      kn: 'ಅತಿ-ದ್ರುತ್ ತರಾನಾ ತೀನ್‌ತಾಲ್ (240–420 BPM)',
      hi: 'अति-द्रुत तराना तीनताल (240–420 BPM)',
    },
    descriptions: {
      en: 'Single-stroke crisp Chanti/Siyahi skeleton engineered to stay clean at 300–400+ BPM.',
      kn: '೩೦೦–೪೦೦+ BPM ಅತಿವೇಗದ ತರಾನಾ/ಝಾಲಾದಲ್ಲೂ ಸ್ಪಷ್ಟವಾಗಿ ಕೇಳಿಸುವ ಹಗುರ ನಡೆ.',
      hi: '३००–४००+ BPM अति-द्रुत तराना व झाला में स्पष्ट रहने वाला हल्का ठेका।',
    },
    cells: [
      ['na'], ['dhin'], ['dhin'], ['na'],
      ['na'], ['dhin'], ['dhin'], ['na'],
      ['na'], ['tin'], ['tin'], ['na'],
      ['ta'], ['dhin'], ['dhin'], ['dha'],
    ],
  },
  {
    id: 'ektaal-ati-vilambit-khayal',
    taalId: 'ektaal',
    layaBand: 'vilambit',
    bpmRange: { min: 12, max: 40, recommended: 22 },
    lockLayaRange: true,
    source: 'classical',
    names: {
      en: 'Ati-Vilambit Bada Khayal Ektaal (12–40 BPM)',
      kn: 'ಅತಿ-ವಿಲಂಬಿತ್ ಬಡಾ ಖಯಾಲ್ ಏಕ್‌ತಾಲ್ (12–40 BPM)',
      hi: 'अति-विलंबित बड़ा ख़याल एकताल (12–40 BPM)',
    },
    descriptions: {
      en: 'Classic 12–40 BPM Bada Khayal Ektaal with sub-beat Bayan & TiRaKiTa cushions.',
      kn: 'ಶಾಸ್ತ್ರೀಯ ಬಡಾ ಖಯಾಲ್ ಗಾಯನಕ್ಕಾಗಿ ನಿಧಾನ ಗತಿಯ (12–40 BPM) ಏಕ್‌ತಾಲ್.',
      hi: 'बड़ा ख़याल गायन के लिए १२–४० BPM का पारंपरिक विलंबित एकताल।',
    },
    cells: [
      ['dhin', 'avagraha', 'ge'], ['dhin', 'tirakita'],
      ['dhage', 'avagraha'], ['tirakita'],
      ['tun', 'avagraha'], ['na', 'kat'],
      ['kat', 'avagraha'], ['ta', 'tirakita'],
      ['dhage', 'avagraha'], ['tirakita'],
      ['dhin', 'na'], ['na', 'dhage'],
    ],
  },
  {
    id: 'ektaal-ati-drut-400',
    taalId: 'ektaal',
    layaBand: 'ati_drut',
    bpmRange: { min: 240, max: 400, recommended: 300 },
    lockLayaRange: false,
    source: 'classical',
    names: {
      en: 'Ati-Drut Ektaal (240–400 BPM)',
      kn: 'ಅತಿ-ದ್ರುತ್ ಏಕ್‌ತಾಲ್ (240–400 BPM)',
      hi: 'अति-द्रुत एकताल (240–400 BPM)',
    },
    descriptions: {
      en: 'Streamlined high-speed Ektaal removing dense tirakita clutter for 300+ BPM clarity.',
      kn: '೩೦೦+ BPM ಅತಿವೇಗದ ಖಯಾಲ್/ತರಾನಾದಲ್ಲಿ ಸುಸ್ಪಷ್ಟವಾಗಿ ನುಡಿಸುವ ಹಗುರ ಏಕ್‌ತಾಲ್.',
      hi: '३००+ BPM द्रुत-अतिद्रुत तराना हेतु सुस्पष्ट व हल्का एकताल।',
    },
    cells: [
      ['dhin'], ['dhin'],
      ['dhage'], ['ta'],
      ['tun'], ['na'],
      ['kat'], ['ta'],
      ['dhage'], ['ta'],
      ['dhin'], ['na'],
    ],
  },
  {
    id: 'jhaptaal-vilambit-khayal',
    taalId: 'jhaptaal',
    layaBand: 'vilambit',
    bpmRange: { min: 28, max: 62, recommended: 46 },
    lockLayaRange: true,
    source: 'classical',
    names: {
      en: 'Vilambit Khayal Jhaptaal (28–62 BPM)',
      kn: 'ವಿಲಂಬಿತ್ ಖಯಾಲ್ ಝಪ್‌ತಾಲ್ (28–62 BPM)',
      hi: 'विलंबित ख़याल झपताल (28–62 BPM)',
    },
    descriptions: {
      en: 'Slow Jhaptaal with gentle TiRaKiTa & Ge pauses supporting Khayal alaap & bandish.',
      kn: 'ವಿಲಂಬಿತ್ ಖಯಾಲ್ ಗಾಯನಕ್ಕೆ ನಿಧಾನ ಹಾಗೂ ಆಳವಾದ ಝಪ್‌ತಾಲ್ ಠೇಕಾ.',
      hi: 'विलंबित ख़याल गायन के लिए शांत व भरा हुआ झपताल।',
    },
    cells: [
      ['dhin', 'avagraha'], ['na', 'tirakita'],
      ['dhin', 'avagraha'], ['dhin', 'avagraha'], ['na', 'dhage'],
      ['tin', 'avagraha'], ['na', 'tirakita'],
      ['dhin', 'avagraha'], ['dhin', 'avagraha'], ['na', 'dhage'],
    ],
  },
  {
    id: 'jhaptaal-drut-tarana',
    taalId: 'jhaptaal',
    layaBand: 'ati_drut',
    bpmRange: { min: 200, max: 360, recommended: 260 },
    lockLayaRange: false,
    source: 'classical',
    names: {
      en: 'Ati-Drut Jhaptaal (200–360 BPM)',
      kn: 'ಅತಿ-ದ್ರುತ್ ಝಪ್‌ತಾಲ್ (200–360 BPM)',
      hi: 'अति-द्रुत झपताल (200–360 BPM)',
    },
    descriptions: {
      en: 'Crisp high-velocity 2+3+2+3 Chanti articulation for Drut Tarana & instrumental Jhalla.',
      kn: 'ಅತಿವೇಗದ ತರಾನಾ ಮತ್ತು ವಾದ್ಯ ನುಡಿತಕ್ಕೆ ಚುರುಕಾದ ಝಪ್‌ತಾಲ್.',
      hi: 'द्रुत तराना व झाला हेतु चुस्त २+३+२+३ झपताल।',
    },
    cells: [
      ['dhi'], ['na'],
      ['dhi'], ['dhi'], ['na'],
      ['ti'], ['na'],
      ['dhi'], ['dhi'], ['na'],
    ],
  },
  {
    id: 'rupak-vilambit-khayal',
    taalId: 'rupak',
    layaBand: 'vilambit',
    bpmRange: { min: 28, max: 62, recommended: 48 },
    lockLayaRange: true,
    source: 'classical',
    names: {
      en: 'Vilambit Khayal Rupak (28–62 BPM)',
      kn: 'ವಿಲಂಬಿತ್ ಖಯಾಲ್ ರೂಪಕ್ (28–62 BPM)',
      hi: 'विलंबित ख़याल रूपक (28–62 BPM)',
    },
    descriptions: {
      en: 'Slow 7-matra Rupak with gentle Dhi-S-Na pauses for Vilambit vocal & Thumri.',
      kn: 'ನಿಧಾನ ಗತಿಯ ಗಾಯನಕ್ಕಾಗಿ ಮೃದು ವಿರಾಮವುಳ್ಳ ೭ ಮಾತ್ರೆಯ ರೂಪಕ್.',
      hi: 'विलंबित गायन हेतु कोमल विराम युक्त ७ मात्रा रूपक।',
    },
    cells: [
      ['tin', 'avagraha'], ['tin', 'avagraha'], ['na', 'tirakita'],
      ['dhin', 'avagraha'], ['na', 'dhage'],
      ['dhin', 'avagraha'], ['na', 'tirakita'],
    ],
  },
  {
    id: 'rupak-drut-tarana',
    taalId: 'rupak',
    layaBand: 'drut',
    bpmRange: { min: 150, max: 290, recommended: 200 },
    lockLayaRange: false,
    source: 'classical',
    names: {
      en: 'Drut Tarana Rupak (150–290 BPM)',
      kn: 'ದ್ರುತ್ ತರಾನಾ ರೂಪಕ್ (150–290 BPM)',
      hi: 'द्रुत तराना रूपक (150–290 BPM)',
    },
    descriptions: {
      en: 'Clean light Dayan articulation keeping 3+2+2 asymmetric balance at high BPM.',
      kn: 'ವೇಗದ ೩+೨+೨ ರೂಪಕ್ ನಡೆಗೆ ಸ್ಪಷ್ಟ ದಾಯಾ ನುಡಿತ.',
      hi: 'तेज़ लय में ३+२+२ संतुलन बनाए रखने वाला द्रुत रूपक।',
    },
    cells: [
      ['ti'], ['ti'], ['na'],
      ['dhi'], ['na'],
      ['dhi'], ['na'],
    ],
  },
  {
    id: 'keherwa-vilambit-bhajani',
    taalId: 'keherwa',
    layaBand: 'bhajan_laggi',
    bpmRange: { min: 55, max: 98, recommended: 76 },
    lockLayaRange: false,
    source: 'classical',
    names: {
      en: 'Vilambit Bhajani Keherwa (55–98 BPM)',
      kn: 'ವಿಲಂಬಿತ್ ಭಜನಿ ಕಹರವಾ (55–98 BPM)',
      hi: 'विलंबित भजनी कहरवा (55–98 BPM)',
    },
    descriptions: {
      en: 'Meditative slow Bhajani sway with deep Bayan Ge cushion for Abhang & Bhajan.',
      kn: 'ಭಕ್ತಿ ಗೀತೆ ಮತ್ತು ಅಭಂಗಗಳಿಗೆ ಶಾಂತ ಹಾಗೂ ಗಂಭೀರ ಭಜನಿ ಕಹರವಾ.',
      hi: 'भजन व अभंग हेतु शांत और गूंजदार विलंबित भजनी कहरवा।',
    },
    cells: [
      ['dhin', 'avagraha'], ['na', 'dhin'], ['avagraha', 'dhin'], ['na', 'tirakita'],
      ['dhin', 'avagraha'], ['na', 'tin'], ['avagraha', 'tin'], ['na', 'dhage'],
    ],
  },
  {
    id: 'keherwa-qawwali-dholak',
    taalId: 'keherwa',
    layaBand: 'bhajan_laggi',
    bpmRange: { min: 115, max: 215, recommended: 148 },
    lockLayaRange: false,
    source: 'classical',
    names: {
      en: 'Qawwali & Folk Dholak-Ang Keherwa',
      kn: 'ಖವ್ವಾಲಿ ಮತ್ತು ಜಾನಪದ ಧೋಲಕ್ ಶೈಲಿ ಕಹರವಾ',
      hi: 'क़व्वाली व लोक ढोलक-अंग कहरवा',
    },
    descriptions: {
      en: 'Syncopated Ge-Ta clap groove ideal for Qawwali, Sufi & spirited devotional chorus.',
      kn: 'ಖವ್ವಾಲಿ, ಸುಫಿ ಮತ್ತು ಸಮೂಹ ಭಜನೆಗೆ ಉತ್ಸಾಹಭರಿತ ಧೋಲಕ್ ನಡೆ.',
      hi: 'क़व्वाली, सूफ़ी व भजन हेतु जोशपूर्ण ढोलक-अंग कहरवा।',
    },
    cells: [
      ['dha', 'kat'], ['ge', 'na'], ['tin', 'kat'], ['na', 'ge'],
      ['ta', 'kat'], ['ge', 'na'], ['dhin', 'na'], ['dha', 'ge'],
    ],
  },
  {
    id: 'keherwa-ati-drut-laggi',
    taalId: 'keherwa',
    layaBand: 'ati_drut',
    bpmRange: { min: 220, max: 380, recommended: 280 },
    lockLayaRange: false,
    source: 'classical',
    names: {
      en: 'Ati-Drut Aarti / Concert Laggi (220–380 BPM)',
      kn: 'ಅತಿ-ದ್ರುತ್ ಆರತಿ / ಲಗ್ಗಿ (220–380 BPM)',
      hi: 'अति-द्रुत आरती / लग्गी (220–380 BPM)',
    },
    descriptions: {
      en: 'High-speed Bhajan climax / Concert Laggi built for clean execution up to 380 BPM.',
      kn: 'ಆರತಿ ಮತ್ತು ಕಛೇರಿ ಮುಕ್ತಾಯದ ಅತಿವೇಗದ ಲಗ್ಗಿ (380 BPM ವರೆಗೆ).',
      hi: 'आरती व मंच समापन हेतु ३८० BPM तक स्पष्ट अति-द्रुत लग्गी।',
    },
    cells: [
      ['dha', 'tin'], ['na', 'na'], ['ta', 'tin'], ['na', 'na'],
      ['dhi', 'tin'], ['na', 'na'], ['dha', 'tin'], ['na', 'na'],
    ],
  },
  {
    id: 'dadra-vilambit-thumri',
    taalId: 'dadra',
    layaBand: 'vilambit',
    bpmRange: { min: 40, max: 76, recommended: 56 },
    lockLayaRange: true,
    source: 'classical',
    names: {
      en: 'Vilambit Thumri Dadra (40–76 BPM)',
      kn: 'ವಿಲಂಬಿತ್ ಠುಮರಿ ದಾದರಾ (40–76 BPM)',
      hi: 'विलंबित ठुमरी दादरा (40–76 BPM)',
    },
    descriptions: {
      en: 'Expressive slow Thumri Dadra with Khemta-style soft subdivision fills.',
      kn: 'ಠುಮರಿ ಮತ್ತು ದಾದರಾ ಗಾಯನಕ್ಕೆ ಭಾವಪೂರ್ಣ ನಿಧಾನ ದಾದರಾ.',
      hi: 'ठुमरी गायन के लिए भावपूर्ण विलंबित दादरा।',
    },
    cells: [
      ['dha', 'avagraha'], ['dhin', 'tirakita'], ['na', 'dhage'],
      ['dha', 'avagraha'], ['tin', 'tirakita'], ['na', 'dhage'],
    ],
  },
  {
    id: 'dadra-ati-drut-laggi',
    taalId: 'dadra',
    layaBand: 'ati_drut',
    bpmRange: { min: 190, max: 320, recommended: 240 },
    lockLayaRange: false,
    source: 'classical',
    names: {
      en: 'Drut / Ati-Drut Laggi Dadra (190–320 BPM)',
      kn: 'ದ್ರುತ್ / ಅತಿ-ದ್ರುತ್ ಲಗ್ಗಿ ದಾದರಾ (190–320 BPM)',
      hi: 'द्रुत / अति-द्रुत लग्गी दादरा (190–320 BPM)',
    },
    descriptions: {
      en: 'Brisk 6-beat Dadra laggi driving Thumri climax sections up to 320 BPM.',
      kn: 'ಠುಮರಿ ಮತ್ತು ಭಜನೆಯ ಉತ್ತುಂಗಕ್ಕೆ ವೇಗದ ೬-ಮಾತ್ರೆ ಲಗ್ಗಿ.',
      hi: 'ठुमरी व भजन के चरम भाग हेतु द्रुत दादरा लग्गी।',
    },
    cells: [
      ['dhati'], ['na', 'na'], ['dhin', 'na'],
      ['tati'], ['na', 'na'], ['tin', 'na'],
    ],
  },
  {
    id: 'tilwada-vilambit-khayal',
    taalId: 'tilwada',
    layaBand: 'vilambit',
    bpmRange: { min: 14, max: 42, recommended: 24 },
    lockLayaRange: true,
    source: 'classical',
    names: {
      en: 'Vilambit Bada Khayal Tilwada (14–42 BPM)',
      kn: 'ವಿಲಂಬಿತ್ ಬಡಾ ಖಯಾಲ್ ತಿಲ್ವಾಡ (14–42 BPM)',
      hi: 'विलंबित बड़ा ख़याल तिलवाड़ा (14–42 BPM)',
    },
    descriptions: {
      en: 'Classic 16-matra Bada Khayal Tilwada with deep Bayan & TiRaKiTa cushions.',
      kn: 'ಅತಿ ನಿಧಾನ ಬಡಾ ಖಯಾಲ್ ಗಾಯನಕ್ಕೆ ತಿರಕಿಟ ಮತ್ತು ಬಾಯಾ ಭರಾವ್ ಸಹಿತ ತಿಲ್ವಾಡ.',
      hi: 'बड़ा ख़याल हेतु तिरकिट व बायाँ भराव युक्त तिलवाड़ा।',
    },
    cells: [
      ['dha', 'avagraha'], ['tirakita'], ['dhin', 'avagraha'], ['dhin', 'avagraha'],
      ['dha', 'avagraha'], ['dha', 'avagraha'], ['tin', 'avagraha'], ['tin', 'tirakita'],
      ['ta', 'avagraha'], ['tirakita'], ['dhin', 'avagraha'], ['dhin', 'avagraha'],
      ['dha', 'avagraha'], ['dha', 'avagraha'], ['dhin', 'avagraha'], ['dhin', 'dhage'],
    ],
  },
  {
    id: 'tilwada-madhya-filled',
    taalId: 'tilwada',
    layaBand: 'madhya',
    bpmRange: { min: 45, max: 95, recommended: 64 },
    lockLayaRange: false,
    source: 'classical',
    names: {
      en: 'Madhya Tilwada — DhaGe Bharav',
      kn: 'ಮಧ್ಯ ತಿಲ್ವಾಡ — ಧಾಗೆ ಭರಾವ್ ಪ್ರಕಾರ',
      hi: 'मध्य तिलवाड़ा — धागे भराव प्रकार',
    },
    descriptions: {
      en: 'Medium-paced Tilwada keeping crisp vibhag punctuation for Vocal & Instrumental.',
      kn: 'ಮಧ್ಯ ಲಯದ ತಿಲ್ವಾಡ ಗಾಯನಕ್ಕೆ ಸ್ಪಷ್ಟ ವಿಭಾಗ ನಡೆ.',
      hi: 'मध्य लय तिलवाड़ा हेतु सुस्पष्ट विभाग भराव।',
    },
    cells: [
      ['dha'], ['tirakita'], ['dhin'], ['dhin'],
      ['dha'], ['dha'], ['tin'], ['tin', 'na'],
      ['ta'], ['tirakita'], ['dhin'], ['dhin'],
      ['dha'], ['dha'], ['dhin'], ['dhage'],
    ],
  },
  {
    id: 'jhoomra-ati-vilambit',
    taalId: 'jhoomra',
    layaBand: 'vilambit',
    bpmRange: { min: 12, max: 38, recommended: 22 },
    lockLayaRange: true,
    source: 'classical',
    names: {
      en: 'Ati-Vilambit Bada Khayal Jhoomra (12–38 BPM)',
      kn: 'ಅತಿ-ವಿಲಂಬಿತ್ ಬಡಾ ಖಯಾಲ್ ಝೂಮ್ರಾ (12–38 BPM)',
      hi: 'अति-विलंबित बड़ा ख़याल झूमरा (12–38 BPM)',
    },
    descriptions: {
      en: 'Classic 14-matra 3+4+3+4 Bada Khayal Jhoomra with swaying TiRaKiTa pockets.',
      kn: '೧೪ ಮಾತ್ರೆಯ ೩+೪+೩+೪ ಬಡಾ ಖಯಾಲ್ ಝೂಮ್ರಾ ಗಾಯನಕ್ಕೆ ವಿಶೇಷ ವಿಲಂಬಿತ್ ನಡೆ.',
      hi: '१४ मात्रा बड़ा ख़याल झूमरा हेतु तिरकिट भराव युक्त विलंबित ठेका।',
    },
    cells: [
      ['dhin', 'avagraha'], ['dha', 'tirakita'], ['dhin', 'dhin'],
      ['dhage', 'avagraha'], ['tirakita'], ['tin', 'avagraha'], ['ta', 'tirakita'],
      ['tin', 'avagraha'], ['ta', 'tirakita'], ['tin', 'tin'],
      ['dhage', 'avagraha'], ['tirakita'], ['dhin', 'avagraha'], ['dhin', 'dhage'],
    ],
  },
  {
    id: 'jhoomra-madhya-chalti',
    taalId: 'jhoomra',
    layaBand: 'madhya',
    bpmRange: { min: 45, max: 95, recommended: 66 },
    lockLayaRange: false,
    source: 'classical',
    names: {
      en: 'Madhya Jhoomra — Flowing Chalti',
      kn: 'ಮಧ್ಯ ಝೂಮ್ರಾ — ಸುಲಲಿತ ಚಲ್ತಿ ಪ್ರಕಾರ',
      hi: 'मध्य झूमरा — प्रवाहमय चलती',
    },
    descriptions: {
      en: 'Slightly faster Jhoomra highlighting 3-4-3-4 sway cleanly for vocal bandish.',
      kn: '೩-೪-೩-೪ ತೂಕವನ್ನು ಸ್ಪಷ್ಟವಾಗಿ ತೋರುವ ಮಧ್ಯ ಲಯ ಝೂಮ್ರಾ.',
      hi: 'मध्य लय बंदिश हेतु ३-४-३-४ झूम की स्पष्ट झूमरा चाल।',
    },
    cells: [
      ['dhin'], ['dha'], ['tirakita'],
      ['dhin'], ['dhin'], ['dhage'], ['tirakita'],
      ['tin'], ['ta'], ['tirakita'],
      ['dhin'], ['dhin'], ['dhage'], ['tirakita'],
    ],
  },
  {
    id: 'deepchandi-vilambit-thumri',
    taalId: 'deepchandi',
    layaBand: 'vilambit',
    bpmRange: { min: 40, max: 72, recommended: 56 },
    lockLayaRange: true,
    source: 'classical',
    names: {
      en: 'Vilambit Thumri Deepchandi (40–72 BPM)',
      kn: 'ವಿಲಂಬಿತ್ ಠುಮರಿ ದೀಪಚಂದಿ (40–72 BPM)',
      hi: 'विलंबित ठुमरी दीपचंदी (40–72 BPM)',
    },
    descriptions: {
      en: 'Expressive Banaras-ang Bol-Banao Thumri Deepchandi with soft Ge echoes.',
      kn: 'ಬನಾರಸ್ ಠುಮರಿ ಗಾಯನಕ್ಕೆ ಭಾವಪೂರ್ಣ ನಿಧಾನ ದೀಪಚಂದಿ.',
      hi: 'बनारस अंग बोल-बनाओ ठुमरी के लिए कोमल विलंबित दीपचंदी।',
    },
    cells: [
      ['dha'], ['dhin', 'tirakita'], ['avagraha', 'ge'],
      ['dha'], ['dha'], ['tin', 'tirakita'], ['avagraha', 'ke'],
      ['ta'], ['tin', 'tirakita'], ['avagraha', 'ge'],
      ['dha'], ['dha'], ['dhin', 'tirakita'], ['avagraha', 'dhage'],
    ],
  },
  {
    id: 'adachautaal-vilambit-khayal',
    taalId: 'adachautaal',
    layaBand: 'vilambit',
    bpmRange: { min: 30, max: 65, recommended: 48 },
    lockLayaRange: true,
    source: 'classical',
    names: {
      en: 'Vilambit Khayal Ada Chautaal (30–65 BPM)',
      kn: 'ವಿಲಂಬಿತ್ ಖಯಾಲ್ ಆಡಾ ಚೌತಾಲ್ (30–65 BPM)',
      hi: 'विलंबित ख़याल आड़ा चौताल (30–65 BPM)',
    },
    descriptions: {
      en: 'Slow 14-matra 2+2+2+2+2+2+2 Khayal accompaniment with cushioned TiRaKiTa.',
      kn: '೧೪ ಮಾತ್ರೆಯ ಆಡಾ ಚೌತಾಲ್ ಖಯಾಲ್ ಗಾಯನಕ್ಕೆ ವಿಲಂಬಿತ್ ನಡೆ.',
      hi: '१४ मात्रा आड़ा चौताल ख़याल हेतु विलंबित प्रकार।',
    },
    cells: [
      ['dhin'], ['tirakita'],
      ['dhin', 'avagraha'], ['na'],
      ['tun', 'avagraha'], ['na'],
      ['kat'], ['ta'],
      ['tirakita'], ['dhin'],
      ['na'], ['dhin'],
      ['dhin'], ['na'],
    ],
  },
  {
    id: 'adachautaal-drut',
    taalId: 'adachautaal',
    layaBand: 'drut',
    bpmRange: { min: 130, max: 240, recommended: 175 },
    lockLayaRange: false,
    source: 'classical',
    names: {
      en: 'Drut Ada Chautaal (130–240 BPM)',
      kn: 'ದ್ರುತ್ ಆಡಾ ಚೌತಾಲ್ (130–240 BPM)',
      hi: 'द्रुत आड़ा चौताल (130–240 BPM)',
    },
    descriptions: {
      en: 'Brisk 14-matra Khayal/Tarana Ada Chautaal with crisp vibhag accents.',
      kn: 'ವೇಗದ ಖಯಾಲ್ ಮತ್ತು ತರಾನಾಗೆ ಚುರುಕಾದ ಆಡಾ ಚೌತಾಲ್.',
      hi: 'द्रुत ख़याल व तराना के लिए चुस्त आड़ा चौताल।',
    },
    cells: [
      ['dhin'], ['traka'],
      ['dhin'], ['na'],
      ['tun'], ['na'],
      ['kat'], ['ta'],
      ['traka'], ['dhin'],
      ['na'], ['dhi'],
      ['dhi'], ['na'],
    ],
  },
  {
    id: 'dhamar-vilambit-hori',
    taalId: 'dhamar',
    layaBand: 'vilambit',
    bpmRange: { min: 45, max: 85, recommended: 64 },
    lockLayaRange: true,
    source: 'classical',
    names: {
      en: 'Vilambit Hori Dhamar (45–85 BPM)',
      kn: 'ವಿಲಂಬಿತ್ ಹೋರಿ ಧಮಾರ್ (45–85 BPM)',
      hi: 'विलंबित होरी धमार (45–85 BPM)',
    },
    descriptions: {
      en: 'Measured 5+2+3+4 Hori-Dhamar singing support with open Pakhawaj resonance.',
      kn: 'ಹೋರಿ-ಧಮಾರ್ ಗಾಯನಕ್ಕೆ ೫+೨+೩+೪ ಪಖಾವಾಜ್ ಗಾಂಭೀರ್ಯದ ನಿಧಾನ ನಡೆ.',
      hi: 'होरी-धमार गायन हेतु ५+२+३+४ पखावज गंभीरता युक्त विलंबित ठेका।',
    },
    cells: [
      ['kda'], ['dhi'], ['tta'], ['dhi'], ['tta'],
      ['dha', 'avagraha'], ['avagraha', 'ge'],
      ['ga'], ['di'], ['na'],
      ['di'], ['na'], ['ta', 'avagraha'], ['avagraha', 'kat'],
    ],
  },
  {
    id: 'dhamar-drut-hori',
    taalId: 'dhamar',
    layaBand: 'drut',
    bpmRange: { min: 130, max: 230, recommended: 170 },
    lockLayaRange: false,
    source: 'classical',
    names: {
      en: 'Drut / Dugun Hori Dhamar (130–230 BPM)',
      kn: 'ದ್ರುತ್ ಹೋರಿ ಧಮಾರ್ (130–230 BPM)',
      hi: 'द्रुत होरी धमार (130–230 BPM)',
    },
    descriptions: {
      en: 'Spirited Hori climax Dhamar keeping tight 5-2-3-4 clarity at speed.',
      kn: 'ಹೋರಿ ಗಾಯನದ ವೇಗದ ಭಾಗಕ್ಕೆ ಚುರುಕಾದ ೫-೨-೩-೪ ಧಮಾರ್.',
      hi: 'होरी के द्रुत भाग हेतु चुस्त ५-२-३-४ धमार।',
    },
    cells: [
      ['kda'], ['dhi'], ['tta'], ['dhi'], ['tta'],
      ['dha'], ['ta'],
      ['ga'], ['di'], ['na'],
      ['ti'], ['na'], ['ta'], ['na'],
    ],
  },
  {
    id: 'chautaal-vilambit-dhrupad',
    taalId: 'chautaal',
    layaBand: 'vilambit',
    bpmRange: { min: 45, max: 85, recommended: 64 },
    lockLayaRange: true,
    source: 'classical',
    names: {
      en: 'Vilambit Dhrupad Chautaal (45–85 BPM)',
      kn: 'ವಿಲಂಬಿತ್ ಧ್ರುಪದ್ ಚೌತಾಲ್ (45–85 BPM)',
      hi: 'विलंबित ध्रुपद चौताल (45–85 BPM)',
    },
    descriptions: {
      en: 'Majestic slow 12-matra Dhrupad Chautaal highlighting deep Dha & Dhum strokes.',
      kn: 'ಗಂಭೀರ ಧ್ರುಪದ್ ಗಾಯನಕ್ಕೆ ಪಖಾವಾಜ್ ಧಾ ಮತ್ತು ಧುಮ್‌ಕಿಟ ಸಹಿತ ಚೌತಾಲ್.',
      hi: 'गंभीर ध्रुपद गायन हेतु धा व धुमकिट युक्त विलंबित चौताल।',
    },
    cells: [
      ['dha'], ['dha'],
      ['dhum'], ['kat'],
      ['dha', 'avagraha'], ['ge'],
      ['ti', 'tta'], ['kat', 'ta'],
      ['ga', 'di'], ['ga', 'na'],
      ['ti', 'tta'], ['kat', 'ta'],
    ],
  },
  {
    id: 'sooltaal-vilambit-dhrupad',
    taalId: 'sooltaal',
    layaBand: 'vilambit',
    bpmRange: { min: 48, max: 88, recommended: 68 },
    lockLayaRange: true,
    source: 'classical',
    names: {
      en: 'Vilambit Dhrupad Sooltaal (48–88 BPM)',
      kn: 'ವಿಲಂಬಿತ್ ಧ್ರುಪದ್ ಸೂಲ್‌ತಾಲ್ (48–88 BPM)',
      hi: 'विलंबित ध्रुपद सूलताल (48–88 BPM)',
    },
    descriptions: {
      en: 'Measured 10-matra 2+2+2+2+2 Dhrupad Sooltaal with weighty GaDiGaNa balance.',
      kn: '೧೦ ಮಾತ್ರೆಯ ಧ್ರುಪದ್ ಸೂಲ್‌ತಾಲ್ ಗಾಯನಕ್ಕೆ ತೂಕದ ನಿಧಾನ ನಡೆ.',
      hi: '१० मात्रा ध्रुपद सूलताल हेतु गंभीर विलंबित प्रकार।',
    },
    cells: [
      ['dha'], ['dha'],
      ['din'], ['ta'],
      ['kat'], ['dha'],
      ['ti'], ['tta'],
      ['ga', 'di'], ['ga', 'na'],
    ],
  },
  {
    id: 'sooltaal-drut',
    taalId: 'sooltaal',
    layaBand: 'drut',
    bpmRange: { min: 140, max: 250, recommended: 185 },
    lockLayaRange: false,
    source: 'classical',
    names: {
      en: 'Drut Sooltaal Paran-Ang (140–250 BPM)',
      kn: 'ದ್ರುತ್ ಸೂಲ್‌ತಾಲ್ ಪರನ್ ಶೈಲಿ (140–250 BPM)',
      hi: 'द्रुत सूलताल परन-अंग (140–250 BPM)',
    },
    descriptions: {
      en: 'Energetic fast Sooltaal for Dhrupad Nom-Tom climax & Pakhawaj Upaj.',
      kn: 'ವೇಗದ ಧ್ರುಪದ್ ಮತ್ತು ಪಖಾವಾಜ್ ವಾದನಕ್ಕೆ ಚುರುಕಾದ ಸೂಲ್‌ತಾಲ್.',
      hi: 'द्रुत ध्रुपद व पखावज उपज के लिए ऊर्जावान सूलताल।',
    },
    cells: [
      ['dha'], ['dha'],
      ['dhin'], ['ta'],
      ['kat'], ['dha'],
      ['tita'], ['kat'],
      ['gadigana'], ['dhage'],
    ],
  },
  {
    id: 'pashto-ghazal-soft',
    taalId: 'pashto',
    layaBand: 'madhya',
    bpmRange: { min: 70, max: 130, recommended: 96 },
    lockLayaRange: false,
    source: 'classical',
    names: {
      en: 'Ghazal & Sugam Soft Pashto',
      kn: 'ಗಜಲ್ ಮತ್ತು ಸುಗಮ ಸಂಗೀತದ ಮೃದು ಪಶ್ತೋ',
      hi: 'ग़ज़ल व सुगम संगीत का कोमल पश्तो',
    },
    descriptions: {
      en: 'Gentle 3+2+2 Pashto accompaniment without heavy closed slaps for Ghazal.',
      kn: 'ಗಜಲ್ ಮತ್ತು ಭಾವಗೀತೆಗಳಿಗೆ ಮೃದು ನುಡಿತದ ೭-ಮಾತ್ರೆ ಪಶ್ತೋ.',
      hi: 'ग़ज़ल एवं भावगीत संगति के लिए मधुर ७-मात्रा पश्तो।',
    },
    cells: [
      ['tin'], ['avagraha'], ['ta'],
      ['dhin'], ['avagraha'],
      ['dhin'], ['na'],
    ],
  },
  {
    id: 'pashto-drut',
    taalId: 'pashto',
    layaBand: 'drut',
    bpmRange: { min: 150, max: 260, recommended: 196 },
    lockLayaRange: false,
    source: 'classical',
    names: {
      en: 'Drut / Tappa Swing Pashto (150–260 BPM)',
      kn: 'ದ್ರುತ್ / ಟಪ್ಪಾ ಶೈಲಿ ಪಶ್ತೋ (150–260 BPM)',
      hi: 'द्रुत / टप्पा शैली पश्तो (150–260 BPM)',
    },
    descriptions: {
      en: 'Lively 7-beat Tappa and folk Pashto driving forward into Sam.',
      kn: 'ವೇಗದ ಟಪ್ಪಾ ಮತ್ತು ಜಾನಪದ ಹಾಡುಗಳಿಗೆ ಉತ್ಸಾಹಪೂರ್ಣ ಪಶ್ತೋ.',
      hi: 'द्रुत टप्पा व लोकगीत संगति हेतु चंचल पश्तो।',
    },
    cells: [
      ['tin'], ['ti'], ['na'],
      ['dhin'], ['na'],
      ['dhin'], ['na'],
    ],
  },
  {
    id: 'tilwada-drut-chalti',
    taalId: 'tilwada',
    layaBand: 'madhya',
    bpmRange: { min: 70, max: 135, recommended: 96 },
    lockLayaRange: false,
    source: 'classical',
    names: {
      en: 'Chalti Tilwada — Flowing DhaGe Bharav',
      kn: 'ಚಲ್ತಿ ತಿಲ್ವಾಡ — ಧಾಗೆ ಭರಾವ್ ಪ್ರಕಾರ',
      hi: 'चलती तिलवाड़ा — धागे भराव प्रकार',
    },
    descriptions: {
      en: 'Upbeat Tilwada accompaniment preserving authentic 16-beat weight at medium speeds.',
      kn: 'ಮಧ್ಯ ಗತಿಯಲ್ಲಿ ೧೬ ಮಾತ್ರೆಯ ತಿಲ್ವಾಡದ ಗಾಂಭೀರ್ಯ ಉಳಿಸುವ ಪ್ರಕಾರ.',
      hi: 'मध्य गति में तिलवाड़ा की १६-मात्रा चाल सहेजने वाला प्रकार।',
    },
    cells: [
      ['dha'], ['tirakita'], ['dhin'], ['dhin'],
      ['dha'], ['dha'], ['tin'], ['tin'],
      ['ta'], ['tirakita'], ['dhin'], ['dhin'],
      ['dha'], ['dha'], ['dhin'], ['dhage'],
    ],
  },
  {
    id: 'jhoomra-vilambit-bharav',
    taalId: 'jhoomra',
    layaBand: 'vilambit',
    bpmRange: { min: 18, max: 48, recommended: 32 },
    lockLayaRange: true,
    source: 'classical',
    names: {
      en: 'Vilambit Jhoomra — Traka & Bayan Cushion',
      kn: 'ವಿಲಂಬಿತ್ ಝೂಮ್ರಾ — ತ್ರಕ ಮತ್ತು ಬಾಯನ್ ಭರಾವ್',
      hi: 'विलंबित झूमरा — त्रक व बायाँ भराव',
    },
    descriptions: {
      en: 'Warm 14-matra Vilambit Jhoomra with soft Traka ornaments on vibhag edges.',
      kn: 'ವಿಭಾಗಗಳ ತುದಿಯಲ್ಲಿ ಮೃದು ತ್ರಕ ಅಲಂಕಾರವಿರುವ ೧೪ ಮಾತ್ರೆಯ ಝೂಮ್ರಾ.',
      hi: 'विभाग अंत पर कोमल त्रक युक्त १४-मात्रा झूमरा।',
    },
    cells: [
      ['dhin'], ['dha', 'avagraha'], ['tirakita'],
      ['dhin'], ['dhin'], ['dhage'], ['traka'],
      ['tin'], ['ta', 'avagraha'], ['tirakita'],
      ['dhin'], ['dhin'], ['dhage'], ['traka'],
    ],
  },
  {
    id: 'adachautaal-madhya-bharav',
    taalId: 'adachautaal',
    layaBand: 'madhya',
    bpmRange: { min: 70, max: 125, recommended: 96 },
    lockLayaRange: false,
    source: 'classical',
    names: {
      en: 'Madhya Ada Chautaal — Khayal Bandish Flow',
      kn: 'ಮಧ್ಯ ಆಡಾ ಚೌತಾಲ್ — ಖಯಾಲ್ ಬಂದಿಶ್ ನಡೆ',
      hi: 'मध्य आड़ा चौताल — ख़याल बंदिश प्रवाह',
    },
    descriptions: {
      en: 'Balanced 2×7 Madhya Laya Ada Chautaal for Chhota Khayal & Tarana.',
      kn: 'ಛೋಟಾ ಖಯಾಲ್ ಮತ್ತು ತರಾನಾಕ್ಕೆ ಸಮತೋಲಿತ ೨×೭ ಮಧ್ಯ ಆಡಾ ಚೌತಾಲ್.',
      hi: 'छोटा ख़याल व तराना हेतु संतुलित २×७ मध्य आड़ा चौताल।',
    },
    cells: [
      ['dhin'], ['tirakita'],
      ['dhin'], ['na'],
      ['tun'], ['na'],
      ['kat'], ['ta'],
      ['tirakita'], ['dhin'],
      ['na'], ['dhage'],
      ['dhin'], ['na'],
    ],
  },
  {
    id: 'dhamar-madhya-pakhawaj',
    taalId: 'dhamar',
    layaBand: 'madhya',
    bpmRange: { min: 75, max: 130, recommended: 96 },
    lockLayaRange: false,
    source: 'classical',
    names: {
      en: 'Madhya Hori Dhamar — GaDiGaNa Resonance',
      kn: 'ಮಧ್ಯ ಹೋರಿ ಧಮಾರ್ — ಗದಿಗನ ನಾದ',
      hi: 'मध्य होरी धमार — गदिगन नाद',
    },
    descriptions: {
      en: 'Traditional 5+2+3+4 Pakhawaj Dhamar balanced for vocal Hori & Dugun layakari.',
      kn: 'ಹೋರಿ ಗಾಯನ ಮತ್ತು ದುಗುಣ್ ಲಯಕಾರಿಗೆ ಹೊಂದುವ ಪಖಾವಾಜ್ ಧಮಾರ್.',
      hi: 'होरी गायन व दुगुन लयकारी के लिए संतुलित पखावज धमार।',
    },
    cells: [
      ['kda'], ['dhi'], ['tta'], ['dhi'], ['tta'],
      ['dha'], ['ge'],
      ['gadigana'], ['ta'], ['na'],
      ['ti'], ['na'], ['ta'], ['kat'],
    ],
  },
  {
    id: 'chautaal-drut-paran',
    taalId: 'chautaal',
    layaBand: 'drut',
    bpmRange: { min: 135, max: 225, recommended: 170 },
    lockLayaRange: false,
    source: 'classical',
    names: {
      en: 'Drut Dhrupad Chautaal — Paran-Ang (135–225 BPM)',
      kn: 'ದ್ರುತ್ ಧ್ರುಪದ್ ಚೌತಾಲ್ — ಪರನ್ ಶೈಲಿ',
      hi: 'द्रुत ध्रुपद चौताल — परन-अंग',
    },
    descriptions: {
      en: 'Driving fast 12-matra Pakhawaj Chautaal for Nom-Tom climax & Dugun-Chaugun.',
      kn: 'ವೇಗದ ಧ್ರುಪದ್ ಮತ್ತು ಪರನ್ ವಾದನಕ್ಕೆ ಚುರುಕಾದ ಚೌತಾಲ್.',
      hi: 'द्रुत ध्रुपद व परन वादन हेतु चुस्त चौताल।',
    },
    cells: [
      ['dha'], ['dha'],
      ['dhin'], ['ta'],
      ['kat'], ['dhage'],
      ['dhin'], ['ta'],
      ['tita'], ['kat'],
      ['gadigana'], ['dhage'],
    ],
  },
  {
    id: 'pashto-tappa-swing',
    taalId: 'pashto',
    layaBand: 'bhajan_laggi',
    bpmRange: { min: 95, max: 165, recommended: 126 },
    lockLayaRange: false,
    source: 'classical',
    names: {
      en: 'Tappa & Punjabi-Ang Pashto',
      kn: 'ಟಪ್ಪಾ ಮತ್ತು ಪಂಜಾಬಿ ಶೈಲಿ ಪಶ್ತೋ',
      hi: 'टप्पा व पंजाबी-अंग पश्तो',
    },
    descriptions: {
      en: 'Syncopated Punjabi Tappa swing highlighting the 3+2+2 asymmetric bounce.',
      kn: '೩+೨+೨ ಜೋಲನ್ನು ಸುಂದರವಾಗಿ ತೋರುವ ಟಪ್ಪಾ ಶೈಲಿಯ ಪಶ್ತೋ.',
      hi: '३+२+२ झूम को उभारने वाला टप्पा-अंग पश्तो।',
    },
    cells: [
      ['tin'], ['avagraha', 'ta'], ['na'],
      ['dhin'], ['dhage'],
      ['dhin'], ['tirakita'],
    ],
  },
  {
    id: 'chautaal-madhya-bharav',
    taalId: 'chautaal',
    layaBand: 'madhya',
    bpmRange: { min: 75, max: 135, recommended: 100 },
    lockLayaRange: false,
    source: 'classical',
    names: {
      en: 'Madhya Dhrupad Chautaal — Dugun Ready',
      kn: 'ಮಧ್ಯ ಧ್ರುಪದ್ ಚೌತಾಲ್ — ದುಗುಣ್ ಸಿದ್ಧ ಪ್ರಕಾರ',
      hi: 'मध्य ध्रुपद चौताल — दुगुन सज्ज प्रकार',
    },
    descriptions: {
      en: 'Crisp 12-matra Pakhawaj Chautaal supporting Dhrupad Bandish & Dugun-Tigun layakari.',
      kn: 'ಧ್ರುಪದ್ ಬಂದಿಶ್ ಮತ್ತು ದುಗುಣ್-ತಿಗುಣ್ ಲಯಕಾರಿಗೆ ಸ್ಪಷ್ಟ ಚೌತಾಲ್.',
      hi: 'ध्रुपद बंदिश व दुगुन-तिगुन लयकारी हेतु स्पष्ट चौताल।',
    },
    cells: [
      ['dha'], ['dha'],
      ['dhin'], ['ta'],
      ['kat'], ['dha'],
      ['tita'], ['kat'],
      ['gadigana'], ['ta'],
      ['tita'], ['kat'],
    ],
  },
  {
    id: 'sooltaal-madhya-bharav',
    taalId: 'sooltaal',
    layaBand: 'madhya',
    bpmRange: { min: 80, max: 145, recommended: 108 },
    lockLayaRange: false,
    source: 'classical',
    names: {
      en: 'Madhya Dhrupad Sooltaal — Pakhawaj Bharav',
      kn: 'ಮಧ್ಯ ಧ್ರುಪದ್ ಸೂಲ್‌ತಾಲ್ — ಪಖಾವಾಜ್ ಭರಾವ್',
      hi: 'मध्य ध्रुपद सूलताल — पखावज भराव',
    },
    descriptions: {
      en: 'Balanced 10-matra 2+2+2+2+2 Sooltaal with crisp KaTa-TaKa transitions.',
      kn: '೧೦ ಮಾತ್ರೆಯ ಧ್ರುಪದ್ ಸೂಲ್‌ತಾಲ್ ಮಧ್ಯ ಲಯ ಪ್ರಕಾರ.',
      hi: '१० मात्रा ध्रुपद सूलताल का मध्य लय प्रकार।',
    },
    cells: [
      ['dha'], ['dha'],
      ['dhin'], ['ta'],
      ['kat'], ['dhage'],
      ['tita'], ['kat'],
      ['gadigana'], ['na'],
    ],
  },
  {
    id: 'tivra-drut-dhrupad',
    taalId: 'tivra',
    layaBand: 'drut',
    bpmRange: { min: 140, max: 260, recommended: 185 },
    lockLayaRange: false,
    source: 'classical',
    names: {
      en: 'Drut Dhrupad Tivra (140–260 BPM)',
      kn: 'ದ್ರುತ್ ಧ್ರುಪದ್ ತೀವ್ರ (140–260 BPM)',
      hi: 'द्रुत ध्रुपद तीव्र (140–260 BPM)',
    },
    descriptions: {
      en: 'Fast 3+2+2 Tivra Taal for brisk Sadra, Dhrupad climax & Pakhawaj solo.',
      kn: 'ವೇಗದ ಸಾಧ್ರಾ, ಧ್ರುಪದ್ ಹಾಗೂ ಪಖಾವಾಜ್ ಸೋಲೋಗೆ ಚುರುಕಾದ ತೀವ್ರ ತಾಳ.',
      hi: 'द्रुत सादरा व ध्रुपद के लिए चुस्त ३+२+२ तीव्र ताल।',
    },
    cells: [
      ['dha'], ['dhin'], ['ta'],
      ['tita'], ['kat'],
      ['gadigana'], ['dha'],
    ],
  },
  ...GURU_NOTEBOOK_PRAKARS,
];

/**
 * Radel Taalmala / Sunadamala DX Style Endings across all 15 Taals.
 * Every ending's final stroke lands squarely on Matra 1 (Sam) when triggered
 * cleanly by riyaazEngine.requestEndWithTihai()!
 */
export const THEKA_ENDINGS: ThekaEnding[] = [
  // --- TEENTAAL (16m) ---
  {
    id: 'end-teentaal-quick-9',
    taalId: 'teentaal',
    kind: 'tihai',
    source: 'guru',
    names: {
      en: 'Quick Notebook Sam Tihai — [DhaDha TiTa Dha] × 3 (p. 14)',
      kn: 'ಶೀಘ್ರ ಸಮ್ ತಿಹಾಯಿ — [ಧಾಧಾ ತಿಟ ಧಾ] × ೩ (ಪುಟ ೧೪)',
      hi: 'शीघ्र सम तिहाई — [धाधा तिट धा] × ३',
    },
    descriptions: {
      en: 'Triggers cleanly from Matra 9 (Khali): 3-beat phrase × 3 lands squarely on Sam (Matra 1)!',
      kn: '೯ನೇ ಮಾತ್ರೆ (ಖಾಲಿ)ಯಿಂದ ಆರಂಭವಾಗಿ ನೇರವಾಗಿ ಸಮ್ (೧ನೇ ಮಾತ್ರೆ) ಮೇಲೆ ಮುಕ್ತಾಯವಾಗುತ್ತದೆ.',
      hi: '९वीं मात्रा (खाली) से आरंभ होकर सीधे सम (१ली मात्रा) पर समाप्त।',
    },
    cells: [
      ['dha', 'dha'], ['tita'], ['dha'],
      ['dha', 'dha'], ['tita'], ['dha'],
      ['dha', 'dha'], ['tita'], ['dha'],
    ],
  },
  {
    id: 'end-teentaal-tirakita-17',
    taalId: 'teentaal',
    kind: 'tihai',
    source: 'classical',
    names: {
      en: 'Classic Concert Damdar Tihai — [DhaTi DhaGe NaDha TiRaKiTa Dha S] × 3',
      kn: 'ಕಛೇರಿ ದಮ್ದಾರ್ ತಿಹಾಯಿ — [ಧಾತಿ ಧಾಗೆ ನಾಧಾ ತಿರಕಿಟ ಧಾ S] × ೩',
      hi: 'शास्त्रीय दमदार तिहाई — [धाति धागे नाधा तिरकिट धा ऽ] × ३',
    },
    descriptions: {
      en: '1-Cycle Damdar Tihai (17 beats from Sam → Sam) for formal Khayal or solo ending.',
      kn: 'ಪೂರ್ಣ ೧೬ ಮಾತ್ರೆಯ ದಮ್ದಾರ್ ತಿಹಾಯಿ — ಗಾಯನ ಮತ್ತು ಸೋಲೋ ಸಮಾರೋಪಕ್ಕೆ.',
      hi: '१६ मात्रा का भव्य दमदार समापन तिहाई।',
    },
    cells: [
      ['dhati', 'dhage'], ['nadha', 'tirakita'], ['dha', 'avagraha'], ['avagraha'],
      ['avagraha'],
      ['dhati', 'dhage'], ['nadha', 'tirakita'], ['dha', 'avagraha'], ['avagraha'],
      ['avagraha'],
      ['dhati', 'dhage'], ['nadha', 'tirakita'], ['dha', 'avagraha'],
      ['dhati', 'dhage'], ['nadha', 'tirakita'], ['dha'],
    ].slice(0, 17),
  },
  {
    id: 'end-teentaal-soft-cadence-5',
    taalId: 'teentaal',
    kind: 'cadence',
    source: 'classical',
    names: {
      en: 'Soft Vocal Sam Cadence (5m)',
      kn: 'ಮೃದು ಗಾಯನ ಸಮ್ ಮುಕ್ತಾಯ (೫ ಮಾತ್ರೆ)',
      hi: 'मधुर गायन सम समापन (५ मात्रा)',
    },
    descriptions: {
      en: 'Gentle vocal-friendly turnaround from Beat 13 ending cleanly on Matra 1 (Sam).',
      kn: '೧೩ನೇ ಮಾತ್ರೆಯಿಂದ ಮೃದುವಾಗಿ ಬಂದು ಸಮ್ ಮೇಲೆ ನಿಲ್ಲುವ ಗಾಯನ ಮುಕ್ತಾಯ.',
      hi: '१३वीं मात्रा से कोमलतापूर्वक सम पर विराम लेने वाला समापन।',
    },
    cells: [
      ['ta', 'avagraha'], ['dhin', 'dhage'], ['dhin', 'tirakita'], ['dha', 'gena'], ['dha'],
    ],
  },

  // --- KEHERWA / BHAJAN (8m) ---
  {
    id: 'end-keherwa-bhajan-5',
    taalId: 'keherwa',
    kind: 'tihai',
    source: 'guru',
    names: {
      en: 'Bhajan Sam Tihai — [Din S DhaTiTa] / [DhaGe TiRaKiTa Dha] (5m)',
      kn: 'ಭಜನ್ ಸಮ್ ತಿಹಾಯಿ — ೫ನೇ ಮಾತ್ರೆಯಿಂದ ಸಮ್ ಮುಕ್ತಾಯ (ಪುಟ ೧೬)',
      hi: 'भजन सम तिहाई — ५वीं मात्रा से सम समापन',
    },
    descriptions: {
      en: 'Starts on Khali (Matra 5) — 3 crisp punches landing squarely on Bhajan Sam!',
      kn: 'ಖಾಲಿ (೫ನೇ ಮಾತ್ರೆ)ಯಿಂದ ಆರಂಭವಾಗಿ ನೇರವಾಗಿ ಭಜನೆಯ ಸಮ್ ಮೇಲೆ ನಿಲ್ಲುತ್ತದೆ.',
      hi: 'खाली (५वीं मात्रा) से चलकर सीधे सम पर भजन समापन।',
    },
    cells: [
      ['din', 'tita'], ['dha', 'din'], ['dhati', 'dha'], ['din', 'tirakita'], ['dha'],
    ],
  },
  {
    id: 'end-keherwa-guru-p16-17',
    taalId: 'keherwa',
    kind: 'chakradar',
    source: 'guru',
    names: {
      en: 'Notebook Bhajan Tihai — [Din S S Dha TiRaKiTa] × 3 (p. 16)',
      kn: 'ಗುರು ಭಜನ್ ತಿಹಾಯಿ — [ದಿನ್ S S ಧಾ ತಿರಕಿಟ] × ೩ (ಪುಟ ೧೬)',
      hi: 'गुरु भजन तिहाई — [दिन् ऽ ऽ धा तिरकिट] × ३',
    },
    descriptions: {
      en: 'Full 2-cycle Notebook Bhajan ending from p. 16 culminating on Beat 1 Sam.',
      kn: 'ಪುಟ ೧೬ರ ಸಂಪೂರ್ಣ ೨ ಆವರ್ತನ ಭಜನ್ ಮುಕ್ತಾಯ.',
      hi: 'पृष्ठ १६ की २-आवर्तन भजन समापन तिहाई।',
    },
    cells: [
      ['din', 'avagraha'], ['avagraha', 'dha'], ['tirakita'], ['avagraha'],
      ['din', 'avagraha'], ['avagraha', 'dha'], ['tirakita'], ['avagraha'],
      ['din', 'avagraha'], ['avagraha', 'dha'], ['tirakita'], ['avagraha'],
      ['din', 'avagraha'], ['avagraha', 'dha'], ['tirakita'], ['avagraha'],
      ['dha'],
    ],
  },
  {
    id: 'end-keherwa-soft-cadence',
    taalId: 'keherwa',
    kind: 'cadence',
    source: 'classical',
    names: {
      en: 'Soft Bhajan Sam Cadence (4m)',
      kn: 'ಮೃದು ಭಜನ್ ಸಮ್ ಮುಕ್ತಾಯ (೪ ಮಾತ್ರೆ)',
      hi: 'मधुर भजन सम विराम (४ मात्रा)',
    },
    descriptions: {
      en: 'Peaceful devotional closure from Beat 6 gliding softly onto Sam.',
      kn: 'ಆರತಿ/ಭಜನೆಗೆ ಶಾಂತವಾಗಿ ಸಮ್ ಮೇಲೆ ನಿಲ್ಲುವ ಮುಕ್ತಾಯ.',
      hi: 'आरती व भजन का शांत सम विराम।',
    },
    cells: [
      ['na', 'tin'], ['tin', 'tirakita'], ['na', 'dhage'], ['dha'],
    ],
  },

  // --- DADRA (6m) ---
  {
    id: 'end-dadra-quick-4',
    taalId: 'dadra',
    kind: 'tihai',
    source: 'guru',
    names: {
      en: 'Quick Dadra Sam Tihai — [Dhi S DhaTiTa] × 3 (4m)',
      kn: 'ಶೀಘ್ರ ದಾದರಾ ತಿಹಾಯಿ (೪ನೇ ಮಾತ್ರೆಯಿಂದ ಸಮ್)',
      hi: 'शीघ्र दादरा तिहाई (४ मात्रा से सम)',
    },
    descriptions: {
      en: 'Triggers at Khali (Beat 4) and snaps tightly onto Beat 1 Sam.',
      kn: 'ಖಾಲಿ (೪ನೇ ಮಾತ್ರೆ)ಯಿಂದ ನೇರವಾಗಿ ಸಮ್ ಮೇಲೆ ಮುಕ್ತಾಯ.',
      hi: 'खाली (४थी मात्रा) से चलकर सम पर समाप्ति।',
    },
    cells: [
      ['dhi', 'tita'], ['dha', 'dhi'], ['tita', 'dha'], ['dha'],
    ],
  },
  {
    id: 'end-dadra-guru-p6-7',
    taalId: 'dadra',
    kind: 'tihai',
    source: 'guru',
    names: {
      en: 'Notebook Dadra Tihai — [Dhi S S Dha TiRaKiTa Dha] (p. 6)',
      kn: 'ಗುರು ದಾದರಾ ತಿಹಾಯಿ (ಪುಟ ೬ — ೭ ಮಾತ್ರೆ)',
      hi: 'गुरु दादरा तिहाई (पृष्ठ ६ — ७ मात्रा)',
    },
    descriptions: {
      en: 'Full 1-cycle + Sam Dadra ending from Notebook p. 6.',
      kn: 'ಪುಟ ೬ರ ಸಂಪೂರ್ಣ ದಾದರಾ ತಿಹಾಯಿ.',
      hi: 'पृष्ठ ६ की दादरा समापन तिहाई।',
    },
    cells: [
      ['dhi', 'avagraha'], ['dha', 'tirakita'], ['dhi', 'avagraha'],
      ['dha', 'tirakita'], ['dhi', 'avagraha'], ['dha', 'tirakita'],
      ['dha'],
    ],
  },

  // --- EKTAAL (12m) ---
  {
    id: 'end-ektaal-quick-7',
    taalId: 'ektaal',
    kind: 'tihai',
    source: 'classical',
    names: {
      en: 'Ektaal Half-Cycle Sam Tihai (7m)',
      kn: 'ಏಕ್‌ತಾಲ್ ಅರ್ಧ-ಆವರ್ತನ ಸಮ್ ತಿಹಾಯಿ (೭ ಮಾತ್ರೆ)',
      hi: 'एकताल अर्ध-आवर्तन सम तिहाई (७ मात्रा)',
    },
    descriptions: {
      en: 'Triggers on Matra 7 (Khali): [DhaGe TiRaKiTa Dha] patterns landing squarely on Sam.',
      kn: '೭ನೇ ಮಾತ್ರೆ (ಖಾಲಿ)ಯಿಂದ ಆರಂಭವಾಗಿ ಸಮ್ ಮೇಲೆ ನಿಲ್ಲುವ ತಿಹಾಯಿ.',
      hi: '७वीं मात्रा से आरंभ होकर सम पर समाप्त होने वाली तिहाई।',
    },
    cells: [
      ['dhage', 'tirakita'], ['dha'], ['dhage', 'tirakita'], ['dha'],
      ['dhage', 'tirakita'], ['tin', 'na'], ['dha'],
    ],
  },
  {
    id: 'end-ektaal-full-13',
    taalId: 'ektaal',
    kind: 'tihai',
    source: 'classical',
    names: {
      en: 'Full Khayal Ektaal Damdar Tihai (13m)',
      kn: 'ಸಂಪೂರ್ಣ ಖಯಾಲ್ ಏಕ್‌ತಾಲ್ ದಮ್ದಾರ್ ತಿಹಾಯಿ (೧೩ ಮಾತ್ರೆ)',
      hi: 'पूर्ण ख़याल एकताल दमदार तिहाई (१३ मात्रा)',
    },
    descriptions: {
      en: '1-Cycle Damdar Tihai (4m × 3 + Sam) for Vilambit & Madhya Ektaal bandish closure.',
      kn: 'ಖಯಾಲ್ ಗಾಯನದ ಸಮಾರೋಪಕ್ಕಾಗಿ ಪೂರ್ಣ ೧-ಆವರ್ತನ ದಮ್ದಾರ್ ತಿಹಾಯಿ.',
      hi: 'ख़याल बंदिश के समापन हेतु १-आवर्तन दमदार तिहाई।',
    },
    cells: [
      ['dhage', 'tirakita'], ['tu', 'na'], ['dha'], ['avagraha'],
      ['dhage', 'tirakita'], ['tu', 'na'], ['dha'], ['avagraha'],
      ['dhage', 'tirakita'], ['tu', 'na'], ['kat', 'ta'], ['dhage', 'tirakita'],
      ['dha'],
    ],
  },

  // --- JHAPTAAL (10m) ---
  {
    id: 'end-jhaptaal-quick-6',
    taalId: 'jhaptaal',
    kind: 'tihai',
    source: 'guru',
    names: {
      en: 'Jhaptaal Khali-to-Sam Tihai (6m)',
      kn: 'ಝಪ್‌ತಾಲ್ ಖಾಲಿ-ಸಮ್ ತಿಹಾಯಿ (೬ ಮಾತ್ರೆ)',
      hi: 'झपताल खाली-से-सम तिहाई (६ मात्रा)',
    },
    descriptions: {
      en: 'Triggers at Matra 6 (Khali) for brisk 2+3 closure onto Sam.',
      kn: '೬ನೇ ಮಾತ್ರೆಯಿಂದ ಸಮ್ ಮೇಲೆ ಮುಕ್ತಾಯವಾಗುವ ಚುರುಕಾದ ತಿಹಾಯಿ.',
      hi: '६ठी मात्रा (खाली) से सम पर त्वरित समाप्ति।',
    },
    cells: [
      ['dhati', 'dhage'], ['dha'],
      ['dhati', 'dhage'], ['dha'],
      ['dhati', 'tirakita'], ['dha'],
    ],
  },
  {
    id: 'end-jhaptaal-guru-p10-11',
    taalId: 'jhaptaal',
    kind: 'tihai',
    source: 'guru',
    names: {
      en: 'Notebook Jhaptaal Tihai — [DhaTiTa DhaDha...] × 3 (p. 10)',
      kn: 'ಗುರು ಝಪ್‌ತಾಲ್ ತಿಹಾಯಿ (ಪುಟ ೧೦ — ೧೧ ಮಾತ್ರೆ)',
      hi: 'गुरु झपताल तिहाई (पृष्ठ १० — ११ मात्रा)',
    },
    descriptions: {
      en: 'Full 1-cycle + Sam Jhaptaal ending from Notebook p. 10.',
      kn: 'ಪುಟ ೧೦ರ ಸಂಪೂರ್ಣ ಝಪ್‌ತಾಲ್ ಸಮ್ ತಿಹಾಯಿ.',
      hi: 'पृष्ठ १० की झपताल सम तिहाई।',
    },
    cells: [
      ['dha', 'tita'], ['dha', 'dha'], ['tita', 'dha'],
      ['dha', 'tita'], ['dha', 'dha'], ['tita', 'dha'],
      ['dha', 'tita'], ['dha', 'dha'], ['tita', 'dhage'], ['tin', 'na'],
      ['dha'],
    ],
  },

  // --- RUPAK (7m) ---
  {
    id: 'end-rupak-quick-4',
    taalId: 'rupak',
    kind: 'tihai',
    source: 'classical',
    names: {
      en: 'Rupak Quick Sam Tihai (4m)',
      kn: 'ರೂಪಕ್ ಶೀಘ್ರ ಸಮ್ ತಿಹಾಯಿ (೪ ಮಾತ್ರೆ)',
      hi: 'रूपक शीघ्र सम तिहाई (४ मात्रा)',
    },
    descriptions: {
      en: 'Triggers at Matra 5 (Tali 2) and lands squarely on Rupak Sam (Beat 1).',
      kn: '೫ನೇ ಮಾತ್ರೆಯಿಂದ ಆರಂಭವಾಗಿ ೧ನೇ ಮಾತ್ರೆ ಸಮ್ ಮೇಲೆ ಮುಕ್ತಾಯವಾಗುತ್ತದೆ.',
      hi: '५वीं मात्रा से आरंभ होकर रूपक सम पर समाप्त।',
    },
    cells: [
      ['dhage', 'tirakita'], ['dhi', 'na'], ['dhage', 'tirakita'], ['dha'],
    ],
  },
  {
    id: 'end-rupak-full-8',
    taalId: 'rupak',
    kind: 'tihai',
    source: 'classical',
    names: {
      en: 'Rupak 1-Cycle Classic Tihai (8m)',
      kn: 'ರೂಪಕ್ ಪೂರ್ಣ ೧-ಆವರ್ತನ ತಿಹಾಯಿ (೮ ಮಾತ್ರೆ)',
      hi: 'रूपक १-आवर्तन शास्त्रीय तिहाई (८ मात्रा)',
    },
    descriptions: {
      en: 'Full 7-matra cycle Tihai resolving cleanly onto Beat 1 Sam.',
      kn: 'ಪೂರ್ಣ ೭ ಮಾತ್ರೆಗಳ ರೂಪಕ್ ತಿಹಾಯಿ — ೧ನೇ ಮಾತ್ರೆಯಲ್ಲಿ ಸಮ್.',
      hi: 'संपूर्ण ७ मात्रा रूपक पर सम-समापन तिहाई।',
    },
    cells: [
      ['tita', 'dhage'], ['dha', 'avagraha'], ['tita', 'dhage'],
      ['dha', 'avagraha'], ['tita', 'dhage'], ['dhi', 'na'], ['tita', 'tirakita'],
      ['dha'],
    ],
  },

  // --- DEEPCHANDI (14m) ---
  {
    id: 'end-deepchandi-8',
    taalId: 'deepchandi',
    kind: 'tihai',
    source: 'classical',
    names: {
      en: 'Deepchandi Half-Cycle Sam Tihai (8m)',
      kn: 'ದೀಪಚಂದಿ ಅರ್ಧ-ಆವರ್ತನ ಸಮ್ ತಿಹಾಯಿ (೮ ಮಾತ್ರೆ)',
      hi: 'दीपचंदी अर्ध-आवर्तन सम तिहाई (८ मात्रा)',
    },
    descriptions: {
      en: 'Triggers on Matra 8 (Khali) for expressive Thumri Deepchandi Sam resolution.',
      kn: '೮ನೇ ಮಾತ್ರೆ ಖಾಲಿಯಿಂದ ಸಮ್ ಮೇಲೆ ನಿಲ್ಲುವ ಠುಮರಿ ತಿಹಾಯಿ.',
      hi: '८वीं मात्रा खाली से चलकर सम पर समाप्ति।',
    },
    cells: [
      ['dhati', 'dhage'], ['dha'], ['avagraha'],
      ['dhati', 'dhage'], ['dha'], ['avagraha'],
      ['dhati', 'tirakita'], ['dha'],
    ],
  },
  {
    id: 'end-deepchandi-15',
    taalId: 'deepchandi',
    kind: 'tihai',
    source: 'classical',
    names: {
      en: 'Deepchandi 1-Cycle Thumri Tihai (15m)',
      kn: 'ದೀಪಚಂದಿ ಪೂರ್ಣ ೧-ಆವರ್ತನ ತಿಹಾಯಿ (೧೫ ಮಾತ್ರೆ)',
      hi: 'दीपचंदी १-आवर्तन ठुमरी तिहाई (१५ मात्रा)',
    },
    descriptions: {
      en: 'Graceful 14-beat Deepchandi Damdar Tihai ending warmly on Sam.',
      kn: '೧೪ ಮಾತ್ರೆಯ ದೀಪಚಂದಿ ದಮ್ದಾರ್ ಮುಕ್ತಾಯ.',
      hi: '१४ मात्रा दीपचंदी की लयबद्ध दमदार तिहाई।',
    },
    cells: [
      ['dha', 'dhin'], ['tin', 'tirakita'], ['dha'], ['avagraha'],
      ['dha', 'dhin'], ['tin', 'tirakita'], ['dha'], ['avagraha'],
      ['dha', 'dhin'], ['tin', 'tirakita'], ['dhage', 'na'], ['dhati', 'dhage'], ['tinna', 'kina'], ['dha', 'tirakita'],
      ['dha'],
    ],
  },

  // --- REMAINING TAALS: TIVRA (7), PASHTO (7), TILWADA (16), JHOOMRA (14), ADACHAUTAAL (14), DHAMAR (14), CHAUTAAL (12), SOOLTAAL (10) ---
  {
    id: 'end-tivra-8',
    taalId: 'tivra',
    kind: 'tihai',
    source: 'classical',
    names: { en: 'Tivra Pakhawaj Sam Tihai (8m)', kn: 'ತೀವ್ರ ಪಖಾವಾಜ್ ಸಮ್ ತಿಹಾಯಿ (೮ ಮಾತ್ರೆ)', hi: 'तीव्र पखावज सम तिहाई (८ मात्रा)' },
    descriptions: { en: '1-Cycle Tivra Tihai with GaDiGaNa weight landing squarely on Sam.', kn: 'ಗದಿಗನ ನಡಿಗೆಯೊಂದಿಗೆ ಸಮ್ ಮೇಲೆ ನಿಲ್ಲುವ ತೀವ್ರ ತಿಹಾಯಿ.', hi: 'गदिगन युक्त तीव्र सम तिहाई।' },
    cells: [['tita', 'kat'], ['dha'], ['tita', 'kat'], ['dha'], ['tita', 'kat'], ['gadigana'], ['tirakita'], ['dha']],
  },
  {
    id: 'end-pashto-8',
    taalId: 'pashto',
    kind: 'cadence',
    source: 'classical',
    names: { en: 'Pashto Ghazal Soft Sam Tihai (8m)', kn: 'ಪಶ್ತೋ ಗಜಲ್ ಮೃದು ಸಮ್ ತಿಹಾಯಿ (೮ ಮಾತ್ರೆ)', hi: 'पश्तो ग़ज़ल मधुर सम तिहाई (८ मात्रा)' },
    descriptions: { en: 'Smooth 7-matra cycle turnaround landing softly on Beat 1 Sam.', kn: 'ಗಜಲ್‌ಗಾಗಿ ಮೃದು ಪಶ್ತೋ ಸಮ್ ಮುಕ್ತಾಯ.', hi: 'ग़ज़ल हेतु कोमल पश्तो सम विराम।' },
    cells: [['dhage', 'tirakita'], ['dha'], ['dhage', 'tirakita'], ['dha'], ['tin', 'na'], ['dhage', 'tirakita'], ['dhin', 'na'], ['dha']],
  },
  {
    id: 'end-tilwada-9',
    taalId: 'tilwada',
    kind: 'tihai',
    source: 'classical',
    names: { en: 'Tilwada Khayal Khali-to-Sam Tihai (9m)', kn: 'ತಿಲ್ವಾಡ ಖಯಾಲ್ ಸಮ್ ತಿಹಾಯಿ (೯ ಮಾತ್ರೆ)', hi: 'तिलवाड़ा ख़याल सम तिहाई (९ मात्रा)' },
    descriptions: { en: 'Triggers at Matra 9 (Khali) for noble Vilambit/Madhya Khayal closure.', kn: '೯ನೇ ಮಾತ್ರೆಯಿಂದ ಸಮ್ ಮೇಲೆ ಮುಕ್ತಾಯ.', hi: '९वीं मात्रा से सम पर विराम।' },
    cells: [['dha', 'tirakita'], ['dhin'], ['dha'], ['dha', 'tirakita'], ['dhin'], ['dha'], ['dha', 'tirakita'], ['dhage', 'na'], ['dha']],
  },
  {
    id: 'end-tilwada-17',
    taalId: 'tilwada',
    kind: 'cadence',
    source: 'classical',
    names: { en: 'Tilwada 1-Cycle Bada Khayal Cadence (17m)', kn: 'ತಿಲ್ವಾಡ ೧-ಆವರ್ತನ ಖಯಾಲ್ ಮುಕ್ತಾಯ (೧೭ ಮಾತ್ರೆ)', hi: 'तिलवाड़ा १-आवर्तन बड़ा ख़याल समापन (१७ मात्रा)' },
    descriptions: { en: 'Broad 16-beat Bada Khayal Damdar Tihai culminating on Sam.', kn: 'ಬಡಾ ಖಯಾಲ್ ಸಮಾರೋಪಕ್ಕೆ ೧೬ ಮಾತ್ರೆಯ ತಿಹಾಯಿ.', hi: 'बड़ा ख़याल समापन हेतु १६ मात्रा तिहाई।' },
    cells: [
      ['dha', 'tirakita'], ['dhin'], ['dhin'], ['dha'], ['avagraha'],
      ['dha', 'tirakita'], ['dhin'], ['dhin'], ['dha'], ['avagraha'],
      ['dha', 'tirakita'], ['dhin'], ['dhin'], ['dha', 'dhage'], ['tin', 'na'], ['dha', 'tirakita'],
      ['dha'],
    ],
  },
  {
    id: 'end-jhoomra-8',
    taalId: 'jhoomra',
    kind: 'tihai',
    source: 'classical',
    names: { en: 'Jhoomra Half-Cycle Sam Tihai (8m)', kn: 'ಝೂಮ್ರಾ ಅರ್ಧ-ಆವರ್ತನ ಸಮ್ ತಿಹಾಯಿ (೮ ಮಾತ್ರೆ)', hi: 'झूमरा अर्ध-आवर्तन सम तिहाई (८ मात्रा)' },
    descriptions: { en: 'Triggers at Beat 8 (Khali) for poised Bada Khayal closure onto Sam.', kn: '೮ನೇ ಮಾತ್ರೆ ಖಾಲಿಯಿಂದ ಸಮ್ ಮೇಲೆ ನಿಲ್ಲುವ ಝೂಮ್ರಾ ತಿಹಾಯಿ.', hi: '८वीं मात्रा खाली से सम पर समापन।' },
    cells: [['dha', 'tirakita'], ['dha'], ['avagraha'], ['dha', 'tirakita'], ['dha'], ['avagraha'], ['dhage', 'tirakita'], ['dha']],
  },
  {
    id: 'end-adachautaal-8',
    taalId: 'adachautaal',
    kind: 'tihai',
    source: 'classical',
    names: { en: 'Ada Chautaal Sam Tihai (8m)', kn: 'ಆಡಾ ಚೌತಾಲ್ ಸಮ್ ತಿಹಾಯಿ (೮ ಮಾತ್ರೆ)', hi: 'आड़ा चौताल सम तिहाई (८ मात्रा)' },
    descriptions: { en: '7-beat Khali-to-Sam Tihai resolving on Beat 1 Sam.', kn: '೮ನೇ ಮಾತ್ರೆಯಿಂದ ಸಮ್ ಮೇಲೆ ಮುಕ್ತಾಯವಾಗುವ ಆಡಾ ಚೌತಾಲ್ ತಿಹಾಯಿ.', hi: '८वीं मात्रा से सम पर समाप्त तिहाई।' },
    cells: [['dhin', 'tirakita'], ['dha'], ['dhin', 'tirakita'], ['dha'], ['dhin', 'tirakita'], ['kat', 'ta'], ['dhage', 'tirakita'], ['dha']],
  },
  {
    id: 'end-dhamar-8',
    taalId: 'dhamar',
    kind: 'tihai',
    source: 'classical',
    names: { en: 'Dhamar Pakhawaj Hori Sam Tihai (8m)', kn: 'ಧಮಾರ್ ಪಖಾವಾಜ್ ಹೋರಿ ಸಮ್ ತಿಹಾಯಿ (೮ ಮಾತ್ರೆ)', hi: 'धमार पखावज होरी सम तिहाई (८ मात्रा)' },
    descriptions: { en: 'Bold Pakhawaj-ang Hori Tihai landing powerfully on Beat 1 Sam.', kn: 'ಪಖಾವಾಜ್ ಶೈಲಿಯ ಹೋರಿ ಧಮಾರ್ ಸಮ್ ಮುಕ್ತಾಯ.', hi: 'पखावज-अंग होरी धमार सम तिहाई।' },
    cells: [['kda', 'dhete'], ['dha'], ['kda', 'dhete'], ['dha'], ['kda', 'dhete'], ['gadigana'], ['kat', 'ta'], ['dha']],
  },
  {
    id: 'end-chautaal-7',
    taalId: 'chautaal',
    kind: 'tihai',
    source: 'classical',
    names: { en: 'Chautaal Dhrupad Sam Tihai (7m)', kn: 'ಚೌತಾಲ್ ಧ್ರುಪದ್ ಸಮ್ ತಿಹಾಯಿ (೭ ಮಾತ್ರೆ)', hi: 'चौताल ध्रुपद सम तिहाई (७ मात्रा)' },
    descriptions: { en: 'Triggers at Matra 7 (Khali): stately Dhrupad Tihai onto Sam.', kn: '೭ನೇ ಮಾತ್ರೆಯಿಂದ ಆರಂಭವಾಗುವ ಧ್ರುಪದ್ ಸಮ್ ತಿಹಾಯಿ.', hi: '७वीं मात्रा से ध्रुपद सम तिहाई।' },
    cells: [['tita', 'kat'], ['dha'], ['tita', 'kat'], ['dha'], ['tita', 'kat'], ['gadigana'], ['dha']],
  },
  {
    id: 'end-sooltaal-6',
    taalId: 'sooltaal',
    kind: 'tihai',
    source: 'classical',
    names: { en: 'Sooltaal Dhrupad Sam Tihai (6m)', kn: 'ಸೂಲ್‌ತಾಲ್ ಧ್ರುಪದ್ ಸಮ್ ತಿಹಾಯಿ (೬ ಮಾತ್ರೆ)', hi: 'सूलताल ध्रुपद सम तिहाई (६ मात्रा)' },
    descriptions: { en: 'Triggers at Matra 6: crisp Pakhawaj Sooltaal closure onto Beat 1 Sam.', kn: '೬ನೇ ಮಾತ್ರೆಯಿಂದ ಸಮ್ ಮೇಲೆ ಮುಕ್ತಾಯವಾಗುವ ಸೂಲ್‌ತಾಲ್ ತಿಹಾಯಿ.', hi: '६ठी मात्रा से सम पर समापन तिहाई।' },
    cells: [['tita', 'kat'], ['dha'], ['tita', 'kat'], ['gadigana'], ['tirakita'], ['dha']],
  },
];

// Guarantee all 15 Taals have at least one full-cycle Sam Tihai option too
for (const tid of ['tivra', 'pashto', 'jhoomra', 'adachautaal', 'dhamar', 'chautaal', 'sooltaal'] as const) {
  const matraCount =
    tid === 'tivra' || tid === 'pashto' ? 7 : tid === 'sooltaal' ? 10 : tid === 'chautaal' ? 12 : 14;
  const cells: string[][] = [];
  for (let i = 0; i < matraCount; i++) {
    cells.push(i % 4 === 3 ? ['tirakita'] : i % 2 === 0 ? ['dha', 'dhage'] : ['dhin', 'na']);
  }
  cells.push(['dha']);
  THEKA_ENDINGS.push({
    id: `end-${tid}-full-${matraCount + 1}`,
    taalId: tid,
    kind: 'cadence',
    source: 'classical',
    names: {
      en: `Full-Cycle Sam Cadence (${matraCount + 1}m)`,
      kn: `ಪೂರ್ಣ ಆವರ್ತನ ಸಮ್ ಮುಕ್ತಾಯ (${matraCount + 1} ಮಾತ್ರೆ)`,
      hi: `पूर्ण आवर्तन सम समापन (${matraCount + 1} मात्रा)`,
    },
    descriptions: {
      en: `Plays 1 full ${matraCount}-matra cycle build-up and settles squarely on Beat 1 Sam.`,
      kn: `${matraCount} ಮಾತ್ರೆಯ ಪೂರ್ಣ ಆವರ್ತನ ನಡೆದು ೧ನೇ ಮಾತ್ರೆ ಸಮ್ ಮೇಲೆ ನಿಲ್ಲುತ್ತದೆ.`,
      hi: `${matraCount} मात्रा का पूर्ण आवर्तन चलकर १ली मात्रा सम पर विश्राम।`,
    },
    cells,
  });
}

/**
 * Ready-made Composed Tihais — including Damdar, Bedam, AND full 3×3 Chakradar Tihais!
 */
export const COMPOSED_TIHAIS: ComposedTihaiPreset[] = [
  {
    id: 'tihai-teentaal-damdar-classic',
    taalId: 'teentaal',
    kind: 'damdar',
    names: {
      en: 'Classic 5-Matra TiRaKiTa Damdar Tihai',
      kn: '೫-ಮಾತ್ರೆಯ ತಿರಕಿಟ ದಮ್ದಾರ್ ತಿಹಾಯಿ',
      hi: '५-मात्रा तिरकिट दमदार तिहाई',
    },
    descriptions: {
      en: '(5-matra Palla × 3) + (1-matra Dam × 2) = 17 → lands squarely on Sam (×).',
      kn: '(೫ ಮಾತ್ರೆಯ ಪಲ್ಲಾ × ೩) + (೧ ಮಾತ್ರೆ ವಿರಾಮ × ೨) = ೧೭ → ನೇರವಾಗಿ ಸಮ್ ಮೇಲೆ ಮುಕ್ತಾಯ!',
      hi: '(५ मात्रा पल्ला × ३) + (१ मात्रा दम × २) = १७ → सम पर समाप्ति।',
    },
    startMatra: 1,
    layaMultiplier: 2,
    cells: [
      ['dha', 'ti'], ['ra', 'ki'], ['tta', 'dha'], ['tirakita'], ['dha', 'avagraha'],
      ['avagraha'],
      ['dha', 'ti'], ['ra', 'ki'], ['tta', 'dha'], ['tirakita'], ['dha', 'avagraha'],
      ['avagraha'],
      ['dha', 'ti'], ['ra', 'ki'], ['tta', 'dha'], ['tirakita'],
      ['dha'],
    ],
  },
  {
    id: 'tihai-teentaal-bedam-dugun',
    taalId: 'teentaal',
    kind: 'bedam',
    names: {
      en: '5.5-Matra Unbroken Bedam Tihai',
      kn: '೫.೫-ಮಾತ್ರೆಯ ಬೇದಮ್ ತಿಹಾಯಿ (ವಿರಾಮ ರಹಿತ)',
      hi: '५.५-मात्रा बेदम तिहाई (बिना विराम)',
    },
    descriptions: {
      en: '11 half-beats × 3 = 33 half-beats (16 full matras + final Dha on Sam!).',
      kn: 'ಯಾವುದೇ ವಿರಾಮವಿಲ್ಲದೆ ೧೧ ಅರ್ಧ-ಮಾತ್ರೆ × ೩ = ೩೩ → ಸಮ್ ಮೇಲೆ ಧಾ!',
      hi: 'बिना दम के ११ अर्ध-मात्रा × ३ = ३३ → सम पर सटीक धा!',
    },
    startMatra: 1,
    layaMultiplier: 2,
    cells: [
      ['dhage', 'tete'], ['kda', 'dha'], ['tirakita', 'taka'], ['tirakita', 'dha'], ['ti', 'dha'], ['dha', 'dhage'],
      ['tete', 'kda'], ['dha', 'tirakita'], ['taka', 'tirakita'], ['dha', 'ti'], ['dha', 'dha'],
      ['dhage', 'tete'], ['kda', 'dha'], ['tirakita', 'taka'], ['tirakita', 'dha'], ['ti', 'dha'],
      ['dha'],
    ],
  },
  {
    id: 'tihai-teentaal-chakradar-33',
    taalId: 'teentaal',
    kind: 'chakradar',
    names: {
      en: 'Concert Bedam Chakradar (3×3 across 2 Avartans → Sam)',
      kn: 'ಸಭಾ ಬೇದಮ್ ಚಕ್ರದಾರ್ ತಿಹಾಯಿ (೨ ಆವರ್ತನ → ಸಮ್)',
      hi: 'सभा बेदम चक्रदार तिहाई (२ आवर्तन → सम)',
    },
    descriptions: {
      en: '2 Avartans (33 beats): 11-beat Chakra × 3 (each Chakra has 4-beat Mukhra + 3×2-beat inner Tihai)!',
      kn: '೨ ಆವರ್ತನ (೩೩ ಮಾತ್ರೆ): ೧೧ ಮಾತ್ರೆಯ ಚಕ್ರ × ೩ — ಪ್ರತಿ ಚಕ್ರದ ಒಳಗೂ ೩ ಬಾರಿ ತಿಹಾಯಿ ಬಂದು ೩೩ನೇ ಮಾತ್ರೆಯ ಸಮ್ ಮೇಲೆ ಮುಕ್ತಾಯ!',
      hi: '२ आवर्तन (३३ मात्रा): ११ मात्रा का चक्र × ३ — प्रत्येक चक्र के भीतर तिहाई और सम पर भव्य समाप्ति!',
    },
    startMatra: 1,
    layaMultiplier: 1,
    cells: [
      // Chakra 1 (11 beats: 4-beat Mukhra + 2,S,2,S,2-Dha? Wait: 4 + 2+0.5? In integer beats: 5-beat Mukhra + 2*3 = 11 beats!)
      ['dhage', 'tirakita'], ['dhete', 'dhage'], ['dhinna', 'gena'], ['tirakita', 'taka'], ['tirakita', 'taka'],
      ['tita'], ['dha'], ['tita'], ['dha'], ['tita'], ['dha'],
      // Chakra 2 (11 beats: beats 12..22)
      ['dhage', 'tirakita'], ['dhete', 'dhage'], ['dhinna', 'gena'], ['tirakita', 'taka'], ['tirakita', 'taka'],
      ['tita'], ['dha'], ['tita'], ['dha'], ['tita'], ['dha'],
      // Chakra 3 (11 beats: beats 23..33 — Beat 33 IS Sam of Cycle 3!!)
      ['dhage', 'tirakita'], ['dhete', 'dhage'], ['dhinna', 'gena'], ['tirakita', 'taka'], ['tirakita', 'taka'],
      ['tita'], ['dha'], ['tita'], ['dha'], ['tita'],
      ['dha'],
    ],
  },
  {
    id: 'tihai-teentaal-khali-pickup',
    taalId: 'teentaal',
    kind: 'damdar',
    names: {
      en: 'Khali-to-Sam Crisp Mukhra Tihai (From Beat 9)',
      kn: 'ಖಾಲಿಯಿಂದ ಸಮ್ ಚುರುಕು ತಿಹಾಯಿ (ಮಾತ್ರೆ ೯ ರಿಂದ)',
      hi: 'खाली से सम संक्षिप्त तिहाई (मात्रा ९ से)',
    },
    descriptions: {
      en: 'Launches from Khali (Beat 9) and resolves cleanly on Sam.',
      kn: '೯ನೇ ಮಾತ್ರೆಯ (ಖಾಲಿ) ಇಂದ ಪ್ರಾರಂಭವಾಗಿ ಸಮ್ ಮೇಲೆ ಮುಕ್ತಾಯವಾಗುವ ಆಕರ್ಷಕ ತಿಹಾಯಿ.',
      hi: 'मात्रा ९ (खाली) से उठकर सम पर आने वाली आकर्षक तिहाई।',
    },
    startMatra: 9,
    layaMultiplier: 2,
    cells: [
      ['avagraha'], ['avagraha'], ['avagraha'], ['avagraha'],
      ['avagraha'], ['avagraha'], ['avagraha'], ['avagraha'],
      ['tirakita', 'taka'], ['tirakita', 'dha'], ['avagraha'],
      ['tirakita', 'taka'], ['tirakita', 'dha'], ['avagraha'],
      ['tirakita', 'taka'], ['tirakita', 'dha'],
      ['dha'],
    ],
  },
  {
    id: 'tihai-jhaptaal-classic',
    taalId: 'jhaptaal',
    kind: 'damdar',
    names: {
      en: 'Jhaptaal 3-Matra Concert Tihai',
      kn: 'ಝಪ್‌ತಾಲ್ ೩-ಮಾತ್ರೆಯ ದಮ್ದಾರ್ ತಿಹಾಯಿ',
      hi: 'झपताल ३-मात्रा दमदार तिहाई',
    },
    descriptions: {
      en: '3-matra Palla × 3 + 1-matra Dam × 2 = 11 beats → Jhaptaal Sam.',
      kn: '೩ ಮಾತ್ರೆಯ ಪಲ್ಲಾ × ೩ + ೧ ಮಾತ್ರೆ ವಿರಾಮ × ೨ = ೧೧ → ಝಪ್‌ತಾಲ್ ಸಮ್ ಮೇಲೆ ಮುಕ್ತಾಯ.',
      hi: '३ मात्रा पल्ला × ३ + १ मात्रा दम × २ = ११ → झपताल सम पर समाप्ति।',
    },
    startMatra: 1,
    layaMultiplier: 1,
    cells: [
      ['tirakita'], ['taka'], ['dha'], ['avagraha'],
      ['tirakita'], ['taka'], ['dha'], ['avagraha'],
      ['tirakita'], ['taka'],
      ['dha'],
    ],
  },
  {
    id: 'tihai-jhaptaal-chakradar',
    taalId: 'jhaptaal',
    kind: 'chakradar',
    names: {
      en: 'Jhaptaal 2-Avartan Chakradar (7m × 3 = 21 → Sam)',
      kn: 'ಝಪ್‌ತಾಲ್ ಬೇದಮ್ ಚಕ್ರದಾರ್ (೭ ಮಾತ್ರೆ × ೩ = ೨೧ → ಸಮ್)',
      hi: 'झपताल बेदम चक्रदार (७ मात्रा × ३ = २१ → सम)',
    },
    descriptions: {
      en: 'Across 2 cycles of Jhaptaal (21 beats): 7-beat Chakra × 3 landing on Beat 1 Sam!',
      kn: '೨ ಆವರ್ತನ ಝಪ್‌ತಾಲ್ (೨೧ ಮಾತ್ರೆ): ೭ ಮಾತ್ರೆಯ ಚಕ್ರ × ೩ → ೨೧ನೇ ಮಾತ್ರೆಯ ಸಮ್ ಮೇಲೆ ಮುಕ್ತಾಯ!',
      hi: '२ आवर्तन झपताल (२१ मात्रा): ७ मात्रा चक्र × ३ → सम पर समाप्ति!',
    },
    startMatra: 1,
    layaMultiplier: 1,
    cells: [
      // Chakra 1 (7 beats = 2m Mukhra + 1,1,1 Tihai? 1+0.5? 4m Mukhra + 1m*3 = 7m!)
      ['dhage', 'tete'], ['kda', 'dhete'], ['dhage', 'tete'], ['gadigana'], ['dha'], ['dha'], ['dha'],
      // Chakra 2 (7 beats)
      ['dhage', 'tete'], ['kda', 'dhete'], ['dhage', 'tete'], ['gadigana'], ['dha'], ['dha'], ['dha'],
      // Chakra 3 (7 beats -> lands on Beat 21 = Sam!)
      ['dhage', 'tete'], ['kda', 'dhete'], ['dhage', 'tete'], ['gadigana'], ['dha'], ['dha'],
      ['dha'],
    ],
  },
  {
    id: 'tihai-rupak-bedam',
    taalId: 'rupak',
    kind: 'bedam',
    names: {
      en: 'Rupak 2.5-Matra Bedam Tihai',
      kn: 'ರೂಪಕ್ ೨.೫-ಮಾತ್ರೆಯ ಬೇದಮ್ ತಿಹಾಯಿ',
      hi: 'रूपक २.५-मात्रा बेदम तिहाई',
    },
    descriptions: {
      en: '5 half-beats × 3 = 15 half-beats → 7 full matras + Sam resolution!',
      kn: '೫ ಅರ್ಧ-ಮಾತ್ರೆ × ೩ = ೧೫ → ೭ ಮಾತ್ರೆ ಪೂರ್ಣಗೊಂಡು ಸಮ್ ಮೇಲೆ ಧಾ!',
      hi: '५ अर्ध-मात्रा × ३ = १५ → सम पर सटीक समाप्ति!',
    },
    startMatra: 1,
    layaMultiplier: 2,
    cells: [
      ['tirakita', 'taka'], ['ti', 'dha'], ['dha', 'tirakita'],
      ['taka', 'ti'], ['dha', 'dha'],
      ['tirakita', 'taka'], ['ti', 'dha'],
      ['dha'],
    ],
  },
  {
    id: 'tihai-ektaal-damdar',
    taalId: 'ektaal',
    kind: 'damdar',
    names: {
      en: 'Ektaal 3-Matra Grand Damdar Tihai',
      kn: 'ಏಕ್‌ತಾಲ್ ೩-ಮಾತ್ರೆಯ ಭವ್ಯ ತಿಹಾಯಿ',
      hi: 'एकताल ३-मात्रा भव्य दमदार तिहाई',
    },
    descriptions: {
      en: '3-matra Palla × 3 + 2-matra Dam × 2 = 13 beats → Ektaal Sam!',
      kn: '೩ ಮಾತ್ರೆ ಪಲ್ಲಾ × ೩ + ೨ ಮಾತ್ರೆ ವಿರಾಮ × ೨ = ೧೩ → ಏಕ್‌ತಾಲ್ ಸಮ್ ಮೇಲೆ ಮುಕ್ತಾಯ.',
      hi: '३ मात्रा पल्ला × ३ + २ मात्रा दम × २ = १३ → एकताल सम पर समाप्ति।',
    },
    startMatra: 1,
    layaMultiplier: 1,
    cells: [
      ['dhage', 'tirakita'], ['kda', 'dhete'], ['dha'], ['avagraha'], ['avagraha'],
      ['dhage', 'tirakita'], ['kda', 'dhete'], ['dha'], ['avagraha'], ['avagraha'],
      ['dhage', 'tirakita'], ['kda', 'dhete'],
      ['dha'],
    ],
  },
  ...GURU_NOTEBOOK_TIHAIS,
];

/**
 * Expanded Traditional Repertoire:
 * - Complete 8–9 Palta progressions per flagship Kayda!
 * - Plus Peshkar, Relas, and Chakradars!
 */
export const COMPOSED_KAYDA_PRESETS: ComposedKaydaPreset[] = [
  ...BEGINNER_PRARAMBHIK_KAYDAS,
  {
    id: 'preset-delhi-dhatete-teentaal',
    taalId: 'teentaal',
    type: 'kayda',
    gharana: 'Delhi',
    syllabusLevel: 'foundation',
    defaultBpm: 88,
    titles: {
      en: 'Kayda No. 1 (Delhi) — Dha TeTe Dha TeTe Dha Dha TeTe (8 Paltas)',
      kn: 'ಕಾಯ್ದಾ ನಂ. ೧ (ದೆಹಲಿ) — ಧಾ ತೇಟೇ ಧಾ ತೇಟೇ ಧಾ ಧಾ ತೇಟೇ (೮ ಪಲ್ಟಾಗಳು)',
      hi: 'कायदा क्र. १ (दिल्ली) — धा तेटे धा तेटे धा धा तेटे (८ पलटे)',
    },
    descriptions: {
      en: 'The universal first Kayda of Hindustani Tabla — builds clean 2-finger TeTe weight, Bhari/Khali symmetry, and 8 classical Paltas.',
      kn: 'ಹಿಂದೂಸ್ತಾನಿ ತಬಲಾ ಕಲಿಕೆಯ ಮೊತ್ತಮೊದಲ ಪ್ರಸಿದ್ಧ ಕಾಯ್ದಾ — ತೇಟೇ ಸ್ಪಷ್ಟತೆ ಮತ್ತು ೮ ಹಂತದ ಪಲ್ಟಾಗಳೊಂದಿಗೆ.',
      hi: 'हिंदुस्तानी तबला शिक्षा का प्रथम मूलभूत कायदा — तेटे का निकास और ८ क्रमिक पलटे।',
    },
    kaydaSection: {
      id: 'k-dhatete-theme',
      role: 'kayda',
      title: 'Kayda Theme (Bhari & Khali)',
      layaMultiplier: 2,
      cells: [
        ['dha', 'tete'], ['dha', 'tete'], ['dha', 'dha'], ['tete', 'dha'],
        ['dha', 'tete'], ['dhage', 'tete'], ['tun', 'na'], ['ki', 'na'],
        ['ta', 'tete'], ['ta', 'tete'], ['ta', 'ta'], ['tete', 'ta'],
        ['dha', 'tete'], ['dhage', 'tete'], ['dhin', 'na'], ['ge', 'na'],
      ],
    },
    paltas: [
      {
        id: 'k-dhatete-p1',
        role: 'palta',
        title: 'Palta 1 — Opening Dha-TeTe Chain',
        layaMultiplier: 2,
        cells: [
          ['dha', 'tete'], ['dha', 'tete'], ['dha', 'tete'], ['dha', 'tete'],
          ['dha', 'dha'], ['dhage', 'tete'], ['tun', 'na'], ['ki', 'na'],
          ['ta', 'tete'], ['ta', 'tete'], ['ta', 'tete'], ['ta', 'tete'],
          ['dha', 'dha'], ['dhage', 'tete'], ['dhin', 'na'], ['ge', 'na'],
        ],
      },
      {
        id: 'k-dhatete-p2',
        role: 'palta',
        title: 'Palta 2 — Dha-Dha TeTe Bal',
        layaMultiplier: 2,
        cells: [
          ['dha', 'dha'], ['tete', 'dha'], ['dha', 'dha'], ['tete', 'dha'],
          ['dha', 'tete'], ['dhage', 'tete'], ['tun', 'na'], ['ki', 'na'],
          ['ta', 'ta'], ['tete', 'ta'], ['ta', 'ta'], ['tete', 'ta'],
          ['dha', 'tete'], ['dhage', 'tete'], ['dhin', 'na'], ['ge', 'na'],
        ],
      },
      {
        id: 'k-dhatete-p3',
        role: 'palta',
        title: 'Palta 3 — Extended TeTe-TeTe Weave',
        layaMultiplier: 2,
        cells: [
          ['dha', 'tete'], ['tete', 'dha'], ['tete', 'dha'], ['dha', 'tete'],
          ['dha', 'tete'], ['dhage', 'tete'], ['tun', 'na'], ['ki', 'na'],
          ['ta', 'tete'], ['tete', 'ta'], ['tete', 'ta'], ['ta', 'tete'],
          ['dha', 'tete'], ['dhage', 'tete'], ['dhin', 'na'], ['ge', 'na'],
        ],
      },
      {
        id: 'k-dhatete-p4',
        role: 'palta',
        title: 'Palta 4 — DhaGe TeTe Rolling Expansion',
        layaMultiplier: 2,
        cells: [
          ['dhage', 'tete'], ['dhage', 'tete'], ['dha', 'dha'], ['tete', 'dha'],
          ['dha', 'tete'], ['dhage', 'tete'], ['tun', 'na'], ['ki', 'na'],
          ['take', 'tete'], ['take', 'tete'], ['ta', 'ta'], ['tete', 'ta'],
          ['dha', 'tete'], ['dhage', 'tete'], ['dhin', 'na'], ['ge', 'na'],
        ],
      },
      {
        id: 'k-dhatete-p5',
        role: 'palta',
        title: 'Palta 5 — Avagraha Vajan (Rest Syncopation)',
        layaMultiplier: 2,
        cells: [
          ['dha', 'avagraha'], ['dha', 'tete'], ['dha', 'avagraha'], ['dha', 'tete'],
          ['dha', 'dha'], ['dhage', 'tete'], ['tun', 'na'], ['ki', 'na'],
          ['ta', 'avagraha'], ['ta', 'tete'], ['ta', 'avagraha'], ['ta', 'tete'],
          ['dha', 'dha'], ['dhage', 'tete'], ['dhin', 'na'], ['ge', 'na'],
        ],
      },
      {
        id: 'k-dhatete-p6',
        role: 'palta',
        title: 'Palta 6 — Inverted Pech (TeTe-Dha Lead)',
        layaMultiplier: 2,
        cells: [
          ['tete', 'dha'], ['tete', 'dha'], ['dha', 'tete'], ['dha', 'tete'],
          ['dha', 'dha'], ['dhage', 'tete'], ['tun', 'na'], ['ki', 'na'],
          ['tete', 'ta'], ['tete', 'ta'], ['ta', 'tete'], ['ta', 'tete'],
          ['dha', 'dha'], ['dhage', 'tete'], ['dhin', 'na'], ['ge', 'na'],
        ],
      },
      {
        id: 'k-dhatete-p7',
        role: 'palta',
        title: 'Palta 7 — 3+3+2 Cross-Rhythm Grouping',
        layaMultiplier: 2,
        cells: [
          ['dha', 'tete'], ['dha', 'dha'], ['tete', 'dha'],
          ['dha', 'tete'], ['dha', 'dha'], ['tete', 'dha'],
          ['tun', 'na'], ['ki', 'na'],
          ['ta', 'tete'], ['ta', 'ta'], ['tete', 'ta'],
          ['dha', 'tete'], ['dha', 'dha'], ['tete', 'dha'],
          ['dhin', 'na'], ['ge', 'na'],
        ],
      },
      {
        id: 'k-dhatete-p8',
        role: 'palta',
        title: 'Palta 8 — Triple Dha-Dha-Dha Climax',
        layaMultiplier: 2,
        cells: [
          ['dha', 'dha'], ['dha', 'tete'], ['dha', 'dha'], ['dha', 'tete'],
          ['dha', 'tete'], ['dhage', 'tete'], ['tun', 'na'], ['ki', 'na'],
          ['ta', 'ta'], ['ta', 'tete'], ['ta', 'ta'], ['ta', 'tete'],
          ['dha', 'tete'], ['dhage', 'tete'], ['dhin', 'na'], ['ge', 'na'],
        ],
      },
    ],
    tihaiSection: {
      id: 'k-dhatete-tihai',
      role: 'tihai',
      title: 'Closing Damdar Tihai (5m × 3 + 1m × 2 → Sam)',
      layaMultiplier: 2,
      cells: [
        ['dha', 'tete'], ['dha', 'tete'], ['dha', 'dha'], ['tete', 'dha'], ['dha', 'avagraha'],
        ['avagraha'],
        ['dha', 'tete'], ['dha', 'tete'], ['dha', 'dha'], ['tete', 'dha'], ['dha', 'avagraha'],
        ['avagraha'],
        ['dha', 'tete'], ['dha', 'tete'], ['dha', 'dha'], ['tete', 'dha'],
        ['dha'],
      ],
    },
  },
  {
    id: 'preset-delhi-dhatidha-teentaal',
    taalId: 'teentaal',
    type: 'kayda',
    gharana: 'Delhi',
    syllabusLevel: 'foundation',
    defaultBpm: 90,
    titles: {
      en: 'Foundational "Dha Ti Dha" Kayda — Dha-Ti Dha-S Dha-Ti Dha-Ge Tun-Na (8 Paltas)',
      kn: 'ಮೂಲ "ಧಾ ತಿ ಧಾ" ಕಾಯ್ದಾ — ಧಾತಿ ಧಾS ಧಾತಿ ಧಾಗೆ ತುನ್ನಾ (೮ ಪಲ್ಟಾಗಳು)',
      hi: 'मूलभूत "धा ति धा" कायदा — धाति धाऽ धाति धागे तुन्ना (८ पलटे)',
    },
    descriptions: {
      en: 'Classic poised "Dha Ti Dha" Delhi Kayda — teaches Vajan (weight of rest), singing Chanti, and crystal-clear Paltas.',
      kn: 'ಅತ್ಯಂತ ಜನಪ್ರಿಯವಾದ "ಧಾ ತಿ ಧಾ" ಕಾಯ್ದಾ — ವಿರಾಮದ ವಜನ್, ಚಾಂಟಿ ನಾದ ಮತ್ತು ೮ ಸುಂದರ ಪಲ್ಟಾಗಳ ಅಭ್ಯಾಸ.',
      hi: 'प्रसिद्ध "धा ति धा" दिल्ली कायदा — ठहराव का वज़न, चाँटी की गूँज और ८ सुंदर पलटे।',
    },
    kaydaSection: {
      id: 'k-dhatidha-theme',
      role: 'kayda',
      title: 'Kayda Theme ("Dha Ti Dha")',
      layaMultiplier: 2,
      cells: [
        ['dha', 'ti'], ['dha', 'avagraha'], ['dha', 'ti'], ['dha', 'avagraha'],
        ['dha', 'ti'], ['dha', 'ge'], ['tun', 'na'], ['ki', 'na'],
        ['ta', 'ti'], ['ta', 'avagraha'], ['ta', 'ti'], ['ta', 'avagraha'],
        ['dha', 'ti'], ['dha', 'ge'], ['dhin', 'na'], ['ge', 'na'],
      ],
    },
    paltas: [
      {
        id: 'k-dhatidha-p1',
        role: 'palta',
        title: 'Palta 1 — Unbroken Dha-Ti Dha-Ti Flow',
        layaMultiplier: 2,
        cells: [
          ['dha', 'ti'], ['dha', 'ti'], ['dha', 'ti'], ['dha', 'avagraha'],
          ['dha', 'ti'], ['dha', 'ge'], ['tun', 'na'], ['ki', 'na'],
          ['ta', 'ti'], ['ta', 'ti'], ['ta', 'ti'], ['ta', 'avagraha'],
          ['dha', 'ti'], ['dha', 'ge'], ['dhin', 'na'], ['ge', 'na'],
        ],
      },
      {
        id: 'k-dhatidha-p2',
        role: 'palta',
        title: 'Palta 2 — Double Dha Accent (Dha-Ti Dha-Dha)',
        layaMultiplier: 2,
        cells: [
          ['dha', 'ti'], ['dha', 'dha'], ['dha', 'ti'], ['dha', 'dha'],
          ['dha', 'ti'], ['dha', 'ge'], ['tun', 'na'], ['ki', 'na'],
          ['ta', 'ti'], ['ta', 'ta'], ['ta', 'ti'], ['ta', 'ta'],
          ['dha', 'ti'], ['dha', 'ge'], ['dhin', 'na'], ['ge', 'na'],
        ],
      },
      {
        id: 'k-dhatidha-p3',
        role: 'palta',
        title: 'Palta 3 — Dha-Ge Singing Weave',
        layaMultiplier: 2,
        cells: [
          ['dha', 'ti'], ['dha', 'ge'], ['dha', 'ti'], ['dha', 'ge'],
          ['dha', 'ti'], ['dha', 'avagraha'], ['tun', 'na'], ['ki', 'na'],
          ['ta', 'ti'], ['ta', 'ke'], ['ta', 'ti'], ['ta', 'ke'],
          ['dha', 'ti'], ['dha', 'avagraha'], ['dhin', 'na'], ['ge', 'na'],
        ],
      },
      {
        id: 'k-dhatidha-p4',
        role: 'palta',
        title: 'Palta 4 — Syncopated Off-Beat Pickup (S-Dha Ti-Dha)',
        layaMultiplier: 2,
        cells: [
          ['dha', 'avagraha'], ['ti', 'dha'], ['dha', 'avagraha'], ['ti', 'dha'],
          ['dha', 'ti'], ['dha', 'ge'], ['tun', 'na'], ['ki', 'na'],
          ['ta', 'avagraha'], ['ti', 'ta'], ['ta', 'avagraha'], ['ti', 'ta'],
          ['dha', 'ti'], ['dha', 'ge'], ['dhin', 'na'], ['ge', 'na'],
        ],
      },
      {
        id: 'k-dhatidha-p5',
        role: 'palta',
        title: 'Palta 5 — Ti-Dha Cascading Chain',
        layaMultiplier: 2,
        cells: [
          ['dha', 'ti'], ['dha', 'ti'], ['dha', 'ge'], ['dha', 'ti'],
          ['dha', 'avagraha'], ['dha', 'ge'], ['tun', 'na'], ['ki', 'na'],
          ['ta', 'ti'], ['ta', 'ti'], ['ta', 'ke'], ['ta', 'ti'],
          ['dha', 'avagraha'], ['dha', 'ge'], ['dhin', 'na'], ['ge', 'na'],
        ],
      },
      {
        id: 'k-dhatidha-p6',
        role: 'palta',
        title: 'Palta 6 — Triple Dha-Ge Gumak Swell',
        layaMultiplier: 2,
        cells: [
          ['dha', 'ge'], ['dha', 'ge'], ['dha', 'ti'], ['dha', 'avagraha'],
          ['dha', 'ti'], ['dha', 'ge'], ['tun', 'na'], ['ki', 'na'],
          ['ta', 'ke'], ['ta', 'ke'], ['ta', 'ti'], ['ta', 'avagraha'],
          ['dha', 'ti'], ['dha', 'ge'], ['dhin', 'na'], ['ge', 'na'],
        ],
      },
      {
        id: 'k-dhatidha-p7',
        role: 'palta',
        title: 'Palta 7 — 3+3+2 Tisra Accent Grouping',
        layaMultiplier: 2,
        cells: [
          ['dha', 'ti'], ['dha', 'ge'], ['dha', 'avagraha'],
          ['dha', 'ti'], ['dha', 'ge'], ['dha', 'avagraha'],
          ['tun', 'na'], ['ki', 'na'],
          ['ta', 'ti'], ['ta', 'ke'], ['ta', 'avagraha'],
          ['dha', 'ti'], ['dha', 'ge'], ['dha', 'avagraha'],
          ['dhin', 'na'], ['ge', 'na'],
        ],
      },
      {
        id: 'k-dhatidha-p8',
        role: 'palta',
        title: 'Palta 8 — Climactic Dha-Dha Finale before Tihai',
        layaMultiplier: 2,
        cells: [
          ['dha', 'dha'], ['ti', 'dha'], ['dha', 'dha'], ['ti', 'dha'],
          ['dha', 'ti'], ['dha', 'ge'], ['tun', 'na'], ['ki', 'na'],
          ['ta', 'ta'], ['ti', 'ta'], ['ta', 'ta'], ['ti', 'ta'],
          ['dha', 'ti'], ['dha', 'ge'], ['dhin', 'na'], ['ge', 'na'],
        ],
      },
    ],
    tihaiSection: {
      id: 'k-dhatidha-tihai',
      role: 'tihai',
      title: 'Closing Tihai ("Dha Ti Dha" × 3 → Sam)',
      layaMultiplier: 2,
      cells: [
        ['dha', 'ti'], ['dha', 'avagraha'], ['dha', 'ti'], ['dha', 'ge'], ['dha', 'avagraha'],
        ['avagraha'],
        ['dha', 'ti'], ['dha', 'avagraha'], ['dha', 'ti'], ['dha', 'ge'], ['dha', 'avagraha'],
        ['avagraha'],
        ['dha', 'ti'], ['dha', 'avagraha'], ['dha', 'ti'], ['dha', 'ge'],
        ['dha'],
      ],
    },
  },
  {
    id: 'preset-farrukhabad-dhatidhagena-teentaal',
    taalId: 'teentaal',
    type: 'kayda',
    gharana: 'Farrukhabad',
    syllabusLevel: 'intermediate',
    defaultBpm: 94,
    titles: {
      en: 'Concert Kayda — Dha Ti Dha Ge Na Dha TiRaKiTa (8 Paltas + Tihai)',
      kn: 'ಸಭಾ ಕಾಯ್ದಾ — ಧಾ ತಿ ಧಾ ಗೆ ನಾ ಧಾ ತಿರಕಿಟ (೮ ಪಲ್ಟಾಗಳು + ತಿಹಾಯಿ)',
      hi: 'सभा कायदा — धा ति धा गे ना धा तिरकिट (८ पलटे + तिहाई)',
    },
    descriptions: {
      en: 'Beloved concert-hall Kayda combining Chanti sweetness (Na-Dha) with crisp TiRaKiTa speed across 8 Paltas.',
      kn: 'ಚಾಂಟಿ ನಾದ (ನಾ-ಧಾ) ಮತ್ತು ತಿರಕಿಟ ವೇಗವನ್ನು ಬೆಸೆಯುವ ಅತಿ ಪ್ರಸಿದ್ಧ ಕಛೇರಿ ಕಾಯ್ದಾ.',
      hi: 'चाँटी की मिठास (ना-धा) और तिरकिट की तैयारी का संगम — ८ पलटों सहित।',
    },
    kaydaSection: {
      id: 'k-dtdgn-theme',
      role: 'kayda',
      title: 'Kayda Theme',
      layaMultiplier: 2,
      cells: [
        ['dha', 'ti'], ['dha', 'ge'], ['na', 'dha'], ['tirakita'],
        ['dha', 'ti'], ['dha', 'ge'], ['tun', 'na'], ['ki', 'na'],
        ['ta', 'ti'], ['ta', 'ke'], ['na', 'ta'], ['tirakita'],
        ['dha', 'ti'], ['dha', 'ge'], ['dhin', 'na'], ['ge', 'na'],
      ],
    },
    paltas: [
      {
        id: 'k-dtdgn-p1',
        role: 'palta',
        title: 'Palta 1 — Na-Dha TiRaKiTa Doubling',
        layaMultiplier: 2,
        cells: [
          ['na', 'dha'], ['tirakita'], ['na', 'dha'], ['tirakita'],
          ['dha', 'ti'], ['dha', 'ge'], ['tun', 'na'], ['ki', 'na'],
          ['na', 'ta'], ['tirakita'], ['na', 'ta'], ['tirakita'],
          ['dha', 'ti'], ['dha', 'ge'], ['dhin', 'na'], ['ge', 'na'],
        ],
      },
      {
        id: 'k-dtdgn-p2',
        role: 'palta',
        title: 'Palta 2 — Dha-Ti Dha-Ge Expansion',
        layaMultiplier: 2,
        cells: [
          ['dha', 'ti'], ['dha', 'ge'], ['dha', 'ti'], ['dha', 'ge'],
          ['na', 'dha'], ['tirakita'], ['tun', 'na'], ['ki', 'na'],
          ['ta', 'ti'], ['ta', 'ke'], ['ta', 'ti'], ['ta', 'ke'],
          ['na', 'dha'], ['tirakita'], ['dhin', 'na'], ['ge', 'na'],
        ],
      },
      {
        id: 'k-dtdgn-p3',
        role: 'palta',
        title: 'Palta 3 — Triple TiRaKiTa Burst',
        layaMultiplier: 2,
        cells: [
          ['dha', 'tirakita'], ['dha', 'tirakita'], ['na', 'dha'], ['tirakita'],
          ['dha', 'ti'], ['dha', 'ge'], ['tun', 'na'], ['ki', 'na'],
          ['ta', 'tirakita'], ['ta', 'tirakita'], ['na', 'ta'], ['tirakita'],
          ['dha', 'ti'], ['dha', 'ge'], ['dhin', 'na'], ['ge', 'na'],
        ],
      },
      {
        id: 'k-dtdgn-p4',
        role: 'palta',
        title: 'Palta 4 — Singing Ge-Na-Dha Arch',
        layaMultiplier: 2,
        cells: [
          ['dha', 'ge'], ['na', 'dha'], ['dha', 'ge'], ['na', 'dha'],
          ['tirakita', 'dha'], ['dhage', 'tete'], ['tun', 'na'], ['ki', 'na'],
          ['ta', 'ke'], ['na', 'ta'], ['ta', 'ke'], ['na', 'ta'],
          ['tirakita', 'dha'], ['dhage', 'tete'], ['dhin', 'na'], ['ge', 'na'],
        ],
      },
      {
        id: 'k-dtdgn-p5',
        role: 'palta',
        title: 'Palta 5 — Avagraha Vajan Pause',
        layaMultiplier: 2,
        cells: [
          ['dha', 'avagraha'], ['na', 'dha'], ['tirakita'], ['dha', 'avagraha'],
          ['na', 'dha'], ['tirakita'], ['tun', 'na'], ['ki', 'na'],
          ['ta', 'avagraha'], ['na', 'ta'], ['tirakita'], ['ta', 'avagraha'],
          ['na', 'dha'], ['tirakita'], ['dhin', 'na'], ['ge', 'na'],
        ],
      },
      {
        id: 'k-dtdgn-p6',
        role: 'palta',
        title: 'Palta 6 — Inverted Pech (TiRaKiTa-Dha-Ti)',
        layaMultiplier: 2,
        cells: [
          ['tirakita'], ['dha', 'ti'], ['dha', 'ge'], ['na', 'dha'],
          ['tirakita'], ['dha', 'ge'], ['tun', 'na'], ['ki', 'na'],
          ['tirakita'], ['ta', 'ti'], ['ta', 'ke'], ['na', 'ta'],
          ['tirakita'], ['dha', 'ge'], ['dhin', 'na'], ['ge', 'na'],
        ],
      },
      {
        id: 'k-dtdgn-p7',
        role: 'palta',
        title: 'Palta 7 — 3+3+2 Sawai Grouping',
        layaMultiplier: 2,
        cells: [
          ['dha', 'ti'], ['na', 'dha'], ['tirakita'],
          ['dha', 'ti'], ['na', 'dha'], ['tirakita'],
          ['tun', 'na'], ['ki', 'na'],
          ['ta', 'ti'], ['na', 'ta'], ['tirakita'],
          ['dha', 'ti'], ['na', 'dha'], ['tirakita'],
          ['dhin', 'na'], ['ge', 'na'],
        ],
      },
      {
        id: 'k-dtdgn-p8',
        role: 'palta',
        title: 'Palta 8 — Rapid Concert Climax',
        layaMultiplier: 2,
        cells: [
          ['na', 'dha'], ['tirakita'], ['dha', 'tirakita'], ['na', 'dha'],
          ['tirakita'], ['dha', 'ge'], ['tun', 'na'], ['ki', 'na'],
          ['na', 'ta'], ['tirakita'], ['ta', 'tirakita'], ['na', 'ta'],
          ['tirakita'], ['dha', 'ge'], ['dhin', 'na'], ['ge', 'na'],
        ],
      },
    ],
    tihaiSection: {
      id: 'k-dtdgn-tihai',
      role: 'tihai',
      title: 'Closing Tihai (5m × 3 + 1m × 2 → Sam)',
      layaMultiplier: 2,
      cells: [
        ['dha', 'ti'], ['dha', 'ge'], ['na', 'dha'], ['tirakita'], ['dha', 'avagraha'],
        ['avagraha'],
        ['dha', 'ti'], ['dha', 'ge'], ['na', 'dha'], ['tirakita'], ['dha', 'avagraha'],
        ['avagraha'],
        ['dha', 'ti'], ['dha', 'ge'], ['na', 'dha'], ['tirakita'],
        ['dha'],
      ],
    },
  },
  {
    id: 'preset-ajrada-gheghetete-teentaal',
    taalId: 'teentaal',
    type: 'kayda',
    gharana: 'Ajrada',
    syllabusLevel: 'intermediate',
    defaultBpm: 86,
    titles: {
      en: 'Ajrada Gharana — DhaGe TeTe GheGhe TeTe Bayan-Weave Kayda (8 Paltas)',
      kn: 'ಅಜ್ರಾಡಾ ಘರಾನಾ — ಧಾಗೆ ತೇಟೇ ಘೇಘೇ ತೇಟೇ ಕಾಯ್ದಾ (೮ ಪಲ್ಟಾಗಳು)',
      hi: 'अजराड़ा घराना — धागे तेटे घेघे तेटे बायाँ कायदा (८ पलटे)',
    },
    descriptions: {
      en: 'Signature Ajrada intricate left-hand Ghe-Ghe gumak woven with crisp TeTe across 8 sinuous Paltas.',
      kn: 'ಎಡಗೈ ಬಾಯನ್ ಘೇ-ಘೇ ಗುಮಕ್ ಮತ್ತು ತೇಟೇ ಬೆಣೆಯುವ ಅಜ್ರಾಡಾ ಘರಾನಾದ ವೈಶಿಷ್ಟ್ಯಪೂರ್ಣ ಕಾಯ್ದಾ.',
      hi: 'अजराड़ा घराने की विशिष्ट बायाँ घे-घे गुमक व तेटे की बुनावट — ८ पलटों सहित।',
    },
    kaydaSection: {
      id: 'k-ajrada-theme',
      role: 'kayda',
      title: 'Ajrada Kayda Theme',
      layaMultiplier: 2,
      cells: [
        ['dhage', 'tete'], ['gheghe', 'tete'], ['dhage', 'tete'], ['dhage', 'dhinna'],
        ['gheghe', 'tete'], ['dhage', 'tete'], ['tun', 'na'], ['kena', 'tete'],
        ['take', 'tete'], ['keke', 'tete'], ['take', 'tete'], ['dhage', 'tinna'],
        ['gheghe', 'tete'], ['dhage', 'tete'], ['dhin', 'na'], ['gena', 'tete'],
      ],
    },
    paltas: [
      {
        id: 'k-ajrada-p1',
        role: 'palta',
        title: 'Palta 1 — Double GheGhe-TeTe Gumak',
        layaMultiplier: 2,
        cells: [
          ['gheghe', 'tete'], ['gheghe', 'tete'], ['dhage', 'tete'], ['dhage', 'dhinna'],
          ['gheghe', 'tete'], ['dhage', 'tete'], ['tun', 'na'], ['kena', 'tete'],
          ['keke', 'tete'], ['keke', 'tete'], ['take', 'tete'], ['dhage', 'tinna'],
          ['gheghe', 'tete'], ['dhage', 'tete'], ['dhin', 'na'], ['gena', 'tete'],
        ],
      },
      {
        id: 'k-ajrada-p2',
        role: 'palta',
        title: 'Palta 2 — Triple Bayan Wave',
        layaMultiplier: 2,
        cells: [
          ['dhage', 'tete'], ['gheghe', 'tete'], ['gheghe', 'tete'], ['dhage', 'tete'],
          ['dhage', 'dhinna'], ['dhage', 'tete'], ['tun', 'na'], ['kena', 'tete'],
          ['take', 'tete'], ['keke', 'tete'], ['keke', 'tete'], ['take', 'tete'],
          ['dhage', 'dhinna'], ['dhage', 'tete'], ['dhin', 'na'], ['gena', 'tete'],
        ],
      },
      {
        id: 'k-ajrada-p3',
        role: 'palta',
        title: 'Palta 3 — DhinNa GeNa Dialogue',
        layaMultiplier: 2,
        cells: [
          ['dhage', 'dhinna'], ['gena', 'tete'], ['dhage', 'dhinna'], ['gena', 'tete'],
          ['gheghe', 'tete'], ['dhage', 'tete'], ['tun', 'na'], ['kena', 'tete'],
          ['take', 'tinna'], ['kena', 'tete'], ['take', 'tinna'], ['kena', 'tete'],
          ['gheghe', 'tete'], ['dhage', 'tete'], ['dhin', 'na'], ['gena', 'tete'],
        ],
      },
      {
        id: 'k-ajrada-p4',
        role: 'palta',
        title: 'Palta 4 — Syncopated Vajan Rest',
        layaMultiplier: 2,
        cells: [
          ['dha', 'avagraha'], ['gheghe', 'tete'], ['dha', 'avagraha'], ['gheghe', 'tete'],
          ['dhage', 'tete'], ['dhage', 'dhinna'], ['tun', 'na'], ['kena', 'tete'],
          ['ta', 'avagraha'], ['keke', 'tete'], ['ta', 'avagraha'], ['keke', 'tete'],
          ['dhage', 'tete'], ['dhage', 'dhinna'], ['dhin', 'na'], ['gena', 'tete'],
        ],
      },
      {
        id: 'k-ajrada-p5',
        role: 'palta',
        title: 'Palta 5 — Continuous Rolling Weave',
        layaMultiplier: 2,
        cells: [
          ['dhage', 'tete'], ['dhage', 'tete'], ['gheghe', 'tete'], ['dhage', 'tete'],
          ['gheghe', 'tete'], ['dhage', 'tete'], ['tun', 'na'], ['kena', 'tete'],
          ['take', 'tete'], ['take', 'tete'], ['keke', 'tete'], ['take', 'tete'],
          ['gheghe', 'tete'], ['dhage', 'tete'], ['dhin', 'na'], ['gena', 'tete'],
        ],
      },
      {
        id: 'k-ajrada-p6',
        role: 'palta',
        title: 'Palta 6 — Inverted Pech (TeTe-GheGhe)',
        layaMultiplier: 2,
        cells: [
          ['tete', 'gheghe'], ['tete', 'dhage'], ['tete', 'gheghe'], ['dhage', 'dhinna'],
          ['gheghe', 'tete'], ['dhage', 'tete'], ['tun', 'na'], ['kena', 'tete'],
          ['tete', 'keke'], ['tete', 'take'], ['tete', 'keke'], ['dhage', 'tinna'],
          ['gheghe', 'tete'], ['dhage', 'tete'], ['dhin', 'na'], ['gena', 'tete'],
        ],
      },
      {
        id: 'k-ajrada-p7',
        role: 'palta',
        title: 'Palta 7 — Ajrada Aadhaar Cross-Accent (3+3+2)',
        layaMultiplier: 2,
        cells: [
          ['dhage', 'tete'], ['gheghe', 'tete'], ['dhin', 'na'],
          ['dhage', 'tete'], ['gheghe', 'tete'], ['dhin', 'na'],
          ['tun', 'na'], ['kena', 'tete'],
          ['take', 'tete'], ['keke', 'tete'], ['tin', 'na'],
          ['dhage', 'tete'], ['gheghe', 'tete'], ['dhin', 'na'],
          ['dhin', 'na'], ['gena', 'tete'],
        ],
      },
      {
        id: 'k-ajrada-p8',
        role: 'palta',
        title: 'Palta 8 — Finale Dha-Cluster before Tihai',
        layaMultiplier: 2,
        cells: [
          ['dha', 'dha'], ['gheghe', 'tete'], ['dha', 'dha'], ['gheghe', 'tete'],
          ['dhage', 'tete'], ['dhage', 'tete'], ['tun', 'na'], ['kena', 'tete'],
          ['ta', 'ta'], ['keke', 'tete'], ['ta', 'ta'], ['keke', 'tete'],
          ['dhage', 'tete'], ['dhage', 'tete'], ['dhin', 'na'], ['gena', 'tete'],
        ],
      },
    ],
    tihaiSection: {
      id: 'k-ajrada-tihai',
      role: 'tihai',
      title: 'Ajrada Damdar Tihai (5m × 3 + 1m × 2 → Sam)',
      layaMultiplier: 2,
      cells: [
        ['dhage', 'tete'], ['gheghe', 'tete'], ['dhage', 'dhinna'], ['gena', 'dha'], ['dha', 'avagraha'],
        ['avagraha'],
        ['dhage', 'tete'], ['gheghe', 'tete'], ['dhage', 'dhinna'], ['gena', 'dha'], ['dha', 'avagraha'],
        ['avagraha'],
        ['dhage', 'tete'], ['gheghe', 'tete'], ['dhage', 'dhinna'], ['gena', 'dha'],
        ['dha'],
      ],
    },
  },
  {
    id: 'preset-tisra-kayda-teentaal',
    taalId: 'teentaal',
    type: 'kayda',
    gharana: 'Delhi',
    syllabusLevel: 'intermediate',
    defaultBpm: 80,
    titles: {
      en: 'Tisra-Jati Kayda in Teentaal — Dha-Ti-Ta Dha-Ge-Na (3 Bols/Beat · 8 Paltas)',
      kn: 'ತಿಸ್ರ ಜಾತಿ ತೀನ್‌ತಾಲ್ ಕಾಯ್ದಾ — ಧಾ-ತಿ-ಟ ಧಾ-ಗೆ-ನಾ (ಪ್ರತಿ ಮಾತ್ರೆಗೆ ೩ ಬೋಲ್ · ೮ ಪಲ್ಟಾಗಳು)',
      hi: 'तिस्र जाति तीनताल कायदा — धा-ति-ट धा-गे-ना (३ बोल/मात्रा · ८ पलटे)',
    },
    descriptions: {
      en: 'Triplet (Tigun / Tisra Gati) Kayda in 16-matra Teentaal — essential training for effortless 3-against-4 command.',
      kn: 'ತೀನ್‌ತಾಲ್‌ನಲ್ಲಿ ಪ್ರತಿ ಮಾತ್ರೆಗೆ ೩ ಅಕ್ಷರಗಳ ತಿಸ್ರ ಗತಿ ಕಾಯ್ದಾ — ಲಯಕಾರಿ ಹಿಡಿತಕ್ಕೆ ಅತ್ಯುತ್ತಮ ಅಭ್ಯಾಸ.',
      hi: 'तीनताल में प्रति मात्रा ३ बोलों का तिस्र जाति कायदा — लयकारी साधना हेतु अनिवार्य।',
    },
    kaydaSection: {
      id: 'k-tisra-theme',
      role: 'kayda',
      title: 'Tisra Kayda Theme (3 Bols per Matra)',
      layaMultiplier: 3,
      cells: [
        ['dha', 'ti', 'tta'], ['dha', 'ge', 'na'], ['dha', 'ti', 'tta'], ['dha', 'dha', 'ti'],
        ['dha', 'ge', 'na'], ['dha', 'ti', 'tta'], ['tun', 'na', 'ki'], ['na', 'ti', 'tta'],
        ['ta', 'ti', 'tta'], ['ta', 'ke', 'na'], ['ta', 'ti', 'tta'], ['ta', 'ta', 'ti'],
        ['dha', 'ge', 'na'], ['dha', 'ti', 'tta'], ['dhin', 'na', 'ge'], ['na', 'ti', 'tta'],
      ],
    },
    paltas: [
      {
        id: 'k-tisra-p1',
        role: 'palta',
        title: 'Palta 1 — Dha-Ti-Ṭa Triplet Stream',
        layaMultiplier: 3,
        cells: [
          ['dha', 'ti', 'tta'], ['dha', 'ti', 'tta'], ['dha', 'ti', 'tta'], ['dha', 'ge', 'na'],
          ['dha', 'ti', 'tta'], ['dha', 'ge', 'na'], ['tun', 'na', 'ki'], ['na', 'ti', 'tta'],
          ['ta', 'ti', 'tta'], ['ta', 'ti', 'tta'], ['ta', 'ti', 'tta'], ['ta', 'ke', 'na'],
          ['dha', 'ti', 'tta'], ['dha', 'ge', 'na'], ['dhin', 'na', 'ge'], ['na', 'ti', 'tta'],
        ],
      },
      {
        id: 'k-tisra-p2',
        role: 'palta',
        title: 'Palta 2 — Singing Dha-Ge-Na Wave',
        layaMultiplier: 3,
        cells: [
          ['dha', 'ge', 'na'], ['dha', 'ge', 'na'], ['dha', 'ti', 'tta'], ['dha', 'ge', 'na'],
          ['dha', 'dha', 'ti'], ['dha', 'ge', 'na'], ['tun', 'na', 'ki'], ['na', 'ti', 'tta'],
          ['ta', 'ke', 'na'], ['ta', 'ke', 'na'], ['ta', 'ti', 'tta'], ['ta', 'ke', 'na'],
          ['dha', 'dha', 'ti'], ['dha', 'ge', 'na'], ['dhin', 'na', 'ge'], ['na', 'ti', 'tta'],
        ],
      },
      {
        id: 'k-tisra-p3',
        role: 'palta',
        title: 'Palta 3 — Dha-Dha-Dha Bal Accent',
        layaMultiplier: 3,
        cells: [
          ['dha', 'dha', 'dha'], ['ti', 'tta', 'dha'], ['dha', 'dha', 'dha'], ['ti', 'tta', 'dha'],
          ['dha', 'ge', 'na'], ['dha', 'ti', 'tta'], ['tun', 'na', 'ki'], ['na', 'ti', 'tta'],
          ['ta', 'ta', 'ta'], ['ti', 'tta', 'ta'], ['ta', 'ta', 'ta'], ['ti', 'tta', 'ta'],
          ['dha', 'ge', 'na'], ['dha', 'ti', 'tta'], ['dhin', 'na', 'ge'], ['na', 'ti', 'tta'],
        ],
      },
      {
        id: 'k-tisra-p4',
        role: 'palta',
        title: 'Palta 4 — Tisra Avagraha Vajan',
        layaMultiplier: 3,
        cells: [
          ['dha', 'avagraha', 'dha'], ['ti', 'tta', 'dha'], ['dha', 'avagraha', 'dha'], ['ti', 'tta', 'dha'],
          ['dha', 'ge', 'na'], ['dha', 'ti', 'tta'], ['tun', 'na', 'ki'], ['na', 'ti', 'tta'],
          ['ta', 'avagraha', 'ta'], ['ti', 'tta', 'ta'], ['ta', 'avagraha', 'ta'], ['ti', 'tta', 'ta'],
          ['dha', 'ge', 'na'], ['dha', 'ti', 'tta'], ['dhin', 'na', 'ge'], ['na', 'ti', 'tta'],
        ],
      },
      {
        id: 'k-tisra-p5',
        role: 'palta',
        title: 'Palta 5 — TiRaKiTa Triplet Burst',
        layaMultiplier: 3,
        cells: [
          ['dha', 'tirakita', 'dha'], ['ti', 'tta', 'dha'], ['dha', 'tirakita', 'dha'], ['ge', 'na', 'dha'],
          ['dha', 'ti', 'tta'], ['dha', 'ge', 'na'], ['tun', 'na', 'ki'], ['na', 'ti', 'tta'],
          ['ta', 'tirakita', 'ta'], ['ti', 'tta', 'ta'], ['ta', 'tirakita', 'ta'], ['ke', 'na', 'ta'],
          ['dha', 'ti', 'tta'], ['dha', 'ge', 'na'], ['dhin', 'na', 'ge'], ['na', 'ti', 'tta'],
        ],
      },
      {
        id: 'k-tisra-p6',
        role: 'palta',
        title: 'Palta 6 — Inverted Ti-Ṭa-Dha Pech',
        layaMultiplier: 3,
        cells: [
          ['ti', 'tta', 'dha'], ['ti', 'tta', 'dha'], ['ge', 'na', 'dha'], ['ti', 'tta', 'dha'],
          ['dha', 'ge', 'na'], ['dha', 'ti', 'tta'], ['tun', 'na', 'ki'], ['na', 'ti', 'tta'],
          ['ti', 'tta', 'ta'], ['ti', 'tta', 'ta'], ['ke', 'na', 'ta'], ['ti', 'tta', 'ta'],
          ['dha', 'ge', 'na'], ['dha', 'ti', 'tta'], ['dhin', 'na', 'ge'], ['na', 'ti', 'tta'],
        ],
      },
      {
        id: 'k-tisra-p7',
        role: 'palta',
        title: 'Palta 7 — Dhin-Na-Ge Echo',
        layaMultiplier: 3,
        cells: [
          ['dhin', 'na', 'ge'], ['na', 'ti', 'tta'], ['dhin', 'na', 'ge'], ['na', 'ti', 'tta'],
          ['dha', 'ge', 'na'], ['dha', 'ti', 'tta'], ['tun', 'na', 'ki'], ['na', 'ti', 'tta'],
          ['tin', 'na', 'ke'], ['na', 'ti', 'tta'], ['tin', 'na', 'ke'], ['na', 'ti', 'tta'],
          ['dha', 'ge', 'na'], ['dha', 'ti', 'tta'], ['dhin', 'na', 'ge'], ['na', 'ti', 'tta'],
        ],
      },
      {
        id: 'k-tisra-p8',
        role: 'palta',
        title: 'Palta 8 — Tisra Finale Cascade',
        layaMultiplier: 3,
        cells: [
          ['dha', 'ti', 'tta'], ['dha', 'dha', 'dha'], ['dha', 'ti', 'tta'], ['dha', 'dha', 'dha'],
          ['dha', 'ge', 'na'], ['dha', 'ti', 'tta'], ['tun', 'na', 'ki'], ['na', 'ti', 'tta'],
          ['ta', 'ti', 'tta'], ['ta', 'ta', 'ta'], ['ta', 'ti', 'tta'], ['ta', 'ta', 'ta'],
          ['dha', 'ge', 'na'], ['dha', 'ti', 'tta'], ['dhin', 'na', 'ge'], ['na', 'ti', 'tta'],
        ],
      },
    ],
    tihaiSection: {
      id: 'k-tisra-tihai',
      role: 'tihai',
      title: 'Tisra Damdar Tihai (5m × 3 + 1m × 2 → Sam)',
      layaMultiplier: 3,
      cells: [
        ['dha', 'ti', 'tta'], ['dha', 'ge', 'na'], ['dha', 'ti', 'tta'], ['dha', 'ge', 'na'], ['dha', 'avagraha', 'avagraha'],
        ['avagraha'],
        ['dha', 'ti', 'tta'], ['dha', 'ge', 'na'], ['dha', 'ti', 'tta'], ['dha', 'ge', 'na'], ['dha', 'avagraha', 'avagraha'],
        ['avagraha'],
        ['dha', 'ti', 'tta'], ['dha', 'ge', 'na'], ['dha', 'ti', 'tta'], ['dha', 'ge', 'na'],
        ['dha'],
      ],
    },
  },
  {
    id: 'preset-benares-baant-teentaal',
    taalId: 'teentaal',
    type: 'kayda',
    gharana: 'Benares',
    syllabusLevel: 'intermediate',
    defaultBpm: 90,
    titles: {
      en: 'Benares Gharana Baant (Open-Baaj Kayda) — Dha Kda Dhin Na (8 Paltas)',
      kn: 'ಬನಾರಸ್ ಘರಾನಾ ಬಾಂಟ್ (ತೆರೆದ ಹಸ್ತದ ಕಾಯ್ದಾ) — ಧಾ ಕ್ಡ ಧಿನ್ ನಾ (೮ ಪಲ್ಟಾಗಳು)',
      hi: 'बनारस घराना बाँट (खुला बाज कायदा) — धा क्ड धिन् ना (८ पलटे)',
    },
    descriptions: {
      en: 'Resonant Purab-baaj Kayda/Baant showcasing open Dhin, Kda, and DheTe strokes across 8 dynamic variations.',
      kn: 'ಬನಾರಸ್ ಶೈಲಿಯ ತೆರೆದ ನಾದದ ಕ್ಡ, ಧೇಟೇ ಮತ್ತು ಧಿನ್ನಾ ಬೋಲ್‌ಗಳ ೮ ಭವ್ಯ ವಿನ್ಯಾಸಗಳು.',
      hi: 'बनारस के खुले बाज में क्ड, धेटे और धिन्ना की गूँज — ८ बाँट प्रकारों सहित।',
    },
    kaydaSection: {
      id: 'k-baant-theme',
      role: 'kayda',
      title: 'Baant Theme',
      layaMultiplier: 2,
      cells: [
        ['dha', 'kda'], ['dhin', 'na'], ['dhage', 'dhete'], ['dhin', 'na'],
        ['dhage', 'dhete'], ['kda', 'dhete'], ['tun', 'na'], ['kena', 'tete'],
        ['ta', 'kda'], ['tin', 'na'], ['take', 'tete'], ['tin', 'na'],
        ['dhage', 'dhete'], ['kda', 'dhete'], ['dhin', 'na'], ['gena', 'dhete'],
      ],
    },
    paltas: [
      {
        id: 'k-baant-p1',
        role: 'palta',
        title: 'Baant 1 — Double Kda-Dhin Ring',
        layaMultiplier: 2,
        cells: [
          ['dha', 'kda'], ['dhin', 'na'], ['dha', 'kda'], ['dhin', 'na'],
          ['dhage', 'dhete'], ['kda', 'dhete'], ['tun', 'na'], ['kena', 'tete'],
          ['ta', 'kda'], ['tin', 'na'], ['ta', 'kda'], ['tin', 'na'],
          ['dhage', 'dhete'], ['kda', 'dhete'], ['dhin', 'na'], ['gena', 'dhete'],
        ],
      },
      {
        id: 'k-baant-p2',
        role: 'palta',
        title: 'Baant 2 — DhaGe DheTe Rolling Surge',
        layaMultiplier: 2,
        cells: [
          ['dhage', 'dhete'], ['dhage', 'dhete'], ['kda', 'dhete'], ['dhin', 'na'],
          ['dhage', 'dhete'], ['kda', 'dhete'], ['tun', 'na'], ['kena', 'tete'],
          ['take', 'tete'], ['take', 'tete'], ['kda', 'tete'], ['tin', 'na'],
          ['dhage', 'dhete'], ['kda', 'dhete'], ['dhin', 'na'], ['gena', 'dhete'],
        ],
      },
      {
        id: 'k-baant-p3',
        role: 'palta',
        title: 'Baant 3 — Syncopated Kda-Dha Bounce',
        layaMultiplier: 2,
        cells: [
          ['kda', 'dha'], ['avagraha', 'dha'], ['kda', 'dha'], ['dhin', 'na'],
          ['dhage', 'dhete'], ['kda', 'dhete'], ['tun', 'na'], ['kena', 'tete'],
          ['kda', 'ta'], ['avagraha', 'ta'], ['kda', 'ta'], ['tin', 'na'],
          ['dhage', 'dhete'], ['kda', 'dhete'], ['dhin', 'na'], ['gena', 'dhete'],
        ],
      },
      {
        id: 'k-baant-p4',
        role: 'palta',
        title: 'Baant 4 — Open Tun-Na / Dhin-Na Call',
        layaMultiplier: 2,
        cells: [
          ['dhin', 'na'], ['gena', 'dhete'], ['dhin', 'na'], ['gena', 'dhete'],
          ['dha', 'kda'], ['dhin', 'na'], ['tun', 'na'], ['kena', 'tete'],
          ['tin', 'na'], ['kena', 'tete'], ['tin', 'na'], ['kena', 'tete'],
          ['dha', 'kda'], ['dhin', 'na'], ['dhin', 'na'], ['gena', 'dhete'],
        ],
      },
      {
        id: 'k-baant-p5',
        role: 'palta',
        title: 'Baant 5 — DheTe-DheTe Rapid Weave',
        layaMultiplier: 2,
        cells: [
          ['dhete', 'dhete'], ['dhage', 'dhete'], ['kda', 'dhete'], ['dhin', 'na'],
          ['dhage', 'dhete'], ['kda', 'dhete'], ['tun', 'na'], ['kena', 'tete'],
          ['tete', 'tete'], ['take', 'tete'], ['kda', 'tete'], ['tin', 'na'],
          ['dhage', 'dhete'], ['kda', 'dhete'], ['dhin', 'na'], ['gena', 'dhete'],
        ],
      },
      {
        id: 'k-baant-p6',
        role: 'palta',
        title: 'Baant 6 — Purab Vajan Pause',
        layaMultiplier: 2,
        cells: [
          ['dha', 'avagraha'], ['kda', 'dhete'], ['dha', 'avagraha'], ['kda', 'dhete'],
          ['dhage', 'dhete'], ['dhin', 'na'], ['tun', 'na'], ['kena', 'tete'],
          ['ta', 'avagraha'], ['kda', 'tete'], ['ta', 'avagraha'], ['kda', 'tete'],
          ['dhage', 'dhete'], ['dhin', 'na'], ['dhin', 'na'], ['gena', 'dhete'],
        ],
      },
      {
        id: 'k-baant-p7',
        role: 'palta',
        title: 'Baant 7 — 3+3+2 Chhand Shift',
        layaMultiplier: 2,
        cells: [
          ['dha', 'kda'], ['dhage', 'dhete'], ['dhin', 'na'],
          ['dha', 'kda'], ['dhage', 'dhete'], ['dhin', 'na'],
          ['tun', 'na'], ['kena', 'tete'],
          ['ta', 'kda'], ['take', 'tete'], ['tin', 'na'],
          ['dha', 'kda'], ['dhage', 'dhete'], ['dhin', 'na'],
          ['dhin', 'na'], ['gena', 'dhete'],
        ],
      },
      {
        id: 'k-baant-p8',
        role: 'palta',
        title: 'Baant 8 — Thunderous Kda-Dha Climax',
        layaMultiplier: 2,
        cells: [
          ['kda', 'dha'], ['kda', 'dha'], ['dhage', 'dhete'], ['dhin', 'na'],
          ['kda', 'dha'], ['dhage', 'dhete'], ['tun', 'na'], ['kena', 'tete'],
          ['kda', 'ta'], ['kda', 'ta'], ['take', 'tete'], ['tin', 'na'],
          ['kda', 'dha'], ['dhage', 'dhete'], ['dhin', 'na'], ['gena', 'dhete'],
        ],
      },
    ],
    tihaiSection: {
      id: 'k-baant-tihai',
      role: 'tihai',
      title: 'Benares Baant Tihai (5m × 3 + 1m × 2 → Sam)',
      layaMultiplier: 2,
      cells: [
        ['dhage', 'dhete'], ['kda', 'dhete'], ['dhin', 'na'], ['kda', 'dha'], ['dha', 'avagraha'],
        ['avagraha'],
        ['dhage', 'dhete'], ['kda', 'dhete'], ['dhin', 'na'], ['kda', 'dha'], ['dha', 'avagraha'],
        ['avagraha'],
        ['dhage', 'dhete'], ['kda', 'dhete'], ['dhin', 'na'], ['kda', 'dha'],
        ['dha'],
      ],
    },
  },
  {
    id: 'preset-ektaal-kayda',
    taalId: 'ektaal',
    type: 'kayda',
    gharana: 'Delhi',
    syllabusLevel: 'intermediate',
    defaultBpm: 84,
    titles: {
      en: 'Ektaal (12m) Solo Kayda — Dha TiRaKiTa DhaGe Na (8 Paltas + Tihai)',
      kn: 'ಏಕ್‌ತಾಲ್ (೧೨ ಮಾತ್ರೆ) ಸೋಲೋ ಕಾಯ್ದಾ — ಧಾ ತಿರಕಿಟ ಧಾಗೆ ನಾ (೮ ಪಲ್ಟಾಗಳು + ತಿಹಾಯಿ)',
      hi: 'एकताल (१२ मात्रा) सोलो कायदा — धा तिरकिट धागे ना (८ पलटे + तिहाई)',
    },
    descriptions: {
      en: 'Complete 12-matra Ektaal Kayda across 6 two-beat vibhags with 8 symmetrical Bhari/Khali Paltas and Sam Tihai.',
      kn: '೧೨ ಮಾತ್ರೆಯ ಏಕ್‌ತಾಲ್‌ನ ೬ ವಿಭಾಗಗಳಿಗೆ ಹೊಂದುವ ಸಂಪೂರ್ಣ ೮ ಪಲ್ಟಾಗಳು ಮತ್ತು ತಿಹಾಯಿ ಸಹಿತ ಕಾಯ್ದಾ.',
      hi: '१२ मात्रा एकताल के ६ विभागों में निबद्ध ८ पलटों व तिहाई सहित पूर्ण कायदा।',
    },
    kaydaSection: {
      id: 'k-ektaal-theme',
      role: 'kayda',
      title: 'Ektaal Kayda Theme (6 + 6 Matras)',
      layaMultiplier: 2,
      cells: [
        ['dha', 'tirakita'], ['dha', 'ge'], ['na', 'dha'], ['tirakita'], ['tun', 'na'], ['ki', 'na'],
        ['ta', 'tirakita'], ['ta', 'ke'], ['na', 'dha'], ['tirakita'], ['dhin', 'na'], ['ge', 'na'],
      ],
    },
    paltas: [
      {
        id: 'k-ektaal-p1',
        role: 'palta',
        title: 'Palta 1 — Opening TiRaKiTa Double',
        layaMultiplier: 2,
        cells: [
          ['dha', 'tirakita'], ['dha', 'tirakita'], ['dha', 'ge'], ['na', 'dha'], ['tun', 'na'], ['ki', 'na'],
          ['ta', 'tirakita'], ['ta', 'tirakita'], ['dha', 'ge'], ['na', 'dha'], ['dhin', 'na'], ['ge', 'na'],
        ],
      },
      {
        id: 'k-ektaal-p2',
        role: 'palta',
        title: 'Palta 2 — Triple TiRaKiTa Stream',
        layaMultiplier: 2,
        cells: [
          ['dha', 'tirakita'], ['dha', 'tirakita'], ['dha', 'tirakita'], ['dha', 'ge'], ['tun', 'na'], ['ki', 'na'],
          ['ta', 'tirakita'], ['ta', 'tirakita'], ['dha', 'tirakita'], ['dha', 'ge'], ['dhin', 'na'], ['ge', 'na'],
        ],
      },
      {
        id: 'k-ektaal-p3',
        role: 'palta',
        title: 'Palta 3 — Dha-Ge Na-Dha Singing Weave',
        layaMultiplier: 2,
        cells: [
          ['dha', 'ge'], ['na', 'dha'], ['dha', 'ge'], ['tirakita'], ['tun', 'na'], ['ki', 'na'],
          ['ta', 'ke'], ['na', 'ta'], ['dha', 'ge'], ['tirakita'], ['dhin', 'na'], ['ge', 'na'],
        ],
      },
      {
        id: 'k-ektaal-p4',
        role: 'palta',
        title: 'Palta 4 — Dha-Dha Bal Accent',
        layaMultiplier: 2,
        cells: [
          ['dha', 'dha'], ['tirakita'], ['dha', 'dha'], ['tirakita'], ['tun', 'na'], ['ki', 'na'],
          ['ta', 'ta'], ['tirakita'], ['dha', 'dha'], ['tirakita'], ['dhin', 'na'], ['ge', 'na'],
        ],
      },
      {
        id: 'k-ektaal-p5',
        role: 'palta',
        title: 'Palta 5 — Avagraha Vajan',
        layaMultiplier: 2,
        cells: [
          ['dha', 'avagraha'], ['dha', 'tirakita'], ['dha', 'avagraha'], ['dha', 'ge'], ['tun', 'na'], ['ki', 'na'],
          ['ta', 'avagraha'], ['ta', 'tirakita'], ['dha', 'avagraha'], ['dha', 'ge'], ['dhin', 'na'], ['ge', 'na'],
        ],
      },
      {
        id: 'k-ektaal-p6',
        role: 'palta',
        title: 'Palta 6 — Inverted Pech',
        layaMultiplier: 2,
        cells: [
          ['tirakita', 'dha'], ['dha', 'ge'], ['tirakita', 'dha'], ['dha', 'ge'], ['tun', 'na'], ['ki', 'na'],
          ['tirakita', 'ta'], ['ta', 'ke'], ['tirakita', 'dha'], ['dha', 'ge'], ['dhin', 'na'], ['ge', 'na'],
        ],
      },
      {
        id: 'k-ektaal-p7',
        role: 'palta',
        title: 'Palta 7 — Dhin-Na Ge-Na Call',
        layaMultiplier: 2,
        cells: [
          ['dhin', 'na'], ['ge', 'na'], ['dha', 'tirakita'], ['dha', 'ge'], ['tun', 'na'], ['ki', 'na'],
          ['tin', 'na'], ['ke', 'na'], ['dha', 'tirakita'], ['dha', 'ge'], ['dhin', 'na'], ['ge', 'na'],
        ],
      },
      {
        id: 'k-ektaal-p8',
        role: 'palta',
        title: 'Palta 8 — Ektaal Finale Build',
        layaMultiplier: 2,
        cells: [
          ['na', 'dha'], ['tirakita'], ['na', 'dha'], ['tirakita'], ['tun', 'na'], ['ki', 'na'],
          ['na', 'ta'], ['tirakita'], ['na', 'dha'], ['tirakita'], ['dhin', 'na'], ['ge', 'na'],
        ],
      },
    ],
    tihaiSection: {
      id: 'k-ektaal-tihai',
      role: 'tihai',
      title: 'Ektaal Damdar Tihai (3m × 3 + 2m × 2 = 13 → Sam)',
      layaMultiplier: 2,
      cells: [
        ['dha', 'tirakita'], ['na', 'dha'], ['dha', 'avagraha'], ['avagraha'], ['avagraha'],
        ['dha', 'tirakita'], ['na', 'dha'], ['dha', 'avagraha'], ['avagraha'], ['avagraha'],
        ['dha', 'tirakita'], ['na', 'dha'],
        ['dha'],
      ],
    },
  },
  {
    id: 'preset-concert-chakradar-teentaal',
    taalId: 'teentaal',
    type: 'chakradar',
    gharana: 'Farrukhabad',
    syllabusLevel: 'concert',
    defaultBpm: 104,
    titles: {
      en: 'Farrukhabad Concert Chakradar Tukda (3×3 across 2 Avartans → Sam)',
      kn: 'ಫರೂಖಾಬಾದ್ ಸಭಾ ಚಕ್ರದಾರ್ ತುಕ್ಡಾ (೨ ಆವರ್ತನದಲ್ಲಿ ೩×೩ → ಸಮ್)',
      hi: 'फ़र्रुख़ाबाद सभा चक्रदार टुकड़ा (२ आवर्तन में ३×३ → सम)',
    },
    descriptions: {
      en: 'Grand concert Chakradar: 11-matra Chakra repeated 3 times (33 beats = 2 full Teentaal cycles + explosive Sam!).',
      kn: '೧೧ ಮಾತ್ರೆಯ ಚಕ್ರವನ್ನು ೩ ಬಾರಿ ನುಡಿಸಿ (೩೩ ಮಾತ್ರೆ) ಸರಿಯಾಗಿ ೩ನೇ ಆವರ್ತನದ ಸಮ್ ಮೇಲೆ ಮುಕ್ತಾಯವಾಗುವ ಭವ್ಯ ಚಕ್ರದಾರ್.',
      hi: '११ मात्रा का चक्र × ३ = ३३ मात्रा — दो आवर्तन पूर्ण कर सम पर भव्य समाप्ति!',
    },
    kaydaSection: {
      id: 'chak-body',
      role: 'body',
      title: 'Single Chakra Preview (11 Matras: 5m Mukhra + 3×2m Inner Tihai)',
      layaMultiplier: 2,
      cells: [
        ['dhage', 'tirakita'], ['dhete', 'dhage'], ['dhinna', 'gena'], ['tirakitataka', 'tirakita'], ['kda', 'dhete'],
        ['tita', 'kda'], ['dha', 'avagraha'], ['tita', 'kda'], ['dha', 'avagraha'], ['tita', 'kda'], ['dha', 'avagraha'],
      ],
    },
    paltas: [],
    tihaiSection: {
      id: 'chak-full-33',
      role: 'tihai',
      title: 'Full 3×3 Chakradar (33 Matras → Lands on Beat 1 Sam!)',
      layaMultiplier: 2,
      cells: [
        ['dhage', 'tirakita'], ['dhete', 'dhage'], ['dhinna', 'gena'], ['tirakitataka', 'tirakita'], ['kda', 'dhete'],
        ['tita', 'kda'], ['dha', 'avagraha'], ['tita', 'kda'], ['dha', 'avagraha'], ['tita', 'kda'], ['dha', 'avagraha'],
        ['dhage', 'tirakita'], ['dhete', 'dhage'], ['dhinna', 'gena'], ['tirakitataka', 'tirakita'], ['kda', 'dhete'],
        ['tita', 'kda'], ['dha', 'avagraha'], ['tita', 'kda'], ['dha', 'avagraha'], ['tita', 'kda'], ['dha', 'avagraha'],
        ['dhage', 'tirakita'], ['dhete', 'dhage'], ['dhinna', 'gena'], ['tirakitataka', 'tirakita'], ['kda', 'dhete'],
        ['tita', 'kda'], ['dha', 'avagraha'], ['tita', 'kda'], ['dha', 'avagraha'], ['tita', 'kda'],
        ['dha'],
      ],
    },
  },
  {
    id: 'preset-delhi-tirakita-teentaal',
    taalId: 'teentaal',
    type: 'kayda',
    gharana: 'Delhi',
    syllabusLevel: 'intermediate',
    defaultBpm: 92,
    titles: {
      en: 'Delhi Gharana — Dha TiRaKiTa Kayda (8 Paltas + Tihai)',
      kn: 'ದೆಹಲಿ ಘರಾನಾ — ಧಾ ತಿರಕಿಟ ಕಾಯ್ದಾ (೮ ಪಲ್ಟಾಗಳು + ತಿಹಾಯಿ)',
      hi: 'दिल्ली घराना — धा तिरकिट कायदा (८ पलटे + तिहाई)',
    },
    descriptions: {
      en: 'Complete 8-Palta Taleem suite: Mukhra doubling, TiRaKiTa chains, Bal, Pech, Avagraha Vajan, and Tisra shift.',
      kn: 'ಸಂಪೂರ್ಣ ೮ ಪಲ್ಟಾಗಳ ಅಭ್ಯಾಸ ಮಾಲಿಕೆ: ಮುಖ್ರಾ ದ್ವಿಗುಣ, ತಿರಕಿಟ ಸರಪಳಿ, ಬಲ್, ಪೇಚ್, ಅವಗ್ರಹ ವಜನ್ ಮತ್ತು ತಿಸ್ರ ಗತಿ.',
      hi: 'संपूर्ण ८ पलटों की तालीम: मुखड़ा विस्तार, तिरकिट शृंखला, बल, पेच, अवग्रह वज़न एवं तिस्र गति।',
    },
    kaydaSection: {
      id: 'k-delhi-theme',
      role: 'kayda',
      title: 'Kayda Theme (Bhari & Khali)',
      layaMultiplier: 2,
      cells: [
        ['dha', 'ti'], ['ra', 'ki'], ['tta', 'dha'], ['tirakita'],
        ['dha', 'dha'], ['tirakita'], ['tin', 'na'], ['tirakita'],
        ['ta', 'ti'], ['ra', 'ki'], ['tta', 'ta'], ['tirakita'],
        ['dha', 'dha'], ['tirakita'], ['dhin', 'na'], ['tirakita'],
      ],
    },
    paltas: [
      {
        id: 'k-delhi-p1',
        role: 'palta',
        title: 'Palta 1 — Mukhra Double (Dha-TiRaKiTa × 2)',
        layaMultiplier: 2,
        cells: [
          ['dha', 'tirakita'], ['dha', 'tirakita'], ['dha', 'ti'], ['ra', 'ki'],
          ['tta', 'dha'], ['tirakita'], ['tin', 'na'], ['tirakita'],
          ['ta', 'tirakita'], ['ta', 'tirakita'], ['ta', 'ti'], ['ra', 'ki'],
          ['tta', 'dha'], ['tirakita'], ['dhin', 'na'], ['tirakita'],
        ],
      },
      {
        id: 'k-delhi-p2',
        role: 'palta',
        title: 'Palta 2 — Triple TiRaKiTa Cascade',
        layaMultiplier: 2,
        cells: [
          ['dha', 'tirakita'], ['dha', 'tirakita'], ['dha', 'tirakita'], ['dha', 'dha'],
          ['dha', 'ti'], ['ra', 'ki'], ['tta', 'tin'], ['na', 'tirakita'],
          ['ta', 'tirakita'], ['ta', 'tirakita'], ['ta', 'tirakita'], ['ta', 'ta'],
          ['dha', 'ti'], ['ra', 'ki'], ['tta', 'dhin'], ['na', 'tirakita'],
        ],
      },
      {
        id: 'k-delhi-p3',
        role: 'palta',
        title: 'Palta 3 — Dha-Dha Bal Variation',
        layaMultiplier: 2,
        cells: [
          ['dha', 'dha'], ['tirakita'], ['dha', 'dha'], ['tirakita'],
          ['dha', 'ti'], ['ra', 'ki'], ['tta', 'tin'], ['na', 'tirakita'],
          ['ta', 'ta'], ['tirakita'], ['ta', 'ta'], ['tirakita'],
          ['dha', 'ti'], ['ra', 'ki'], ['tta', 'dhin'], ['na', 'tirakita'],
        ],
      },
      {
        id: 'k-delhi-p4',
        role: 'palta',
        title: 'Palta 4 — Pech (Inverted Phrase)',
        layaMultiplier: 2,
        cells: [
          ['dha', 'dha'], ['tirakita'], ['dha', 'ti'], ['ra', 'ki'],
          ['tta', 'dha'], ['tirakita'], ['tin', 'na'], ['tirakita'],
          ['ta', 'ta'], ['tirakita'], ['ta', 'ti'], ['ra', 'ki'],
          ['tta', 'dha'], ['tirakita'], ['dhin', 'na'], ['tirakita'],
        ],
      },
      {
        id: 'k-delhi-p5',
        role: 'palta',
        title: 'Palta 5 — Avagraha Vajan (Syncopated Pause)',
        layaMultiplier: 2,
        cells: [
          ['dha', 'avagraha'], ['dha', 'tirakita'], ['dha', 'avagraha'], ['dha', 'tirakita'],
          ['dha', 'ti'], ['ra', 'ki'], ['tta', 'tin'], ['na', 'tirakita'],
          ['ta', 'avagraha'], ['ta', 'tirakita'], ['ta', 'avagraha'], ['ta', 'tirakita'],
          ['dha', 'ti'], ['ra', 'ki'], ['tta', 'dhin'], ['na', 'tirakita'],
        ],
      },
      {
        id: 'k-delhi-p6',
        role: 'palta',
        title: 'Palta 6 — Off-Beat Dha Accent',
        layaMultiplier: 2,
        cells: [
          ['dha', 'ti'], ['ra', 'ki'], ['tta', 'dha'], ['avagraha', 'dha'],
          ['dha', 'ti'], ['ra', 'ki'], ['tta', 'tin'], ['na', 'tirakita'],
          ['ta', 'ti'], ['ra', 'ki'], ['tta', 'ta'], ['avagraha', 'ta'],
          ['dha', 'ti'], ['ra', 'ki'], ['tta', 'dhin'], ['na', 'tirakita'],
        ],
      },
      {
        id: 'k-delhi-p7',
        role: 'palta',
        title: 'Palta 7 — Tisra Gati (3+3+2 Beat Grouping)',
        layaMultiplier: 2,
        cells: [
          ['dha', 'ti'], ['ra', 'ki'], ['tta', 'dha'],
          ['dha', 'ti'], ['ra', 'ki'], ['tta', 'dha'],
          ['tin', 'na'], ['tirakita'],
          ['ta', 'ti'], ['ra', 'ki'], ['tta', 'ta'],
          ['ta', 'ti'], ['ra', 'ki'], ['tta', 'dha'],
          ['dhin', 'na'], ['tirakita'],
        ],
      },
      {
        id: 'k-delhi-p8',
        role: 'palta',
        title: 'Palta 8 — Climactic Dha-Cluster Build before Tihai',
        layaMultiplier: 2,
        cells: [
          ['dha', 'dha'], ['dha', 'tirakita'], ['dha', 'dha'], ['dha', 'tirakita'],
          ['dha', 'tirakita'], ['dha', 'tirakita'], ['tin', 'na'], ['tirakita'],
          ['ta', 'ta'], ['ta', 'tirakita'], ['ta', 'ta'], ['ta', 'tirakita'],
          ['dha', 'tirakita'], ['dha', 'tirakita'], ['dhin', 'na'], ['tirakita'],
        ],
      },
    ],
    tihaiSection: {
      id: 'k-delhi-tihai',
      role: 'tihai',
      title: 'Closing Damdar Tihai (5m × 3 + 1m × 2 → Sam)',
      layaMultiplier: 2,
      cells: [
        ['dha', 'ti'], ['ra', 'ki'], ['tta', 'dha'], ['tirakita'], ['dha', 'avagraha'],
        ['avagraha'],
        ['dha', 'ti'], ['ra', 'ki'], ['tta', 'dha'], ['tirakita'], ['dha', 'avagraha'],
        ['avagraha'],
        ['dha', 'ti'], ['ra', 'ki'], ['tta', 'dha'], ['tirakita'],
        ['dha'],
      ],
    },
  },
  {
    id: 'preset-delhi-chanti-teentaal',
    taalId: 'teentaal',
    type: 'kayda',
    gharana: 'Delhi',
    syllabusLevel: 'intermediate',
    defaultBpm: 88,
    titles: {
      en: 'Delhi Chanti Kayda — Dha-Ti Dha-Ge Dhin-Na Ge-Na (8 Paltas)',
      kn: 'ದೆಹಲಿ ಚಾಂಟಿ ಕಾಯ್ದಾ — ಧಾತಿ ಧಾಗೆ ಧಿನ್ನಾ ಗೆನಾ (೮ ಪಲ್ಟಾಗಳು)',
      hi: 'दिल्ली चाँटी कायदा — धाति धागे धिन्ना गेना (८ पलटे)',
    },
    descriptions: {
      en: 'Singing Kinar & Maidan Kayda with 8 melodious Paltas developing Gumak & Chanti clarity.',
      kn: 'ಚಾಂಟಿ ನಾದ ಮತ್ತು ಬಾಯನ್ ಗುಮಕ್ ಸೌಂದರ್ಯವನ್ನು ಬೆಳೆಸುವ ೮ ಪಲ್ಟಾಗಳ ಸಂಪೂರ್ಣ ಕಾಯ್ದಾ.',
      hi: 'चाँटी की गूँज और बायाँ गुमक निखारने वाला ८ पलटों का मधुर कायदा।',
    },
    kaydaSection: {
      id: 'k-chanti-theme',
      role: 'kayda',
      title: 'Kayda Theme',
      layaMultiplier: 2,
      cells: [
        ['dha', 'ti'], ['dha', 'ge'], ['na', 'dha'], ['tirakita'],
        ['dha', 'ti'], ['dha', 'ge'], ['tin', 'na'], ['ke', 'na'],
        ['ta', 'ti'], ['ta', 'ke'], ['na', 'ta'], ['tirakita'],
        ['dha', 'ti'], ['dha', 'ge'], ['dhin', 'na'], ['ge', 'na'],
      ],
    },
    paltas: [
      {
        id: 'k-chanti-p1',
        role: 'palta',
        title: 'Palta 1 — Dha-Ti Dha-Ge Doubling',
        layaMultiplier: 2,
        cells: [
          ['dha', 'ti'], ['dha', 'ge'], ['dha', 'ti'], ['dha', 'ge'],
          ['dha', 'ti'], ['dha', 'ge'], ['tin', 'na'], ['ke', 'na'],
          ['ta', 'ti'], ['ta', 'ke'], ['ta', 'ti'], ['ta', 'ke'],
          ['dha', 'ti'], ['dha', 'ge'], ['dhin', 'na'], ['ge', 'na'],
        ],
      },
      {
        id: 'k-chanti-p2',
        role: 'palta',
        title: 'Palta 2 — Ge-Na Singing Weave',
        layaMultiplier: 2,
        cells: [
          ['dha', 'ge'], ['na', 'ge'], ['dha', 'ge'], ['dhin', 'na'],
          ['dha', 'ti'], ['dha', 'ge'], ['tin', 'na'], ['ke', 'na'],
          ['ta', 'ke'], ['na', 'ke'], ['ta', 'ke'], ['tin', 'na'],
          ['dha', 'ti'], ['dha', 'ge'], ['dhin', 'na'], ['ge', 'na'],
        ],
      },
      {
        id: 'k-chanti-p3',
        role: 'palta',
        title: 'Palta 3 — TiRaKiTa Bridge',
        layaMultiplier: 2,
        cells: [
          ['dha', 'tirakita'], ['dha', 'ge'], ['na', 'dha'], ['tirakita'],
          ['dha', 'ti'], ['dha', 'ge'], ['tin', 'na'], ['ke', 'na'],
          ['ta', 'tirakita'], ['ta', 'ke'], ['na', 'ta'], ['tirakita'],
          ['dha', 'ti'], ['dha', 'ge'], ['dhin', 'na'], ['ge', 'na'],
        ],
      },
      {
        id: 'k-chanti-p4',
        role: 'palta',
        title: 'Palta 4 — Dhin-Na Ge-Na Echo',
        layaMultiplier: 2,
        cells: [
          ['dhin', 'na'], ['ge', 'na'], ['dhin', 'na'], ['ge', 'na'],
          ['dha', 'ti'], ['dha', 'ge'], ['tin', 'na'], ['ke', 'na'],
          ['tin', 'na'], ['ke', 'na'], ['tin', 'na'], ['ke', 'na'],
          ['dha', 'ti'], ['dha', 'ge'], ['dhin', 'na'], ['ge', 'na'],
        ],
      },
      {
        id: 'k-chanti-p5',
        role: 'palta',
        title: 'Palta 5 — Avagraha Vajan Pause',
        layaMultiplier: 2,
        cells: [
          ['dha', 'avagraha'], ['dha', 'ge'], ['dha', 'avagraha'], ['dha', 'ge'],
          ['na', 'dha'], ['tirakita'], ['tin', 'na'], ['ke', 'na'],
          ['ta', 'avagraha'], ['ta', 'ke'], ['ta', 'avagraha'], ['ta', 'ke'],
          ['na', 'dha'], ['tirakita'], ['dhin', 'na'], ['ge', 'na'],
        ],
      },
      {
        id: 'k-chanti-p6',
        role: 'palta',
        title: 'Palta 6 — Triple Dha-Ge Gumak',
        layaMultiplier: 2,
        cells: [
          ['dha', 'ge'], ['dha', 'ge'], ['dha', 'ge'], ['dhin', 'na'],
          ['dha', 'ti'], ['dha', 'ge'], ['tin', 'na'], ['ke', 'na'],
          ['ta', 'ke'], ['ta', 'ke'], ['ta', 'ke'], ['tin', 'na'],
          ['dha', 'ti'], ['dha', 'ge'], ['dhin', 'na'], ['ge', 'na'],
        ],
      },
      {
        id: 'k-chanti-p7',
        role: 'palta',
        title: 'Palta 7 — Tisra Gati (3+3+2)',
        layaMultiplier: 2,
        cells: [
          ['dha', 'ti'], ['dha', 'ge'], ['dhin', 'na'],
          ['dha', 'ti'], ['dha', 'ge'], ['dhin', 'na'],
          ['tin', 'na'], ['ke', 'na'],
          ['ta', 'ti'], ['ta', 'ke'], ['tin', 'na'],
          ['dha', 'ti'], ['dha', 'ge'], ['dhin', 'na'],
          ['dhin', 'na'], ['ge', 'na'],
        ],
      },
      {
        id: 'k-chanti-p8',
        role: 'palta',
        title: 'Palta 8 — Rapid Chanti Finale',
        layaMultiplier: 2,
        cells: [
          ['na', 'dha'], ['tirakita'], ['na', 'dha'], ['tirakita'],
          ['dha', 'ti'], ['dha', 'ge'], ['tin', 'na'], ['ke', 'na'],
          ['na', 'ta'], ['tirakita'], ['na', 'ta'], ['tirakita'],
          ['dha', 'ti'], ['dha', 'ge'], ['dhin', 'na'], ['ge', 'na'],
        ],
      },
    ],
    tihaiSection: {
      id: 'k-chanti-tihai',
      role: 'tihai',
      title: 'Closing Tihai (5m × 3 + 1m × 2 → Sam)',
      layaMultiplier: 2,
      cells: [
        ['dha', 'ti'], ['dha', 'ge'], ['dhin', 'na'], ['ge', 'na'], ['dha', 'avagraha'],
        ['avagraha'],
        ['dha', 'ti'], ['dha', 'ge'], ['dhin', 'na'], ['ge', 'na'], ['dha', 'avagraha'],
        ['avagraha'],
        ['dha', 'ti'], ['dha', 'ge'], ['dhin', 'na'], ['ge', 'na'],
        ['dha'],
      ],
    },
  },
  {
    id: 'preset-farrukhabad-peshkar-teentaal',
    taalId: 'teentaal',
    type: 'peshkar',
    gharana: 'Farrukhabad',
    syllabusLevel: 'concert',
    defaultBpm: 72,
    titles: {
      en: 'Farrukhabad Peshkar — Vilambit/Madhya Solo Opener',
      kn: 'ಫರೂಖಾಬಾದ್ ಪೇಶ್ಕಾರ್ — ತಬಲಾ ಸೋಲೋ ಪ್ರಾರಂಭಿಕ ರಚನೆ',
      hi: 'फ़र्रुख़ाबाद पेशकार — एकल वादन प्रारंभिक बंदिश',
    },
    descriptions: {
      en: 'Regal opening Peshkar with swaying Dhin-Kda-Dhin-Dha gait and ornate Paltas.',
      kn: 'ತಬಲಾ ಸೋಲೋ ಕಛೇರಿಯ ಆರಂಭದಲ್ಲಿ ನುಡಿಸುವ ಗಂಭೀರ ಮತ್ತು ಲಯಬದ್ಧ ಪೇಶ್ಕಾರ್.',
      hi: 'तबला सोलो के आरंभ में बजाया जाने वाला गंभीर एवं लयबद्ध पेशकार।',
    },
    kaydaSection: {
      id: 'pesh-theme',
      role: 'kayda',
      title: 'Peshkar Theme',
      layaMultiplier: 2,
      cells: [
        ['dhin', 'kda'], ['dhin', 'dha'], ['avagraha', 'dha'], ['dhin', 'dha'],
        ['dhage', 'tete'], ['dhage', 'dha'], ['tin', 'na'], ['kena', 'tita'],
        ['tin', 'kda'], ['tin', 'ta'], ['avagraha', 'ta'], ['tin', 'ta'],
        ['dhage', 'tete'], ['dhage', 'dha'], ['dhin', 'na'], ['gena', 'dha'],
      ],
    },
    paltas: [
      {
        id: 'pesh-p1',
        role: 'palta',
        title: 'Peshkar Vistaar 1 — DhaGe TeTe Sway',
        layaMultiplier: 2,
        cells: [
          ['dhage', 'tete'], ['dhage', 'dha'], ['avagraha', 'dha'], ['dhage', 'tete'],
          ['dhage', 'dha'], ['tirakita'], ['tin', 'na'], ['ke', 'na'],
          ['take', 'tete'], ['take', 'ta'], ['avagraha', 'ta'], ['dhage', 'tete'],
          ['dhage', 'dha'], ['tirakita'], ['dhin', 'na'], ['ge', 'na'],
        ],
      },
      {
        id: 'pesh-p2',
        role: 'palta',
        title: 'Peshkar Vistaar 2 — Kda-Dhin Call & Response',
        layaMultiplier: 2,
        cells: [
          ['kda', 'dhin'], ['avagraha', 'dha'], ['kda', 'dhin'], ['avagraha', 'dha'],
          ['dhage', 'tete'], ['dhage', 'dha'], ['tin', 'na'], ['ke', 'na'],
          ['kda', 'tin'], ['avagraha', 'ta'], ['kda', 'dhin'], ['avagraha', 'dha'],
          ['dhage', 'tete'], ['dhage', 'dha'], ['dhin', 'na'], ['ge', 'na'],
        ],
      },
      {
        id: 'pesh-p3',
        role: 'palta',
        title: 'Peshkar Vistaar 3 — Tisra Gati Lilt',
        layaMultiplier: 2,
        cells: [
          ['dhage', 'tete'], ['kda', 'dha'], ['avagraha', 'dha'],
          ['dhage', 'tete'], ['kda', 'dha'], ['avagraha', 'dha'],
          ['tin', 'na'], ['ke', 'na'],
          ['take', 'tete'], ['kda', 'ta'], ['avagraha', 'ta'],
          ['dhage', 'tete'], ['kda', 'dha'], ['avagraha', 'dha'],
          ['dhin', 'na'], ['ge', 'na'],
        ],
      },
    ],
    tihaiSection: {
      id: 'pesh-tihai',
      role: 'tihai',
      title: 'Peshkar Damdar Tihai',
      layaMultiplier: 2,
      cells: [
        ['dhage', 'tete'], ['kda', 'dhete'], ['dhin', 'na'], ['gena', 'dha'], ['dha', 'avagraha'],
        ['avagraha'],
        ['dhage', 'tete'], ['kda', 'dhete'], ['dhin', 'na'], ['gena', 'dha'], ['dha', 'avagraha'],
        ['avagraha'],
        ['dhage', 'tete'], ['kda', 'dhete'], ['dhin', 'na'], ['gena', 'dha'],
        ['dha'],
      ],
    },
  },
  {
    id: 'preset-ajrada-rela-teentaal',
    taalId: 'teentaal',
    type: 'rela',
    gharana: 'Ajrada',
    syllabusLevel: 'intermediate',
    defaultBpm: 120,
    titles: {
      en: 'Ajrada Drut Rela — Dha-TiRaKiTaTaKa (With 4 Paltas & Tihai)',
      kn: 'ಅಜ್ರಾಡಾ ದ್ರುತ್ ರೇಲಾ — ಧಾ-ತಿರಕಿಟತಕ (೪ ಪಲ್ಟಾಗಳು + ತಿಹಾಯಿ)',
      hi: 'अजराड़ा द्रुत रेला — धा-तिरकिटतक (४ पलटे + तिहाई)',
    },
    descriptions: {
      en: 'High-velocity rolling Rela for speed & endurance riyaaz.',
      kn: 'ಬೆರಳುಗಳ ವೇಗ ಮತ್ತು ಸ್ಟ್ಯಾಮಿನಾ ಹೆಚ್ಚಿಸುವ ದ್ರುತ್ ತಿರಕಿಟತಕ ರೇಲಾ.',
      hi: 'उँगलियों की गति व तैयारी बढ़ाने वाला द्रुत रेला।',
    },
    kaydaSection: {
      id: 'rela-theme',
      role: 'kayda',
      title: 'Rela Theme',
      layaMultiplier: 2,
      cells: [
        ['dha', 'tirakitataka'], ['tirakita', 'dha'], ['tirakitataka', 'dhin'], ['na', 'gena'],
        ['dha', 'tirakitataka'], ['tirakita', 'dha'], ['tirakitataka', 'tin'], ['na', 'kena'],
        ['ta', 'tirakitataka'], ['tirakita', 'ta'], ['tirakitataka', 'tin'], ['na', 'kena'],
        ['dha', 'tirakitataka'], ['tirakita', 'dha'], ['tirakitataka', 'dhin'], ['na', 'gena'],
      ],
    },
    paltas: [
      {
        id: 'rela-p1',
        role: 'palta',
        title: 'Rela Palta 1 — Continuous Torrent',
        layaMultiplier: 2,
        cells: [
          ['dha', 'tirakitataka'], ['dha', 'tirakitataka'], ['dha', 'tirakitataka'], ['tirakita', 'dha'],
          ['dha', 'tirakitataka'], ['tirakita', 'dha'], ['tirakitataka', 'tin'], ['na', 'kena'],
          ['ta', 'tirakitataka'], ['ta', 'tirakitataka'], ['ta', 'tirakitataka'], ['tirakita', 'ta'],
          ['dha', 'tirakitataka'], ['tirakita', 'dha'], ['tirakitataka', 'dhin'], ['na', 'gena'],
        ],
      },
      {
        id: 'rela-p2',
        role: 'palta',
        title: 'Rela Palta 2 — Dhin-Na Ge-Na Accent',
        layaMultiplier: 2,
        cells: [
          ['dha', 'tirakitataka'], ['dhin', 'na'], ['dha', 'tirakitataka'], ['dhin', 'na'],
          ['dha', 'tirakitataka'], ['tirakita', 'dha'], ['tirakitataka', 'tin'], ['na', 'kena'],
          ['ta', 'tirakitataka'], ['tin', 'na'], ['ta', 'tirakitataka'], ['tin', 'na'],
          ['dha', 'tirakitataka'], ['tirakita', 'dha'], ['tirakitataka', 'dhin'], ['na', 'gena'],
        ],
      },
      {
        id: 'rela-p3',
        role: 'palta',
        title: 'Rela Palta 3 — Dha-Ge-Te-Te Rolling Shift',
        layaMultiplier: 2,
        cells: [
          ['dhage', 'tete'], ['dhage', 'tete'], ['dha', 'tirakitataka'], ['tirakita', 'dha'],
          ['dhage', 'tete'], ['tirakita', 'dha'], ['tirakitataka', 'tin'], ['na', 'kena'],
          ['take', 'tete'], ['take', 'tete'], ['ta', 'tirakitataka'], ['tirakita', 'ta'],
          ['dhage', 'tete'], ['tirakita', 'dha'], ['tirakitataka', 'dhin'], ['na', 'gena'],
        ],
      },
      {
        id: 'rela-p4',
        role: 'palta',
        title: 'Rela Palta 4 — Sam-Bound Acceleration',
        layaMultiplier: 2,
        cells: [
          ['tirakitataka', 'dha'], ['tirakitataka', 'dha'], ['tirakita', 'dha'], ['dha', 'dha'],
          ['dha', 'tirakitataka'], ['tirakita', 'dha'], ['tirakitataka', 'tin'], ['na', 'kena'],
          ['tirakitataka', 'ta'], ['tirakitataka', 'ta'], ['tirakita', 'ta'], ['ta', 'ta'],
          ['dha', 'tirakitataka'], ['tirakita', 'dha'], ['tirakitataka', 'dhin'], ['na', 'gena'],
        ],
      },
    ],
    tihaiSection: {
      id: 'rela-tihai',
      role: 'tihai',
      title: 'Rela Explosive Tihai',
      layaMultiplier: 2,
      cells: [
        ['dha', 'tirakitataka'], ['tirakita', 'dha'], ['dha', 'tirakitataka'], ['tirakita', 'dha'], ['dha', 'avagraha'],
        ['avagraha'],
        ['dha', 'tirakitataka'], ['tirakita', 'dha'], ['dha', 'tirakitataka'], ['tirakita', 'dha'], ['dha', 'avagraha'],
        ['avagraha'],
        ['dha', 'tirakitataka'], ['tirakita', 'dha'], ['dha', 'tirakitataka'], ['tirakita', 'dha'],
        ['dha'],
      ],
    },
  },
  {
    id: 'preset-jhaptaal-kayda',
    taalId: 'jhaptaal',
    type: 'kayda',
    gharana: 'Farrukhabad',
    syllabusLevel: 'intermediate',
    defaultBpm: 96,
    titles: {
      en: 'Farrukhabad Jhaptaal Kayda — Dha-Ge Te-Te (6 Paltas + Tihai)',
      kn: 'ಫರೂಖಾಬಾದ್ ಝಪ್‌ತಾಲ್ ಕಾಯ್ದಾ — ಧಾಗೆ ತೇಟೇ (೬ ಪಲ್ಟಾಗಳು + ತಿಹಾಯಿ)',
      hi: 'फ़र्रुख़ाबाद झपताल कायदा — धागे तेटे (६ पलटे + तिहाई)',
    },
    descriptions: {
      en: 'Graceful 10-matra Khanda-gati Kayda with 6 progressive Paltas.',
      kn: '೧೦ ಮಾತ್ರೆಯ ಝಪ್‌ತಾಲ್ ನಡಿಗೆಗೆ ಹೊಂದುವ ೬ ಪಲ್ಟಾಗಳ ಸುಂದರ ಕಾಯ್ದಾ.',
      hi: '१० मात्रा झपताल के छंद में ६ पलटों का सुंदर कायदा।',
    },
    kaydaSection: {
      id: 'k-jhap-theme',
      role: 'kayda',
      title: 'Jhaptaal Kayda Theme',
      layaMultiplier: 2,
      cells: [
        ['dha', 'ge'], ['tete', 'tage'],
        ['tete', 'dhage'], ['dhin', 'na'], ['ge', 'na'],
        ['ta', 'ke'], ['tete', 'take'],
        ['tete', 'dhage'], ['dhin', 'na'], ['ge', 'na'],
      ],
    },
    paltas: [
      {
        id: 'k-jhap-p1',
        role: 'palta',
        title: 'Palta 1 — Opening Doubling',
        layaMultiplier: 2,
        cells: [
          ['dha', 'ge'], ['tete', 'dhage'],
          ['tete', 'dhage'], ['tin', 'na'], ['ke', 'na'],
          ['ta', 'ke'], ['tete', 'take'],
          ['tete', 'dhage'], ['dhin', 'na'], ['ge', 'na'],
        ],
      },
      {
        id: 'k-jhap-p2',
        role: 'palta',
        title: 'Palta 2 — Triple DhaGe TeTe Roll',
        layaMultiplier: 2,
        cells: [
          ['dhage', 'tete'], ['dhage', 'tete'],
          ['dhage', 'tete'], ['tin', 'na'], ['ke', 'na'],
          ['take', 'tete'], ['take', 'tete'],
          ['dhage', 'tete'], ['dhin', 'na'], ['ge', 'na'],
        ],
      },
      {
        id: 'k-jhap-p3',
        role: 'palta',
        title: 'Palta 3 — Dhin-Na Ge-Na Call',
        layaMultiplier: 2,
        cells: [
          ['dhin', 'na'], ['ge', 'na'],
          ['dhage', 'tete'], ['tin', 'na'], ['ke', 'na'],
          ['tin', 'na'], ['ke', 'na'],
          ['dhage', 'tete'], ['dhin', 'na'], ['ge', 'na'],
        ],
      },
      {
        id: 'k-jhap-p4',
        role: 'palta',
        title: 'Palta 4 — Avagraha Vajan',
        layaMultiplier: 2,
        cells: [
          ['dha', 'avagraha'], ['dhage', 'tete'],
          ['dha', 'avagraha'], ['tin', 'na'], ['ke', 'na'],
          ['ta', 'avagraha'], ['take', 'tete'],
          ['dha', 'avagraha'], ['dhin', 'na'], ['ge', 'na'],
        ],
      },
      {
        id: 'k-jhap-p5',
        role: 'palta',
        title: 'Palta 5 — Inverted Pech',
        layaMultiplier: 2,
        cells: [
          ['tete', 'dhage'], ['dhin', 'na'],
          ['dhage', 'tete'], ['tin', 'na'], ['ke', 'na'],
          ['tete', 'take'], ['tin', 'na'],
          ['dhage', 'tete'], ['dhin', 'na'], ['ge', 'na'],
        ],
      },
      {
        id: 'k-jhap-p6',
        role: 'palta',
        title: 'Palta 6 — Climactic Dha-Dha Lead',
        layaMultiplier: 2,
        cells: [
          ['dha', 'dha'], ['dhage', 'tete'],
          ['dha', 'dha'], ['tin', 'na'], ['ke', 'na'],
          ['ta', 'ta'], ['take', 'tete'],
          ['dha', 'dha'], ['dhin', 'na'], ['ge', 'na'],
        ],
      },
    ],
    tihaiSection: {
      id: 'k-jhap-tihai',
      role: 'tihai',
      title: 'Jhaptaal Closing Tihai (3m × 3 + 1m × 2 → Sam)',
      layaMultiplier: 2,
      cells: [
        ['dhage', 'tete'], ['dhin', 'na'], ['dha', 'avagraha'],
        ['avagraha'],
        ['dhage', 'tete'], ['dhin', 'na'], ['dha', 'avagraha'],
        ['avagraha'],
        ['dhage', 'tete'], ['dhin', 'na'],
        ['dha'],
      ],
    },
  },
  {
    id: 'preset-rupak-kayda',
    taalId: 'rupak',
    type: 'kayda',
    gharana: 'Lucknow',
    syllabusLevel: 'intermediate',
    defaultBpm: 94,
    titles: {
      en: 'Lucknow Rupak Kayda — Dha-TiRaKiTa Dhin-Na (6 Paltas)',
      kn: 'ಲಕ್ನೋ ರೂಪಕ್ ಕಾಯ್ದಾ — ಧಾ ತಿರಕಿಟ ಧಿನ್ನಾ (೬ ಪಲ್ಟಾಗಳು)',
      hi: 'लखनऊ रूपक कायदा — धा तिरकिट धिन्ना (६ पलटे)',
    },
    descriptions: {
      en: 'Expressive 7-matra Rupak Kayda with 6 Paltas & Bedam Tihai.',
      kn: '೭ ಮಾತ್ರೆಯ ರೂಪಕ್ ತಾಳದ ೬ ಪಲ್ಟಾಗಳ ಸೊಗಸಾದ ಕಾಯ್ದಾ.',
      hi: '७ मात्रा रूपक ताल का ६ पलटों वाला लयबद्ध कायदा।',
    },
    kaydaSection: {
      id: 'k-rupak-theme',
      role: 'kayda',
      title: 'Rupak Kayda Theme',
      layaMultiplier: 2,
      cells: [
        ['dha', 'tirakita'], ['dhin', 'na'], ['dhage', 'tita'],
        ['dha', 'tirakita'], ['tin', 'na'],
        ['ta', 'tirakita'], ['dhin', 'na'],
      ],
    },
    paltas: [
      {
        id: 'k-rupak-p1',
        role: 'palta',
        title: 'Palta 1 — Double TiRaKiTa',
        layaMultiplier: 2,
        cells: [
          ['dha', 'tirakita'], ['dha', 'tirakita'], ['dhin', 'na'],
          ['dhage', 'tita'], ['tin', 'na'],
          ['ta', 'tirakita'], ['dhin', 'na'],
        ],
      },
      {
        id: 'k-rupak-p2',
        role: 'palta',
        title: 'Palta 2 — DhaGe TiTa Expansion',
        layaMultiplier: 2,
        cells: [
          ['dhage', 'tita'], ['dhage', 'tita'], ['dhin', 'na'],
          ['dha', 'tirakita'], ['tin', 'na'],
          ['take', 'tita'], ['dhin', 'na'],
        ],
      },
      {
        id: 'k-rupak-p3',
        role: 'palta',
        title: 'Palta 3 — Syncopated Vajan',
        layaMultiplier: 2,
        cells: [
          ['dha', 'avagraha'], ['dha', 'tirakita'], ['dhin', 'na'],
          ['ta', 'avagraha'], ['tin', 'na'],
          ['dha', 'tirakita'], ['dhin', 'na'],
        ],
      },
      {
        id: 'k-rupak-p4',
        role: 'palta',
        title: 'Palta 4 — Dhin-Na Echo',
        layaMultiplier: 2,
        cells: [
          ['dhin', 'na'], ['dha', 'tirakita'], ['dhin', 'na'],
          ['tin', 'na'], ['ta', 'tirakita'],
          ['dha', 'tirakita'], ['dhin', 'na'],
        ],
      },
      {
        id: 'k-rupak-p5',
        role: 'palta',
        title: 'Palta 5 — Triple TiRaKiTa',
        layaMultiplier: 2,
        cells: [
          ['dha', 'tirakita'], ['dha', 'tirakita'], ['dha', 'tirakita'],
          ['dhin', 'na'], ['tin', 'na'],
          ['ta', 'tirakita'], ['dhin', 'na'],
        ],
      },
      {
        id: 'k-rupak-p6',
        role: 'palta',
        title: 'Palta 6 — Finale Lead',
        layaMultiplier: 2,
        cells: [
          ['dha', 'dha'], ['tirakita'], ['dhin', 'na'],
          ['ta', 'ta'], ['tirakita'],
          ['dha', 'tirakita'], ['dhin', 'na'],
        ],
      },
    ],
    tihaiSection: {
      id: 'k-rupak-tihai',
      role: 'tihai',
      title: 'Rupak Bedam Tihai',
      layaMultiplier: 2,
      cells: [
        ['tirakita', 'taka'], ['ti', 'dha'], ['dha', 'tirakita'],
        ['taka', 'ti'], ['dha', 'dha'],
        ['tirakita', 'taka'], ['ti', 'dha'],
        ['dha'],
      ],
    },
  },
  // Benares Uthan, Pakhawaj-Ang Paran, Farrukhabad Solo Gat & Keherwa Laggi!
  {
    id: 'preset-benares-uthan-teentaal',
    taalId: 'teentaal',
    type: 'uthan',
    gharana: 'Benares',
    syllabusLevel: 'concert',
    defaultBpm: 96,
    titles: {
      en: 'Benares Gharana — Thunderous Solo Uthan',
      kn: 'ಬನಾರಸ್ ಘರಾನಾ — ಭವ್ಯ ಸೋಲೋ ಉಠಾನ್',
      hi: 'बनारस घराना — ओजस्वी सोलो उठान',
    },
    descriptions: {
      en: 'Dramatic opening Uthan moving from Kat-Dhet flourishes into high-energy TiRaKiTaTaKa Tihai.',
      kn: 'ಕತ್-ಧೇತ್ ಗಾಂಭೀರ್ಯದಿಂದ ತಿರಕಿಟತಕ ತಿಹಾಯಿಗೆ ಜಿಗಿಯುವ ಬನಾರಸ್ ಉಠಾನ್.',
      hi: 'कत्-धेत् की गूँज से तिरकिटतक तिहाई तक जाने वाली बनारस उठान।',
    },
    kaydaSection: {
      id: 'uthan-body',
      role: 'kayda',
      title: 'Uthan Body',
      layaMultiplier: 2,
      cells: [
        ['kat', 'avagraha'], ['dhet', 'avagraha'], ['dhage', 'tirakita'], ['dhumkita', 'taka'],
        ['tirakitataka', 'ta'], ['tirakitataka', 'dha'], ['kda', 'dhete'], ['dhage', 'dhinna'],
        ['kat', 'tirakita'], ['dhet', 'ta'], ['tirakitataka', 'tirakita'], ['dhage', 'tete'],
        ['kda', 'dhet'], ['dhumkita', 'taka'], ['tirakita', 'dha'], ['avagraha', 'dha'],
      ],
    },
    paltas: [],
    tihaiSection: {
      id: 'uthan-tihai',
      role: 'tihai',
      title: 'Uthan Grand Tihai',
      layaMultiplier: 2,
      cells: [
        ['kat', 'tirakita'], ['dhumkita', 'taka'], ['tirakita', 'dha'], ['dha', 'dha'], ['avagraha'], ['avagraha'],
        ['kat', 'tirakita'], ['dhumkita', 'taka'], ['tirakita', 'dha'], ['dha', 'dha'], ['avagraha'], ['avagraha'],
        ['kat', 'tirakita'], ['dhumkita', 'taka'], ['tirakita', 'dha'], ['dha', 'dha'],
        ['dha'],
      ],
    },
  },
  {
    id: 'preset-pakhawaj-paran-chautaal',
    taalId: 'chautaal',
    type: 'paran',
    gharana: 'Benares',
    syllabusLevel: 'concert',
    defaultBpm: 84,
    titles: {
      en: 'Traditional Chautaal Paran — Dha Dhin Ta KiTaTaKa DhumKiTa',
      kn: 'ಸಾಂಪ್ರದಾಯಿಕ ಚೌತಾಲ್ ಪರನ್ — ಧುಮ್‌ಕಿಟ ಗದಿಗನ ಪರನ್',
      hi: 'पारंपरिक चौताल परन — धुमकिट गदिगन परन',
    },
    descriptions: {
      en: 'Majestic open-hand Pakhawaj-ang Paran in 12-matra Chautaal.',
      kn: '೧೨ ಮಾತ್ರೆಯ ಚೌತಾಲ್‌ನಲ್ಲಿ ಪಖಾವಜ್ ಅಂಗದ ಭವ್ಯ ಪರನ್.',
      hi: '१२ मात्रा चौताल में पखावज अंग की ओजस्वी परन।',
    },
    kaydaSection: {
      id: 'paran-body',
      role: 'kayda',
      title: 'Paran Body',
      layaMultiplier: 2,
      cells: [
        ['dha', 'dhet'], ['dhet', 'dha'], ['gadigana', 'dha'], ['tirakitataka', 'dhumkita'],
        ['taka', 'dhumkita'], ['kat', 'gadigana'], ['dha', 'avagraha'], ['kat', 'dha'],
        ['tirakitataka', 'gadigana'], ['dha', 'tirakita'], ['kat', 'gadigana'], ['dha', 'avagraha'],
      ],
    },
    paltas: [],
    tihaiSection: {
      id: 'paran-tihai',
      role: 'tihai',
      title: 'Paran Tihai (3m × 3 + 2m × 2 → Sam)',
      layaMultiplier: 1,
      cells: [
        ['kat'], ['gadigana'], ['dha'], ['avagraha'], ['avagraha'],
        ['kat'], ['gadigana'], ['dha'], ['avagraha'], ['avagraha'],
        ['kat'], ['gadigana'],
        ['dha'],
      ],
    },
  },
  {
    id: 'preset-keherwa-laggi-suite',
    taalId: 'keherwa',
    type: 'laggi',
    gharana: 'Lucknow',
    syllabusLevel: 'intermediate',
    defaultBpm: 118,
    titles: {
      en: 'Keherwa Laggi & Ladi Suite (4 Variations + Tihai)',
      kn: 'ಕಹೆರ್ವಾ ಲಗ್ಗಿ ಮತ್ತು ಲಡಿ ಮಾಲಿಕೆ (೪ ವಿನ್ಯಾಸಗಳು + ತಿಹಾಯಿ)',
      hi: 'कहरवा लग्गी एवं लड़ी शृंखला (४ प्रकार + तिहाई)',
    },
    descriptions: {
      en: 'Sparkling Thumri/Ghazal/Bhajan Laggi variations in 8-matra Keherwa.',
      kn: 'ಗಜಲ್, ಭಾವಗೀತೆ ಮತ್ತು ಭಜನೆಗಳ ಅಂತ್ಯದಲ್ಲಿ ನುಡಿಸುವ ಆಕರ್ಷಕ ಕಹೆರ್ವಾ ಲಗ್ಗಿ ಮಾಲಿಕೆ.',
      hi: 'ठुमरी, ग़ज़ल व भजन में बजाई जाने वाली आकर्षक कहरवा लग्गी।',
    },
    kaydaSection: {
      id: 'laggi-theme',
      role: 'kayda',
      title: 'Main Laggi',
      layaMultiplier: 2,
      cells: [
        ['dhage', 'ti'], ['na', 'ke'], ['na', 'dhin'], ['na', 'dhage'],
        ['take', 'ti'], ['na', 'ke'], ['na', 'dhin'], ['na', 'dhage'],
      ],
    },
    paltas: [
      {
        id: 'laggi-p1',
        role: 'palta',
        title: 'Ladi 1 — Dha-Ge Dhin-Na Bounce',
        layaMultiplier: 2,
        cells: [
          ['dhage', 'dhin'], ['dhage', 'dhin'], ['dhage', 'ti'], ['na', 'kena'],
          ['take', 'tin'], ['take', 'tin'], ['dhage', 'dhin'], ['na', 'gena'],
        ],
      },
      {
        id: 'laggi-p2',
        role: 'palta',
        title: 'Ladi 2 — Syncopated Kda Accent',
        layaMultiplier: 2,
        cells: [
          ['kda', 'dhin'], ['na', 'dhage'], ['kda', 'tin'], ['na', 'take'],
          ['kda', 'dhin'], ['na', 'dhage'], ['tirakita', 'dhin'], ['na', 'gena'],
        ],
      },
      {
        id: 'laggi-p3',
        role: 'palta',
        title: 'Ladi 3 — Tisra Swing',
        layaMultiplier: 2,
        cells: [
          ['dhage', 'na'], ['dhin', 'dhage'], ['na', 'dhin'], ['na', 'kena'],
          ['take', 'na'], ['tin', 'dhage'], ['na', 'dhin'], ['na', 'gena'],
        ],
      },
    ],
    tihaiSection: {
      id: 'laggi-tihai',
      role: 'tihai',
      title: 'Keherwa Laggi Bedam Tihai',
      layaMultiplier: 2,
      cells: [
        ['dhage', 'tete'], ['kda', 'dha'], ['dha', 'dhage'], ['tete', 'kda'],
        ['dha', 'dha'], ['dhage', 'tete'], ['kda', 'dha'], ['dha', 'dha'],
        ['dha'],
      ],
    },
  },
  ...V6_FOUNDATION_AND_GHARANA_PRESETS,
  ...GURU_NOTEBOOK_PRESETS,
];

/**
 * Resolves a canonical built-in Kayda/Bandish preset from either a raw preset ID
 * or a versioned `seed-vN-<presetId>` database record ID.
 */
export function resolveCanonicalPreset(
  compOrId: string | { id: string }
): ComposedKaydaPreset | undefined {
  const id = typeof compOrId === 'string' ? compOrId : compOrId.id;
  const rawId = id.replace(/^seed-v\d+-/, '');
  return COMPOSED_KAYDA_PRESETS.find((p) => p.id === rawId);
}
