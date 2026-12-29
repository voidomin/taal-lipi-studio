export const HD_AUDIO_CACHE_NAME = 'taal-lipi-audio-v11';

export interface OfflinePackStatus {
  supported: boolean;
  cachedCount: number;
  totalCount: number;
  isComplete: boolean;
}

/**
 * Fetches the authoritative list of HD studio sample URLs directly from `/sw.js`
 * (or falls back to CacheStorage inspection) so the UI can show real offline readiness
 * and let musicians pre-cache all 217+ HD stems with one tap before going offline!
 */
async function fetchManifestAudioUrls(): Promise<string[]> {
  try {
    const res = await fetch('/sw.js', { cache: 'no-cache' });
    if (!res.ok) return [];
    const text = await res.text();
    const match = text.match(/const CORE_AUDIO_URLS = \[([\s\S]*?)\];/);
    if (!match) return [];
    const urls: string[] = [];
    const re = /'([^']+)'/g;
    let m: RegExpExecArray | null;
    while ((m = re.exec(match[1])) !== null) {
      urls.push(m[1]);
    }
    return urls;
  } catch {
    return [];
  }
}

export async function getOfflineHdPackStatus(): Promise<OfflinePackStatus> {
  if (typeof caches === 'undefined') {
    return { supported: false, cachedCount: 0, totalCount: 0, isComplete: false };
  }
  try {
    const urls = await fetchManifestAudioUrls();
    const cache = await caches.open(HD_AUDIO_CACHE_NAME);
    const keys = await cache.keys();
    const cachedPaths = new Set(
      keys.map((req) => {
        try {
          return new URL(req.url).pathname;
        } catch {
          return req.url;
        }
      })
    );
    const totalCount = urls.length > 0 ? urls.length : cachedPaths.size;
    const cachedCount =
      urls.length > 0
        ? urls.filter((u) => cachedPaths.has(u)).length
        : cachedPaths.size;
    return {
      supported: true,
      cachedCount,
      totalCount,
      isComplete: totalCount > 0 && cachedCount >= totalCount,
    };
  } catch {
    return { supported: false, cachedCount: 0, totalCount: 0, isComplete: false };
  }
}

export async function downloadOfflineHdPack(
  onProgress?: (done: number, total: number) => void
): Promise<OfflinePackStatus> {
  if (typeof caches === 'undefined') {
    return { supported: false, cachedCount: 0, totalCount: 0, isComplete: false };
  }
  const urls = await fetchManifestAudioUrls();
  const total = urls.length;
  if (total === 0) {
    return getOfflineHdPackStatus();
  }
  const cache = await caches.open(HD_AUDIO_CACHE_NAME);
  let done = 0;

  // Fetch in small parallel batches of 6 so mobile bandwidth stays smooth
  const batchSize = 6;
  for (let i = 0; i < urls.length; i += batchSize) {
    const slice = urls.slice(i, i + batchSize);
    await Promise.all(
      slice.map(async (url) => {
        try {
          const existing = await cache.match(url);
          if (!existing) {
            const res = await fetch(url);
            if (res.ok) {
              await cache.put(url, res);
            }
          }
        } catch {
          // Ignore single transient failure; user can re-tap to complete remaining files
        } finally {
          done += 1;
          onProgress?.(done, total);
        }
      })
    );
  }

  return getOfflineHdPackStatus();
}
