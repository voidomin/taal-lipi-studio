import { ScriptCode } from '../scripts/bolDictionary';
import { ComposedKaydaPreset, ComposedTihaiPreset, ThekaPrakar } from './prakarsAndRepertoire';

/**
 * Authentic Kannada Guru Notebook Syllabus (73-page Diary + March 03/05 Pages):
 * - 23 Badal Thekas (`ಬದಲ್ ಠೇಕಾ`) across Tivra, Dhumali (under Keherwa), Dadra, Keherwa/Bhajan,
 *   Jhaptaal, Deepchandi, Ektaal, Rupak, and Teentaal/Punjabi (Addha)
 * - 7 Standalone Notebook Tihais & Chakradars (including March 03/05 Tipalli & Rupak suites)
 * - 13 Complete Multi-Section Compositions (8 Teentaal Kaydas/Relas with full Bhari/Khali Paltas
 *   & Chakradars, Bhajan Laggi Suite, Jhaptaal 90-BPM Piece, Ektaal Drut Piece, Rupak March-03
 *   Suite, and Kat-TiTa-GeGe-TiTa Concert Tukda & Tipalli Chakradar)
 */

export const GURU_NOTEBOOK_PRAKARS: ThekaPrakar[] = [
  // --- TIVRA TAAL (7 Matras: 3+2+2, Notebook p. 19) ---
  {
    id: 'tivra-shuddha',
    taalId: 'tivra',
    names: {
      en: 'Shuddha Tivra Theka (Guru Notebook)',
      kn: 'ಶುದ್ಧ ತೀವ್ರ ಠೇಕಾ (ಗುರು ನೋಟ್ಸ್)',
      hi: 'शुद्ध तीव्र ठेका',
    },
    descriptions: {
      en: 'Classic 7-matra Tivra: Dha Dhin Ta | TiTa Kat | GaDi GaNa.',
      kn: '೭ ಮಾತ್ರೆಯ ಮೂಲ ತೀವ್ರ ತಾಳ: ಧಾ ದಿಂ ತಾ | ತಿಟ ಕತ | ಗದಿ ಗನ.',
      hi: '७ मात्रा मूल तीव्र ठेका: धा धिं ता | तिट कत | गदि गन।',
    },
    cells: [
      ['dha'], ['dhin'], ['ta'],
      ['tita'], ['kat'],
      ['ga', 'di'], ['ga', 'na'],
    ],
  },
  // Line 2 (p. 19): ಧಾ ದಿಂ ತಾ | ತಿಟ ಕತ | ತಿಟಕತ ಗದಿಗನ
  {
    id: 'tivra-tirakita-bharav',
    taalId: 'tivra',
    names: {
      en: 'Badal Theka 1 — TiTaKaTa GaDiGaNa Tivra (p. 19)',
      kn: 'ಬದಲ್ ಠೇಕಾ ೧ — ತಿಟಕತ ಗದಿಗನ ತೀವ್ರ (ಪುಟ ೧೯)',
      hi: 'बदल ठेका १ — तिटकत गदिगन तीव्र',
    },
    descriptions: {
      en: 'Notebook p. 19 Line 2: Dha Dhin Ta | TiTa Kat | TiTaKaTa GaDiGaNa.',
      kn: 'ಗುರು ನೋಟ್ಸ್ ಪುಟ ೧೯ (ಸಾಲು ೨): ಧಾ ದಿಂ ತಾ | ತಿಟ ಕತ | ತಿಟಕತ ಗದಿಗನ.',
      hi: 'पृष्ठ १९ (पंक्ति २): धा धिं ता | तिट कत | तिटकत गदिगन।',
    },
    cells: [
      ['dha'], ['dhin'], ['ta'],
      ['tita'], ['kat'],
      ['tita', 'ka', 'ta'], ['gadigana'],
    ],
  },
  // Line 3 (p. 19): ಧಾ ದಿಂ ತಾ | ತರಕಿಟತಕತಾ ತಿರಕಿಟ | ಗದಿಗನ
  {
    id: 'tivra-dhumkita-paran-ang',
    taalId: 'tivra',
    names: {
      en: 'Badal Theka 2 — TaRaKiTaTaKaTa TiRaKiTa Tivra (p. 19)',
      kn: 'ಬದಲ್ ಠೇಕಾ ೨ — ತರಕಿಟತಕತಾ ತಿರಕಿಟ ಗದಿಗನ (ಪುಟ ೧೯)',
      hi: 'बदल ठेका २ — तरकिटतकता तिरकिट गदिगन तीव्र',
    },
    descriptions: {
      en: 'Notebook p. 19 Line 3: Dha Dhin Ta | TaRaKiTaTaKaTa TiRaKiTa | GaDi GaNa.',
      kn: 'ಗುರು ನೋಟ್ಸ್ ಪುಟ ೧೯ (ಸಾಲು ೩): ಧಾ ದಿಂ ತಾ | ತರಕಿಟತಕತಾ ತಿರಕಿಟ | ಗದಿ ಗನ.',
      hi: 'पृष्ठ १९ (पंक्ति ३): धा धिं ता | तरकिटतकता तिरकिट | गदि गन।',
    },
    cells: [
      ['dha'], ['dhin'], ['ta'],
      ['ta', 'ra', 'ki', 'tta', 'ta', 'ka', 'ta'], ['tirakita'],
      ['ga', 'di'], ['ga', 'na'],
    ],
  },
  // Line 4 (p. 19): ಧಾ ದಿಂ ತಾ | ತಕ ದಾSSನ | ದಾSSನ
  {
    id: 'tivra-taka-daasana',
    taalId: 'tivra',
    names: {
      en: 'Badal Theka 3 — TaKa DhaSSNa Tivra (p. 19)',
      kn: 'ಬದಲ್ ಠೇಕಾ ೩ — ತಕ ದಾSSನ ತೀವ್ರ (ಪುಟ ೧೯)',
      hi: 'बदल ठेका ३ — तक धाऽऽन तीव्र',
    },
    descriptions: {
      en: 'Notebook p. 19 Line 4: Dha Dhin Ta | TaKa Dha-S-Na | Dha-S-Na.',
      kn: 'ಗುರು ನೋಟ್ಸ್ ಪುಟ ೧೯ (ಸಾಲು ೪): ಧಾ ದಿಂ ತಾ | ತಕ ದಾSSನ | ದಾSSನ.',
      hi: 'पृष्ठ १९ (पंक्ति ४): धा धिं ता | तक धाऽन | धाऽन।',
    },
    cells: [
      ['dha'], ['dhin'], ['ta'],
      ['taka'], ['dha', 'avagraha', 'na'],
      ['avagraha'], ['dha', 'avagraha', 'na'],
    ],
  },

  // --- DHUMALI PRAKARS UNDER KEHERWA (8 Matras, Notebook pp. 17–18) ---
  {
    id: 'dhumali-shuddha',
    taalId: 'keherwa',
    names: {
      en: 'Dhumali Prakar 1 — Dhin Dhin Dha Tin (Notebook p. 17)',
      kn: 'ಧುಮಾಳಿ ಪ್ರಕಾರ ೧ — ದಿನ್ ದಿನ್ ಧಾ ತಿನ್ (ಪುಟ ೧೭)',
      hi: 'धुमाली प्रकार १ — धिन् धिन् धा तिन्',
    },
    descriptions: {
      en: '8-matra Dhumali (under Keherwa): Dhin Dhin Dha Tin | TiTa Dhin DhaGe TiRaKiTa.',
      kn: '೮ ಮಾತ್ರೆಯ ಧುಮಾಳಿ ಪ್ರಕಾರ: ದಿನ್ ದಿನ್ ಧಾ ತಿನ್ | ತಿಟ ದಿನ್ ಧಾಗೆ ತಿರಕಿಟ.',
      hi: '८ मात्रा धुमाली प्रकार: धिन् धिन् धा तिन् | तिट धिन् धागे तिरकिट।',
    },
    cells: [
      ['dhin'], ['dhin'],
      ['dha'], ['tin'],
      ['tita'], ['dhin'],
      ['dhage'], ['tirakita'],
    ],
  },
  {
    id: 'dhumali-traka-prakar',
    taalId: 'keherwa',
    names: {
      en: 'Dhumali Prakar 2 — TiRaKiTa & Traka (Notebook p. 17)',
      kn: 'ಧುಮಾಳಿ ಪ್ರಕಾರ ೨ — ಧಾಗೆ ತ್ರಕ ಧುಮಾಳಿ',
      hi: 'धुमाली प्रकार २ — धागे त्रक धुमाली',
    },
    descriptions: {
      en: 'Brisk Traka pickup into Sam from Notebook p. 17.',
      kn: 'ಸಮ್ ಮುನ್ನ ಚುರುಕಾದ ಧಾಗೆ-ತ್ರಕ ಮುಕ್ತಾಯವಿರುವ ಧುಮಾಳಿ ಪ್ರಕಾರ.',
      hi: 'सम से पूर्व चुस्त धागे-त्रक उठान वाला धुमाली प्रकार।',
    },
    cells: [
      ['dhin'], ['dhin'],
      ['dha'], ['tin'],
      ['tita'], ['dhin'],
      ['dhage'], ['traka'],
    ],
  },
  {
    id: 'dhumali-chalti-bharav',
    taalId: 'keherwa',
    names: {
      en: 'Dhumali Prakar 3 — Chalti Bhajan Dhumali',
      kn: 'ಧುಮಾಳಿ ಪ್ರಕಾರ ೩ — ಚಲ್ತಿ ಭಜನ್ ಧುಮಾಳಿ',
      hi: 'धुमाली प्रकार ३ — चलती भजन धुमाली',
    },
    descriptions: {
      en: 'Flowing DhaGe-Na inflection across vibhags for Bhajans & Geet.',
      kn: 'ಭಜನೆ ಮತ್ತು ಸುಗಮ ಸಂಗೀತಕ್ಕೆ ಸುಲಲಿತ ಧುಮಾಳಿ ಪ್ರಕಾರ.',
      hi: 'भजन एवं सुगम संगीत हेतु प्रवाहमय धुमाली प्रकार।',
    },
    cells: [
      ['dhin'], ['dhin', 'na'],
      ['dha'], ['tin', 'na'],
      ['tirakita'], ['dhin'],
      ['dhage'], ['tirakitataka'],
    ],
  },

  // --- DADRA BADAL THEKAS (6 Matras, Notebook pp. 5–6) ---
  {
    id: 'dadra-guru-nati',
    taalId: 'dadra',
    names: {
      en: 'Guru Badal Theka — Dha Dhin NaTi',
      kn: 'ಬದಲ್ ಠೇಕಾ — ಧಾ ದಿನ್ ನಾತಿ | ಧಾ ತಿನ್ ನಾತಿ',
      hi: 'बदल ठेका — धा धिन् नाति | धा तिन् नाति',
    },
    descriptions: {
      en: 'Crisp NaTi pickup at the end of each 3-beat vibhag (Notebook p. 5).',
      kn: 'ಪ್ರತಿ ವಿಭಾಗದ ಕೊನೆಯಲ್ಲಿ ನಾತಿ ಅಲಂಕಾರವಿರುವ ದಾದರಾ ಬದಲ್ ಠೇಕಾ.',
      hi: 'प्रत्येक विभाग के अंत में नाति अलंकरण युक्त दादरा बदल ठेका।',
    },
    cells: [
      ['dha'], ['dhin'], ['na', 'ti'],
      ['dha'], ['tin'], ['na', 'ti'],
    ],
  },
  {
    id: 'dadra-guru-traka',
    taalId: 'dadra',
    names: {
      en: 'Guru Badal Theka — Dha Dhin Traka',
      kn: 'ಬದಲ್ ಠೇಕಾ — ಧಾ ದಿನ್ ತ್ರಕ | ಧಾ ತಿನ್ ತ್ರಕ',
      hi: 'बदल ठेका — धा धिन् त्रक | धा तिन् त्रक',
    },
    descriptions: {
      en: 'Energetic 3-finger Traka roll driving into Khali and Sam (Notebook p. 5).',
      kn: 'ಖಾಲಿ ಮತ್ತು ಸಮ್‌ಗೆ ಚುರುಕಾದ ತ್ರಕ ನಡಿಗೆ ನೀಡುವ ದಾದರಾ ಪ್ರಕಾರ.',
      hi: 'खाली व सम से पूर्व त्रक भराव वाला दादरा प्रकार।',
    },
    cells: [
      ['dha'], ['dhin'], ['traka'],
      ['dha'], ['tin'], ['traka'],
    ],
  },
  {
    id: 'dadra-guru-dugun-chalti',
    taalId: 'dadra',
    names: {
      en: 'Guru Dadra Var — DhaTi DhaDha TinNa (Notebook p. 6)',
      kn: 'ದಾದರಾ ಪ್ರಕಾರ — ಧಾತಿ ಧಾಧಾ ತಿನ್ನಾ | ತಾತಿ ಧಾಧಾ ಧಿನ್ನಾ (ಪುಟ ೬)',
      hi: 'दादरा प्रकार — धाति धाधा तिन्ना | ताति धाधा धिन्ना',
    },
    descriptions: {
      en: 'Authentic Dadra Badal Theka from Notebook p. 6: DhaTi DhaDha TinNa | TaTi DhaDha DhinNa.',
      kn: 'ಪುಟ ೬ರ ದಾದರಾ ಪ್ರಕಾರ: ಧಾತಿ ಧಾಧಾ ತಿನ್ನಾ | ತಾತಿ ಧಾಧಾ ಧಿನ್ನಾ.',
      hi: 'पृष्ठ ६ का दादरा प्रकार: धाति धाधा तिन्ना | ताति धाधा धिन्ना।',
    },
    cells: [
      ['dhati'], ['dha', 'dha'], ['tinna'],
      ['tati'], ['dha', 'dha'], ['dhinna'],
    ],
  },

  // --- KEHERWA & BHAJAN THEKA (8 Matras, Notebook pp. 13, 16) ---
  {
    id: 'keherwa-guru-bhajan-theka',
    taalId: 'keherwa',
    names: {
      en: 'Bhajan Theka — Dhin S Na Dhin | S Dhin Na S (Notebook p. 16)',
      kn: 'ಭಜನ್ ಠೇಕಾ — ಧಿನ್ S ನಾ ಧಿನ್ | S ಧಿನ್ ನಾ S',
      hi: 'भजन ठेका — धिन् ऽ ना धिन् | ऽ धिन् ना ऽ',
    },
    descriptions: {
      en: 'Authentic 3+3+2 Bhajani groove from Notebook p. 16: Dhin S | Na Dhin | S Dhin | Na S | Dhin S | Na Tin | S Tin | Na S.',
      kn: 'ಪುಟ ೧೬ರ ಅಸಲಿ ಭಜನ್ ಠೇಕಾ: ಧಿನ್ S | ನಾ ಧಿನ್ | S ಧಿನ್ | ನಾ S | ಧಿನ್ S | ನಾ ತಿನ್ | S ತಿನ್ | ನಾ S.',
      hi: 'पृष्ठ १६ का प्रामाणिक ३+३+२ भजन ठेका: धिन् ऽ ना धिन् ऽ धिन् ना ऽ।',
    },
    cells: [
      ['dhin', 'avagraha'], ['na', 'dhin'], ['avagraha', 'dhin'], ['na', 'avagraha'],
      ['dhin', 'avagraha'], ['na', 'tin'], ['avagraha', 'tin'], ['na', 'avagraha'],
    ],
  },
  {
    id: 'keherwa-guru-nanagina',
    taalId: 'keherwa',
    names: {
      en: 'Guru Badal Theka — Dha Dhin NaNa GiNa | Dha Tin NaNa KiNa (p. 13)',
      kn: 'ಬದಲ್ ಠೇಕಾ — ಧಾ ದಿನ್ ನಾನಾ ಗಿನಾ | ಧಾ ತಿನ್ ನಾನಾ ಕಿನಾ',
      hi: 'बदल ठेका — धा धिन् नाना गिना | धा तिन् नाना किना',
    },
    descriptions: {
      en: 'Notebook p. 13 Row 5: GiNa inflection on beat 4 answered by crisp KiNa on beat 8.',
      kn: 'ಪುಟ ೧೩ರ ಸಾಲು ೫: ಧಾ ದಿನ್ ನಾನಾ ಗಿನಾ | ಧಾ ತಿನ್ ನಾನಾ ಕಿನಾ.',
      hi: 'पृष्ठ १३ पंक्ति ५: चौथी मात्रा पर गिना और आठवीं पर किना।',
    },
    cells: [
      ['dha'], ['dhin'], ['na', 'na'], ['gina'],
      ['dha'], ['tin'], ['na', 'na'], ['kina'],
    ],
  },

  // --- JHAPTAAL BADAL THEKAS (10 Matras, Notebook pp. 9, 10, 46) ---
  {
    id: 'jhaptaal-guru-nati',
    taalId: 'jhaptaal',
    names: {
      en: 'Guru Badal Theka — Dhi NaTi | Dhi Dhi NaTi',
      kn: 'ಬದಲ್ ಠೇಕಾ — ಧಿ ನಾತಿ | ಧಿ ಧಿ ನಾತಿ',
      hi: 'बदल ठेका — धि नाति | धि धि नाति',
    },
    descriptions: {
      en: 'Subdivided NaTi ending on every vibhag for clear laya lock (Notebook p. 9).',
      kn: 'ಪ್ರತಿ ಖಂಡದ ಅಂತ್ಯದಲ್ಲಿ ನಾತಿ ಸ್ಪಷ್ಟತೆ ನೀಡುವ ಝಪ್‌ತಾಲ್ ಬದಲ್ ಠೇಕಾ.',
      hi: 'प्रत्येक विभाग के अंत में नाति स्पष्टता देने वाला झपताल प्रकार।',
    },
    cells: [
      ['dhi'], ['na', 'ti'],
      ['dhi'], ['dhi'], ['na', 'ti'],
      ['ti'], ['na', 'ti'],
      ['dhi'], ['dhi'], ['na', 'ti'],
    ],
  },
  {
    id: 'jhaptaal-guru-natraka-60',
    taalId: 'jhaptaal',
    names: {
      en: 'Guru Vilambit 60-BPM — NaTraka Bharav',
      kn: 'ವಿಲಂಬಿತ್ ಬದಲ್ ಠೇಕಾ (60 BPM) — ನಾತ್ರಕ ಭರಾವ್',
      hi: 'विलंबित बदल ठेका (60 BPM) — नात्रक भराव',
    },
    descriptions: {
      en: '60-BPM Madhya-Vilambit accompaniment with Na-Traka pickup (Notebook p. 46).',
      kn: '೬೦ ಲಯದ ಗಾಯನ ಸಾಥ್‌ಗಾಗಿ ನಾತ್ರಕ ಮತ್ತು ತಿರಕಿಟ ಸಹಿತ ಝಪ್‌ತಾಲ್ ಪ್ರಕಾರ.',
      hi: '६० लय गायन संगति हेतु नात्रक व तिरकिट युक्त झपताल प्रकार।',
    },
    cells: [
      ['dhin'], ['na', 'traka'],
      ['dhin'], ['dhin'], ['na', 'tirakita'],
      ['tin'], ['na', 'traka'],
      ['dhin'], ['dhin'], ['na', 'tirakita'],
    ],
  },
  {
    id: 'jhaptaal-guru-2nd-kaala',
    taalId: 'jhaptaal',
    names: {
      en: 'Guru 2nd-Speed Chalti — Dha S Dha TiTa (Notebook p. 10)',
      kn: 'ಝಪ್‌ತಾಲ್ ೨ನೇ ಕಾಲ — ಧಾ S ಧಾ ತಿಟ',
      hi: 'झपताल दुगुन चलन — धा ऽ धा तिट',
    },
    descriptions: {
      en: 'Brisk 2nd-kaala Jhaptaal rhythmic accompaniment from Notebook p. 10.',
      kn: 'ಝಪ್‌ತಾಲ್ ೨ನೇ ಕಾಲದ ಚುರುಕಾದ ಧಾ S ಧಾ ತಿಟ ಪ್ರಕಾರ.',
      hi: 'झपताल दूसरी लय का चुस्त धा ऽ धा तिट प्रकार।',
    },
    cells: [
      ['dha'], ['avagraha'],
      ['dha'], ['ti'], ['tta'],
      ['ta'], ['avagraha'],
      ['dha'], ['ti'], ['tta'],
    ],
  },

  // --- DEEPCHANDI BADAL THEKAS (14 Matras, Notebook p. 11) ---
  {
    id: 'deepchandi-guru-tirakita',
    taalId: 'deepchandi',
    names: {
      en: 'Guru Badal Theka — TiRaKiTa Pickup on Rests',
      kn: 'ಬದಲ್ ಠೇಕಾ — ವಿರಾಮದಲ್ಲಿ ತಿರಕಿಟ ಅಲಂಕಾರ',
      hi: 'बदल ठेका — अवग्रह पर तिरकिट भराव',
    },
    descriptions: {
      en: 'Fills beats 3, 7, 10, 14 with crisp TiRaKiTa (Notebook p. 11).',
      kn: '೩, ೭, ೧೦ ಮತ್ತು ೧೪ನೇ ಮಾತ್ರೆಯಲ್ಲಿ ತಿರಕಿಟ ತುಂಬುವ ದೀಪಚಂದಿ ಪ್ರಕಾರ.',
      hi: 'मात्रा ३, ७, १० व १४ पर तिरकिट भराव सहित दीपचंदी प्रकार।',
    },
    cells: [
      ['dha'], ['dhin'], ['tirakita'],
      ['dha'], ['dha'], ['tin'], ['tirakita'],
      ['ta'], ['tin'], ['tirakita'],
      ['dha'], ['dha'], ['dhin'], ['tirakita'],
    ],
  },
  {
    id: 'deepchandi-guru-dhati-tinna',
    taalId: 'deepchandi',
    names: {
      en: 'Guru Chandi Prakar — DhaTi DhaDha TinNa (Notebook p. 11)',
      kn: 'ಬದಲ್ ಠೇಕಾ — ಧಾತಿ ಧಾಧಾ ತಿನ್ನಾ | ತಾತಿ ಧಿತಿ ಧಾಧಾ ತಿನ್ನಾ (ಪುಟ ೧೧)',
      hi: 'बदल ठेका — धाति धाधा तिन्ना प्रकार',
    },
    descriptions: {
      en: 'Flowing 14-matra Deepchandi variation from Notebook p. 11 Row 9.',
      kn: 'ಪುಟ ೧೧ರ ಸಾಲು ೯: ಧಾತಿ ಧಾಧಾ ತಿನ್ನಾ | ತಾತಿ ಧಿತಿ ಧಾಧಾ ತಿನ್ನಾ.',
      hi: 'पृष्ठ ११ पंक्ति ९ का लयबद्ध दीपचंदी प्रकार।',
    },
    cells: [
      ['dhati'], ['dha', 'dha'], ['tinna'],
      ['tati'], ['dhi', 'ti'], ['dha', 'dha'], ['tinna'],
      ['tati'], ['ta', 'ta'], ['tinna'],
      ['dhati'], ['dhati'], ['dha', 'dha'], ['dhinna'],
    ],
  },

  // --- EKTAAL BADAL THEKAS (12 Matras, Notebook pp. 15, 47) ---
  {
    id: 'ektaal-guru-dhage-traka',
    taalId: 'ektaal',
    names: {
      en: 'Guru Badal Theka — DhaGe Traka Ektaal (Notebook p. 15)',
      kn: 'ಬದಲ್ ಠೇಕಾ — ಧಾಗೆ ತ್ರಕ ಏಕ್‌ತಾಲ್ (ಪುಟ ೧೫)',
      hi: 'बदल ठेका — धागे त्रक एकताल',
    },
    descriptions: {
      en: 'Notebook p. 15 Row 2: DhaGe-Traka on beats 3–4 & 9–10 with Ka Tin on beats 7–8.',
      kn: 'ಪುಟ ೧೫ರ ಸಾಲು ೨: ಧಾಗೆ-ತ್ರಕ ಹಾಗೂ ೭-೮ರಲ್ಲಿ ಕ ತಿನ್ ಬಳಸುವ ಏಕ್‌ತಾಲ್ ಪ್ರಕಾರ.',
      hi: 'पृष्ठ १५ पंक्ति २: धागे-त्रक व क तिन् युक्त एकताल प्रकार।',
    },
    cells: [
      ['din'], ['din'],
      ['dhage'], ['traka'],
      ['tun'], ['na'],
      ['ka'], ['tin'],
      ['dhage'], ['traka'],
      ['din'], ['na'],
    ],
  },
  {
    id: 'ektaal-guru-tirakitataka',
    taalId: 'ektaal',
    names: {
      en: 'Guru Badal Theka — DhaTiRa KiTaTaKa Bharav (Notebook p. 15)',
      kn: 'ಬದಲ್ ಠೇಕಾ — ಧಾತಿರ ಕಿಟತಕ ಧಿತಿರ ಕಿಟತಕ (ಪುಟ ೧೫)',
      hi: 'बदल ठेका — धातिर किटतक धितिर किटतक एकताल',
    },
    descriptions: {
      en: 'Notebook p. 15 Row 8: standard 1–8 followed by DhaTiRa KiTaTaKa DhiTiRa KiTaTaKa on beats 9–12.',
      kn: 'ಪುಟ ೧೫ರ ಸಾಲು ೮: ೯–೧೨ನೇ ಮಾತ್ರೆಯಲ್ಲಿ ಧಾತಿರ ಕಿಟತಕ ಧಿತಿರ ಕಿಟತಕ ಭರಾವ್.',
      hi: 'पृष्ठ १५ पंक्ति ८: मात्रा ९–१२ पर धातिर किटतक धितिर किटतक भराव।',
    },
    cells: [
      ['din'], ['din'],
      ['dhage'], ['tirakita'],
      ['tun'], ['na'],
      ['ka'], ['ta'],
      ['dha', 'ti', 'ra'], ['ki', 'tta', 'ta', 'ka'],
      ['dhi', 'ti', 'ra'], ['ki', 'tta', 'ta', 'ka'],
    ],
  },

  // --- RUPAK BADAL THEKAS (7 Matras, Notebook pp. 45, 49) ---
  {
    id: 'rupak-guru-traka-60',
    taalId: 'rupak',
    names: {
      en: 'Guru 60-BPM Prakar — DhinDhin NaTraka Bharav (p. 45)',
      kn: 'ಬದಲ್ ಠೇಕಾ (60 BPM) — ದಿಂ ದಿಂ ನಾತ್ರಕ ರೂಪಕ್ (ಪುಟ ೪೫)',
      hi: 'बदल ठेका (60 BPM) — धिं धिं नात्रक रूपक',
    },
    descriptions: {
      en: 'Notebook p. 45: Tin Tin NaTiTa | DhinDhin NaTraka | DhinDhin NaNa.',
      kn: 'ಪುಟ ೪೫ರ ರೂಪಕ್: ತಿನ ತಿನ ನಾತಿಟ | ದಿಂ ದಿಂ ನಾತ್ರಕ | ದಿಂ ದಿಂ ನಾನಾ.',
      hi: 'पृष्ठ ४५ का रूपक प्रकार: तिन तिन नातिट | धिं धिं नात्रक | धिं धिं नाना।',
    },
    cells: [
      ['tin'], ['tin'], ['na', 'tita'],
      ['dhin', 'dhin'], ['na', 'traka'],
      ['dhin', 'dhin'], ['na', 'na'],
    ],
  },
  {
    id: 'rupak-guru-nanagina',
    taalId: 'rupak',
    names: {
      en: 'Guru Badal Theka — Dhin NaNa GiNa Swing',
      kn: 'ಬದಲ್ ಠೇಕಾ — ಧಿನ್ ನಾನಾ ಗಿನಾ ರೂಪಕ್',
      hi: 'बदल ठेका — धिन् नाना गिना रूपक',
    },
    descriptions: {
      en: 'Sweet rolling Bayan GiNa lilt on beats 5 and 7 (Notebook p. 49).',
      kn: '೫ ಮತ್ತು ೭ನೇ ಮಾತ್ರೆಯಲ್ಲಿ ನಾನಾ-ಗಿನಾ ನಡಿಗೆ ನೀಡುವ ರೂಪಕ್ ಪ್ರಕಾರ.',
      hi: '५वीं व ७वीं मात्रा पर नाना-गिना लोच वाला रूपक प्रकार।',
    },
    cells: [
      ['tin'], ['tin'], ['na', 'kina'],
      ['dhin'], ['na', 'gina'],
      ['dhin'], ['na', 'gina'],
    ],
  },

  // --- TEENTAAL & PUNJABI / ADDHA (16 Matras, Notebook pp. 20, 48) ---
  {
    id: 'teentaal-guru-punjabi-addha',
    taalId: 'teentaal',
    names: {
      en: 'Punjabi (Addha) — Dha S Dhin S Dha (Notebook p. 20)',
      kn: 'ಪಂಜಾಬಿ (ಅದ್ಧಾ) — ಧಾ S ದಿಂ S ಧಾ ಪ್ರಕಾರ',
      hi: 'पंजाबी (अद्धा) — धा ऽ धिं ऽ धा प्रकार',
    },
    descriptions: {
      en: 'Authentic syncopated Punjabi/Addha 16-matra Theka with TiRaKiTa pickup (Notebook p. 20).',
      kn: 'ಗುರು ನೋಟ್ಸ್ ಪುಟ ೨೦ರ ಸಾಂಪ್ರದಾಯಿಕ ಪಂಜಾಬಿ (ಅದ್ಧಾ) ೧೬ ಮಾತ್ರೆಯ ಠೇಕಾ.',
      hi: 'पारंपरिक १६-मात्रा पंजाबी (अद्धा) ठेका।',
    },
    cells: [
      ['dha'], ['avagraha', 'dhin'], ['avagraha', 'dha'], ['tirakita'],
      ['dha'], ['avagraha', 'dhin'], ['avagraha', 'dha'], ['dhage'],
      ['dha'], ['avagraha', 'tin'], ['avagraha', 'ta'], ['tirakita'],
      ['ta'], ['avagraha', 'dhin'], ['avagraha', 'dha'], ['dhage'],
    ],
  },
  {
    id: 'teentaal-guru-vilambit-traka-50',
    taalId: 'teentaal',
    names: {
      en: 'Guru 50-BPM Vilambit — Traka & DhaGiNa Bharav',
      kn: 'ವಿಲಂಬಿತ್ ತೀನ್‌ತಾಲ್ (50 BPM) — ತ್ರಕ ಮತ್ತು ಧಾಗಿನಾ ಭರಾವ್',
      hi: 'विलंबित तीनताल (50 BPM) — त्रक एवं धागिना भराव',
    },
    descriptions: {
      en: '50-BPM Vilambit Teentaal accompaniment with Traka & DhaGiNa (Notebook p. 48).',
      kn: '೫೦ ಲಯದ ವಿಲಂಬಿತ್ ತೀನ್‌ತಾಲ್ ಸಾಥ್‌ಗಾಗಿ ತ್ರಕ ಮತ್ತು ಧಾಗಿನಾ ಭರಾವ್ ಪ್ರಕಾರ.',
      hi: '५० लय विलंबित संगति हेतु त्रक व धागिना युक्त तीनताल प्रकार।',
    },
    cells: [
      ['dha'], ['dhin', 'traka'], ['dhin'], ['dha', 'gina'],
      ['dha'], ['dhin', 'tirakita'], ['dhin'], ['dha', 'dhage'],
      ['dha'], ['tin', 'traka'], ['tin'], ['ta', 'kina'],
      ['ta'], ['dhin', 'tirakita'], ['dhin'], ['dha', 'gina'],
    ],
  },

  // --- ADDITIONAL NOTEBOOK BADAL THEKAS (pp. 5–20: Dadra, Jhaptaal, Deepchandi, Keherwa, Teentaal, Ektaal, Bhajan, Dhumali, Punjabi) ---
  {
    id: 'dadra-guru-nana',
    taalId: 'dadra',
    layaBand: 'madhya',
    bpmRange: { min: 70, max: 150, recommended: 100 },
    source: 'guru',
    names: {
      en: 'Guru Badal 1 — Dha Dhin NaNa | Dha Tin NaNa (p. 5)',
      kn: 'ಬದಲ್ ಠೇಕಾ ೧ — ಧಾ ದಿನ್ ನಾನಾ | ಧಾ ತಿನ್ ನಾನಾ (ಪುಟ ೫)',
      hi: 'बदल ठेका १ — धा धिन् नाना | धा तिन् नाना',
    },
    descriptions: {
      en: 'Notebook p. 5 Row 1: crisp double NaNa pickup on beats 3 and 6.',
      kn: 'ಪುಟ ೫ರ ಸಾಲು ೧: ೩ ಮತ್ತು ೬ನೇ ಮಾತ್ರೆಯಲ್ಲಿ ನಾನಾ ಅಲಂಕಾರ.',
      hi: 'पृष्ठ ५ पंक्ति १: ३ व ६ मात्रा पर नाना अलंकरण।',
    },
    cells: [
      ['dha'], ['dhin'], ['na', 'na'],
      ['dha'], ['tin'], ['na', 'na'],
    ],
  },
  {
    id: 'dadra-guru-tita',
    taalId: 'dadra',
    layaBand: 'madhya',
    bpmRange: { min: 70, max: 155, recommended: 104 },
    source: 'guru',
    names: {
      en: 'Guru Badal 2 — Dha Dhin TiTa | Dha Tin TiTa (p. 5)',
      kn: 'ಬದಲ್ ಠೇಕಾ ೨ — ಧಾ ದಿನ್ ತಿಟ | ಧಾ ತಿನ್ ತಿಟ (ಪುಟ ೫)',
      hi: 'बदल ठेका २ — धा धिन् तिट | धा तिन् तिट',
    },
    descriptions: {
      en: 'Notebook p. 5 Row 3: balanced TiTa closure on both halves.',
      kn: 'ಪುಟ ೫ರ ಸಾಲು ೩: ೩ ಮತ್ತು ೬ನೇ ಮಾತ್ರೆಯಲ್ಲಿ ತಿಟ ನಡಿಗೆ.',
      hi: 'पृष्ठ ५ पंक्ति ३: ३ व ६ मात्रा पर तिट युक्त दादरा।',
    },
    cells: [
      ['dha'], ['dhin'], ['tita'],
      ['dha'], ['tin'], ['tita'],
    ],
  },
  {
    id: 'dadra-guru-tirakita',
    taalId: 'dadra',
    layaBand: 'madhya',
    bpmRange: { min: 75, max: 150, recommended: 108 },
    source: 'guru',
    names: {
      en: 'Guru Badal 3 — Dha Dhin TiRaKiTa | Dha Tin TiRaKiTa (p. 5)',
      kn: 'ಬದಲ್ ಠೇಕಾ ೩ — ಧಾ ದಿನ್ ತಿರಕಿಟ | ಧಾ ತಿನ್ ತಿರಕಿಟ (ಪುಟ ೫)',
      hi: 'बदल ठेका ३ — धा धिन् तिरकिट | धा तिन् तिरकिट',
    },
    descriptions: {
      en: 'Notebook p. 5 Row 4: crisp TiRaKiTa ornament into Khali & Sam.',
      kn: 'ಪುಟ ೫ರ ಸಾಲು ೪: ಖಾಲಿ ಹಾಗೂ ಸಮ್ ಮುನ್ನ ತಿರಕಿಟ ಭರಾವ್.',
      hi: 'पृष्ठ ५ पंक्ति ४: खाली व सम से पूर्व तिरकिट भराव।',
    },
    cells: [
      ['dha'], ['dhin'], ['tirakita'],
      ['dha'], ['tin'], ['tirakita'],
    ],
  },
  {
    id: 'dadra-guru-dhindhin-na',
    taalId: 'dadra',
    layaBand: 'madhya',
    bpmRange: { min: 68, max: 145, recommended: 96 },
    source: 'guru',
    names: {
      en: 'Guru Badal 4 — Dha DhinDhin Na | Dha TinTin Na (p. 5)',
      kn: 'ಬದಲ್ ಠೇಕಾ ೪ — ಧಾ ದಿನ್‌ದಿನ್ ನಾ | ಧಾ ತಿನ್‌ತಿನ್ ನಾ (ಪುಟ ೫)',
      hi: 'बदल ठेका ४ — धा धिन्-धिन् ना | धा तिन्-तिन् ना',
    },
    descriptions: {
      en: 'Notebook p. 5 Row 6: doubled Dhin-Dhin / Tin-Tin mid-vibhag pulse.',
      kn: 'ಪುಟ ೫ರ ಸಾಲು ೬: ೨ ಮತ್ತು ೫ನೇ ಮಾತ್ರೆಯಲ್ಲಿ ದಿನ್‌ದಿನ್ / ತಿನ್‌ತಿನ್ ದ್ವಿಗುಣ.',
      hi: 'पृष्ठ ५ पंक्ति ६: २ व ५ मात्रा पर धिन्-धिन् / तिन्-तिन् द्विगुण।',
    },
    cells: [
      ['dha'], ['dhin', 'dhin'], ['na'],
      ['dha'], ['tin', 'tin'], ['na'],
    ],
  },
  {
    id: 'dadra-guru-dhadha-dhinna',
    taalId: 'dadra',
    layaBand: 'drut',
    bpmRange: { min: 110, max: 210, recommended: 144 },
    source: 'guru',
    names: {
      en: 'Guru Badal 5 — DhaDha Dhin Na | DhaDha Tin Na (p. 5)',
      kn: 'ಬದಲ್ ಠೇಕಾ ೫ — ಧಾಧಾ ದಿನ್ ನಾ | ಧಾಧಾ ತಿನ್ ನಾ (ಪುಟ ೫)',
      hi: 'बदल ठेका ५ — धाधा धिन् ना | धाधा तिन् ना',
    },
    descriptions: {
      en: 'Notebook p. 5 Row 8: energetic DhaDha downbeat drive for brisk Dadra.',
      kn: 'ಪುಟ ೫ರ ಸಾಲು ೮: ೧ ಮತ್ತು ೪ನೇ ಮಾತ್ರೆಯಲ್ಲಿ ಜೋಡಿ ಧಾಧಾ ನಡಿಗೆ.',
      hi: 'पृष्ठ ५ पंक्ति ८: १ व ४ मात्रा पर धाधा प्रहार।',
    },
    cells: [
      ['dha', 'dha'], ['dhin'], ['na'],
      ['dha', 'dha'], ['tin'], ['na'],
    ],
  },
  {
    id: 'dadra-guru-tirakita-dimdim',
    taalId: 'dadra',
    layaBand: 'bhajan_laggi',
    bpmRange: { min: 100, max: 200, recommended: 136 },
    source: 'guru',
    names: {
      en: 'Guru Badal 6 — Dha TiRaKiTa S | Ta Din Din (p. 6)',
      kn: 'ಬದಲ್ ಠೇಕಾ ೬ — ಧಾ ತಿರಕಿಟ S | ತಾ ದಿಂ ದಿಂ (ಪುಟ ೬)',
      hi: 'बदल ठेका ६ — धा तिरकिट ऽ | ता दिं दिं',
    },
    descriptions: {
      en: 'Notebook p. 6 Row 4: syncopated TiRaKiTa answered by resonant Ta Din Din.',
      kn: 'ಪುಟ ೬ರ ಸಾಲು ೪: ಧಾ ತಿರಕಿಟ S | ತಾ ದಿಂ ದಿಂ ಲಯಬದ್ಧ ಪ್ರಕಾರ.',
      hi: 'पृष्ठ ६ पंक्ति ४: धा तिरकिट ऽ | ता दिं दिं प्रकार।',
    },
    cells: [
      ['dha'], ['tirakita'], ['avagraha'],
      ['ta'], ['din'], ['din'],
    ],
  },
  {
    id: 'jhaptaal-guru-nana',
    taalId: 'jhaptaal',
    layaBand: 'madhya',
    bpmRange: { min: 75, max: 145, recommended: 105 },
    source: 'guru',
    names: {
      en: 'Guru Badal 1 — Dhi NaNa | Dhi Dhi NaNa (p. 9)',
      kn: 'ಬದಲ್ ಠೇಕಾ ೧ — ಧಿ ನಾನಾ | ಧಿ ಧಿ ನಾನಾ (ಪುಟ ೯)',
      hi: 'बदल ठेका १ — धि नाना | धि धि नाना',
    },
    descriptions: {
      en: 'Notebook p. 9 Row 1: doubled NaNa ending on every Jhaptaal vibhag.',
      kn: 'ಪುಟ ೯ರ ಸಾಲು ೧: ಪ್ರತಿ ವಿಭಾಗದ ಕೊನೆಯಲ್ಲಿ ನಾನಾ ಅಲಂಕಾರ.',
      hi: 'पृष्ठ ९ पंक्ति १: प्रत्येक विभाग के अंत में नाना अलंकरण।',
    },
    cells: [
      ['dhi'], ['na', 'na'],
      ['dhi'], ['dhi'], ['na', 'na'],
      ['ti'], ['na', 'na'],
      ['dhi'], ['dhi'], ['na', 'na'],
    ],
  },
  {
    id: 'jhaptaal-guru-tita',
    taalId: 'jhaptaal',
    layaBand: 'madhya',
    bpmRange: { min: 75, max: 145, recommended: 108 },
    source: 'guru',
    names: {
      en: 'Guru Badal 2 — Dhi NaTiTa | Dhi Dhi NaTiTa (p. 9)',
      kn: 'ಬದಲ್ ಠೇಕಾ ೨ — ಧಿ ನಾತಿಟ | ಧಿ ಧಿ ನಾತಿಟ (ಪುಟ ೯)',
      hi: 'बदल ठेका २ — धि नातिट | धि धि नातिट',
    },
    descriptions: {
      en: 'Notebook p. 9 Row 3: lively Na-TiTa pickup on vibhag cadences.',
      kn: 'ಪುಟ ೯ರ ಸಾಲು ೩: ನಾ-ತಿಟ ಚುರುಕಾದ ಬದಲ್ ಠೇಕಾ.',
      hi: 'पृष्ठ ९ पंक्ति ३: ना-तिट अलंकरण सहित झपताल।',
    },
    cells: [
      ['dhi'], ['na', 'tita'],
      ['dhi'], ['dhi'], ['na', 'tita'],
      ['ti'], ['na', 'tita'],
      ['dhi'], ['dhi'], ['na', 'tita'],
    ],
  },
  {
    id: 'jhaptaal-guru-dhagina-2nd',
    taalId: 'jhaptaal',
    layaBand: 'drut',
    bpmRange: { min: 120, max: 220, recommended: 160 },
    source: 'guru',
    names: {
      en: 'Guru 2nd-Kaala 2 — Dha S Dhi GiNa | Ta Ke Dha GiNa (p. 10)',
      kn: '೨ನೇ ಕಾಲ ೨ — ಧಾ S ಧಿ ಗಿನಾ | ತಾ ಕೆ ಧಾ ಗಿನಾ (ಪುಟ ೧೦)',
      hi: 'दूसरी लय २ — धा ऽ धि गिना | ता के धा गिना',
    },
    descriptions: {
      en: 'Notebook p. 10 Row 2: brisk 2nd-kaala Bayan Dhi-GiNa drive.',
      kn: 'ಪುಟ ೧೦ರ ಸಾಲು ೨: ವೇಗದ ೨ನೇ ಕಾಲದ ಧಿ ಗಿನಾ ನಡೆಯುಳ್ಳ ಝಪ್‌ತಾಲ್.',
      hi: 'पृष्ठ १० पंक्ति २: दूसरी लय का धि-गिना झपताल प्रकार।',
    },
    cells: [
      ['dha'], ['avagraha'],
      ['dhi'], ['gi'], ['na'],
      ['ta'], ['ke'],
      ['dha'], ['gi'], ['na'],
    ],
  },
  {
    id: 'jhaptaal-guru-tirakita-2nd',
    taalId: 'jhaptaal',
    layaBand: 'drut',
    bpmRange: { min: 130, max: 230, recommended: 168 },
    source: 'guru',
    names: {
      en: 'Guru 2nd-Kaala 3 — Dha S Dha TiRaKiTa | Ta Ke Dha TiRaKiTa (p. 10)',
      kn: '೨ನೇ ಕಾಲ ೩ — ಧಾ S ಧಾ ತಿರಕಿಟ | ತಾ ಕೆ ಧಾ ತಿರಕಿಟ (ಪುಟ ೧೦)',
      hi: 'दूसरी लय ३ — धा ऽ धा तिरकिट | ता के धा तिरकिट',
    },
    descriptions: {
      en: 'Notebook p. 10 Row 3: high-clarity 2nd-kaala TiRaKiTa stride.',
      kn: 'ಪುಟ ೧೦ರ ಸಾಲು ೩: ೨ನೇ ಕಾಲದಲ್ಲಿ ತಿರಕಿಟ ಸೇರಿಸಿದ ದ್ರುತ ಝಪ್‌ತಾಲ್.',
      hi: 'पृष्ठ १० पंक्ति ३: दूसरी लय में तिरकिट युक्त झपताल।',
    },
    cells: [
      ['dha'], ['avagraha'],
      ['dha'], ['tirakita'], ['avagraha'],
      ['ta'], ['ke'],
      ['dha'], ['tirakita'], ['avagraha'],
    ],
  },
  {
    id: 'deepchandi-guru-nati',
    taalId: 'deepchandi',
    layaBand: 'madhya',
    bpmRange: { min: 70, max: 140, recommended: 100 },
    source: 'guru',
    names: {
      en: 'Guru Badal 1 — Dha Dhin NaTi | Ta Tin NaTi (p. 11)',
      kn: 'ಬದಲ್ ಠೇಕಾ ೧ — ಧಾ ಧಿಂ ನಾತಿ | ತಾ ತಿಂ ನಾತಿ (ಪುಟ ೧೧)',
      hi: 'बदल ठेका १ — धा धिं नाति | ता तिं नाति',
    },
    descriptions: {
      en: 'Notebook p. 11 Row 3: NaTi ornament on beats 3, 7, 10, 14.',
      kn: 'ಪುಟ ೧೧ರ ಸಾಲು ೩: ನಾತಿ ಮುಕ್ತಾಯದ ದೀಪಚಂದಿ ಬದಲ್ ಠೇಕಾ.',
      hi: 'पृष्ठ ११ पंक्ति ३: नाति युक्त दीपचंदी प्रकार।',
    },
    cells: [
      ['dha'], ['dhin'], ['na', 'ti'],
      ['dha'], ['dha'], ['tin'], ['na', 'ti'],
      ['ta'], ['tin'], ['na', 'ti'],
      ['dha'], ['dha'], ['dhin'], ['na', 'ti'],
    ],
  },
  {
    id: 'deepchandi-guru-tita',
    taalId: 'deepchandi',
    layaBand: 'madhya',
    bpmRange: { min: 75, max: 145, recommended: 104 },
    source: 'guru',
    names: {
      en: 'Guru Badal 2 — Dha Dhin TiTa | Ta Tin TiTa (p. 11)',
      kn: 'ಬದಲ್ ಠೇಕಾ ೨ — ಧಾ ಧಿಂ ತಿಟ | ತಾ ತಿಂ ತಿಟ (ಪುಟ ೧೧)',
      hi: 'बदल ठेका २ — धा धिं तिट | ता तिं तिट',
    },
    descriptions: {
      en: 'Notebook p. 11 Row 4: closed Dayan TiTa pickups across all 4 vibhags.',
      kn: 'ಪುಟ ೧೧ರ ಸಾಲು ೪: ೪ ವಿಭಾಗಗಳಲ್ಲೂ ತಿಟ ನಡಿಗೆಯ ದೀಪಚಂದಿ.',
      hi: 'पृष्ठ ११ पंक्ति ४: चारों विभागों में तिट भराव।',
    },
    cells: [
      ['dha'], ['dhin'], ['tita'],
      ['dha'], ['dha'], ['tin'], ['tita'],
      ['ta'], ['tin'], ['tita'],
      ['dha'], ['dha'], ['dhin'], ['tita'],
    ],
  },
  {
    id: 'deepchandi-guru-dhinna-nati',
    taalId: 'deepchandi',
    layaBand: 'madhya',
    bpmRange: { min: 75, max: 145, recommended: 106 },
    source: 'guru',
    names: {
      en: 'Guru Badal 3 — Dha DhinNa NaTi | Ta TinNa NaTi (p. 11)',
      kn: 'ಬದಲ್ ಠೇಕಾ ೩ — ಧಾ ಧಿನ್ನಾ ನಾತಿ | ತಾ ತಿನ್ನಾ ನಾತಿ (ಪುಟ ೧೧)',
      hi: 'बदल ठेका ३ — धा धिन्ना नाति | ता तिन्ना नाति',
    },
    descriptions: {
      en: 'Notebook p. 11 Row 6: brisk DhinNa/TinNa + NaTi semi-classical swing.',
      kn: 'ಪುಟ ೧೧ರ ಸಾಲು ೬: ಲಘು ಶಾಸ್ತ್ರೀಯ ಠುಮರಿಗೆ ಧಿನ್ನಾ-ನಾತಿ ದೀಪಚಂದಿ.',
      hi: 'पृष्ठ ११ पंक्ति ६: ठुमरी संगति हेतु धिन्ना-नाति प्रकार।',
    },
    cells: [
      ['dha'], ['dhinna'], ['na', 'ti'],
      ['dha'], ['dha'], ['tinna'], ['na', 'ti'],
      ['ta'], ['tinna'], ['na', 'ti'],
      ['dha'], ['dha'], ['dhinna'], ['na', 'ti'],
    ],
  },
  {
    id: 'keherwa-guru-dha-dha-tin',
    taalId: 'keherwa',
    layaBand: 'madhya',
    bpmRange: { min: 80, max: 165, recommended: 112 },
    source: 'guru',
    names: {
      en: 'Guru Badal 2 — Dha Dha Dha Tin | Na Ka Dhi Na (p. 13)',
      kn: 'ಬದಲ್ ಠೇಕಾ ೨ — ಧಾ ಧಾ ಧಾ ತಿನ್ | ನಾ ಕ ಧಿ ನಾ (ಪುಟ ೧೩)',
      hi: 'बदल ठेका २ — धा धा धा तिन् | ना क धि ना',
    },
    descriptions: {
      en: 'Notebook p. 13 Row 2: bold triple-Dha opening into Na Ka Dhi Na.',
      kn: 'ಪುಟ ೧೩ರ ಸಾಲು ೨: ಆರಂಭದಲ್ಲಿ ತ್ರಿವಿಧ ಧಾ-ಧಾ-ಧಾ ನಡೆ.',
      hi: 'पृष्ठ १३ पंक्ति २: आरंभ में धा-धा-धा प्रहार युक्त कहरवा।',
    },
    cells: [
      ['dha'], ['dha'], ['dha'], ['tin'],
      ['na'], ['ka'], ['dhi'], ['na'],
    ],
  },
  {
    id: 'keherwa-guru-dha-dhin-nana',
    taalId: 'keherwa',
    layaBand: 'madhya',
    bpmRange: { min: 85, max: 170, recommended: 118 },
    source: 'guru',
    names: {
      en: 'Guru Badal 4 — Dha Dhin Na Na | Dha Tin Na Na (p. 13)',
      kn: 'ಬದಲ್ ಠೇಕಾ ೪ — ಧಾ ದಿನ್ ನಾ ನಾ | ಧಾ ತಿನ್ ನಾ ನಾ (ಪುಟ ೧೩)',
      hi: 'बदल ठेका ४ — धा धिन् ना ना | धा तिन् ना ना',
    },
    descriptions: {
      en: 'Notebook p. 13 Row 4: open Na-Na balance across both 4-beat halves.',
      kn: 'ಪುಟ ೧೩ರ ಸಾಲು ೪: ಎರಡೂ ವಿಭಾಗಗಳಲ್ಲಿ ನಾ-ನಾ ಸಮತೋಲನ.',
      hi: 'पृष्ठ १३ पंक्ति ४: दोनों विभागों में ना-ना संतुलन।',
    },
    cells: [
      ['dha'], ['dhin'], ['na'], ['na'],
      ['dha'], ['tin'], ['na', 'na'], ['na', 'na'],
    ],
  },
  {
    id: 'keherwa-guru-tita-tintin',
    taalId: 'keherwa',
    layaBand: 'drut',
    bpmRange: { min: 130, max: 240, recommended: 176 },
    source: 'guru',
    names: {
      en: 'Guru Badal 6 — Dha TiTa Tin Tin | Ta TiTa Dhin Dhin (p. 13)',
      kn: 'ಬದಲ್ ಠೇಕಾ ೬ — ಧಾ ತಿಟ ತಿನ್ ತಿನ್ | ತಾ ತಿಟ ದಿನ್ ದಿನ್ (ಪುಟ ೧೩)',
      hi: 'बदल ठेका ६ — धा तिट तिन् तिन् | ता तिट धिन् धिन्',
    },
    descriptions: {
      en: 'Notebook p. 13 Row 6–7: fast TiTa-driven Keherwa laggi feel.',
      kn: 'ಪುಟ ೧೩ರ ಸಾಲು ೬: ವೇಗದ ತಿಟ ನಡಿಗೆಯ ಕಹರವಾ ಪ್ರಕಾರ.',
      hi: 'पृष्ठ १३ पंक्ति ६: द्रुत तिट चलन युक्त कहरवा।',
    },
    cells: [
      ['dha'], ['tita'], ['tin'], ['tin'],
      ['ta'], ['tita'], ['dhin'], ['dhin'],
    ],
  },
  {
    id: 'keherwa-guru-bhajan-dadha',
    taalId: 'keherwa',
    layaBand: 'bhajan_laggi',
    bpmRange: { min: 85, max: 175, recommended: 120 },
    source: 'guru',
    names: {
      en: 'Bhajan Badal 2 — DhaDha NaDhin Dhin NaS (p. 16)',
      kn: 'ಭಜನ್ ಬದಲ್ ೨ — ಧಾಧಾ ನಾಧಿನ್ ಧಿನ್ ನಾS (ಪುಟ ೧೬)',
      hi: 'भजन बदल २ — धाधा नाधिन् धिन् नाऽ',
    },
    descriptions: {
      en: 'Notebook p. 16 Row 2: weighty double-Dha devotional Bhajan lift.',
      kn: 'ಪುಟ ೧೬ರ ಸಾಲು ೨: ಭಜನೆಗೆ ಗಂಭೀರ ಧಾಧಾ-ನಾಧಿನ್ ಆರಂಭ.',
      hi: 'पृष्ठ १६ पंक्ति २: भजन में धाधा-नाधिन् उठान।',
    },
    cells: [
      ['dha', 'dha'], ['na', 'dhin'], ['dhin'], ['na', 'avagraha'],
      ['dha', 'dha'], ['na', 'tin'], ['tin'], ['na', 'avagraha'],
    ],
  },
  {
    id: 'keherwa-guru-bhajan-nana',
    taalId: 'keherwa',
    layaBand: 'bhajan_laggi',
    bpmRange: { min: 95, max: 190, recommended: 128 },
    source: 'guru',
    names: {
      en: 'Bhajan Badal 3 — DhinS NaDhin Dhin NaNa | NaTi (p. 16)',
      kn: 'ಭಜನ್ ಬದಲ್ ೩ — ಧಿನ್S ನಾಧಿನ್ ಧಿನ್ ನಾನಾ (ಪುಟ ೧೬)',
      hi: 'भजन बदल ३ — धिन्ऽ नाधिन् धिन् नाना',
    },
    descriptions: {
      en: 'Notebook p. 16 Rows 3–4: crisp NaNa / NaTi devotional turnaround.',
      kn: 'ಪುಟ ೧೬ರ ಸಾಲು ೩–೪: ಭಜನ್ ಠೇಕಾದಲ್ಲಿ ನಾನಾ/ನಾತಿ ಮುಕ್ತಾಯ.',
      hi: 'पृष्ठ १६ पंक्ति ३–४: भजन ठेका में नाना/नाति भराव।',
    },
    cells: [
      ['dhin', 'avagraha'], ['na', 'dhin'], ['dhin'], ['na', 'na'],
      ['dhin', 'avagraha'], ['na', 'tin'], ['tin'], ['na', 'ti'],
    ],
  },
  {
    id: 'teentaal-guru-nana',
    taalId: 'teentaal',
    layaBand: 'madhya',
    bpmRange: { min: 60, max: 145, recommended: 100 },
    source: 'guru',
    names: {
      en: 'Guru Badal 3 — ...NaNa Vibhag Pickups (p. 14)',
      kn: 'ಬದಲ್ ಠೇಕಾ ೩ — ನಾನಾ ವಿಭಾಗ ಮುಕ್ತಾಯ (ಪುಟ ೧೪)',
      hi: 'बदल ठेका ३ — नाना विभाग अलंकरण',
    },
    descriptions: {
      en: 'Notebook p. 14 Row 3: Teentaal with doubled NaNa at beats 4, 8, 12, 16.',
      kn: 'ಪುಟ ೧೪ರ ಸಾಲು ೩: ೪, ೮, ೧೨ ಮತ್ತು ೧೬ನೇ ಮಾತ್ರೆಯಲ್ಲಿ ನಾನಾ ಅಲಂಕಾರ.',
      hi: 'पृष्ठ १४ पंक्ति ३: ४, ८, १२, १६ मात्रा पर नाना भराव।',
    },
    cells: [
      ['dha'], ['dhin'], ['dhin'], ['na', 'na'],
      ['dha'], ['dhin'], ['dhin'], ['na', 'na'],
      ['dha'], ['tin'], ['tin'], ['na', 'na'],
      ['ta'], ['dhin'], ['dhin'], ['na', 'na'],
    ],
  },
  {
    id: 'teentaal-guru-nati',
    taalId: 'teentaal',
    layaBand: 'madhya',
    bpmRange: { min: 65, max: 155, recommended: 108 },
    source: 'guru',
    names: {
      en: 'Guru Badal 4 — ...NaTi Vibhag Pickups (p. 14)',
      kn: 'ಬದಲ್ ಠೇಕಾ ೪ — ನಾತಿ ವಿಭಾಗ ಮುಕ್ತಾಯ (ಪುಟ ೧೪)',
      hi: 'बदल ठेका ४ — नाति विभाग अलंकरण',
    },
    descriptions: {
      en: 'Notebook p. 14 Row 4: Teentaal with crisp NaTi on beats 4, 8, 12, 16.',
      kn: 'ಪುಟ ೧೪ರ ಸಾಲು ೪: ೪, ೮, ೧೨ ಮತ್ತು ೧೬ನೇ ಮಾತ್ರೆಯಲ್ಲಿ ನಾತಿ ನಡಿಗೆ.',
      hi: 'पृष्ठ १४ पंक्ति ४: ४, ८, १२, १६ मात्रा पर नाति भराव।',
    },
    cells: [
      ['dha'], ['dhin'], ['dhin'], ['na', 'ti'],
      ['dha'], ['dhin'], ['dhin'], ['na', 'ti'],
      ['dha'], ['tin'], ['tin'], ['na', 'ti'],
      ['ta'], ['dhin'], ['dhin'], ['na', 'ti'],
    ],
  },
  {
    id: 'teentaal-guru-fast-200',
    taalId: 'teentaal',
    layaBand: 'drut',
    bpmRange: { min: 150, max: 250, recommended: 200 },
    source: 'guru',
    names: {
      en: 'Guru Fast 200-BPM — GheGhe TiTa Teentaal (p. 14)',
      kn: 'ದ್ರುತ್ 200-BPM — ಘೆಘೆ ತಿಟ ತೀನ್‌ತಾಲ್ (ಪುಟ ೧೪)',
      hi: 'द्रुत 200-BPM — घेघे तिट तीनताल',
    },
    descriptions: {
      en: 'Notebook p. 14 bottom note ("Fast 200"): resonant GheGhe / TiTa drive.',
      kn: 'ಪುಟ ೧೪ರ ಕೆಳಗಿನ ೨೦೦ ವೇಗದ ಘೆಘೆ-ತಿಟ ದ್ರುತ್ ಪ್ರಕಾರ.',
      hi: 'पृष्ठ १४ का २०० लय घेघे-तिट द्रुत प्रकार।',
    },
    cells: [
      ['dha'], ['dhin'], ['dhin'], ['dha'],
      ['dha'], ['gheghe'], ['tita'], ['dha'],
      ['dha'], ['tin'], ['tin'], ['ta'],
      ['ta'], ['gheghe'], ['tita'], ['dha'],
    ],
  },
  {
    id: 'teentaal-guru-punjabi-dhadhas',
    taalId: 'teentaal',
    layaBand: 'madhya',
    bpmRange: { min: 65, max: 135, recommended: 96 },
    source: 'guru',
    names: {
      en: 'Punjabi Badal 2 — DhaDha S TiTa Addha (p. 20)',
      kn: 'ಪಂಜಾಬಿ ಬದಲ್ ೨ — ಧಾಧಾ S ತಿಟ ಅದ್ಧಾ (ಪುಟ ೨೦)',
      hi: 'पंजाबी बदल २ — धाधा ऽ तिट अद्धा',
    },
    descriptions: {
      en: 'Notebook p. 20 Row 2–4: DhaDha S & DhaTiTa inflection in Addha/Punjabi.',
      kn: 'ಪುಟ ೨೦ರ ಸಾಲು ೨–೪: ಧಾಧಾ S ಮತ್ತು ಧಾತಿಟ ಸಹಿತ ಪಂಜಾಬಿ ಠೇಕಾ.',
      hi: 'पृष्ठ २० पंक्ति २–४: धाधा ऽ व धातिट युक्त पंजाबी ठेका।',
    },
    cells: [
      ['dha', 'ge'], ['avagraha', 'dhin'], ['avagraha', 'dhin'], ['na', 'na'],
      ['dha', 'ge'], ['dha', 'dha'], ['avagraha', 'dhin'], ['na', 'ti'],
      ['dha', 'ge'], ['avagraha', 'tin'], ['avagraha', 'tin'], ['na', 'na'],
      ['ta', 'ke'], ['dha', 'dha'], ['tita'], ['na', 'na'],
    ],
  },
  {
    id: 'ektaal-guru-dhin-tita',
    taalId: 'ektaal',
    layaBand: 'madhya',
    bpmRange: { min: 60, max: 140, recommended: 96 },
    source: 'guru',
    names: {
      en: 'Guru Badal 2 — DhaGe TiTa Ektaal (p. 15)',
      kn: 'ಬದಲ್ ಠೇಕಾ ೨ — ಧಾಗೆ ತಿಟ ಏಕ್‌ತಾಲ್ (ಪುಟ ೧೫)',
      hi: 'बदल ठेका २ — धागे तिट एकताल',
    },
    descriptions: {
      en: 'Notebook p. 15 Row 2: lighter DhaGe-TiTa articulation for clean speed.',
      kn: 'ಪುಟ ೧೫ರ ಸಾಲು ೨: ಸುಲಭ ಹಾಗೂ ಸ್ಪಷ್ಟ ಧಾಗೆ-ತಿಟ ಏಕ್‌ತಾಲ್ ಪ್ರಕಾರ.',
      hi: 'पृष्ठ १५ पंक्ति २: स्पष्ट धागे-तिट युक्त एकताल।',
    },
    cells: [
      ['din'], ['din'],
      ['dhage'], ['tita'],
      ['tun'], ['na'],
      ['ka'], ['tin'],
      ['dhage'], ['tita'],
      ['din'], ['na'],
    ],
  },
  {
    id: 'ektaal-guru-paran-ang',
    taalId: 'ektaal',
    layaBand: 'drut',
    bpmRange: { min: 130, max: 240, recommended: 170 },
    source: 'guru',
    names: {
      en: 'Guru Badal 10 — DhaGe TeTa & GaDiGaNa Ektaal (p. 15)',
      kn: 'ಬದಲ್ ಠೇಕಾ ೧೦ — ಧಾಗೆ ತೇಟ ಗದಿಗನ ಏಕ್‌ತಾಲ್ (ಪುಟ ೧೫)',
      hi: 'बदल ठेका १० — धागे तेत गदिगन एकताल',
    },
    descriptions: {
      en: 'Notebook p. 15 Row 10: resonant DhaGe-TeTa & GaDiGaNa climax phrasing.',
      kn: 'ಪುಟ ೧೫ರ ಸಾಲು ೧೦: ಧಾಗೆ-ತೇಟ ಮತ್ತು ಗದಿಗನ ಭರಾವ್ ಇರುವ ಏಕ್‌ತಾಲ್.',
      hi: 'पृष्ठ १५ पंक्ति १०: धागे-तेत व गदिगन अलंकरण युक्त एकताल।',
    },
    cells: [
      ['din'], ['din'],
      ['dhage'], ['tete'],
      ['tun'], ['na'],
      ['ka', 'ta'], ['dha', 'ti'],
      ['taka', 'gadigana'], ['dhage', 'tirakita'],
      ['dhin'], ['na'],
    ],
  },
];

