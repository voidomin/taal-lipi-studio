import { describe, expect, it } from 'vitest';
import { resolveBolStrokeEvents } from '../../audio/bolStrokePlan';
import {
  formatPitchShrutiSummary,
  getFineTunedPitchHz,
  matchFrequencyToNearestSa,
  SHRUTI_REFERENCE_BY_PITCH,
} from '../../audio/tanpuraDrone';
import { mapFrequencyToHindustaniSwara } from '../../audio/vocalPitchMonitor';
import { computeStreakDays } from '../../db/repository';
import { livePhoneticTransformOnSpace } from '../../features/composition/TaalMatraGrid';
import { formatNumberInScript, UI_STRINGS } from '../i18n/i18n';
import {
  adaptNagmaCellsForTempo,
  buildRagaAlankarSequence,
  filterLehraRagasByPrahar,
  getRagaArohaTokens,
  getSwaraJustRatio,
  LEHRA_RAGA_LIST,
  renderSwaraInScript,
  resetCustomNagmaSwaras,
  resolveLehraForTaal,
  saveCustomNagmaSwaras,
  VOCAL_ALANKAR_PATTERNS,
} from '../lehras/lehraCompositions';
import { generateSmartPaltasFromKayda } from '../palta/paltaGenerator';
import { computeMatraSubSlots, getBolMeta, BOL_DICTIONARY } from '../scripts/bolDictionary';
import {
  normalizeBolToken,
  parseBulkBolLine,
  renderBol,
  toKhaliBol,
} from '../scripts/transliterate';
import {
  decodeCompositionFromShareParam,
  encodeCompositionToShareUrl,
} from '../share/bandishShareUrl';
import { buildLayakariDemoCells, LAYAKARI_SPECS } from '../taals/layakari';
import { DAILY_RIYAAZ_ROUTINES } from '../riyaaz/dailyRoutines';
import { BEGINNER_PRARAMBHIK_KAYDAS } from '../taals/beginnerPrarambhikSyllabus';
import { NOTEBOOK_WARMUP_DRILLS } from '../taals/guruNotebookSyllabus';
import {
  COMPOSED_KAYDA_PRESETS,
  COMPOSED_TIHAIS,
  computeEndingTriggerStep,
  getPrakarLayaMeta,
  resolveCanonicalPreset,
  THEKA_ENDINGS,
  THEKA_PRAKARS,
} from '../taals/prakarsAndRepertoire';
import { getAllTaals, getTaalMatraMap, TAAL_BY_ID, TAALS } from '../taals/taals';
import {
  buildChakradarGridCells,
  buildTihaiGridCells,
  calculateChakradarSolutions,
  calculateKamaaliChakradarSolutions,
  calculateTihaiSolutions,
  findStartMatraForPhrase,
} from '../tihai/tihaiCalculator';

describe('3-Script Bol Engine, Hand Colors & Nikas Metadata', () => {
  it('renders canonical and Pakhawaj/Paran bols across English, Kannada, and Devanagari', () => {
    expect(renderBol('dha', 'kn')).toBe('ಧಾ');
    expect(renderBol('ta', 'kn')).toBe('ತಾ');
    expect(renderBol('ta', 'hi')).toBe('ता');
    expect(renderBol('tta', 'kn')).toBe('ಟ');
    expect(renderBol('tirakita', 'hi')).toBe('तिरकिट');
    expect(renderBol('dhumkita', 'kn')).toBe('ಧುಮ್‌ಕಿಟ');
    expect(renderBol('traka', 'kn')).toBe('ತ್ರಕ');
    expect(renderBol('diradira', 'kn')).toBe('ದಿರದಿರ');
    expect(renderBol('gidataga', 'kn')).toBe('ಗಿದತಗ');
    expect(renderBol('kitataka', 'kn')).toBe('ಕಿಟತಕ');
    expect(normalizeBolToken('ಧಿರಧಿರ')).toBe('diradira');
    expect(normalizeBolToken('ಗಿಡತಕ')).toBe('gidataga');
    expect(toKhaliBol('gadigana')).toBe('katikana');
    expect(toKhaliBol('gina')).toBe('kina');

    const tirakitaMeta = getBolMeta('tirakita');
    expect(tirakitaMeta.nikas).toBe('2-1-K-1');
    expect(getBolMeta('dha').handRole).toBe('both');
    expect(getBolMeta('ge').handRole).toBe('bayan');
  });

  it('converts English phonetic typing on space directly into Kannada and Devanagari', () => {
    expect(livePhoneticTransformOnSpace('dha ', 'kn')).toBe('ಧಾ ');
    expect(livePhoneticTransformOnSpace('ಧಾ tirakita ', 'kn')).toBe('ಧಾ ತಿರಕಿಟ ');
    expect(formatNumberInScript(14, 'kn')).toBe('೧೪');
    expect(UI_STRINGS.kn.baithakStageBtn).toBe('ಬೈಠಕ್ ಪರದೆ');
  });

  it('normalizes and decomposes compound bols cleanly across all 3 scripts', () => {
    expect(normalizeBolToken('ಧಾ')).toBe('dha');
    expect(renderBol('dhatirakita', 'kn')).toBe('ಧಾತಿರಕಿಟ');
    expect(toKhaliBol('dhin')).toBe('tin');
    expect(parseBulkBolLine('[Dha Ti] TiRaKiTa')[0]).toEqual(['dha', 'ti']);
  });
});

