import type { ComposedKaydaPreset } from './prakarsAndRepertoire';

/**
 * V6 Foundational & 6-Gharana Bandish Presets:
 * - 6 Foundational Teentaal Kaydas (Delhi, Farrukhabad, Lucknow, Punjab Gharana)
 * - 1 Jhaptaal Foundation Kayda (10 matras)
 * - 1 Rupak Foundation Kayda (7 matras)
 * - 1 Dadra Laggi & Ladi Suite (6 matras)
 *
 * Every Theme & Palta matches its Taal's exact matra count, and every Closing Tihai
 * resolves crisply onto Sam (`['dha']`).
 */
export const V6_FOUNDATION_AND_GHARANA_PRESETS: ComposedKaydaPreset[] = [
  // 1. Classic First Kayda: Dha Dha TeTe | Dha Dha TuNa (Delhi Foundation)
  {
    id: 'preset-delhi-dhadhatete-teentaal',
    taalId: 'teentaal',
    type: 'kayda',
    gharana: 'Delhi',
    syllabusLevel: 'foundation',
    defaultBpm: 76,
    titles: {
      en: 'Foundation Kayda 1 — Dha Dha TeTe · Dha Dha TuNa',
      kn: 'ಮೂಲ ಕಾಯ್ದಾ ೧ — ಧಾ ಧಾ ತೇಟೆ · ಧಾ ಧಾ ತುನಾ',
      hi: 'मूल कायदा १ — धा धा तेटे · धा धा तुना',
    },
    descriptions: {
      en: 'The universal first Teentaal Kayda taught across India. Builds crisp TeTe syahi clarity and balanced Bhari–Khali hand symmetry.',
      kn: 'ತಬಲಾ ಅಭ್ಯಾಸದ ಪ್ರಥಮ ಮತ್ತು ಅತ್ಯಂತ ಮುಖ್ಯವಾದ ತೀನ್‌ತಾಲ್ ಕಾಯ್ದಾ. ತೇಟೆ ಸ್ಪಷ್ಟತೆ ಮತ್ತು ಭರಿ-ಖಾಲಿ ಸಮತೋಲನಕ್ಕೆ ಉತ್ತಮ.',
      hi: 'तबला शिक्षा का प्रथम व सर्वाधिक प्रसिद्ध तीनताल कायदा। तेटे निकास और भरी-खाली संतुलन के लिए श्रेष्ठ।',
    },
    kaydaSection: {
      id: 'f1-theme',
      role: 'kayda',
      title: 'Kayda Theme (Mukh)',
      layaMultiplier: 1,
      cells: [
        ['dha'], ['dha'], ['ti'], ['te'],
        ['dha'], ['dha'], ['tun'], ['na'],
        ['ta'], ['ta'], ['ti'], ['te'],
        ['dha'], ['dha'], ['dhin'], ['na'],
      ],
    },
    paltas: [
      {
        id: 'f1-p1',
        role: 'palta',
        title: 'Palta 1 — Triple Dha Dha TeTe Opening',
        layaMultiplier: 2,
        cells: [
          ['dha', 'dha'], ['ti', 'te'], ['dha', 'dha'], ['ti', 'te'],
          ['dha', 'dha'], ['ti', 'te'], ['dha', 'dha'], ['tun', 'na'],
          ['ta', 'ta'], ['ti', 'te'], ['ta', 'ta'], ['ti', 'te'],
          ['dha', 'dha'], ['ti', 'te'], ['dha', 'dha'], ['dhin', 'na'],
        ],
      },
      {
        id: 'f1-p2',
        role: 'palta',
        title: 'Palta 2 — Extended TeTe Roll',
        layaMultiplier: 2,
        cells: [
          ['dha', 'dha'], ['ti', 'te'], ['ti', 'te'], ['ti', 'te'],
          ['dha', 'dha'], ['ti', 'te'], ['dha', 'dha'], ['tun', 'na'],
          ['ta', 'ta'], ['ti', 'te'], ['ti', 'te'], ['ti', 'te'],
          ['dha', 'dha'], ['ti', 'te'], ['dha', 'dha'], ['dhin', 'na'],
        ],
      },
      {
        id: 'f1-p3',
        role: 'palta',
        title: 'Palta 3 — Dha TeTe Mirror Cadence',
        layaMultiplier: 2,
        cells: [
          ['dha', 'ti'], ['te', 'dha'], ['ti', 'te'], ['dha', 'dha'],
          ['dha', 'dha'], ['ti', 'te'], ['dha', 'dha'], ['tun', 'na'],
          ['ta', 'ti'], ['te', 'ta'], ['ti', 'te'], ['ta', 'ta'],
          ['dha', 'dha'], ['ti', 'te'], ['dha', 'dha'], ['dhin', 'na'],
        ],
      },
      {
        id: 'f1-p4',
        role: 'palta',
        title: 'Palta 4 — TuNa–TeTe Call & Response',
        layaMultiplier: 2,
        cells: [
          ['dha', 'dha'], ['tun', 'na'], ['dha', 'dha'], ['ti', 'te'],
          ['dha', 'dha'], ['ti', 'te'], ['dha', 'dha'], ['tun', 'na'],
          ['ta', 'ta'], ['tun', 'na'], ['ta', 'ta'], ['ti', 'te'],
          ['dha', 'dha'], ['ti', 'te'], ['dha', 'dha'], ['dhin', 'na'],
        ],
      },
      {
        id: 'f1-p5',
        role: 'palta',
        title: 'Palta 5 — Syncopated Avagraha Pause',
        layaMultiplier: 2,
        cells: [
          ['dha', 'avagraha'], ['dha', 'ti'], ['te', 'dha'], ['dha', 'ti'],
          ['te', 'dha'], ['dha', 'ti'], ['dha', 'dha'], ['tun', 'na'],
          ['ta', 'avagraha'], ['ta', 'ti'], ['te', 'ta'], ['ta', 'ti'],
          ['te', 'dha'], ['dha', 'ti'], ['dha', 'dha'], ['dhin', 'na'],
        ],
      },
      {
        id: 'f1-p6',
        role: 'palta',
        title: 'Palta 6 — Dugun Bal (Double-Time Flow)',
        layaMultiplier: 2,
        cells: [
          ['dha', 'dha'], ['ti', 'te'], ['dha', 'dha'], ['tun', 'na'],
          ['ta', 'ta'], ['ti', 'te'], ['dha', 'dha'], ['dhin', 'na'],
          ['ta', 'ta'], ['ti', 'te'], ['ta', 'ta'], ['tun', 'na'],
          ['dha', 'dha'], ['ti', 'te'], ['dha', 'dha'], ['dhin', 'na'],
        ],
      },
    ],
    tihaiSection: {
      id: 'f1-tihai',
      role: 'tihai',
      title: 'Closing Tihai (Damdar → Sam)',
      layaMultiplier: 2,
      cells: [
        ['dha', 'dha'], ['ti', 'te'], ['dha', 'dha'], ['tun', 'na'],
        ['dha', 'avagraha'], ['avagraha', 'dha'], ['dha', 'ti'], ['te', 'dha'],
        ['dha', 'tun'], ['na', 'dha'], ['avagraha', 'avagraha'], ['dha', 'dha'],
        ['ti', 'te'], ['dha', 'dha'], ['tun', 'na'], ['dha', 'avagraha'],
        ['dha'],
      ],
    },
  },

  // 2. Classic DhaGe TeTe Kayda (Delhi Foundation)
  {
    id: 'preset-delhi-dhagetete-teentaal',
    taalId: 'teentaal',
    type: 'kayda',
    gharana: 'Delhi',
    syllabusLevel: 'foundation',
    defaultBpm: 80,
    titles: {
      en: 'Foundation Kayda 2 — DhaGe TeTe DhaGe TeTe',
      kn: 'ಮೂಲ ಕಾಯ್ದಾ ೨ — ಧಾಗೆ ತೇಟೆ ಧಾಗೆ ತೇಟೆ',
      hi: 'मूल कायदा २ — धागे तेटे धागे तेटे',
    },
    descriptions: {
      en: 'Essential Bayan–Dayan coordination Kayda linking open Ge with crisp closed TeTe.',
      kn: 'ಬಾಯಾ (ಗೆ) ಮತ್ತು ದಾಯಾ (ತೇಟೆ) ಸಮನ್ವಯವನ್ನು ಬಲಪಡಿಸುವ ಮೂಲ ದೆಹಲಿ ಕಾಯ್ದಾ.',
      hi: 'बायाँ (गे) और दायाँ (तेटे) के संतुलन को साधने वाला मूल दिल्ली कायदा।',
    },
    kaydaSection: {
      id: 'f2-theme',
      role: 'kayda',
      title: 'Kayda Theme (Mukh)',
      layaMultiplier: 2,
      cells: [
        ['dhage', 'tete'], ['dhage', 'tete'], ['dhage', 'tete'], ['dhage', 'tunna'],
        ['take', 'tete'], ['take', 'tete'], ['dhage', 'tete'], ['dhage', 'dhinna'],
        ['dhage', 'tete'], ['dhage', 'tete'], ['dhage', 'tete'], ['dhage', 'tunna'],
        ['take', 'tete'], ['take', 'tete'], ['dhage', 'tete'], ['dhage', 'dhinna'],
      ],
    },
    paltas: [
      {
        id: 'f2-p1',
        role: 'palta',
        title: 'Palta 1 — Triple DhaGe TeTe Drive',
        layaMultiplier: 2,
        cells: [
          ['dhage', 'tete'], ['dhage', 'tete'], ['dhage', 'tete'], ['dhage', 'tete'],
          ['dhage', 'tete'], ['dhage', 'tete'], ['dhage', 'tete'], ['dhage', 'tunna'],
          ['take', 'tete'], ['take', 'tete'], ['take', 'tete'], ['take', 'tete'],
          ['dhage', 'tete'], ['dhage', 'tete'], ['dhage', 'tete'], ['dhage', 'dhinna'],
        ],
      },
      {
        id: 'f2-p2',
        role: 'palta',
        title: 'Palta 2 — Double TeTe Emphasis',
        layaMultiplier: 2,
        cells: [
          ['dhage', 'tete'], ['tete', 'tete'], ['dhage', 'tete'], ['tete', 'tete'],
          ['dhage', 'tete'], ['dhage', 'tete'], ['dhage', 'tete'], ['dhage', 'tunna'],
          ['take', 'tete'], ['tete', 'tete'], ['take', 'tete'], ['tete', 'tete'],
          ['dhage', 'tete'], ['dhage', 'tete'], ['dhage', 'tete'], ['dhage', 'dhinna'],
        ],
      },
      {
        id: 'f2-p3',
        role: 'palta',
        title: 'Palta 3 — DhaGe DhaGe Bayan Pulse',
        layaMultiplier: 2,
        cells: [
          ['dhage', 'dhage'], ['tete', 'dhage'], ['dhage', 'dhage'], ['tete', 'dhage'],
          ['dhage', 'tete'], ['dhage', 'tete'], ['dhage', 'tete'], ['dhage', 'tunna'],
          ['take', 'take'], ['tete', 'take'], ['take', 'take'], ['tete', 'take'],
          ['dhage', 'tete'], ['dhage', 'tete'], ['dhage', 'tete'], ['dhage', 'dhinna'],
        ],
      },
      {
        id: 'f2-p4',
        role: 'palta',
        title: 'Palta 4 — Inverted TuNa Lead',
        layaMultiplier: 2,
        cells: [
          ['dhage', 'tunna'], ['dhage', 'tete'], ['dhage', 'tunna'], ['dhage', 'tete'],
          ['dhage', 'tete'], ['dhage', 'tete'], ['dhage', 'tete'], ['dhage', 'tunna'],
          ['take', 'tunna'], ['take', 'tete'], ['take', 'tunna'], ['take', 'tete'],
          ['dhage', 'tete'], ['dhage', 'tete'], ['dhage', 'tete'], ['dhage', 'dhinna'],
        ],
      },
      {
        id: 'f2-p5',
        role: 'palta',
        title: 'Palta 5 — Tisra 3-Beat Grouping',
        layaMultiplier: 2,
        cells: [
          ['dhage', 'tete'], ['dhage', 'avagraha'], ['dhage', 'tete'], ['dhage', 'avagraha'],
          ['dhage', 'tete'], ['dhage', 'tete'], ['dhage', 'tete'], ['dhage', 'tunna'],
          ['take', 'tete'], ['take', 'avagraha'], ['take', 'tete'], ['take', 'avagraha'],
          ['dhage', 'tete'], ['dhage', 'tete'], ['dhage', 'tete'], ['dhage', 'dhinna'],
        ],
      },
      {
        id: 'f2-p6',
        role: 'palta',
        title: 'Palta 6 — Bhari–Khali Alternation',
        layaMultiplier: 2,
        cells: [
          ['dhage', 'tete'], ['take', 'tete'], ['dhage', 'tete'], ['take', 'tete'],
          ['dhage', 'tete'], ['dhage', 'tete'], ['dhage', 'tete'], ['dhage', 'tunna'],
          ['take', 'tete'], ['dhage', 'tete'], ['take', 'tete'], ['dhage', 'tete'],
          ['dhage', 'tete'], ['dhage', 'tete'], ['dhage', 'tete'], ['dhage', 'dhinna'],
        ],
      },
    ],
    tihaiSection: {
      id: 'f2-tihai',
      role: 'tihai',
      title: 'Closing Tihai (Bedam → Sam)',
      layaMultiplier: 2,
      cells: [
        ['dhage', 'tete'], ['dhage', 'tunna'], ['dha', 'avagraha'], ['dhage', 'tete'],
        ['dhage', 'tunna'], ['dha', 'avagraha'], ['dhage', 'tete'], ['dhage', 'tunna'],
        ['dha', 'avagraha'], ['dhage', 'tete'], ['dhage', 'tete'], ['dhage', 'tunna'],
        ['dha', 'avagraha'], ['dhage', 'tete'], ['dhage', 'tunna'], ['dha', 'avagraha'],
        ['dha'],
      ],
    },
  },

  // 3. Beginner TiRaKiTa Foundation Kayda (Delhi)
  {
    id: 'preset-beginner-tirakita-teentaal',
    taalId: 'teentaal',
    type: 'kayda',
    gharana: 'Delhi',
    syllabusLevel: 'foundation',
    defaultBpm: 74,
    titles: {
      en: 'Foundation Kayda 3 — Dha Dha TiRaKiTa · Dha Dha TuNa',
      kn: 'ಮೂಲ ಕಾಯ್ದಾ ೩ — ಧಾ ಧಾ ತಿರಕಿಟ · ಧಾ ಧಾ ತುನಾ',
      hi: 'मूल कायदा ३ — धा धा तिरकिट · धा धा तुना',
    },
    descriptions: {
      en: 'The gateway Kayda for mastering crisp four-stroke Ti-Ra-Ki-Ta speed without losing steadiness.',
      kn: 'ತಿರಕಿಟ (ತಿ-ರ-ಕಿ-ಟ) ವೇಗ ಮತ್ತು ಸ್ಪಷ್ಟತೆಯನ್ನು ಬೆಳೆಸುವ ಅತ್ಯುತ್ತಮ ಆರಂಭಿಕ ಕಾಯ್ದಾ.',
      hi: 'स्पष्ट व वेगवान तिरकिट (ति-र-कि-ट) साधने के लिए आदर्श प्रारंभिक कायदा।',
    },
    kaydaSection: {
      id: 'f3-theme',
      role: 'kayda',
      title: 'Kayda Theme (Mukh)',
      layaMultiplier: 1,
      cells: [
        ['dha'], ['dha'], ['ti', 'ra'], ['ki', 'tta'],
        ['dha'], ['dha'], ['tun'], ['na'],
        ['ta'], ['ta'], ['ti', 'ra'], ['ki', 'tta'],
        ['dha'], ['dha'], ['dhin'], ['na'],
      ],
    },
    paltas: [
      {
        id: 'f3-p1',
        role: 'palta',
        title: 'Palta 1 — Repeated TiRaKiTa Phrase',
        layaMultiplier: 2,
        cells: [
          ['dha', 'dha'], ['tirakita', 'dha'], ['dha', 'dha'], ['tirakita', 'dha'],
          ['dha', 'dha'], ['tirakita', 'dha'], ['dha', 'dha'], ['tun', 'na'],
          ['ta', 'ta'], ['tirakita', 'ta'], ['ta', 'ta'], ['tirakita', 'ta'],
          ['dha', 'dha'], ['tirakita', 'dha'], ['dha', 'dha'], ['dhin', 'na'],
        ],
      },
      {
        id: 'f3-p2',
        role: 'palta',
        title: 'Palta 2 — Double TiRaKiTa Roll',
        layaMultiplier: 2,
        cells: [
          ['dha', 'dha'], ['tirakita', 'tirakita'], ['dha', 'dha'], ['tirakita', 'tirakita'],
          ['dha', 'dha'], ['tirakita', 'dha'], ['dha', 'dha'], ['tun', 'na'],
          ['ta', 'ta'], ['tirakita', 'tirakita'], ['ta', 'ta'], ['tirakita', 'tirakita'],
          ['dha', 'dha'], ['tirakita', 'dha'], ['dha', 'dha'], ['dhin', 'na'],
        ],
      },
      {
        id: 'f3-p3',
        role: 'palta',
        title: 'Palta 3 — TiRaKiTa Lead-In',
        layaMultiplier: 2,
        cells: [
          ['tirakita', 'dha'], ['dha', 'tirakita'], ['dha', 'dha'], ['tirakita', 'dha'],
          ['dha', 'dha'], ['tirakita', 'dha'], ['dha', 'dha'], ['tun', 'na'],
          ['tirakita', 'ta'], ['ta', 'tirakita'], ['ta', 'ta'], ['tirakita', 'ta'],
          ['dha', 'dha'], ['tirakita', 'dha'], ['dha', 'dha'], ['dhin', 'na'],
        ],
      },
      {
        id: 'f3-p4',
        role: 'palta',
        title: 'Palta 4 — TuNa–TiRaKiTa Contrast',
        layaMultiplier: 2,
        cells: [
          ['dha', 'dha'], ['tun', 'na'], ['tirakita', 'dha'], ['dha', 'tun'],
          ['dha', 'dha'], ['tirakita', 'dha'], ['dha', 'dha'], ['tun', 'na'],
          ['ta', 'ta'], ['tun', 'na'], ['tirakita', 'ta'], ['ta', 'tun'],
          ['dha', 'dha'], ['tirakita', 'dha'], ['dha', 'dha'], ['dhin', 'na'],
        ],
      },
      {
        id: 'f3-p5',
        role: 'palta',
        title: 'Palta 5 — Triple TiRaKiTa Cascade',
        layaMultiplier: 2,
        cells: [
          ['dha', 'tirakita'], ['tirakita', 'tirakita'], ['dha', 'dha'], ['tun', 'na'],
          ['dha', 'dha'], ['tirakita', 'dha'], ['dha', 'dha'], ['tun', 'na'],
          ['ta', 'tirakita'], ['tirakita', 'tirakita'], ['ta', 'ta'], ['tun', 'na'],
          ['dha', 'dha'], ['tirakita', 'dha'], ['dha', 'dha'], ['dhin', 'na'],
        ],
      },
      {
        id: 'f3-p6',
        role: 'palta',
        title: 'Palta 6 — Dugun Flow',
        layaMultiplier: 2,
        cells: [
          ['dha', 'dha'], ['ti', 'ra'], ['ki', 'tta'], ['dha', 'dha'],
          ['tun', 'na'], ['ta', 'ta'], ['ti', 'ra'], ['ki', 'tta'],
          ['ta', 'ta'], ['ti', 'ra'], ['ki', 'tta'], ['ta', 'ta'],
          ['dha', 'dha'], ['tirakita', 'dha'], ['dha', 'dha'], ['dhin', 'na'],
        ],
      },
    ],
    tihaiSection: {
      id: 'f3-tihai',
      role: 'tihai',
      title: 'Closing Tihai (TiRaKiTa Damdar → Sam)',
      layaMultiplier: 2,
      cells: [
        ['dha', 'dha'], ['tirakita', 'dha'], ['dha', 'tun'], ['na', 'dha'],
        ['avagraha', 'dha'], ['dha', 'tirakita'], ['dha', 'dha'], ['tun', 'na'],
        ['dha', 'avagraha'], ['dha', 'dha'], ['tirakita', 'dha'], ['dha', 'tun'],
        ['na', 'dha'], ['avagraha', 'dha'], ['tirakita', 'dha'], ['avagraha', 'avagraha'],
        ['dha'],
      ],
    },
  },

  // 4. Farrukhabad Foundation Kayda: Dha TiRaKiTa TaKa
  {
    id: 'preset-farrukhabad-tirakitataka-teentaal',
    taalId: 'teentaal',
    type: 'kayda',
    gharana: 'Farrukhabad',
    syllabusLevel: 'foundation',
    defaultBpm: 82,
    titles: {
      en: 'Farrukhabad Foundation — Dha TiRaKiTa TaKa · DhaGe Na Dhin Na',
      kn: 'ಫರುಖಾಬಾದ್ ಮೂಲ ಕಾಯ್ದಾ — ಧಾ ತಿರಕಿಟ ತಕ · ಧಾಗೆ ನ ಧಿನ್ ನಾ',
      hi: 'फ़र्रुख़ाबाद मूल कायदा — धा तिरकिट तक · धागे न धिन् ना',
    },
    descriptions: {
      en: 'Signature Farrukhabad Purab-ang foundation Kayda introducing crisp TiRaKiTa-TaKa clusters and resonant DhaGe swings.',
      kn: 'ಫರುಖಾಬಾದ್ ಘರಾಣೆಯ ಪ್ರಸಿದ್ಧ ತಿರಕಿಟ-ತಕ ಮತ್ತು ಧಾಗೆ ನ ಧಿನ್ ನಾ ಮೂಲ ಕಾಯ್ದಾ.',
      hi: 'फ़र्रुख़ाबाद घराने का प्रसिद्ध तिरकिट-तक व धागे न धिन् ना मूल कायदा।',
    },
    kaydaSection: {
      id: 'f4-theme',
      role: 'kayda',
      title: 'Kayda Theme (Mukh)',
      layaMultiplier: 2,
      cells: [
        ['dha', 'tirakita'], ['taka', 'dhage'], ['na', 'dhin'], ['na', 'gena'],
        ['dha', 'tirakita'], ['taka', 'take'], ['na', 'tin'], ['na', 'kena'],
        ['ta', 'tirakita'], ['taka', 'take'], ['na', 'tin'], ['na', 'kena'],
        ['dha', 'tirakita'], ['taka', 'dhage'], ['na', 'dhin'], ['na', 'gena'],
      ],
    },
    paltas: [
      {
        id: 'f4-p1',
        role: 'palta',
        title: 'Palta 1 — Extended TiRaKiTa-TaKa Opening',
        layaMultiplier: 2,
        cells: [
          ['dha', 'tirakita'], ['taka', 'dha'], ['tirakita', 'taka'], ['dhage', 'na'],
          ['dha', 'tirakita'], ['taka', 'take'], ['na', 'tin'], ['na', 'kena'],
          ['ta', 'tirakita'], ['taka', 'ta'], ['tirakita', 'taka'], ['take', 'na'],
          ['dha', 'tirakita'], ['taka', 'dhage'], ['na', 'dhin'], ['na', 'gena'],
        ],
      },
      {
        id: 'f4-p2',
        role: 'palta',
        title: 'Palta 2 — Double TaKa Bounce',
        layaMultiplier: 2,
        cells: [
          ['dha', 'tirakita'], ['taka', 'taka'], ['dhage', 'na'], ['dhin', 'na'],
          ['dha', 'tirakita'], ['taka', 'take'], ['na', 'tin'], ['na', 'kena'],
          ['ta', 'tirakita'], ['taka', 'taka'], ['take', 'na'], ['tin', 'na'],
          ['dha', 'tirakita'], ['taka', 'dhage'], ['na', 'dhin'], ['na', 'gena'],
        ],
      },
      {
        id: 'f4-p3',
        role: 'palta',
        title: 'Palta 3 — DhaGe Na Dhin Na Echo',
        layaMultiplier: 2,
        cells: [
          ['dhage', 'na'], ['dhin', 'na'], ['dhage', 'na'], ['dhin', 'na'],
          ['dha', 'tirakita'], ['taka', 'take'], ['na', 'tin'], ['na', 'kena'],
          ['take', 'na'], ['tin', 'na'], ['take', 'na'], ['tin', 'na'],
          ['dha', 'tirakita'], ['taka', 'dhage'], ['na', 'dhin'], ['na', 'gena'],
        ],
      },
      {
        id: 'f4-p4',
        role: 'palta',
        title: 'Palta 4 — Rapid TiRaKiTaTaKa Chain',
        layaMultiplier: 2,
        cells: [
          ['dha', 'tirakitataka'], ['dha', 'tirakitataka'], ['dhage', 'na'], ['dhin', 'na'],
          ['dha', 'tirakita'], ['taka', 'take'], ['na', 'tin'], ['na', 'kena'],
          ['ta', 'tirakitataka'], ['ta', 'tirakitataka'], ['take', 'na'], ['tin', 'na'],
          ['dha', 'tirakita'], ['taka', 'dhage'], ['na', 'dhin'], ['na', 'gena'],
        ],
      },
      {
        id: 'f4-p5',
        role: 'palta',
        title: 'Palta 5 — Syncopated Pause',
        layaMultiplier: 2,
        cells: [
          ['dha', 'avagraha'], ['tirakita', 'taka'], ['dhage', 'avagraha'], ['dhin', 'na'],
          ['dha', 'tirakita'], ['taka', 'take'], ['na', 'tin'], ['na', 'kena'],
          ['ta', 'avagraha'], ['tirakita', 'taka'], ['take', 'avagraha'], ['tin', 'na'],
          ['dha', 'tirakita'], ['taka', 'dhage'], ['na', 'dhin'], ['na', 'gena'],
        ],
      },
      {
        id: 'f4-p6',
        role: 'palta',
        title: 'Palta 6 — Bhari–Khali Weaving',
        layaMultiplier: 2,
        cells: [
          ['dha', 'tirakita'], ['taka', 'dhage'], ['ta', 'tirakita'], ['taka', 'take'],
          ['dha', 'tirakita'], ['taka', 'take'], ['na', 'tin'], ['na', 'kena'],
          ['ta', 'tirakita'], ['taka', 'take'], ['dha', 'tirakita'], ['taka', 'dhage'],
          ['dha', 'tirakita'], ['taka', 'dhage'], ['na', 'dhin'], ['na', 'gena'],
        ],
      },
    ],
    tihaiSection: {
      id: 'f4-tihai',
      role: 'tihai',
      title: 'Farrukhabad Closing Tihai (→ Sam)',
      layaMultiplier: 2,
      cells: [
        ['dha', 'tirakita'], ['taka', 'dhage'], ['na', 'dhin'], ['na', 'dha'],
        ['avagraha', 'avagraha'], ['dha', 'tirakita'], ['taka', 'dhage'], ['na', 'dhin'],
        ['na', 'dha'], ['avagraha', 'avagraha'], ['dha', 'tirakita'], ['taka', 'dhage'],
        ['na', 'dhin'], ['na', 'dha'], ['avagraha', 'avagraha'], ['dha', 'avagraha'],
        ['dha'],
      ],
    },
  },

  // 5. Lucknow Foundation Kayda: DhaGe TeTe TaGe TeTe
  {
    id: 'preset-lucknow-dhagetete-teentaal',
    taalId: 'teentaal',
    type: 'kayda',
    gharana: 'Lucknow',
    syllabusLevel: 'foundation',
    defaultBpm: 80,
    titles: {
      en: 'Lucknow Foundation — DhaGe TeTe TaGe TeTe · DhaGe Dhin Na GeNa',
      kn: 'ಲಕ್ನೋ ಮೂಲ ಕಾಯ್ದಾ — ಧಾಗೆ ತೇಟೆ ತಾಗೆ ತೇಟೆ · ಧಾಗೆ ಧಿನ್ ನಾ ಗೆನಾ',
      hi: 'लखनऊ मूल कायदा — धागे तेटे तागे तेटे · धागे धिन् ना गेना',
    },
    descriptions: {
      en: 'Graceful Lucknow Gharana foundation Kayda known for its melodic, dance-inspired Khuli–Band alternation.',
      kn: 'ಲಕ್ನೋ ಘರಾಣೆಯ ಸೊಗಸಾದ ಹಾಗೂ ನೃತ್ಯಾನುಕೂಲವಾದ ಮೂಲ ಕಾಯ್ದಾ.',
      hi: 'लखनऊ घराने का ललित, नृत्य-प्रेरित व मधुर मूल कायदा।',
    },
    kaydaSection: {
      id: 'f5-theme',
      role: 'kayda',
      title: 'Kayda Theme (Mukh)',
      layaMultiplier: 2,
      cells: [
        ['dhage', 'tete'], ['take', 'tete'], ['dhage', 'dhin'], ['na', 'gena'],
        ['dhage', 'tete'], ['take', 'tete'], ['take', 'tin'], ['na', 'kena'],
        ['take', 'tete'], ['take', 'tete'], ['take', 'tin'], ['na', 'kena'],
        ['dhage', 'tete'], ['take', 'tete'], ['dhage', 'dhin'], ['na', 'gena'],
      ],
    },
    paltas: [
      {
        id: 'f5-p1',
        role: 'palta',
        title: 'Palta 1 — Triple DhaGe–TaKe Swing',
        layaMultiplier: 2,
        cells: [
          ['dhage', 'tete'], ['take', 'tete'], ['dhage', 'tete'], ['take', 'tete'],
          ['dhage', 'tete'], ['take', 'tete'], ['take', 'tin'], ['na', 'kena'],
          ['take', 'tete'], ['take', 'tete'], ['take', 'tete'], ['take', 'tete'],
          ['dhage', 'tete'], ['take', 'tete'], ['dhage', 'dhin'], ['na', 'gena'],
        ],
      },
      {
        id: 'f5-p2',
        role: 'palta',
        title: 'Palta 2 — Graceful Dhin-Na GeNa Flow',
        layaMultiplier: 2,
        cells: [
          ['dhage', 'dhin'], ['na', 'gena'], ['dhage', 'dhin'], ['na', 'gena'],
          ['dhage', 'tete'], ['take', 'tete'], ['take', 'tin'], ['na', 'kena'],
          ['take', 'tin'], ['na', 'kena'], ['take', 'tin'], ['na', 'kena'],
          ['dhage', 'tete'], ['take', 'tete'], ['dhage', 'dhin'], ['na', 'gena'],
        ],
      },
      {
        id: 'f5-p3',
        role: 'palta',
        title: 'Palta 3 — Crisp TeTe Accent',
        layaMultiplier: 2,
        cells: [
          ['dhage', 'tete'], ['tete', 'dhage'], ['take', 'tete'], ['tete', 'take'],
          ['dhage', 'tete'], ['take', 'tete'], ['take', 'tin'], ['na', 'kena'],
          ['take', 'tete'], ['tete', 'take'], ['take', 'tete'], ['tete', 'take'],
          ['dhage', 'tete'], ['take', 'tete'], ['dhage', 'dhin'], ['na', 'gena'],
        ],
      },
      {
        id: 'f5-p4',
        role: 'palta',
        title: 'Palta 4 — Syncopated Kathak Lilt',
        layaMultiplier: 2,
        cells: [
          ['dhage', 'avagraha'], ['tete', 'dhage'], ['dhin', 'na'], ['gena', 'dhage'],
          ['dhage', 'tete'], ['take', 'tete'], ['take', 'tin'], ['na', 'kena'],
          ['take', 'avagraha'], ['tete', 'take'], ['tin', 'na'], ['kena', 'take'],
          ['dhage', 'tete'], ['take', 'tete'], ['dhage', 'dhin'], ['na', 'gena'],
        ],
      },
      {
        id: 'f5-p5',
        role: 'palta',
        title: 'Palta 5 — GeNa–KeNa Dialogue',
        layaMultiplier: 2,
        cells: [
          ['dhage', 'tete'], ['na', 'gena'], ['take', 'tete'], ['na', 'kena'],
          ['dhage', 'tete'], ['take', 'tete'], ['take', 'tin'], ['na', 'kena'],
          ['take', 'tete'], ['na', 'kena'], ['dhage', 'tete'], ['na', 'gena'],
          ['dhage', 'tete'], ['take', 'tete'], ['dhage', 'dhin'], ['na', 'gena'],
        ],
      },
      {
        id: 'f5-p6',
        role: 'palta',
        title: 'Palta 6 — Flowing Dugun Cadence',
        layaMultiplier: 2,
        cells: [
          ['dhage', 'tete'], ['dhage', 'dhin'], ['na', 'gena'], ['dhage', 'tete'],
          ['take', 'tete'], ['take', 'tin'], ['na', 'kena'], ['take', 'tete'],
          ['take', 'tete'], ['take', 'tin'], ['na', 'kena'], ['take', 'tete'],
          ['dhage', 'tete'], ['take', 'tete'], ['dhage', 'dhin'], ['na', 'gena'],
        ],
      },
    ],
    tihaiSection: {
      id: 'f5-tihai',
      role: 'tihai',
      title: 'Lucknow Closing Tihai (→ Sam)',
      layaMultiplier: 2,
      cells: [
        ['dhage', 'tete'], ['dhage', 'dhin'], ['na', 'gena'], ['dha', 'avagraha'],
        ['avagraha', 'dhage'], ['tete', 'dhage'], ['dhin', 'na'], ['gena', 'dha'],
        ['avagraha', 'avagraha'], ['dhage', 'tete'], ['dhage', 'dhin'], ['na', 'gena'],
        ['dha', 'avagraha'], ['dhage', 'dhin'], ['na', 'gena'], ['dha', 'avagraha'],
        ['dha'],
      ],
    },
  },

  // 6. Punjab Gharana Foundation Kayda (First Punjab Gharana Piece!)
  {
    id: 'preset-punjab-dhagena-teentaal',
    taalId: 'teentaal',
    type: 'kayda',
    gharana: 'Punjab',
    syllabusLevel: 'foundation',
    defaultBpm: 84,
    titles: {
      en: 'Punjab Gharana Foundation — Dha Ge Na Dha TiRaKiTa · Dhin Na GeNa',
      kn: 'ಪಂಜಾಬ್ ಘರಾಣೆ ಮೂಲ ಕಾಯ್ದಾ — ಧಾ ಗೆ ನಾ ಧಾ ತಿರಕಿಟ · ಧಿನ್ ನಾ ಗೆನಾ',
      hi: 'पंजाब घराना मूल कायदा — धा गे ना धा तिरकिट · धिन् ना गेना',
    },
    descriptions: {
      en: 'Bold, weighty Punjab Gharana foundation Kayda featuring resonant Bayan Dha-Ge-Na arcs and crisp TiRaKiTa–DhaGe rebounds.',
      kn: 'ಪಂಜಾಬ್ ಘರಾಣೆಯ ಗಂಭೀರ ಬಾಯಾ ನಾದ ಮತ್ತು ತಿರಕಿಟ ಛಂದಸ್ಸಿನ ಮೂಲ ಕಾಯ್ದಾ.',
      hi: 'पंजाब घराने का गंभीर बायाँ नाद और ओजस्वी तिरकिट छंद वाला मूल कायदा।',
    },
    kaydaSection: {
      id: 'f6-theme',
      role: 'kayda',
      title: 'Kayda Theme (Mukh)',
      layaMultiplier: 2,
      cells: [
        ['dha', 'ge'], ['na', 'dha'], ['tirakita', 'dhin'], ['na', 'gena'],
        ['dha', 'ge'], ['na', 'dha'], ['tirakita', 'tin'], ['na', 'kena'],
        ['ta', 'ke'], ['na', 'ta'], ['tirakita', 'tin'], ['na', 'kena'],
        ['dha', 'ge'], ['na', 'dha'], ['tirakita', 'dhin'], ['na', 'gena'],
      ],
    },
    paltas: [
      {
        id: 'f6-p1',
        role: 'palta',
        title: 'Palta 1 — Triple Dha-Ge-Na Dha Weight',
        layaMultiplier: 2,
        cells: [
          ['dha', 'ge'], ['na', 'dha'], ['dha', 'ge'], ['na', 'dha'],
          ['dha', 'ge'], ['na', 'dha'], ['tirakita', 'tin'], ['na', 'kena'],
          ['ta', 'ke'], ['na', 'ta'], ['ta', 'ke'], ['na', 'ta'],
          ['dha', 'ge'], ['na', 'dha'], ['tirakita', 'dhin'], ['na', 'gena'],
        ],
      },
      {
        id: 'f6-p2',
        role: 'palta',
        title: 'Palta 2 — Double TiRaKiTa Power',
        layaMultiplier: 2,
        cells: [
          ['dha', 'ge'], ['tirakita', 'tirakita'], ['dha', 'ge'], ['na', 'dha'],
          ['dha', 'ge'], ['na', 'dha'], ['tirakita', 'tin'], ['na', 'kena'],
          ['ta', 'ke'], ['tirakita', 'tirakita'], ['ta', 'ke'], ['na', 'ta'],
          ['dha', 'ge'], ['na', 'dha'], ['tirakita', 'dhin'], ['na', 'gena'],
        ],
      },
      {
        id: 'f6-p3',
        role: 'palta',
        title: 'Palta 3 — Punjab Dha-Dha-Ge Syncopation',
        layaMultiplier: 2,
        cells: [
          ['dha', 'avagraha'], ['ge', 'na'], ['dha', 'tirakita'], ['dhin', 'na'],
          ['dha', 'ge'], ['na', 'dha'], ['tirakita', 'tin'], ['na', 'kena'],
          ['ta', 'avagraha'], ['ke', 'na'], ['ta', 'tirakita'], ['tin', 'na'],
          ['dha', 'ge'], ['na', 'dha'], ['tirakita', 'dhin'], ['na', 'gena'],
        ],
      },
      {
        id: 'f6-p4',
        role: 'palta',
        title: 'Palta 4 — Kda-Dha Pakhawaj Accent',
        layaMultiplier: 2,
        cells: [
          ['kda', 'dha'], ['ge', 'na'], ['kda', 'dha'], ['tirakita', 'dhin'],
          ['dha', 'ge'], ['na', 'dha'], ['tirakita', 'tin'], ['na', 'kena'],
          ['kda', 'ta'], ['ke', 'na'], ['kda', 'ta'], ['tirakita', 'tin'],
          ['dha', 'ge'], ['na', 'dha'], ['tirakita', 'dhin'], ['na', 'gena'],
        ],
      },
      {
        id: 'f6-p5',
        role: 'palta',
        title: 'Palta 5 — Dhin-Na GeNa Roll',
        layaMultiplier: 2,
        cells: [
          ['dhin', 'na'], ['gena', 'dha'], ['dhin', 'na'], ['gena', 'dha'],
          ['dha', 'ge'], ['na', 'dha'], ['tirakita', 'tin'], ['na', 'kena'],
          ['tin', 'na'], ['kena', 'ta'], ['tin', 'na'], ['kena', 'ta'],
          ['dha', 'ge'], ['na', 'dha'], ['tirakita', 'dhin'], ['na', 'gena'],
        ],
      },
      {
        id: 'f6-p6',
        role: 'palta',
        title: 'Palta 6 — Open-Hand Punjab Finale',
        layaMultiplier: 2,
        cells: [
          ['dha', 'ge'], ['na', 'dhin'], ['na', 'gena'], ['tirakita', 'dha'],
          ['dha', 'ge'], ['na', 'dha'], ['tirakita', 'tin'], ['na', 'kena'],
          ['ta', 'ke'], ['na', 'tin'], ['na', 'kena'], ['tirakita', 'ta'],
          ['dha', 'ge'], ['na', 'dha'], ['tirakita', 'dhin'], ['na', 'gena'],
        ],
      },
    ],
    tihaiSection: {
      id: 'f6-tihai',
      role: 'tihai',
      title: 'Punjab Closing Tihai (→ Sam)',
      layaMultiplier: 2,
      cells: [
        ['dha', 'ge'], ['na', 'dha'], ['tirakita', 'dhin'], ['na', 'dha'],
        ['avagraha', 'dha'], ['ge', 'na'], ['dha', 'tirakita'], ['dhin', 'na'],
        ['dha', 'avagraha'], ['dha', 'ge'], ['na', 'dha'], ['tirakita', 'dhin'],
        ['na', 'dha'], ['avagraha', 'kda'], ['dha', 'tirakita'], ['dha', 'avagraha'],
        ['dha'],
      ],
    },
  },

  // 7. Jhaptaal Foundation Kayda (10 matras: 2-3-2-3)
  {
    id: 'preset-delhi-jhaptaal-foundation',
    taalId: 'jhaptaal',
    type: 'kayda',
    gharana: 'Delhi',
    syllabusLevel: 'foundation',
    defaultBpm: 82,
    titles: {
      en: 'Jhaptaal Foundation Kayda — Dha TeTe · DhaGe Na Dhin Na',
      kn: 'ಝಪ್‌ತಾಲ್ ಮೂಲ ಕಾಯ್ದಾ — ಧಾ ತೇಟೆ · ಧಾಗೆ ನ ಧಿನ್ ನಾ',
      hi: 'झपताल मूल कायदा — धा तेटे · धागे न धिन् ना',
    },
    descriptions: {
      en: 'Beginner-friendly 10-matra Jhaptaal Kayda structured clearly along the 2-3-2-3 vibhag pulse.',
      kn: '೧೦ ಮಾತ್ರೆಯ ಝಪ್‌ತಾಲ್‌ನಲ್ಲಿ (೨-೩-೨-೩) ಸರಳ ಮತ್ತು ಸ್ಪಷ್ಟವಾದ ಮೂಲ ಕಾಯ್ದಾ.',
      hi: '१० मात्रा झपताल (२-३-२-३) के विभागों पर आधारित सरल मूल कायदा।',
    },
    kaydaSection: {
      id: 'f7-theme',
      role: 'kayda',
      title: 'Jhaptaal Kayda Theme (10m)',
      layaMultiplier: 2,
      cells: [
        ['dha', 'tete'], ['dhage', 'na'],
        ['dhin', 'na'], ['dhage', 'tete'], ['tun', 'na'],
        ['ta', 'tete'], ['take', 'na'],
        ['dhin', 'na'], ['dhage', 'tete'], ['dhin', 'na'],
      ],
    },
    paltas: [
      {
        id: 'f7-p1',
        role: 'palta',
        title: 'Palta 1 — Double Dha TeTe Start',
        layaMultiplier: 2,
        cells: [
          ['dha', 'tete'], ['dha', 'tete'],
          ['dhage', 'na'], ['dhin', 'na'], ['tun', 'na'],
          ['ta', 'tete'], ['ta', 'tete'],
          ['dhage', 'na'], ['dhin', 'na'], ['dhin', 'na'],
        ],
      },
      {
        id: 'f7-p2',
        role: 'palta',
        title: 'Palta 2 — Vibhag 2-3-2-3 Accent',
        layaMultiplier: 2,
        cells: [
          ['dha', 'tete'], ['dhage', 'tete'],
          ['dha', 'tete'], ['dhage', 'na'], ['tun', 'na'],
          ['ta', 'tete'], ['take', 'tete'],
          ['dha', 'tete'], ['dhage', 'na'], ['dhin', 'na'],
        ],
      },
      {
        id: 'f7-p3',
        role: 'palta',
        title: 'Palta 3 — TeTe Roll Expansion',
        layaMultiplier: 2,
        cells: [
          ['dha', 'tete'], ['tete', 'tete'],
          ['dhage', 'na'], ['dhin', 'na'], ['tun', 'na'],
          ['ta', 'tete'], ['tete', 'tete'],
          ['dhage', 'na'], ['dhin', 'na'], ['dhin', 'na'],
        ],
      },
      {
        id: 'f7-p4',
        role: 'palta',
        title: 'Palta 4 — Dhin-Na DhaGe Mirror',
        layaMultiplier: 2,
        cells: [
          ['dhin', 'na'], ['dhage', 'na'],
          ['dha', 'tete'], ['dhage', 'tete'], ['tun', 'na'],
          ['tin', 'na'], ['take', 'na'],
          ['dha', 'tete'], ['dhage', 'tete'], ['dhin', 'na'],
        ],
      },
      {
        id: 'f7-p5',
        role: 'palta',
        title: 'Palta 5 — Syncopated Khali Lift',
        layaMultiplier: 2,
        cells: [
          ['dha', 'avagraha'], ['tete', 'dhage'],
          ['na', 'dhin'], ['na', 'dhage'], ['tun', 'na'],
          ['ta', 'avagraha'], ['tete', 'take'],
          ['na', 'dhin'], ['na', 'dhage'], ['dhin', 'na'],
        ],
      },
      {
        id: 'f7-p6',
        role: 'palta',
        title: 'Palta 6 — Brisk Jhaptaal Flow',
        layaMultiplier: 2,
        cells: [
          ['dha', 'tete'], ['dhage', 'dhin'],
          ['na', 'dhage'], ['tete', 'dhage'], ['tun', 'na'],
          ['ta', 'tete'], ['take', 'tin'],
          ['na', 'dhage'], ['tete', 'dhage'], ['dhin', 'na'],
        ],
      },
    ],
    tihaiSection: {
      id: 'f7-tihai',
      role: 'tihai',
      title: 'Jhaptaal Closing Tihai (→ Sam)',
      layaMultiplier: 2,
      cells: [
        ['dha', 'tete'], ['dhage', 'na'], ['dhin', 'na'], ['dha', 'avagraha'],
        ['dha', 'tete'], ['dhage', 'na'], ['dhin', 'na'], ['dha', 'avagraha'],
        ['dha', 'tete'], ['dhage', 'na'],
        ['dha'],
      ],
    },
  },

  // 8. Rupak Foundation Kayda (7 matras: 3-2-2)
  {
    id: 'preset-delhi-rupak-foundation',
    taalId: 'rupak',
    type: 'kayda',
    gharana: 'Delhi',
    syllabusLevel: 'foundation',
    defaultBpm: 84,
    titles: {
      en: 'Rupak Foundation Kayda — Ta TeTe Na · DhaGe Na · Dhin Na',
      kn: 'ರೂಪಕ್ ಮೂಲ ಕಾಯ್ದಾ — ತಾ ತೇಟೆ ನಾ · ಧಾಗೆ ನಾ · ಧಿನ್ ನಾ',
      hi: 'रूपक मूल कायदा — ता तेटे ना · धागे ना · धिन् ना',
    },
    descriptions: {
      en: 'Accessible 7-matra Rupak Kayda starting gracefully on Khali Sam (Matra 1 = Ta) with 3-2-2 balance.',
      kn: '೭ ಮಾತ್ರೆಯ ರೂಪಕ್ ತಾಳದಲ್ಲಿ ಖಾಲಿ ಸಮ್ (ತಾ) ನಿಂದ ಆರಂಭವಾಗುವ ಮೂಲ ಕಾಯ್ದಾ.',
      hi: '७ मात्रा रूपक ताल में खाली सम (ता) से प्रारंभ होने वाला सरल मूल कायदा।',
    },
    kaydaSection: {
      id: 'f8-theme',
      role: 'kayda',
      title: 'Rupak Kayda Theme (7m)',
      layaMultiplier: 2,
      cells: [
        ['ta', 'tete'], ['take', 'na'], ['tin', 'na'],
        ['dhage', 'na'], ['dhin', 'na'],
        ['dhage', 'tete'], ['dhin', 'na'],
      ],
    },
    paltas: [
      {
        id: 'f8-p1',
        role: 'palta',
        title: 'Palta 1 — Double Ta TeTe Opening',
        layaMultiplier: 2,
        cells: [
          ['ta', 'tete'], ['ta', 'tete'], ['tin', 'na'],
          ['dhage', 'na'], ['dhin', 'na'],
          ['dhage', 'tete'], ['dhin', 'na'],
        ],
      },
      {
        id: 'f8-p2',
        role: 'palta',
        title: 'Palta 2 — 3-2-2 TeTe Emphasis',
        layaMultiplier: 2,
        cells: [
          ['ta', 'tete'], ['tete', 'tete'], ['tin', 'na'],
          ['dha', 'tete'], ['dhin', 'na'],
          ['dhage', 'tete'], ['dhin', 'na'],
        ],
      },
      {
        id: 'f8-p3',
        role: 'palta',
        title: 'Palta 3 — Khali–Bhari Echo',
        layaMultiplier: 2,
        cells: [
          ['tin', 'na'], ['take', 'na'], ['ta', 'tete'],
          ['dhin', 'na'], ['dhage', 'na'],
          ['dha', 'tete'], ['dhin', 'na'],
        ],
      },
      {
        id: 'f8-p4',
        role: 'palta',
        title: 'Palta 4 — DhaGe Na Bounce',
        layaMultiplier: 2,
        cells: [
          ['ta', 'tete'], ['take', 'na'], ['take', 'na'],
          ['dhage', 'na'], ['dhage', 'na'],
          ['dhage', 'tete'], ['dhin', 'na'],
        ],
      },
      {
        id: 'f8-p5',
        role: 'palta',
        title: 'Palta 5 — Syncopated Avagraha',
        layaMultiplier: 2,
        cells: [
          ['ta', 'avagraha'], ['tete', 'take'], ['tin', 'na'],
          ['dha', 'avagraha'], ['tete', 'dhage'],
          ['dhin', 'na'], ['dhage', 'na'],
        ],
      },
      {
        id: 'f8-p6',
        role: 'palta',
        title: 'Palta 6 — Flowing Rupak Cadence',
        layaMultiplier: 2,
        cells: [
          ['ta', 'tete'], ['tin', 'na'], ['take', 'tete'],
          ['dha', 'tete'], ['dhin', 'na'],
          ['dhage', 'tete'], ['dhin', 'na'],
        ],
      },
    ],
    tihaiSection: {
      id: 'f8-tihai',
      role: 'tihai',
      title: 'Rupak Closing Tihai (→ Sam)',
      layaMultiplier: 2,
      cells: [
        ['dhage', 'tete'], ['dhin', 'na'], ['dha', 'avagraha'],
        ['dhage', 'tete'], ['dhin', 'na'], ['dha', 'avagraha'],
        ['dhage', 'tete'],
        ['dha'],
      ],
    },
  },

  // 9. Dadra Laggi & Ladi Suite (6 matras: 3-3)
  {
    id: 'preset-dadra-laggi-suite',
    taalId: 'dadra',
    type: 'laggi',
    gharana: 'Lucknow',
    syllabusLevel: 'intermediate',
    defaultBpm: 112,
    titles: {
      en: 'Dadra Laggi & Ladi Suite (4 Variations + Tihai)',
      kn: 'ದಾದ್ರಾ ಲಗ್ಗಿ ಮತ್ತು ಲಡಿ ಮಾಲಿಕೆ (೪ ವಿನ್ಯಾಸಗಳು + ತಿಹಾಯಿ)',
      hi: 'दादरा लग्गी एवं लड़ी शृंखला (४ प्रकार + तिहाई)',
    },
    descriptions: {
      en: 'Sparkling 6-matra Dadra Laggi variations used to climax Thumri, Dadra, Ghazal & Bhajan recitals.',
      kn: 'ಠುಮ್ರಿ, ಗಜಲ್ ಮತ್ತು ಭಜನೆಗಳ ಅಂತ್ಯದಲ್ಲಿ ನುಡಿಸುವ ಆಕರ್ಷಕ ೬ ಮಾತ್ರೆಯ ದಾದ್ರಾ ಲಗ್ಗಿ ಮಾಲಿಕೆ.',
      hi: 'ठुमरी, दादरा, ग़ज़ल व भजन के चरम पर बजाई जाने वाली ६ मात्रा की दादरा लग्गी।',
    },
    kaydaSection: {
      id: 'f9-theme',
      role: 'kayda',
      title: 'Main Dadra Laggi (6m)',
      layaMultiplier: 2,
      cells: [
        ['dhage', 'ti'], ['na', 'dhin'], ['na', 'dhage'],
        ['take', 'ti'], ['na', 'dhin'], ['na', 'dhage'],
      ],
    },
    paltas: [
      {
        id: 'f9-p1',
        role: 'palta',
        title: 'Ladi 1 — DhaGe Na Dhin Na Bounce',
        layaMultiplier: 2,
        cells: [
          ['dhage', 'dhin'], ['na', 'dhage'], ['dhin', 'na'],
          ['take', 'tin'], ['na', 'dhage'], ['dhin', 'na'],
        ],
      },
      {
        id: 'f9-p2',
        role: 'palta',
        title: 'Ladi 2 — Crisp TiRaKiTa Lift',
        layaMultiplier: 2,
        cells: [
          ['dha', 'tirakita'], ['dhin', 'na'], ['dhage', 'na'],
          ['ta', 'tirakita'], ['dhin', 'na'], ['dhage', 'na'],
        ],
      },
      {
        id: 'f9-p3',
        role: 'palta',
        title: 'Ladi 3 — Kda Accent Swing',
        layaMultiplier: 2,
        cells: [
          ['kda', 'dhin'], ['na', 'dhage'], ['na', 'dhin'],
          ['kda', 'tin'], ['na', 'dhage'], ['na', 'dhin'],
        ],
      },
      {
        id: 'f9-p4',
        role: 'palta',
        title: 'Ladi 4 — Brisk DhaGe TeTe Finale',
        layaMultiplier: 2,
        cells: [
          ['dhage', 'tete'], ['dhage', 'dhin'], ['na', 'gena'],
          ['take', 'tete'], ['dhage', 'dhin'], ['na', 'gena'],
        ],
      },
    ],
    tihaiSection: {
      id: 'f9-tihai',
      role: 'tihai',
      title: 'Dadra Laggi Bedam Tihai (→ Sam)',
      layaMultiplier: 2,
      cells: [
        ['dhage', 'tete'], ['kda', 'dha'], ['dhage', 'tete'],
        ['kda', 'dha'], ['dhage', 'tete'], ['kda', 'dha'],
        ['dha'],
      ],
    },
  },
];
