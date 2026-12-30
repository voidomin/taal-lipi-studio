import { ScriptCode } from '../scripts/bolDictionary';

export type LehraRagaId =
  | 'chandrakauns'
  | 'yaman'
  | 'charukeshi'
  | 'bhairavi'
  | 'kirwani'
  | 'khamaj'
  | 'desh'
  | 'pilu'
  | 'malkauns'
  | 'bageshri'
  | 'gavati'
  | 'jog'
  | 'ahir_bhairav'
  | 'nat_bhairav'
  | 'marwa'
  | 'sohini'
  | 'darbari'
  | 'kafi'
  | 'madhuvanti'
  | 'bhupali'
  | 'hamsadhwani'
  | 'bairagi'
  | 'puriya_dhanashree'
  | 'shivranjani'
  | 'bihag'
  | 'yaman_kalyan';

export interface LehraNagmaPreset {
  id: string;
  raga: LehraRagaId;
  taalMatras: number;
  names: Record<ScriptCode, string>;
  mood: Record<ScriptCode, string>;
  matraSwaras: string[][];
  isCustomEdited?: boolean;
}

export const SWARA_SEMITONES_FROM_SA: Record<string, number> = {
  P_: -5,
  d_: -4,
  D_: -3,
  n_: -2,
  N_: -1,
  S: 0,
  r: 1,
  R: 2,
  g: 3,
  G: 4,
  M: 5,
  m: 6,
  P: 7,
  d: 8,
  D: 9,
  n: 10,
  N: 11,
  "S'": 12,
  "r'": 13,
  "R'": 14,
  "g'": 15,
  "G'": 16,
};

/**
 * Pure Hindustani Just Intonation frequency ratios relative to Madhya Sa (1.0).
 */
export const SWARA_JUST_RATIOS: Record<string, number> = {
  P_: 3 / 4,
  d_: 4 / 5,
  D_: 27 / 32,
  n_: 9 / 10,
  N_: 15 / 16,
  S: 1.0,
  r: 16 / 15,
  R: 9 / 8,
  g: 6 / 5,
  G: 5 / 4,
  M: 4 / 3,
  m: 45 / 32,
  P: 3 / 2,
  d: 8 / 5,
  D: 27 / 16,
  n: 9 / 5,
  N: 15 / 8,
  "S'": 2.0,
  "r'": 32 / 15,
  "R'": 9 / 4,
  "g'": 12 / 5,
  "G'": 5 / 2,
};

export function getSwaraJustRatio(swara: string): number {
  if (SWARA_JUST_RATIOS[swara] !== undefined) {
    return SWARA_JUST_RATIOS[swara];
  }
  const semi = SWARA_SEMITONES_FROM_SA[swara] ?? 0;
  return Math.pow(2, semi / 12);
}

export const EDITABLE_SWARA_TOKENS: string[] = [
  'N_', 'S', 'r', 'R', 'g', 'G', 'M', 'm', 'P', 'd', 'D', 'n', 'N', "S'", "R'", "G'", '—',
];

const SWARA_DISPLAY: Record<string, Record<ScriptCode, string>> = {
  '—': { en: '—', kn: '—', hi: '—' },
  P_: { en: '.Pa', kn: '.ಪ', hi: 'प़' },
  d_: { en: '.dha', kn: '.ಧ_', hi: 'ध़॒' },
  D_: { en: '.Dha', kn: '.ಧ', hi: 'ध़' },
  n_: { en: '.ni', kn: '.ನಿ_', hi: 'नि़॒' },
  N_: { en: '.Ni', kn: '.ನಿ', hi: 'नि़' },
  S: { en: 'Sa', kn: 'ಸ', hi: 'सा' },
  r: { en: 're', kn: 'ರಿ_', hi: 'रे॒' },
  R: { en: 'Re', kn: 'ರಿ', hi: 'रे' },
  g: { en: 'ga', kn: 'ಗ_', hi: 'ग॒' },
  G: { en: 'Ga', kn: 'ಗ', hi: 'ग' },
  M: { en: 'Ma', kn: 'ಮ', hi: 'म' },
  m: { en: 'Ma#', kn: 'ಮ#', hi: 'म॑' },
  P: { en: 'Pa', kn: 'ಪ', hi: 'प' },
  d: { en: 'dha', kn: 'ಧ_', hi: 'ध॒' },
  D: { en: 'Dha', kn: 'ಧ', hi: 'ध' },
  n: { en: 'ni', kn: 'ನಿ_', hi: 'नि॒' },
  N: { en: 'Ni', kn: 'ನಿ', hi: 'नि' },
  "S'": { en: "Sa'", kn: "ಸ'", hi: 'सां' },
  "r'": { en: "re'", kn: "ರಿ_'", hi: 'रें॒' },
  "R'": { en: "Re'", kn: "ರಿ'", hi: 'रें' },
  "g'": { en: "ga'", kn: "ಗ_'", hi: 'गं॒' },
  "G'": { en: "Ga'", kn: "ಗ'", hi: 'गं' },
};

export function renderSwaraInScript(swara: string, script: ScriptCode): string {
  return SWARA_DISPLAY[swara]?.[script] ?? swara;
}

export interface LehraRagaMeta {
  id: LehraRagaId;
  names: Record<ScriptCode, string>;
  swarmandalScale: string[]; // Authentic Raga Aroha strings for Swarmandal harp sweep!
}

