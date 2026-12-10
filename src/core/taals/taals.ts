import { ScriptCode } from '../scripts/bolDictionary';

export type AngMarker =
  | { kind: 'sam'; symbol: '×'; label: string }
  | { kind: 'tali'; symbol: string; number: number; label: string }
  | { kind: 'khali'; symbol: '0'; label: string };

export interface VibhagSpec {
  beats: number;
  marker: AngMarker;
}

export interface TaalDefinition {
  id: string;
  name: string;
  nameKn: string;
  nameHi: string;
  matras: number;
  jati: string;
  jatiLabels: Record<ScriptCode, string>;
  description: string;
  descriptions: Record<ScriptCode, string>;
  vibhags: VibhagSpec[];
  theka: string[][];
  isCustom?: boolean;
}

export interface MatraMeta {
  matraNumber: number;
  vibhagIndex: number;
  beatInVibhag: number;
  isVibhagStart: boolean;
  marker?: AngMarker;
}

export const TAALS: TaalDefinition[] = [
  {
    id: 'teentaal',
    name: 'Teentaal',
    nameKn: 'ತೀನ್‌ತಾಲ್',
    nameHi: 'तीनताल',
    matras: 16,
    jati: 'Chatusra (4+4+4+4)',
    jatiLabels: { en: '4+4+4+4', kn: '೪+೪+೪+೪', hi: '४+४+४+४' },
    description: '16 matras · 4 vibhags · Sam on 1, Tali on 5 & 13, Khali on 9',
    descriptions: {
      en: '16 Matras · 4 Vibhags (4+4+4+4) · Sam 1, Tali 5 & 13, Khali 9',
      kn: '೧೬ ಮಾತ್ರೆಗಳು · ೪ ವಿಭಾಗ (೪+೪+೪+೪) · ಸಮ್ ೧, ತಾಳಿ ೫, ೧೩, ಖಾಲಿ ೯',
      hi: '१६ मात्राएँ · ४ विभाग (४+४+४+४) · सम १, ताली ५ व १३, खाली ९',
    },
    vibhags: [
      { beats: 4, marker: { kind: 'sam', symbol: '×', label: 'Sam (1)' } },
      { beats: 4, marker: { kind: 'tali', symbol: '2', number: 2, label: '2nd Tali (5)' } },
      { beats: 4, marker: { kind: 'khali', symbol: '0', label: 'Khali (9)' } },
      { beats: 4, marker: { kind: 'tali', symbol: '3', number: 3, label: '3rd Tali (13)' } },
    ],
    theka: [
      ['dha'], ['dhin'], ['dhin'], ['dha'],
      ['dha'], ['dhin'], ['dhin'], ['dha'],
      ['dha'], ['tin'], ['tin'], ['ta'],
      ['ta'], ['dhin'], ['dhin'], ['dha'],
    ],
  },
  {
    id: 'jhaptaal',
    name: 'Jhaptaal',
    nameKn: 'ಝಪ್‌ತಾಲ್',
    nameHi: 'झपताल',
    matras: 10,
    jati: 'Khanda (2+3+2+3)',
    jatiLabels: { en: '2+3+2+3', kn: '೨+೩+೨+೩', hi: '२+३+२+३' },
    description: '10 matras · 4 vibhags · Sam 1, Tali 3 & 8, Khali 6',
    descriptions: {
      en: '10 Matras · 4 Vibhags (2+3+2+3) · Sam 1, Tali 3 & 8, Khali 6',
      kn: '೧೦ ಮಾತ್ರೆಗಳು · ೪ ವಿಭಾಗ (೨+೩+೨+೩) · ಸಮ್ ೧, ತಾಳಿ ೩, ೮, ಖಾಲಿ ೬',
      hi: '१० मात्राएँ · ४ विभाग (२+३+२+३) · सम १, ताली ३ व ८, खाली ६',
    },
    vibhags: [
      { beats: 2, marker: { kind: 'sam', symbol: '×', label: 'Sam (1)' } },
      { beats: 3, marker: { kind: 'tali', symbol: '2', number: 2, label: '2nd Tali (3)' } },
      { beats: 2, marker: { kind: 'khali', symbol: '0', label: 'Khali (6)' } },
      { beats: 3, marker: { kind: 'tali', symbol: '3', number: 3, label: '3rd Tali (8)' } },
    ],
    theka: [
      ['dhi'], ['na'], ['dhi'], ['dhi'], ['na'],
      ['ti'], ['na'], ['dhi'], ['dhi'], ['na'],
    ],
  },
  {
    id: 'ektaal',
    name: 'Ektaal',
    nameKn: 'ಏಕ್‌ತಾಲ್',
    nameHi: 'एकताल',
    matras: 12,
    jati: 'Chatusra (2×6)',
    jatiLabels: { en: '2+2+2+2+2+2', kn: '೨+೨+೨+೨+೨+೨', hi: '२+२+२+२+२+२' },
    description: '12 matras · 6 vibhags · Sam 1, Khali 3 & 7, Tali 5, 9 & 11',
    descriptions: {
      en: '12 Matras · 6 Vibhags · Sam 1, Khali 3 & 7, Tali 5, 9 & 11',
      kn: '೧೨ ಮಾತ್ರೆಗಳು · ೬ ವಿಭಾಗ · ಸಮ್ ೧, ಖಾಲಿ ೩, ೭, ತಾಳಿ ೫, ೯, ೧೧',
      hi: '१२ मात्राएँ · ६ विभाग · सम १, खाली ३ व ७, ताली ५, ९ व ११',
    },
    vibhags: [
      { beats: 2, marker: { kind: 'sam', symbol: '×', label: 'Sam (1)' } },
      { beats: 2, marker: { kind: 'khali', symbol: '0', label: 'Khali (3)' } },
      { beats: 2, marker: { kind: 'tali', symbol: '2', number: 2, label: 'Tali (5)' } },
      { beats: 2, marker: { kind: 'khali', symbol: '0', label: 'Khali (7)' } },
      { beats: 2, marker: { kind: 'tali', symbol: '3', number: 3, label: 'Tali (9)' } },
      { beats: 2, marker: { kind: 'tali', symbol: '4', number: 4, label: 'Tali (11)' } },
    ],
    theka: [
      ['dhin'], ['dhin'], ['dhage'], ['tirakita'], ['tun'], ['na'],
      ['kat'], ['ta'], ['dhage'], ['tirakita'], ['dhin'], ['na'],
    ],
  },
  {
    id: 'rupak',
    name: 'Rupak',
    nameKn: 'ರೂಪಕ್',
    nameHi: 'रूपक',
    matras: 7,
    jati: '3+2+2',
    jatiLabels: { en: '3+2+2', kn: '೩+೨+೨', hi: '३+२+२' },
    description: '7 matras · 3 vibhags · Sam/Khali 1, Tali 4 & 6',
    descriptions: {
      en: '7 Matras · 3 Vibhags (3+2+2) · Sam/Khali 1, Tali 4 & 6',
      kn: '೭ ಮಾತ್ರೆಗಳು · ೩ ವಿಭಾಗ (೩+೨+೨) · ಸಮ್/ಖಾಲಿ ೧, ತಾಳಿ ೪, ೬',
      hi: '७ मात्राएँ · ३ विभाग (३+२+२) · सम/खाली १, ताली ४ व ६',
    },
    vibhags: [
      { beats: 3, marker: { kind: 'sam', symbol: '×', label: 'Sam/Khali (1)' } },
      { beats: 2, marker: { kind: 'tali', symbol: '2', number: 2, label: 'Tali (4)' } },
      { beats: 2, marker: { kind: 'tali', symbol: '3', number: 3, label: 'Tali (6)' } },
    ],
    theka: [['tin'], ['tin'], ['na'], ['dhin'], ['na'], ['dhin'], ['na']],
  },
  {
    id: 'keherwa',
    name: 'Keherwa',
    nameKn: 'ಕಹೆರ್ವಾ',
    nameHi: 'कहरवा',
    matras: 8,
    jati: '4+4',
    jatiLabels: { en: '4+4', kn: '೪+೪', hi: '४+४' },
    description: '8 matras · 2 vibhags · Sam 1, Khali 5',
    descriptions: {
      en: '8 Matras · 2 Vibhags (4+4) · Sam 1, Khali 5',
      kn: '೮ ಮಾತ್ರೆಗಳು · ೨ ವಿಭಾಗ (೪+೪) · ಸಮ್ ೧, ಖಾಲಿ ೫',
      hi: '८ मात्राएँ · २ विभाग (४+४) · सम १, खाली ५',
    },
    vibhags: [
      { beats: 4, marker: { kind: 'sam', symbol: '×', label: 'Sam (1)' } },
      { beats: 4, marker: { kind: 'khali', symbol: '0', label: 'Khali (5)' } },
    ],
    theka: [['dha'], ['ge'], ['na'], ['ti'], ['na'], ['ka'], ['dhin'], ['na']],
  },
  {
    id: 'dadra',
    name: 'Dadra',
    nameKn: 'ದಾದ್ರಾ',
    nameHi: 'दादरा',
    matras: 6,
    jati: '3+3',
    jatiLabels: { en: '3+3', kn: '೩+೩', hi: '३+३' },
    description: '6 matras · 2 vibhags · Sam 1, Khali 4',
    descriptions: {
      en: '6 Matras · 2 Vibhags (3+3) · Sam 1, Khali 4',
      kn: '೬ ಮಾತ್ರೆಗಳು · ೨ ವಿಭಾಗ (೩+೩) · ಸಮ್ ೧, ಖಾಲಿ ೪',
      hi: '६ मात्राएँ · २ विभाग (३+३) · सम १, खाली ४',
    },
    vibhags: [
      { beats: 3, marker: { kind: 'sam', symbol: '×', label: 'Sam (1)' } },
      { beats: 3, marker: { kind: 'khali', symbol: '0', label: 'Khali (4)' } },
    ],
    theka: [['dha'], ['dhin'], ['na'], ['dha'], ['tun'], ['na']],
  },
  {
    id: 'tilwada',
    name: 'Tilwada',
    nameKn: 'ತಿಲ್ವಾಡಾ',
    nameHi: 'तिलवाड़ा',
    matras: 16,
    jati: '4+4+4+4',
    jatiLabels: { en: '4+4+4+4 (Vilambit)', kn: '೪+೪+೪+೪ (ವಿಲಂಬಿತ್)', hi: '४+४+४+४ (विलंबित)' },
    description: '16 matras · Vilambit Khayal Taal · Sam 1, Tali 5 & 13, Khali 9',
    descriptions: {
      en: '16 Matras · Majestic Vilambit Khayal Taal (4+4+4+4)',
      kn: '೧೬ ಮಾತ್ರೆಗಳು · ಬಡಾ ಖಯಾಲ್ ವಿಲಂಬಿತ್ ತಾಳ (೪+೪+೪+೪)',
      hi: '१६ मात्राएँ · विलंबित ख़याल ताल (४+४+४+४)',
    },
    vibhags: [
      { beats: 4, marker: { kind: 'sam', symbol: '×', label: 'Sam (1)' } },
      { beats: 4, marker: { kind: 'tali', symbol: '2', number: 2, label: 'Tali (5)' } },
      { beats: 4, marker: { kind: 'khali', symbol: '0', label: 'Khali (9)' } },
      { beats: 4, marker: { kind: 'tali', symbol: '3', number: 3, label: 'Tali (13)' } },
    ],
    theka: [
      ['dha'], ['tirakita'], ['dhin'], ['dhin'],
      ['dha'], ['dha'], ['tin'], ['tin'],
      ['ta'], ['tirakita'], ['dhin'], ['dhin'],
      ['dha'], ['dha'], ['dhin'], ['dhin'],
    ],
  },
  {
    id: 'jhoomra',
    name: 'Jhoomra',
    nameKn: 'ಝೂಮ್ರಾ',
    nameHi: 'झूमरा',
    matras: 14,
    jati: '3+4+3+4',
    jatiLabels: { en: '3+4+3+4', kn: '೩+೪+೩+೪', hi: '३+४+३+४' },
    description: '14 matras · Vilambit Khayal (3+4+3+4) · Sam 1, Tali 4 & 11, Khali 8',
    descriptions: {
      en: '14 Matras · 4 Vibhags (3+4+3+4) · Sam 1, Tali 4 & 11, Khali 8',
      kn: '೧೪ ಮಾತ್ರೆಗಳು · ೪ ವಿಭಾಗ (೩+೪+೩+೪) · ಸಮ್ ೧, ತಾಳಿ ೪, ೧೧, ಖಾಲಿ ೮',
      hi: '१४ मात्राएँ · ४ विभाग (३+४+३+४) · सम १, ताली ४ व ११, खाली ८',
    },
    vibhags: [
      { beats: 3, marker: { kind: 'sam', symbol: '×', label: 'Sam (1)' } },
      { beats: 4, marker: { kind: 'tali', symbol: '2', number: 2, label: 'Tali (4)' } },
      { beats: 3, marker: { kind: 'khali', symbol: '0', label: 'Khali (8)' } },
      { beats: 4, marker: { kind: 'tali', symbol: '3', number: 3, label: 'Tali (11)' } },
    ],
    theka: [
      ['dhin'], ['dha'], ['tirakita'],
      ['dhin'], ['dhin'], ['dhage'], ['tirakita'],
      ['tin'], ['ta'], ['tirakita'],
      ['dhin'], ['dhin'], ['dhage'], ['tirakita'],
    ],
  },
  {
    id: 'deepchandi',
    name: 'Deepchandi',
    nameKn: 'ದೀಪ್‌ಚಂದಿ',
    nameHi: 'दीपचंदी',
    matras: 14,
    jati: '3+4+3+4',
    jatiLabels: { en: '3+4+3+4 (Thumri)', kn: '೩+೪+೩+೪ (ಠುಮ್ರಿ)', hi: '३+४+३+४ (ठुमरी)' },
    description: '14 matras · Classic Thumri & Hori Taal (3+4+3+4)',
    descriptions: {
      en: '14 Matras · Expressive Thumri & Hori Taal (3+4+3+4)',
      kn: '೧೪ ಮಾತ್ರೆಗಳು · ಠುಮ್ರಿ ಮತ್ತು ಹೋರಿ ಗಾಯನದ ತಾಳ (೩+೪+೩+೪)',
      hi: '१४ मात्राएँ · ठुमरी व होरी का प्रमुख ताल (३+४+३+४)',
    },
    vibhags: [
      { beats: 3, marker: { kind: 'sam', symbol: '×', label: 'Sam (1)' } },
      { beats: 4, marker: { kind: 'tali', symbol: '2', number: 2, label: 'Tali (4)' } },
      { beats: 3, marker: { kind: 'khali', symbol: '0', label: 'Khali (8)' } },
      { beats: 4, marker: { kind: 'tali', symbol: '3', number: 3, label: 'Tali (11)' } },
    ],
    theka: [
      ['dha'], ['dhin'], ['avagraha'],
      ['dha'], ['dha'], ['tin'], ['avagraha'],
      ['ta'], ['tin'], ['avagraha'],
      ['dha'], ['dha'], ['dhin'], ['avagraha'],
    ],
  },
  {
    id: 'adachautaal',
    name: 'Ada Chautaal',
    nameKn: 'ಆಡಾ ಚೌತಾಲ್',
    nameHi: 'आड़ा चौताल',
    matras: 14,
    jati: '2×7',
    jatiLabels: { en: '2+2+2+2+2+2+2', kn: '೨×೭ ವಿಭಾಗ', hi: '२×७ विभाग' },
    description: '14 matras · 7 vibhags · Sam 1, Tali 3, 7, 11, Khali 5, 9, 13',
    descriptions: {
      en: '14 Matras · 7 Vibhags · Classic Khayal & Solo Taal',
      kn: '೧೪ ಮಾತ್ರೆಗಳು · ೭ ವಿಭಾಗ · ಖಯಾಲ್ ಮತ್ತು ತಬಲಾ ಸೋಲೋ ತಾಳ',
      hi: '१४ मात्राएँ · ७ विभाग · ख़याल एवं एकल वादन ताल',
    },
    vibhags: [
      { beats: 2, marker: { kind: 'sam', symbol: '×', label: 'Sam (1)' } },
      { beats: 2, marker: { kind: 'tali', symbol: '2', number: 2, label: 'Tali (3)' } },
      { beats: 2, marker: { kind: 'khali', symbol: '0', label: 'Khali (5)' } },
      { beats: 2, marker: { kind: 'tali', symbol: '3', number: 3, label: 'Tali (7)' } },
      { beats: 2, marker: { kind: 'khali', symbol: '0', label: 'Khali (9)' } },
      { beats: 2, marker: { kind: 'tali', symbol: '4', number: 4, label: 'Tali (11)' } },
      { beats: 2, marker: { kind: 'khali', symbol: '0', label: 'Khali (13)' } },
    ],
    theka: [
      ['dhin'], ['tirakita'], ['dhin'], ['na'],
      ['tun'], ['na'], ['kat'], ['ta'],
      ['tirakita'], ['dhin'], ['na'], ['dhin'],
      ['dhin'], ['na'],
    ],
  },
  {
    id: 'dhamar',
    name: 'Dhamar',
    nameKn: 'ಧಮಾರ್',
    nameHi: 'धमार',
    matras: 14,
    jati: '5+2+3+4',
    jatiLabels: { en: '5+2+3+4', kn: '೫+೨+೩+೪', hi: '५+२+३+४' },
    description: '14 matras · 4 vibhags · Sam 1, Tali 6 & 11, Khali 8',
    descriptions: {
      en: '14 Matras · 4 Vibhags (5+2+3+4) · Sam 1, Tali 6 & 11, Khali 8',
      kn: '೧೪ ಮಾತ್ರೆಗಳು · ೪ ವಿಭಾಗ (೫+೨+೩+೪) · ಸಮ್ ೧, ತಾಳಿ ೬, ೧೧, ಖಾಲಿ ೮',
      hi: '१४ मात्राएँ · ४ विभाग (५+२+३+४) · सम १, ताली ६ व ११, खाली ८',
    },
    vibhags: [
      { beats: 5, marker: { kind: 'sam', symbol: '×', label: 'Sam (1)' } },
      { beats: 2, marker: { kind: 'tali', symbol: '2', number: 2, label: 'Tali (6)' } },
      { beats: 3, marker: { kind: 'khali', symbol: '0', label: 'Khali (8)' } },
      { beats: 4, marker: { kind: 'tali', symbol: '3', number: 3, label: 'Tali (11)' } },
    ],
    theka: [
      ['ka'], ['dhi'], ['tta'], ['dhi'], ['tta'],
      ['dha'], ['avagraha'], ['ga'], ['ti'], ['tta'],
      ['ti'], ['tta'], ['ta'], ['avagraha'],
    ],
  },
  {
    id: 'chautaal',
    name: 'Chautaal',
    nameKn: 'ಚೌತಾಲ್',
    nameHi: 'चौताल',
    matras: 12,
    jati: '2×6 (Dhrupad)',
    jatiLabels: { en: '2×6 (Dhrupad)', kn: '೨×೬ (ಧ್ರುಪದ್)', hi: '२×६ (ध्रुपद)' },
    description: '12 matras · Dhrupad & Paran Taal · Sam 1, Khali 3 & 7, Tali 5, 9, 11',
    descriptions: {
      en: '12 Matras · Ancient Dhrupad & Paran Taal (2+2+2+2+2+2)',
      kn: '೧೨ ಮಾತ್ರೆಗಳು · ಧ್ರುಪದ್ ಮತ್ತು ಪರನ್ ತಾಳ (೨+೨+೨+೨+೨+೨)',
      hi: '१२ मात्राएँ · प्राचीन ध्रुपद व परन ताल (२+२+२+२+२+२)',
    },
    vibhags: [
      { beats: 2, marker: { kind: 'sam', symbol: '×', label: 'Sam (1)' } },
      { beats: 2, marker: { kind: 'khali', symbol: '0', label: 'Khali (3)' } },
      { beats: 2, marker: { kind: 'tali', symbol: '2', number: 2, label: 'Tali (5)' } },
      { beats: 2, marker: { kind: 'khali', symbol: '0', label: 'Khali (7)' } },
      { beats: 2, marker: { kind: 'tali', symbol: '3', number: 3, label: 'Tali (9)' } },
      { beats: 2, marker: { kind: 'tali', symbol: '4', number: 4, label: 'Tali (11)' } },
    ],
    theka: [
      ['dha'], ['dha'], ['din'], ['ta'],
      ['tita'], ['dha'], ['din'], ['ta'],
      ['tita'], ['kat'], ['gadigana'], ['dha'],
    ],
  },
  {
    id: 'sooltaal',
    name: 'Sooltaal',
    nameKn: 'ಸೂಲ್‌ತಾಲ್',
    nameHi: 'सूलताल',
    matras: 10,
    jati: '2×5',
    jatiLabels: { en: '2+2+2+2+2', kn: '೨+೨+೨+೨+೨', hi: '२+२+२+२+२' },
    description: '10 matras · Vigorous Dhrupad/Paran Taal · Sam 1, Khali 3 & 9, Tali 5 & 7',
    descriptions: {
      en: '10 Matras · 5 Vibhags (2+2+2+2+2) · Sam 1, Khali 3 & 9, Tali 5 & 7',
      kn: '೧೦ ಮಾತ್ರೆಗಳು · ೫ ವಿಭಾಗ (೨+೨+೨+೨+೨) · ಸಮ್ ೧, ತಾಳಿ ೫, ೭, ಖಾಲಿ ೩, ೯',
      hi: '१० मात्राएँ · ५ विभाग (२+२+२+२+२) · सम १, ताली ५ व ७, खाली ३ व ९',
    },
    vibhags: [
      { beats: 2, marker: { kind: 'sam', symbol: '×', label: 'Sam (1)' } },
      { beats: 2, marker: { kind: 'khali', symbol: '0', label: 'Khali (3)' } },
      { beats: 2, marker: { kind: 'tali', symbol: '2', number: 2, label: 'Tali (5)' } },
      { beats: 2, marker: { kind: 'tali', symbol: '3', number: 3, label: 'Tali (7)' } },
      { beats: 2, marker: { kind: 'khali', symbol: '0', label: 'Khali (9)' } },
    ],
    theka: [
      ['dha'], ['dha'], ['din'], ['ta'], ['tita'],
      ['dha'], ['tita'], ['kat'], ['gadigana'], ['dha'],
    ],
  },
  {
    id: 'pashto',
    name: 'Pashto',
    nameKn: 'ಪಶ್ತೋ',
    nameHi: 'पश्तो',
    matras: 7,
    jati: '3+2+2',
    jatiLabels: { en: '3+2+2 (Sam Tali)', kn: '೩+೨+೨ (ಸಮ್ ತಾಳಿ)', hi: '३+२+२ (सम ताली)' },
    description: '7 matras · Energetic 3+2+2 cycle with strong Sam clap on Beat 1',
    descriptions: {
      en: '7 Matras · Brisk 3+2+2 Pashto Taal with Sam clap on Beat 1',
      kn: '೭ ಮಾತ್ರೆಗಳು · ೧ನೇ ಮಾತ್ರೆಯ ಮೇಲೆ ಬಲವಾದ ಸಮ್ ಇರುವ ಪಶ್ತೋ ತಾಳ',
      hi: '७ मात्राएँ · प्रथम मात्रा पर सशक्त सम वाला पश्तो ताल',
    },
    vibhags: [
      { beats: 3, marker: { kind: 'sam', symbol: '×', label: 'Sam (1)' } },
      { beats: 2, marker: { kind: 'tali', symbol: '2', number: 2, label: 'Tali (4)' } },
      { beats: 2, marker: { kind: 'tali', symbol: '3', number: 3, label: 'Tali (6)' } },
    ],
    theka: [['dha'], ['din'], ['ta'], ['tita'], ['kat'], ['gadigana'], ['dha']],
  },
  {
    id: 'tivra',
    name: 'Tivra',
    nameKn: 'ತೀವ್ರ',
    nameHi: 'तीव्र',
    matras: 7,
    jati: '3+2+2 (Pakhawaj Ang)',
    jatiLabels: { en: '3+2+2 (Tivra)', kn: '೩+೨+೨ (ತೀವ್ರ)', hi: '३+२+२ (तीव्र)' },
    description: '7 matras · Classic Tivra Taal (Dha Dhin Ta | TiTa Kat | GaDi GaNa)',
    descriptions: {
      en: '7 Matras · 3 Vibhags (3+2+2) · Classic Tivra Taal (Sam 1, Tali 4 & 6)',
      kn: '೭ ಮಾತ್ರೆಗಳು · ೩ ವಿಭಾಗ (೩+೨+೨) · ಧಾ ದಿಂ ತಾ | ತಿಟ ಕತ | ಗದಿ ಗನ',
      hi: '७ मात्राएँ · ३ विभाग (३+२+२) · धा धिं ता | तिट कत | गदि गन',
    },
    vibhags: [
      { beats: 3, marker: { kind: 'sam', symbol: '×', label: 'Sam (1)' } },
      { beats: 2, marker: { kind: 'tali', symbol: '2', number: 2, label: 'Tali (4)' } },
      { beats: 2, marker: { kind: 'tali', symbol: '3', number: 3, label: 'Tali (6)' } },
    ],
    theka: [['dha'], ['dhin'], ['ta'], ['tita'], ['kat'], ['ga', 'di'], ['ga', 'na']],
  },
  {
    id: 'dhumali',
    name: 'Dhumali',
    nameKn: 'ಧುಮಾಳಿ',
    nameHi: 'धुमाली',
    matras: 8,
    jati: '2+2+2+2 (Bhajan & Light)',
    jatiLabels: { en: '2+2+2+2', kn: '೨+೨+೨+೨', hi: '२+२+२+२' },
    description: '8 matras · 4 vibhags · Sam 1, Tali 3 & 7, Khali 5',
    descriptions: {
      en: '8 Matras · 4 Vibhags (2+2+2+2) · Sam 1, Tali 3 & 7, Khali 5',
      kn: '೮ ಮಾತ್ರೆಗಳು · ೪ ವಿಭಾಗ (೨+೨+೨+೨) · ಸಮ್ ೧, ತಾಳಿ ೩, ೭, ಖಾಲಿ ೫',
      hi: '८ मात्राएँ · ४ विभाग (२+२+२+२) · सम १, ताली ३ व ७, खाली ५',
    },
    vibhags: [
      { beats: 2, marker: { kind: 'sam', symbol: '×', label: 'Sam (1)' } },
      { beats: 2, marker: { kind: 'tali', symbol: '2', number: 2, label: 'Tali (3)' } },
      { beats: 2, marker: { kind: 'khali', symbol: '0', label: 'Khali (5)' } },
      { beats: 2, marker: { kind: 'tali', symbol: '3', number: 3, label: 'Tali (7)' } },
    ],
    theka: [
      ['dhin'], ['dhin'],
      ['dha'], ['tin'],
      ['tita'], ['dhin'],
      ['dhage'], ['tirakita'],
    ],
  },
];

