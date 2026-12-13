import { ComposedKaydaPreset } from './prakarsAndRepertoire';

/**
 * Year-1 Prarambhik (Step-by-Step Slow Beginner) Kayda Syllabus:
 * - Drawn from traditional Gandharva Mahavidyalaya & Delhi/Ajrada starter pedagogy
 * - Uses only clean fundamental bols (Dha, Dhin, Dhi, Na, Ta, Tin, Te, Ge, Ka/Ke)
 * - Slow 48–60 BPM Barabar (1 bol per matra) before stepping up to 2× Dugun
 * - Every Kayda includes 6 simple, symmetrical Bhari/Khali Paltas + a clean Sam Tihai
 */
export const BEGINNER_PRARAMBHIK_KAYDAS: ComposedKaydaPreset[] = [
  // 1. TEENTAAL — STEP 0: ULTRA-SLOW 1-BOL-PER-BEAT PURE STROKES (48 BPM)
  {
    id: 'preset-prarambhik-teentaal-step0-open',
    taalId: 'teentaal',
    type: 'kayda',
    gharana: 'Delhi',
    syllabusLevel: 'foundation',
    defaultBpm: 48,
    titles: {
      en: 'Beginner #1 (Slow 48 BPM) — Pure Single Strokes: Dha Dhin Na Ta',
      kn: 'ಪ್ರಾರಂಭಿಕ #೧ (ನಿಧಾನ ೪೮ BPM) — ಸರಳ ಏಕ-ಬೋಲ್: ಧಾ ಧಿನ್ ನಾ ತಾ',
      hi: 'प्रारंभिक #१ (विलंबित ४८ BPM) — सरल एकल बोल: धा धिन् ना ता',
    },
    descriptions: {
      en: 'Absolute Step 1 in slow 1× Barabar: learn steady Dha, Dhin, Ta, and Tin resonance with 1 stroke per matra before combining double bols.',
      kn: 'ಅತ್ಯಂತ ಸರಳ ಪ್ರಾರಂಭಿಕ ಹಂತ (೧× ಬರಾಬರ್): ಪ್ರತಿ ಮಾತ್ರೆಗೆ ಒಂದೇ ಶುದ್ಧ ಬೋಲ್ ನುಡಿಸುತ್ತಾ ಕೈ ತೂಕ ಸಾಧಿಸಿ.',
      hi: 'बिलकुल शुरुआती स्तर (१× बराबर): प्रत्येक मात्रा में एक स्पष्ट बोल बजाते हुए हाथ का वज़न साधें।',
    },
    kaydaSection: {
      id: 'beg-t0-theme',
      role: 'kayda',
      title: 'Step 1 Theme — Pure Open & Muted Strokes (1× Slow)',
      layaMultiplier: 1,
      cells: [
        ['dha'], ['dhin'], ['dhin'], ['dha'],
        ['dha'], ['dhin'], ['na'], ['ta'],
        ['ta'], ['tin'], ['tin'], ['ta'],
        ['dha'], ['dhin'], ['na'], ['dha'],
      ],
    },
    paltas: [
      {
        id: 'beg-t0-p1',
        role: 'palta',
        title: 'Palta 1 — Repeat Opening Pair (Dha Dhin)',
        layaMultiplier: 1,
        cells: [
          ['dha'], ['dhin'], ['dha'], ['dhin'],
          ['dha'], ['dhin'], ['na'], ['ta'],
          ['ta'], ['tin'], ['ta'], ['tin'],
          ['dha'], ['dhin'], ['na'], ['dha'],
        ],
      },
      {
        id: 'beg-t0-p2',
        role: 'palta',
        title: 'Palta 2 — Double Dha Hold',
        layaMultiplier: 1,
        cells: [
          ['dha'], ['dha'], ['dhin'], ['dha'],
          ['dha'], ['dhin'], ['na'], ['ta'],
          ['ta'], ['ta'], ['tin'], ['ta'],
          ['dha'], ['dhin'], ['na'], ['dha'],
        ],
      },
      {
        id: 'beg-t0-p3',
        role: 'palta',
        title: 'Palta 3 — Crisp Rim Practice (Na / Tin)',
        layaMultiplier: 1,
        cells: [
          ['na'], ['ta'], ['dhin'], ['dha'],
          ['dha'], ['dhin'], ['na'], ['ta'],
          ['na'], ['ta'], ['tin'], ['ta'],
          ['dha'], ['dhin'], ['na'], ['dha'],
        ],
      },
      {
        id: 'beg-t0-p4',
        role: 'palta',
        title: 'Palta 4 — Steady Breath (Dha S Dhin)',
        layaMultiplier: 1,
        cells: [
          ['dha'], ['avagraha'], ['dhin'], ['dha'],
          ['dha'], ['dhin'], ['na'], ['ta'],
          ['ta'], ['avagraha'], ['tin'], ['ta'],
          ['dha'], ['dhin'], ['na'], ['dha'],
        ],
      },
      {
        id: 'beg-t0-p5',
        role: 'palta',
        title: 'Palta 5 — Alternating Dha & Na',
        layaMultiplier: 1,
        cells: [
          ['dha'], ['na'], ['dha'], ['na'],
          ['dha'], ['dhin'], ['na'], ['ta'],
          ['ta'], ['na'], ['ta'], ['na'],
          ['dha'], ['dhin'], ['na'], ['dha'],
        ],
      },
      {
        id: 'beg-t0-p6',
        role: 'palta',
        title: 'Palta 6 — Inverted Return to Sam',
        layaMultiplier: 1,
        cells: [
          ['dhin'], ['dha'], ['na'], ['dha'],
          ['dha'], ['dhin'], ['na'], ['ta'],
          ['tin'], ['ta'], ['na'], ['ta'],
          ['dha'], ['dhin'], ['na'], ['dha'],
        ],
      },
    ],
    tihaiSection: {
      id: 'beg-t0-tihai',
      role: 'tihai',
      title: 'Simple Sam Tihai — (Dha Dhin Na Dha S) × 3 → Sam',
      layaMultiplier: 1,
      cells: [
        ['dha'], ['dhin'], ['na'], ['dha'], ['avagraha'], ['avagraha'],
        ['dha'], ['dhin'], ['na'], ['dha'], ['avagraha'], ['avagraha'],
        ['dha'], ['dhin'], ['na'], ['dha'],
        ['dha'],
      ],
    },
  },

  // 2. TEENTAAL — PRARAMBHIK CLASSIC: DHA DHA TE TE | DHA DHA TI NA (54 BPM, 1×)
  {
    id: 'preset-prarambhik-teentaal-dhadhatete',
    taalId: 'teentaal',
    type: 'kayda',
    gharana: 'Delhi',
    syllabusLevel: 'foundation',
    defaultBpm: 54,
    titles: {
      en: 'Beginner #2 (Slow 54 BPM) — Prarambhik Dha Dha Te Te · Ti Na',
      kn: 'ಪ್ರಾರಂಭಿಕ #೨ (ನಿಧಾನ ೫೪ BPM) — ಧಾ ಧಾ ತೆ ತೆ · ಧಾ ಧಾ ತಿ ನಾ',
      hi: 'प्रारंभिक #२ (विलंबित ५४ BPM) — धा धा ते ते · धा धा ति ना',
    },
    descriptions: {
      en: 'Standard Year-1 Gandharva Prarambhik Teentaal Kayda at 1 bol per beat — trains index & middle finger Te-Te cleanly without rushing.',
      kn: 'ಗಂಧರ್ವ ಮಹಾವಿದ್ಯಾಲಯದ ಮೊದಲ ವರ್ಷದ ಸರಳ ಕಾಯ್ದಾ — ತೆ-ತೆ ಬೆರಳುಗಳ ಸ್ಪಷ್ಟತೆಗೆ ನಿಧಾನ ೧× ಗತಿ.',
      hi: 'प्रारंभिक प्रथम वर्ष का प्रसिद्ध कायदा — १ मात्रा में १ बोल द्वारा ते-ते की स्पष्टता का अभ्यास।',
    },
    kaydaSection: {
      id: 'beg-dtt-theme',
      role: 'kayda',
      title: 'Asal Kayda — Dha Dha Te Te | Dha Dha Ti Na (1× Barabar)',
      layaMultiplier: 1,
      cells: [
        ['dha'], ['dha'], ['te'], ['te'],
        ['dha'], ['dha'], ['ti'], ['na'],
        ['ta'], ['ta'], ['te'], ['te'],
        ['dha'], ['dha'], ['dhin'], ['na'],
      ],
    },
    paltas: [
      {
        id: 'beg-dtt-p1',
        role: 'palta',
        title: 'Palta 1 — Dohra (Doubled Dha Dha Te Te)',
        layaMultiplier: 1,
        cells: [
          ['dha'], ['dha'], ['te'], ['te'],
          ['dha'], ['dha'], ['te'], ['te'],
          ['ta'], ['ta'], ['te'], ['te'],
          ['dha'], ['dha'], ['dhin'], ['na'],
        ],
      },
      {
        id: 'beg-dtt-p2',
        role: 'palta',
        title: 'Palta 2 — Continuous Te-Te Finger Warmup',
        layaMultiplier: 1,
        cells: [
          ['te'], ['te'], ['te'], ['te'],
          ['dha'], ['dha'], ['ti'], ['na'],
          ['te'], ['te'], ['te'], ['te'],
          ['dha'], ['dha'], ['dhin'], ['na'],
        ],
      },
      {
        id: 'beg-dtt-p3',
        role: 'palta',
        title: 'Palta 3 — Alternating Dha Te | Dha Te',
        layaMultiplier: 1,
        cells: [
          ['dha'], ['te'], ['dha'], ['te'],
          ['dha'], ['dha'], ['ti'], ['na'],
          ['ta'], ['te'], ['ta'], ['te'],
          ['dha'], ['dha'], ['dhin'], ['na'],
        ],
      },
      {
        id: 'beg-dtt-p4',
        role: 'palta',
        title: 'Palta 4 — Inverted Te-Te Dha-Dha',
        layaMultiplier: 1,
        cells: [
          ['te'], ['te'], ['dha'], ['dha'],
          ['dha'], ['dha'], ['ti'], ['na'],
          ['te'], ['te'], ['ta'], ['ta'],
          ['dha'], ['dha'], ['dhin'], ['na'],
        ],
      },
      {
        id: 'beg-dtt-p5',
        role: 'palta',
        title: 'Palta 5 — Breath Pause (Dha S Te Te)',
        layaMultiplier: 1,
        cells: [
          ['dha'], ['avagraha'], ['te'], ['te'],
          ['dha'], ['dha'], ['ti'], ['na'],
          ['ta'], ['avagraha'], ['te'], ['te'],
          ['dha'], ['dha'], ['dhin'], ['na'],
        ],
      },
      {
        id: 'beg-dtt-p6',
        role: 'palta',
        title: 'Palta 6 — Gentle 2× Readiness Cadence',
        layaMultiplier: 1,
        cells: [
          ['dha'], ['te'], ['te'], ['dha'],
          ['dha'], ['dha'], ['ti'], ['na'],
          ['ta'], ['te'], ['te'], ['ta'],
          ['dha'], ['dha'], ['dhin'], ['na'],
        ],
      },
    ],
    tihaiSection: {
      id: 'beg-dtt-tihai',
      role: 'tihai',
      title: 'Beginner Tihai — [Dha Dha Te Te Dha] × 3 → Sam',
      layaMultiplier: 1,
      cells: [
        ['dha'], ['dha'], ['te'], ['te'], ['dha'], ['avagraha'],
        ['dha'], ['dha'], ['te'], ['te'], ['dha'], ['avagraha'],
        ['dha'], ['dha'], ['te'], ['te'],
        ['dha'],
      ],
    },
  },

  // 3. TEENTAAL — LEFT-RIGHT HAND BALANCE: DHA GE NA TIN (56 BPM, 1×)
  {
    id: 'preset-prarambhik-teentaal-dhagenatin',
    taalId: 'teentaal',
    type: 'kayda',
    gharana: 'Ajrada',
    syllabusLevel: 'foundation',
    defaultBpm: 56,
    titles: {
      en: 'Beginner #3 (Slow 56 BPM) — Left/Right Hand Flow: Dha Ge Na Tin',
      kn: 'ಪ್ರಾರಂಭಿಕ #೩ (ನಿಧಾನ ೫೬ BPM) — ಎಡ-ಬಲ ಕೈ ಸಮತೋಲನ: ಧಾ ಗೆ ನಾ ತಿನ್',
      hi: 'प्रारंभिक #३ (विलंबित ५६ BPM) — बायाँ-दायाँ संतुलन: धा गे ना तिन्',
    },
    descriptions: {
      en: 'Separates Bayan bass Ge vs closed Ka/Ke alongside rim Na/Tin so both hands coordinate cleanly at slow tempo.',
      kn: 'ಬಾಯನ್ ಗೆ/ಕೆ ಮತ್ತು ದಾಯನ್ ನಾ/ತಿನ್ ಕೈಗಳ ಹೊಂದಾಣಿಕೆಗಾಗಿ ನಿಧಾನ ೫೬ BPM ಸರಳ ಕಾಯ್ದಾ.',
      hi: 'बाएँ हाथ के गे/के व दाएँ हाथ के ना/तिन् का स्पष्ट समन्वय सिखाने वाला सरल कायदा।',
    },
    kaydaSection: {
      id: 'beg-dgn-theme',
      role: 'kayda',
      title: 'Simple Theme — Dha Ge Na Tin | Ta Ke Na Dhin',
      layaMultiplier: 1,
      cells: [
        ['dha'], ['ge'], ['na'], ['tin'],
        ['na'], ['ge'], ['dhin'], ['na'],
        ['ta'], ['ke'], ['na'], ['tin'],
        ['na'], ['ge'], ['dhin'], ['na'],
      ],
    },
    paltas: [
      {
        id: 'beg-dgn-p1',
        role: 'palta',
        title: 'Palta 1 — Repeat Dha Ge Na Ge',
        layaMultiplier: 1,
        cells: [
          ['dha'], ['ge'], ['na'], ['ge'],
          ['dha'], ['ge'], ['dhin'], ['na'],
          ['ta'], ['ke'], ['na'], ['ke'],
          ['dha'], ['ge'], ['dhin'], ['na'],
        ],
      },
      {
        id: 'beg-dgn-p2',
        role: 'palta',
        title: 'Palta 2 — Double Bayan Glow (Dha Ge Ge Na)',
        layaMultiplier: 1,
        cells: [
          ['dha'], ['ge'], ['ge'], ['na'],
          ['dha'], ['ge'], ['dhin'], ['na'],
          ['ta'], ['ke'], ['ke'], ['na'],
          ['dha'], ['ge'], ['dhin'], ['na'],
        ],
      },
      {
        id: 'beg-dgn-p3',
        role: 'palta',
        title: 'Palta 3 — Crisp Rim Repeat (Na Tin Na Tin)',
        layaMultiplier: 1,
        cells: [
          ['na'], ['tin'], ['na'], ['tin'],
          ['dha'], ['ge'], ['dhin'], ['na'],
          ['na'], ['tin'], ['ta'], ['ke'],
          ['dha'], ['ge'], ['dhin'], ['na'],
        ],
      },
      {
        id: 'beg-dgn-p4',
        role: 'palta',
        title: 'Palta 4 — Reversed Flow (Na Ge Dha Tin)',
        layaMultiplier: 1,
        cells: [
          ['na'], ['ge'], ['dha'], ['tin'],
          ['na'], ['ge'], ['dhin'], ['na'],
          ['na'], ['ke'], ['ta'], ['tin'],
          ['na'], ['ge'], ['dhin'], ['na'],
        ],
      },
      {
        id: 'beg-dgn-p5',
        role: 'palta',
        title: 'Palta 5 — Open Bass Cadence Focus',
        layaMultiplier: 1,
        cells: [
          ['ge'], ['na'], ['dhin'], ['na'],
          ['dha'], ['ge'], ['dhin'], ['na'],
          ['ke'], ['na'], ['tin'], ['na'],
          ['dha'], ['ge'], ['dhin'], ['na'],
        ],
      },
      {
        id: 'beg-dgn-p6',
        role: 'palta',
        title: 'Palta 6 — Sustained Dha S Ge Na',
        layaMultiplier: 1,
        cells: [
          ['dha'], ['avagraha'], ['ge'], ['na'],
          ['dha'], ['ge'], ['dhin'], ['na'],
          ['ta'], ['avagraha'], ['ke'], ['na'],
          ['dha'], ['ge'], ['dhin'], ['na'],
        ],
      },
    ],
    tihaiSection: {
      id: 'beg-dgn-tihai',
      role: 'tihai',
      title: 'Beginner Tihai — [Dha Ge Na Dha S] × 3 → Sam',
      layaMultiplier: 1,
      cells: [
        ['dha'], ['ge'], ['na'], ['dha'], ['avagraha'], ['avagraha'],
        ['dha'], ['ge'], ['na'], ['dha'], ['avagraha'], ['avagraha'],
        ['dha'], ['ge'], ['na'], ['dha'],
        ['dha'],
      ],
    },
  },

  // 4. TEENTAAL — GENTLE 2× BRIDGE KAYDA: DHA TI DHA GE NA DHA TE TE (60 BPM)
  {
    id: 'preset-prarambhik-teentaal-dhatidhagena-slow',
    taalId: 'teentaal',
    type: 'kayda',
    gharana: 'Delhi',
    syllabusLevel: 'foundation',
    defaultBpm: 60,
    titles: {
      en: 'Beginner #4 (Slow 60 BPM) — Gentle 2× Kayda: DhaTi DhaGe NaDha TeTe',
      kn: 'ಪ್ರಾರಂಭಿಕ #೪ (ನಿಧಾನ ೬೦ BPM) — ಧಾತಿ ಧಾಗೆ ನಾಧಾ ತೇಟೇ (ಸರಳ ೨×)',
      hi: 'प्रारंभिक #४ (विलंबित ६० BPM) — सरल २× कायदा: धाति धागे नाधा तेटे',
    },
    descriptions: {
      en: 'Smooth bridge from 1-stroke basics into 2-bols-per-beat Kayda phrasing at a calm 60 BPM tempo without complex Tirakita.',
      kn: 'ಕಷ್ಟಕರ ತಿರಕಿಟ ಇಲ್ಲದೆ, ೬೦ BPM ನಿಧಾನ ಗತಿಯಲ್ಲಿ ೨ ಬೋಲ್‌ಗಳ ಕಾಯ್ದಾ ಅಭ್ಯಾಸ.',
      hi: 'कठिन तिरकिट के बिना ६० BPM की शांत गति में दोहरे बोलों का सहज प्रवेश।',
    },
    kaydaSection: {
      id: 'beg-2x-theme',
      role: 'kayda',
      title: 'Theme — DhaTi DhaGe NaDha TeTe (Gentle 2×)',
      layaMultiplier: 2,
      cells: [
        ['dhati'], ['dhage'], ['nadha'], ['tete'],
        ['dha', 'dha'], ['tete'], ['dhati'], ['na'],
        ['ta', 'ti'], ['ta', 'ka'], ['na', 'ta'], ['tete'],
        ['dha', 'dha'], ['tete'], ['dhati'], ['na'],
      ],
    },
    paltas: [
      {
        id: 'beg-2x-p1',
        role: 'palta',
        title: 'Palta 1 — Repeat Opening Pair (DhaTi DhaGe × 2)',
        layaMultiplier: 2,
        cells: [
          ['dhati'], ['dhage'], ['dhati'], ['dhage'],
          ['dhati'], ['dhage'], ['dhati'], ['na'],
          ['ta', 'ti'], ['ta', 'ka'], ['ta', 'ti'], ['ta', 'ka'],
          ['dhati'], ['dhage'], ['dhati'], ['na'],
        ],
      },
      {
        id: 'beg-2x-p2',
        role: 'palta',
        title: 'Palta 2 — Double DhaDha TeTe Answer',
        layaMultiplier: 2,
        cells: [
          ['dha', 'dha'], ['tete'], ['dha', 'dha'], ['tete'],
          ['dhati'], ['dhage'], ['dhati'], ['na'],
          ['ta', 'ta'], ['tete'], ['ta', 'ta'], ['tete'],
          ['dhati'], ['dhage'], ['dhati'], ['na'],
        ],
      },
      {
        id: 'beg-2x-p3',
        role: 'palta',
        title: 'Palta 3 — Slow NaDha Turnaround',
        layaMultiplier: 2,
        cells: [
          ['nadha'], ['tete'], ['dhati'], ['dhage'],
          ['nadha'], ['tete'], ['dhati'], ['na'],
          ['na', 'ta'], ['tete'], ['ta', 'ti'], ['ta', 'ka'],
          ['dha', 'dha'], ['tete'], ['dhati'], ['na'],
        ],
      },
      {
        id: 'beg-2x-p4',
        role: 'palta',
        title: 'Palta 4 — Alternate DhaTi NaDha',
        layaMultiplier: 2,
        cells: [
          ['dhati'], ['nadha'], ['dhati'], ['nadha'],
          ['dhati'], ['dhage'], ['dhati'], ['na'],
          ['ta', 'ti'], ['na', 'ta'], ['ta', 'ti'], ['na', 'ta'],
          ['dhati'], ['dhage'], ['dhati'], ['na'],
        ],
      },
      {
        id: 'beg-2x-p5',
        role: 'palta',
        title: 'Palta 5 — TeTe Clarity Drill',
        layaMultiplier: 2,
        cells: [
          ['dhati'], ['tete'], ['dhage'], ['tete'],
          ['nadha'], ['tete'], ['dhati'], ['na'],
          ['ta', 'ti'], ['tete'], ['ta', 'ka'], ['tete'],
          ['dha', 'dha'], ['tete'], ['dhati'], ['na'],
        ],
      },
      {
        id: 'beg-2x-p6',
        role: 'palta',
        title: 'Palta 6 — Open Bass Finale Prep',
        layaMultiplier: 2,
        cells: [
          ['dhage'], ['nadha'], ['dhati'], ['tete'],
          ['dha', 'dha'], ['tete'], ['dhati'], ['na'],
          ['ta', 'ka'], ['na', 'ta'], ['ta', 'ti'], ['tete'],
          ['dha', 'dha'], ['tete'], ['dhati'], ['na'],
        ],
      },
    ],
    tihaiSection: {
      id: 'beg-2x-tihai',
      role: 'tihai',
      title: 'Simple Sam Tihai — [DhaTi DhaGe NaDha Dha S] × 3 → Sam',
      layaMultiplier: 2,
      cells: [
        ['dhati'], ['dhage'], ['nadha'], ['dha'], ['avagraha'], ['avagraha'],
        ['dhati'], ['dhage'], ['nadha'], ['dha'], ['avagraha'], ['avagraha'],
        ['dhati'], ['dhage'], ['nadha'], ['dha'],
        ['dha'],
      ],
    },
  },

  // 5. DADRA — SIMPLE 6-BEAT BEGINNER KAYDA (52 BPM, 1×)
  {
    id: 'preset-prarambhik-dadra-simple',
    taalId: 'dadra',
    type: 'kayda',
    gharana: 'Traditional',
    syllabusLevel: 'foundation',
    defaultBpm: 52,
    titles: {
      en: 'Beginner Dadra (Slow 52 BPM) — Dha Te Dha | Dha Tin Na',
      kn: 'ಪ್ರಾರಂಭಿಕ ದಾದ್ರಾ (ನಿಧಾನ ೫೨ BPM) — ಧಾ ತೆ ಧಾ | ಧಾ ತಿನ್ ನಾ',
      hi: 'प्रारंभिक दादरा (विलंबित ५२ BPM) — धा ते धा | धा तिन् ना',
    },
    descriptions: {
      en: 'Easy 6-beat Dadra foundation Kayda at 1 bol per beat — ideal first lesson for light classical and bhajan waltz pulse.',
      kn: '೬ ಮಾತ್ರೆಯ ಅತ್ಯಂತ ಸುಲಭ ದಾದ್ರಾ ಕಾಯ್ದಾ — ಭಜನೆ ಮತ್ತು ಸುಗಮ ಸಂಗೀತ ತಾಳಕ್ಕೆ ಮೊದಲ ಪಾಠ.',
      hi: '६ मात्रा का सरल दादरा कायदा — भजन व सुगम संगीत की लय सीखने का प्रथम पाठ।',
    },
    kaydaSection: {
      id: 'beg-dadra-theme',
      role: 'kayda',
      title: 'Simple Dadra Theme (1× Barabar)',
      layaMultiplier: 1,
      cells: [
        ['dha'], ['te'], ['dha'],
        ['dha'], ['tin'], ['na'],
      ],
    },
    paltas: [
      {
        id: 'beg-dadra-p1',
        role: 'palta',
        title: 'Palta 1 — Repeat Dha Te',
        layaMultiplier: 1,
        cells: [
          ['dha'], ['te'], ['dha'], ['te'], ['dha'], ['na'],
        ],
      },
      {
        id: 'beg-dadra-p2',
        role: 'palta',
        title: 'Palta 2 — Bhari/Khali 12-Beat Mirror',
        layaMultiplier: 1,
        cells: [
          ['dha'], ['te'], ['dha'], ['dha'], ['tin'], ['na'],
          ['ta'], ['te'], ['ta'], ['dha'], ['dhin'], ['na'],
        ],
      },
      {
        id: 'beg-dadra-p3',
        role: 'palta',
        title: 'Palta 3 — Crisp Rim Extension (Tin Na)',
        layaMultiplier: 1,
        cells: [
          ['dha'], ['tin'], ['na'], ['dha'], ['dhin'], ['na'],
        ],
      },
      {
        id: 'beg-dadra-p4',
        role: 'palta',
        title: 'Palta 4 — Breath Pause (Dha S Dha)',
        layaMultiplier: 1,
        cells: [
          ['dha'], ['avagraha'], ['dha'], ['dha'], ['tin'], ['na'],
        ],
      },
      {
        id: 'beg-dadra-p5',
        role: 'palta',
        title: 'Palta 5 — Alternating Dha Te | Ta Te',
        layaMultiplier: 1,
        cells: [
          ['dha'], ['te'], ['ta'], ['te'], ['dha'], ['na'],
        ],
      },
      {
        id: 'beg-dadra-p6',
        role: 'palta',
        title: 'Palta 6 — Open Dhin Return',
        layaMultiplier: 1,
        cells: [
          ['dhin'], ['na'], ['dha'], ['dhin'], ['na'], ['dha'],
        ],
      },
    ],
    tihaiSection: {
      id: 'beg-dadra-tihai',
      role: 'tihai',
      title: 'Dadra Sam Tihai — [Dha Te Dha] × 3 → Sam',
      layaMultiplier: 1,
      cells: [
        ['dha'], ['te'], ['dha'], ['avagraha'],
        ['dha'], ['te'], ['dha'], ['avagraha'],
        ['dha'], ['te'], ['dha'], ['avagraha'],
        ['dha'],
      ],
    },
  },

  // 6. KEHERWA — SIMPLE 8-BEAT BEGINNER KAYDA (56 BPM, 1×)
  {
    id: 'preset-prarambhik-keherwa-simple',
    taalId: 'keherwa',
    type: 'kayda',
    gharana: 'Traditional',
    syllabusLevel: 'foundation',
    defaultBpm: 56,
    titles: {
      en: 'Beginner Keherwa (Slow 56 BPM) — Dha Ge Na Ti | Na Ka Dhi Na',
      kn: 'ಪ್ರಾರಂಭಿಕ ಕೆಹರ್ವಾ (ನಿಧಾನ ೫೬ BPM) — ಧಾ ಗೆ ನಾ ತಿ | ನಾ ಕ ಧಿ ನಾ',
      hi: 'प्रारंभिक कहरवा (विलंबित ५६ BPM) — धा गे ना ति | ना क धि ना',
    },
    descriptions: {
      en: 'Builds clean Na, Ka (damped bass), and Dhi hand alternation at 1 stroke per beat before fast Keherwa laggi rolls.',
      kn: 'ವೇಗದ ಲಗ್ಗಿಗೆ ಮುನ್ನ ಶುದ್ಧ ನಾ, ಕ, ಮತ್ತು ಧಿ ಬೋಲ್‌ಗಳ ಸಮತೋಲನ ಕಲಿಸುವ ಸರಳ ೮-ಮಾತ್ರೆ ಕಾಯ್ದಾ.',
      hi: 'द्रुत लग्गी से पहले शुद्ध ना, क और धि का संतुलन सिखाने वाला ८ मात्रा का सरल पाठ।',
    },
    kaydaSection: {
      id: 'beg-keh-theme',
      role: 'kayda',
      title: 'Simple Keherwa Theme (1× Barabar)',
      layaMultiplier: 1,
      cells: [
        ['dha'], ['ge'], ['na'], ['ti'],
        ['na'], ['ka'], ['dhi'], ['na'],
      ],
    },
    paltas: [
      {
        id: 'beg-keh-p1',
        role: 'palta',
        title: 'Palta 1 — Repeat Dha Ge Na Ge',
        layaMultiplier: 1,
        cells: [
          ['dha'], ['ge'], ['na'], ['ge'],
          ['na'], ['ka'], ['dhi'], ['na'],
        ],
      },
      {
        id: 'beg-keh-p2',
        role: 'palta',
        title: 'Palta 2 — Bass vs Kat Contrast (Ge / Ka)',
        layaMultiplier: 1,
        cells: [
          ['dha'], ['ge'], ['ta'], ['ka'],
          ['na'], ['ka'], ['dhi'], ['na'],
        ],
      },
      {
        id: 'beg-keh-p3',
        role: 'palta',
        title: 'Palta 3 — Steady Rim Pulse (Na Dhi Na)',
        layaMultiplier: 1,
        cells: [
          ['na'], ['dhi'], ['na'], ['ti'],
          ['na'], ['ka'], ['dhi'], ['na'],
        ],
      },
      {
        id: 'beg-keh-p4',
        role: 'palta',
        title: 'Palta 4 — Breath Pause (Dha S Na)',
        layaMultiplier: 1,
        cells: [
          ['dha'], ['avagraha'], ['na'], ['ti'],
          ['na'], ['ka'], ['dhi'], ['na'],
        ],
      },
      {
        id: 'beg-keh-p5',
        role: 'palta',
        title: 'Palta 5 — Opening Double Dha',
        layaMultiplier: 1,
        cells: [
          ['dha'], ['dha'], ['na'], ['ti'],
          ['dha'], ['dha'], ['dhi'], ['na'],
        ],
      },
      {
        id: 'beg-keh-p6',
        role: 'palta',
        title: 'Palta 6 — Mirror Return to Sam',
        layaMultiplier: 1,
        cells: [
          ['dhi'], ['na'], ['ge'], ['na'],
          ['na'], ['ka'], ['dhi'], ['na'],
        ],
      },
    ],
    tihaiSection: {
      id: 'beg-keh-tihai',
      role: 'tihai',
      title: 'Keherwa Sam Tihai — [Dha Ge Na Dha S] × 3 → Sam',
      layaMultiplier: 1,
      cells: [
        ['dha'], ['ge'], ['na'], ['dha'], ['avagraha'], ['avagraha'],
        ['dha'], ['ge'], ['na'], ['dha'], ['avagraha'], ['avagraha'],
        ['dha'], ['ge'], ['na'], ['dha'],
        ['dha'],
      ],
    },
  },

  // 7. RUPAK — SIMPLE 7-BEAT BEGINNER KAYDA (50 BPM, 1×)
  {
    id: 'preset-prarambhik-rupak-simple',
    taalId: 'rupak',
    type: 'kayda',
    gharana: 'Traditional',
    syllabusLevel: 'foundation',
    defaultBpm: 50,
    titles: {
      en: 'Beginner Rupak (Slow 50 BPM) — Tin Tin Na | Dhin Na | Dhin Na',
      kn: 'ಪ್ರಾರಂಭಿಕ ರೂಪಕ್ (ನಿಧಾನ ೫೦ BPM) — ತಿನ್ ತಿನ್ ನಾ | ಧಿನ್ ನಾ | ಧಿನ್ ನಾ',
      hi: 'प्रारंभिक रूपक (विलंबित ५० BPM) — तिन् तिन् ना | धिन् ना | धिन् ना',
    },
    descriptions: {
      en: 'Gentle 3+2+2 asymmetric counting trainer in 1× Barabar — teaches starting gracefully on Khali (Beat 1) at slow tempo.',
      kn: '೩+೨+೨ ಅಸಮ ಮಾತ್ರೆಗಳ ರೂಪಕ್ ತಾಳವನ್ನು ನಿಧಾನ ೫೦ BPM ನಲ್ಲಿ ಅಭ್ಯಾಸ ಮಾಡಲು ಅತ್ಯಂತ ಸರಳ ಪಾಠ.',
      hi: '३+२+२ विषम मात्राओं वाले रूपक ताल को ५० BPM पर सहजता से साधने का सरल पाठ।',
    },
    kaydaSection: {
      id: 'beg-rup-theme',
      role: 'kayda',
      title: 'Simple Rupak Theme (3+2+2 Slow 1×)',
      layaMultiplier: 1,
      cells: [
        ['tin'], ['tin'], ['na'],
        ['dhin'], ['na'],
        ['dhin'], ['na'],
      ],
    },
    paltas: [
      {
        id: 'beg-rup-p1',
        role: 'palta',
        title: 'Palta 1 — Soft Opening Hold (Tin S Na)',
        layaMultiplier: 1,
        cells: [
          ['tin'], ['avagraha'], ['na'],
          ['dhin'], ['na'],
          ['dhin'], ['na'],
        ],
      },
      {
        id: 'beg-rup-p2',
        role: 'palta',
        title: 'Palta 2 — Double Dhin Weight',
        layaMultiplier: 1,
        cells: [
          ['tin'], ['tin'], ['na'],
          ['dhin'], ['dhin'],
          ['dhin'], ['na'],
        ],
      },
      {
        id: 'beg-rup-p3',
        role: 'palta',
        title: 'Palta 3 — Crisp Te-Te 3-Beat Grouping',
        layaMultiplier: 1,
        cells: [
          ['te'], ['te'], ['na'],
          ['dhin'], ['na'],
          ['dhin'], ['na'],
        ],
      },
      {
        id: 'beg-rup-p4',
        role: 'palta',
        title: 'Palta 4 — Bhari Answer Contrast',
        layaMultiplier: 1,
        cells: [
          ['dha'], ['tin'], ['na'],
          ['dhin'], ['na'],
          ['dhin'], ['na'],
        ],
      },
      {
        id: 'beg-rup-p5',
        role: 'palta',
        title: 'Palta 5 — Alternating Tin Na | Dhin Na',
        layaMultiplier: 1,
        cells: [
          ['tin'], ['na'], ['tin'],
          ['dhin'], ['na'],
          ['dhin'], ['na'],
        ],
      },
      {
        id: 'beg-rup-p6',
        role: 'palta',
        title: 'Palta 6 — Inverted Ending Lift',
        layaMultiplier: 1,
        cells: [
          ['na'], ['tin'], ['na'],
          ['dhin'], ['na'],
          ['dha'], ['na'],
        ],
      },
    ],
    tihaiSection: {
      id: 'beg-rup-tihai',
      role: 'tihai',
      title: 'Rupak Tihai — [Dhin Na Dha] × 3 (15 cells → Sam)',
      layaMultiplier: 1,
      cells: [
        ['dhin'], ['na'], ['dha'], ['avagraha'], ['avagraha'],
        ['dhin'], ['na'], ['dha'], ['avagraha'], ['avagraha'],
        ['dhin'], ['na'], ['dha'], ['avagraha'],
        ['dha'],
      ],
    },
  },

  // 8. EKTAAL — SIMPLE 12-BEAT BEGINNER KAYDA (50 BPM, 1×)
  {
    id: 'preset-prarambhik-ektaal-simple',
    taalId: 'ektaal',
    type: 'kayda',
    gharana: 'Traditional',
    syllabusLevel: 'foundation',
    defaultBpm: 50,
    titles: {
      en: 'Beginner Ektaal (Slow 50 BPM) — Dhin Dhin | Dha Ge | Tu Na',
      kn: 'ಪ್ರಾರಂಭಿಕ ಏಕ್‌ತಾಲ್ (ನಿಧಾನ ೫೦ BPM) — ಧಿನ್ ಧಿನ್ | ಧಾ ಗೆ | ತು ನಾ',
      hi: 'प्रारंभिक एकताल (विलंबित ५० BPM) — धिन् धिन् | धा गे | तु ना',
    },
    descriptions: {
      en: 'Replaces rapid Tirakita rolls with smooth single strokes (Dha Ge / Ka Ta) so beginners master 12-beat Ektaal vibhags calmly.',
      kn: 'ವೇಗದ ತಿರಕಿಟ ಬದಲಿಗೆ ಸರಳ ಧಾ-ಗೆ ಮತ್ತು ಕ-ತಾ ಬೋಲ್‌ಗಳಿಂದ ೧೨ ಮಾತ್ರೆಯ ಏಕ್‌ತಾಲ್ ಕಲಿಯಿರಿ.',
      hi: 'कठिन तिरकिट के बिना सरल धा-गे व क-ता से १२ मात्रा के एकताल को सहजता से साधें।',
    },
    kaydaSection: {
      id: 'beg-ek-theme',
      role: 'kayda',
      title: 'Simple Ektaal Theme (1× Barabar — No Fast Tirakita)',
      layaMultiplier: 1,
      cells: [
        ['dhin'], ['dhin'],
        ['dha'], ['ge'],
        ['tun'], ['na'],
        ['kat'], ['ta'],
        ['dha'], ['ge'],
        ['dhin'], ['na'],
      ],
    },
    paltas: [
      {
        id: 'beg-ek-p1',
        role: 'palta',
        title: 'Palta 1 — Steady Dhin Dhin Opening',
        layaMultiplier: 1,
        cells: [
          ['dhin'], ['dhin'],
          ['dhin'], ['dhin'],
          ['tun'], ['na'],
          ['kat'], ['ta'],
          ['dha'], ['ge'],
          ['dhin'], ['na'],
        ],
      },
      {
        id: 'beg-ek-p2',
        role: 'palta',
        title: 'Palta 2 — Warm Bass Alternation (Dha Ge)',
        layaMultiplier: 1,
        cells: [
          ['dha'], ['ge'],
          ['dha'], ['ge'],
          ['tun'], ['na'],
          ['kat'], ['ta'],
          ['dha'], ['ge'],
          ['dhin'], ['na'],
        ],
      },
      {
        id: 'beg-ek-p3',
        role: 'palta',
        title: 'Palta 3 — Crisp Tun-Na Clarity',
        layaMultiplier: 1,
        cells: [
          ['dhin'], ['na'],
          ['tun'], ['na'],
          ['tun'], ['na'],
          ['kat'], ['ta'],
          ['dha'], ['ge'],
          ['dhin'], ['na'],
        ],
      },
      {
        id: 'beg-ek-p4',
        role: 'palta',
        title: 'Palta 4 — Breath Pause Ektaal',
        layaMultiplier: 1,
        cells: [
          ['dhin'], ['avagraha'],
          ['dha'], ['ge'],
          ['tun'], ['na'],
          ['kat'], ['avagraha'],
          ['dha'], ['ge'],
          ['dhin'], ['na'],
        ],
      },
      {
        id: 'beg-ek-p5',
        role: 'palta',
        title: 'Palta 5 — Muted Kat-Ta Khali Balance',
        layaMultiplier: 1,
        cells: [
          ['kat'], ['ta'],
          ['kat'], ['ta'],
          ['tun'], ['na'],
          ['dha'], ['ge'],
          ['dhin'], ['dhin'],
          ['dhin'], ['na'],
        ],
      },
      {
        id: 'beg-ek-p6',
        role: 'palta',
        title: 'Palta 6 — Symmetrical Sam Return',
        layaMultiplier: 1,
        cells: [
          ['dhin'], ['na'],
          ['dha'], ['ge'],
          ['dhin'], ['na'],
          ['kat'], ['ta'],
          ['dha'], ['ge'],
          ['dhin'], ['na'],
        ],
      },
    ],
    tihaiSection: {
      id: 'beg-ek-tihai',
      role: 'tihai',
      title: 'Ektaal Sam Tihai — [Dha Ge Dhin Dha] × 3 → Sam',
      layaMultiplier: 1,
      cells: [
        ['dha'], ['ge'], ['dhin'], ['dha'],
        ['dha'], ['ge'], ['dhin'], ['dha'],
        ['dha'], ['ge'], ['dhin'], ['dha'],
        ['dha'],
      ],
    },
  },
];