export const GURU_NOTEBOOK_TIHAIS: ComposedTihaiPreset[] = [
  {
    id: 'tihai-guru-mar03-tipalli-chakradar',
    taalId: 'teentaal',
    kind: 'chakradar',
    names: {
      en: 'Guru Tipalli Chakradar — DhaTiRaKiTaTaKa ×1, ×2, ×3 (03 March)',
      kn: 'ಗುರು ತಿಪಲ್ಲಿ ಚಕ್ರದಾರ್ — ಧಾತಿರಕಿಟತಕ ×೧, ×೨, ×೩ (೦೩ ಮಾರ್ಚ್)',
      hi: 'गुरु तिपल्ली चक्रदार — धातिरकिटतक ×१, ×२, ×३',
    },
    descriptions: {
      en: 'Expanding 1×, 2×, 3× DhaTiRaKiTaTaKa → DhaTiDha (11m × 3 = 32m + Sam!).',
      kn: 'ಧಾತಿರಕಿಟತಕ ೧ ಬಾರಿ, ೨ ಬಾರಿ, ೩ ಬಾರಿ ವಿಸ್ತರಿಸಿ ಸಮ್ ಮೇಲೆ ಧಾ! (೧೧×೩ = ೩೩).',
      hi: 'धातिरकिटतक १, २ व ३ बार बढ़त करते हुए सम पर धा (११×३ = ३३)।',
    },
    startMatra: 1,
    layaMultiplier: 2,
    cells: [
      // Palla 1 (11m: 3 + 4 + 4)
      ['dha', 'tirakitataka'], ['dhati', 'dha'], ['avagraha'],
      ['dha', 'tirakitataka'], ['ta', 'tirakitataka'], ['dhati', 'dha'], ['avagraha'],
      ['dha', 'tirakitataka'], ['dha', 'tirakitataka'], ['dha', 'tirakitataka'], ['dhati', 'dha'],
      // Palla 2 (11m)
      ['dha', 'tirakitataka'], ['dhati', 'dha'], ['avagraha'],
      ['dha', 'tirakitataka'], ['ta', 'tirakitataka'], ['dhati', 'dha'], ['avagraha'],
      ['dha', 'tirakitataka'], ['dha', 'tirakitataka'], ['dha', 'tirakitataka'], ['dhati', 'dha'],
      // Palla 3 (10m + Sam!)
      ['dha', 'tirakitataka'], ['dhati', 'dha'], ['avagraha'],
      ['dha', 'tirakitataka'], ['ta', 'tirakitataka'], ['dhati', 'dha'], ['avagraha'],
      ['dha', 'tirakitataka'], ['dha', 'tirakitataka'], ['dha', 'tirakitataka'],
      ['dha'],
    ],
  },
  {
    id: 'tihai-guru-mar05-teentaal-33',
    taalId: 'teentaal',
    kind: 'chakradar',
    names: {
      en: 'Guru 05-March Tihai — [(DhaTi DhaGe TinNa KinNa)×2 Dha S S] × 3',
      kn: 'ಗುರು ತಿಹಾಯಿ (೦೫ ಮಾರ್ಚ್) — [(ಧಾತಿಧಾಗೆ ತಿನ್ನಾಕಿನ್ನಾ)×೨ ಧಾSS] × ೩',
      hi: 'गुरु तिहाई — [(धातिधागे तिन्नाकिन्ना)×२ धाऽऽ] × ३',
    },
    descriptions: {
      en: '11-matra phrase × 3 = 33 (2 cycles of Teentaal + final Dha on Sam!).',
      kn: 'ರೂಪಕ್ ಮೋಟಿಫ್ ಅನ್ನು ದ್ವಿಗುಣಗೊಳಿಸಿ ತೀನ್‌ತಾಲ್ ಸಮ್ ಮೇಲೆ ಮುಕ್ತಾಯವಾಗುವ ೩೩ ಮಾತ್ರೆಯ ತಿಹಾಯಿ.',
      hi: '११ मात्रा पल्ला × ३ = ३३ (२ आवर्तन पूर्ण कर सम पर धा)।',
    },
    startMatra: 1,
    layaMultiplier: 2,
    cells: [
      ['dhati'], ['dhage'], ['tinna'], ['kina'], ['dhati'], ['dhage'], ['tinna'], ['kina'], ['dha'], ['avagraha'], ['avagraha'], ['avagraha'],
      ['dhati'], ['dhage'], ['tinna'], ['kina'], ['dhati'], ['dhage'], ['tinna'], ['kina'], ['dha'], ['avagraha'], ['avagraha'], ['avagraha'],
      ['dhati'], ['dhage'], ['tinna'], ['kina'], ['dhati'], ['dhage'], ['tinna'], ['kina'],
      ['dha'],
    ],
  },
  {
    id: 'tihai-guru-mar03-rupak-dhatidhage',
    taalId: 'rupak',
    kind: 'damdar',
    names: {
      en: 'Guru 03-March Rupak Tihai — [DhaTi DhaGe TinNa KinNa Dha S] × 3',
      kn: 'ರೂಪಕ್ ತಿಹಾಯಿ (೦೩ ಮಾರ್ಚ್) — [ಧಾತಿಧಾಗೆ ತಿನ್ನಾಕಿನ್ನಾ ಧಾS] × ೩',
      hi: 'रूपक तिहाई — [धातिधागे तिन्नाकिन्ना धाऽ] × ३',
    },
    descriptions: {
      en: '5-matra Palla × 3 = 15 (2 cycles of 7-matra Rupak + Sam on Beat 1!).',
      kn: '೫ ಮಾತ್ರೆ × ೩ = ೧೫ (೨ ಆವರ್ತನ ರೂಪಕ್ ಪೂರ್ಣಗೊಳಿಸಿ ೧ನೇ ಮಾತ್ರೆ ಸಮ್ ಮೇಲೆ ಧಾ!).',
      hi: '५ मात्रा × ३ = १५ (२ आवर्तन रूपक के बाद सम पर धा)।',
    },
    startMatra: 1,
    layaMultiplier: 2,
    cells: [
      ['dhati'], ['dhage'], ['tinna'], ['kina'], ['dha', 'avagraha'],
      ['dhati'], ['dhage'], ['tinna'], ['kina'], ['dha', 'avagraha'],
      ['dhati'], ['dhage'], ['tinna'], ['kina'],
      ['dha'],
    ],
  },
  {
    id: 'tihai-guru-mar03-rupak-diradira',
    taalId: 'rupak',
    kind: 'damdar',
    names: {
      en: 'Guru 03-March Rupak Rela Tihai — [DiRaDiRa GiDaTaGa TinNa KiTaTaKa Dha S] × 3',
      kn: 'ರೂಪಕ್ ರೇಲಾ ತಿಹಾಯಿ — [ಧಿರಧಿರ ಗಿಡತಕ ತಿನ್ನಾಕಿಟತಕ ಧಾS] × ೩',
      hi: 'रूपक रेला तिहाई — [दिरदिर गिदतग तिन्नाकिटतक धाऽ] × ३',
    },
    descriptions: {
      en: 'Sparkling DiRaDiRa-GiDaTaGa Rela Tihai across 2 cycles of Rupak.',
      kn: '೦೩ ಮಾರ್ಚ್ ನೋಟ್ಸ್‌ನ ವೇಗದ ಧಿರಧಿರ-ಗಿಡತಕ ರೂಪಕ್ ತಿಹಾಯಿ.',
      hi: 'दिरदिर-गिदतग युक्त द्रुत रूपक रेला तिहाई।',
    },
    startMatra: 1,
    layaMultiplier: 2,
    cells: [
      ['diradira'], ['gidataga'], ['tinna'], ['kitataka'], ['dha', 'avagraha'],
      ['diradira'], ['gidataga'], ['tinna'], ['kitataka'], ['dha', 'avagraha'],
      ['diradira'], ['gidataga'], ['tinna'], ['kitataka'],
      ['dha'],
    ],
  },
  {
    id: 'tihai-guru-dadra-tirakita',
    taalId: 'dadra',
    kind: 'damdar',
    names: {
      en: 'Guru Dadra Tihai — [Dhi S S Dha TiRaKiTa] × 3 (Notebook p. 6)',
      kn: 'ಗುರು ದಾದರಾ ತಿಹಾಯಿ — [ಧಿ S S ಧಾ ತಿರಕಿಟ] × ೩ (ಪುಟ ೬)',
      hi: 'गुरु दादरा तिहाई — [धि ऽ ऽ धा तिरकिट] × ३',
    },
    descriptions: {
      en: 'Crisp 1-cycle Dadra Tihai from Notebook p. 6 landing squarely on Sam.',
      kn: 'ಪುಟ ೬ರ ದಾದರಾ ತಿಹಾಯಿ — ನೇರವಾಗಿ ಸಮ್ ಮೇಲೆ ಮುಕ್ತಾಯ.',
      hi: 'पृष्ठ ६ की १ आवर्तन में सम पर समाप्त होने वाली दादरा तिहाई।',
    },
    startMatra: 1,
    layaMultiplier: 2,
    cells: [
      ['dhi', 'avagraha', 'avagraha'], ['dha', 'tirakita'],
      ['dhi', 'avagraha', 'avagraha'], ['dha', 'tirakita'],
      ['dhi', 'avagraha', 'avagraha'], ['dha', 'tirakita'],
      ['dha'],
    ],
  },
  {
    id: 'tihai-guru-tivra-gadigana',
    taalId: 'tivra',
    kind: 'damdar',
    names: {
      en: 'Guru Tivra Tihai — [Dha TiRaKiTa GaDiGaNa Dha S] × 3',
      kn: 'ತೀವ್ರ ತಿಹಾಯಿ — [ಧಾ ತಿರಕಿಟ ಗದಿಗನ ಧಾ S] × ೩',
      hi: 'तीव्र तिहाई — [धा तिरकिट गदिगन धा ऽ] × ३',
    },
    descriptions: {
      en: '5-matra Pakhawaj-ang Tivra Tihai across 2 cycles (14 + 1 = Sam).',
      kn: '೨ ಆವರ್ತನ ತೀವ್ರ ತಾಳದಲ್ಲಿ ಗದಿಗನ ಸಹಿತ ಸಮ್ ಮೇಲೆ ಬೀಳುವ ತಿಹಾಯಿ.',
      hi: '२ आवर्तन तीव्र ताल में गदिगन युक्त तिहाई।',
    },
    startMatra: 1,
    layaMultiplier: 2,
    cells: [
      ['dha'], ['tirakita'], ['gadigana'], ['kat'], ['dha', 'avagraha'],
      ['dha'], ['tirakita'], ['gadigana'], ['kat'], ['dha', 'avagraha'],
      ['dha'], ['tirakita'], ['gadigana'], ['kat'],
      ['dha'],
    ],
  },
  {
    id: 'tihai-guru-dhumali-bhajan',
    taalId: 'keherwa',
    kind: 'damdar',
    names: {
      en: 'Guru Dhumali / Bhajan Tihai — [DhaGe TiRaKiTa Dha S] × 3',
      kn: 'ಧುಮಾಳಿ / ಭಜನ್ ತಿಹಾಯಿ — [ಧಾಗೆ ತಿರಕಿಟ ಧಾ S] × ೩',
      hi: 'धुमाली / भजन तिहाई — [धागे तिरकिट धा ऽ] × ३',
    },
    descriptions: {
      en: '5-matra phrase + 1-matra Dam across 2 cycles of 8-matra Dhumali (17 cells).',
      kn: 'ಭಜನೆ ಮತ್ತು ಧುಮಾಳಿ ಮುಕ್ತಾಯಕ್ಕೆ ೨ ಆವರ್ತನದ ಸುಂದರ ತಿಹಾಯಿ.',
      hi: '८-मात्रा धुमाली व भजन समापन हेतु २ आवर्तन तिहाई।',
    },
    startMatra: 1,
    layaMultiplier: 2,
    cells: [
      ['dhage'], ['tirakita'], ['dhati'], ['dhage'], ['dha'], ['avagraha'],
      ['dhage'], ['tirakita'], ['dhati'], ['dhage'], ['dha'], ['avagraha'],
      ['dhage'], ['tirakita'], ['dhati'], ['dhage'],
      ['dha'],
    ],
  },
];

