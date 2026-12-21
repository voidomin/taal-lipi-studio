import {
  ALIAS_TO_BOL_ID,
  BOL_BY_ID,
  BOL_DICTIONARY,
  BolDefinition,
  ScriptCode,
} from './bolDictionary';

export const SCRIPT_LABELS: Record<ScriptCode, { name: string; native: string; short: string }> = {
  en: { name: 'English', native: 'English', short: 'EN' },
  kn: { name: 'Kannada', native: 'ಕನ್ನಡ', short: 'ಕ' },
  hi: { name: 'Devanagari', native: 'देवनागरी', short: 'अ' },
};

// Sorted longest-first for greedy compound decomposition (e.g. "dhatirakita" -> ["dha", "tirakita"])
const COMPOUND_CANDIDATES = [...BOL_DICTIONARY]
  .filter((b) => b.id !== 'avagraha')
  .flatMap((b) => [
    { key: b.en.toLowerCase(), id: b.id },
    { key: b.kn, id: b.id },
    { key: b.hi, id: b.id },
    ...b.aliases.map((a) => ({ key: a.toLowerCase(), id: b.id })),
  ])
  .filter((item) => item.key.length >= 2)
  .sort((a, b) => b.key.length - a.key.length);

function detectInputScript(text: string): ScriptCode {
  for (const ch of text) {
    const code = ch.charCodeAt(0);
    if (code >= 0x0c80 && code <= 0x0cff) return 'kn';
    if (code >= 0x0900 && code <= 0x097f) return 'hi';
  }
  return 'en';
}

/**
 * ISCII/Unicode block mapping between Devanagari (0x0900) and Kannada (0x0C80).
 * Both blocks follow the same Indic codepoint layout (+0x0380 offset), with small
 * adjustments for short/long E/O and Avagraha.
 */
function devanagariToKannada(text: string): string {
  let out = '';
  for (const ch of text) {
    const code = ch.charCodeAt(0);
    if (ch === 'ऽ') {
      out += 'S';
    } else if (code >= 0x0901 && code <= 0x0939) {
      out += String.fromCharCode(code + 0x0380);
    } else if (code >= 0x093e && code <= 0x094d) {
      out += String.fromCharCode(code + 0x0380);
    } else {
      out += ch;
    }
  }
  return out;
}

function kannadaToDevanagari(text: string): string {
  let out = '';
  for (const ch of text) {
    const code = ch.charCodeAt(0);
    if (ch === 'S') {
      out += 'ऽ';
    } else if (code === 0x0c8e) {
      // Short 'e' -> Devanagari 'ए' (0x090f)
      out += 'ए';
    } else if (code === 0x0c92) {
      // Short 'o' -> Devanagari 'ओ' (0x0913)
      out += 'ओ';
    } else if (code === 0x0cc6) {
      // Short 'e' matra -> Devanagari 'े' (0x0947)
      out += 'े';
    } else if (code === 0x0cca) {
      // Short 'o' matra -> Devanagari 'ो' (0x094b)
      out += 'ो';
    } else if (code >= 0x0c81 && code <= 0x0cb9) {
      out += String.fromCharCode(code - 0x0380);
    } else if (code >= 0x0cbe && code <= 0x0ccd) {
      out += String.fromCharCode(code - 0x0380);
    } else {
      out += ch;
    }
  }
  return out;
}

