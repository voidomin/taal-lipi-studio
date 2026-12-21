import { CompositionSection, Gharana, TablaComposition, TablaCompositionType } from '../../db/schema';

interface CompactSharePayload {
  v: 1;
  t: string; // title
  y: TablaCompositionType;
  l: string; // taalId
  g: Gharana;
  b: number; // defaultBpm
  n: string; // notes
  s: Array<{
    r: CompositionSection['role'];
    t: string;
    m: CompositionSection['layaMultiplier'];
    c: string[][];
  }>;
}

function toBase64Url(utf8Str: string): string {
  const bytes = new TextEncoder().encode(utf8Str);
  let bin = '';
  bytes.forEach((b) => {
    bin += String.fromCharCode(b);
  });
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(b64url: string): string {
  const b64 = b64url.replace(/-/g, '+').replace(/_/g, '/');
  const pad = b64.length % 4 === 0 ? '' : '='.repeat(4 - (b64.length % 4));
  const bin = atob(b64 + pad);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) {
    bytes[i] = bin.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

export function encodeCompositionToShareUrl(
  comp: TablaComposition,
  baseUrl?: string
): string {
  const payload: CompactSharePayload = {
    v: 1,
    t: comp.title,
    y: comp.type,
    l: comp.taalId,
    g: comp.gharana,
    b: comp.defaultBpm,
    n: comp.notes ?? '',
    s: comp.sections.map((sec) => ({
      r: sec.role,
      t: sec.title,
      m: sec.layaMultiplier,
      c: sec.cells,
    })),
  };

  const encoded = toBase64Url(JSON.stringify(payload));
  const origin =
    baseUrl ??
    (typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}`
      : 'http://localhost:5173/');
  const url = new URL(origin);
  url.searchParams.set('bandish', encoded);
  return url.toString();
}

export function decodeCompositionFromShareParam(
  encoded: string
): TablaComposition | null {
  try {
    const parsed = JSON.parse(fromBase64Url(encoded)) as Partial<CompactSharePayload>;
    if (
      !parsed ||
      typeof parsed !== 'object' ||
      parsed.v !== 1 ||
      !Array.isArray(parsed.s) ||
      typeof parsed.t !== 'string' ||
      !parsed.t.trim()
    ) {
      return null;
    }
    const validTypes = [
      'kayda',
      'rela',
      'peshkar',
      'tukda',
      'chakradar',
      'paran',
      'gat',
      'uthan',
      'laggi',
      'tihai',
      'theka',
    ];
    const validGharanas: TablaComposition['gharana'][] = [
      'Delhi',
      'Ajrada',
      'Farrukhabad',
      'Lucknow',
      'Benares',
      'Punjab',
      'Traditional',
    ];
    const validRoles = ['kayda', 'palta', 'tihai', 'mukhra', 'body'];
    const now = Date.now();
    const safeSections = parsed.s
      .filter((sec) => sec && typeof sec === 'object' && Array.isArray(sec.c))
      .map((sec, idx) => {
        const safeMult =
          sec.m === 1 || sec.m === 2 || sec.m === 3 || sec.m === 4 ? sec.m : 2;
        const safeCells = sec.c
          .filter((cell) => Array.isArray(cell))
          .map((cell) => cell.map((tok) => String(tok ?? 'avagraha')).filter(Boolean));
        return {
          id: `sec-shared-${now}-${idx}`,
          role: (validRoles.includes(String(sec.r)) ? sec.r : 'body') as TablaComposition['sections'][number]['role'],
          title: typeof sec.t === 'string' && sec.t.trim() ? sec.t.slice(0, 120) : `Section ${idx + 1}`,
          layaMultiplier: safeMult,
          cells: safeCells.length > 0 ? safeCells : [['dha']],
        };
      });
    if (safeSections.length === 0) return null;
    const rawBpm = Number(parsed.b);
    const safeBpm = Number.isFinite(rawBpm) ? Math.max(12, Math.min(420, Math.round(rawBpm))) : 92;
    const safeGharana = validGharanas.includes(parsed.g as TablaComposition['gharana'])
      ? (parsed.g as TablaComposition['gharana'])
      : 'Delhi';

    return {
      id: `shared-${now}-${Math.random().toString(36).slice(2, 6)}`,
      instrument: 'tabla',
      title: parsed.t.trim().slice(0, 160),
      type: (validTypes.includes(String(parsed.y)) ? parsed.y : 'kayda') as TablaComposition['type'],
      taalId: typeof parsed.l === 'string' && parsed.l.trim() ? parsed.l.trim() : 'teentaal',
      gharana: safeGharana,
      defaultBpm: safeBpm,
      tags: ['shared'],
      notes: typeof parsed.n === 'string' ? parsed.n.slice(0, 2000) : '',
      isFavorite: true,
      createdAt: now,
      updatedAt: now,
      sections: safeSections,
    };
  } catch {
    return null;
  }
}
