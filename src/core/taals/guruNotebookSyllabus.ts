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
      en: 'Bhajan Theka — Dhin S Na Dhin | Dhin Na S (Notebook p. 16)',
      kn: 'ಭಜನ್ ಠೇಕಾ — ಧಿನ್ S ನಾ ಧಿನ್ | ಧಿನ್ ನಾ S',
      hi: 'भजन ठेका — धिन् ऽ ना धिन् | धिन् ना ऽ',
    },
    descriptions: {
      en: 'Traditional 8-matra devotional Bhajan Theka with authentic S rests on beats 1, 4, 5 & 8 (Notebook p. 16).',
      kn: 'ಪುಟ ೧೬ರ ೮ ಮಾತ್ರೆಯ ಭಜನ್ ಠೇಕಾ: ಧಿನ್ S ನಾ ಧಿನ್ ಧಿನ್ ನಾ S | ಧಿನ್ S ನಾ ತಿನ್ ತಿನ್ ನಾ S.',
      hi: 'पृष्ठ १६ का ८-मात्रा भजन ठेका (विराम ऽ सहित)।',
    },
    cells: [
      ['dhin', 'avagraha'], ['na', 'dhin'], ['dhin'], ['na', 'avagraha'],
      ['dhin', 'avagraha'], ['na', 'tin'], ['tin'], ['na', 'avagraha'],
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
      title: 'Kayda (ಧಾತಿ ಧಾತಿ ಧಾಧಾ ತಿನ್ನಾ)',
      layaMultiplier: 2,
      cells: [
        ['dhati', 'dhati'], ['dha', 'dha', 'tin', 'na'], ['tati', 'tati'], ['dha', 'dha', 'dhin', 'na'],
        ['dhati', 'dhati'], ['dha', 'dha', 'tin', 'na'], ['tati', 'tati'], ['dha', 'dha', 'dhin', 'na'],
        ['tati', 'tati'], ['ta', 'ta', 'tin', 'na'], ['dhati', 'dhati'], ['dha', 'dha', 'dhin', 'na'],
        ['tati', 'tati'], ['ta', 'ta', 'tin', 'na'], ['dhati', 'dhati'], ['dha', 'dha', 'dhin', 'na'],
      ],
    },
    paltas: [
      {
        id: 'guru-k1-p1',
        role: 'palta',
        title: 'Palta 1 — [DhaTi DhaTi] × 3 Expansion (p. 1)',
        layaMultiplier: 2,
        cells: [
          ['dhati'], ['dhati'], ['dhati'], ['dhati'], ['dhati'], ['dhati'], ['dha', 'dha'], ['tin', 'na'],
          ['tati'], ['tati'], ['tati'], ['tati'], ['tati'], ['tati'], ['dha', 'dha'], ['dhin', 'na'],
        ],
      },
      {
        id: 'guru-k1-p2',
        role: 'palta',
        title: 'Palta 2 — [DhaTi DhaTi DhaDha] × 2 (p. 1)',
        layaMultiplier: 2,
        cells: [
          ['dhati'], ['dhati'], ['dha', 'dha'], ['dhati'], ['dhati'], ['dha', 'dha'], ['dha', 'dha'], ['tin', 'na'],
          ['tati'], ['tati'], ['ta', 'ta'], ['tati'], ['tati'], ['ta', 'ta'], ['dha', 'dha'], ['dhin', 'na'],
        ],
      },
      {
        id: 'guru-k1-p3',
        role: 'palta',
        title: 'Palta 3 — DhaTi DhaTi DhaDha DhaDha (p. 1)',
        layaMultiplier: 2,
        cells: [
          ['dhati'], ['dhati'], ['dha', 'dha'], ['dha', 'dha'], ['dhati'], ['dhati'], ['dha', 'dha'], ['tin', 'na'],
          ['tati'], ['tati'], ['ta', 'ta'], ['ta', 'ta'], ['dhati'], ['dhati'], ['dha', 'dha'], ['dhin', 'na'],
        ],
      },
      {
        id: 'guru-k1-p4',
        role: 'palta',
        title: 'Palta 4 — Algebraic [1+1+2] × 2 + [1+2] (pp. 2, 33)',
        layaMultiplier: 4,
        cells: [
          ['dhati', 'dhati'], ['dhati', 'dhati'], ['dha', 'dha', 'tin', 'na'],
          ['dhati', 'dhati'], ['dhati', 'dhati'], ['dha', 'dha', 'tin', 'na'],
          ['dhati', 'dhati'], ['dha', 'dha', 'tin', 'na'],
          ['tati', 'tati'], ['tati', 'tati'], ['ta', 'ta', 'tin', 'na'],
          ['tati', 'tati'], ['tati', 'tati'], ['ta', 'ta', 'tin', 'na'],
          ['dhati', 'dhati'], ['dha', 'dha', 'dhin', 'na'],
        ],
      },
      {
        id: 'guru-k1-p5',
        role: 'palta',
        title: 'Palta 5 — Algebraic [1+2+2] × 2 + [1+2] (pp. 2, 33)',
        layaMultiplier: 4,
        cells: [
          ['dhati', 'dhati'], ['dha', 'dha', 'tin', 'na'], ['dha', 'dha', 'tin', 'na'],
          ['dhati', 'dhati'], ['dha', 'dha', 'tin', 'na'], ['dha', 'dha', 'tin', 'na'],
          ['dhati', 'dhati'], ['dha', 'dha', 'tin', 'na'],
          ['tati', 'tati'], ['ta', 'ta', 'tin', 'na'], ['ta', 'ta', 'tin', 'na'],
          ['tati', 'tati'], ['ta', 'ta', 'tin', 'na'], ['ta', 'ta', 'tin', 'na'],
          ['dhati', 'dhati'], ['dha', 'dha', 'dhin', 'na'],
        ],
      },
      {
        id: 'guru-k1-p6',
        role: 'palta',
        title: 'Palta 6 — Triple TinNa Cadence 1+2+2+2 (pp. 3, 33)',
        layaMultiplier: 4,
        cells: [
          ['dhati', 'dhati'], ['dha', 'dha', 'tin', 'na'], ['dha', 'dha', 'tin', 'na'], ['dha', 'dha', 'tin', 'na'],
          ['dhati', 'dhati'], ['dha', 'dha', 'tin', 'na'], ['dhati', 'dhati'], ['dha', 'dha', 'tin', 'na'],
          ['tati', 'tati'], ['ta', 'ta', 'tin', 'na'], ['ta', 'ta', 'tin', 'na'], ['ta', 'ta', 'tin', 'na'],
          ['dhati', 'dhati'], ['dha', 'dha', 'dhin', 'na'], ['dhati', 'dhati'], ['dha', 'dha', 'dhin', 'na'],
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
        ['dhati'], ['dhati'], ['dha', 'dha'], ['tin', 'na'], ['dha', 'avagraha'],
        ['dha', 'dha'], ['tin', 'na'], ['dha', 'avagraha'],
        ['dha', 'dha'], ['tin', 'na'], ['dha', 'avagraha'],
        // Palla 2 (11m)
        ['dhati'], ['dhati'], ['dha', 'dha'], ['tin', 'na'], ['dha', 'avagraha'],
        ['dha', 'dha'], ['tin', 'na'], ['dha', 'avagraha'],
        ['dha', 'dha'], ['tin', 'na'], ['dha', 'avagraha'],
        // Palla 3 (10m + Sam!)
        ['dhati'], ['dhati'], ['dha', 'dha'], ['tin', 'na'], ['dha', 'avagraha'],
        ['dha', 'dha'], ['tin', 'na'], ['dha', 'avagraha'],
        ['dha', 'dha'], ['tin', 'na'],
        ['dha'],
      ],
    },
  },

  // 2. GURU KAYDA #2 (pp. 21–26, Lehara = 168)
  {
    id: 'preset-guru-dhatita-tinnakinna-teentaal',
    taalId: 'teentaal',
    type: 'kayda',
    gharana: 'Delhi',
    syllabusLevel: 'intermediate',
    defaultBpm: 136,
    titles: {
      en: 'Guru Notebook Kayda #2 — DhaTiTa DhaTiTa DhaDha TiTa DhaGe TinNaKinNa',
      kn: 'ಗುರು ನೋಟ್ಸ್ ಕಾಯ್ದಾ #೨ — ಧಾತಿಟ ಧಾತಿಟ ಧಾಧಾ ತಿಟ ಧಾಗೆ ತೀನ್ನಾಕಿನ್ನಾ',
      hi: 'गुरु नोटबुक कायदा #२ — धातिट धातिट धाधा तिट धागे तीन्नाकिन्ना',
    },
    descriptions: {
      en: 'Classic Chanti-resonant Delhi Kayda from Notebook pp. 21–26 with 6 Paltas & Chakradar.',
      kn: 'ಪುಟ ೨೧–೨೬ರ ಪ್ರಸಿದ್ಧ ಧಾತಿಟ-ತೀನ್ನಾಕಿನ್ನಾ ಕಾಯ್ದಾ, ೬ ಪಲ್ಟಾಗಳು ಮತ್ತು ಚಕ್ರದಾರ್ ತಿಹಾಯಿ.',
      hi: 'पृष्ठ २१–२६ का प्रसिद्ध दिल्ली कायदा, ६ पल्टे एवं चक्रदार तिहाई।',
    },
    kaydaSection: {
      id: 'guru-k2-theme',
      role: 'kayda',
      title: 'Kayda (ಧಾತಿಟ ಧಾತಿಟ ಧಾಧಾ ತಿಟ ಧಾಗೆ ತೀನ್ನಾಕಿನ್ನಾ)',
      layaMultiplier: 4,
      cells: [
        ['dha', 'tita'], ['dha', 'tita'], ['dha', 'dha'], ['tita', 'dhage'],
        ['tinna', 'kina'], ['dha', 'tita'], ['dha', 'dhage'], ['dhinna', 'gina'],
        ['ta', 'tita'], ['ta', 'tita'], ['ta', 'ta'], ['tita', 'take'],
        ['tinna', 'kina'], ['dha', 'tita'], ['dha', 'dhage'], ['dhinna', 'gina'],
      ],
    },
    paltas: [
      {
        id: 'guru-k2-p1',
        role: 'palta',
        title: 'Palta 1 — Triple DhaTiTa Opening (p. 22)',
        layaMultiplier: 4,
        cells: [
          ['dha', 'tita'], ['dha', 'tita'], ['dha', 'tita'], ['dha', 'tita'],
          ['dha', 'dha'], ['tita', 'dhage'], ['tinna', 'kina'], ['tinna', 'kina'],
          ['ta', 'tita'], ['ta', 'tita'], ['ta', 'tita'], ['ta', 'tita'],
          ['dha', 'dha'], ['tita', 'dhage'], ['dhinna', 'gina'], ['dhinna', 'gina'],
        ],
      },
      {
        id: 'guru-k2-p2',
        role: 'palta',
        title: 'Palta 2 — DhaDha TiTa Rolling Bal (p. 23)',
        layaMultiplier: 4,
        cells: [
          ['dha', 'tita'], ['dha', 'dha'], ['tita', 'dha'], ['tita', 'dha'],
          ['dha', 'tita'], ['dha', 'dha'], ['tita', 'dhage'], ['tinna', 'kina'],
          ['ta', 'tita'], ['ta', 'ta'], ['tita', 'ta'], ['tita', 'ta'],
          ['dha', 'tita'], ['dha', 'dha'], ['tita', 'dhage'], ['dhinna', 'gina'],
        ],
      },
      {
        id: 'guru-k2-p3',
        role: 'palta',
        title: 'Palta 3 — DhaGe TinNaKinNa Double Echo (p. 23)',
        layaMultiplier: 4,
        cells: [
          ['dha', 'tita'], ['dha', 'tita'], ['tita', 'dhage'], ['tinna', 'kina'],
          ['tita', 'dhage'], ['tinna', 'kina'], ['tita', 'dhage'], ['tinna', 'kina'],
          ['ta', 'tita'], ['ta', 'tita'], ['tita', 'take'], ['tinna', 'kina'],
          ['tita', 'dhage'], ['dhinna', 'gina'], ['tita', 'dhage'], ['dhinna', 'gina'],
        ],
      },
      {
        id: 'guru-k2-p4',
        role: 'palta',
        title: 'Palta 4 — TinNaKinNa Inversion Lead (p. 24)',
        layaMultiplier: 4,
        cells: [
          ['tinna', 'kina'], ['dha', 'tita'], ['tinna', 'kina'], ['dha', 'tita'],
          ['dha', 'tita'], ['dha', 'dha'], ['tita', 'dhage'], ['tinna', 'kina'],
          ['dhinna', 'gina'], ['ta', 'tita'], ['dhinna', 'gina'], ['ta', 'tita'],
          ['dha', 'tita'], ['dha', 'dha'], ['tita', 'dhage'], ['dhinna', 'gina'],
        ],
      },
      {
        id: 'guru-k2-p5',
        role: 'palta',
        title: 'Palta 5 — TiTa-TiTa DhaGe Cluster (p. 24)',
        layaMultiplier: 4,
        cells: [
          ['dha', 'tita'], ['tita', 'dhage'], ['dha', 'tita'], ['tita', 'dhage'],
          ['dha', 'tita'], ['dha', 'dha'], ['tita', 'dhage'], ['tinna', 'kina'],
          ['ta', 'tita'], ['tita', 'take'], ['ta', 'tita'], ['tita', 'take'],
          ['dha', 'tita'], ['dha', 'dha'], ['tita', 'dhage'], ['dhinna', 'gina'],
        ],
      },
      {
        id: 'guru-k2-p6',
        role: 'palta',
        title: 'Palta 6 — Sustained Dha Pause & Cascade (p. 25)',
        layaMultiplier: 4,
        cells: [
          ['dha', 'avagraha'], ['dha', 'tita'], ['dha', 'avagraha'], ['dha', 'tita'],
          ['dha', 'tita'], ['dha', 'dha'], ['tita', 'dhage'], ['tinna', 'kina'],
          ['ta', 'avagraha'], ['ta', 'tita'], ['ta', 'avagraha'], ['ta', 'tita'],
          ['dha', 'tita'], ['dha', 'dha'], ['tita', 'dhage'], ['dhinna', 'gina'],
        ],
      },
    ],
    tihaiSection: {
      id: 'guru-k2-chakradar',
      role: 'tihai',
      title: 'Chakradar Tihai (p. 26 — 11m × 3 → Sam)',
      layaMultiplier: 4,
      cells: [
        ['dha', 'tita'], ['dha', 'tita'], ['dha', 'dha'], ['tita', 'dhage'], ['tinna', 'kina'],
        ['dha', 'avagraha'], ['tinna', 'kina'], ['dha', 'avagraha'], ['tinna', 'kina'], ['dha'], ['avagraha'],
        ['dha', 'tita'], ['dha', 'tita'], ['dha', 'dha'], ['tita', 'dhage'], ['tinna', 'kina'],
        ['dha', 'avagraha'], ['tinna', 'kina'], ['dha', 'avagraha'], ['tinna', 'kina'], ['dha'], ['avagraha'],
        ['dha', 'tita'], ['dha', 'tita'], ['dha', 'dha'], ['tita', 'dhage'], ['tinna', 'kina'],
        ['dha', 'avagraha'], ['tinna', 'kina'], ['dha', 'avagraha'], ['tinna', 'kina'], ['tinna', 'kina'],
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
      en: 'Guru Notebook Kayda #3 — DhaTi DhaGe NaDha TiRaKiTa',
      kn: 'ಗುರು ನೋಟ್ಸ್ ಕಾಯ್ದಾ #೩ — ಧಾತಿ ಧಾಗೆ ನಾಧಾ ತಿರಕಿಟ',
      hi: 'गुरु नोटबुक कायदा #३ — धाति धागे नाधा तिरकिट',
    },
    descriptions: {
      en: 'Lyrical NaDha-TiRaKiTa Kayda from Notebook pp. 27–31 including the Dha-S-S-S pause Palta & Chakradar.',
      kn: 'ಪುಟ ೨೭–೩೧ರ ಧಾತಿ ಧಾಗೆ ನಾಧಾ ತಿರಕಿಟ ಕಾಯ್ದಾ, ಧಾ-S-S-S ವಿರಾಮ ಪಲ್ಟಾ ಮತ್ತು ಚಕ್ರದಾರ್ ತಿಹಾಯಿ.',
      hi: 'पृष्ठ २७–३१ का मधुर धाति धागे नाधा तिरकिट कायदा, पल्टे व चक्रदार।',
    },
    kaydaSection: {
      id: 'guru-k3-theme',
      role: 'kayda',
      title: 'Kayda (ಧಾತಿ ಧಾಗೆ ನಾಧಾ ತಿರಕಿಟ)',
      layaMultiplier: 4,
      cells: [
        ['dhati', 'dhage'], ['na', 'dha'], ['tirakita', 'dhati'], ['dhage', 'tinna'],
        ['kina', 'dhati'], ['dhage', 'na'], ['dha', 'tirakita'], ['dhinna', 'gina'],
        ['tati', 'take'], ['na', 'ta'], ['tirakita', 'tati'], ['take', 'tinna'],
        ['kina', 'dhati'], ['dhage', 'na'], ['dha', 'tirakita'], ['dhinna', 'gina'],
      ],
    },
    paltas: [
      {
        id: 'guru-k3-p1',
        role: 'palta',
        title: 'Palta 1 — Double DhaTi DhaGe Opening (p. 28)',
        layaMultiplier: 4,
        cells: [
          ['dhati', 'dhage'], ['dhati', 'dhage'], ['dhati', 'dhage'], ['na', 'dha'],
          ['tirakita', 'dhati'], ['dhage', 'tinna'], ['dhage', 'tinna'], ['kina', 'tinna'],
          ['tati', 'take'], ['tati', 'take'], ['tati', 'take'], ['na', 'ta'],
          ['tirakita', 'dhati'], ['dhage', 'dhinna'], ['dhage', 'dhinna'], ['gina', 'dhinna'],
        ],
      },
      {
        id: 'guru-k3-p2',
        role: 'palta',
        title: 'Palta 2 — NaDha TiRaKiTa Dialogue (p. 29)',
        layaMultiplier: 4,
        cells: [
          ['dhati', 'dhage'], ['na', 'dha'], ['tirakita', 'na'], ['dha', 'tirakita'],
          ['dhati', 'dhage'], ['na', 'dha'], ['tirakita', 'tinna'], ['kina', 'tinna'],
          ['tati', 'take'], ['na', 'ta'], ['tirakita', 'na'], ['ta', 'tirakita'],
          ['dhati', 'dhage'], ['na', 'dha'], ['tirakita', 'dhinna'], ['gina', 'dhinna'],
        ],
      },
      {
        id: 'guru-k3-p3',
        role: 'palta',
        title: 'Palta 3 — TiRaKiTa Chain Expansion (p. 29)',
        layaMultiplier: 4,
        cells: [
          ['na', 'dha'], ['tirakita', 'dhati'], ['na', 'dha'], ['tirakita', 'dhati'],
          ['dhati', 'dhage'], ['na', 'dha'], ['tirakita', 'tinna'], ['kina', 'tinna'],
          ['na', 'ta'], ['tirakita', 'tati'], ['na', 'ta'], ['tirakita', 'tati'],
          ['dhati', 'dhage'], ['na', 'dha'], ['tirakita', 'dhinna'], ['gina', 'dhinna'],
        ],
      },
      {
        id: 'guru-k3-p4',
        role: 'palta',
        title: 'Palta 4 — DhaTi DhaGe TinNaKinNa Repeat (p. 29)',
        layaMultiplier: 4,
        cells: [
          ['dhati', 'dhage'], ['tinna', 'kina'], ['dhati', 'dhage'], ['tinna', 'kina'],
          ['dhati', 'dhage'], ['na', 'dha'], ['tirakita', 'tinna'], ['kina', 'tinna'],
          ['tati', 'take'], ['tinna', 'kina'], ['tati', 'take'], ['tinna', 'kina'],
          ['dhati', 'dhage'], ['na', 'dha'], ['tirakita', 'dhinna'], ['gina', 'dhinna'],
        ],
      },
      {
        id: 'guru-k3-p5',
        role: 'palta',
        title: 'Palta 5 — Dramatic Dha S S S Avagraha Pause (p. 30)',
        layaMultiplier: 4,
        cells: [
          ['dha', 'avagraha'], ['dhati', 'dhage'], ['dha', 'avagraha'], ['na', 'dha'],
          ['tirakita', 'dhati'], ['dhage', 'na'], ['dha', 'tirakita'], ['tinna', 'kina'],
          ['ta', 'avagraha'], ['tati', 'take'], ['ta', 'avagraha'], ['na', 'ta'],
          ['tirakita', 'dhati'], ['dhage', 'na'], ['dha', 'tirakita'], ['dhinna', 'gina'],
        ],
      },
      {
        id: 'guru-k3-p6',
        role: 'palta',
        title: 'Palta 6 — TinNaKinNa Sur Flourish (p. 30)',
        layaMultiplier: 4,
        cells: [
          ['dhati', 'dhage'], ['na', 'dha'], ['tirakita', 'tinna'], ['kina', 'tinna'],
          ['kina', 'dhati'], ['dhage', 'tinna'], ['kina', 'tinna'], ['kina', 'tinna'],
          ['tati', 'take'], ['na', 'ta'], ['tirakita', 'tinna'], ['kina', 'tinna'],
          ['gina', 'dhati'], ['dhage', 'dhinna'], ['gina', 'dhinna'], ['gina', 'dhinna'],
        ],
      },
    ],
    tihaiSection: {
      id: 'guru-k3-chakradar',
      role: 'tihai',
      title: 'Chakradar Tihai (p. 31 — 28/2/12)',
      layaMultiplier: 4,
      cells: [
        ['dhati', 'dhage'], ['na', 'dha'], ['tirakita', 'dhati'], ['dhage', 'tinna'], ['kina', 'dha'],
        ['avagraha'], ['dhage', 'tinna'], ['kina', 'dha'], ['avagraha'], ['tinna', 'kina'], ['dha', 'avagraha'],
        ['dhati', 'dhage'], ['na', 'dha'], ['tirakita', 'dhati'], ['dhage', 'tinna'], ['kina', 'dha'],
        ['avagraha'], ['dhage', 'tinna'], ['kina', 'dha'], ['avagraha'], ['tinna', 'kina'], ['dha', 'avagraha'],
        ['dhati', 'dhage'], ['na', 'dha'], ['tirakita', 'dhati'], ['dhage', 'tinna'], ['kina', 'dha'],
        ['avagraha'], ['dhage', 'tinna'], ['kina', 'dha'], ['avagraha'], ['tinna', 'kina'],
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
      en: 'High-velocity DiRaDiRa-GiDaTaGa Rela from Notebook pp. 35–38 with 6 Algebraic Paltas & Chakradar.',
      kn: 'ಪುಟ ೩೫–೩೮ರ ಅತ್ಯಂತ ವೇಗದ ದಿರದಿರ-ಗಿದತಗ ರೇಲಾ, ೬ ಪಲ್ಟಾಗಳು ಮತ್ತು ಚಕ್ರದಾರ್ ತಿಹಾಯಿ.',
      hi: 'पृष्ठ ३५–३८ का द्रुत दिरदिर-गिदतग रेला, ६ पल्टे एवं चक्रदार तिहाई।',
    },
    kaydaSection: {
      id: 'guru-rela1-theme',
      role: 'kayda',
      title: 'Rela Theme (ದಿರದಿರಗಿದತಗ ತಿನ್ನಾಕಿಟತಕ)',
      layaMultiplier: 4,
      cells: [
        ['dha', 'tirakitataka'], ['taka', 'tirakitataka'], ['diradira', 'gidataga'], ['tinna', 'kitataka'],
        ['dha', 'tirakitataka'], ['taka', 'tirakitataka'], ['diradira', 'gidataga'], ['tinna', 'kitataka'],
        ['ta', 'tirakitataka'], ['taka', 'tirakitataka'], ['diradira', 'kitataka'], ['tinna', 'kitataka'],
        ['dha', 'tirakitataka'], ['taka', 'tirakitataka'], ['diradira', 'gidataga'], ['dhinna', 'kitataka'],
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
          ['dha', 'tirakitataka'], ['taka', 'tirakitataka'], ['diradira', 'gidataga'], ['dhinna', 'kitataka'],
        ],
      },
      {
        id: 'guru-rela1-p2',
        role: 'palta',
        title: 'Rela Palta 2 — Continuous DiRaDiRa GiDaTaGa Torrent (p. 36)',
        layaMultiplier: 4,
        cells: [
          ['diradira', 'gidataga'], ['diradira', 'gidataga'], ['diradira', 'gidataga'], ['tinna', 'kitataka'],
          ['dha', 'tirakitataka'], ['taka', 'tirakitataka'], ['diradira', 'gidataga'], ['tinna', 'kitataka'],
          ['diradira', 'kitataka'], ['diradira', 'kitataka'], ['diradira', 'kitataka'], ['tinna', 'kitataka'],
          ['dha', 'tirakitataka'], ['taka', 'tirakitataka'], ['diradira', 'gidataga'], ['dhinna', 'kitataka'],
        ],
      },
      {
        id: 'guru-rela1-p3',
        role: 'palta',
        title: 'Rela Palta 3 — DiRaDiRa Double Roll Expansion (p. 37)',
        layaMultiplier: 4,
        cells: [
          ['dha', 'tirakitataka'], ['diradira', 'diradira'], ['gidataga', 'diradira'], ['gidataga', 'tinna'],
          ['diradira', 'gidataga'], ['diradira', 'gidataga'], ['tinna', 'kitataka'], ['tinna', 'kitataka'],
          ['ta', 'tirakitataka'], ['diradira', 'diradira'], ['kitataka', 'diradira'], ['kitataka', 'tinna'],
          ['diradira', 'gidataga'], ['diradira', 'gidataga'], ['dhinna', 'kitataka'], ['dhinna', 'kitataka'],
        ],
      },
      {
        id: 'guru-rela1-p4',
        role: 'palta',
        title: 'Rela Palta 4 — TinNaKiTaTaKa Chanti Sparkle (p. 37)',
        layaMultiplier: 4,
        cells: [
          ['dha', 'tirakitataka'], ['tinna', 'kitataka'], ['dha', 'tirakitataka'], ['tinna', 'kitataka'],
          ['diradira', 'gidataga'], ['tinna', 'kitataka'], ['tinna', 'kitataka'], ['tinna', 'kitataka'],
          ['ta', 'tirakitataka'], ['tinna', 'kitataka'], ['ta', 'tirakitataka'], ['tinna', 'kitataka'],
          ['diradira', 'gidataga'], ['dhinna', 'kitataka'], ['dhinna', 'kitataka'], ['dhinna', 'kitataka'],
        ],
      },
      {
        id: 'guru-rela1-p5',
        role: 'palta',
        title: 'Rela Palta 5 — Alternating TiRaKiTaTaKa & GiDaTaGa (p. 37)',
        layaMultiplier: 4,
        cells: [
          ['dha', 'tirakitataka'], ['diradira', 'gidataga'], ['dha', 'tirakitataka'], ['diradira', 'gidataga'],
          ['dha', 'tirakitataka'], ['taka', 'tirakitataka'], ['diradira', 'gidataga'], ['tinna', 'kitataka'],
          ['ta', 'tirakitataka'], ['diradira', 'kitataka'], ['ta', 'tirakitataka'], ['diradira', 'kitataka'],
          ['dha', 'tirakitataka'], ['taka', 'tirakitataka'], ['diradira', 'gidataga'], ['dhinna', 'kitataka'],
        ],
      },
      {
        id: 'guru-rela1-p6',
        role: 'palta',
        title: 'Rela Palta 6 — Pure DiRaDiRa Palm-Finger Jhala (p. 37)',
        layaMultiplier: 4,
        cells: [
          ['diradira', 'diradira'], ['gidataga', 'kitataka'], ['diradira', 'diradira'], ['gidataga', 'kitataka'],
          ['diradira', 'gidataga'], ['diradira', 'gidataga'], ['diradira', 'gidataga'], ['tinna', 'kitataka'],
          ['diradira', 'diradira'], ['kitataka', 'kitataka'], ['diradira', 'diradira'], ['kitataka', 'kitataka'],
          ['diradira', 'gidataga'], ['diradira', 'gidataga'], ['diradira', 'gidataga'], ['dhinna', 'kitataka'],
        ],
      },
    ],
    tihaiSection: {
      id: 'guru-rela1-chakradar',
      role: 'tihai',
      title: 'Rela Chakradar Tihai (p. 38 — 11m × 3 → Sam)',
      layaMultiplier: 4,
      cells: [
        ['dha', 'tirakitataka'], ['taka', 'tirakitataka'], ['diradira', 'gidataga'], ['tinna', 'kitataka'], ['dha', 'avagraha'],
        ['diradira', 'gidataga'], ['tinna', 'kitataka'], ['dha', 'avagraha'], ['tinna', 'kitataka'], ['dha'], ['avagraha'],
        ['dha', 'tirakitataka'], ['taka', 'tirakitataka'], ['diradira', 'gidataga'], ['tinna', 'kitataka'], ['dha', 'avagraha'],
        ['diradira', 'gidataga'], ['tinna', 'kitataka'], ['dha', 'avagraha'], ['tinna', 'kitataka'], ['dha'], ['avagraha'],
        ['dha', 'tirakitataka'], ['taka', 'tirakitataka'], ['diradira', 'gidataga'], ['tinna', 'kitataka'], ['dha', 'avagraha'],
        ['diradira', 'gidataga'], ['tinna', 'kitataka'], ['dha', 'avagraha'], ['diradira', 'gidataga'], ['tinna', 'kitataka'],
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
      en: 'Guru Kayda-Rela #4 — DhaTiRaKiTaTaKa TiRaKiTa | DhinNaGinNa DhaTi',
      kn: 'ಗುರು ಕಾಯ್ದಾ-ರೇಲಾ #೪ — ಧಾತಿರಕಿಟತಕ ತಿರಕಿಟ | ದಿನ್ನಾಗಿನ್ನಾ ಧಾತಿ ಧಾಗೆ ತಿನ್ನಾಕಿನ್ನಾ',
      hi: 'गुरु कायदा-रेला #४ — धातिरकिटतक तिरकिट | धिन्नागिन्ना धाति धागे तिन्नाकिन्ना',
    },
    descriptions: {
      en: '4-part Farrukhabad Kayda-Rela from Notebook pp. 39–41 with DhinNaGinNa inversions & Chakradar.',
      kn: 'ಪುಟ ೩೯–೪೧ರ ಧಾತಿರಕಿಟತಕ-ದಿನ್ನಾಗಿನ್ನಾ ಕಾಯ್ದಾ-ರೇಲಾ, ೬ ಪಲ್ಟಾಗಳು ಮತ್ತು ಚಕ್ರದಾರ್.',
      hi: 'पृष्ठ ३९–४१ का फर्रुखाबाद अंग कायदा-रेला, ६ पल्टे एवं चक्रदार।',
    },
    kaydaSection: {
      id: 'guru-k4-theme',
      role: 'kayda',
      title: 'Kayda-Rela Theme (p. 39)',
      layaMultiplier: 4,
      cells: [
        ['dha', 'tirakitataka'], ['tirakita', 'ta'], ['tirakitataka', 'tirakita'], ['dhinna', 'gina'],
        ['dhati', 'dhage'], ['tinna', 'kina'], ['dhinna', 'gina'], ['dhati', 'dhage'],
        ['ta', 'tirakitataka'], ['tirakita', 'ta'], ['tirakitataka', 'tirakita'], ['tinna', 'kina'],
        ['dhati', 'dhage'], ['dhinna', 'gina'], ['dhati', 'dhage'], ['dhinna', 'gina'],
      ],
    },
    paltas: [
      {
        id: 'guru-k4-p1',
        role: 'palta',
        title: 'Palta 1 — Triple TiRaKiTaTaKa Surge (p. 39)',
        layaMultiplier: 4,
        cells: [
          ['dha', 'tirakitataka'], ['tirakita', 'dha'], ['tirakitataka', 'tirakita'], ['dha', 'tirakitataka'],
          ['tirakita', 'dhinna'], ['gina', 'dhati'], ['dhage', 'tinna'], ['kina', 'tinna'],
          ['ta', 'tirakitataka'], ['tirakita', 'ta'], ['tirakitataka', 'tirakita'], ['ta', 'tirakitataka'],
          ['tirakita', 'dhinna'], ['gina', 'dhati'], ['dhage', 'dhinna'], ['gina', 'dhinna'],
        ],
      },
      {
        id: 'guru-k4-p2',
        role: 'palta',
        title: 'Palta 2 — DhinNaGinNa Lead Inversion (p. 40)',
        layaMultiplier: 4,
        cells: [
          ['dhinna', 'gina'], ['dhinna', 'gina'], ['dhati', 'dhage'], ['dhinna', 'gina'],
          ['dha', 'tirakitataka'], ['tirakita', 'dhati'], ['dhage', 'tinna'], ['kina', 'tinna'],
          ['tinna', 'kina'], ['tinna', 'kina'], ['tati', 'take'], ['tinna', 'kina'],
          ['dha', 'tirakitataka'], ['tirakita', 'dhati'], ['dhage', 'dhinna'], ['gina', 'dhinna'],
        ],
      },
      {
        id: 'guru-k4-p3',
        role: 'palta',
        title: 'Palta 3 — Alternating Roll & DhinNaGinNa (p. 40)',
        layaMultiplier: 4,
        cells: [
          ['dha', 'tirakitataka'], ['dhinna', 'gina'], ['dha', 'tirakitataka'], ['dhinna', 'gina'],
          ['dhinna', 'gina'], ['dhati', 'dhage'], ['tinna', 'kina'], ['tinna', 'kina'],
          ['ta', 'tirakitataka'], ['tinna', 'kina'], ['ta', 'tirakitataka'], ['tinna', 'kina'],
          ['dhinna', 'gina'], ['dhati', 'dhage'], ['dhinna', 'gina'], ['dhinna', 'gina'],
        ],
      },
      {
        id: 'guru-k4-p4',
        role: 'palta',
        title: 'Palta 4 — DhaTi DhaGe Woven Bridge (p. 40)',
        layaMultiplier: 4,
        cells: [
          ['dhati', 'dhage'], ['dhati', 'dhage'], ['dha', 'tirakitataka'], ['tirakita', 'dhati'],
          ['dhinna', 'gina'], ['dhati', 'dhage'], ['tinna', 'kina'], ['tinna', 'kina'],
          ['tati', 'take'], ['tati', 'take'], ['ta', 'tirakitataka'], ['tirakita', 'tati'],
          ['dhinna', 'gina'], ['dhati', 'dhage'], ['dhinna', 'gina'], ['dhinna', 'gina'],
        ],
      },
      {
        id: 'guru-k4-p5',
        role: 'palta',
        title: 'Palta 5 — Double DhinNaGinNa Gumak Swell (p. 41)',
        layaMultiplier: 4,
        cells: [
          ['dhinna', 'gina'], ['dhati', 'dhage'], ['dhinna', 'gina'], ['dhati', 'dhage'],
          ['dha', 'tirakitataka'], ['tirakita', 'ta'], ['tirakitataka', 'tinna'], ['kina', 'tinna'],
          ['tinna', 'kina'], ['tati', 'take'], ['tinna', 'kina'], ['tati', 'take'],
          ['dha', 'tirakitataka'], ['tirakita', 'ta'], ['tirakitataka', 'dhinna'], ['gina', 'dhinna'],
        ],
      },
      {
        id: 'guru-k4-p6',
        role: 'palta',
        title: 'Palta 6 — TinNaKinNa Climax Cascade (p. 41)',
        layaMultiplier: 4,
        cells: [
          ['dha', 'tirakitataka'], ['tirakita', 'tinna'], ['kina', 'tinna'], ['kina', 'dhati'],
          ['dhage', 'tinna'], ['kina', 'dhati'], ['dhage', 'tinna'], ['kina', 'tinna'],
          ['ta', 'tirakitataka'], ['tirakita', 'tinna'], ['kina', 'tinna'], ['kina', 'tati'],
          ['dhage', 'dhinna'], ['gina', 'dhati'], ['dhage', 'dhinna'], ['gina', 'dhinna'],
        ],
      },
    ],
    tihaiSection: {
      id: 'guru-k4-chakradar',
      role: 'tihai',
      title: 'Chakradar Tihai (p. 41 — 05 March Motif)',
      layaMultiplier: 4,
      cells: [
        ['dhinna', 'gina'], ['dhati', 'dhage'], ['tinna', 'kina'], ['dha', 'tirakitataka'], ['dha', 'avagraha'],
        ['dhati', 'dhage'], ['tinna', 'kina'], ['dha', 'avagraha'], ['tinna', 'kina'], ['dha'], ['avagraha'],
        ['dhinna', 'gina'], ['dhati', 'dhage'], ['tinna', 'kina'], ['dha', 'tirakitataka'], ['dha', 'avagraha'],
        ['dhati', 'dhage'], ['tinna', 'kina'], ['dha', 'avagraha'], ['tinna', 'kina'], ['dha'], ['avagraha'],
        ['dhinna', 'gina'], ['dhati', 'dhage'], ['tinna', 'kina'], ['dha', 'tirakitataka'], ['dha', 'avagraha'],
        ['dhati', 'dhage'], ['tinna', 'kina'], ['dha', 'avagraha'], ['dhati', 'dhage'], ['tinna', 'kina'],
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
      en: 'Guru Fast Kayda #5 — DhaTiRaKiTa DhaTiRaKiTa GaDiGaNa',
      kn: 'ಗುರು ದ್ರುತ್ ಕಾಯ್ದಾ #೫ — ಧಾತಿರಕಿಟ ಧಾತಿರಕಿಟ ಗದಿಗನ',
      hi: 'गुरु द्रुत कायदा #५ — धातिरकिट धातिरकिट गदिगन',
    },
    descriptions: {
      en: '140–200 BPM GaDiGaNa / KaTiKaNa Kayda-Rela from Notebook pp. 43–44 with Small Chakradar.',
      kn: 'ಪುಟ ೪೩–೪೪ರ ೧೪೦–೨೦೦ ವೇಗದ ಗದಿಗನ-ಕತಿಕನ ದ್ರುತ್ ಕಾಯ್ದಾ ಮತ್ತು ಸ್ಮಾಲ್ ಚಕ್ರದಾರ್ ತಿಹಾಯಿ.',
      hi: 'पृष्ठ ४३–४४ का गदिगन-कतिकन द्रुत कायदा एवं स्मॉल चक्रदार।',
    },
    kaydaSection: {
      id: 'guru-k5-theme',
      role: 'kayda',
      title: 'Kayda (ಧಾತಿರಕಿಟ ಧಾತಿರಕಿಟ ಗದಿಗನ)',
      layaMultiplier: 4,
      cells: [
        ['dha', 'tirakita'], ['dha', 'tirakita'], ['gadigana', 'ta'], ['tirakita', 'dha'],
        ['tirakita', 'gadigana'], ['dha', 'tirakita'], ['dha', 'tirakita'], ['gadigana', 'dha'],
        ['ta', 'tirakita'], ['ta', 'tirakita'], ['katikana', 'ta'], ['tirakita', 'dha'],
        ['tirakita', 'gadigana'], ['dha', 'tirakita'], ['dha', 'tirakita'], ['gadigana', 'dha'],
      ],
    },
    paltas: [
      {
        id: 'guru-k5-p1',
        role: 'palta',
        title: 'Palta 1 — Quadruple DhaTiRaKiTa Drive (p. 43)',
        layaMultiplier: 4,
        cells: [
          ['dha', 'tirakita'], ['dha', 'tirakita'], ['dha', 'tirakita'], ['dha', 'tirakita'],
          ['gadigana', 'dha'], ['tirakita', 'dha'], ['tirakita', 'gadigana'], ['gadigana', 'dha'],
          ['ta', 'tirakita'], ['ta', 'tirakita'], ['ta', 'tirakita'], ['ta', 'tirakita'],
          ['katikana', 'dha'], ['tirakita', 'dha'], ['tirakita', 'gadigana'], ['gadigana', 'dha'],
        ],
      },
      {
        id: 'guru-k5-p2',
        role: 'palta',
        title: 'Palta 2 — Double GaDiGaNa Open Resonance (p. 43)',
        layaMultiplier: 4,
        cells: [
          ['dha', 'tirakita'], ['gadigana', 'gadigana'], ['dha', 'tirakita'], ['gadigana', 'gadigana'],
          ['dha', 'tirakita'], ['dha', 'tirakita'], ['gadigana', 'gadigana'], ['gadigana', 'dha'],
          ['ta', 'tirakita'], ['katikana', 'katikana'], ['ta', 'tirakita'], ['katikana', 'katikana'],
          ['dha', 'tirakita'], ['dha', 'tirakita'], ['gadigana', 'gadigana'], ['gadigana', 'dha'],
        ],
      },
      {
        id: 'guru-k5-p3',
        role: 'palta',
        title: 'Palta 3 — GaDiGaNa Lead Inversion (p. 43)',
        layaMultiplier: 4,
        cells: [
          ['gadigana', 'dha'], ['tirakita', 'gadigana'], ['dha', 'tirakita'], ['gadigana', 'dha'],
          ['dha', 'tirakita'], ['dha', 'tirakita'], ['gadigana', 'dha'], ['gadigana', 'dha'],
          ['katikana', 'ta'], ['tirakita', 'katikana'], ['ta', 'tirakita'], ['katikana', 'ta'],
          ['dha', 'tirakita'], ['dha', 'tirakita'], ['gadigana', 'dha'], ['gadigana', 'dha'],
        ],
      },
      {
        id: 'guru-k5-p4',
        role: 'palta',
        title: 'Palta 4 — DhaTiRaKiTa-TaTiRaKiTa Sawal-Jawab (p. 43)',
        layaMultiplier: 4,
        cells: [
          ['dha', 'tirakita'], ['ta', 'tirakita'], ['dha', 'tirakita'], ['ta', 'tirakita'],
          ['dha', 'tirakita'], ['dha', 'tirakita'], ['gadigana', 'katikana'], ['gadigana', 'dha'],
          ['ta', 'tirakita'], ['dha', 'tirakita'], ['ta', 'tirakita'], ['dha', 'tirakita'],
          ['dha', 'tirakita'], ['dha', 'tirakita'], ['gadigana', 'gadigana'], ['gadigana', 'dha'],
        ],
      },
      {
        id: 'guru-k5-p5',
        role: 'palta',
        title: 'Palta 5 — Continuous GaDiGaNa Stream (p. 44)',
        layaMultiplier: 4,
        cells: [
          ['gadigana', 'gadigana'], ['gadigana', 'dha'], ['tirakita', 'gadigana'], ['gadigana', 'dha'],
          ['dha', 'tirakita'], ['dha', 'tirakita'], ['gadigana', 'dha'], ['tirakita', 'dha'],
          ['katikana', 'katikana'], ['katikana', 'ta'], ['tirakita', 'katikana'], ['katikana', 'ta'],
          ['dha', 'tirakita'], ['dha', 'tirakita'], ['gadigana', 'dha'], ['tirakita', 'dha'],
        ],
      },
      {
        id: 'guru-k5-p6',
        role: 'palta',
        title: 'Palta 6 — High-Speed Drut Jhala Finale (p. 44)',
        layaMultiplier: 4,
        cells: [
          ['dha', 'tirakitataka'], ['dha', 'tirakita'], ['gadigana', 'dha'], ['tirakitataka', 'dha'],
          ['dha', 'tirakita'], ['dha', 'tirakita'], ['gadigana', 'dha'], ['gadigana', 'dha'],
          ['ta', 'tirakitataka'], ['ta', 'tirakita'], ['katikana', 'ta'], ['tirakitataka', 'ta'],
          ['dha', 'tirakita'], ['dha', 'tirakita'], ['gadigana', 'dha'], ['gadigana', 'dha'],
        ],
      },
    ],
    tihaiSection: {
      id: 'guru-k5-small-chakradar',
      role: 'tihai',
      title: 'Small Chakradar Tihai (p. 44 — 17 cells → Sam)',
      layaMultiplier: 4,
      cells: [
        ['dha', 'tirakita'], ['dha', 'tirakita'], ['gadigana', 'dha'], ['gadigana', 'dha'], ['gadigana', 'dha'],
        ['avagraha'],
        ['dha', 'tirakita'], ['dha', 'tirakita'], ['gadigana', 'dha'], ['gadigana', 'dha'], ['gadigana', 'dha'],
        ['avagraha'],
        ['dha', 'tirakita'], ['dha', 'tirakita'], ['gadigana', 'dha'], ['gadigana', 'dha'],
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
      en: 'Guru Traka Kayda #6 — DhaTraka DhiTiTa GiNa | DhaTi GiNa TinNaKinNa',
      kn: 'ಗುರು ತ್ರಕ ಕಾಯ್ದಾ #೬ — ಧಾತ್ರಕ ಧಿತಿಟ ಗಿನಾ | ಧಾತಿ ಗಿನಾ ತೀನ್ನಾಕಿನ್ನಾ',
      hi: 'गुरु त्रक कायदा #६ — धात्रक धितिट गिना | धाति गिना तीन्नाकिन्ना',
    },
    descriptions: {
      en: 'Signature 3-finger Traka Kayda from Notebook pp. 53–55 with 6 Paltas & Chakradar Tihai.',
      kn: 'ಪುಟ ೫೩–೫೫ರ ಆಕರ್ಷಕ ಧಾತ್ರಕ ಧಿತಿಟ ಗಿನಾ ಕಾಯ್ದಾ, ೬ ಪಲ್ಟಾಗಳು ಮತ್ತು ಚಕ್ರದಾರ್ ತಿಹಾಯಿ.',
      hi: 'पृष्ठ ५३–५५ का विशिष्ट धात्रक धितिट गिना कायदा, ६ पल्टे व चक्रदार।',
    },
    kaydaSection: {
      id: 'guru-k6-theme',
      role: 'kayda',
      title: 'Traka Kayda (ಧಾತ್ರಕ ಧಿತಿಟ ಗಿನಾ)',
      layaMultiplier: 4,
      cells: [
        ['dha', 'traka'], ['dhi', 'tita'], ['gina', 'dhati'], ['gina', 'tinna'],
        ['kina', 'dha'], ['traka', 'dhi'], ['tita', 'gina'], ['dhinna', 'gina'],
        ['ta', 'traka'], ['ti', 'tita'], ['kina', 'tati'], ['kina', 'tinna'],
        ['kina', 'dha'], ['traka', 'dhi'], ['tita', 'gina'], ['dhinna', 'gina'],
      ],
    },
    paltas: [
      {
        id: 'guru-k6-p1',
        role: 'palta',
        title: 'Palta 1 — Triple DhaTraka Roll (p. 54)',
        layaMultiplier: 4,
        cells: [
          ['dha', 'traka'], ['dha', 'traka'], ['dha', 'traka'], ['dhi', 'tita'],
          ['gina', 'dhati'], ['gina', 'tinna'], ['kina', 'tinna'], ['kina', 'tinna'],
          ['ta', 'traka'], ['ta', 'traka'], ['ta', 'traka'], ['ti', 'tita'],
          ['kina', 'dhati'], ['gina', 'dhinna'], ['gina', 'dhinna'], ['gina', 'dhinna'],
        ],
      },
      {
        id: 'guru-k6-p2',
        role: 'palta',
        title: 'Palta 2 — DhaTraka DhiTiTa GiNa Repeat (p. 54)',
        layaMultiplier: 4,
        cells: [
          ['dha', 'traka'], ['dhi', 'tita'], ['gina', 'dha'], ['traka', 'dhi'],
          ['tita', 'gina'], ['dhati', 'gina'], ['tinna', 'kina'], ['tinna', 'kina'],
          ['ta', 'traka'], ['ti', 'tita'], ['kina', 'ta'], ['traka', 'ti'],
          ['tita', 'kina'], ['dhati', 'gina'], ['dhinna', 'gina'], ['dhinna', 'gina'],
        ],
      },
      {
        id: 'guru-k6-p3',
        role: 'palta',
        title: 'Palta 3 — DhiTiTa GiNa Woven Bounce (p. 54)',
        layaMultiplier: 4,
        cells: [
          ['dhi', 'tita'], ['gina', 'dhi'], ['tita', 'gina'], ['dha', 'traka'],
          ['dhi', 'tita'], ['gina', 'dhati'], ['gina', 'tinna'], ['kina', 'tinna'],
          ['ti', 'tita'], ['kina', 'ti'], ['tita', 'kina'], ['ta', 'traka'],
          ['dhi', 'tita'], ['gina', 'dhati'], ['gina', 'dhinna'], ['gina', 'dhinna'],
        ],
      },
      {
        id: 'guru-k6-p4',
        role: 'palta',
        title: 'Palta 4 — DhaTi GiNa Syncopation (p. 54)',
        layaMultiplier: 4,
        cells: [
          ['dhati', 'gina'], ['dhati', 'gina'], ['dha', 'traka'], ['dhi', 'tita'],
          ['gina', 'dhati'], ['gina', 'dhati'], ['gina', 'tinna'], ['kina', 'tinna'],
          ['tati', 'kina'], ['tati', 'kina'], ['ta', 'traka'], ['ti', 'tita'],
          ['kina', 'dhati'], ['gina', 'dhati'], ['gina', 'dhinna'], ['gina', 'dhinna'],
        ],
      },
      {
        id: 'guru-k6-p5',
        role: 'palta',
        title: 'Palta 5 — Sustained Dha S Pause + Traka (p. 55)',
        layaMultiplier: 4,
        cells: [
          ['dha', 'avagraha'], ['dha', 'traka'], ['dha', 'avagraha'], ['dhi', 'tita'],
          ['gina', 'dha'], ['traka', 'dhati'], ['gina', 'tinna'], ['kina', 'tinna'],
          ['ta', 'avagraha'], ['ta', 'traka'], ['ta', 'avagraha'], ['ti', 'tita'],
          ['kina', 'dha'], ['traka', 'dhati'], ['gina', 'dhinna'], ['gina', 'dhinna'],
        ],
      },
      {
        id: 'guru-k6-p6',
        role: 'palta',
        title: 'Palta 6 — TinNaKinNa Triple Cadence (p. 55)',
        layaMultiplier: 4,
        cells: [
          ['dha', 'traka'], ['dhi', 'tita'], ['gina', 'tinna'], ['kina', 'tinna'],
          ['kina', 'dhati'], ['gina', 'tinna'], ['kina', 'tinna'], ['kina', 'tinna'],
          ['ta', 'traka'], ['ti', 'tita'], ['kina', 'tinna'], ['kina', 'tinna'],
          ['gina', 'dhati'], ['gina', 'dhinna'], ['gina', 'dhinna'], ['gina', 'dhinna'],
        ],
      },
    ],
    tihaiSection: {
      id: 'guru-k6-chakradar',
      role: 'tihai',
      title: 'Traka Chakradar Tihai (p. 55 — 11m × 3 → Sam)',
      layaMultiplier: 4,
      cells: [
        ['dha', 'traka'], ['dhi', 'tita'], ['gina', 'dhati'], ['gina', 'tinna'], ['kina', 'dha'],
        ['avagraha'], ['dhati', 'gina'], ['dha', 'avagraha'], ['tinna', 'kina'], ['dha'], ['avagraha'],
        ['dha', 'traka'], ['dhi', 'tita'], ['gina', 'dhati'], ['gina', 'tinna'], ['kina', 'dha'],
        ['avagraha'], ['dhati', 'gina'], ['dha', 'avagraha'], ['tinna', 'kina'], ['dha'], ['avagraha'],
        ['dha', 'traka'], ['dhi', 'tita'], ['gina', 'dhati'], ['gina', 'tinna'], ['kina', 'dha'],
        ['avagraha'], ['dhati', 'gina'], ['dha', 'avagraha'], ['dhati', 'gina'], ['tinna', 'kina'],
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
      en: 'Guru Avagraha Kayda #7 — Dha S S DhaTi DhaGiNa',
      kn: 'ಗುರು ವಿರಾಮ ಕಾಯ್ದಾ #೭ — ಧಾ S S ಧಾತಿ ಧಾಗಿನಾ | ಧಾತಿ ಧಾಗೆ ತೀನ್ನಾಕಿನ್ನಾ',
      hi: 'गुरु अवग्रह कायदा #७ — धा ऽ ऽ धाति धागिना',
    },
    descriptions: {
      en: 'Poised off-beat Dha-S-S Kayda from Notebook pp. 62–63 teaching breath & space in laya.',
      kn: 'ಪುಟ ೬೨–೬೩ರ ಧಾ-S-S ಲಯ-ವಿರಾಮದ ವಿಶೇಷ ಕಾಯ್ದಾ, ೬ ಪಲ್ಟಾಗಳು ಮತ್ತು ಚಕ್ರದಾರ್.',
      hi: 'पृष्ठ ६२–६३ का ठहराव प्रधान धा-ऽ-ऽ कायदा, ६ पल्टे व चक्रदार।',
    },
    kaydaSection: {
      id: 'guru-k7-theme',
      role: 'kayda',
      title: 'Kayda (ಧಾ S S ಧಾತಿ ಧಾಗಿನಾ)',
      layaMultiplier: 4,
      cells: [
        ['dha', 'avagraha'], ['avagraha', 'dhati'], ['dha', 'gina'], ['dhati', 'dhage'],
        ['tinna', 'kina'], ['dhati', 'dha'], ['gina', 'dhati'], ['dhinna', 'gina'],
        ['ta', 'avagraha'], ['avagraha', 'tati'], ['ta', 'kina'], ['tati', 'take'],
        ['tinna', 'kina'], ['dhati', 'dha'], ['gina', 'dhati'], ['dhinna', 'gina'],
      ],
    },
    paltas: [
      {
        id: 'guru-k7-p1',
        role: 'palta',
        title: 'Palta 1 — Double Dha S S Call (p. 62)',
        layaMultiplier: 4,
        cells: [
          ['dha', 'avagraha'], ['avagraha', 'dhati'], ['dha', 'avagraha'], ['avagraha', 'dhati'],
          ['dha', 'gina'], ['dhati', 'dhage'], ['tinna', 'kina'], ['tinna', 'kina'],
          ['ta', 'avagraha'], ['avagraha', 'tati'], ['ta', 'avagraha'], ['avagraha', 'tati'],
          ['dha', 'gina'], ['dhati', 'dhage'], ['dhinna', 'gina'], ['dhinna', 'gina'],
        ],
      },
      {
        id: 'guru-k7-p2',
        role: 'palta',
        title: 'Palta 2 — DhaTi DhaGiNa Rolling Wave (p. 62)',
        layaMultiplier: 4,
        cells: [
          ['dha', 'avagraha'], ['dhati', 'dha'], ['gina', 'dhati'], ['dha', 'gina'],
          ['dhati', 'dha'], ['gina', 'dhati'], ['dhage', 'tinna'], ['kina', 'tinna'],
          ['ta', 'avagraha'], ['tati', 'ta'], ['kina', 'tati'], ['ta', 'kina'],
          ['dhati', 'dha'], ['gina', 'dhati'], ['dhage', 'dhinna'], ['gina', 'dhinna'],
        ],
      },
      {
        id: 'guru-k7-p3',
        role: 'palta',
        title: 'Palta 3 — Syncopated DhaGiNa Echo (p. 62)',
        layaMultiplier: 4,
        cells: [
          ['dha', 'gina'], ['dha', 'gina'], ['dha', 'avagraha'], ['avagraha', 'dhati'],
          ['dha', 'gina'], ['dhati', 'dhage'], ['tinna', 'kina'], ['tinna', 'kina'],
          ['ta', 'kina'], ['ta', 'kina'], ['ta', 'avagraha'], ['avagraha', 'tati'],
          ['dha', 'gina'], ['dhati', 'dhage'], ['dhinna', 'gina'], ['dhinna', 'gina'],
        ],
      },
      {
        id: 'guru-k7-p4',
        role: 'palta',
        title: 'Palta 4 — DhaTi DhaGe Bridge (p. 63)',
        layaMultiplier: 4,
        cells: [
          ['dhati', 'dhage'], ['dhati', 'dhage'], ['dha', 'avagraha'], ['avagraha', 'dhati'],
          ['dha', 'gina'], ['dhati', 'dhage'], ['tinna', 'kina'], ['tinna', 'kina'],
          ['tati', 'take'], ['tati', 'take'], ['ta', 'avagraha'], ['avagraha', 'tati'],
          ['dha', 'gina'], ['dhati', 'dhage'], ['dhinna', 'gina'], ['dhinna', 'gina'],
        ],
      },
      {
        id: 'guru-k7-p5',
        role: 'palta',
        title: 'Palta 5 — Threefold Dha S S Staircase (p. 63)',
        layaMultiplier: 4,
        cells: [
          ['dha', 'avagraha'], ['dhati', 'dha'], ['avagraha', 'dhati'], ['dha', 'avagraha'],
          ['dhati', 'dha'], ['gina', 'dhati'], ['dhage', 'tinna'], ['kina', 'tinna'],
          ['ta', 'avagraha'], ['tati', 'ta'], ['avagraha', 'tati'], ['ta', 'avagraha'],
          ['dhati', 'dha'], ['gina', 'dhati'], ['dhage', 'dhinna'], ['gina', 'dhinna'],
        ],
      },
      {
        id: 'guru-k7-p6',
        role: 'palta',
        title: 'Palta 6 — TinNaKinNa Closing Flourish (p. 63)',
        layaMultiplier: 4,
        cells: [
          ['dha', 'avagraha'], ['avagraha', 'dhati'], ['dha', 'gina'], ['tinna', 'kina'],
          ['dhati', 'dhage'], ['tinna', 'kina'], ['dhati', 'dhage'], ['tinna', 'kina'],
          ['ta', 'avagraha'], ['avagraha', 'tati'], ['ta', 'kina'], ['tinna', 'kina'],
          ['dhati', 'dhage'], ['dhinna', 'gina'], ['dhati', 'dhage'], ['dhinna', 'gina'],
        ],
      },
    ],
    tihaiSection: {
      id: 'guru-k7-chakradar',
      role: 'tihai',
      title: 'Chakradar Tihai (p. 63 — 11m × 3 → Sam)',
      layaMultiplier: 4,
      cells: [
        ['dha', 'avagraha'], ['avagraha', 'dhati'], ['dha', 'gina'], ['dhati', 'dhage'], ['tinna', 'kina'],
        ['dha', 'avagraha'], ['tinna', 'kina'], ['dha', 'avagraha'], ['tinna', 'kina'], ['dha'], ['avagraha'],
        ['dha', 'avagraha'], ['avagraha', 'dhati'], ['dha', 'gina'], ['dhati', 'dhage'], ['tinna', 'kina'],
        ['dha', 'avagraha'], ['tinna', 'kina'], ['dha', 'avagraha'], ['tinna', 'kina'], ['dha'], ['avagraha'],
        ['dha', 'avagraha'], ['avagraha', 'dhati'], ['dha', 'gina'], ['dhati', 'dhage'], ['tinna', 'kina'],
        ['dha', 'avagraha'], ['tinna', 'kina'], ['dha', 'avagraha'], ['dhati', 'dhage'], ['tinna', 'kina'],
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
      en: '8-matra Bhajan Theka, 3 energetic Laggi variations, and devotional Tihai from Notebook p. 16.',
      kn: 'ಪುಟ ೧೬ರ ಭಜನ್ ಠೇಕಾ, ೩ ವೇಗದ ಲಗ್ಗಿ ವಿನ್ಯಾಸಗಳು ಮತ್ತು ಮುಕ್ತಾಯದ ತಿಹಾಯಿ.',
      hi: 'पृष्ठ १६ का ८-मात्रा भजन ठेका, ३ द्रुत लग्गी प्रकार एवं तिहाई।',
    },
    kaydaSection: {
      id: 'guru-bhajan-base',
      role: 'kayda',
      title: 'Bhajan Theka (ಧಿನ್ S ನಾ ಧಿನ್ ಧಿನ್ ನಾ S)',
      layaMultiplier: 2,
      cells: [
        ['dhin', 'avagraha'], ['na', 'dhin'], ['dhin'], ['na', 'avagraha'],
        ['dhin', 'avagraha'], ['na', 'tin'], ['tin'], ['na', 'avagraha'],
      ],
    },
    paltas: [
      {
        id: 'guru-bhajan-laggi1',
        role: 'palta',
        title: 'Laggi 1 — DhaTin NaNa TaTin NaNa | DhiTin NaNa TiTin NaNa (p. 16)',
        layaMultiplier: 2,
        cells: [
          ['dhati', 'tin'], ['na', 'na'], ['ta', 'tin'], ['na', 'na'],
          ['dhi', 'tin'], ['na', 'na'], ['ti', 'tin'], ['na', 'na'],
        ],
      },
      {
        id: 'guru-bhajan-laggi2',
        role: 'palta',
        title: 'Laggi 2 — DhaTin NaNa DhaTin Answer (p. 16)',
        layaMultiplier: 2,
        cells: [
          ['dhati', 'tin'], ['na', 'na'], ['ta', 'tin'], ['na', 'na'],
          ['dhi', 'tin'], ['na', 'na'], ['dhati', 'tin'], ['na', 'na'],
        ],
      },
      {
        id: 'guru-bhajan-laggi3',
        role: 'palta',
        title: 'Bhajan Theka Var 1 — Double Dhin Fill (p. 16)',
        layaMultiplier: 2,
        cells: [
          ['dhin', 'dhin'], ['na', 'dhin'], ['dhin'], ['na', 'avagraha'],
          ['dhin', 'dhin'], ['na', 'tin'], ['tin'], ['na', 'avagraha'],
        ],
      },
    ],
    tihaiSection: {
      id: 'guru-bhajan-tihai',
      role: 'tihai',
      title: 'Bhajan Tihai (p. 16 — [Din S S Dha TiRaKiTa] × 3 → Sam)',
      layaMultiplier: 2,
      cells: [
        ['din'], ['avagraha'], ['avagraha'], ['dha'], ['tirakita'], ['avagraha'],
        ['din'], ['avagraha'], ['avagraha'], ['dha'], ['tirakita'], ['avagraha'],
        ['din'], ['avagraha'], ['avagraha'], ['dha'],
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
        ['kat', 'tita'], ['gheghe', 'tita'], ['kat', 'tita'], ['gheghe', 'tita'],
        ['dha', 'tirakitataka'], ['ta', 'tirakitataka'], ['kat', 'tita'], ['gheghe', 'tita'],
        ['kat', 'tirakita'], ['dha', 'tirakita'], ['gadigana', 'kat'], ['gadigana', 'dha'],
        ['dha', 'tirakitataka'], ['ta', 'tirakitataka'], ['dhati', 'dhage'], ['tinna', 'kina'],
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