const PHONETIC_CHUNKS: Array<{ en: string; kn: string; hi: string }> = [
  { en: 'dh', kn: 'ಧ್', hi: 'ध्' },
  { en: 'bh', kn: 'ಭ್', hi: 'भ्' },
  { en: 'gh', kn: 'ಘ್', hi: 'घ्' },
  { en: 'kh', kn: 'ಖ್', hi: 'ख्' },
  { en: 'th', kn: 'ಥ್', hi: 'थ्' },
  { en: 'ph', kn: 'ಫ್', hi: 'फ्' },
  { en: 'chh', kn: 'ಛ್', hi: 'छ्' },
  { en: 'jh', kn: 'ಝ್', hi: 'झ्' },
  { en: 'ch', kn: 'ಚ್', hi: 'च्' },
  { en: 'sh', kn: 'ಶ್', hi: 'श्' },
  { en: 'k', kn: 'ಕ್', hi: 'क्' },
  { en: 'g', kn: 'ಗ್', hi: 'ग्' },
  { en: 'j', kn: 'ಜ್', hi: 'ज्' },
  { en: 't', kn: 'ತ್', hi: 'त्' },
  { en: 'd', kn: 'ದ್', hi: 'द्' },
  { en: 'n', kn: 'ನ್', hi: 'न्' },
  { en: 'p', kn: 'ಪ್', hi: 'प्' },
  { en: 'b', kn: 'ಬ್', hi: 'ब्' },
  { en: 'm', kn: 'ಮ್', hi: 'म्' },
  { en: 'y', kn: 'ಯ್', hi: 'य्' },
  { en: 'r', kn: 'ರ್', hi: 'र्' },
  { en: 'l', kn: 'ಲ್', hi: 'ल्' },
  { en: 'v', kn: 'ವ್', hi: 'व्' },
  { en: 'w', kn: 'ವ್', hi: 'व्' },
  { en: 's', kn: 'ಸ್', hi: 'स्' },
  { en: 'h', kn: 'ಹ್', hi: 'ह्' },
];

const VOWEL_MATRAS: Array<{ en: string; knMatra: string; hiMatra: string; knFull: string; hiFull: string }> = [
  { en: 'aa', knMatra: 'ಾ', hiMatra: 'ा', knFull: 'ಆ', hiFull: 'आ' },
  { en: 'ee', knMatra: 'ೀ', hiMatra: 'ी', knFull: 'ಈ', hiFull: 'ई' },
  { en: 'oo', knMatra: 'ೂ', hiMatra: 'ू', knFull: 'ಊ', hiFull: 'ऊ' },
  { en: 'ai', knMatra: 'ೈ', hiMatra: 'ै', knFull: 'ಐ', hiFull: 'ऐ' },
  { en: 'au', knMatra: 'ೌ', hiMatra: 'ौ', knFull: 'ಔ', hiFull: 'औ' },
  { en: 'a', knMatra: '', hiMatra: '', knFull: 'ಅ', hiFull: 'अ' },
  { en: 'i', knMatra: 'ಿ', hiMatra: 'ि', knFull: 'ಇ', hiFull: 'इ' },
  { en: 'u', knMatra: 'ು', hiMatra: 'ु', knFull: 'ಉ', hiFull: 'उ' },
  { en: 'e', knMatra: 'ೆ', hiMatra: 'े', knFull: 'ಎ', hiFull: 'ए' },
  { en: 'o', knMatra: 'ೊ', hiMatra: 'ो', knFull: 'ಒ', hiFull: 'ओ' },
];

function englishFallbackToIndic(raw: string, target: 'kn' | 'hi'): string {
  const lower = raw.toLowerCase();
  let i = 0;
  let result = '';

  while (i < lower.length) {
    const cMatch = PHONETIC_CHUNKS.find((c) => lower.startsWith(c.en, i));
    if (cMatch) {
      i += cMatch.en.length;
      const baseWithVirama = target === 'kn' ? cMatch.kn : cMatch.hi;
      const baseConsonant = baseWithVirama.slice(0, -1); // strip virama
      const vMatch = VOWEL_MATRAS.find((v) => lower.startsWith(v.en, i));
      if (vMatch) {
        i += vMatch.en.length;
        result += baseConsonant + (target === 'kn' ? vMatch.knMatra : vMatch.hiMatra);
      } else {
        result += baseWithVirama;
      }
      continue;
    }

    const vMatch = VOWEL_MATRAS.find((v) => lower.startsWith(v.en, i));
    if (vMatch) {
      i += vMatch.en.length;
      result += target === 'kn' ? vMatch.knFull : vMatch.hiFull;
      continue;
    }

    result += raw[i];
    i += 1;
  }

  return result;
}

