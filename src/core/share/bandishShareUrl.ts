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
    const parsed = JSON.parse(fromBase64Url(encoded)) as CompactSharePayload;
    if (!parsed || parsed.v !== 1 || !Array.isArray(parsed.s) || !parsed.t) {
      return null;
    }
    const now = Date.now();
    return {
      id: `shared-${now}`,
      instrument: 'tabla',
      title: parsed.t,
      type: parsed.y ?? 'kayda',
      taalId: parsed.l ?? 'teentaal',
      gharana: parsed.g ?? 'Delhi',
      defaultBpm: parsed.b ?? 92,
      tags: ['shared'],
      notes: parsed.n ?? '',
      isFavorite: true,
      createdAt: now,
      updatedAt: now,
      sections: parsed.s.map((sec, idx) => ({
        id: `sec-shared-${now}-${idx}`,
        role: sec.r,
        title: sec.t,
        layaMultiplier: sec.m ?? 2,
        cells: sec.c,
      })),
    };
  } catch {
    return null;
  }
}
