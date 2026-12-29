import { normalizeBolToken } from '../core/scripts/transliterate';
import { TAALS } from '../core/taals/taals';
import { CompositionSection, TablaCompositionType } from '../db/schema';

export interface OcrParsedComposition {
  title: string;
  type: TablaCompositionType;
  taalId: string;
  notes: string;
  rawTranscriptKn: string;
  sections: CompositionSection[];
}

const GEMINI_API_KEY_STORAGE = 'taal_lipi_gemini_api_key';

export function getSavedGeminiKey(): string {
  return localStorage.getItem(GEMINI_API_KEY_STORAGE) ?? '';
}

export function saveGeminiKey(key: string): void {
  const sanitized = key.trim().replace(/[^A-Za-z0-9_-]/g, '');
  if (sanitized) {
    localStorage.setItem(GEMINI_API_KEY_STORAGE, sanitized); // NOSONAR: intentional client-only BYOK API key storage (alphanumeric/dash/underscore only)
  } else {
    localStorage.removeItem(GEMINI_API_KEY_STORAGE);
  }
}

async function fileToBase64(file: File): Promise<{ base64: string; mimeType: string }> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result);
      const base64 = result.split(',')[1] ?? '';
      resolve({ base64, mimeType: file.type || 'image/jpeg' });
    };
    reader.onerror = () => reject(new Error('Failed to read image file.'));
    reader.readAsDataURL(file);
  });
}

export async function parseHandwrittenKannadaDiary(
  file: File,
  apiKey: string
): Promise<OcrParsedComposition> {
  if (!apiKey.trim()) {
    throw new Error('Please enter your Gemini API key first.');
  }

  const { base64, mimeType } = await fileToBase64(file);
  const validTaalIds = TAALS.map((t) => `${t.id} (${t.matras} matras)`).join(', ');

  const systemPrompt = `You are an expert Hindustani Classical Tabla archivist fluent in Kannada, Devanagari, and English Bhatkhande tabla notation.
Examine this photo of handwritten tabla diary notes (typically in Kannada script, sometimes mixed with English/Devanagari numbers or vibhag bars | and markers like X, 2, 0, 3, S).

Extract the tabla composition into strict JSON matching this exact schema:
{
  "title": "Short descriptive title of the composition",
  "type": "kayda" | "rela" | "tukda" | "chakradar" | "peshkar" | "tihai" | "uthan" | "theka" | "paran" | "gat" | "laggi",
  "taalId": "${TAALS.map((t) => t.id).join('" | "')}",
  "notes": "Any marginal notes, tempo, or gharana mentioned",
  "rawTranscriptKn": "Faithful line-by-line Kannada transcription of what is written on the page",
  "sections": [
    {
      "role": "kayda" | "palta" | "tihai" | "body",
      "title": "Section title (e.g. Kayda, Palta 1, Tihai)",
      "layaMultiplier": 1 | 2 | 3 | 4,
      "cells": [
        ["dha", "ti"], ["ra", "ki"], ["tta", "dha"], ["tirakita"]
      ]
    }
  ]
}

Rules:
1. Choose taalId from: ${validTaalIds}. Default to "teentaal" if 16 beats or unclear.
2. Each element in "cells" represents ONE MATRA (beat), and is an array of bol strings spoken inside that matra.
3. Convert standard Kannada tabla bols (e.g. ಧಾ -> dha, ಧಿನ್ -> dhin, ನಾ -> na, ತಾ -> ta, ತಿನ್ -> tin, ತಿರಕಿಟ -> tirakita, ಧೇಟೇ -> dhete, ತೇಟೇ -> tete, ತಿಟ -> tita, ಗೆ -> ge, ಕೆ -> ke, ಕತ್ -> kat, ಗದಿಗನ -> gadigana, S or - -> avagraha) into clean English transliteration tokens, OR keep the Kannada syllable if unusual.
4. Return ONLY valid JSON with no markdown fences.`;

  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent`;

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-goog-api-key': apiKey.trim(),
    },
    body: JSON.stringify({
      contents: [
        {
          parts: [
            { text: systemPrompt },
            { inline_data: { mime_type: mimeType, data: base64 } },
          ],
        },
      ],
      generationConfig: {
        temperature: 0.15,
        responseMimeType: 'application/json',
      },
    }),
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`Gemini Vision API error (${response.status}): ${errText.slice(0, 220)}`);
  }

  const data = await response.json();
  const rawText: string =
    data?.candidates?.[0]?.content?.parts?.[0]?.text ?? '';

  if (!rawText) {
    throw new Error('Gemini returned an empty response. Please try a clearer photo.');
  }

  const cleanedJson = rawText.replace(/^```json\s*/i, '').replace(/```\s*$/i, '').trim();
  const parsed = JSON.parse(cleanedJson);
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    throw new Error('Gemini returned an unexpected format. Please try a clearer photo.');
  }

  const validTypes: TablaCompositionType[] = [
    'kayda', 'rela', 'tukda', 'chakradar', 'peshkar', 'tihai', 'uthan', 'theka', 'paran', 'gat', 'laggi',
  ];
  const safeType: TablaCompositionType = validTypes.includes(parsed.type) ? parsed.type : 'kayda';
  const safeTaalId = TAALS.some((t) => t.id === parsed.taalId) ? parsed.taalId : 'teentaal';

  const sections: CompositionSection[] = (Array.isArray(parsed.sections) ? parsed.sections : []).map(
    (sec: Record<string, unknown>, idx: number) => {
      const rawCells = Array.isArray(sec.cells) ? sec.cells : [];
      const normalizedCells: string[][] = rawCells.map((cell: unknown) => {
        if (Array.isArray(cell)) {
          const toks = cell.map((t) => normalizeBolToken(String(t))).filter(Boolean);
          return toks.length > 0 ? toks : ['avagraha'];
        }
        if (typeof cell === 'string') {
          const toks = cell
            .split(/[\s,]+/)
            .map((t) => normalizeBolToken(t))
            .filter(Boolean);
          return toks.length > 0 ? toks : ['avagraha'];
        }
        return ['avagraha'];
      });

      const mult = Number(sec.layaMultiplier);
      const safeMult = mult === 1 || mult === 2 || mult === 3 || mult === 4 ? mult : 1;

      return {
        id: `ocr-sec-${Date.now()}-${idx}`,
        role:
          sec.role === 'kayda' || sec.role === 'palta' || sec.role === 'tihai' || sec.role === 'body'
            ? sec.role
            : idx === 0
              ? 'kayda'
              : 'palta',
        title: typeof sec.title === 'string' && sec.title.trim() ? sec.title : `Section ${idx + 1}`,
        layaMultiplier: safeMult,
        cells: normalizedCells.length > 0 ? normalizedCells : [['dha']],
      };
    }
  );

  return {
    title: typeof parsed.title === 'string' && parsed.title.trim() ? parsed.title : 'Diary Composition',
    type: safeType,
    taalId: safeTaalId,
    notes: typeof parsed.notes === 'string' ? parsed.notes : '',
    rawTranscriptKn: typeof parsed.rawTranscriptKn === 'string' ? parsed.rawTranscriptKn : '',
    sections:
      sections.length > 0
        ? sections
        : [
            {
              id: `ocr-sec-${Date.now()}-0`,
              role: 'kayda',
              title: 'Parsed Section',
              layaMultiplier: 1,
              cells: TAALS.find((t) => t.id === safeTaalId)!.theka,
            },
          ],
  };
}