const KN_CONSONANTS: Record<number, string> = {
  0x0c95: 'k', 0x0c96: 'kh', 0x0c97: 'g', 0x0c98: 'gh', 0x0c99: 'ng',
  0x0c9a: 'ch', 0x0c9b: 'chh', 0x0c9c: 'j', 0x0c9d: 'jh', 0x0c9e: 'ny',
  0x0c9f: 't', 0x0ca0: 'th', 0x0ca1: 'd', 0x0ca2: 'dh', 0x0ca3: 'n',
  0x0ca4: 't', 0x0ca5: 'th', 0x0ca6: 'd', 0x0ca7: 'dh', 0x0ca8: 'n',
  0x0caa: 'p', 0x0cab: 'ph', 0x0cac: 'b', 0x0cad: 'bh', 0x0cae: 'm',
  0x0caf: 'y', 0x0cb0: 'r', 0x0cb2: 'l', 0x0cb3: 'l', 0x0cb5: 'v',
  0x0cb6: 'sh', 0x0cb7: 'sh', 0x0cb8: 's', 0x0cb9: 'h',
};

const KN_MATRAS: Record<number, string> = {
  0x0cbe: 'a', 0x0cbf: 'i', 0x0cc0: 'ee', 0x0cc1: 'u', 0x0cc2: 'oo',
  0x0cc6: 'e', 0x0cc7: 'e', 0x0cc8: 'ai', 0x0cca: 'o', 0x0ccb: 'o',
  0x0ccc: 'au',
};

const KN_VOWELS: Record<number, string> = {
  0x0c85: 'a', 0x0c86: 'aa', 0x0c87: 'i', 0x0c88: 'ee', 0x0c89: 'u',
  0x0c8a: 'oo', 0x0c8e: 'e', 0x0c8f: 'e', 0x0c90: 'ai', 0x0c92: 'o',
  0x0c93: 'o', 0x0c94: 'au',
};

function kannadaFallbackToEnglish(knText: string): string {
  let out = '';
  for (let i = 0; i < knText.length; i++) {
    const code = knText.charCodeAt(i);
    if (KN_CONSONANTS[code]) {
      const base = KN_CONSONANTS[code];
      const next = knText.charCodeAt(i + 1);
      if (next === 0x0ccd) {
        // Virama
        out += base;
        i += 1;
      } else if (KN_MATRAS[next]) {
        out += base + KN_MATRAS[next];
        i += 1;
      } else {
        out += base + 'a';
      }
    } else if (KN_VOWELS[code]) {
      out += KN_VOWELS[code];
    } else if (code === 0x0c82) {
      out += 'n';
    } else {
      out += knText[i];
    }
  }
  return out.charAt(0).toUpperCase() + out.slice(1);
}

/**
 * Normalizes a raw user-typed bol token (in English, Kannada, or Devanagari)
 * into a canonical bol ID if recognized, or keeps the trimmed raw token.
 */
export function normalizeBolToken(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  if (trimmed === '-' || trimmed === '—' || trimmed === 'S' || trimmed === 'ऽ') {
    return 'avagraha';
  }
  const direct = ALIAS_TO_BOL_ID[trimmed] ?? ALIAS_TO_BOL_ID[trimmed.toLowerCase()];
  if (direct) return direct;

  return trimmed;
}

/**
 * Decomposes a compound bol string into the minimum number of canonical BolDefinitions
 * (e.g. "dhatirakita" -> ["dha", "tirakita"] rather than ["dhati", "ra", "ki", "ta"]).
 */
function tryDecomposeCompound(token: string): BolDefinition[] | null {
  const normalizedInput = token.trim();
  const lower = normalizedInput.toLowerCase();
  const n = lower.length;
  if (n === 0) return null;

  const dp: Array<BolDefinition[] | null> = Array(n + 1).fill(null);
  dp[0] = [];

  for (let i = 0; i < n; i++) {
    const current = dp[i];
    if (!current) continue;

    for (const c of COMPOUND_CANDIDATES) {
      if (lower.startsWith(c.key, i) || normalizedInput.startsWith(c.key, i)) {
        const nextIdx = i + c.key.length;
        if (nextIdx <= n) {
          const candidatePath = [...current, BOL_BY_ID[c.id]];
          const existing = dp[nextIdx];
          if (!existing || candidatePath.length < existing.length) {
            dp[nextIdx] = candidatePath;
          }
        }
      }
    }
  }

  return dp[n] && dp[n]!.length > 0 ? dp[n] : null;
}