export const LEHRA_RAGA_LIST: LehraRagaMeta[] = [
  {
    id: 'chandrakauns',
    names: { en: 'Raga Chandrakauns', kn: 'ರಾಗ ಚಂದ್ರಕೌಂಸ್', hi: 'राग चंद्रकौंस' },
    swarmandalScale: ['N_', 'S', 'g', 'M', 'd', 'N', "S'", "g'"],
  },
  {
    id: 'yaman',
    names: { en: 'Raga Yaman', kn: 'ರಾಗ ಯಮನ್', hi: 'राग यमन' },
    swarmandalScale: ['N_', 'R', 'G', 'm', 'D', 'N', "S'", "R'", "G'"],
  },
  {
    id: 'charukeshi',
    names: { en: 'Raga Charukeshi', kn: 'ರಾಗ ಚಾರುಕೇಶಿ', hi: 'राग चारुकेशी' },
    swarmandalScale: ['S', 'R', 'G', 'M', 'P', 'd', 'n', "S'", "R'"],
  },
  {
    id: 'bhairavi',
    names: { en: 'Raga Bhairavi', kn: 'ರಾಗ ಭೈರವಿ', hi: 'राग भैरवी' },
    swarmandalScale: ['S', 'r', 'g', 'M', 'P', 'd', 'n', "S'", "r'"],
  },
  {
    id: 'kirwani',
    names: { en: 'Raga Kirwani', kn: 'ರಾಗ ಕೀರವಾಣಿ', hi: 'राग कीरवाणी' },
    swarmandalScale: ['S', 'R', 'g', 'M', 'P', 'd', 'N', "S'", "R'"],
  },
  {
    id: 'khamaj',
    names: { en: 'Raga Khamaj', kn: 'ರಾಗ ಖಮಾಜ್', hi: 'राग ख़माज' },
    swarmandalScale: ['S', 'G', 'M', 'P', 'D', 'n', 'N', "S'"],
  },
  {
    id: 'desh',
    names: { en: 'Raga Desh', kn: 'ರಾಗ ದೇಶ್', hi: 'राग देश' },
    swarmandalScale: ['S', 'R', 'M', 'P', 'N', "S'", "R'"],
  },
  {
    id: 'pilu',
    names: { en: 'Mishra Pilu', kn: 'ಮಿಶ್ರ ಪೀಲು', hi: 'मिश्र पीलू' },
    swarmandalScale: ['N_', 'S', 'g', 'G', 'M', 'P', 'd', 'N', "S'"],
  },
  {
    id: 'malkauns',
    names: { en: 'Raga Malkauns', kn: 'ರಾಗ ಮಾಲ್ಕೌಂಸ್', hi: 'राग मालकौंस' },
    swarmandalScale: ['n_', 'S', 'g', 'M', 'd', 'n', "S'", "g'"],
  },
  {
    id: 'bageshri',
    names: { en: 'Raga Bageshri', kn: 'ರಾಗ ಬಾಗೇಶ್ರಿ', hi: 'राग बागेश्री' },
    swarmandalScale: ['n_', 'S', 'g', 'M', 'D', 'n', "S'", "R'"],
  },
  {
    id: 'gavati',
    names: { en: 'Raga Gavati', kn: 'ರಾಗ ಗಾವತಿ', hi: 'राग गावती' },
    swarmandalScale: ['S', 'M', 'P', 'n', 'D', 'P', 'G', "S'"],
  },
  {
    id: 'jog',
    names: { en: 'Raga Jog', kn: 'ರಾಗ ಜೋಗ್', hi: 'राग जोग' },
    swarmandalScale: ['S', 'G', 'M', 'P', 'n', "S'", "g'"],
  },
  {
    id: 'ahir_bhairav',
    names: { en: 'Raga Ahir Bhairav', kn: 'ರಾಗ ಅಹಿರ್ ಭೈರವ್', hi: 'राग अहीर भैरव' },
    swarmandalScale: ['S', 'r', 'G', 'M', 'P', 'D', 'n', "S'"],
  },
  {
    id: 'nat_bhairav',
    names: { en: 'Raga Nat Bhairav', kn: 'ರಾಗ ನಟ್ ಭೈರವ್', hi: 'राग नट भैरव' },
    swarmandalScale: ['S', 'R', 'G', 'M', 'd', 'N', "S'", "R'"],
  },
  {
    id: 'marwa',
    names: { en: 'Raga Marwa', kn: 'ರಾಗ ಮಾರ್ವಾ', hi: 'राग मारवा' },
    swarmandalScale: ['D_', 'r', 'G', 'm', 'D', 'N', "r'"],
  },
  {
    id: 'sohini',
    names: { en: 'Raga Sohini', kn: 'ರಾಗ ಸೋಹಿನಿ', hi: 'राग सोहिनी' },
    swarmandalScale: ['S', 'G', 'm', 'D', 'N', "r'", "S'"],
  },
  {
    id: 'darbari',
    names: { en: 'Darbari Kanada', kn: 'ದರ್ಬಾರಿ ಕಾನಡಾ', hi: 'दरबारी कानड़ा' },
    swarmandalScale: ['S', 'R', 'g', 'M', 'P', 'd', 'n', "S'"],
  },
  {
    id: 'kafi',
    names: { en: 'Raga Kafi', kn: 'ರಾಗ ಕಾಫಿ', hi: 'राग काफ़ी' },
    swarmandalScale: ['S', 'R', 'g', 'M', 'P', 'D', 'n', "S'"],
  },
  {
    id: 'madhuvanti',
    names: { en: 'Raga Madhuvanti', kn: 'ರಾಗ ಮಧುವಂತಿ', hi: 'राग मधुवंती' },
    swarmandalScale: ['N_', 'S', 'g', 'm', 'P', 'N', "S'", "R'"],
  },
  {
    id: 'bhupali',
    names: { en: 'Raga Bhupali', kn: 'ರಾಗ ಭೂಪಾಲಿ', hi: 'राग भूपाली' },
    swarmandalScale: ['S', 'R', 'G', 'P', 'D', "S'", "R'", "G'"],
  },
  {
    id: 'hamsadhwani',
    names: { en: 'Raga Hamsadhwani', kn: 'ರಾಗ ಹಂಸಧ್ವನಿ', hi: 'राग हंसध्वनि' },
    swarmandalScale: ['S', 'R', 'G', 'P', 'N', "S'", "R'", "G'"],
  },
  {
    id: 'bairagi',
    names: { en: 'Raga Bairagi', kn: 'ರಾಗ ಬೈರಾಗಿ', hi: 'राग बैरागी' },
    swarmandalScale: ['S', 'r', 'M', 'P', 'n', "S'", "r'"],
  },
  {
    id: 'puriya_dhanashree',
    names: { en: 'Puriya Dhanashree', kn: 'ಪೂರಿಯಾ ಧನಾಶ್ರೀ', hi: 'पूरिया धनाश्री' },
    swarmandalScale: ['N_', 'r', 'G', 'm', 'P', 'd', 'N', "S'"],
  },
  {
    id: 'shivranjani',
    names: { en: 'Raga Shivranjani', kn: 'ರಾಗ ಶಿವರಂಜನಿ', hi: 'राग शिवरंजनी' },
    swarmandalScale: ['S', 'R', 'g', 'P', 'D', "S'", "R'"],
  },
  {
    id: 'bihag',
    names: { en: 'Raga Bihag', kn: 'ರಾಗ ಬಿಹಾಗ್', hi: 'राग बिहाग' },
    swarmandalScale: ['N_', 'S', 'G', 'M', 'P', 'N', "S'", "G'"],
  },
  {
    id: 'yaman_kalyan',
    names: { en: 'Yaman Kalyan', kn: 'ಯಮನ್ ಕಲ್ಯಾಣ್', hi: 'यमन कल्याण' },
    swarmandalScale: ['N_', 'R', 'G', 'M', 'm', 'P', 'D', 'N', "S'"],
  },
];

export type RagaPrahar = 'all' | 'morning' | 'evening' | 'night' | 'pentatonic';

export const RAGA_PRAHAR_OPTIONS: Array<{
  id: RagaPrahar;
  label: string;
  labels: Record<ScriptCode, string>;
}> = [
  { id: 'all', label: 'All (26)', labels: { en: 'All (26)', kn: 'ಎಲ್ಲಾ (26)', hi: 'सभी (26)' } },
  { id: 'morning', label: 'Morning', labels: { en: 'Morning', kn: 'ಪ್ರಾತಃಕಾಲ', hi: 'प्रातः' } },
  { id: 'evening', label: 'Evening', labels: { en: 'Evening', kn: 'ಸಂಜೆ', hi: 'संध्या' } },
  { id: 'night', label: 'Night', labels: { en: 'Night', kn: 'ರಾತ್ರಿ', hi: 'रात्रि' } },
  { id: 'pentatonic', label: 'Pentatonic', labels: { en: 'Pentatonic', kn: 'ಔಡವ', hi: 'औडव' } },
];

const RAGA_PRAHAR_TAGS: Record<LehraRagaId, Exclude<RagaPrahar, 'all'>[]> = {
  bhairavi: ['morning'],
  ahir_bhairav: ['morning'],
  nat_bhairav: ['morning'],
  bairagi: ['morning', 'pentatonic'],
  yaman: ['evening'],
  yaman_kalyan: ['evening'],
  marwa: ['evening'],
  madhuvanti: ['evening'],
  bhupali: ['evening', 'pentatonic'],
  hamsadhwani: ['evening', 'pentatonic'],
  puriya_dhanashree: ['evening'],
  shivranjani: ['evening', 'pentatonic'],
  chandrakauns: ['night', 'pentatonic'],
  malkauns: ['night', 'pentatonic'],
  bageshri: ['night'],
  darbari: ['night'],
  bihag: ['night'],
  sohini: ['night'],
  jog: ['night'],
  charukeshi: ['evening'],
  kirwani: ['night'],
  khamaj: ['night'],
  desh: ['night'],
  pilu: ['evening'],
  gavati: ['evening'],
  kafi: ['evening'],
};

export function filterLehraRagasByPrahar(prahar: RagaPrahar): LehraRagaMeta[] {
  if (prahar === 'all') return LEHRA_RAGA_LIST;
  return LEHRA_RAGA_LIST.filter((r) => RAGA_PRAHAR_TAGS[r.id]?.includes(prahar));
}