describe('15 Built-in Taals, Custom Taals, Guru Notebook Repertoire & Smart Prastar', () => {
  it('verifies all 15 built-in Taals (including Tivra & Pashto) and custom runtime Taal registration', () => {
    expect(TAALS).toHaveLength(15);
    expect(TAAL_BY_ID.tivra.matras).toBe(7);
    expect(TAAL_BY_ID.dhumali).toBeUndefined();
    for (const taal of TAALS) {
      const vibhagSum = taal.vibhags.reduce((acc, v) => acc + v.beats, 0);
      expect(vibhagSum).toBe(taal.matras);
      expect(taal.theka).toHaveLength(taal.matras);
      expect(getTaalMatraMap(taal)).toHaveLength(taal.matras);
    }

    const customAdded = getAllTaals([
      {
        ...TAALS[0],
        id: 'custom-pancham-sawari-15',
        name: 'Pancham Sawari',
        matras: 15,
        isCustom: true,
      },
    ]);
    expect(customAdded).toHaveLength(16);
  });

  it('verifies 65+ Prakars across all 15 Taals, Guru Notebook syllabus, Shruti Reference & Lehra Nagmas', () => {
    expect(THEKA_PRAKARS.length).toBeGreaterThanOrEqual(65);
    for (const taal of TAALS) {
      const prakars = THEKA_PRAKARS.filter((p) => p.taalId === taal.id);
      expect(prakars.length).toBeGreaterThanOrEqual(2);
    }

    // Verify corrected Guru Notebook Prakars & Bhajan Theka groove match the scanned Kannada copy
    const bhajanPrakar = THEKA_PRAKARS.find((p) => p.id === 'keherwa-guru-bhajan-theka');
    expect(bhajanPrakar?.cells[0]).toEqual(['dhin', 'avagraha']);
    expect(bhajanPrakar?.cells[2]).toEqual(['avagraha', 'dhin']);
    expect(bhajanPrakar?.cells[6]).toEqual(['avagraha', 'tin']);
    expect(bhajanPrakar?.cells[7]).toEqual(['na', 'avagraha']);
    const nanaginaPrakar = THEKA_PRAKARS.find((p) => p.id === 'keherwa-guru-nanagina');
    expect(nanaginaPrakar?.cells[4]).toEqual(['dha']);
    expect(nanaginaPrakar?.cells[7]).toEqual(['kina']);
    const tivraLine2 = THEKA_PRAKARS.find((p) => p.id === 'tivra-tirakita-bharav');
    expect(tivraLine2?.cells).toHaveLength(7);
    expect(tivraLine2?.cells[6]).toEqual(['gadigana']);
    const dhumaliUnderKeherwa = THEKA_PRAKARS.filter((p) => p.id.startsWith('dhumali-'));
    expect(dhumaliUnderKeherwa.every((p) => p.taalId === 'keherwa')).toBe(true);

    // Verify rewritten Guru Notebook Kaydas follow authentic matra alignments
    const k1 = COMPOSED_KAYDA_PRESETS.find((p) => p.id === 'preset-guru-no5-dhati-dhati-teentaal');
    expect(k1?.kaydaSection.cells[0]).toEqual(['dha', 'ti']);
    const k2 = COMPOSED_KAYDA_PRESETS.find((p) => p.id === 'preset-guru-dhatita-tinnakinna-teentaal');
    expect(k2?.kaydaSection.cells[0]).toEqual(['dha', 'ti', 'tta', 'dha']);
    const k3 = COMPOSED_KAYDA_PRESETS.find((p) => p.id === 'preset-guru-dhatidhage-nadhatirakita-teentaal');
    expect(k3?.kaydaSection.cells[1]).toEqual(['nadha', 'tirakita']);
    const k4 = COMPOSED_KAYDA_PRESETS.find((p) => p.id === 'preset-guru-tirakitataka-dhinnaginna-teentaal');
    expect(k4?.kaydaSection.cells[0]).toEqual(['dha', 'tirakitataka']);
    expect(k4?.kaydaSection.cells[9]).toEqual(['tirakita']);
    const k5 = COMPOSED_KAYDA_PRESETS.find((p) => p.id === 'preset-guru-dhatirakita-gadigana-teentaal');
    expect(k5?.kaydaSection.cells[0]).toEqual(['dha', 'avagraha', 'ti', 'ra']);
    const k6 = COMPOSED_KAYDA_PRESETS.find((p) => p.id === 'preset-guru-dhatraka-dhititagina-teentaal');
    expect(k6?.kaydaSection.cells[1]).toEqual(['dhitita', 'gina']);
    const k7 = COMPOSED_KAYDA_PRESETS.find((p) => p.id === 'preset-guru-dhass-dhatidhagina-teentaal');
    expect(k7?.kaydaSection.cells[0]).toEqual(['dha', 'avagraha', 'avagraha', 'dha']);
    expect(k7?.kaydaSection.cells[1]).toEqual(['ti', 'dha', 'gi', 'na']);

    const requiredPresetIds = [
      'preset-delhi-dhatete-teentaal',
      'preset-delhi-dhatidha-teentaal',
      'preset-delhi-dhadhatete-teentaal',
      'preset-delhi-dhagetete-teentaal',
      'preset-beginner-tirakita-teentaal',
      'preset-farrukhabad-tirakitataka-teentaal',
      'preset-lucknow-dhagetete-teentaal',
      'preset-punjab-dhagena-teentaal',
      'preset-delhi-jhaptaal-foundation',
      'preset-delhi-rupak-foundation',
      'preset-dadra-laggi-suite',
      'preset-farrukhabad-dhatidhagena-teentaal',
      'preset-ajrada-gheghetete-teentaal',
      'preset-tisra-kayda-teentaal',
      'preset-benares-baant-teentaal',
      'preset-ektaal-kayda',
      'preset-concert-chakradar-teentaal',
      // Guru Notebook Presets (73-page Kannada Diary + March 03/05 Pages)
      'preset-guru-no5-dhati-dhati-teentaal',
      'preset-guru-dhatita-tinnakinna-teentaal',
      'preset-guru-dhatidhage-nadhatirakita-teentaal',
      'preset-guru-diradira-gidataga-rela-teentaal',
      'preset-guru-tirakitataka-dhinnaginna-teentaal',
      'preset-guru-dhatirakita-gadigana-teentaal',
      'preset-guru-dhatraka-dhititagina-teentaal',
      'preset-guru-dhass-dhatidhagina-teentaal',
      'preset-guru-bhajan-theka-laggi-keherwa',
      'preset-guru-jhaptaal-90-solo',
      'preset-guru-ektaal-160-solo',
      'preset-guru-mar03-rupak-solo-suite',
      'preset-guru-kattita-gegetita-tipalli-teentaal',
    ];
    for (const id of requiredPresetIds) {
      expect(COMPOSED_KAYDA_PRESETS.some((p) => p.id === id)).toBe(true);
    }
    expect(COMPOSED_KAYDA_PRESETS.length).toBeGreaterThanOrEqual(39);

    // Verify 12-note Western ↔ Hindustani ↔ Karnatic Shruti reference chart (Notebook pp. 50–51)
    expect(SHRUTI_REFERENCE_BY_PITCH['C#'].hindustani.en).toContain('Black 1');
    expect(SHRUTI_REFERENCE_BY_PITCH['G#'].recommendedFor.en).toContain('Female Vocal');
    expect(formatPitchShrutiSummary('C#', 'kn')).toContain('೧½ ಶ್ರುತಿ');
    expect(COMPOSED_KAYDA_PRESETS.some((p) => p.gharana === 'Punjab')).toBe(true);
    expect(
      COMPOSED_KAYDA_PRESETS.filter(
        (p) => p.taalId === 'teentaal' && p.syllabusLevel === 'foundation'
      ).length
    ).toBeGreaterThanOrEqual(8);

    // Verify Vocal Swara Pitch Monitor mapping (pure Sa, Pa, Komal Ga, Mandra/Taar Saptak)
    const madhyaSa = 277.18; // C#4
    const saMatch = mapFrequencyToHindustaniSwara(madhyaSa, madhyaSa);
    expect(saMatch.swara.en).toBe('Sa');
    expect(saMatch.saptak).toBe('Madhya');
    expect(saMatch.inTune).toBe(true);

    const paMatch = mapFrequencyToHindustaniSwara(madhyaSa * Math.pow(2, 7 / 12), madhyaSa);
    expect(paMatch.swara.en).toBe('Pa');
    expect(paMatch.saptak).toBe('Madhya');
    expect(paMatch.inTune).toBe(true);

    const mandraPa = mapFrequencyToHindustaniSwara(madhyaSa * Math.pow(2, -5 / 12), madhyaSa);
    expect(mandraPa.swara.en).toBe('Pa');
    expect(mandraPa.saptak).toBe('Mandra');

    const taarSa = mapFrequencyToHindustaniSwara(madhyaSa * 2, madhyaSa);
    expect(taarSa.swara.en).toBe('Sa');
    expect(taarSa.saptak).toBe('Taar');

    for (const preset of COMPOSED_KAYDA_PRESETS) {
      const matras = TAAL_BY_ID[preset.taalId].matras;
      if (preset.type === 'kayda') {
        expect(preset.kaydaSection.cells).toHaveLength(matras);
        expect(preset.paltas.length).toBeGreaterThanOrEqual(6);
        for (const palta of preset.paltas) {
          expect(palta.cells.length % matras).toBe(0);
          expect(palta.cells.length).toBeGreaterThanOrEqual(matras);
        }
      }
      const lastTihaiCell =
        preset.tihaiSection.cells[preset.tihaiSection.cells.length - 1];
      expect(lastTihaiCell[lastTihaiCell.length - 1]).toBe('dha');
      if (preset.id.includes('guru-')) {
        expect(preset.tihaiSection.cells.length % matras).toBe(1);
      }
    }

    expect(LEHRA_RAGA_LIST).toHaveLength(26);
    expect(filterLehraRagasByPrahar('all')).toHaveLength(26);
    expect(filterLehraRagasByPrahar('morning').some((r) => r.id === 'bairagi')).toBe(true);
    expect(filterLehraRagasByPrahar('evening').some((r) => r.id === 'yaman_kalyan')).toBe(true);
    expect(filterLehraRagasByPrahar('night').some((r) => r.id === 'malkauns')).toBe(true);
    expect(filterLehraRagasByPrahar('pentatonic').some((r) => r.id === 'hamsadhwani')).toBe(true);
    expect(renderSwaraInScript("S'", 'kn')).toBe("ಸ'");
    expect(renderSwaraInScript("S'", 'hi')).toBe('सां');
    expect(renderSwaraInScript("S'", 'en')).toBe("Sa'");

    for (const raga of LEHRA_RAGA_LIST) {
      expect(raga.swarmandalScale.length).toBeGreaterThanOrEqual(6);
      for (const taal of TAALS) {
        const nagma = resolveLehraForTaal(raga.id, taal.matras);
        expect(nagma.matraSwaras).toHaveLength(taal.matras);
      }
    }

    // Verify Drut tempo-adaptive phrasing streamlines inner ornaments while preserving Sam Mukhra
    const yaman16 = resolveLehraForTaal('yaman', 16);
    const drutAdapted = adaptNagmaCellsForTempo(yaman16.matraSwaras, 210, false);
    expect(drutAdapted[6]).toHaveLength(1);
    expect(drutAdapted[12]).toHaveLength(2);

    // Verify micro-pitch (±50c) & Match-My-Tabla pitch resolver
    expect(getFineTunedPitchHz('A', 0)).toBeCloseTo(220.0, 2);
    expect(getFineTunedPitchHz('A', 50)).toBeGreaterThan(226.0);
    const matched = matchFrequencyToNearestSa(280.0); // ~+17c above C#4 (277.18 Hz)
    expect(matched.pitch).toBe('C#');
    expect(matched.fineTuneCents).toBeGreaterThanOrEqual(16);
    expect(matched.fineTuneCents).toBeLessThanOrEqual(19);

    const prakarIds = THEKA_PRAKARS.map((p) => p.id);
    expect(new Set(prakarIds).size).toBe(prakarIds.length);
    const endingIds = THEKA_ENDINGS.map((e) => e.id);
    expect(new Set(endingIds).size).toBe(endingIds.length);
    for (const prakar of THEKA_PRAKARS) {
      expect(prakar.cells).toHaveLength(TAAL_BY_ID[prakar.taalId].matras);
    }
    for (const spec of LAYAKARI_SPECS) {
      expect(buildLayakariDemoCells(TAAL_BY_ID.teentaal.theka, spec)).toHaveLength(16);
    }
    for (const tihai of COMPOSED_TIHAIS) {
      const matras = TAAL_BY_ID[tihai.taalId].matras;
      expect(tihai.cells.length % matras).toBe(1);
      const lastCell = tihai.cells[tihai.cells.length - 1];
      expect(lastCell[lastCell.length - 1]).toBe('dha');
    }
    expect(COMPOSED_TIHAIS.some((t) => t.id === 'tihai-guru-mar03-tipalli-chakradar')).toBe(true);
    expect(COMPOSED_TIHAIS.some((t) => t.id === 'tihai-guru-mar03-rupak-dhatidhage')).toBe(true);
  });

  it('generates 6 grammatical Bhari/Khali Paltas via Smart Prastar Engine', () => {
    const smart = generateSmartPaltasFromKayda(
      COMPOSED_KAYDA_PRESETS[0].kaydaSection,
      'kn',
      9
    );
    expect(smart).toHaveLength(6);
    expect(smart[0].cells).toHaveLength(16);
  });
});