export const GURU_NOTEBOOK_PRESETS: ComposedKaydaPreset[] = [
  // 1. GURU KAYDA #1 (No. 5, pp. 1–3 & 33–34)
  {
    id: 'preset-guru-no5-dhati-dhati-teentaal',
    taalId: 'teentaal',
    type: 'kayda',
    gharana: 'Delhi',
    syllabusLevel: 'foundation',
    defaultBpm: 112,
    titles: {
      en: 'Guru Notebook Kayda #1 (No. 5) — DhaTi DhaTi DhaDha TinNa',
      kn: 'ಗುರು ನೋಟ್ಸ್ ಕಾಯ್ದಾ #೧ (No. 5) — ಧಾತಿ ಧಾತಿ ಧಾಧಾ ತಿನ್ನಾ',
      hi: 'गुरु नोटबुक कायदा #१ — धाति धाति धाधा तिन्ना',
    },
    descriptions: {
      en: 'Complete Kayda from Notebook pp. 1–3 & 33–34 with 6 progressive Paltas & 33-matra Chakradar Tihai.',
      kn: 'ಗುರು ನೋಟ್ಸ್ ಪುಟ ೧–೩ ಮತ್ತು ೩೩–೩೪ರ ಮೂಲ ಕಾಯ್ದಾ, ೬ ಪಲ್ಟಾಗಳು ಮತ್ತು ಚಕ್ರದಾರ್ ತಿಹಾಯಿ.',
      hi: 'गुरु नोटबुक पृष्ठ १–३ का संपूर्ण कायदा, ६ पल्टे एवं चक्रदार तिहाई।',
    },
    kaydaSection: {
      id: 'guru-k1-theme',
      role: 'kayda',
      title: 'Kayda (ಧಾತಿ ಧಾತಿ ಧಾಧಾ ತಿನ್ನಾ | ತಾತಿ ತಾತಿ ಧಾಧಾ ಧಿನ್ನಾ)',
      layaMultiplier: 2,
      cells: [
        ['dha', 'ti'], ['dha', 'ti'], ['dha', 'dha'], ['tin', 'na'],
        ['ta', 'ti'], ['ta', 'ti'], ['dha', 'dha'], ['dhin', 'na'],
        ['ta', 'ti'], ['ta', 'ti'], ['ta', 'ta'], ['tin', 'na'],
        ['dha', 'ti'], ['dha', 'ti'], ['dha', 'dha'], ['dhin', 'na'],
      ],
    },
    paltas: [
      {
        id: 'guru-k1-p1',
        role: 'palta',
        title: 'Palta 1 — [DhaTi DhaTi] × 3 Expansion (p. 1)',
        layaMultiplier: 2,
        cells: [
          ['dha', 'ti'], ['dha', 'ti'], ['dha', 'ti'], ['dha', 'ti'], ['dha', 'ti'], ['dha', 'ti'], ['dha', 'dha'], ['tin', 'na'],
          ['ta', 'ti'], ['ta', 'ti'], ['ta', 'ti'], ['ta', 'ti'], ['ta', 'ti'], ['ta', 'ti'], ['dha', 'dha'], ['dhin', 'na'],
        ],
      },
      {
        id: 'guru-k1-p2',
        role: 'palta',
        title: 'Palta 2 — [DhaTi DhaTi DhaDha] × 2 (p. 1)',
        layaMultiplier: 2,
        cells: [
          ['dha', 'ti'], ['dha', 'ti'], ['dha', 'dha'], ['dha', 'ti'], ['dha', 'ti'], ['dha', 'dha'], ['dha', 'dha'], ['tin', 'na'],
          ['ta', 'ti'], ['ta', 'ti'], ['ta', 'ta'], ['ta', 'ti'], ['ta', 'ti'], ['ta', 'ta'], ['dha', 'dha'], ['dhin', 'na'],
        ],
      },
      {
        id: 'guru-k1-p3',
        role: 'palta',
        title: 'Palta 3 — DhaTi DhaTi DhaDha DhaDha (p. 1)',
        layaMultiplier: 2,
        cells: [
          ['dha', 'ti'], ['dha', 'ti'], ['dha', 'dha'], ['dha', 'dha'], ['dha', 'ti'], ['dha', 'ti'], ['dha', 'dha'], ['tin', 'na'],
          ['ta', 'ti'], ['ta', 'ti'], ['ta', 'ta'], ['ta', 'ta'], ['dha', 'ti'], ['dha', 'ti'], ['dha', 'dha'], ['dhin', 'na'],
        ],
      },
      {
        id: 'guru-k1-p4',
        role: 'palta',
        title: 'Palta 4 — Algebraic [1+1+1+1+2] × 2 + [1+1+2] (pp. 2, 33)',
        layaMultiplier: 4,
        cells: [
          ['dha', 'ti', 'dha', 'ti'], ['dha', 'ti', 'dha', 'ti'], ['dha', 'dha', 'tin', 'na'],
          ['dha', 'ti', 'dha', 'ti'], ['dha', 'ti', 'dha', 'ti'], ['dha', 'dha', 'tin', 'na'],
          ['dha', 'ti', 'dha', 'ti'], ['dha', 'dha', 'tin', 'na'],
          ['ta', 'ti', 'ta', 'ti'], ['ta', 'ti', 'ta', 'ti'], ['ta', 'ta', 'tin', 'na'],
          ['ta', 'ti', 'ta', 'ti'], ['ta', 'ti', 'ta', 'ti'], ['ta', 'ta', 'tin', 'na'],
          ['dha', 'ti', 'dha', 'ti'], ['dha', 'dha', 'dhin', 'na'],
        ],
      },
      {
        id: 'guru-k1-p5',
        role: 'palta',
        title: 'Palta 5 — Algebraic [1+1+2+2] × 2 + [1+1+2] (pp. 2, 33)',
        layaMultiplier: 4,
        cells: [
          ['dha', 'ti', 'dha', 'ti'], ['dha', 'dha', 'tin', 'na'], ['dha', 'dha', 'tin', 'na'],
          ['dha', 'ti', 'dha', 'ti'], ['dha', 'dha', 'tin', 'na'], ['dha', 'dha', 'tin', 'na'],
          ['dha', 'ti', 'dha', 'ti'], ['dha', 'dha', 'tin', 'na'],
          ['ta', 'ti', 'ta', 'ti'], ['ta', 'ta', 'tin', 'na'], ['ta', 'ta', 'tin', 'na'],
          ['ta', 'ti', 'ta', 'ti'], ['ta', 'ta', 'tin', 'na'], ['ta', 'ta', 'tin', 'na'],
          ['dha', 'ti', 'dha', 'ti'], ['dha', 'dha', 'dhin', 'na'],
        ],
      },
      {
        id: 'guru-k1-p6',
        role: 'palta',
        title: 'Palta 6 — Triple TinNa Cadence 1+2+2+2 | 1+2+1+2 (pp. 3, 33)',
        layaMultiplier: 4,
        cells: [
          ['dha', 'ti', 'dha', 'ti'], ['dha', 'dha', 'tin', 'na'], ['dha', 'dha', 'tin', 'na'], ['dha', 'dha', 'tin', 'na'],
          ['dha', 'ti', 'dha', 'ti'], ['dha', 'dha', 'tin', 'na'], ['dha', 'ti', 'dha', 'ti'], ['dha', 'dha', 'tin', 'na'],
          ['ta', 'ti', 'ta', 'ti'], ['ta', 'ta', 'tin', 'na'], ['ta', 'ta', 'tin', 'na'], ['ta', 'ta', 'tin', 'na'],
          ['dha', 'ti', 'dha', 'ti'], ['dha', 'dha', 'dhin', 'na'], ['dha', 'ti', 'dha', 'ti'], ['dha', 'dha', 'dhin', 'na'],
        ],
      },
    ],
    tihaiSection: {
      id: 'guru-k1-chakradar',
      role: 'tihai',
      title: 'Chakradar Tihai (p. 34 — 11m × 3 → Sam)',
      layaMultiplier: 2,
      cells: [
        // Palla 1 (11m)
        ['dha', 'ti'], ['dha', 'ti'], ['dha', 'dha'], ['tin', 'na'], ['dha', 'avagraha'],
        ['dha', 'dha'], ['tin', 'na'], ['dha', 'avagraha'],
        ['dha', 'dha'], ['tin', 'na'], ['dha', 'avagraha'],
        // Palla 2 (11m)
        ['dha', 'ti'], ['dha', 'ti'], ['dha', 'dha'], ['tin', 'na'], ['dha', 'avagraha'],
        ['dha', 'dha'], ['tin', 'na'], ['dha', 'avagraha'],
        ['dha', 'dha'], ['tin', 'na'], ['dha', 'avagraha'],
        // Palla 3 (10m + Sam!)
        ['dha', 'ti'], ['dha', 'ti'], ['dha', 'dha'], ['tin', 'na'], ['dha', 'avagraha'],
        ['dha', 'dha'], ['tin', 'na'], ['dha', 'avagraha'],
        ['dha', 'dha'], ['tin', 'na'],
        ['dha'],
      ],
    },
  },

  // 2. GURU KAYDA #2 (pp. 21–26, Lehara = 168 / 84)
  {
    id: 'preset-guru-dhatita-tinnakinna-teentaal',
    taalId: 'teentaal',
    type: 'kayda',
    gharana: 'Delhi',
    syllabusLevel: 'intermediate',
    defaultBpm: 112,
    titles: {
      en: 'Guru Notebook Kayda #2 — DhaTiTa DhaTiTa DhaDha | TiTa DhaGe TinNaKinNa',
      kn: 'ಗುರು ನೋಟ್ಸ್ ಕಾಯ್ದಾ #೨ — ಧಾತಿಟ ಧಾತಿಟ ಧಾಧಾ | ತಿಟ ಧಾಗೆ ತಿನ್ನಾಕಿನ್ನಾ',
      hi: 'गुरु नोटबुक कायदा #२ — धातिट धातिट धाधा | तिट धागे तीन्नाकिन्ना',
    },
    descriptions: {
      en: 'Chatusra-aligned 3+3+2=8 phrasing from Notebook pp. 21–26 with authentic Paltas & p. 26 Chakradar.',
      kn: 'ಪುಟ ೨೧–೨೬ರ ಧಾತಿಟ-ತೀನ್ನಾಕಿನ್ನಾ ಕಾಯ್ದಾ (ಸರಿಯಾದ ೧೬ ಮಾತ್ರೆಗಳ ವಿನ್ಯಾಸ, ೬ ಪಲ್ಟಾಗಳು ಮತ್ತು ಚಕ್ರದಾರ್).',
      hi: 'पृष्ठ २१–२६ का शुद्ध मात्राबद्ध दिल्ली कायदा, ६ पल्टे एवं चक्रदार तिहाई।',
    },
    kaydaSection: {
      id: 'guru-k2-theme',
      role: 'kayda',
      title: 'Kayda (ಧಾತಿಟ ಧಾತಿಟ ಧಾಧಾ | ತಿಟ ಧಾಗೆ ತಿನ್ನಾಕಿನ್ನಾ)',
      layaMultiplier: 4,
      cells: [
        ['dha', 'ti', 'tta', 'dha'], ['ti', 'tta', 'dha', 'dha'], ['ti', 'tta', 'dha', 'ge'], ['tin', 'na', 'ki', 'na'],
        ['ta', 'ti', 'tta', 'ta'], ['ti', 'tta', 'dha', 'dha'], ['ti', 'tta', 'dha', 'ge'], ['dhin', 'na', 'gi', 'na'],
        ['dha', 'ti', 'tta', 'dha'], ['ti', 'tta', 'dha', 'dha'], ['ti', 'tta', 'dha', 'ge'], ['tin', 'na', 'ki', 'na'],
        ['ta', 'ti', 'tta', 'ta'], ['ti', 'tta', 'dha', 'dha'], ['ti', 'tta', 'dha', 'ge'], ['dhin', 'na', 'gi', 'na'],
      ],
    },
    paltas: [
      {
        id: 'guru-k2-p1',
        role: 'palta',
        title: 'Palta 1 — [DhaTiTa DhaTiTa DhaDha] × 3 + TiTa DhaGe TinNaKinNa (p. 22)',
        layaMultiplier: 4,
        cells: [
          ['dha', 'ti', 'tta', 'dha'], ['ti', 'tta', 'dha', 'dha'], ['dha', 'ti', 'tta', 'dha'], ['ti', 'tta', 'dha', 'dha'],
          ['dha', 'ti', 'tta', 'dha'], ['ti', 'tta', 'dha', 'dha'], ['ti', 'tta', 'dha', 'ge'], ['tin', 'na', 'ki', 'na'],
          ['ta', 'ti', 'tta', 'ta'], ['ti', 'tta', 'ta', 'ta'], ['ta', 'ti', 'tta', 'ta'], ['ti', 'tta', 'ta', 'ta'],
          ['dha', 'ti', 'tta', 'dha'], ['ti', 'tta', 'dha', 'dha'], ['ti', 'tta', 'dha', 'ge'], ['dhin', 'na', 'gi', 'na'],
        ],
      },
      {
        id: 'guru-k2-p2',
        role: 'palta',
        title: 'Palta 2 — [DhaTiTa DhaTiTa DhaDha TiTa DhaGe] × 2 (p. 22)',
        layaMultiplier: 4,
        cells: [
          ['dha', 'ti', 'tta', 'dha'], ['ti', 'tta', 'dha', 'dha'], ['ti', 'tta', 'dha', 'ge'],
          ['dha', 'ti', 'tta', 'dha'], ['ti', 'tta', 'dha', 'dha'], ['ti', 'tta', 'dha', 'ge'],
          ['ti', 'tta', 'dha', 'ge'], ['tin', 'na', 'ki', 'na'],
          ['ta', 'ti', 'tta', 'ta'], ['ti', 'tta', 'ta', 'ta'], ['ti', 'tta', 'ta', 'ke'],
          ['ta', 'ti', 'tta', 'ta'], ['ti', 'tta', 'ta', 'ta'], ['ti', 'tta', 'ta', 'ke'],
          ['ti', 'tta', 'dha', 'ge'], ['dhin', 'na', 'gi', 'na'],
        ],
      },
      {
        id: 'guru-k2-p3',
        role: 'palta',
        title: 'Palta 3 — TiTa DhaGe Double Bounce (p. 23)',
        layaMultiplier: 4,
        cells: [
          ['dha', 'ti', 'tta', 'dha'], ['ti', 'tta', 'dha', 'dha'], ['ti', 'tta', 'dha', 'ge'], ['ti', 'tta', 'dha', 'ge'],
          ['dha', 'ti', 'tta', 'dha'], ['ti', 'tta', 'dha', 'dha'], ['ti', 'tta', 'dha', 'ge'], ['tin', 'na', 'ki', 'na'],
          ['ta', 'ti', 'tta', 'ta'], ['ti', 'tta', 'ta', 'ta'], ['ti', 'tta', 'ta', 'ke'], ['ti', 'tta', 'ta', 'ke'],
          ['dha', 'ti', 'tta', 'dha'], ['ti', 'tta', 'dha', 'dha'], ['ti', 'tta', 'dha', 'ge'], ['dhin', 'na', 'gi', 'na'],
        ],
      },
      {
        id: 'guru-k2-p4',
        role: 'palta',
        title: 'Palta 4 — TinNa-S Syncopated DhaTiTa (p. 23)',
        layaMultiplier: 4,
        cells: [
          ['dha', 'ti', 'tta', 'dha'], ['ti', 'tta', 'dha', 'dha'], ['tin', 'na', 'avagraha', 'dha'], ['ti', 'tta', 'dha', 'dha'],
          ['dha', 'ti', 'tta', 'dha'], ['ti', 'tta', 'dha', 'dha'], ['ti', 'tta', 'dha', 'ge'], ['tin', 'na', 'ki', 'na'],
          ['ta', 'ti', 'tta', 'ta'], ['ti', 'tta', 'ta', 'ta'], ['tin', 'na', 'avagraha', 'ta'], ['ti', 'tta', 'ta', 'ta'],
          ['dha', 'ti', 'tta', 'dha'], ['ti', 'tta', 'dha', 'dha'], ['ti', 'tta', 'dha', 'ge'], ['dhin', 'na', 'gi', 'na'],
        ],
      },
      {
        id: 'guru-k2-p5',
        role: 'palta',
        title: 'Palta 5 — [TiTa DhaGe TinNaKinNa] × 2 Inversion Lead (p. 24)',
        layaMultiplier: 4,
        cells: [
          ['ti', 'tta', 'dha', 'ge'], ['tin', 'na', 'ki', 'na'], ['ti', 'tta', 'dha', 'ge'], ['tin', 'na', 'ki', 'na'],
          ['dha', 'ti', 'tta', 'dha'], ['ti', 'tta', 'dha', 'dha'], ['ti', 'tta', 'dha', 'ge'], ['tin', 'na', 'ki', 'na'],
          ['ti', 'tta', 'ta', 'ke'], ['tin', 'na', 'ki', 'na'], ['ti', 'tta', 'ta', 'ke'], ['tin', 'na', 'ki', 'na'],
          ['dha', 'ti', 'tta', 'dha'], ['ti', 'tta', 'dha', 'dha'], ['ti', 'tta', 'dha', 'ge'], ['dhin', 'na', 'gi', 'na'],
        ],
      },
      {
        id: 'guru-k2-p6',
        role: 'palta',
        title: 'Palta 6 — Sustained Dha Pause & Cascade (p. 25)',
        layaMultiplier: 4,
        cells: [
          ['ti', 'tta', 'dha', 'ge'], ['tin', 'na', 'ki', 'na'], ['dha', 'avagraha', 'avagraha', 'avagraha'], ['tin', 'na', 'ki', 'na'],
          ['dha', 'ti', 'tta', 'dha'], ['ti', 'tta', 'dha', 'dha'], ['ti', 'tta', 'dha', 'ge'], ['tin', 'na', 'ki', 'na'],
          ['ti', 'tta', 'ta', 'ke'], ['tin', 'na', 'ki', 'na'], ['ta', 'avagraha', 'avagraha', 'avagraha'], ['tin', 'na', 'ki', 'na'],
          ['dha', 'ti', 'tta', 'dha'], ['ti', 'tta', 'dha', 'dha'], ['ti', 'tta', 'dha', 'ge'], ['dhin', 'na', 'gi', 'na'],
        ],
      },
    ],
    tihaiSection: {
      id: 'guru-k2-chakradar',
      role: 'tihai',
      title: 'Chakradar Tihai (p. 26 #4 — 11m × 3 → Sam)',
      layaMultiplier: 4,
      cells: [
        ['dha', 'ti', 'tta', 'dha'], ['ti', 'tta', 'dha', 'dha'], ['ti', 'tta', 'dha', 'ge'], ['tin', 'na', 'ki', 'na'], ['dha', 'avagraha', 'avagraha', 'avagraha'],
        ['ti', 'tta', 'dha', 'ge'], ['tin', 'na', 'ki', 'na'], ['dha', 'avagraha', 'avagraha', 'avagraha'],
        ['tin', 'na', 'ki', 'na'], ['tin', 'na', 'ki', 'na'], ['dha', 'avagraha', 'avagraha', 'avagraha'],
        ['dha', 'ti', 'tta', 'dha'], ['ti', 'tta', 'dha', 'dha'], ['ti', 'tta', 'dha', 'ge'], ['tin', 'na', 'ki', 'na'], ['dha', 'avagraha', 'avagraha', 'avagraha'],
        ['ti', 'tta', 'dha', 'ge'], ['tin', 'na', 'ki', 'na'], ['dha', 'avagraha', 'avagraha', 'avagraha'],
        ['tin', 'na', 'ki', 'na'], ['tin', 'na', 'ki', 'na'], ['dha', 'avagraha', 'avagraha', 'avagraha'],
        ['dha', 'ti', 'tta', 'dha'], ['ti', 'tta', 'dha', 'dha'], ['ti', 'tta', 'dha', 'ge'], ['tin', 'na', 'ki', 'na'], ['dha', 'avagraha', 'avagraha', 'avagraha'],
        ['ti', 'tta', 'dha', 'ge'], ['tin', 'na', 'ki', 'na'], ['dha', 'avagraha', 'avagraha', 'avagraha'],
        ['tin', 'na', 'ki', 'na'], ['tin', 'na', 'ki', 'na'],
        ['dha'],
      ],
    },
  },

  // 3. GURU KAYDA #3 (pp. 27–31, 120 Tempo)
  {
    id: 'preset-guru-dhatidhage-nadhatirakita-teentaal',
    taalId: 'teentaal',
    type: 'kayda',
    gharana: 'Farrukhabad',
    syllabusLevel: 'intermediate',
    defaultBpm: 120,
    titles: {
      en: 'Guru Notebook Kayda #3 — DhaTi DhaGe | NaDha TiRaKiTa',
      kn: 'ಗುರು ನೋಟ್ಸ್ ಕಾಯ್ದಾ #೩ — ಧಾತಿ ಧಾಗೆ | ನಾಧಾ ತಿರಕಿಟ',
      hi: 'गुरु नोटबुक कायदा #३ — धाति धागे | नाधा तिरकिट',
    },
    descriptions: {
      en: 'Lyrical 1-2-3-4 NaDha-TiRaKiTa Kayda from Notebook pp. 27–31 with Dha-S-S-S Avagraha Palta & p. 31 Chakradar.',
      kn: 'ಪುಟ ೨೭–೩೧ರ ಧಾತಿ ಧಾಗೆ | ನಾಧಾ ತಿರಕಿಟ ಕಾಯ್ದಾ, ಧಾ-S-S-S ವಿರಾಮ ಪಲ್ಟಾ ಮತ್ತು ಚಕ್ರದಾರ್ ತಿಹಾಯಿ.',
      hi: 'पृष्ठ २७–३१ का मात्राबद्ध धाति धागे नाधा तिरकिट कायदा, पल्टे व चक्रदार।',
    },
    kaydaSection: {
      id: 'guru-k3-theme',
      role: 'kayda',
      title: 'Kayda (ಧಾತಿ ಧಾಗೆ | ನಾಧಾ ತಿರಕಿಟ | ಧಾತಿ ಧಾಗೆ | ತಿನ್ನಾಕಿನ್ನಾ)',
      layaMultiplier: 4,
      cells: [
        ['dhati', 'dhage'], ['nadha', 'tirakita'], ['dhati', 'dhage'], ['tinna', 'kina'],
        ['dhati', 'dhage'], ['nadha', 'tirakita'], ['dhati', 'dhage'], ['tinna', 'kina'],
        ['tati', 'take'], ['nata', 'tirakita'], ['dhati', 'dhage'], ['tinna', 'kina'],
        ['dhati', 'dhage'], ['nadha', 'tirakita'], ['dhati', 'dhage'], ['dhinna', 'gina'],
      ],
    },
    paltas: [
      {
        id: 'guru-k3-p1',
        role: 'palta',
        title: 'Palta 1 — Algebraic [1+2] × 3 + 3+4 (p. 28)',
        layaMultiplier: 4,
        cells: [
          ['dhati', 'dhage'], ['nadha', 'tirakita'], ['dhati', 'dhage'], ['nadha', 'tirakita'],
          ['dhati', 'dhage'], ['nadha', 'tirakita'], ['dhati', 'dhage'], ['tinna', 'kina'],
          ['tati', 'take'], ['nata', 'tirakita'], ['tati', 'take'], ['nata', 'tirakita'],
          ['tati', 'take'], ['nata', 'tirakita'], ['dhati', 'dhage'], ['dhinna', 'gina'],
        ],
      },
      {
        id: 'guru-k3-p2',
        role: 'palta',
        title: 'Palta 2 — [DhaTi DhaGe NaDha TiRaKiTa DhaTi DhaGe] × 2 + 3+4 (p. 28)',
        layaMultiplier: 4,
        cells: [
          ['dhati', 'dhage'], ['nadha', 'tirakita'], ['dhati', 'dhage'],
          ['dhati', 'dhage'], ['nadha', 'tirakita'], ['dhati', 'dhage'],
          ['dhati', 'dhage'], ['tinna', 'kina'],
          ['tati', 'take'], ['nata', 'tirakita'], ['tati', 'take'],
          ['tati', 'take'], ['nata', 'tirakita'], ['tati', 'take'],
          ['dhati', 'dhage'], ['dhinna', 'gina'],
        ],
      },
      {
        id: 'guru-k3-p3',
        role: 'palta',
        title: 'Palta 3 — Double DhaTi DhaGe Expansion (p. 29)',
        layaMultiplier: 4,
        cells: [
          ['dhati', 'dhage'], ['nadha', 'tirakita'], ['dhati', 'dhage'], ['dhati', 'dhage'],
          ['dhati', 'dhage'], ['nadha', 'tirakita'], ['dhati', 'dhage'], ['tinna', 'kina'],
          ['tati', 'take'], ['nata', 'tirakita'], ['tati', 'take'], ['tati', 'take'],
          ['dhati', 'dhage'], ['nadha', 'tirakita'], ['dhati', 'dhage'], ['dhinna', 'gina'],
        ],
      },
      {
        id: 'guru-k3-p4',
        role: 'palta',
        title: 'Palta 4 — [1+2+2] × 2 + 3+4 (p. 29)',
        layaMultiplier: 4,
        cells: [
          ['dhati', 'dhage'], ['nadha', 'tirakita'], ['nadha', 'tirakita'],
          ['dhati', 'dhage'], ['nadha', 'tirakita'], ['nadha', 'tirakita'],
          ['dhati', 'dhage'], ['tinna', 'kina'],
          ['tati', 'take'], ['nata', 'tirakita'], ['nata', 'tirakita'],
          ['tati', 'take'], ['nata', 'tirakita'], ['nata', 'tirakita'],
          ['dhati', 'dhage'], ['dhinna', 'gina'],
        ],
      },
      {
        id: 'guru-k3-p5',
        role: 'palta',
        title: 'Palta 5 — Triple NaDha TiRaKiTa Chain 1+2+2+2 (p. 29)',
        layaMultiplier: 4,
        cells: [
          ['dhati', 'dhage'], ['nadha', 'tirakita'], ['nadha', 'tirakita'], ['nadha', 'tirakita'],
          ['dhati', 'dhage'], ['nadha', 'tirakita'], ['dhati', 'dhage'], ['tinna', 'kina'],
          ['tati', 'take'], ['nata', 'tirakita'], ['nata', 'tirakita'], ['nata', 'tirakita'],
          ['dhati', 'dhage'], ['nadha', 'tirakita'], ['dhati', 'dhage'], ['dhinna', 'gina'],
        ],
      },
      {
        id: 'guru-k3-p6',
        role: 'palta',
        title: 'Palta 6 — Dramatic Dha S S S Avagraha Pause (p. 30)',
        layaMultiplier: 4,
        cells: [
          ['dhati', 'dhage'], ['nadha', 'tirakita'], ['dha', 'avagraha', 'avagraha', 'avagraha'], ['nadha', 'tirakita'],
          ['dhati', 'dhage'], ['nadha', 'tirakita'], ['dhati', 'dhage'], ['tinna', 'kina'],
          ['tati', 'take'], ['nata', 'tirakita'], ['ta', 'avagraha', 'avagraha', 'avagraha'], ['nata', 'tirakita'],
          ['dhati', 'dhage'], ['nadha', 'tirakita'], ['dhati', 'dhage'], ['dhinna', 'gina'],
        ],
      },
    ],
    tihaiSection: {
      id: 'guru-k3-chakradar',
      role: 'tihai',
      title: 'Chakradar Tihai (p. 31 #4 — 11m × 3 → Sam)',
      layaMultiplier: 4,
      cells: [
        ['dhati', 'dhage'], ['nadha', 'tirakita'], ['dhati', 'dhage'], ['tinna', 'kina'], ['dha', 'avagraha', 'avagraha', 'avagraha'],
        ['dhati', 'dhage'], ['tinna', 'kina'], ['dha', 'avagraha', 'avagraha', 'avagraha'],
        ['dhati', 'dhage'], ['tinna', 'kina'], ['dha', 'avagraha', 'avagraha', 'avagraha'],
        ['dhati', 'dhage'], ['nadha', 'tirakita'], ['dhati', 'dhage'], ['tinna', 'kina'], ['dha', 'avagraha', 'avagraha', 'avagraha'],
        ['dhati', 'dhage'], ['tinna', 'kina'], ['dha', 'avagraha', 'avagraha', 'avagraha'],
        ['dhati', 'dhage'], ['tinna', 'kina'], ['dha', 'avagraha', 'avagraha', 'avagraha'],
        ['dhati', 'dhage'], ['nadha', 'tirakita'], ['dhati', 'dhage'], ['tinna', 'kina'], ['dha', 'avagraha', 'avagraha', 'avagraha'],
        ['dhati', 'dhage'], ['tinna', 'kina'], ['dha', 'avagraha', 'avagraha', 'avagraha'],
        ['dhati', 'dhage'], ['tinna', 'kina'],
        ['dha'],
      ],
    },
  },

  // 4. GURU RELA #1 (pp. 35–38, DiRaDiRa GiDaTaGa Rela!)
  {
    id: 'preset-guru-diradira-gidataga-rela-teentaal',
    taalId: 'teentaal',
    type: 'rela',
    gharana: 'Farrukhabad',
    syllabusLevel: 'concert',
    defaultBpm: 152,
    titles: {
      en: 'Guru Notebook Rela #1 — DhaTiRaKiTaTaKa | DiRaDiRa GiDaTaGa TinNaKiTaTaKa',
      kn: 'ಗುರು ನೋಟ್ಸ್ ರೇಲಾ #೧ — ಧಾತಿರಕಿಟತಕ ತಕತಿರಕಿಟತಕ | ದಿರದಿರಗಿದತಗ ತಿನ್ನಾಕಿಟತಕ',
      hi: 'गुरु नोटबुक रेला #१ — धातिरकिटतक तकतिरकिटतक | दिरदिरगिदतग तिन्नाकिटतक',
    },
    descriptions: {
      en: 'High-velocity DiRaDiRa-GiDaTaGa Rela from Notebook pp. 35–38 following exact [1+2], [1+2+2], [1+2+3] Paltas & Chakradar.',
      kn: 'ಪುಟ ೩೫–೩೮ರ ಅತ್ಯಂತ ವೇಗದ ದಿರದಿರ-ಗಿದತಗ ರೇಲಾ, ನಿಖರವಾದ ಪಲ್ಟಾಗಳು ಮತ್ತು ಚಕ್ರದಾರ್ ತಿಹಾಯಿ.',
      hi: 'पृष्ठ ३५–३८ का द्रुत दिरदिर-गिदतग रेला, सटीक पल्टे एवं चक्रदार तिहाई।',
    },
    kaydaSection: {
      id: 'guru-rela1-theme',
      role: 'kayda',
      title: 'Rela Theme (ದಿರದಿರಗಿದತಗ ತಿನ್ನಾಕಿಟತಕ / ದಿನ್ನಾಗಿಡತಗ)',
      layaMultiplier: 4,
      cells: [
        ['dha', 'tirakitataka'], ['taka', 'tirakitataka'], ['diradira', 'gidataga'], ['tinna', 'kitataka'],
        ['dha', 'tirakitataka'], ['taka', 'tirakitataka'], ['diradira', 'gidataga'], ['tinna', 'kitataka'],
        ['ta', 'tirakitataka'], ['taka', 'tirakitataka'], ['diradira', 'kitataka'], ['tinna', 'kitataka'],
        ['dha', 'tirakitataka'], ['taka', 'tirakitataka'], ['diradira', 'gidataga'], ['dhinna', 'gidataga'],
      ],
    },
    paltas: [
      {
        id: 'guru-rela1-p1',
        role: 'palta',
        title: 'Rela Palta 1 — [1+2] × 3 + 3+4 (p. 36)',
        layaMultiplier: 4,
        cells: [
          ['dha', 'tirakitataka'], ['taka', 'tirakitataka'], ['dha', 'tirakitataka'], ['taka', 'tirakitataka'],
          ['dha', 'tirakitataka'], ['taka', 'tirakitataka'], ['diradira', 'gidataga'], ['tinna', 'kitataka'],
          ['ta', 'tirakitataka'], ['taka', 'tirakitataka'], ['ta', 'tirakitataka'], ['taka', 'tirakitataka'],
          ['dha', 'tirakitataka'], ['taka', 'tirakitataka'], ['diradira', 'gidataga'], ['dhinna', 'gidataga'],
        ],
      },
      {
        id: 'guru-rela1-p2',
        role: 'palta',
        title: 'Rela Palta 2 — [1+2+2] × 2 + 3+4 (p. 36)',
        layaMultiplier: 4,
        cells: [
          ['dha', 'tirakitataka'], ['taka', 'tirakitataka'], ['taka', 'tirakitataka'],
          ['dha', 'tirakitataka'], ['taka', 'tirakitataka'], ['taka', 'tirakitataka'],
          ['diradira', 'gidataga'], ['tinna', 'kitataka'],
          ['ta', 'tirakitataka'], ['taka', 'tirakitataka'], ['taka', 'tirakitataka'],
          ['dha', 'tirakitataka'], ['taka', 'tirakitataka'], ['taka', 'tirakitataka'],
          ['diradira', 'gidataga'], ['dhinna', 'gidataga'],
        ],
      },
      {
        id: 'guru-rela1-p3',
        role: 'palta',
        title: 'Rela Palta 3 — 1+2+2+2 | 1+2+3+4 (p. 36)',
        layaMultiplier: 4,
        cells: [
          ['dha', 'tirakitataka'], ['taka', 'tirakitataka'], ['taka', 'tirakitataka'], ['taka', 'tirakitataka'],
          ['dha', 'tirakitataka'], ['taka', 'tirakitataka'], ['diradira', 'gidataga'], ['tinna', 'kitataka'],
          ['ta', 'tirakitataka'], ['taka', 'tirakitataka'], ['taka', 'tirakitataka'], ['taka', 'tirakitataka'],
          ['dha', 'tirakitataka'], ['taka', 'tirakitataka'], ['diradira', 'gidataga'], ['dhinna', 'gidataga'],
        ],
      },
      {
        id: 'guru-rela1-p4',
        role: 'palta',
        title: 'Rela Palta 4 — [1+2+3] × 2 + 3+4 (p. 36)',
        layaMultiplier: 4,
        cells: [
          ['dha', 'tirakitataka'], ['taka', 'tirakitataka'], ['diradira', 'gidataga'],
          ['dha', 'tirakitataka'], ['taka', 'tirakitataka'], ['diradira', 'gidataga'],
          ['diradira', 'gidataga'], ['tinna', 'kitataka'],
          ['ta', 'tirakitataka'], ['taka', 'tirakitataka'], ['diradira', 'kitataka'],
          ['dha', 'tirakitataka'], ['taka', 'tirakitataka'], ['diradira', 'gidataga'],
          ['diradira', 'gidataga'], ['dhinna', 'gidataga'],
        ],
      },
      {
        id: 'guru-rela1-p5',
        role: 'palta',
        title: 'Rela Palta 5 — 1+2+3+3 | 1+2+3+4 (p. 36)',
        layaMultiplier: 4,
        cells: [
          ['dha', 'tirakitataka'], ['taka', 'tirakitataka'], ['diradira', 'gidataga'], ['diradira', 'gidataga'],
          ['dha', 'tirakitataka'], ['taka', 'tirakitataka'], ['diradira', 'gidataga'], ['tinna', 'kitataka'],
          ['ta', 'tirakitataka'], ['taka', 'tirakitataka'], ['diradira', 'kitataka'], ['diradira', 'kitataka'],
          ['dha', 'tirakitataka'], ['taka', 'tirakitataka'], ['diradira', 'gidataga'], ['dhinna', 'gidataga'],
        ],
      },
      {
        id: 'guru-rela1-p6',
        role: 'palta',
        title: 'Rela Palta 6 — 1+2+DiRaDiRa+DiRaDiRa | 1+2+3+4 (p. 37)',
        layaMultiplier: 4,
        cells: [
          ['dha', 'tirakitataka'], ['taka', 'tirakitataka'], ['diradira', 'diradira'], ['diradira', 'diradira'],
          ['dha', 'tirakitataka'], ['taka', 'tirakitataka'], ['diradira', 'gidataga'], ['tinna', 'kitataka'],
          ['ta', 'tirakitataka'], ['taka', 'tirakitataka'], ['diradira', 'diradira'], ['diradira', 'diradira'],
          ['dha', 'tirakitataka'], ['taka', 'tirakitataka'], ['diradira', 'gidataga'], ['dhinna', 'gidataga'],
        ],
      },
    ],
    tihaiSection: {
      id: 'guru-rela1-chakradar',
      role: 'tihai',
      title: 'Rela Chakradar Tihai (p. 38 — 11m × 3 → Sam)',
      layaMultiplier: 4,
      cells: [
        ['dha', 'tirakitataka'], ['taka', 'tirakitataka'], ['diradira', 'gidataga'], ['tinna', 'kitataka'], ['dha', 'avagraha', 'avagraha', 'avagraha'],
        ['diradira', 'gidataga'], ['tinna', 'kitataka'], ['dha', 'avagraha', 'avagraha', 'avagraha'],
        ['diradira', 'gidataga'], ['tinna', 'kitataka'], ['dha', 'avagraha', 'avagraha', 'avagraha'],
        ['dha', 'tirakitataka'], ['taka', 'tirakitataka'], ['diradira', 'gidataga'], ['tinna', 'kitataka'], ['dha', 'avagraha', 'avagraha', 'avagraha'],
        ['diradira', 'gidataga'], ['tinna', 'kitataka'], ['dha', 'avagraha', 'avagraha', 'avagraha'],
        ['diradira', 'gidataga'], ['tinna', 'kitataka'], ['dha', 'avagraha', 'avagraha', 'avagraha'],
        ['dha', 'tirakitataka'], ['taka', 'tirakitataka'], ['diradira', 'gidataga'], ['tinna', 'kitataka'], ['dha', 'avagraha', 'avagraha', 'avagraha'],
        ['diradira', 'gidataga'], ['tinna', 'kitataka'], ['dha', 'avagraha', 'avagraha', 'avagraha'],
        ['diradira', 'gidataga'], ['tinna', 'kitataka'],
        ['dha'],
      ],
    },
  },

  // 5. GURU KAYDA-RELA #4 (pp. 39–41, Lehara - 140)
  {
    id: 'preset-guru-tirakitataka-dhinnaginna-teentaal',
    taalId: 'teentaal',
    type: 'kayda',
    gharana: 'Farrukhabad',
    syllabusLevel: 'intermediate',
    defaultBpm: 140,
    titles: {
      en: 'Guru Kayda-Rela #4 — DhaTiRaKiTaTaKa TinNa | DhinNaGinNa DhaTi DhaGe TinNaKinNa',
      kn: 'ಗುರು ಕಾಯ್ದಾ-ರೇಲಾ #೪ — ಧಾತಿರಕಿಟತಕ ತಿನ್ನಾ | ದಿನ್ನಾಗಿನ್ನಾ ಧಾತಿ ಧಾಗೆ ತಿನ್ನಾಕಿನ್ನಾ',
      hi: 'गुरु कायदा-रेला #४ — धातिरकिटतक तिन्ना | धिन्नागिन्ना धाति धागे तिन्नाकिन्ना',
    },
    descriptions: {
      en: 'Exact 1-2-3-4 Farrukhabad Kayda-Rela from Notebook pp. 39–41 with DhinNaGinNa inversions & p. 41 Chakradar.',
      kn: 'ಪುಟ ೩೯–೪೧ರ ನಿಖರವಾದ ಧಾತಿರಕಿಟತಕ ತಿನ್ನಾ-ದಿನ್ನಾಗಿನ್ನಾ ಕಾಯ್ದಾ-ರೇಲಾ, ೬ ಪಲ್ಟಾಗಳು ಮತ್ತು ಚಕ್ರದಾರ್.',
      hi: 'पृष्ठ ३९–४१ का सटीक फर्रुखाबाद कायदा-रेला, ६ पल्टे एवं चक्रदार।',
    },
    kaydaSection: {
      id: 'guru-k4-theme',
      role: 'kayda',
      title: 'Kayda-Rela (ಧಾತಿರಕಿಟತಕ ತಿನ್ನಾ | ತಾತಿರಕಿಟತಕ ತಿನ್ನಾ | ದಿನ್ನಾಗಿನ್ನಾ ಧಾತಿ | ಧಾಗೆ ತಿನ್ನಾಕಿನ್ನಾ)',
      layaMultiplier: 4,
      cells: [
        ['dha', 'tirakitataka'], ['tin', 'na'], ['ta', 'tirakitataka'], ['tin', 'na'],
        ['dhinna', 'gina'], ['dha', 'ti'], ['dha', 'ge'], ['tinna', 'kina'],
        ['ta', 'tirakitataka'], ['tirakita'], ['ta', 'tirakitataka'], ['tin', 'na'],
        ['dhinna', 'gina'], ['dha', 'ti'], ['dha', 'ge'], ['dhinna', 'gina'],
      ],
    },
    paltas: [
      {
        id: 'guru-k4-p1',
        role: 'palta',
        title: 'Palta 1 — [1+2] × 3 + 3+4 (p. 39, 32m)',
        layaMultiplier: 4,
        cells: [
          ['dha', 'tirakitataka'], ['tin', 'na'], ['ta', 'tirakitataka'], ['tin', 'na'],
          ['dha', 'tirakitataka'], ['tin', 'na'], ['ta', 'tirakitataka'], ['tin', 'na'],
          ['dha', 'tirakitataka'], ['tin', 'na'], ['ta', 'tirakitataka'], ['tin', 'na'],
          ['dhinna', 'gina'], ['dha', 'ti'], ['dha', 'ge'], ['tinna', 'kina'],
          ['ta', 'tirakitataka'], ['tirakita'], ['ta', 'tirakitataka'], ['tin', 'na'],
          ['ta', 'tirakitataka'], ['tirakita'], ['ta', 'tirakitataka'], ['tin', 'na'],
          ['dha', 'tirakitataka'], ['tin', 'na'], ['ta', 'tirakitataka'], ['tin', 'na'],
          ['dhinna', 'gina'], ['dha', 'ti'], ['dha', 'ge'], ['dhinna', 'gina'],
        ],
      },
      {
        id: 'guru-k4-p2',
        role: 'palta',
        title: 'Palta 2 — [1+2+3] × 2 + 3+4 (p. 40, 32m)',
        layaMultiplier: 4,
        cells: [
          ['dha', 'tirakitataka'], ['tin', 'na'], ['ta', 'tirakitataka'], ['tin', 'na'], ['dhinna', 'gina'], ['dha', 'ti'],
          ['dha', 'tirakitataka'], ['tin', 'na'], ['ta', 'tirakitataka'], ['tin', 'na'], ['dhinna', 'gina'], ['dha', 'ti'],
          ['dhinna', 'gina'], ['dha', 'ti'], ['dha', 'ge'], ['tinna', 'kina'],
          ['ta', 'tirakitataka'], ['tirakita'], ['ta', 'tirakitataka'], ['tin', 'na'], ['tinna', 'kina'], ['ta', 'ti'],
          ['dha', 'tirakitataka'], ['tin', 'na'], ['ta', 'tirakitataka'], ['tin', 'na'], ['dhinna', 'gina'], ['dha', 'ti'],
          ['dhinna', 'gina'], ['dha', 'ti'], ['dha', 'ge'], ['dhinna', 'gina'],
        ],
      },
      {
        id: 'guru-k4-p3',
        role: 'palta',
        title: 'Palta 3 — DhinNaGinNa DhaTi Inversion Dialogue (p. 40, 16m)',
        layaMultiplier: 4,
        cells: [
          ['dhinna', 'gina'], ['dha', 'ti'], ['dha', 'ge'], ['tinna', 'kina'],
          ['dhinna', 'gina'], ['dha', 'ti'], ['dha', 'ge'], ['tinna', 'kina'],
          ['tinna', 'kina'], ['ta', 'ti'], ['ta', 'ke'], ['tinna', 'kina'],
          ['dhinna', 'gina'], ['dha', 'ti'], ['dha', 'ge'], ['dhinna', 'gina'],
        ],
      },
      {
        id: 'guru-k4-p4',
        role: 'palta',
        title: 'Palta 4 — [DhinNaGinNa DhaTi] × 3 Lead (p. 40, 16m)',
        layaMultiplier: 4,
        cells: [
          ['dhinna', 'gina'], ['dha', 'ti'], ['dhinna', 'gina'], ['dha', 'ti'],
          ['dhinna', 'gina'], ['dha', 'ti'], ['dha', 'ge'], ['tinna', 'kina'],
          ['tinna', 'kina'], ['ta', 'ti'], ['tinna', 'kina'], ['ta', 'ti'],
          ['dhinna', 'gina'], ['dha', 'ti'], ['dha', 'ge'], ['dhinna', 'gina'],
        ],
      },
      {
        id: 'guru-k4-p5',
        role: 'palta',
        title: 'Palta 5 — 1+2+3+3 | 1+2+3+4 (p. 40, 32m)',
        layaMultiplier: 4,
        cells: [
          ['dha', 'tirakitataka'], ['tin', 'na'], ['ta', 'tirakitataka'], ['tin', 'na'],
          ['dhinna', 'gina'], ['dha', 'ti'], ['dhinna', 'gina'], ['dha', 'ti'],
          ['dha', 'tirakitataka'], ['tin', 'na'], ['ta', 'tirakitataka'], ['tin', 'na'],
          ['dhinna', 'gina'], ['dha', 'ti'], ['dha', 'ge'], ['tinna', 'kina'],
          ['ta', 'tirakitataka'], ['tirakita'], ['ta', 'tirakitataka'], ['tin', 'na'],
          ['tinna', 'kina'], ['ta', 'ti'], ['tinna', 'kina'], ['ta', 'ti'],
          ['dha', 'tirakitataka'], ['tin', 'na'], ['ta', 'tirakitataka'], ['tin', 'na'],
          ['dhinna', 'gina'], ['dha', 'ti'], ['dha', 'ge'], ['dhinna', 'gina'],
        ],
      },
      {
        id: 'guru-k4-p6',
        role: 'palta',
        title: 'Palta 6 — Sustained Dha S S Pause & DhinNaGinNa Climax (pp. 40–41, 32m)',
        layaMultiplier: 4,
        cells: [
          ['dhinna', 'gina'], ['dha', 'ti'], ['dha', 'ge'], ['tinna', 'kina'],
          ['dha', 'avagraha', 'avagraha', 'avagraha'], ['dha', 'ti'], ['dha', 'ge'], ['tinna', 'kina'],
          ['dha', 'tirakitataka'], ['tin', 'na'], ['ta', 'tirakitataka'], ['tin', 'na'],
          ['dhinna', 'gina'], ['dha', 'ti'], ['dha', 'ge'], ['tinna', 'kina'],
          ['tinna', 'kina'], ['ta', 'ti'], ['ta', 'ke'], ['tinna', 'kina'],
          ['ta', 'avagraha', 'avagraha', 'avagraha'], ['ta', 'ti'], ['ta', 'ke'], ['tinna', 'kina'],
          ['dha', 'tirakitataka'], ['tin', 'na'], ['ta', 'tirakitataka'], ['tin', 'na'],
          ['dhinna', 'gina'], ['dha', 'ti'], ['dha', 'ge'], ['dhinna', 'gina'],
        ],
      },
    ],
    tihaiSection: {
      id: 'guru-k4-chakradar',
      role: 'tihai',
      title: 'Chakradar Tihai (p. 41 — 15m + 2m dam × 3 = 49m → Sam)',
      layaMultiplier: 4,
      cells: [
        ['dha', 'tirakitataka'], ['tin', 'na'], ['ta', 'tirakitataka'], ['tin', 'na'],
        ['dhinna', 'gina'], ['dha', 'ti'], ['dha', 'ge'], ['tinna', 'kina'],
        ['dha', 'avagraha', 'avagraha', 'avagraha'], ['dha', 'ge'], ['tinna', 'kina'],
        ['dha', 'avagraha', 'avagraha', 'avagraha'], ['dha', 'ge'], ['tinna', 'kina'],
        ['dha', 'avagraha', 'avagraha', 'avagraha'],
        ['avagraha', 'avagraha', 'avagraha', 'avagraha'], ['avagraha', 'avagraha', 'avagraha', 'avagraha'],
        ['dha', 'tirakitataka'], ['tin', 'na'], ['ta', 'tirakitataka'], ['tin', 'na'],
        ['dhinna', 'gina'], ['dha', 'ti'], ['dha', 'ge'], ['tinna', 'kina'],
        ['dha', 'avagraha', 'avagraha', 'avagraha'], ['dha', 'ge'], ['tinna', 'kina'],
        ['dha', 'avagraha', 'avagraha', 'avagraha'], ['dha', 'ge'], ['tinna', 'kina'],
        ['dha', 'avagraha', 'avagraha', 'avagraha'],
        ['avagraha', 'avagraha', 'avagraha', 'avagraha'], ['avagraha', 'avagraha', 'avagraha', 'avagraha'],
        ['dha', 'tirakitataka'], ['tin', 'na'], ['ta', 'tirakitataka'], ['tin', 'na'],
        ['dhinna', 'gina'], ['dha', 'ti'], ['dha', 'ge'], ['tinna', 'kina'],
        ['dha', 'avagraha', 'avagraha', 'avagraha'], ['dha', 'ge'], ['tinna', 'kina'],
        ['dha', 'avagraha', 'avagraha', 'avagraha'], ['dha', 'ge'], ['tinna', 'kina'],
        ['dha'],
      ],
    },
  },

  // 6. GURU GADIGANA FAST KAYDA #5 (pp. 43–44, 140–200 BPM)
  {
    id: 'preset-guru-dhatirakita-gadigana-teentaal',
    taalId: 'teentaal',
    type: 'kayda',
    gharana: 'Punjab',
    syllabusLevel: 'concert',
    defaultBpm: 160,
    titles: {
      en: 'Guru Fast Kayda #5 — Dha-TiRaKiTa Dha-TiRaKiTa GaDiGaNa (6+6+4)',
      kn: 'ಗುರು ದ್ರುತ್ ಕಾಯ್ದಾ #೫ — ಧಾ ತಿರಕಿಟ ಧಾ ತಿರಕಿಟ ಗದಿಗನ (ಪುಟ ೪೩–೪೪)',
      hi: 'गुरु द्रुत कायदा #५ — धा तिरकिट धा तिरकिट गदिगन',
    },
    descriptions: {
      en: '140–200 BPM GaDiGaNa Kayda from Notebook pp. 43–44 aligned in exact 6+6+4=16 sixteenth-note vibhags + p. 44 Small Chakradar.',
      kn: 'ಪುಟ ೪೩–೪೪ರ ೧೪೦–೨೦೦ ವೇಗದ ಧಾ ತಿರಕಿಟ ಗದಿಗನ ದ್ರುತ್ ಕಾಯ್ದಾ (೪ ಮಾತ್ರೆಯ ವಿಭಾಗ ಬದ್ಧ ರಚನೆ) ಮತ್ತು ಸ್ಮಾಲ್ ಚಕ್ರದಾರ್ ತಿಹಾಯಿ.',
      hi: 'पृष्ठ ४३–४४ का ६+६+४ विभागबद्ध गदिगन द्रुत कायदा एवं स्मॉल चक्रदार।',
    },
    kaydaSection: {
      id: 'guru-k5-theme',
      role: 'kayda',
      title: 'Kayda Bol (ಧಾ ತಿರಕಿಟ ಧಾ ತಿರಕಿಟ ಗದಿಗನ | ತಾ ತಿರಕಿಟ ಧಾ ತಿರಕಿಟ ಗದಿಗನ)',
      layaMultiplier: 4,
      cells: [
        ['dha', 'avagraha', 'ti', 'ra'], ['ki', 'tta', 'dha', 'avagraha'], ['ti', 'ra', 'ki', 'tta'], ['ga', 'di', 'ga', 'na'],
        ['dha', 'avagraha', 'ti', 'ra'], ['ki', 'tta', 'dha', 'avagraha'], ['ti', 'ra', 'ki', 'tta'], ['ga', 'di', 'ga', 'na'],
        ['ta', 'avagraha', 'ti', 'ra'], ['ki', 'tta', 'ta', 'avagraha'], ['ti', 'ra', 'ki', 'tta'], ['ka', 'ti', 'ka', 'na'],
        ['dha', 'avagraha', 'ti', 'ra'], ['ki', 'tta', 'dha', 'avagraha'], ['ti', 'ra', 'ki', 'tta'], ['ga', 'di', 'ga', 'na'],
      ],
    },
    paltas: [
      {
        id: 'guru-k5-p1',
        role: 'palta',
        title: 'Palta 1 — DhaTi Bridge (p. 43: ಧಾತಿ ಧಾ ತಿರಕಿಟ ಗದಿಗನ)',
        layaMultiplier: 4,
        cells: [
          ['dha', 'avagraha', 'ti', 'ra'], ['ki', 'tta', 'dha', 'avagraha'], ['ti', 'ra', 'ki', 'tta'], ['ga', 'di', 'ga', 'na'],
          ['dha', 'ti', 'avagraha', 'dha'], ['avagraha', 'ti', 'ra', 'ki'], ['tta', 'ga', 'di', 'ga'], ['na', 'dha', 'ti', 'na'],
          ['ta', 'avagraha', 'ti', 'ra'], ['ki', 'tta', 'ta', 'avagraha'], ['ti', 'ra', 'ki', 'tta'], ['ka', 'ti', 'ka', 'na'],
          ['dha', 'avagraha', 'ti', 'ra'], ['ki', 'tta', 'dha', 'avagraha'], ['ti', 'ra', 'ki', 'tta'], ['ga', 'di', 'ga', 'na'],
        ],
      },
      {
        id: 'guru-k5-p2',
        role: 'palta',
        title: 'Palta 2 — Dha S S Rest Surge (p. 43: ದಾSS ದಾ ತಿರಕಿಟ ಗದಿಗನ)',
        layaMultiplier: 4,
        cells: [
          ['dha', 'avagraha', 'ti', 'ra'], ['ki', 'tta', 'dha', 'avagraha'], ['ti', 'ra', 'ki', 'tta'], ['ga', 'di', 'ga', 'na'],
          ['dha', 'avagraha', 'avagraha', 'dha'], ['avagraha', 'ti', 'ra', 'ki'], ['tta', 'ga', 'di', 'ga'], ['na', 'avagraha', 'avagraha', 'avagraha'],
          ['ta', 'avagraha', 'avagraha', 'ta'], ['avagraha', 'ti', 'ra', 'ki'], ['tta', 'ka', 'ti', 'ka'], ['na', 'avagraha', 'avagraha', 'avagraha'],
          ['dha', 'avagraha', 'ti', 'ra'], ['ki', 'tta', 'dha', 'avagraha'], ['ti', 'ra', 'ki', 'tta'], ['ga', 'di', 'ga', 'na'],
        ],
      },
      {
        id: 'guru-k5-p3',
        role: 'palta',
        title: 'Palta 3 — Double GaDiGaNa Open Resonance (p. 43)',
        layaMultiplier: 4,
        cells: [
          ['dha', 'avagraha', 'ti', 'ra'], ['ki', 'tta', 'ga', 'di'], ['ga', 'na', 'ga', 'di'], ['ga', 'na', 'avagraha', 'avagraha'],
          ['dha', 'avagraha', 'ti', 'ra'], ['ki', 'tta', 'dha', 'avagraha'], ['ti', 'ra', 'ki', 'tta'], ['ga', 'di', 'ga', 'na'],
          ['ta', 'avagraha', 'ti', 'ra'], ['ki', 'tta', 'ka', 'ti'], ['ka', 'na', 'ka', 'ti'], ['ka', 'na', 'avagraha', 'avagraha'],
          ['dha', 'avagraha', 'ti', 'ra'], ['ki', 'tta', 'dha', 'avagraha'], ['ti', 'ra', 'ki', 'tta'], ['ga', 'di', 'ga', 'na'],
        ],
      },
      {
        id: 'guru-k5-p4',
        role: 'palta',
        title: 'Palta 4 — TaTiRaKiTa KaTiKaNa Call-Response (p. 43)',
        layaMultiplier: 4,
        cells: [
          ['dha', 'avagraha', 'ti', 'ra'], ['ki', 'tta', 'ga', 'di'], ['ga', 'na', 'avagraha', 'avagraha'], ['dha', 'tirakita'],
          ['dha', 'avagraha', 'ti', 'ra'], ['ki', 'tta', 'dha', 'avagraha'], ['ti', 'ra', 'ki', 'tta'], ['ga', 'di', 'ga', 'na'],
          ['ta', 'avagraha', 'ti', 'ra'], ['ki', 'tta', 'ka', 'ti'], ['ka', 'na', 'avagraha', 'avagraha'], ['ta', 'tirakita'],
          ['dha', 'avagraha', 'ti', 'ra'], ['ki', 'tta', 'dha', 'avagraha'], ['ti', 'ra', 'ki', 'tta'], ['ga', 'di', 'ga', 'na'],
        ],
      },
      {
        id: 'guru-k5-p5',
        role: 'palta',
        title: 'Palta 5 — Continuous GaDiGaNa Flow (p. 44)',
        layaMultiplier: 4,
        cells: [
          ['ga', 'di', 'ga', 'na'], ['ga', 'di', 'ga', 'na'], ['dha', 'avagraha', 'ti', 'ra'], ['ki', 'tta', 'ga', 'di'],
          ['dha', 'avagraha', 'ti', 'ra'], ['ki', 'tta', 'dha', 'avagraha'], ['ti', 'ra', 'ki', 'tta'], ['ga', 'di', 'ga', 'na'],
          ['ka', 'ti', 'ka', 'na'], ['ka', 'ti', 'ka', 'na'], ['ta', 'avagraha', 'ti', 'ra'], ['ki', 'tta', 'ka', 'ti'],
          ['dha', 'avagraha', 'ti', 'ra'], ['ki', 'tta', 'dha', 'avagraha'], ['ti', 'ra', 'ki', 'tta'], ['ga', 'di', 'ga', 'na'],
        ],
      },
      {
        id: 'guru-k5-p6',
        role: 'palta',
        title: 'Palta 6 — High-Speed Drut Tihai Preview (p. 44)',
        layaMultiplier: 4,
        cells: [
          ['dha', 'avagraha', 'ti', 'ra'], ['ki', 'tta', 'dha', 'avagraha'], ['ti', 'ra', 'ki', 'tta'], ['ga', 'di', 'ga', 'na'],
          ['dha', 'avagraha', 'ti', 'ra'], ['ki', 'tta', 'ga', 'di'], ['ga', 'na', 'avagraha', 'avagraha'], ['dha', 'tirakita'],
          ['ta', 'avagraha', 'ti', 'ra'], ['ki', 'tta', 'ta', 'avagraha'], ['ti', 'ra', 'ki', 'tta'], ['ka', 'ti', 'ka', 'na'],
          ['dha', 'avagraha', 'ti', 'ra'], ['ki', 'tta', 'dha', 'avagraha'], ['ti', 'ra', 'ki', 'tta'], ['ga', 'di', 'ga', 'na'],
        ],
      },
    ],
    tihaiSection: {
      id: 'guru-k5-small-chakradar',
      role: 'tihai',
      title: 'Small Chakradar Tihai (p. 44 — 11m × 3 → Sam)',
      layaMultiplier: 4,
      cells: [
        ['dha', 'avagraha', 'ti', 'ra'], ['ki', 'tta', 'dha', 'avagraha'], ['ti', 'ra', 'ki', 'tta'], ['ga', 'di', 'ga', 'na'], ['dha', 'avagraha', 'avagraha', 'avagraha'],
        ['ti', 'ra', 'ki', 'tta'], ['ga', 'di', 'ga', 'na'], ['dha', 'avagraha', 'avagraha', 'avagraha'],
        ['ti', 'ra', 'ki', 'tta'], ['ga', 'di', 'ga', 'na'], ['dha', 'avagraha', 'avagraha', 'avagraha'],
        ['dha', 'avagraha', 'ti', 'ra'], ['ki', 'tta', 'dha', 'avagraha'], ['ti', 'ra', 'ki', 'tta'], ['ga', 'di', 'ga', 'na'], ['dha', 'avagraha', 'avagraha', 'avagraha'],
        ['ti', 'ra', 'ki', 'tta'], ['ga', 'di', 'ga', 'na'], ['dha', 'avagraha', 'avagraha', 'avagraha'],
        ['ti', 'ra', 'ki', 'tta'], ['ga', 'di', 'ga', 'na'], ['dha', 'avagraha', 'avagraha', 'avagraha'],
        ['dha', 'avagraha', 'ti', 'ra'], ['ki', 'tta', 'dha', 'avagraha'], ['ti', 'ra', 'ki', 'tta'], ['ga', 'di', 'ga', 'na'], ['dha', 'avagraha', 'avagraha', 'avagraha'],
        ['ti', 'ra', 'ki', 'tta'], ['ga', 'di', 'ga', 'na'], ['dha', 'avagraha', 'avagraha', 'avagraha'],
        ['ti', 'ra', 'ki', 'tta'], ['ga', 'di', 'ga', 'na'],
        ['dha'],
      ],
    },
  },

  // 7. GURU TRAKA KAYDA #6 (pp. 53–55, Lehara - 160)
  {
    id: 'preset-guru-dhatraka-dhititagina-teentaal',
    taalId: 'teentaal',
    type: 'kayda',
    gharana: 'Lucknow',
    syllabusLevel: 'intermediate',
    defaultBpm: 148,
    titles: {
      en: 'Guru Traka Kayda #6 — DhaTraka | DhiTiTaGiNa | DhaTiGiNa | TinNaKinNa',
      kn: 'ಗುರು ತ್ರಕ ಕಾಯ್ದಾ #೬ — ಧಾತ್ರಕ | ಧಿತಿಟಗಿನಾ | ಧಾತಿಗಿನಾ | ತಿನ್ನಾಕಿನ್ನಾ',
      hi: 'गुरु त्रक कायदा #६ — धात्रक | धितिटगिना | धातिगिना | तिन्नाकिन्ना',
    },
    descriptions: {
      en: 'Aligned to numbered 1-2-3-4 beats on Notebook pp. 53–55 with exact algebraic Paltas & Chakradar.',
      kn: 'ಪುಟ ೫೩–೫೫ರ ೧-೨-೩-೪ ಮಾತ್ರೆಗಳ ಕ್ರಮದ ಧಾತ್ರಕ ಕಾಯ್ದಾ, ನಿಖರವಾದ ಪಲ್ಟಾಗಳು ಮತ್ತು ಚಕ್ರದಾರ್ ತಿಹಾಯಿ.',
      hi: 'पृष्ठ ५३–५५ के १-२-३-४ मात्रा क्रम पर आधारित धात्रक कायदा, पल्टे व चक्रदार।',
    },
    kaydaSection: {
      id: 'guru-k6-theme',
      role: 'kayda',
      title: 'Traka Kayda (1: ಧಾತ್ರಕ | 2: ಧಿತಿಟಗಿನಾ | 3: ಧಾತಿಗಿನಾ | 4: ತಿನ್ನಾಕಿನ್ನಾ)',
      layaMultiplier: 4,
      cells: [
        ['dha', 'traka'], ['dhitita', 'gina'], ['dhati', 'gina'], ['tinna', 'kina'],
        ['dha', 'traka'], ['dhitita', 'gina'], ['dhati', 'gina'], ['tinna', 'kina'],
        ['ta', 'traka'], ['titita', 'kina'], ['dhati', 'gina'], ['tinna', 'kina'],
        ['dha', 'traka'], ['dhitita', 'gina'], ['dhati', 'gina'], ['dhinna', 'gina'],
      ],
    },
    paltas: [
      {
        id: 'guru-k6-p1',
        role: 'palta',
        title: 'Palta 1 — Algebraic [1+2] × 3 + 3+4 (p. 54)',
        layaMultiplier: 4,
        cells: [
          ['dha', 'traka'], ['dhitita', 'gina'], ['dha', 'traka'], ['dhitita', 'gina'],
          ['dha', 'traka'], ['dhitita', 'gina'], ['dhati', 'gina'], ['tinna', 'kina'],
          ['ta', 'traka'], ['titita', 'kina'], ['ta', 'traka'], ['titita', 'kina'],
          ['dha', 'traka'], ['dhitita', 'gina'], ['dhati', 'gina'], ['dhinna', 'gina'],
        ],
      },
      {
        id: 'guru-k6-p2',
        role: 'palta',
        title: 'Palta 2 — [1+2+2] × 2 + 3+4 (p. 54)',
        layaMultiplier: 4,
        cells: [
          ['dha', 'traka'], ['dhitita', 'gina'], ['dhitita', 'gina'],
          ['dha', 'traka'], ['dhitita', 'gina'], ['dhitita', 'gina'],
          ['dhati', 'gina'], ['tinna', 'kina'],
          ['ta', 'traka'], ['titita', 'kina'], ['titita', 'kina'],
          ['dha', 'traka'], ['dhitita', 'gina'], ['dhitita', 'gina'],
          ['dhati', 'gina'], ['dhinna', 'gina'],
        ],
      },
      {
        id: 'guru-k6-p3',
        role: 'palta',
        title: 'Palta 3 — 1+2+2+2 | 1+2+3+4 (p. 54)',
        layaMultiplier: 4,
        cells: [
          ['dha', 'traka'], ['dhitita', 'gina'], ['dhitita', 'gina'], ['dhitita', 'gina'],
          ['dha', 'traka'], ['dhitita', 'gina'], ['dhati', 'gina'], ['tinna', 'kina'],
          ['ta', 'traka'], ['titita', 'kina'], ['titita', 'kina'], ['titita', 'kina'],
          ['dha', 'traka'], ['dhitita', 'gina'], ['dhati', 'gina'], ['dhinna', 'gina'],
        ],
      },
      {
        id: 'guru-k6-p4',
        role: 'palta',
        title: 'Palta 4 — [1+2+3] × 2 + 3+4 (p. 55)',
        layaMultiplier: 4,
        cells: [
          ['dha', 'traka'], ['dhitita', 'gina'], ['dhati', 'gina'],
          ['dha', 'traka'], ['dhitita', 'gina'], ['dhati', 'gina'],
          ['dhati', 'gina'], ['tinna', 'kina'],
          ['ta', 'traka'], ['titita', 'kina'], ['dhati', 'gina'],
          ['dha', 'traka'], ['dhitita', 'gina'], ['dhati', 'gina'],
          ['dhati', 'gina'], ['dhinna', 'gina'],
        ],
      },
      {
        id: 'guru-k6-p5',
        role: 'palta',
        title: 'Palta 5 — Sustained Dha S Pause + DhiTiTaGiNa (p. 55 #7)',
        layaMultiplier: 4,
        cells: [
          ['dha', 'traka'], ['dhitita', 'gina'], ['dha', 'avagraha', 'avagraha', 'avagraha'], ['dhitita', 'gina'],
          ['dha', 'traka'], ['dhitita', 'gina'], ['dhati', 'gina'], ['tinna', 'kina'],
          ['ta', 'traka'], ['titita', 'kina'], ['ta', 'avagraha', 'avagraha', 'avagraha'], ['titita', 'kina'],
          ['dha', 'traka'], ['dhitita', 'gina'], ['dhati', 'gina'], ['dhinna', 'gina'],
        ],
      },
      {
        id: 'guru-k6-p6',
        role: 'palta',
        title: 'Palta 6 — Dha S DhaTiGiNa & Traka Cascade (p. 55 #8)',
        layaMultiplier: 4,
        cells: [
          ['dha', 'traka'], ['dhitita', 'gina'], ['dha', 'avagraha'], ['dhati', 'gina'],
          ['dha', 'avagraha'], ['dhitita', 'gina'], ['dha', 'traka'], ['tinna', 'kina'],
          ['ta', 'traka'], ['titita', 'kina'], ['ta', 'avagraha'], ['tati', 'kina'],
          ['dha', 'avagraha'], ['dhitita', 'gina'], ['dha', 'traka'], ['dhinna', 'gina'],
        ],
      },
    ],
    tihaiSection: {
      id: 'guru-k6-chakradar',
      role: 'tihai',
      title: 'Traka Chakradar Tihai (p. 55 — 11m × 3 → Sam)',
      layaMultiplier: 4,
      cells: [
        ['dha', 'traka'], ['dhitita', 'gina'], ['dhati', 'gina'], ['tinna', 'kina'], ['dha', 'avagraha', 'avagraha', 'avagraha'],
        ['dhati', 'gina'], ['tinna', 'kina'], ['dha', 'avagraha', 'avagraha', 'avagraha'],
        ['dhati', 'gina'], ['tinna', 'kina'], ['dha', 'avagraha', 'avagraha', 'avagraha'],
        ['dha', 'traka'], ['dhitita', 'gina'], ['dhati', 'gina'], ['tinna', 'kina'], ['dha', 'avagraha', 'avagraha', 'avagraha'],
        ['dhati', 'gina'], ['tinna', 'kina'], ['dha', 'avagraha', 'avagraha', 'avagraha'],
        ['dhati', 'gina'], ['tinna', 'kina'], ['dha', 'avagraha', 'avagraha', 'avagraha'],
        ['dha', 'traka'], ['dhitita', 'gina'], ['dhati', 'gina'], ['tinna', 'kina'], ['dha', 'avagraha', 'avagraha', 'avagraha'],
        ['dhati', 'gina'], ['tinna', 'kina'], ['dha', 'avagraha', 'avagraha', 'avagraha'],
        ['dhati', 'gina'], ['tinna', 'kina'],
        ['dha'],
      ],
    },
  },

  // 8. GURU AVAGRAHA-OPENING KAYDA #7 (pp. 62–63)
  {
    id: 'preset-guru-dhass-dhatidhagina-teentaal',
    taalId: 'teentaal',
    type: 'kayda',
    gharana: 'Ajrada',
    syllabusLevel: 'intermediate',
    defaultBpm: 128,
    titles: {
      en: 'Guru Avagraha Kayda #7 — Dha S DhaTi DhaGiNa | DhaTi DhaGe TinNaKinNa',
      kn: 'ಗುರು ವಿರಾಮ ಕಾಯ್ದಾ #೭ — ಧಾ S ಧಾತಿ ಧಾಗಿನಾ | ಧಾತಿ ಧಾಗೆ ತಿನ್ನಾಕಿನ್ನಾ',
      hi: 'गुरु अवग्रह कायदा #७ — धा ऽ धाति धागिना | धाति धागे तिन्नाकिन्ना',
    },
    descriptions: {
      en: 'Exact pp. 62–63 Kayda (DhaS, DhaSNa, TaSS, DhaSNa lines) with all algebraic Paltas & p. 63 Chakradar.',
      kn: 'ಪುಟ ೬೨–೬೩ರ ಧಾS ಧಾತಿಧಾಗಿನಾ | ಧಾSನಾ ಧಾತಿಧಾಗಿನಾ ಕಾಯ್ದಾ, ೬ ಪಲ್ಟಾಗಳು ಮತ್ತು ಚಕ್ರದಾರ್.',
      hi: 'पृष्ठ ६२–६३ का सटीक धाऽ-धाति-धागिना कायदा, ६ पल्टे व चक्रदार।',
    },
    kaydaSection: {
      id: 'guru-k7-theme',
      role: 'kayda',
      title: 'Kayda (ಧಾS ಧಾತಿ ಧಾಗಿನಾ | ಧಾSನಾ ಧಾತಿ ಧಾಗಿನಾ)',
      layaMultiplier: 4,
      cells: [
        ['dha', 'avagraha', 'avagraha', 'dha'], ['ti', 'dha', 'gi', 'na'], ['dha', 'ti', 'dha', 'ge'], ['tin', 'na', 'ki', 'na'],
        ['dha', 'avagraha', 'na', 'dha'], ['ti', 'dha', 'gi', 'na'], ['dha', 'ti', 'dha', 'ge'], ['tin', 'na', 'ki', 'na'],
        ['ta', 'avagraha', 'avagraha', 'ta'], ['ti', 'ta', 'ki', 'na'], ['ta', 'ti', 'ta', 'ke'], ['tin', 'na', 'ki', 'na'],
        ['dha', 'avagraha', 'na', 'dha'], ['ti', 'dha', 'gi', 'na'], ['dha', 'ti', 'dha', 'ge'], ['dhin', 'na', 'gi', 'na'],
      ],
    },
    paltas: [
      {
        id: 'guru-k7-p1',
        role: 'palta',
        title: 'Palta 1 — [1+2] × 3 + 3+4 (p. 62)',
        layaMultiplier: 4,
        cells: [
          ['dha', 'avagraha', 'avagraha', 'dha'], ['ti', 'dha', 'gi', 'na'], ['dha', 'avagraha', 'avagraha', 'dha'], ['ti', 'dha', 'gi', 'na'],
          ['dha', 'avagraha', 'avagraha', 'dha'], ['ti', 'dha', 'gi', 'na'], ['dha', 'ti', 'dha', 'ge'], ['tin', 'na', 'ki', 'na'],
          ['ta', 'avagraha', 'avagraha', 'ta'], ['ti', 'ta', 'ki', 'na'], ['ta', 'avagraha', 'avagraha', 'ta'], ['ti', 'ta', 'ki', 'na'],
          ['dha', 'avagraha', 'na', 'dha'], ['ti', 'dha', 'gi', 'na'], ['dha', 'ti', 'dha', 'ge'], ['dhin', 'na', 'gi', 'na'],
        ],
      },
      {
        id: 'guru-k7-p2',
        role: 'palta',
        title: 'Palta 2 — (1+1+2) × 2 + 3+4 (p. 62)',
        layaMultiplier: 4,
        cells: [
          ['dha', 'avagraha', 'avagraha', 'dha'], ['dha', 'avagraha', 'avagraha', 'dha'], ['ti', 'dha', 'gi', 'na'],
          ['dha', 'avagraha', 'avagraha', 'dha'], ['dha', 'avagraha', 'avagraha', 'dha'], ['ti', 'dha', 'gi', 'na'],
          ['dha', 'ti', 'dha', 'ge'], ['tin', 'na', 'ki', 'na'],
          ['ta', 'avagraha', 'avagraha', 'ta'], ['ta', 'avagraha', 'avagraha', 'ta'], ['ti', 'ta', 'ki', 'na'],
          ['dha', 'avagraha', 'na', 'dha'], ['dha', 'avagraha', 'na', 'dha'], ['ti', 'dha', 'gi', 'na'],
          ['dha', 'ti', 'dha', 'ge'], ['dhin', 'na', 'gi', 'na'],
        ],
      },
      {
        id: 'guru-k7-p3',
        role: 'palta',
        title: 'Palta 3 — 1+1+1+2 | 1+2+3+4 (p. 62)',
        layaMultiplier: 4,
        cells: [
          ['dha', 'avagraha', 'avagraha', 'dha'], ['dha', 'avagraha', 'avagraha', 'dha'], ['dha', 'avagraha', 'avagraha', 'dha'], ['ti', 'dha', 'gi', 'na'],
          ['dha', 'avagraha', 'avagraha', 'dha'], ['ti', 'dha', 'gi', 'na'], ['dha', 'ti', 'dha', 'ge'], ['tin', 'na', 'ki', 'na'],
          ['ta', 'avagraha', 'avagraha', 'ta'], ['ta', 'avagraha', 'avagraha', 'ta'], ['ta', 'avagraha', 'avagraha', 'ta'], ['ti', 'ta', 'ki', 'na'],
          ['dha', 'avagraha', 'na', 'dha'], ['ti', 'dha', 'gi', 'na'], ['dha', 'ti', 'dha', 'ge'], ['dhin', 'na', 'gi', 'na'],
        ],
      },
      {
        id: 'guru-k7-p4',
        role: 'palta',
        title: 'Palta 4 — (1+2+2) × 2 + 3+4 (p. 62)',
        layaMultiplier: 4,
        cells: [
          ['dha', 'avagraha', 'avagraha', 'dha'], ['ti', 'dha', 'gi', 'na'], ['ti', 'dha', 'gi', 'na'],
          ['dha', 'avagraha', 'avagraha', 'dha'], ['ti', 'dha', 'gi', 'na'], ['ti', 'dha', 'gi', 'na'],
          ['dha', 'ti', 'dha', 'ge'], ['tin', 'na', 'ki', 'na'],
          ['ta', 'avagraha', 'avagraha', 'ta'], ['ti', 'ta', 'ki', 'na'], ['ti', 'ta', 'ki', 'na'],
          ['dha', 'avagraha', 'na', 'dha'], ['ti', 'dha', 'gi', 'na'], ['ti', 'dha', 'gi', 'na'],
          ['dha', 'ti', 'dha', 'ge'], ['dhin', 'na', 'gi', 'na'],
        ],
      },
      {
        id: 'guru-k7-p5',
        role: 'palta',
        title: 'Palta 5 — 1+2+2+2 | 1+2+3+4 (p. 62)',
        layaMultiplier: 4,
        cells: [
          ['dha', 'avagraha', 'avagraha', 'dha'], ['ti', 'dha', 'gi', 'na'], ['ti', 'dha', 'gi', 'na'], ['ti', 'dha', 'gi', 'na'],
          ['dha', 'avagraha', 'avagraha', 'dha'], ['ti', 'dha', 'gi', 'na'], ['dha', 'ti', 'dha', 'ge'], ['tin', 'na', 'ki', 'na'],
          ['ta', 'avagraha', 'avagraha', 'ta'], ['ti', 'ta', 'ki', 'na'], ['ti', 'ta', 'ki', 'na'], ['ti', 'ta', 'ki', 'na'],
          ['dha', 'avagraha', 'na', 'dha'], ['ti', 'dha', 'gi', 'na'], ['dha', 'ti', 'dha', 'ge'], ['dhin', 'na', 'gi', 'na'],
        ],
      },
      {
        id: 'guru-k7-p6',
        role: 'palta',
        title: 'Palta 6 — [3+4] × 2 & 3+3+3+4 Flourish (p. 63)',
        layaMultiplier: 4,
        cells: [
          ['dha', 'ti', 'dha', 'ge'], ['tin', 'na', 'ki', 'na'], ['dha', 'ti', 'dha', 'ge'], ['tin', 'na', 'ki', 'na'],
          ['dha', 'ti', 'dha', 'ge'], ['dha', 'ti', 'dha', 'ge'], ['dha', 'ti', 'dha', 'ge'], ['tin', 'na', 'ki', 'na'],
          ['ta', 'ti', 'ta', 'ke'], ['tin', 'na', 'ki', 'na'], ['ta', 'ti', 'ta', 'ke'], ['tin', 'na', 'ki', 'na'],
          ['dha', 'ti', 'dha', 'ge'], ['dha', 'ti', 'dha', 'ge'], ['dha', 'ti', 'dha', 'ge'], ['dhin', 'na', 'gi', 'na'],
        ],
      },
    ],
    tihaiSection: {
      id: 'guru-k7-chakradar',
      role: 'tihai',
      title: 'Chakradar Tihai (p. 63 — 11m × 3 → Sam)',
      layaMultiplier: 4,
      cells: [
        ['dha', 'avagraha', 'avagraha', 'dha'], ['ti', 'dha', 'gi', 'na'], ['dha', 'ti', 'dha', 'ge'], ['tin', 'na', 'ki', 'na'], ['dha', 'avagraha', 'avagraha', 'avagraha'],
        ['dha', 'ti', 'dha', 'ge'], ['tin', 'na', 'ki', 'na'], ['dha', 'avagraha', 'avagraha', 'avagraha'],
        ['dha', 'ti', 'dha', 'ge'], ['tin', 'na', 'ki', 'na'], ['dha', 'avagraha', 'avagraha', 'avagraha'],
        ['dha', 'avagraha', 'avagraha', 'dha'], ['ti', 'dha', 'gi', 'na'], ['dha', 'ti', 'dha', 'ge'], ['tin', 'na', 'ki', 'na'], ['dha', 'avagraha', 'avagraha', 'avagraha'],
        ['dha', 'ti', 'dha', 'ge'], ['tin', 'na', 'ki', 'na'], ['dha', 'avagraha', 'avagraha', 'avagraha'],
        ['dha', 'ti', 'dha', 'ge'], ['tin', 'na', 'ki', 'na'], ['dha', 'avagraha', 'avagraha', 'avagraha'],
        ['dha', 'avagraha', 'avagraha', 'dha'], ['ti', 'dha', 'gi', 'na'], ['dha', 'ti', 'dha', 'ge'], ['tin', 'na', 'ki', 'na'], ['dha', 'avagraha', 'avagraha', 'avagraha'],
        ['dha', 'ti', 'dha', 'ge'], ['tin', 'na', 'ki', 'na'], ['dha', 'avagraha', 'avagraha', 'avagraha'],
        ['dha', 'ti', 'dha', 'ge'], ['tin', 'na', 'ki', 'na'],
        ['dha'],
      ],
    },
  },

  // 9. BHAJAN THEKA & LAGGI SUITE (Notebook p. 16, Keherwa 8m)
  {
    id: 'preset-guru-bhajan-theka-laggi-keherwa',
    taalId: 'keherwa',
    type: 'laggi',
    gharana: 'Benares',
    syllabusLevel: 'foundation',
    defaultBpm: 124,
    titles: {
      en: 'Guru Bhajan Theka & Fast Laggi Suite (Notebook p. 16)',
      kn: 'ಗುರು ನೋಟ್ಸ್ ಭಜನ್ ಠೇಕಾ, ಲಗ್ಗಿ ಮತ್ತು ತಿಹಾಯಿ (ಪುಟ ೧೬)',
      hi: 'गुरु नोटबुक भजन ठेका, लग्गी एवं तिहाई',
    },
    descriptions: {
      en: 'Authentic 3+3+2 Bhajan Theka (Dhin S Na Dhin S Dhin Na S), DhaTin NaNa Laggis, & p. 16 Tihai.',
      kn: 'ಪುಟ ೧೬ರ ಅಸಲಿ ಭಜನ್ ಠೇಕಾ, ಧಾತಿನ್ ನಾನಾ ಲಗ್ಗಿ ವಿನ್ಯಾಸಗಳು ಮತ್ತು ಮುಕ್ತಾಯದ ತಿಹಾಯಿ.',
      hi: 'पृष्ठ १६ का प्रामाणिक ३+३+२ भजन ठेका, धातिन् नाना लग्गी एवं तिहाई।',
    },
    kaydaSection: {
      id: 'guru-bhajan-base',
      role: 'kayda',
      title: 'Bhajan Theka (ಧಿನ್ S ನಾ ಧಿನ್ S ಧಿನ್ ನಾ S)',
      layaMultiplier: 2,
      cells: [
        ['dhin', 'avagraha'], ['na', 'dhin'], ['avagraha', 'dhin'], ['na', 'avagraha'],
        ['dhin', 'avagraha'], ['na', 'tin'], ['avagraha', 'tin'], ['na', 'avagraha'],
      ],
    },
    paltas: [
      {
        id: 'guru-bhajan-laggi1',
        role: 'palta',
        title: 'Laggi 1 — DhaTin NaNa TaTin NaNa | DhiTin NaNa TiTin NaNa (p. 16)',
        layaMultiplier: 2,
        cells: [
          ['dha', 'tin'], ['na', 'na'], ['ta', 'tin'], ['na', 'na'],
          ['dhi', 'tin'], ['na', 'na'], ['ti', 'tin'], ['na', 'na'],
        ],
      },
      {
        id: 'guru-bhajan-laggi2',
        role: 'palta',
        title: 'Laggi 2 — DhaTin NaNa DhaTin Answer (p. 16)',
        layaMultiplier: 2,
        cells: [
          ['dha', 'tin'], ['na', 'na'], ['ta', 'tin'], ['na', 'na'],
          ['dhi', 'tin'], ['na', 'na'], ['dha', 'tin'], ['na', 'na'],
        ],
      },
      {
        id: 'guru-bhajan-laggi3',
        role: 'palta',
        title: 'Bhajan Theka Var 1 — Double Dhin Fill (p. 16)',
        layaMultiplier: 2,
        cells: [
          ['dhin', 'dhin'], ['na', 'dhin'], ['avagraha', 'dhin'], ['na', 'avagraha'],
          ['dhin', 'dhin'], ['na', 'tin'], ['avagraha', 'tin'], ['na', 'avagraha'],
        ],
      },
    ],
    tihaiSection: {
      id: 'guru-bhajan-tihai',
      role: 'tihai',
      title: 'Bhajan Tihai (p. 16 — [Din S S Dha TiRaKiTa] × 3 → Sam)',
      layaMultiplier: 2,
      cells: [
        ['din', 'avagraha'], ['avagraha', 'dha'], ['tirakita'], ['avagraha'],
        ['din', 'avagraha'], ['avagraha', 'dha'], ['tirakita'], ['avagraha'],
        ['din', 'avagraha'], ['avagraha', 'dha'], ['tirakita'], ['avagraha'],
        ['din', 'avagraha'], ['avagraha', 'dha'], ['tirakita'], ['avagraha'],
        ['dha'],
      ],
    },
  },

  // 10. JHAPTAAL 90-BPM SOLO PIECE & TIHAI (Notebook p. 64)
  {
    id: 'preset-guru-jhaptaal-90-solo',
    taalId: 'jhaptaal',
    type: 'tukda',
    gharana: 'Delhi',
    syllabusLevel: 'intermediate',
    defaultBpm: 90,
    titles: {
      en: 'Guru Jhaptaal Solo Piece & Tihai — Dha S S DhaTi DhaGeNa (p. 64)',
      kn: 'ಗುರು ನೋಟ್ಸ್ ಝಪ್‌ತಾಲ್ ಸೋಲೋ ರಚನೆ ಮತ್ತು ತಿಹಾಯಿ (90 BPM, ಪುಟ ೬೪)',
      hi: 'गुरु नोटबुक झपताल एकल रचना एवं तिहाई (90 BPM)',
    },
    descriptions: {
      en: '90-BPM Jhaptaal composition & 21-cell Sam-landing Tihai from Notebook p. 64.',
      kn: 'ಪುಟ ೬೪ರ ೯೦ ಲಯದ ಝಪ್‌ತಾಲ್ ವಿಶೇಷ ರಚನೆ ಮತ್ತು ಸಮ್ ಮೇಲೆ ಮುಕ್ತಾಯವಾಗುವ ತಿಹಾಯಿ.',
      hi: 'पृष्ठ ६४ की ९० लय झपताल एकल रचना एवं तिहाई।',
    },
    kaydaSection: {
      id: 'guru-jhap64-body',
      role: 'kayda',
      title: 'Jhaptaal Solo Body (p. 64 — 10 Matras)',
      layaMultiplier: 4,
      cells: [
        ['dha', 'avagraha', 'avagraha'], ['dhati'],
        ['dhage', 'na'], ['dhage', 'na'], ['dhati', 'dhage'],
        ['ta', 'avagraha', 'avagraha'], ['tati'],
        ['take', 'na'], ['dhage', 'na'], ['dhati', 'dhage'],
      ],
    },
    paltas: [
      {
        id: 'guru-jhap64-var1',
        role: 'palta',
        title: 'Variation — Traka & TiRaKiTa Expansion',
        layaMultiplier: 4,
        cells: [
          ['dha', 'traka'], ['dhi', 'tita'],
          ['gina', 'dhati'], ['dhage', 'tinna'], ['kina', 'tinna'],
          ['ta', 'traka'], ['ti', 'tita'],
          ['gina', 'dhati'], ['dhage', 'dhinna'], ['gina', 'dhinna'],
        ],
      },
    ],
    tihaiSection: {
      id: 'guru-jhap64-tihai',
      role: 'tihai',
      title: 'Jhaptaal Tihai (p. 64 — [DhaTi DhaGe TinNaKinNa Dha S Ta S] × 3 → Sam)',
      layaMultiplier: 4,
      cells: [
        ['dhati'], ['dhage'], ['tinna'], ['kina'], ['dha', 'avagraha'], ['ta', 'avagraha'], ['dha', 'avagraha'],
        ['dhati'], ['dhage'], ['tinna'], ['kina'], ['dha', 'avagraha'], ['ta', 'avagraha'], ['dha', 'avagraha'],
        ['dhati'], ['dhage'], ['tinna'], ['kina'], ['dha', 'avagraha'], ['ta', 'avagraha'],
        ['dha'],
      ],
    },
  },

  // 11. EKTAAL DRUT 160-BPM SOLO PIECE & TIHAI (Notebook p. 65)
  {
    id: 'preset-guru-ektaal-160-solo',
    taalId: 'ektaal',
    type: 'tukda',
    gharana: 'Farrukhabad',
    syllabusLevel: 'concert',
    defaultBpm: 160,
    titles: {
      en: 'Guru Ektaal Drut Solo Composition — [A] × 3 + B (p. 65)',
      kn: 'ಗುರು ನೋಟ್ಸ್ ಏಕ್‌ತಾಲ್ ದ್ರುತ್ ರಚನೆ [A]×೩ + B (160 BPM, ಪುಟ ೬೫)',
      hi: 'गुरु नोटबुक एकताल द्रुत रचना [A]×३ + B (160 BPM)',
    },
    descriptions: {
      en: '150–200 BPM concert Ektaal solo composition & [A]×3+B 25-cell Tihai from Notebook p. 65.',
      kn: 'ಪುಟ ೬೫ರ ವೇಗದ ಏಕ್‌ತಾಲ್ ಸೋಲೋ ರಚನೆ ಮತ್ತು [A]×೩ + B ಸಮ್ ತಿಹಾಯಿ.',
      hi: 'पृष्ठ ६५ की द्रुत एकताल एकल रचना एवं तिहाई।',
    },
    kaydaSection: {
      id: 'guru-ek65-body',
      role: 'kayda',
      title: 'Ektaal Drut Composition (p. 65 — 12 Matras)',
      layaMultiplier: 4,
      cells: [
        ['dha', 'avagraha', 'avagraha'], ['dhati', 'dha'],
        ['gina'], ['dha', 'na'],
        ['dhati', 'dha'], ['gina'],
        ['dha', 'gina'], ['dha', 'dhi'],
        ['dha'], ['dhi', 'gina'],
        ['tinna'], ['kina'],
      ],
    },
    paltas: [
      {
        id: 'guru-ek65-var1',
        role: 'palta',
        title: 'Drut Lines A & B (p. 65 — DhaGe DhaTiDha | GiNi DhaTiRiNa)',
        layaMultiplier: 4,
        cells: [
          ['dha', 'ge'], ['dhati'],
          ['dha'], ['gina'],
          ['dhati'], ['gina'],
          ['dha', 'gina'], ['dhati', 'dha'],
          ['gina'], ['tinna'],
          ['kina'], ['dhinna'],
        ],
      },
    ],
    tihaiSection: {
      id: 'guru-ek65-tihai',
      role: 'tihai',
      title: 'Ektaal Concert Tihai (p. 65 — [A] × 3 + B → Sam, 25 cells)',
      layaMultiplier: 4,
      cells: [
        ['dha', 'ge'], ['dhati'], ['dha'], ['gina'], ['dhati'], ['gina'],
        ['dha', 'ge'], ['dhati'], ['dha'], ['gina'], ['dhati'], ['gina'],
        ['dha', 'ge'], ['dhati'], ['dha'], ['gina'], ['dhati'], ['gina'],
        ['dha', 'gina'], ['dhati', 'dha'], ['gina'], ['tinna'], ['kina'], ['dhati'],
        ['dha'],
      ],
    },
  },

  // 12. 03 MARCH RUPAK SOLO TIHAI & MUKHRA SUITE (Rupak 7m, p. 66 + March 03 Photo!)
  {
    id: 'preset-guru-mar03-rupak-solo-suite',
    taalId: 'rupak',
    type: 'chakradar',
    gharana: 'Farrukhabad',
    syllabusLevel: 'concert',
    defaultBpm: 96,
    titles: {
      en: 'Guru 03-March Rupak Suite — 5-Matra Tihai & Rela Variations (80–100 BPM)',
      kn: 'ಗುರು ನೋಟ್ಸ್ ರೂಪಕ್ ವಿಶೇಷ ಮಾಲಿಕೆ (೦೩ ಮಾರ್ಚ್ — ೮೦–೧೦೦ ಲಯ)',
      hi: 'गुरु नोटबुक रूपक विशेष शृंखला (०३ मार्च — ८०–१०० लय)',
    },
    descriptions: {
      en: 'Complete Rupak suite from your 03 March page & p. 66: DhaTiDhaGe, DhaTraka, DiRaDiRa-GiDaTaGa, and GaDiGaNa 5m×3 Sam-landing Tihais.',
      kn: '೦೩ ಮಾರ್ಚ್ ಪುಟದ ರೂಪಕ್ ರಚನೆಗಳು: ಧಾತಿಧಾಗೆ, ಧಾತ್ರಕ, ಧಿರಧಿರ-ಗಿಡತಕ ಮತ್ತು ಗದಿಗನ ೫×೩=೧೫ ಸಮ್ ತಿಹಾಯಿ ಮಾಲಿಕೆ.',
      hi: '०३ मार्च पृष्ठ की संपूर्ण रूपक तिहाई व मुकड़ा शृंखला (५×३ = १५ सम)।',
    },
    kaydaSection: {
      id: 'guru-rup03-theme',
      role: 'kayda',
      title: 'Rupak Solo Mukhra (7 Matras)',
      layaMultiplier: 2,
      cells: [
        ['dha', 'avagraha'], ['dhati', 'dhage'], ['tinna', 'kina'],
        ['dha', 'traka'], ['dhi', 'tita'],
        ['gina', 'dhati'], ['dhinna', 'gina'],
      ],
    },
    paltas: [
      {
        id: 'guru-rup03-v1',
        role: 'palta',
        title: '03-March Set A — DhaTraka & TiRaKiTaTaKa (7 Matras)',
        layaMultiplier: 4,
        cells: [
          ['dha', 'traka'], ['dhi', 'tita'], ['gina', 'tinna'],
          ['dha', 'tirakitataka'], ['ta', 'tirakitataka'],
          ['dhati', 'gina'], ['tinna', 'kina'],
        ],
      },
      {
        id: 'guru-rup03-v2',
        role: 'palta',
        title: '03-March Set B — DiRaDiRa GiDaTaGa & GaDiGaNa (7 Matras)',
        layaMultiplier: 4,
        cells: [
          ['diradira', 'gidataga'], ['tinna', 'kitataka'], ['dha', 'tirakita'],
          ['dha', 'tirakita'], ['gadigana', 'dha'],
          ['dhinna', 'gina'], ['tinna', 'kina'],
        ],
      },
    ],
    tihaiSection: {
      id: 'guru-rup03-tihai',
      role: 'tihai',
      title: '03-March Rupak Tihai — [DhaTraka DhiTiTa GiNa TinNa Dha S] × 3 (15 cells → Sam)',
      layaMultiplier: 2,
      cells: [
        ['dha', 'traka'], ['dhi', 'tita'], ['gina'], ['tinna', 'kina'], ['dha', 'avagraha'],
        ['dha', 'traka'], ['dhi', 'tita'], ['gina'], ['tinna', 'kina'], ['dha', 'avagraha'],
        ['dha', 'traka'], ['dhi', 'tita'], ['gina'], ['tinna', 'kina'],
        ['dha'],
      ],
    },
  },

  // 13. CONCERT TUKDA & GRAND TIPALLI CHAKRADAR (pp. 69, 71–73 & 03 MARCH, Teentaal 180 BPM)
  {
    id: 'preset-guru-kattita-gegetita-tipalli-teentaal',
    taalId: 'teentaal',
    type: 'tukda',
    gharana: 'Benares',
    syllabusLevel: 'concert',
    defaultBpm: 176,
    titles: {
      en: 'Guru Concert Tukda & Tipalli Chakradar — Kat TiTa GeGe TiTa (pp. 69–73 & 03 March)',
      kn: 'ಗುರು ಕನ್ಸರ್ಟ್ ತುಕ್ಡಾ ಮತ್ತು ತಿಪಲ್ಲಿ ಚಕ್ರದಾರ್ — ಕತ್ ತಿಟ ಗೆಗೆ ತಿಟ (ಪುಟ ೬೯–೭೩)',
      hi: 'गुरु कंसर्ट टुकड़ा एवं तिपल्ली चक्रदार — कत् तिट गेगे तिट',
    },
    descriptions: {
      en: '180-BPM solo finale combining Kat-TiTa-GeGe-TiTa Tukda (p. 69), NaDhaNa/GaDiGaNa cadences (pp. 71–72), and the 03-March Tipalli Chakradar!',
      kn: '೧೮೦ ಲಯದ ಸೋಲೋ ಮುಕ್ತಾಯ: ಕತ್-ತಿಟ-ಗೆಗೆ-ತಿಟ ತುಕ್ಡಾ, ಗದಿಗನ ಮುಕ್ತಾಯ ಮತ್ತು ೦೩ ಮಾರ್ಚ್ ತಿಪಲ್ಲಿ ಚಕ್ರದಾರ್!',
      hi: '१८० लय एकल समापन: कत्-तिट-गेगे-तिट टुकड़ा एवं तिपल्ली चक्रदार!',
    },
    kaydaSection: {
      id: 'guru-tukda69-body',
      role: 'kayda',
      title: 'Kat TiTa GeGe TiTa Tukda Body (p. 69)',
      layaMultiplier: 4,
      cells: [
        ['kat', 'tita'], ['gheghe', 'tita'], ['ta', 'tita'], ['gheghe', 'tita'],
        ['kat', 'tita'], ['kat', 'tita'], ['kat', 'tita'], ['gheghe', 'tita'],
        ['kat', 'tita'], ['gheghe', 'tita'], ['dha', 'tun'], ['kat', 'tita'],
        ['dha', 'tirakitataka'], ['ta', 'tirakitataka'], ['dhati', 'dha'], ['dhati', 'dha'],
      ],
    },
    paltas: [
      {
        id: 'guru-tukda72-cadences',
        role: 'palta',
        title: 'Grand Cadence — DhaGaDiGaNa & Dha-S-Na (pp. 71–72)',
        layaMultiplier: 4,
        cells: [
          ['dha', 'tirakita'], ['ta', 'tirakita'], ['dha', 'tirakita'], ['gadigana', 'dha'],
          ['dha', 'gadigana'], ['dha', 'gadigana'], ['dha', 'avagraha'], ['na', 'dha'],
          ['ta', 'tirakita'], ['dha', 'tirakita'], ['dha', 'tirakitataka'], ['gadigana', 'dha'],
          ['dha', 'avagraha'], ['na', 'dha'], ['avagraha', 'na'], ['dhati', 'dha'],
        ],
      },
    ],
    tihaiSection: {
      id: 'guru-tipalli73-chakradar',
      role: 'tihai',
      title: '03-March & p. 73 Tipalli Chakradar (×1, ×2, ×3 → Sam)',
      layaMultiplier: 4,
      cells: [
        ['dha', 'tirakitataka'], ['dhati', 'dha'], ['avagraha'],
        ['dha', 'tirakitataka'], ['ta', 'tirakitataka'], ['dhati', 'dha'], ['avagraha'],
        ['dha', 'tirakitataka'], ['dha', 'tirakitataka'], ['dha', 'tirakitataka'], ['dhati', 'dha'],
        ['dha', 'tirakitataka'], ['dhati', 'dha'], ['avagraha'],
        ['dha', 'tirakitataka'], ['ta', 'tirakitataka'], ['dhati', 'dha'], ['avagraha'],
        ['dha', 'tirakitataka'], ['dha', 'tirakitataka'], ['dha', 'tirakitataka'], ['dhati', 'dha'],
        ['dha', 'tirakitataka'], ['dhati', 'dha'], ['avagraha'],
        ['dha', 'tirakitataka'], ['ta', 'tirakitataka'], ['dhati', 'dha'], ['avagraha'],
        ['dha', 'tirakitataka'], ['dha', 'tirakitataka'], ['dha', 'tirakitataka'],
        ['dha'],
      ],
    },
  },
];