export const AUTHENTIC_LEHRA_NAGMAS: LehraNagmaPreset[] = [
  // 16-MATRA NAGMAS (All 20 Ragas!)
  {
    id: 'nagma-chandrakauns-16',
    raga: 'chandrakauns',
    taalMatras: 16,
    names: {
      en: 'Chandrakauns — Classic Concert Solo Nagma',
      kn: 'ಚಂದ್ರಕೌಂಸ್ — ಸಾಂಪ್ರದಾಯಿಕ ತಬಲಾ ಸೋಲೋ ಲೆಹ್ರಾ',
      hi: 'चंद्रकौंस — पारंपरिक तबला सोलो नग़मा',
    },
    mood: {
      en: 'Deep meditative night mood; sustained Sa on Sam with clear 4-beat Mukhra.',
      kn: 'ಗಂಭೀರ ರಾತ್ರಿ ರಾಗ; ಸಮ್ ಮೇಲೆ ದೀರ್ಘ ಸ ನಾದ ಮತ್ತು ಸ್ಪಷ್ಟ ಮುಖ್ರಾ.',
      hi: 'गंभीर रात्रि राग; सम पर दीर्घ सा ठहराव व स्पष्ट मुखड़ा।',
    },
    matraSwaras: [
      ["S'"], ['—'], ['N'], ['d'],
      ['M'], ['—'], ['g', 'M'], ['d'],
      ['N'], ["S'"], ['d'], ['M'],
      ['g'], ['M'], ['d'], ['N'],
    ],
  },
  {
    id: 'nagma-yaman-16',
    raga: 'yaman',
    taalMatras: 16,
    names: {
      en: 'Yaman — Serene Evening Solo Nagma',
      kn: 'ಯಮನ್ — ಸಂಜೆಯ ಮಧುರ ಸೋಲೋ ಲೆಹ್ರಾ',
      hi: 'यमन — मधुर संध्या नग़मा',
    },
    mood: {
      en: 'Graceful Ni-Re-Ga-Ma# arch resolving onto sustained Taar Sa on Sam.',
      kn: 'ನಿ-ರಿ-ಗ-ಮ# ಆರೋಹಣದೊಂದಿಗೆ ಸಮ್ ಮೇಲೆ ನೆಲೆಸುವ ಸುಂದರ ಲೆಹ್ರಾ.',
      hi: 'नि-रे-ग-म॑ की मधुर बढ़त के साथ सम पर विश्राम।',
    },
    matraSwaras: [
      ["S'"], ['—'], ['N'], ['D'],
      ['P'], ['—'], ['m', 'G'], ['R'],
      ['G'], ['m'], ['P'], ['D'],
      ['N', 'D'], ['P', 'm'], ['G', 'R'], ['N'],
    ],
  },
  {
    id: 'nagma-charukeshi-16',
    raga: 'charukeshi',
    taalMatras: 16,
    names: {
      en: 'Charukeshi — Soulful Concert Nagma',
      kn: 'ಚಾರುಕೇಶಿ — ಭಾವಪೂರ್ಣ ಸೋಲೋ ಲೆಹ್ರಾ',
      hi: 'चारुकेशी — भावपूर्ण कंसर्ट नग़मा',
    },
    mood: {
      en: 'Sweet Shuddha Ga with poignant Komal Dha-Ni descent.',
      kn: 'ಶುದ್ಧ ಗಾಂಧಾರ ಮತ್ತು ಕೋಮಲ ಧೈವತ-ನಿಷಾದಗಳ ಮಧುರ ಸಂಗಮ.',
      hi: 'शुद्ध गंधार व कोमल धैवत-निषाद का हृदयस्पर्शी संगम।',
    },
    matraSwaras: [
      ['S'], ['—'], ['R'], ['G'],
      ['M'], ['P'], ['d'], ['P'],
      ['M', 'G'], ['R'], ['G'], ['M'],
      ['P'], ['d', 'n'], ['d', 'P'], ['G', 'R'],
    ],
  },
  {
    id: 'nagma-bhairavi-16',
    raga: 'bhairavi',
    taalMatras: 16,
    names: {
      en: 'Bhairavi — Traditional Finale Solo Nagma',
      kn: 'ಭೈರವಿ — ಸದಾಬಹಾರ್ ಭೈರವಿ ಲೆಹ್ರಾ',
      hi: 'भैरवी — सदाबहार भैरवी नग़मा',
    },
    mood: {
      en: 'Devotional & bright; ideal for both Madhya Kaydas and fast Relas.',
      kn: 'ಕಾಯ್ದಾ ಮತ್ತು ವೇಗದ ರೇಲಾ ಎರಡಕ್ಕೂ ಹೊಂದುವ ಭೈರವಿ ಲೆಹ್ರಾ.',
      hi: 'कायदा व द्रुत रेला दोनों के लिए उपयुक्त भैरवी नग़मा।',
    },
    matraSwaras: [
      ["S'"], ['—'], ["r'", "S'"], ['n'],
      ['d'], ['P'], ['—'], ['M'],
      ['g'], ['r'], ['S'], ['r', 'g'],
      ['M'], ['P'], ['d'], ['n'],
    ],
  },
  {
    id: 'nagma-kirwani-16',
    raga: 'kirwani',
    taalMatras: 16,
    names: {
      en: 'Kirwani — Dramatic Concert Nagma',
      kn: 'ಕೀರವಾಣಿ — ಆಕರ್ಷಕ ಸೋಲೋ ಲೆಹ್ರಾ',
      hi: 'कीरवाणी — आकर्षक सोलो नग़मा',
    },
    mood: {
      en: 'Crisp Shuddha Ni leading strongly into Taar Sa on Beat 1.',
      kn: 'ಶುದ್ಧ ನಿಷಾದದಿಂದ ತಾರ ಸಡ್ಜಕ್ಕೆ ಜಿಗಿಯುವ ತೇಜಸ್ವಿ ಲೆಹ್ರಾ.',
      hi: 'शुद्ध निषाद से तार षड्ज पर सटीक सम दिखाने वाला नग़मा।',
    },
    matraSwaras: [
      ["S'"], ['—'], ['N'], ['d'],
      ['P'], ['—'], ['M'], ['g'],
      ['R'], ['g'], ['M'], ['P'],
      ['d'], ['P', 'M'], ['g', 'R'], ['N'],
    ],
  },
  {
    id: 'nagma-khamaj-16',
    raga: 'khamaj',
    taalMatras: 16,
    names: {
      en: 'Khamaj — Warm Sitarkhani & Thumri Nagma',
      kn: 'ಖಮಾಜ್ — ಲಲಿತ ಶಾಸ್ತ್ರೀಯ ಲೆಹ್ರಾ',
      hi: 'ख़माज — मधुर ठुमरी व सितारखानी नग़मा',
    },
    mood: {
      en: 'Lilt of both Nishads; pairs wonderfully with Sitarkhani & Chanti Kaydas.',
      kn: 'ಚಾಂಟಿ ಕಾಯ್ದಾ ಮತ್ತು ಸಿತಾರ್‌ಖಾನಿ ಪ್ರಕಾರಗಳಿಗೆ ಹೇಳಿಮಾಡಿಸಿದ ಲೆಹ್ರಾ.',
      hi: 'चाँटी कायदे व सितारखानी ठेके के साथ अत्यंत मधुर।',
    },
    matraSwaras: [
      ['G'], ['—'], ['M'], ['P'],
      ['D'], ['n'], ['P'], ['M'],
      ['G'], ['—'], ['M', 'G'], ['R'],
      ['S'], ['N_'], ['S'], ['R'],
    ],
  },
  {
    id: 'nagma-desh-16',
    raga: 'desh',
    taalMatras: 16,
    names: {
      en: 'Desh — Joyous Monsoon Solo Nagma',
      kn: 'ದೇಶ್ — ಉಲ್ಲಾಸಭರಿತ ಲೆಹ್ರಾ',
      hi: 'देश — उल्लासपूर्ण नग़मा',
    },
    mood: {
      en: 'Uplifting Re-Ma-Pa-Ni-Sa ascent & Komal Ni glide.',
      kn: 'ರಿ-ಮ-ಪ-ನಿ-ಸ ಆರೋಹಣ ಮತ್ತು ಕೋಮಲ ನಿಷಾದದ ಸೊಬಗು.',
      hi: 'रे-म-प-नि-सा आरोह व कोमल निषाद की मधुरता।',
    },
    matraSwaras: [
      ["S'"], ['—'], ['n'], ['D'],
      ['P'], ['—'], ['M'], ['G', 'R'],
      ['R'], ['M'], ['P'], ['N'],
      ["S'"], ['n', 'D'], ['P', 'M'], ['G', 'R'],
    ],
  },
  {
    id: 'nagma-pilu-16',
    raga: 'pilu',
    taalMatras: 16,
    names: {
      en: 'Mishra Pilu — Expressive Baithak Nagma',
      kn: 'ಮಿಶ್ರ ಪೀಲು — ಸುಂದರ ಬೈಠಕ್ ಲೆಹ್ರಾ',
      hi: 'मिश्र पीलू — रसमय बैठक नग़मा',
    },
    mood: {
      en: 'Intimate baithak warmth with graceful Ga-Ma-Pa-Ni phrases.',
      kn: 'ಆಪ್ತ ಬೈಠಕ್ ವಾತಾವರಣವನ್ನು ನಿರ್ಮಿಸುವ ಮಿಶ್ರ ಪೀಲು ಲೆಹ್ರಾ.',
      hi: 'आत्मीय बैठक का वातावरण रचने वाला मिश्र पीलू नग़मा।',
    },
    matraSwaras: [
      ['g'], ['—'], ['R'], ['S'],
      ['N_'], ['S'], ['R'], ['M'],
      ['P'], ['—'], ['d', 'P'], ['M'],
      ['g'], ['R'], ['S'], ['N_'],
    ],
  },
  {
    id: 'nagma-malkauns-16',
    raga: 'malkauns',
    taalMatras: 16,
    names: {
      en: 'Malkauns — Profound Midnight Pentatonic Nagma',
      kn: 'ಮಾಲ್ಕೌಂಸ್ — ಗಂಭೀರ ಮಧ್ಯರಾತ್ರಿ ಲೆಹ್ರಾ',
      hi: 'मालकौंस — गंभीर मध्यरात्रि नग़मा',
    },
    mood: {
      en: 'Majestic Ma-Sa resonance (pair with Ma–Sa or Sa–Sa Tanpura!).',
      kn: 'ಮ-ಸ ಸಂವಾದದ ಭವ್ಯ ಲೆಹ್ರಾ (ಮ-ಸ ತಾನ್ಪುರದೊಂದಿಗೆ ಅತ್ಯುತ್ತಮ).',
      hi: 'म-सा संवाद का भव्य नग़मा (म-सा तानपूरे के साथ सर्वोत्तम)।',
    },
    matraSwaras: [
      ['M'], ['—'], ['g'], ['S'],
      ['n_'], ['S'], ['g'], ['M'],
      ['d'], ['n'], ["S'"], ['n'],
      ['d'], ['M'], ['g', 'S'], ['g'],
    ],
  },
  {
    id: 'nagma-bageshri-16',
    raga: 'bageshri',
    taalMatras: 16,
    names: {
      en: 'Bageshri — Lyrical Night Solo Nagma',
      kn: 'ಬಾಗೇಶ್ರಿ — ಮಧುರ ರಾತ್ರಿ ಲೆಹ್ರಾ',
      hi: 'बागेश्री — मधुर रात्रि नग़मा',
    },
    mood: {
      en: 'Classic Ma-ga-Re-Sa repose loved by Delhi & Farrukhabad maestros.',
      kn: 'ದೆಹಲಿ ಮತ್ತು ಫರೂಖಾಬಾದ್ ಕಲಾವಿದರ ನೆಚ್ಚಿನ ಬಾಗೇಶ್ರಿ ಲೆಹ್ರಾ.',
      hi: 'दिल्ली व फ़र्रुख़ाबाद उस्तादों का प्रिय बागेश्री नग़मा।',
    },
    matraSwaras: [
      ['M'], ['—'], ['g'], ['R'],
      ['S'], ['n_'], ['D_'], ['n_'],
      ['S'], ['g'], ['M'], ['D'],
      ['n', 'D'], ['M'], ['g', 'R'], ['g'],
    ],
  },
  {
    id: 'nagma-gavati-16',
    raga: 'gavati',
    taalMatras: 16,
    names: {
      en: 'Gavati — Iconic Ustad Zakir Hussain Solo Nagma',
      kn: 'ಗಾವತಿ — ಪ್ರಸಿದ್ಧ ತಬಲಾ ಸೋಲೋ ಲೆಹ್ರಾ',
      hi: 'गावती — प्रसिद्ध तबला सोलो नग़मा',
    },
    mood: {
      en: 'Famous Pa-Ga-Ma-Re phrasing celebrated in modern Tabla solo recitals.',
      kn: 'ಆಧುನಿಕ ತಬಲಾ ಸೋಲೋ ಕಛೇರಿಗಳಲ್ಲಿ ಅತ್ಯಂತ ಜನಪ್ರಿಯವಾದ ಗಾವತಿ ಲೆಹ್ರಾ.',
      hi: 'आधुनिक तबला सोलो मंचों पर अत्यंत लोकप्रिय गावती नग़मा।',
    },
    matraSwaras: [
      ['P'], ['—'], ['G'], ['M'],
      ['R'], ['S'], ['—'], ['M'],
      ['P'], ['n'], ['D', 'P'], ['M'],
      ['G'], ['M', 'R'], ['S'], ['M'],
    ],
  },
  {
    id: 'nagma-jog-16',
    raga: 'jog',
    taalMatras: 16,
    names: {
      en: 'Jog — Sparkling Dual-Gandhar Concert Nagma',
      kn: 'ಜೋಗ್ — ದ್ವಿ-ಗಾಂಧಾರ ಕಛೇರಿ ಲೆಹ್ರಾ',
      hi: 'जोग — द्वि-गंधार कंसर्ट नग़मा',
    },
    mood: {
      en: 'Electric contrast of Shuddha Ga & Komal ga; energizing for Drut Relas.',
      kn: 'ಶುದ್ಧ ಗ ಮತ್ತು ಕೋಮಲ ಗ ಸಂವಾದ — ವೇಗದ ರೇಲಾಗಳಿಗೆ ಸ್ಫೂರ್ತಿದಾಯಕ.',
      hi: 'शुद्ध ग व कोमल ग का चमत्कार — द्रुत रेला हेतु ऊर्जावान।',
    },
    matraSwaras: [
      ["S'"], ['—'], ['n'], ['P'],
      ['M'], ['G'], ['M'], ['g'],
      ['S'], ['—'], ['G'], ['M'],
      ['P'], ['n'], ['P', 'M'], ['G'],
    ],
  },
  {
    id: 'nagma-ahir-bhairav-16',
    raga: 'ahir_bhairav',
    taalMatras: 16,
    names: {
      en: 'Ahir Bhairav — Golden Morning Riyaaz Nagma',
      kn: 'ಅಹಿರ್ ಭೈರವ್ — ಮುಂಜಾನೆಯ ರಿಯಾಜ್ ಲೆಹ್ರಾ',
      hi: 'अहीर भैरव — प्रातःकालीन रियाज़ नग़मा',
    },
    mood: {
      en: 'Luminous morning blend of Bhairav & Khamaj for early-morning sadhana.',
      kn: 'ಬೆಳಗಿನ ತಬಲಾ ಸಾಧನೆಗೆ ಪ್ರಶಾಂತವಾದ ಅಹಿರ್ ಭೈರವ್ ಲೆಹ್ರಾ.',
      hi: 'प्रातःकालीन तबला साधना हेतु शांत व प्रेरक नग़मा।',
    },
    matraSwaras: [
      ['S'], ['—'], ['r'], ['G'],
      ['M'], ['—'], ['G', 'M'], ['r'],
      ['S'], ['n_'], ['D_'], ['n_'],
      ['r'], ['G'], ['M', 'G'], ['r'],
    ],
  },
  {
    id: 'nagma-nat-bhairav-16',
    raga: 'nat_bhairav',
    taalMatras: 16,
    names: {
      en: 'Nat Bhairav — Grand Concert Solo Nagma',
      kn: 'ನಟ್ ಭೈರವ್ — ಭವ್ಯ ಸೋಲೋ ಲೆಹ್ರಾ',
      hi: 'नट भैरव — भव्य सोलो नग़मा',
    },
    mood: {
      en: 'Heroic Shuddha Re + Komal Dha contrast favored in Benares & Punjab solos.',
      kn: 'ಬನಾರಸ್ ಮತ್ತು ಪಂಜಾಬ್ ಘರಾನಾ ಸೋಲೋಗಳಿಗೆ ಜನಪ್ರಿಯ ನಟ್ ಭೈರವ್ ಲೆಹ್ರಾ.',
      hi: 'बनारस व पंजाब घराने की सोलो प्रस्तुतियों का प्रिय नग़मा।',
    },
    matraSwaras: [
      ["S'"], ['—'], ['N'], ['d'],
      ['M'], ['G'], ['R'], ['G'],
      ['M'], ['—'], ['G', 'M'], ['d'],
      ['N'], ["S'"], ['N', 'd'], ['N'],
    ],
  },
  {
    id: 'nagma-marwa-16',
    raga: 'marwa',
    taalMatras: 16,
    names: {
      en: 'Marwa — Intense Sunset Solo Nagma',
      kn: 'ಮಾರ್ವಾ — ಸಂಧ್ಯಾಕಾಲದ ತೇಜಸ್ವಿ ಲೆಹ್ರಾ',
      hi: 'मारवा — संध्याकालीन तेजस्वी नग़मा',
    },
    mood: {
      en: 'Magnetic Komal Re & Teevra Ma tension (pair with Ni–Sa Tanpura).',
      kn: 'ಕೋಮಲ ರಿ ಮತ್ತು ತೀವ್ರ ಮ ನಾದ (ನಿ-ಸ ತಾನ್ಪುರದೊಂದಿಗೆ ನುಡಿಸಿ).',
      hi: 'कोमल रे व तीव्र म का आकर्षण (नि-सा तानपूरे के साथ बजाएँ)।',
    },
    matraSwaras: [
      ['r'], ['—'], ['N_'], ['D_'],
      ['N_'], ['r'], ['G'], ['m'],
      ['D'], ['—'], ['m', 'G'], ['r'],
      ['G'], ['m'], ['D', 'm'], ['G'],
    ],
  },
  {
    id: 'nagma-sohini-16',
    raga: 'sohini',
    taalMatras: 16,
    names: {
      en: 'Sohini — Soaring Late-Night Drut Nagma',
      kn: 'ಸೋಹಿನಿ — ತಾರ ಸಪ್ತಕದ ಚುರುಕಾದ ಲೆಹ್ರಾ',
      hi: 'सोहिनी — तार सप्तक का तेज़ नग़मा',
    },
    mood: {
      en: 'Crystalline upper-register Taar Sa landing built for high-speed Relas.',
      kn: 'ವೇಗದ ರೇಲಾ ಮತ್ತು ಚಕ್ರದಾರ್ ಅಭ್ಯಾಸಕ್ಕೆ ಅತ್ಯಂತ ಸ್ಪಷ್ಟ ಸಮ್.',
      hi: 'द्रुत रेला व चक्रदार अभ्यास हेतु अत्यंत स्पष्ट तार सा सम।',
    },
    matraSwaras: [
      ["S'"], ['—'], ['N'], ['D'],
      ['m'], ['G'], ['m'], ['D'],
      ['N'], ["S'"], ["r'"], ["S'"],
      ['N', 'D'], ['m', 'G'], ['m', 'D'], ['N'],
    ],
  },
  {
    id: 'nagma-darbari-16',
    raga: 'darbari',
    taalMatras: 16,
    names: {
      en: 'Darbari Kanada — Regal Vilambit & Peshkar Nagma',
      kn: 'ದರ್ಬಾರಿ ಕಾನಡಾ — ಗಂಭೀರ ಪೇಶ್ಕಾರ್ ಲೆಹ್ರಾ',
      hi: 'दरबारी कानड़ा — राजसी पेशकार नग़मा',
    },
    mood: {
      en: 'Deep regal gravitas; unmatched for slow Peshkar and Vilambit Theka.',
      kn: 'ವಿಲಂಬಿತ್ ಥೇಕಾ ಮತ್ತು ಪೇಶ್ಕಾರ್ ಅಭ್ಯಾಸಕ್ಕೆ ರಾಜಗಾಂಭೀರ್ಯದ ಲೆಹ್ರಾ.',
      hi: 'विलंबित ठेका व पेशकार साधना हेतु राजसी गंभीरता।',
    },
    matraSwaras: [
      ['R'], ['—'], ['S'], ['—'],
      ['n_'], ['P_'], ['M', 'P'], ['d'],
      ['n'], ['P'], ['M'], ['P'],
      ['g', 'M'], ['R'], ['S'], ['n_'],
    ],
  },
  {
    id: 'nagma-kafi-16',
    raga: 'kafi',
    taalMatras: 16,
    names: {
      en: 'Kafi — Earthy Folk-Classical & Laggi Nagma',
      kn: 'ಕಾಫಿ — ಮಧುರ ಲಗ್ಗಿ ಮತ್ತು ಥೇಕಾ ಲೆಹ್ರಾ',
      hi: 'काफ़ी — मधुर लग्गी व ठेका नग़मा',
    },
    mood: {
      en: 'Balanced Pa-Re-ga sweetness suited to long steady Kayda sessions.',
      kn: 'ದೀರ್ಘಕಾಲದ ಕಾಯ್ದಾ ಮತ್ತು ಲಗ್ಗಿ ಅಭ್ಯಾಸಕ್ಕೆ ಇಂಪಾದ ಕಾಫಿ ಲೆಹ್ರಾ.',
      hi: 'दीर्घ कायदा व लग्गी रियाज़ के लिए संतुलित व मधुर।',
    },
    matraSwaras: [
      ['P'], ['—'], ['M'], ['g'],
      ['R'], ['—'], ['g', 'M'], ['P'],
      ['D'], ['n'], ['D'], ['P'],
      ['M', 'g'], ['R'], ['g'], ['M'],
    ],
  },
  {
    id: 'nagma-madhuvanti-16',
    raga: 'madhuvanti',
    taalMatras: 16,
    names: {
      en: 'Madhuvanti — Poetic Late-Afternoon Nagma',
      kn: 'ಮಧುವಂತಿ — ಸೊಗಸಾದ ಸಂಜೆಯ ಲೆಹ್ರಾ',
      hi: 'मधुवंती — भावपूर्ण सायंकालीन नग़मा',
    },
    mood: {
      en: 'Komal ga + Teevra Ma charm with crisp Nishad lead into Sam.',
      kn: 'ಕೋಮಲ ಗ ಮತ್ತು ತೀವ್ರ ಮ ಸಂಗಮದೊಂದಿಗೆ ಸ್ಪಷ್ಟ ಸಮ್ ಮುಕ್ತಾಯ.',
      hi: 'कोमल ग व तीव्र म के संगम के साथ स्पष्ट सम।',
    },
    matraSwaras: [
      ['P'], ['—'], ['m'], ['g'],
      ['S'], ['N_'], ['S'], ['g'],
      ['m'], ['P'], ['N'], ["S'"],
      ['N', 'P'], ['m', 'g'], ['m'], ['P'],
    ],
  },
  {
    id: 'nagma-bhupali-16',
    raga: 'bhupali',
    taalMatras: 16,
    names: {
      en: 'Bhupali — Pure Pentatonic Clarity Nagma',
      kn: 'ಭೂಪಾಲಿ — ಶುದ್ಧ ಔಡವ ಶ್ರುತಿ ಲೆಹ್ರಾ',
      hi: 'भूपाली — शुद्ध औडव श्रुति नग़मा',
    },
    mood: {
      en: 'Open Sa-Re-Ga-Pa-Dha consonance that lets Dayan Chanti overtones ring purely.',
      kn: 'ದಾಯನ್ ಚಾಂಟಿ ಶ್ರುತಿಯನ್ನು ನಿಚ್ಚಳವಾಗಿ ಬೆಳಗಿಸುವ ಶುದ್ಧ ಭೂಪಾಲಿ ಲೆಹ್ರಾ.',
      hi: 'दाएँ की चाँटी के स्वर को साफ़ चमकाने वाला शुद्ध भूपाली नग़मा।',
    },
    matraSwaras: [
      ['G'], ['—'], ['R'], ['S'],
      ['D_'], ['S'], ['R'], ['G'],
      ['P'], ['—'], ['D'], ["S'"],
      ['D', 'P'], ['G', 'R'], ['S'], ['R'],
    ],
  },
  {
    id: 'nagma-hamsadhwani-16',
    raga: 'hamsadhwani',
    taalMatras: 16,
    names: {
      en: 'Hamsadhwani — Bright Auspicious Nagma',
      kn: 'ಹಂಸಧ್ವನಿ — ಪ್ರಸನ್ನ ಮಂಗಳಕರ ಲೆಹ್ರಾ',
      hi: 'हंसध्वनि — मंगलमय व उज्ज्वल नग़मा',
    },
    mood: {
      en: 'Crisp pentatonic S-R-G-P-N sparkles cleanly during solo Kaydas & Relas.',
      kn: 'ಕಾಯ್ದಾ ಮತ್ತು ರೇಲಾಗಳಲ್ಲಿ ಸ್ಪಷ್ಟವಾಗಿ ಬೆಳಗುವ ಔಡವ ರಾಗ.',
      hi: 'कायदा व रेला के साथ चमकने वाला स्वच्छ औडव नग़मा।',
    },
    matraSwaras: [
      ["S'"], ['—'], ['N'], ['P'],
      ['G'], ['—'], ['R'], ['S'],
      ['R'], ['G'], ['P'], ['N'],
      ['P', 'G'], ['R', 'S'], ['R'], ['N_'],
    ],
  },
  {
    id: 'nagma-bairagi-16',
    raga: 'bairagi',
    taalMatras: 16,
    names: {
      en: 'Bairagi — Calm Morning Meditative Nagma',
      kn: 'ಬೈರಾಗಿ — ಶಾಂತ ಪ್ರಾತಃಕಾಲದ ಧ್ಯಾನ ಲೆಹ್ರಾ',
      hi: 'बैरागी — शांत प्रातःकालीन नग़मा',
    },
    mood: {
      en: 'Centered Komal Re & Ni austerity ideal for slow Vilambit & Madhya practice.',
      kn: 'ವಿಳಂಬಿತ್ ಮತ್ತು ಮಧ್ಯ ಲಯ ರಿಯಾಜ್‌ಗೆ ಅತ್ಯುತ್ತಮ ಶಾಂತ ನಾದ.',
      hi: 'विलंबित व मध्य लय रियाज़ हेतु अत्यंत शांत प्रातः राग।',
    },
    matraSwaras: [
      ['S'], ['—'], ['r'], ['M'],
      ['P'], ['—'], ['n'], ['P'],
      ['M'], ['—'], ['r'], ['S'],
      ['n_'], ['S'], ['r'], ['M'],
    ],
  },
  {
    id: 'nagma-puriya-dhanashree-16',
    raga: 'puriya_dhanashree',
    taalMatras: 16,
    names: {
      en: 'Puriya Dhanashree — Deep Twilight Nagma',
      kn: 'ಪೂರಿಯಾ ಧನಾಶ್ರೀ — ಗಂಭೀರ ಸಂಧ್ಯಾ ಲೆಹ್ರಾ',
      hi: 'पूरिया धनाश्री — गंभीर संध्या नग़मा',
    },
    mood: {
      en: 'Rich dusk tension resolving gracefully from Komal Re & Teevra Ma to Sa.',
      kn: 'ಕೋಮಲ ರಿ ಮತ್ತು ತೀವ್ರ ಮದೊಂದಿಗೆ ಸಂಧ್ಯಾಕಾಲದ ಭಾವಪೂರ್ಣ ಲೆಹ್ರಾ.',
      hi: 'कोमल रे और तीव्र म के साथ संध्याकालीन गंभीर भाव।',
    },
    matraSwaras: [
      ['P'], ['—'], ['d'], ['P'],
      ['m'], ['G'], ['r'], ['G'],
      ['m'], ['P'], ['d'], ['N'],
      ["S'"], ['N', 'd'], ['P', 'm'], ['G', 'r'],
    ],
  },
  {
    id: 'nagma-shivranjani-16',
    raga: 'shivranjani',
    taalMatras: 16,
    names: {
      en: 'Shivranjani — Expressive Evening Nagma',
      kn: 'ಶಿವರಂಜನಿ — ಭಾವಪೂರ್ಣ ಸಂಜೆಯ ಲೆಹ್ರಾ',
      hi: 'शिवरंजनी — भावुक संध्या नग़मा',
    },
    mood: {
      en: 'Poignant Komal Ga contour ideal for expressive solo & slow Dadra/Teentaal.',
      kn: 'ಕೋಮಲ ಗಾಂಧಾರದ ಮಧುರ ಭಾವದೊಂದಿಗೆ ಮನಸ್ಪರ್ಶಿ ಲೆಹ್ರಾ.',
      hi: 'कोमल गंधार की कोमलता से भरा भावपूर्ण नग़मा।',
    },
    matraSwaras: [
      ['S'], ['—'], ['R'], ['g'],
      ['P'], ['—'], ['D'], ['P'],
      ['g'], ['R'], ['S'], ['D_'],
      ['S'], ['R'], ['g'], ['P'],
    ],
  },
  {
    id: 'nagma-bihag-16',
    raga: 'bihag',
    taalMatras: 16,
    names: {
      en: 'Bihag — Lyrical Late-Evening Nagma',
      kn: 'ಬಿಹಾಗ್ — ಲಯಬದ್ಧ ರಾತ್ರಿಯ ಲೆಹ್ರಾ',
      hi: 'बिहाग — मधुर रात्रि नग़मा',
    },
    mood: {
      en: 'Flowing classical elegance anchored around Shuddha Ga & Pancham.',
      kn: 'ಶುದ್ಧ ಗ ಮತ್ತು ಪಂಚಮದ ಸುತ್ತ ಹರಿಯುವ ಸೊಗಸಾದ ಲೆಹ್ರಾ.',
      hi: 'शुद्ध ग और पंचम के इर्द-गिर्द बहता सुरीला नग़मा।',
    },
    matraSwaras: [
      ['G'], ['—'], ['M'], ['P'],
      ['N'], ["S'"], ['—'], ['N'],
      ['D'], ['P'], ['m'], ['G'],
      ['M'], ['G'], ['R'], ['S'],
    ],
  },
  {
    id: 'nagma-yaman-kalyan-16',
    raga: 'yaman_kalyan',
    taalMatras: 16,
    names: {
      en: 'Yaman Kalyan — Classical Dual-Ma Nagma',
      kn: 'ಯಮನ್ ಕಲ್ಯಾಣ್ — ಶಾಸ್ತ್ರೀಯ ಉಭಯ ಮಧ್ಯಮ ಲೆಹ್ರಾ',
      hi: 'यमन कल्याण — शास्त्रीय उभय मध्यम नग़मा',
    },
    mood: {
      en: 'Traditional evening solo blending Teevra Ma ascent with gentle Shuddha Ma touch.',
      kn: 'ತೀವ್ರ ಮ ಆರೋಹಣದೊಂದಿಗೆ ಮೃದು ಶುದ್ಧ ಮ ಸ್ಪರ್ಶವಿರುವ ಸಾಂಪ್ರದಾಯಿಕ ಲೆಹ್ರಾ.',
      hi: 'तीव्र म की बढ़त और शुद्ध म के मधुर स्पर्श के साथ पारंपरिक नग़मा।',
    },
    matraSwaras: [
      ["S'"], ['—'], ['N'], ['D'],
      ['P'], ['m'], ['G'], ['M'],
      ['G'], ['R'], ['N_'], ['R'],
      ['G'], ['m'], ['P'], ['N'],
    ],
  },

  // DEDICATED 10, 12, 7, 8, 6, 14 MATRA NAGMAS
  {
    id: 'nagma-yaman-10',
    raga: 'yaman',
    taalMatras: 10,
    names: {
      en: 'Yaman — Jhaptaal (2+3+2+3) Nagma',
      kn: 'ಯಮನ್ — ಝಪ್‌ತಾಲ್ (೧೦ ಮಾತ್ರೆ) ಲೆಹ್ರಾ',
      hi: 'यमन — झपताल (१० मात्रा) नग़मा',
    },
    mood: { en: 'Phrased in 2+3+2+3 Khanda swing.', kn: '೨+೩+೨+೩ ನಡಿಗೆಯ ಯಮನ್ ಲೆಹ್ರಾ.', hi: '२+३+२+३ छंद में निबद्ध यमन नग़मा।' },
    matraSwaras: [
      ["S'"], ['—'],
      ['N'], ['D'], ['P'],
      ['m'], ['G'],
      ['R'], ['G'], ['N'],
    ],
  },
  {
    id: 'nagma-chandrakauns-10',
    raga: 'chandrakauns',
    taalMatras: 10,
    names: {
      en: 'Chandrakauns — Jhaptaal Nagma',
      kn: 'ಚಂದ್ರಕೌಂಸ್ — ಝಪ್‌ತಾಲ್ ಲೆಹ್ರಾ',
      hi: 'चंद्रकौंस — झपताल नग़मा',
    },
    mood: { en: 'Deep sustained Sam on Jhaptaal Beat 1.', kn: 'ಝಪ್‌ತಾಲ್ ಸಮ್ ಮೇಲೆ ಗಂಭೀರ ಸ ನಾದ.', hi: 'झपताल सम पर गंभीर सा ठहराव।' },
    matraSwaras: [
      ["S'"], ['—'],
      ['N'], ['d'], ['M'],
      ['g'], ['M'],
      ['d'], ['N', 'd'], ['N'],
    ],
  },
  {
    id: 'nagma-chandrakauns-12',
    raga: 'chandrakauns',
    taalMatras: 12,
    names: {
      en: 'Chandrakauns — Ektaal (12m) Nagma',
      kn: 'ಚಂದ್ರಕೌಂಸ್ — ಏಕ್‌ತಾಲ್ (೧೨ ಮಾತ್ರೆ) ಲೆಹ್ರಾ',
      hi: 'चंद्रकौंस — एकताल (१२ मात्रा) नग़मा',
    },
    mood: { en: 'Majestic 12-beat cycle with 2-beat Sam sustain.', kn: '೧೨ ಮಾತ್ರೆಯ ಗಂಭೀರ ಏಕ್‌ತಾಲ್ ಲೆಹ್ರಾ.', hi: '१२ मात्रा एकताल नग़मा।' },
    matraSwaras: [
      ["S'"], ['—'],
      ['N'], ['d'],
      ['M'], ['—'],
      ['g'], ['M'],
      ['d'], ['N'],
      ['d', 'M'], ['N'],
    ],
  },
  {
    id: 'nagma-bhairavi-12',
    raga: 'bhairavi',
    taalMatras: 12,
    names: {
      en: 'Bhairavi — Ektaal / Chautaal Nagma',
      kn: 'ಭೈರವಿ — ಏಕ್‌ತಾಲ್ / ಚೌತಾಲ್ ಲೆಹ್ರಾ',
      hi: 'भैरवी — एकताल / चौताल नग़मा',
    },
    mood: { en: 'Traditional 12-beat Bhairavi Lehra.', kn: 'ಏಕ್‌ತಾಲ್ ಮತ್ತು ಚೌತಾಲ್‌ಗೆ ಹೊಂದುವ ಭೈರವಿ ಲೆಹ್ರಾ.', hi: 'एकताल व चौताल हेतु भैरवी नग़मा।' },
    matraSwaras: [
      ['S'], ['—'],
      ['r'], ['g'],
      ['M'], ['P'],
      ['d'], ['P'],
      ['M'], ['g'],
      ['r'], ['N_'],
    ],
  },
  {
    id: 'nagma-bhairavi-7',
    raga: 'bhairavi',
    taalMatras: 7,
    names: {
      en: 'Bhairavi — Rupak (3+2+2) Nagma',
      kn: 'ಭೈರವಿ — ರೂಪಕ್ (೩+೨+೨) ಲೆಹ್ರಾ',
      hi: 'भैरवी — रूपक (३+२+२) नग़मा',
    },
    mood: { en: '3+2+2 phrasing highlighting Beat 1 & Beat 4.', kn: '೩+೨+೨ ರೂಪಕ್ ಲಯಕ್ಕೆ ಸೊಗಸಾದ ಭೈರವಿ ಲೆಹ್ರಾ.', hi: '३+२+२ रूपक छंद में भैरवी नग़मा।' },
    matraSwaras: [
      ['g'], ['—'], ['r'],
      ['S'], ['r'],
      ['g'], ['M'],
    ],
  },
  {
    id: 'nagma-yaman-7',
    raga: 'yaman',
    taalMatras: 7,
    names: {
      en: 'Yaman — Rupak (3+2+2) Nagma',
      kn: 'ಯಮನ್ — ರೂಪಕ್ ಲೆಹ್ರಾ',
      hi: 'यमन — रूपक नग़मा',
    },
    mood: { en: 'Sweet Gandhar opening on Beat 1.', kn: 'ಗಾಂಧಾರದೊಂದಿಗೆ ಪ್ರಾರಂಭವಾಗುವ ರೂಪಕ್ ಲೆಹ್ರಾ.', hi: 'गंधार से खुलने वाला रूपक नग़मा।' },
    matraSwaras: [
      ['G'], ['—'], ['R'],
      ['S'], ['N_'],
      ['R'], ['G', 'm'],
    ],
  },
  {
    id: 'nagma-pilu-8',
    raga: 'pilu',
    taalMatras: 8,
    names: {
      en: 'Mishra Pilu — Keherwa & Laggi Nagma',
      kn: 'ಮಿಶ್ರ ಪೀಲು — ಕಹೆರ್ವಾ ಮತ್ತು ಲಗ್ಗಿ ಲೆಹ್ರಾ',
      hi: 'मिश्र पीलू — कहरवा व लग्गी नग़मा',
    },
    mood: { en: 'Built for Keherwa prakars & sparkling Laggis.', kn: 'ಕಹೆರ್ವಾ ಪ್ರಕಾರ ಮತ್ತು ಲಗ್ಗಿ ಅಭ್ಯಾಸಕ್ಕೆ ಅತ್ಯುತ್ತಮ.', hi: 'कहरवा व लग्गी रियाज़ हेतु सर्वोत्तम।' },
    matraSwaras: [
      ['g'], ['—'], ['R'], ['S'],
      ['N_'], ['S'], ['R', 'M'], ['P', 'M'],
    ],
  },
  {
    id: 'nagma-khamaj-6',
    raga: 'khamaj',
    taalMatras: 6,
    names: {
      en: 'Khamaj — Dadra (3+3) Lilt Nagma',
      kn: 'ಖಮಾಜ್ — ದಾದ್ರಾ (೩+೩) ಲೆಹ್ರಾ',
      hi: 'ख़माज — दादरा (३+३) नग़मा',
    },
    mood: { en: 'Graceful 3+3 Dadra & Khemta accompaniment.', kn: '೩+೩ ದಾದ್ರಾ ಮತ್ತು ಖೇಮ್ಟಾ ಅಭ್ಯಾಸಕ್ಕಾಗಿ.', hi: '३+३ दादरा एवं खेमटा संगति हेतु।' },
    matraSwaras: [
      ['G'], ['—'], ['M'],
      ['P'], ['M', 'G'], ['R'],
    ],
  },
  {
    id: 'nagma-desh-14',
    raga: 'desh',
    taalMatras: 14,
    names: {
      en: 'Desh — 14-Matra (Deepchandi / Dhamar / Jhoomra) Nagma',
      kn: 'ದೇಶ್ — ೧೪-ಮಾತ್ರೆಯ (ದೀಪ್‌ಚಂದಿ / ಧಮಾರ್ / ಝೂಮ್ರಾ) ಲೆಹ್ರಾ',
      hi: 'देश — १४-मात्रा (दीपचंदी / धमार / झूमरा) नग़मा',
    },
    mood: { en: 'Flowing 14-beat cycle with clear Sam sustain.', kn: '೧೪ ಮಾತ್ರೆಯ ತಾಳಗಳಿಗೆ ಹೊಂದುವ ಮಧುರ ಲೆಹ್ರಾ.', hi: '१४ मात्रा के तालों हेतु मधुर नग़मा।' },
    matraSwaras: [
      ["S'"], ['—'], ['n'],
      ['D'], ['P'], ['—'], ['M'],
      ['G'], ['R'], ['M'],
      ['P'], ['N'], ['n', 'D'], ['P', 'M'],
    ],
  },
];