describe('Tihai, 3×3 Chakradar, Kamaali Chakradar, Share URLs & Riyaaz Streak', () => {
  it('computes Damdar, Bedam, 3×3 Chakradar, and Kamaali Chakradar solutions', () => {
    const damdar = calculateTihaiSolutions({
      matrasInTaal: 16,
      startMatra: 1,
      targetMatra: 1,
      avartans: 1,
      subdivision: 1,
    }).find((s) => s.pallaUnits === 5 && s.damUnits === 1);
    expect(buildTihaiGridCells(TAAL_BY_ID.teentaal, damdar!).cells).toHaveLength(17);
    expect(findStartMatraForPhrase(16, 3, 1, 1, 1).exactMatra).toBe(7);

    const chakras = calculateChakradarSolutions({
      matrasInTaal: 16,
      startMatra: 1,
      targetMatra: 1,
      avartans: 2,
      subdivision: 1,
    });
    expect(chakras.length).toBeGreaterThan(0);

    const kamaali = calculateKamaaliChakradarSolutions({
      matrasInTaal: 16,
      startMatra: 1,
      targetMatra: 1,
      avartans: 3,
      subdivision: 1,
    });
    expect(kamaali.length).toBeGreaterThan(0);
    const kamaaliCells = buildChakradarGridCells(kamaali[0]);
    const totalDhas = kamaaliCells.flat().filter((tok) => tok === 'dha').length;
    expect(totalDhas).toBeGreaterThanOrEqual(9);
  });

  it('round-trips compositions cleanly via zero-server shareable Bandish URLs', () => {
    const sampleComp = {
      id: 'test-comp-1',
      instrument: 'tabla' as const,
      title: 'Kayda No. 1 — Dha TeTe',
      type: 'kayda' as const,
      taalId: 'teentaal',
      gharana: 'Delhi' as const,
      defaultBpm: 92,
      tags: ['kayda'],
      notes: 'Test note',
      isFavorite: true,
      createdAt: 1000,
      updatedAt: 1000,
      sections: [
        COMPOSED_KAYDA_PRESETS[0].kaydaSection,
        COMPOSED_KAYDA_PRESETS[0].tihaiSection,
      ],
    };
    const url = encodeCompositionToShareUrl(sampleComp, 'http://localhost:5173/');
    const param = new URL(url).searchParams.get('bandish')!;
    const decoded = decodeCompositionFromShareParam(param);
    expect(decoded).not.toBeNull();
    expect(decoded!.title).toBe(sampleComp.title);
    expect(decoded!.sections).toHaveLength(2);
    expect(decoded!.sections[0].cells).toHaveLength(16);
  });

  it('computes daily practice streak accurately', () => {
    const today = new Date();
    const key = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(
      2,
      '0'
    )}-${String(today.getDate()).padStart(2, '0')}`;
    expect(
      computeStreakDays([
        {
          id: '1',
          dateKey: key,
          taalId: 'teentaal',
          compositionTitle: 'Test',
          durationSec: 60,
          avartansPlayed: 10,
          maxBpm: 110,
          createdAt: Date.now(),
        },
      ])
    ).toBe(1);
  });
});

describe('Laya-Gated Taal Forms, 420 BPM Ati-Drut & Radel-Style Sam Endings', () => {
  it('ensures all 15 Taals have Laya-tagged Prakars, valid matra counts, and Sam-resolving Endings', () => {
    expect(THEKA_PRAKARS.length).toBeGreaterThanOrEqual(115);

    for (const taal of TAALS) {
      const prakars = THEKA_PRAKARS.filter((p) => p.taalId === taal.id);
      expect(prakars.length).toBeGreaterThanOrEqual(5);
      for (const p of prakars) {
        expect(p.cells).toHaveLength(taal.matras);
        const meta = getPrakarLayaMeta(p, taal);
        expect(meta.bpmRange.min).toBeGreaterThanOrEqual(12);
        expect(meta.bpmRange.max).toBeLessThanOrEqual(420);
        expect(meta.bpmRange.recommended).toBeGreaterThanOrEqual(meta.bpmRange.min);
        expect(meta.bpmRange.recommended).toBeLessThanOrEqual(meta.bpmRange.max);
      }

      const endings = THEKA_ENDINGS.filter((e) => e.taalId === taal.id);
      expect(endings.length).toBeGreaterThanOrEqual(2);
      for (const ending of endings) {
        expect(ending.cells.length).toBeGreaterThanOrEqual(2);
        const lastCell = ending.cells[ending.cells.length - 1];
        expect(lastCell[lastCell.length - 1]).toBe('dha');

        // Verify trigger alignment lands final Sam stroke squarely on Matra 1 from EVERY cursor beat
        for (let cur = 0; cur < taal.matras * 2; cur++) {
          const cue = computeEndingTriggerStep(cur, taal.matras, ending.cells.length);
          const finalStep = cue.triggerStep + ending.cells.length - 1;
          expect(finalStep % taal.matras).toBe(0);
          expect(cue.triggerStep).toBeGreaterThanOrEqual(cur);
        }
      }
    }
  });

  it('locks Vilambit Ektaal safely and supports 420 BPM Ati-Drut & 1:3 tirakitataka sub-slots', () => {
    const ektaal = TAAL_BY_ID['ektaal'];
    const vilEktaal = THEKA_PRAKARS.find((p) => p.id === 'ektaal-ati-vilambit-khayal')!;
    const atiDrutTeentaal = THEKA_PRAKARS.find((p) => p.id === 'teentaal-ati-drut-400')!;

    const vilMeta = getPrakarLayaMeta(vilEktaal, ektaal);
    expect(vilMeta.layaBand).toBe('vilambit');
    expect(vilMeta.lockLayaRange).toBe(true);
    expect(vilMeta.bpmRange.max).toBeLessThanOrEqual(40);

    const atiMeta = getPrakarLayaMeta(atiDrutTeentaal, TAAL_BY_ID['teentaal']);
    expect(atiMeta.layaBand).toBe('ati_drut');
    expect(atiMeta.bpmRange.max).toBe(420);

    const relaSlots = computeMatraSubSlots(['dha', 'tirakitataka'], 1.0);
    expect(relaSlots[0].durationSec).toBeCloseTo(0.25, 5);
    expect(relaSlots[1].durationSec).toBeCloseTo(0.75, 5);
    expect(relaSlots[1].offsetSec).toBeCloseTo(0.25, 5);
  });

  it('validates Notebook Warm-Up Drills (Prectic), 432 Hz tuning offset, and EN/KN/HI concert strings', () => {
    expect(NOTEBOOK_WARMUP_DRILLS.length).toBeGreaterThanOrEqual(6);
    for (const drill of NOTEBOOK_WARMUP_DRILLS) {
      expect(drill.cells.length).toBeGreaterThanOrEqual(7);
      expect(drill.names.en.length).toBeGreaterThan(3);
      expect(drill.names.kn.length).toBeGreaterThan(3);
      expect(drill.names.hi.length).toBeGreaterThan(3);
      for (const cell of drill.cells) {
        for (const tok of cell) {
          expect(BOL_DICTIONARY.some((b) => b.id === tok)).toBe(true);
        }
      }
    }

    // Verify 432 Hz offset (~ -32 cents below A4 = 440 Hz -> ~215.96 Hz for A3 octave)
    expect(getFineTunedPitchHz('A', -32)).toBeCloseTo(215.97, 1);

    for (const lang of ['en', 'kn', 'hi'] as const) {
      expect(UI_STRINGS[lang].switchNextSamLabel.length).toBeGreaterThan(2);
      expect(UI_STRINGS[lang].shrutiBoxOnlyBtn.length).toBeGreaterThan(2);
      expect(UI_STRINGS[lang].audioProfileDry.length).toBeGreaterThan(2);
      expect(UI_STRINGS[lang].warmupDrillsHeading.length).toBeGreaterThan(2);
      expect(UI_STRINGS[lang].filterBeginner.length).toBeGreaterThan(2);
      expect(UI_STRINGS[lang].stageNextBeat.length).toBeGreaterThan(2);
    }
  });

  it('validates slow Prarambhik Beginner Kaydas (48-60 BPM, 1x Barabar) and simple Smart Palta output', () => {
    expect(BEGINNER_PRARAMBHIK_KAYDAS.length).toBe(8);
    for (const preset of BEGINNER_PRARAMBHIK_KAYDAS) {
      expect(preset.syllabusLevel).toBe('foundation');
      expect(preset.defaultBpm).toBeGreaterThanOrEqual(48);
      expect(preset.defaultBpm).toBeLessThanOrEqual(60);
      expect(preset.paltas.length).toBeGreaterThanOrEqual(6);

      const matras = TAAL_BY_ID[preset.taalId].matras;
      expect(preset.kaydaSection.cells).toHaveLength(matras);
      expect(preset.tihaiSection.cells.length % matras).toBe(1);

      const allSections = [preset.kaydaSection, ...preset.paltas, preset.tihaiSection];
      for (const sec of allSections) {
        for (const cell of sec.cells) {
          for (const tok of cell) {
            expect(BOL_DICTIONARY.some((b) => b.id === tok)).toBe(true);
          }
        }
      }
    }

    const firstSlow = BEGINNER_PRARAMBHIK_KAYDAS[0];
    const generated = generateSmartPaltasFromKayda(firstSlow.kaydaSection, 'en', 1);
    expect(generated.length).toBe(6);
    for (const g of generated) {
      expect(g.layaMultiplier).toBe(1);
      const flat = g.cells.flat();
      expect(flat).not.toContain('tirakita');
    }
  });

  it('builds Raga-accurate Aroha/Avaroha & 5 Vocal Alankar sequences across all 20 Ragas', () => {
    expect(VOCAL_ALANKAR_PATTERNS).toHaveLength(5);
    expect(getRagaArohaTokens('yaman')).toContain('m');
    expect(getRagaArohaTokens('bhairavi')).toEqual(['S', 'r', 'g', 'M', 'P', 'd', 'n', "S'"]);
    expect(getRagaArohaTokens('bhupali')).toEqual(['S', 'R', 'G', 'P', 'D', "S'"]);

    for (const raga of LEHRA_RAGA_LIST) {
      const aroha = getRagaArohaTokens(raga.id);
      expect(aroha[0]).toBe('S');
      expect(aroha[aroha.length - 1]).toBe("S'");
      for (const pat of VOCAL_ALANKAR_PATTERNS) {
        const seq = buildRagaAlankarSequence(raga.id, pat.id);
        expect(seq.length).toBeGreaterThanOrEqual(8);
      }
    }

    for (const lang of ['en', 'kn', 'hi'] as const) {
      expect(UI_STRINGS[lang].alankarHeading.length).toBeGreaterThan(2);
      expect(UI_STRINGS[lang].playAlankarBtn.length).toBeGreaterThan(2);
      expect(UI_STRINGS[lang].quickGuideBtn.length).toBeGreaterThan(2);
      expect(UI_STRINGS[lang].dailyRoutinesHeading.length).toBeGreaterThan(2);
      expect(UI_STRINGS[lang].hapticSamLabel.length).toBeGreaterThan(2);
      expect(UI_STRINGS[lang].setlistHeading.length).toBeGreaterThan(2);
      expect(UI_STRINGS[lang].playSetlistBtn.length).toBeGreaterThan(2);
      expect(UI_STRINGS[lang].audioProfilePhone.length).toBeGreaterThan(2);
      expect(UI_STRINGS[lang].lehraSitar.length).toBeGreaterThan(2);
    }

    expect(DAILY_RIYAAZ_ROUTINES).toHaveLength(4);
    for (const r of DAILY_RIYAAZ_ROUTINES) {
      expect(r.steps.length).toBeGreaterThanOrEqual(3);
      for (const st of r.steps) {
        expect(TAAL_BY_ID[st.taalId]).toBeDefined();
        expect(st.bpm).toBeGreaterThanOrEqual(12);
        expect(st.bpm).toBeLessThanOrEqual(420);
        if (st.prakarId) {
          expect(THEKA_PRAKARS.some((p) => p.id === st.prakarId)).toBe(true);
        }
      }
    }
  });

  it('verifies shared bolStrokePlan parity, just-intonation ratios, and canonical preset lookup', () => {
    // Parity cases that previously differed between live engine and offline WAV exporter:
    const dhumkita = resolveBolStrokeEvents('dhumkita', 0.6, 0.9, 0.9);
    expect(dhumkita.map((e) => e.category)).toEqual(['ge', 'tun', 'ke', 'tta']);

    const dhete = resolveBolStrokeEvents('dhete', 0.5, 0.9, 0.9);
    expect(dhete.map((e) => e.category)).toEqual(['ge', 'ti', 'tta']);

    const kda = resolveBolStrokeEvents('kda', 0.5, 0.9, 0.9);
    expect(kda.map((e) => e.category)).toEqual(['kat', 'ge', 'na']);

    const take = resolveBolStrokeEvents('take', 0.5, 0.9, 0.9);
    expect(take.map((e) => e.category)).toEqual(['ta', 'ke']);

    expect(resolveBolStrokeEvents('avagraha', 0.5, 1, 1)).toHaveLength(0);

    // Just-intonation ratios shared across Lehra and Swarmandal
    expect(getSwaraJustRatio('S')).toBe(1.0);
    expect(getSwaraJustRatio('P')).toBeCloseTo(1.5, 5);
    expect(getSwaraJustRatio('G')).toBeCloseTo(1.25, 5);

    // Canonical preset lookup strips versioned seed prefix reliably
    const firstPreset = COMPOSED_KAYDA_PRESETS[0];
    expect(resolveCanonicalPreset({ id: `seed-v7-${firstPreset.id}` })?.id).toBe(firstPreset.id);
    expect(resolveCanonicalPreset('non-existent-id')).toBeUndefined();
  });

  it('sanitizes and persists custom Nagma overrides in localStorage', () => {
    const store = new Map<string, string>();
    const prevStorage = (globalThis as { localStorage?: Storage }).localStorage;
    (globalThis as { localStorage?: Storage }).localStorage = {
      getItem: (k: string) => store.get(k) ?? null,
      setItem: (k: string, v: string) => {
        store.set(k, v);
      },
      removeItem: (k: string) => {
        store.delete(k);
      },
      clear: () => store.clear(),
      key: (i: number) => Array.from(store.keys())[i] ?? null,
      get length() {
        return store.size;
      },
    };
    try {
      const custom16 = Array.from({ length: 16 }, (_, i) => (i === 0 ? ['S'] : ['G']));
      saveCustomNagmaSwaras('yaman', 16, custom16);
      const resolved = resolveLehraForTaal('yaman', 16);
      expect(resolved.isCustomEdited).toBe(true);
      expect(resolved.matraSwaras).toEqual(custom16);
      resetCustomNagmaSwaras('yaman', 16);
      expect(resolveLehraForTaal('yaman', 16).isCustomEdited).toBeFalsy();
    } finally {
      (globalThis as { localStorage?: Storage }).localStorage = prevStorage;
    }
  });
});