/**
 * Renders any canonical bol ID or custom raw bol string into the active script (`en` | `kn` | `hi`).
 */
export function renderBol(token: string, script: ScriptCode): string {
  const trimmed = token.trim();
  if (!trimmed) return '';

  const canonicalId = ALIAS_TO_BOL_ID[trimmed] ?? ALIAS_TO_BOL_ID[trimmed.toLowerCase()];
  if (canonicalId && BOL_BY_ID[canonicalId]) {
    return BOL_BY_ID[canonicalId][script];
  }

  // Try compound decomposition (e.g. DhaTiRaKiTa -> Dha + TiRaKiTa)
  const decomposed = tryDecomposeCompound(trimmed);
  if (decomposed) {
    return decomposed.map((d) => d[script]).join('');
  }

  // Phonetic fallback across all 3 scripts
  const srcScript = detectInputScript(trimmed);
  if (srcScript === script) return trimmed;

  if (srcScript === 'en') {
    return script === 'kn'
      ? englishFallbackToIndic(trimmed, 'kn')
      : englishFallbackToIndic(trimmed, 'hi');
  }
  if (srcScript === 'kn') {
    return script === 'hi' ? kannadaToDevanagari(trimmed) : kannadaFallbackToEnglish(trimmed);
  }
  // srcScript === 'hi'
  const asKn = devanagariToKannada(trimmed);
  return script === 'kn' ? asKn : kannadaFallbackToEnglish(asKn);
}

/**
 * Converts a Bhari (voiced/bayan) bol token into its Khali (unvoiced/open) counterpart.
 */
export function toKhaliBol(token: string): string {
  const trimmed = token.trim();
  if (!trimmed) return '';
  const canonicalId = ALIAS_TO_BOL_ID[trimmed] ?? ALIAS_TO_BOL_ID[trimmed.toLowerCase()];
  if (canonicalId && BOL_BY_ID[canonicalId]) {
    return BOL_BY_ID[canonicalId].khaliId ?? canonicalId;
  }
  const decomposed = tryDecomposeCompound(trimmed);
  if (decomposed) {
    return decomposed
      .map((d) => {
        const khali = d.khaliId ? BOL_BY_ID[d.khaliId] : d;
        return khali.en;
      })
      .join('');
  }
  return token;
}

/**
 * Parses a matra cell input string (space or comma separated subdivisions inside 1 matra)
 * into canonical bol tokens. E.g. "dha tirakita" -> ["dha", "tirakita"]
 */
export function parseCellInput(input: string): string[] {
  const cleaned = input.trim();
  if (!cleaned) return [];
  return cleaned
    .split(/[\s,]+/)
    .map((part) => normalizeBolToken(part))
    .filter(Boolean);
}

/**
 * Parses a full line of bols separated by `|` (matra or vibhag separators) or spaces into matra cells.
 * Supports bracketed subdivisions like `[Dha Ti]` or hyphenated `Dha-Ti` as a single matra cell!
 */
export function parseBulkBolLine(line: string): string[][] {
  const cleaned = line
    .replace(/\|/g, ' ')
    .trim();
  if (!cleaned) return [];

  // Match bracketed groups `[dha ti]` as 1 matra cell, or whitespace-delimited tokens
  const cellMatches = cleaned.match(/\[[^\]]+\]|\S+/g) ?? [];

  return cellMatches.map((chunk) => {
    if (chunk.startsWith('[') && chunk.endsWith(']')) {
      return parseCellInput(chunk.slice(1, -1));
    }
    if (chunk.includes('+') || (chunk.includes('-') && chunk.length > 1)) {
      return chunk
        .split(/[+-]+/)
        .map((s) => normalizeBolToken(s))
        .filter(Boolean);
    }
    return [normalizeBolToken(chunk)];
  });
}