export interface WarmUpDrillPreset {
  id: string;
  pageRef: string;
  targetReps: 21 | 108 | 1000;
  names: Record<ScriptCode, string>;
  focusTip: Record<ScriptCode, string>;
  cells: string[][];
}

/**
 * Structured Guru Notebook "Prectic" (hand-speed & clarity warm-up bol drills)
 * curated from notebook pages 21, 27, 35, 39, 45, and 60.
 */
export const NOTEBOOK_WARMUP_DRILLS: WarmUpDrillPreset[] = [
  {
    id: 'warmup-p21-dadra-flow',
    pageRef: 'p. 21',
    targetReps: 108,
    names: {
      en: 'Practice 1 — DhaTi DhaGe TinNa GiNa Flow (p. 21)',
      kn: 'ಅಭ್ಯಾಸ ೧ — ಧಾತಿ ಧಾಗೆ ತಿನ್ನಾ ಗಿನಾ (ಪುಟ ೨೧)',
      hi: 'अभ्यास १ — धाति धागे तिन्ना गिना (पृष्ठ २१)',
    },
    focusTip: {
      en: 'Even wrist-weighted Dha/Dhi/Ge and crisp non-resonant Na/Tin transitions.',
      kn: 'ಸಮತೂಕದ ಧಾ/ಧಿ/ಗೆ ಮತ್ತು ಸ್ಪಷ್ಟ ತಿನ್ನಾ-ಗಿನಾ ನುಡಿಸುವಿಕೆ.',
      hi: 'संतुलित धा/धि/गे व स्पष्ट तिन्ना-गिना का निरंतर प्रवाह।',
    },
    cells: [
      ['dhati'], ['dhage'], ['tinna'], ['kina'],
      ['dhati'], ['dhage'], ['dhinna'], ['gina'],
    ],
  },
  {
    id: 'warmup-p27-traka-snap',
    pageRef: 'p. 27',
    targetReps: 108,
    names: {
      en: 'Practice 2 — DhaTraKa DhiTiTa GiNa Drill (p. 27)',
      kn: 'ಅಭ್ಯಾಸ ೨ — ಧಾತ್ರಕ ಧಿತಿಟ ಗಿನಾ (ಪುಟ ೨೭)',
      hi: 'अभ्यास २ — धात्रक धितिट गिना (पृष्ठ २७)',
    },
    focusTip: {
      en: 'Crisp Tra-Ka index-to-middle finger snap followed by balanced DhiTiTa-GiNa.',
      kn: 'ತರ್ಜನಿ-ಮಧ್ಯಮ ಬೆರಳುಗಳ ತ್ರಕ ಸ್ಪಷ್ಟತೆ ಮತ್ತು ಸಮಗತಿಯ ಧಿತಿಟ ಗಿನಾ.',
      hi: 'तर्जनी-मध्यमा से त्रक निकास व सधा हुआ धितिट-गिना।',
    },
    cells: [
      ['dha', 'traka'], ['dhi', 'tita'], ['gina'], ['tinna', 'kina'],
      ['dha', 'traka'], ['dhi', 'tita'], ['gina'], ['dhinna', 'gina'],
    ],
  },
  {
    id: 'warmup-p35-rela-roll',
    pageRef: 'p. 35',
    targetReps: 1000,
    names: {
      en: 'Practice 3 — TiRaKiTaTaKa Rela Roll (p. 35)',
      kn: 'ಅಭ್ಯಾಸ ೩ — ತಿರಕಿಟತಕ ರೇಲಾ ಉರುಳಿಕೆ (ಪುಟ ೩೫)',
      hi: 'अभ्यास ३ — तिरकिटतक रेला प्रवाही अभ्यास (पृष्ठ ३५)',
    },
    focusTip: {
      en: 'Relax shoulders for 1000× endurance rolls: Dha-TiRaKiTaTaKa DhiNa-GiNa.',
      kn: '೧೦೦೦ ಬಾರಿ ನಿರಂತರ ರೇಲಾ ವೇಗಕ್ಕೆ ಭುಜವನ್ನು ಸಡಿಲವಾಗಿಟ್ಟು ನುಡಿಸಿ.',
      hi: 'कंधे शिथिल रखकर १००० आवर्तन तक रेला में समान स्पष्टता रखें।',
    },
    cells: [
      ['dha', 'tirakitataka'], ['dhinna', 'gina'], ['dha', 'tirakitataka'], ['tinna', 'kina'],
      ['ta', 'tirakitataka'], ['tinna', 'kina'], ['dha', 'tirakitataka'], ['dhinna', 'gina'],
    ],
  },
  {
    id: 'warmup-p39-kayda-rela',
    pageRef: 'p. 39',
    targetReps: 108,
    names: {
      en: 'Practice 4 — DhaGe NaDha TiRaKiTa Sprint (p. 39)',
      kn: 'ಅಭ್ಯಾಸ ೪ — ಧಾಗೆ ನಾಧಾ ತಿರಕಿಟ (ಪುಟ ೩೯)',
      hi: 'अभ्यास ४ — धागे नाधा तिरकिट (पृष्ठ ३९)',
    },
    focusTip: {
      en: 'Clean NaDha turnaround before 16th-note TiRaKiTa bursts.',
      kn: 'ತಿರಕಿಟ ವೇಗದ ಮುನ್ನ ನಾಧಾ ಸ್ಪಷ್ಟವಾಗಿ ಬಿಡಿಸಿ ನುಡಿಸಿ.',
      hi: 'तिरकिट से पहले नाधा को स्पष्ट व वजनदार बजाएँ।',
    },
    cells: [
      ['dhati'], ['dhage'], ['nadha'], ['tirakita'],
      ['dhati'], ['dhage'], ['tinna'], ['kina'],
    ],
  },
  {
    id: 'warmup-p45-7col-fingers',
    pageRef: 'p. 45',
    targetReps: 108,
    names: {
      en: 'Practice 5 — 7-Column Finger Articulation (p. 45)',
      kn: 'ಅಭ್ಯಾಸ ೫ — ೭-ಕಾಲಮ್ ಬೆರಳುಗಳ ಅಭ್ಯಾಸ (ಪುಟ ೪೫)',
      hi: 'अभ्यास ५ — ७-स्तंभ अँगुली साधना (पृष्ठ ४५)',
    },
    focusTip: {
      en: 'Isolates Ke, Ti, Ta, Na, Dhi, Ge clarity in a 7-matra asymmetric cycle.',
      kn: '೭ ಮಾತ್ರೆಯ ಅಸಮ ಗತಿಯಲ್ಲಿ ಕೆ-ತಿ-ತ-ನಾ-ಧಿ-ಗೆ ಪ್ರತ್ಯೇಕ ಸ್ಪಷ್ಟತೆ.',
      hi: '७ मात्रा विषम चक्र में के-ति-त-ना-धि-गे का पृथक निकास।',
    },
    cells: [
      ['dha'], ['tita'], ['ke', 'tita'], ['dhage'],
      ['tita'], ['kina'], ['gina'],
    ],
  },
  {
    id: 'warmup-p60-wrist-cadence',
    pageRef: 'p. 60',
    targetReps: 21,
    names: {
      en: 'Practice 6 — Kat-TiTa & GaDiGaNa Power Drill (p. 60)',
      kn: 'ಅಭ್ಯಾಸ ೬ — ಕತ್-ತಿಟ ಮತ್ತು ಗದಿಗನ ಅಭ್ಯಾಸ (ಪುಟ ೬೦)',
      hi: 'अभ्यास ६ — कत्-तिट व गदिगन शक्ति अभ्यास (पृष्ठ ६०)',
    },
    focusTip: {
      en: 'Flat-palm Kat shock contrast into resonant GaDiGaNa Dha resolution.',
      kn: 'ಗಟ್ಟಿ ಕತ್-ತಿಟ ಹೊಡೆತದಿಂದ ನಾದಮಯ ಗದಿಗನ-ಧಾ ಮುಕ್ತಾಯ.',
      hi: 'कत्-तिट के ठोस आघात से गूंजते गदिगन-धा पर विराम।',
    },
    cells: [
      ['kat', 'tita'], ['gheghe', 'tita'], ['dhati'], ['dha'],
      ['taka'], ['gadigana'], ['dhati'], ['dha'],
    ],
  },
];
