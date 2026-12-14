import { RiyaazLayerPreset } from '../../audio/riyaazEngine';
import { ScriptCode } from '../scripts/bolDictionary';

export interface DailyRoutineStep {
  id: string;
  durationSec: number;
  taalId: string;
  prakarId?: string;
  bpm: number;
  mode: RiyaazLayerPreset | 'shruti_only';
  titles: Record<ScriptCode, string>;
  tip: Record<ScriptCode, string>;
}

export interface DailyRiyaazRoutine {
  id: string;
  targetRole: 'tabla' | 'vocal' | 'both';
  totalMinutes: number;
  names: Record<ScriptCode, string>;
  descriptions: Record<ScriptCode, string>;
  steps: DailyRoutineStep[];
}

export const DAILY_RIYAAZ_ROUTINES: DailyRiyaazRoutine[] = [
  {
    id: 'routine-beginner-hand-15',
    targetRole: 'tabla',
    totalMinutes: 15,
    names: {
      en: '15-Min Beginner Hand Clarity',
      kn: '೧೫ ನಿಮಿಷ — ಪ್ರಾರಂಭಿಕ ಕೈ-ಸ್ಪಷ್ಟತೆ',
      hi: '१५ मिनट — प्रारंभिक हस्त स्पष्टता',
    },
    descriptions: {
      en: 'Slow Padhant & Open-Hand Theka (48–72 BPM) to build clean Dayan/Bayan tone without rushing.',
      kn: 'ನಿಧಾನ ಗತಿಯ ಪಢಂತ್ ಮತ್ತು ಶುದ್ಧ ಥೇಕಾ (೪೮–೭೨ BPM) ಮೂಲಕ ಕೈ ತೂಕ ಹಾಗೂ ನಾದವನ್ನು ಸಾಧಿಸಿ.',
      hi: 'धीमी लय (४८–७२ BPM) में पढ़ंत व शुद्ध ठेके से दायाँ-बायाँ हाथ का वज़न साधें।',
    },
    steps: [
      {
        id: 'bh-1',
        durationSec: 240,
        taalId: 'teentaal',
        bpm: 50,
        mode: 'padhant_claps',
        titles: {
          en: '1. Speak Bols + Claps (Padhant · 50 BPM)',
          kn: '೧. ತಾಳಿ ಮತ್ತು ಬೋಲ್ ಪಢಂತ್ (೫೦ BPM)',
          hi: '१. ताली एवं पढ़ंत अभ्यास (५० BPM)',
        },
        tip: {
          en: 'Recite Dha Dhin Dhin Dha aloud while waving Khali cleanly on Beat 9.',
          kn: '೯ನೇ ಮಾತ್ರೆಯಲ್ಲಿ ಖಾಲಿ ತೋರಿಸುತ್ತಾ ಧಾ ಧಿನ್ ಧಿನ್ ಧಾ ಸ್ಪಷ್ಟವಾಗಿ ಹೇಳಿ.',
          hi: '९वीं मात्रा पर खाली दिखाते हुए धा धिन् धिन् धा स्पष्ट बोलें।',
        },
      },
      {
        id: 'bh-2',
        durationSec: 360,
        taalId: 'teentaal',
        bpm: 64,
        mode: 'tabla_solo',
        titles: {
          en: '2. Shuddha Teentaal Hand Balance (64 BPM)',
          kn: '೨. ಶುದ್ಧ ತೀನ್‌ತಾಲ್ ಕೈ ಸಮತೋಲನ (೬೪ BPM)',
          hi: '२. शुद्ध तीनताल हस्त संतुलन (६४ BPM)',
        },
        tip: {
          en: 'Focus on matching open Ge weight and crisp rim Na/Ta strikes.',
          kn: 'ಬಾಯನ್ ಗೆ ನಾದ ಮತ್ತು ದಾಯನ್ ಕಿನಾರ್ ನಾ/ತಾ ಸ್ಪಷ್ಟತೆಗೆ ಗಮನ ಕೊಡಿ.',
          hi: 'बायाँ गे की गूंज व किनार पर ना/ता की स्पष्टता मिलाएँ।',
        },
      },
      {
        id: 'bh-3',
        durationSec: 300,
        taalId: 'teentaal',
        bpm: 80,
        mode: 'full_ensemble',
        titles: {
          en: '3. Lehra + Tabla Steady Flow & Sam Tihai (80 BPM)',
          kn: '೩. ಲೆಹ್ರಾ ಜೊತೆ ಸಮಗತಿ ಮತ್ತು ಸಮ್ ತಿಹಾಯಿ (೮೦ BPM)',
          hi: '३. लहरा संग समगति व सम तिहाई (८० BPM)',
        },
        tip: {
          en: 'Hold steady tempo with Nagma and finish cleanly using End w/ Tihai → Sam.',
          kn: 'ಲೆಹ್ರಾ ನಗ್ಮಾ ಜೊತೆ ಸಮಯ ಕಾಪಾಡಿಕೊಂಡು ತಿಹಾಯಿಯೊಂದಿಗೆ ಸಮ್ ತಲುಪಿ.',
          hi: 'लहरा के साथ लय स्थिर रखकर तिहाई से सम पर विराम लें।',
        },
      },
    ],
  },
  {
    id: 'routine-kayda-workout-25',
    targetRole: 'tabla',
    totalMinutes: 25,
    names: {
      en: '25-Min Kayda & Speed Workout',
      kn: '೨೫ ನಿಮಿಷ — ಕಾಯ್ದಾ ಮತ್ತು ವೇಗ ಸಾಧನೆ',
      hi: '२५ मिनट — कायदा एवं गति साधना',
    },
    descriptions: {
      en: 'Progressive endurance builder: Vilambit anchor → Madhya Lehra solo → Drut 180 BPM finish.',
      kn: 'ವಿಲಂಬಿತ್ ಸ್ಥಿರತೆಯಿಂದ ಮಧ್ಯ ಲಯ ಮತ್ತು ದ್ರುತ್ ೧೮೦ BPM ವರೆಗೆ ಹಂತಹಂತದ ವೇಗ ಸಾಧನೆ.',
      hi: 'विलंबित आधार से मध्य व द्रुत १८० BPM तक क्रमिक गति अभ्यास।',
    },
    steps: [
      {
        id: 'kw-1',
        durationSec: 360,
        taalId: 'teentaal',
        bpm: 72,
        mode: 'tabla_solo',
        titles: {
          en: '1. Slow Prectic Warm-Up (72 BPM)',
          kn: '೧. ನಿಧಾನ ಪ್ರೆಕ್ಟಿಕ್ ವಾರ್ಮ್-ಅಪ್ (೭೨ BPM)',
          hi: '१. मंद गति हस्त-साधना वार्म-अप (७२ BPM)',
        },
        tip: {
          en: 'Keep wrists relaxed; articulate every closed Ti/Ra/Ki/Ta clearly.',
          kn: 'ಮಣಿಕಟ್ಟನ್ನು ಸಡಿಲವಾಗಿಟ್ಟು ಪ್ರತಿ ತಿ-ರ-ಕಿ-ಟ ಸ್ಪಷ್ಟವಾಗಿ ನುಡಿಸಿ.',
          hi: 'कलाई शिथिल रखकर प्रत्येक ति-र-कि-ट स्पष्ट निकालें।',
        },
      },
      {
        id: 'kw-2',
        durationSec: 600,
        taalId: 'teentaal',
        bpm: 112,
        mode: 'lehra_only',
        titles: {
          en: '2. Play Kayda + Paltas Over Lehra (112 BPM)',
          kn: '೨. ಲೆಹ್ರಾ ಮೇಲೆ ಸ್ವಂತ ಕಾಯ್ದಾ-ಪಲ್ಟಾ (೧೧೨ BPM)',
          hi: '२. लहरा पर अपना कायदा व पलटे बजाएँ (११२ BPM)',
        },
        tip: {
          en: 'Lehra plays solo while you execute 4–6 Paltas and resolve squarely on Sam.',
          kn: 'ಕೇವಲ ಲೆಹ್ರಾ ನುಡಿಯುತ್ತಿರಲಿ, ನೀವು ಕಾಯ್ದಾ-ಪಲ್ಟಾ ನುಡಿಸಿ ಸಮ್ ಹಿಡಿಯಿರಿ.',
          hi: 'केवल लहरा चलते समय कायदा व पलटे बजाकर सम साधें।',
        },
      },
      {
        id: 'kw-3',
        durationSec: 540,
        taalId: 'teentaal',
        bpm: 176,
        mode: 'lehra_only',
        titles: {
          en: '3. Drut Chalti & Chakradar Climax (176 BPM)',
          kn: '೩. ದ್ರುತ್ ಚಲ್ತಿ ಮತ್ತು ಚಕ್ರದಾರ್ ಮುಕ್ತಾಯ (೧೭೬ BPM)',
          hi: '३. द्रुत चलती व चक्रदार समापन (१७६ BPM)',
        },
        tip: {
          en: 'Stay light on fingers — finish strong with a 3-cycle Chakradar Tihai.',
          kn: 'ಬೆರಳುಗಳನ್ನು ಹಗುರವಾಗಿಟ್ಟು ೩ ಆವರ್ತನದ ಚಕ್ರದಾರ್‌ನೊಂದಿಗೆ ಮುಕ್ತಾಯಗೊಳಿಸಿ.',
          hi: 'हल्के हाथ से बजाकर ३ आवर्तन के चक्रदार पर समाप्त करें।',
        },
      },
    ],
  },
  {
    id: 'routine-vocal-kharaj-20',
    targetRole: 'vocal',
    totalMinutes: 20,
    names: {
      en: '20-Min Vocal Kharaj & Alankar Sadhana',
      kn: '೨೦ ನಿಮಿಷ — ಖರಜ್ ಮತ್ತು ಅಲಂಕಾರ ಸಾಧನೆ',
      hi: '२० मिनट — खरज एवं अलंकार साधना',
    },
    descriptions: {
      en: 'Morning-style drone breathing (`Sa` + `.Pa` hold) followed by Alankars & slow Ektaal/Teentaal singing.',
      kn: 'ತಾನ್‌ಪುರ ಶ್ರುತಿಯಲ್ಲಿ ಖರಜ್ ಸಾಧನೆ, ರಾಗ ಅಲಂಕಾರ ಮತ್ತು ಏಕ್‌ತಾಲ್/ತೀನ್‌ತಾಲ್ ಗಾಯನ ಅಭ್ಯಾಸ.',
      hi: 'तानपूरा नाद में खरज ठहराव, राग अलंकार व एकताल/तीनताल गायन रियाज़।',
    },
    steps: [
      {
        id: 'vk-1',
        durationSec: 360,
        taalId: 'ektaal',
        bpm: 56,
        mode: 'shruti_only',
        titles: {
          en: '1. Pure Shruti Box Kharaj (6 Min · Tanpura Only)',
          kn: '೧. ಶುದ್ಧ ತಾನ್‌ಪುರ ಖರಜ್ (೬ ನಿಮಿಷ)',
          hi: '१. केवल तानपूरा खरज साधना (६ मिनट)',
        },
        tip: {
          en: 'Hold long steady Sa, .Ni, .Pa breaths against Tanpura & check 0¢ stability on Pitch Monitor.',
          kn: 'ತಾನ್‌ಪುರದೊಂದಿಗೆ ದೀರ್ಘ ಸ, .ನಿ, .ಪ ಸ್ವರ ಹಿಡಿದು ಪಿಚ್ ಮೀಟರ್‌ನಲ್ಲಿ ೦¢ ಪರೀಕ್ಷಿಸಿ.',
          hi: 'तानपूरा के साथ दीर्घ सा, .नि, .प का अभ्यास कर पिच मीटर पर 0¢ स्थिरता जाँचें।',
        },
      },
      {
        id: 'vk-2',
        durationSec: 420,
        taalId: 'ektaal',
        bpm: 64,
        mode: 'full_ensemble',
        titles: {
          en: '2. Slow Ektaal + Guided Raga Alankars (64 BPM)',
          kn: '೨. ನಿಧಾನ ಏಕ್‌ತಾಲ್ ಮತ್ತು ರಾಗ ಅಲಂಕಾರ (೬೪ BPM)',
          hi: '२. विलंबित एकताल व राग अलंकार (६४ BPM)',
        },
        tip: {
          en: 'Sing Aakar and Sargam Alankars cleanly across beats 1–12.',
          kn: '೧೨ ಮಾತ್ರೆಗಳಲ್ಲಿ ಆಕಾರ ಮತ್ತು ಸ್ವರ ಅಲಂಕಾರಗಳನ್ನು ಸ್ಪಷ್ಟವಾಗಿ ಹಾಡಿ.',
          hi: '१२ मात्रा में आकार व सरगम अलंकार स्पष्ट गाएँ।',
        },
      },
      {
        id: 'vk-3',
        durationSec: 420,
        taalId: 'teentaal',
        bpm: 96,
        mode: 'full_ensemble',
        titles: {
          en: '3. Madhya Teentaal Bandish + Tihai Finish (96 BPM)',
          kn: '೩. ಮಧ್ಯ ತೀನ್‌ತಾಲ್ ಬಂದಿಶ್ ಅಭ್ಯಾಸ (೯೬ BPM)',
          hi: '३. मध्य तीनताल बंदिश रियाज़ (९६ BPM)',
        },
        tip: {
          en: 'Keep Tanpura alive at end with "Keep Tanpura after Sam" + End w/ Tihai → Sam.',
          kn: 'ಸಮ್ ನಂತರವೂ ತಾನ್‌ಪುರ ಉಳಿಸಿ ತಿಹಾಯಿಯೊಂದಿಗೆ ಮಧುರವಾಗಿ ಮುಕ್ತಾಯಗೊಳಿಸಿ.',
          hi: 'सम के बाद तानपूरा चालू रखकर तिहाई के साथ बंदिश समाप्त करें।',
        },
      },
    ],
  },
  {
    id: 'routine-bhajan-light-15',
    targetRole: 'both',
    totalMinutes: 15,
    names: {
      en: '15-Min Bhajan, Dadra & Rupak Suite',
      kn: '೧೫ ನಿಮಿಷ — ಭಜನ್, ದಾದ್ರಾ ಮತ್ತು ರೂಪಕ್',
      hi: '१५ मिनट — भजन, दादरा एवं रूपक रियाज़',
    },
    descriptions: {
      en: 'Groove across 6-beat Dadra, 8-beat Bhajan Keherwa, and 7-beat Rupak.',
      kn: '೬-ಮಾತ್ರೆಯ ದಾದ್ರಾ, ೮-ಮಾತ್ರೆಯ ಭಜನ್ ಕೆಹರ್ವಾ ಮತ್ತು ೭-ಮಾತ್ರೆಯ ರೂಪಕ್ ಗತಿಯ ಅಭ್ಯಾಸ.',
      hi: '६-मात्रा दादरा, ८-मात्रा भजन कहरवा व ७-मात्रा रूपक ताल का सहज अभ्यास।',
    },
    steps: [
      {
        id: 'bl-1',
        durationSec: 300,
        taalId: 'dadra',
        bpm: 78,
        mode: 'full_ensemble',
        titles: {
          en: '1. Dadra Flowing Swing (78 BPM)',
          kn: '೧. ದಾದ್ರಾ ಲಯ (೭೮ BPM)',
          hi: '१. दादरा सहज लय (७८ BPM)',
        },
        tip: {
          en: 'Feel the graceful 3+3 waltz lift from Beat 4 Khali back to Beat 1 Sam.',
          kn: '೪ನೇ ಮಾತ್ರೆಯ ಖಾಲಿಯಿಂದ ಸಮ್ ಕಡೆಗೆ ಬರುವ ೩+೩ ಗತಿಯನ್ನು ಅನುಭವಿಸಿ.',
          hi: '४थी मात्रा की खाली से सम की ओर ३+३ लय का अनुभव करें।',
        },
      },
      {
        id: 'bl-2',
        durationSec: 300,
        taalId: 'keherwa',
        prakarId: 'keherwa-guru-bhajan-theka',
        bpm: 112,
        mode: 'full_ensemble',
        titles: {
          en: '2. Bhajan Theka Keherwa (112 BPM)',
          kn: '೨. ಭಜನ್ ಥೇಕಾ ಕೆಹರ್ವಾ (೧೧೨ BPM)',
          hi: '२. भजन ठेका कहरवा (११२ BPM)',
        },
        tip: {
          en: 'Enjoy the lilting Dhin Na | Dhin Dhin Na devotional bounce.',
          kn: 'ಧಿನ್ ನಾ ಧಿನ್ ಧಿನ್ ನಾ ಭಜನೆಯ ಮೃದು ಗತಿಯನ್ನು ಆನಂದಿಸಿ.',
          hi: 'धिन् ना धिन् धिन् ना की भक्तिमय चलन पर अभ्यास करें।',
        },
      },
      {
        id: 'bl-3',
        durationSec: 300,
        taalId: 'rupak',
        bpm: 84,
        mode: 'full_ensemble',
        titles: {
          en: '3. Rupak 3+2+2 Asymmetric Lilt (84 BPM)',
          kn: '೩. ರೂಪಕ್ ೩+೨+೨ ಅಸಮ ಗತಿ (೮೪ BPM)',
          hi: '३. रूपक ३+२+२ विषम छंद (८४ BPM)',
        },
        tip: {
          en: 'Notice Beat 1 starts softly on Tin (Khali wave) followed by claps at Beat 4 and 6.',
          kn: '೧ನೇ ಮಾತ್ರೆ ಖಾಲಿಯಲ್ಲಿ ಆರಂಭವಾಗಿ ೪ ಮತ್ತು ೬ನೇ ಮಾತ್ರೆಯಲ್ಲಿ ತಾಳಿ ಬರುತ್ತದೆ.',
          hi: 'पहली मात्रा खाली (तिन्) से प्रारंभ होकर ४ व ६ पर ताली आती है।',
        },
      },
    ],
  },
];