export const TAAL_BY_ID: Record<string, TaalDefinition> = Object.fromEntries(
  TAALS.map((t) => [t.id, t])
);

export function registerRuntimeTaals(customTaals: TaalDefinition[]) {
  customTaals.forEach((ct) => {
    TAAL_BY_ID[ct.id] = ct;
  });
}

export function getAllTaals(customTaals: TaalDefinition[] = []): TaalDefinition[] {
  registerRuntimeTaals(customTaals);
  return [...TAALS, ...customTaals];
}

export function getTaalNameInScript(taal: TaalDefinition, script: ScriptCode): string {
  if (script === 'kn') return taal.nameKn || taal.name;
  if (script === 'hi') return taal.nameHi || taal.name;
  return taal.name;
}

export function getTaalMatraMap(taal: TaalDefinition): MatraMeta[] {
  const result: MatraMeta[] = [];
  let matraNumber = 1;
  taal.vibhags.forEach((vibhag, vibhagIndex) => {
    for (let b = 0; b < vibhag.beats; b++) {
      result.push({
        matraNumber,
        vibhagIndex,
        beatInVibhag: b,
        isVibhagStart: b === 0,
        marker: b === 0 ? vibhag.marker : undefined,
      });
      matraNumber += 1;
    }
  });
  return result;
}
