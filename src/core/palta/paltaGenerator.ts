import { formatNumberInScript } from '../i18n/i18n';
import { ScriptCode } from '../scripts/bolDictionary';
import { toKhaliBol } from '../scripts/transliterate';
import { CompositionSection } from '../../db/schema';

interface PaltaBlueprint {
  titles: Record<ScriptCode, string>;
  buildBhari: (bhari: string[][]) => string[][];
}

function mirrorHalfToKhali(
  bhariHalf: string[][],
  originalKhaliCadence: string[][],
  cadenceLen = 2
): string[][] {
  const n = bhariHalf.length;
  const effCadence = Math.min(cadenceLen, originalKhaliCadence.length, n);
  return bhariHalf.map((cell, idx) => {
    // Preserve authentic Sam-leading resonant cadence on the final `effCadence` beats of Khali!
    if (effCadence > 0 && idx >= n - effCadence && originalKhaliCadence[idx - (n - effCadence)]) {
      return [...originalKhaliCadence[idx - (n - effCadence)]];
    }
    return cell.map((tok) => toKhaliBol(tok));
  });
}

function fitLength(cells: string[][], targetLen: number, fallback: string[][]): string[][] {
  const out: string[][] = [];
  for (let i = 0; i < targetLen; i++) {
    out.push([...(cells[i] ?? fallback[i % fallback.length] ?? ['dha'])]);
  }
  return out;
}

/**
 * Hindustani Kayda Prastar (Smart Palta Generator):
 * Analyzes any parent Kayda Theme section, extracts its strictly authorized bol cells
 * (Opening Mukhra, Middle Chalan, and Bhari/Khali Cadences), and generates 6 distinct
 * progressive Paltas obeying classical Kayda grammar!
 */
export function generateSmartPaltasFromKayda(
  kaydaSection: CompositionSection,
  script: ScriptCode,
  startingNumber = 1
): CompositionSection[] {
  const totalLen = kaydaSection.cells.length;
  if (totalLen < 4) return [];

  const isEvenSplit = totalLen % 2 === 0;
  const halfLen = isEvenSplit ? totalLen / 2 : totalLen;
  const bhariOrig = kaydaSection.cells.slice(0, halfLen);
  const khaliOrig = isEvenSplit ? kaydaSection.cells.slice(halfLen) : [];

  const cadenceLen = Math.min(2, Math.floor(halfLen / 2));
  const bodyLen = Math.max(1, halfLen - cadenceLen);
  const bhariBody = bhariOrig.slice(0, bodyLen);
  const bhariCadence = bhariOrig.slice(bodyLen);
  const khaliCadence =
    khaliOrig.length >= cadenceLen ? khaliOrig.slice(khaliOrig.length - cadenceLen) : bhariCadence;

  const halfBody = Math.max(1, Math.floor(bodyLen / 2));
  const motifA = bhariBody.slice(0, halfBody);
  const motifB = bhariBody.slice(halfBody);

  const blueprints: PaltaBlueprint[] = [
    {
      titles: {
        en: 'Mukhra Dvigun (Opening Doubling)',
        kn: 'ಮುಖ್ರಾ ದ್ವಿಗುಣ (ಪ್ರಾರಂಭಿಕ ದ್ವಿಗುಣ)',
        hi: 'मुखड़ा द्विगुण (प्रारंभिक विस्तार)',
      },
      buildBhari: () => {
        const raw = [...motifA, ...motifA, ...motifB];
        return [...fitLength(raw, bodyLen, bhariBody), ...bhariCadence];
      },
    },
    {
      titles: {
        en: 'Madhya Chalan Vistaar (Inner Phrase Weave)',
        kn: 'ಮಧ್ಯ ಚಲನ್ ವಿಸ್ತಾರ (ಒಳಗಿನ ಬೋಲ್ ಹೆಣಿಗೆ)',
        hi: 'मध्य चलन विस्तार',
      },
      buildBhari: () => {
        const bSource = motifB.length > 0 ? motifB : motifA;
        const raw = [...bSource, ...bSource, ...motifA];
        return [...fitLength(raw, bodyLen, bhariBody), ...bhariCadence];
      },
    },
    {
      titles: {
        en: 'Bal Prastar (Alternating Sub-Motif)',
        kn: 'ಬಲ್ ಪ್ರಸ್ತಾರ (ಪರ್ಯಾಯ ವಿನ್ಯಾಸ)',
        hi: 'बल प्रस्तार (एकांतर विन्यास)',
      },
      buildBhari: () => {
        const first = bhariBody[0] ?? ['dha'];
        const last = bhariBody[bhariBody.length - 1] ?? ['na'];
        const raw = [first, last, first, last, ...motifA];
        return [...fitLength(raw, bodyLen, bhariBody), ...bhariCadence];
      },
    },
    {
      titles: {
        en: 'Pech / Ulta Chalan (Inverted Motif)',
        kn: 'ಪೇಚ್ / ಉಲ್ಟಾ ಚಲನ್ (ತಿರುಗು ವಿನ್ಯಾಸ)',
        hi: 'पेच / उल्टा चलन',
      },
      buildBhari: () => {
        const raw = [...motifB, ...motifA, ...[...motifA].reverse()];
        return [...fitLength(raw, bodyLen, bhariBody), ...bhariCadence];
      },
    },
    {
      titles: {
        en: 'Vajan & Avagraha (Syncopated Breath)',
        kn: 'ವಜನ್ ಮತ್ತು ಅವಗ್ರಹ (ವಿರಾಮದ ಸೊಬಗು)',
        hi: 'वज़न एवं अवग्रह (सम-विषम ठहराव)',
      },
      buildBhari: () => {
        const leadTok = bhariBody[0]?.[0] ?? 'dha';
        const pauseCell =
          (bhariBody[0]?.length ?? 1) >= 2 ? [leadTok, 'avagraha'] : ['avagraha'];
        const raw = [bhariBody[0] ?? ['dha'], pauseCell, ...bhariBody];
        return [...fitLength(raw, bodyLen, bhariBody), ...bhariCadence];
      },
    },
    {
      titles: {
        en: 'Tisra Gati Chalan (3-Beat Cross Grouping)',
        kn: 'ತಿಸ್ರ ಗತಿ ಚಲನ್ (೩-ಮಾತ್ರೆಯ ವಿನ್ಯಾಸ)',
        hi: 'तिस्र गति चलन (३-मात्रा समूह)',
      },
      buildBhari: () => {
        const threeUnit = fitLength(bhariBody, Math.min(3, bodyLen), bhariBody);
        const raw = [...threeUnit, ...threeUnit, ...motifA];
        return [...fitLength(raw, bodyLen, bhariBody), ...bhariCadence];
      },
    },
  ];

  const baseTs = Date.now();

  return blueprints.map((bp, idx) => {
    const num = startingNumber + idx;
    const prefix =
      script === 'kn'
        ? `ಪಲ್ಟಾ ${formatNumberInScript(num, 'kn')} — `
        : script === 'hi'
          ? `पलटा ${formatNumberInScript(num, 'hi')} — `
          : `Palta ${num} — `;

    const generatedBhari = bp.buildBhari(bhariOrig);
    const fullCells = isEvenSplit
      ? [...generatedBhari, ...mirrorHalfToKhali(generatedBhari, khaliCadence, cadenceLen)]
      : generatedBhari;

    return {
      id: `sec-smart-palta-${baseTs}-${idx}`,
      role: 'palta',
      title: `${prefix}${bp.titles[script]}`,
      layaMultiplier: kaydaSection.layaMultiplier,
      cells: fullCells,
    };
  });
}