const CUSTOM_NAGMA_STORAGE_KEY = 'taal_lipi_custom_nagmas_v1';

function readCustomNagmasMap(): Record<string, string[][]> {
  try {
    if (typeof localStorage === 'undefined') return {};
    const raw = localStorage.getItem(CUSTOM_NAGMA_STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as Record<string, string[][]>;
  } catch {
    return {};
  }
}

export function saveCustomNagmaSwaras(
  raga: LehraRagaId,
  totalMatras: number,
  matraSwaras: string[][]
) {
  try {
    if (typeof localStorage === 'undefined') return;
    const safeMatras = Math.max(1, Math.min(64, Math.floor(totalMatras)));
    const safeCells = matraSwaras
      .slice(0, 64)
      .map((cell) => cell.slice(0, 16).map((tok) => String(tok).slice(0, 12)));
    const map = readCustomNagmasMap();
    const safeKey = `${String(raga).replace(/[^a-z0-9_]/gi, '')}_${safeMatras}`;
    map[safeKey] = safeCells;
    localStorage.setItem(CUSTOM_NAGMA_STORAGE_KEY, JSON.stringify(map));
  } catch {
    // Ignore storage errors
  }
}

export function resetCustomNagmaSwaras(raga: LehraRagaId, totalMatras: number) {
  try {
    if (typeof localStorage === 'undefined') return;
    const map = readCustomNagmasMap();
    delete map[`${raga}_${totalMatras}`];
    localStorage.setItem(CUSTOM_NAGMA_STORAGE_KEY, JSON.stringify(map));
  } catch {
    // Ignore
  }
}

export function resolveLehraForTaal(
  raga: LehraRagaId,
  totalMatras: number
): LehraNagmaPreset {
  const customMap = readCustomNagmasMap();
  const customCells = customMap[`${raga}_${totalMatras}`];

  const exact = AUTHENTIC_LEHRA_NAGMAS.find(
    (n) => n.raga === raga && n.taalMatras === totalMatras
  );

  if (exact) {
    if (Array.isArray(customCells) && customCells.length === totalMatras) {
      return { ...exact, matraSwaras: customCells, isCustomEdited: true };
    }
    return exact;
  }

  const sameCycleAnyRaga =
    AUTHENTIC_LEHRA_NAGMAS.find((n) => n.raga === raga && n.taalMatras === 16) ??
    AUTHENTIC_LEHRA_NAGMAS[0];

  const src = sameCycleAnyRaga.matraSwaras;
  let adapted: string[][] = [];

  if (totalMatras === src.length) {
    adapted = src;
  } else if (totalMatras < src.length) {
    const headCount = Math.max(2, Math.ceil(totalMatras / 2));
    const tailCount = totalMatras - headCount;
    adapted = [
      ...src.slice(0, headCount),
      ...src.slice(src.length - tailCount),
    ];
  } else {
    for (let i = 0; i < totalMatras; i++) {
      adapted.push(src[i % src.length]);
    }
  }

  if (Array.isArray(customCells) && customCells.length === totalMatras) {
    return {
      ...sameCycleAnyRaga,
      taalMatras: totalMatras,
      matraSwaras: customCells,
      isCustomEdited: true,
    };
  }

  return {
    ...sameCycleAnyRaga,
    taalMatras: totalMatras,
    matraSwaras: adapted,
  };
}

/**
 * iShala-Style Tempo-Adaptive Nagma Phrasing:
 * - Drut / Ati-Drut (>= 168 BPM): Streamlines busy 2-swara inner subdivisions on early beats
 *   so fast Rela/Chakradar accompaniment stays spacious, while preserving the 4-beat Sam Mukhra!
 * - Vilambit (<= 58 BPM): Gently subdivides the final approach beat before Sam with an authentic
 *   pickup grace swara if it was static, keeping wide 1+ second beats rhythmically anchored.
 */
export function adaptNagmaCellsForTempo(
  cells: string[][],
  bpm: number,
  isCustomEdited = false
): string[][] {
  if (isCustomEdited) return cells;

  const M = cells.length;
  if (bpm >= 168) {
    const mukhraStart = Math.max(2, M - 4);
    return cells.map((c, idx) => {
      if (idx < mukhraStart && c.length > 1) {
        return [c[0]];
      }
      return c;
    });
  }

  if (bpm <= 58 && M >= 6) {
    const lastIdx = M - 1;
    const lastCell = cells[lastIdx];
    const samSwara = cells[0]?.[0] ?? "S'";
    if (lastCell && lastCell.length === 1 && lastCell[0] !== '—' && samSwara !== '—') {
      const copy = cells.map((c) => [...c]);
      copy[lastIdx] = [lastCell[0], lastCell[0]];
      return copy;
    }
  }

  return cells;
}

export const CHROMATIC_SWARA_TOKENS = [
  'S',
  'r',
  'R',
  'g',
  'G',
  'M',
  'm',
  'P',
  'd',
  'D',
  'n',
  'N',
] as const;

const SWARA_BASE_INDEX: Record<string, number> = {
  P_: 7,
  d_: 8,
  D_: 9,
  n_: 10,
  N_: 11,
  S: 0,
  r: 1,
  R: 2,
  g: 3,
  G: 4,
  M: 5,
  m: 6,
  P: 7,
  d: 8,
  D: 9,
  n: 10,
  N: 11,
  "S'": 0,
  "r'": 1,
  "R'": 2,
  "g'": 3,
  "G'": 4,
};

export function getRagaScaleIndices(ragaId: LehraRagaId): Set<number> {
  const raga = LEHRA_RAGA_LIST.find((r) => r.id === ragaId) ?? LEHRA_RAGA_LIST[0];
  const indices = new Set<number>([0]);
  for (const tok of raga.swarmandalScale) {
    const idx = SWARA_BASE_INDEX[tok];
    if (idx !== undefined) indices.add(idx);
  }
  return indices;
}

/**
 * Returns the clean 1-octave ascending Madhya-Saptak Aroha of the chosen Raga ending on Sa' (`S'`).
 */
export function getRagaArohaTokens(ragaId: LehraRagaId): string[] {
  const indices = Array.from(getRagaScaleIndices(ragaId)).sort((a, b) => a - b);
  return [...indices.map((i) => CHROMATIC_SWARA_TOKENS[i]), "S'"];
}

export type VocalAlankarPatternId =
  | 'aroha_avaroha'
  | 'three_step'
  | 'four_step'
  | 'merukhand_skip'
  | 'kharaj_nyas';

export interface VocalAlankarPreset {
  id: VocalAlankarPatternId;
  names: Record<ScriptCode, string>;
  hint: Record<ScriptCode, string>;
}

export const VOCAL_ALANKAR_PATTERNS: VocalAlankarPreset[] = [
  {
    id: 'aroha_avaroha',
    names: {
      en: '1. Shuddha Aroha–Avaroha',
      kn: '೧. ಆರೋಹ–ಅವರೋಹ',
      hi: '१. आरोह–अवरोह',
    },
    hint: {
      en: 'S R G M P D N S\' · Pure ascending & descending scale',
      kn: 'ಸ ರಿ ಗ ಮ ಪ ಧ ನಿ ಸ\' · ರಾಗದ ಶುದ್ಧ ಆರೋಹ-ಅವರೋಹ',
      hi: 'सा रे ग म प ध नि सां · राग का शुद्ध आरोह-अवरोह',
    },
  },
  {
    id: 'three_step',
    names: {
      en: '2. 3-Note Alankar (1-2-3)',
      kn: '೨. ೩-ಸ್ವರ ಅಲಂಕಾರ',
      hi: '२. ३-स्वर अलंकार',
    },
    hint: {
      en: 'S R G | R G M | G M P… builds smooth step transitions',
      kn: 'ಸ ರಿ ಗ | ರಿ ಗ ಮ | ಗ ಮ ಪ… ಮೃದು ಸ್ವರ ಚಲನೆ',
      hi: 'सा रे ग | रे ग म | ग म प… सहज स्वर संचरण',
    },
  },
  {
    id: 'four_step',
    names: {
      en: '3. 4-Note Alankar (1-2-3-4)',
      kn: '೩. ೪-ಸ್ವರ ಅಲಂಕಾರ',
      hi: '३. ४-स्वर अलंकार',
    },
    hint: {
      en: 'S R G M | R G M P… aligns squarely to 4-beat Chhand',
      kn: 'ಸ ರಿ ಗ ಮ | ರಿ ಗ ಮ ಪ… ಚತುಸ್ರ ಗತಿಗೆ ಪೂರಕ',
      hi: 'सा रे ग म | रे ग म प… चतस्र छंद के अनुकूल',
    },
  },
  {
    id: 'merukhand_skip',
    names: {
      en: '4. Merukhand Wave (1-3-2-4)',
      kn: '೪. ಮೇರುಖಂಡ ತರಂಗ (೧-೩-೨-೪)',
      hi: '४. मेरुखंड तरंग (१-३-२-४)',
    },
    hint: {
      en: 'S G R M | R M G P… strengthens interval jump accuracy',
      kn: 'ಸ ಗ ರಿ ಮ | ರಿ ಮ ಗ ಪ… ದೂರದ ಸ್ವರ ಹಿಡಿತಕ್ಕೆ ಉತ್ತಮ',
      hi: 'सा ग रे म | रे म ग प… अंतराल शुद्धता हेतु',
    },
  },
  {
    id: 'kharaj_nyas',
    names: {
      en: '5. Kharaj & Nyas Anchor',
      kn: '೫. ಖರಜ್ ಮತ್ತು ನ್ಯಾಸ ಸಾಧನೆ',
      hi: '५. खरज एवं न्यास साधना',
    },
    hint: {
      en: '.Pa .Ni Sa | Sa Pa Sa\' · Deep voice stability on Sa & Pa',
      kn: '.ಪ .ನಿ ಸ | ಸ ಪ ಸ\' · ಮಂದ್ರ ಮತ್ತು ಸ್ಥಾಯಿ ಸ್ವರ ಭದ್ರತೆ',
      hi: '.प .नि सा | सा प सां · मंद्र व स्थायी स्वर स्थिरता',
    },
  },
];

export function buildRagaAlankarSequence(
  ragaId: LehraRagaId,
  patternId: VocalAlankarPatternId
): string[] {
  const aroha = getRagaArohaTokens(ragaId);
  const avaroha = [...aroha].reverse();

  if (patternId === 'aroha_avaroha') {
    return [...aroha, ...avaroha];
  }

  if (patternId === 'three_step') {
    const up: string[] = [];
    for (let i = 0; i <= aroha.length - 3; i++) {
      up.push(aroha[i], aroha[i + 1], aroha[i + 2]);
    }
    const down: string[] = [];
    for (let i = 0; i <= avaroha.length - 3; i++) {
      down.push(avaroha[i], avaroha[i + 1], avaroha[i + 2]);
    }
    return [...up, ...down];
  }

  if (patternId === 'four_step') {
    const up: string[] = [];
    for (let i = 0; i <= aroha.length - 4; i++) {
      up.push(aroha[i], aroha[i + 1], aroha[i + 2], aroha[i + 3]);
    }
    const down: string[] = [];
    for (let i = 0; i <= avaroha.length - 4; i++) {
      down.push(avaroha[i], avaroha[i + 1], avaroha[i + 2], avaroha[i + 3]);
    }
    return [...up, ...down];
  }

  if (patternId === 'merukhand_skip') {
    const up: string[] = [];
    for (let i = 0; i <= aroha.length - 4; i++) {
      up.push(aroha[i], aroha[i + 2], aroha[i + 1], aroha[i + 3]);
    }
    const down: string[] = [];
    for (let i = 0; i <= avaroha.length - 4; i++) {
      down.push(avaroha[i], avaroha[i + 2], avaroha[i + 1], avaroha[i + 3]);
    }
    return [...up, ...down];
  }

  // Kharaj & Nyas anchor sequence using Raga's lower/middle lead tone
  const leadBelow = aroha.includes('N') ? 'N_' : aroha.includes('n') ? 'n_' : 'D_';
  const medNote = aroha[Math.min(2, aroha.length - 2)] ?? 'G';
  const highOrPa = aroha.includes('P') ? 'P' : aroha[Math.max(1, aroha.length - 2)] ?? "S'";
  return ['P_', leadBelow, 'S', 'S', medNote, highOrPa, "S'", highOrPa, medNote, 'S', leadBelow, 'P_', 'S'];
}
