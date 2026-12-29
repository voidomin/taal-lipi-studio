import Dexie, { Table } from 'dexie';
import { ThekaEnding, ThekaPrakar } from '../core/taals/prakarsAndRepertoire';
import { TaalDefinition } from '../core/taals/taals';
import { SEED_COMPOSITIONS } from './seedCompositions';
import {
  CustomStrokeRecord,
  PracticeAudioTake,
  RiyaazSessionLog,
  TablaComposition,
} from './schema';

class RiyaazStudioDB extends Dexie {
  compositions!: Table<TablaComposition, string>;
  riyaazLogs!: Table<RiyaazSessionLog, string>;
  customTaals!: Table<TaalDefinition, string>;
  customPrakars!: Table<ThekaPrakar, string>;
  customEndings!: Table<ThekaEnding, string>;
  customStrokes!: Table<CustomStrokeRecord, string>;
  practiceTakes!: Table<PracticeAudioTake, string>;

  constructor() {
    super('RiyaazStudioDB');
    this.version(1).stores({
      compositions: 'id, instrument, type, taalId, gharana, isFavorite, updatedAt',
    });
    this.version(2).stores({
      compositions: 'id, instrument, type, taalId, gharana, isFavorite, updatedAt',
      riyaazLogs: 'id, dateKey, taalId, compositionId, maxBpm, createdAt',
      customTaals: 'id, matras',
      customStrokes: 'category, updatedAt',
      practiceTakes: 'id, taalId, createdAt',
    });
    this.version(3).stores({
      compositions: 'id, instrument, type, taalId, gharana, isFavorite, updatedAt',
      riyaazLogs: 'id, dateKey, taalId, compositionId, maxBpm, createdAt',
      customTaals: 'id, matras',
      customPrakars: 'id, taalId',
      customEndings: 'id, taalId',
      customStrokes: 'category, updatedAt',
      practiceTakes: 'id, taalId, createdAt',
    });
  }
}

export const db = new RiyaazStudioDB();

let seededPromise: Promise<void> | null = null;
const INITIAL_SEEDED_KEY = 'taal_lipi_initial_seeded_v1';
const NOTEBOOK_FIX_SYNC_KEY = 'taal_lipi_notebook_fix_sync_v5';

export function ensureSeeded(): Promise<void> {
  if (!seededPromise) {
    seededPromise = (async () => {
      const existing = await db.compositions.toArray();
      const existingMap = new Map(existing.map((c) => [c.id, c]));
      const alreadySeededOnce =
        typeof localStorage !== 'undefined' &&
        localStorage.getItem(INITIAL_SEEDED_KEY) === '1';

      // Only bulk-insert missing seeds on first launch so user-deleted built-ins stay deleted!
      if (!alreadySeededOnce || existing.length === 0) {
        const missingSeeds = SEED_COMPOSITIONS.filter((s) => !existingMap.has(s.id));
        if (missingSeeds.length > 0) {
          await db.compositions.bulkPut(missingSeeds);
        }
        if (typeof localStorage !== 'undefined') {
          localStorage.setItem(INITIAL_SEEDED_KEY, '1');
        }
      }

      // Refresh corrected Guru Notebook seeded presets once for existing local DBs
      const needsNotebookSync =
        typeof localStorage !== 'undefined' &&
        !localStorage.getItem(NOTEBOOK_FIX_SYNC_KEY);
      // Non-destructively backfill syllabusLevel on older seeded records
      const levelUpdates: TablaComposition[] = [];
      for (const seed of SEED_COMPOSITIONS) {
        const cur = existingMap.get(seed.id);
        if (needsNotebookSync && cur && seed.id.includes('preset-guru-')) {
          levelUpdates.push({ ...seed, isFavorite: cur.isFavorite });
          continue;
        }
        if (cur && !cur.syllabusLevel && seed.syllabusLevel) {
          levelUpdates.push({ ...cur, syllabusLevel: seed.syllabusLevel });
        }
      }
      if (levelUpdates.length > 0) {
        await db.compositions.bulkPut(levelUpdates);
      }
      if (needsNotebookSync && typeof localStorage !== 'undefined') {
        localStorage.setItem(NOTEBOOK_FIX_SYNC_KEY, '1');
      }
    })();
  }
  return seededPromise;
}

const TRASH_COMPOSITIONS_STORAGE_KEY = 'taal_lipi_trash_compositions_v1';
const MAX_TRASH_ENTRIES = 25;

const PORTABLE_LOCAL_PREF_KEYS = [
  'taal_lipi_setlist_v1',
  'taal_lipi_endings_v1',
  'taal_lipi_studio_prefs_v1',
  'taal_lipi_custom_nagmas_v1',
  'taal_lipi_theme',
  'taal_lipi_script',
  'taal_lipi_role',
  'taal_lipi_mic_latency_ms',
  'taal_lipi_hand_colors',
  'taal_lipi_nikas',
] as const;

export interface DeletedCompositionEntry {
  composition: TablaComposition;
  deletedAt: number;
}

function readTrashEntries(): DeletedCompositionEntry[] {
  try {
    if (typeof localStorage === 'undefined') return [];
    const raw = localStorage.getItem(TRASH_COMPOSITIONS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((item) => item && item.composition && typeof item.composition.id === 'string')
      : [];
  } catch {
    return [];
  }
}

function writeTrashEntries(entries: DeletedCompositionEntry[]): void {
  try {
    if (typeof localStorage === 'undefined') return;
    localStorage.setItem(
      TRASH_COMPOSITIONS_STORAGE_KEY,
      JSON.stringify(entries.slice(0, MAX_TRASH_ENTRIES))
    );
  } catch {
    // Ignore storage quota errors
  }
}

export const compositionRepo = {
  async save(comp: TablaComposition): Promise<void> {
    await db.compositions.put({
      ...comp,
      updatedAt: Date.now(),
    });
  },

  async remove(id: string): Promise<DeletedCompositionEntry | null> {
    const existing = await db.compositions.get(id);
    await db.compositions.delete(id);
    if (!existing) return null;

    const entry: DeletedCompositionEntry = {
      composition: existing,
      deletedAt: Date.now(),
    };
    const nextTrash = [
      entry,
      ...readTrashEntries().filter((item) => item.composition.id !== id),
    ];
    writeTrashEntries(nextTrash);
    return entry;
  },

  getDeletedCompositions(): DeletedCompositionEntry[] {
    return readTrashEntries();
  },

  async restoreDeletedComposition(id: string): Promise<TablaComposition | null> {
    const entries = readTrashEntries();
    const found = entries.find((item) => item.composition.id === id);
    if (!found) return null;

    const restored: TablaComposition = {
      ...found.composition,
      updatedAt: Date.now(),
    };
    await db.compositions.put(restored);
    writeTrashEntries(entries.filter((item) => item.composition.id !== id));
    return restored;
  },

  clearDeletedTrash(): void {
    writeTrashEntries([]);
  },

  getMissingSeedCompositions(existingIds: Iterable<string>): TablaComposition[] {
    const existingSet = new Set(existingIds);
    return SEED_COMPOSITIONS.filter((seed) => !existingSet.has(seed.id));
  },

  async restoreMissingBuiltIns(): Promise<TablaComposition[]> {
    const existing = await db.compositions.toArray();
    const existingIds = new Set(existing.map((c) => c.id));
    const missing = SEED_COMPOSITIONS.filter((seed) => !existingIds.has(seed.id));
    if (missing.length > 0) {
      await db.compositions.bulkPut(missing);
      const missingIds = new Set(missing.map((m) => m.id));
      writeTrashEntries(
        readTrashEntries().filter((item) => !missingIds.has(item.composition.id))
      );
    }
    return missing;
  },

  async saveCustomTaal(taal: TaalDefinition): Promise<void> {
    await db.customTaals.put({ ...taal, isCustom: true });
  },

  async deleteCustomTaal(id: string): Promise<void> {
    await db.customTaals.delete(id);
  },

  async saveCustomPrakar(prakar: ThekaPrakar): Promise<void> {
    await db.customPrakars.put({ ...prakar, source: 'custom' });
  },

  async deleteCustomPrakar(id: string): Promise<void> {
    await db.customPrakars.delete(id);
  },

  async saveCustomEnding(ending: ThekaEnding): Promise<void> {
    await db.customEndings.put({ ...ending, source: 'custom' });
  },

  async deleteCustomEnding(id: string): Promise<void> {
    await db.customEndings.delete(id);
  },

  async logRiyaazSession(entry: Omit<RiyaazSessionLog, 'id' | 'dateKey' | 'createdAt'>): Promise<void> {
    if (entry.durationSec < 5 && entry.avartansPlayed < 1) return;
    const now = Date.now();
    const d = new Date(now);
    const dateKey = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
      d.getDate()
    ).padStart(2, '0')}`;
    await db.riyaazLogs.put({
      ...entry,
      id: `log-${now}-${Math.random().toString(36).slice(2, 6)}`,
      dateKey,
      createdAt: now,
    });
  },

  async saveCustomStroke(record: CustomStrokeRecord): Promise<void> {
    await db.customStrokes.put(record);
  },

  async removeCustomStroke(category: string): Promise<void> {
    await db.customStrokes.delete(category);
  },

  async savePracticeTake(take: PracticeAudioTake): Promise<void> {
    await db.practiceTakes.put(take);
  },

  async deletePracticeTake(id: string): Promise<void> {
    await db.practiceTakes.delete(id);
  },

  async exportLibraryJson(): Promise<string> {
    const all = await db.compositions.orderBy('updatedAt').reverse().toArray();
    const customTaals = await db.customTaals.toArray();
    const customPrakars = await db.customPrakars.toArray();
    const customEndings = await db.customEndings.toArray();
    const logs = await db.riyaazLogs.orderBy('createdAt').reverse().toArray();
    const localPreferences: Record<string, string> = {};
    if (typeof localStorage !== 'undefined') {
      for (const key of PORTABLE_LOCAL_PREF_KEYS) {
        const val = localStorage.getItem(key);
        if (val !== null) localPreferences[key] = val;
      }
    }
    return JSON.stringify(
      {
        studio: 'Taal Lipi — Hindustani Composition Studio',
        version: 4,
        exportedAt: new Date().toISOString(),
        compositions: all,
        customTaals,
        customPrakars,
        customEndings,
        riyaazLogs: logs,
        localPreferences,
      },
      null,
      2
    );
  },

  async importLibraryJson(rawJson: string): Promise<number> {
    const parsed = JSON.parse(rawJson);
    const isValidRecordWithId = (x: unknown): x is { id: string } =>
      Boolean(x && typeof x === 'object' && typeof (x as { id?: unknown }).id === 'string');

    const rawList = Array.isArray(parsed)
      ? parsed
      : Array.isArray(parsed?.compositions)
        ? parsed.compositions
        : [];
    const list: TablaComposition[] = rawList.filter(
      (c: unknown): c is TablaComposition =>
        isValidRecordWithId(c) &&
        typeof (c as TablaComposition).title === 'string' &&
        typeof (c as TablaComposition).taalId === 'string' &&
        Array.isArray((c as TablaComposition).sections)
    );
    const customTaals = Array.isArray(parsed?.customTaals)
      ? (parsed.customTaals as TaalDefinition[]).filter(
          (t) => isValidRecordWithId(t) && typeof t.matras === 'number' && Array.isArray(t.theka)
        )
      : [];
    const customPrakars = Array.isArray(parsed?.customPrakars)
      ? (parsed.customPrakars as ThekaPrakar[]).filter(
          (p) => isValidRecordWithId(p) && typeof p.taalId === 'string' && Array.isArray(p.cells)
        )
      : [];
    const customEndings = Array.isArray(parsed?.customEndings)
      ? (parsed.customEndings as ThekaEnding[]).filter(
          (e) => isValidRecordWithId(e) && typeof e.taalId === 'string' && Array.isArray(e.cells)
        )
      : [];
    const riyaazLogs = Array.isArray(parsed?.riyaazLogs)
      ? (parsed.riyaazLogs as RiyaazSessionLog[]).filter(
          (l) => isValidRecordWithId(l) && typeof l.durationSec === 'number' && typeof l.dateKey === 'string'
        )
      : [];

    let importedCount = 0;
    await db.transaction(
      'rw',
      [db.compositions, db.customTaals, db.customPrakars, db.customEndings, db.riyaazLogs],
      async () => {
        if (customTaals.length > 0) {
          await db.customTaals.bulkPut(customTaals);
          importedCount += customTaals.length;
        }
        if (customPrakars.length > 0) {
          await db.customPrakars.bulkPut(customPrakars);
          importedCount += customPrakars.length;
        }
        if (customEndings.length > 0) {
          await db.customEndings.bulkPut(customEndings);
          importedCount += customEndings.length;
        }
        if (list.length > 0) {
          await db.compositions.bulkPut(list);
          importedCount += list.length;
        }
        if (riyaazLogs.length > 0) {
          await db.riyaazLogs.bulkPut(riyaazLogs);
          importedCount += riyaazLogs.length;
        }
      }
    );

    if (
      parsed?.localPreferences &&
      typeof parsed.localPreferences === 'object' &&
      typeof localStorage !== 'undefined'
    ) {
      for (const key of PORTABLE_LOCAL_PREF_KEYS) {
        const val = parsed.localPreferences[key];
        if (typeof val === 'string') {
          localStorage.setItem(key, val);
          importedCount += 1;
        }
      }
    }
    if (importedCount === 0) {
      throw new Error('No valid compositions or custom forms found in backup file.');
    }
    return importedCount;
  },
};

export function computeStreakDays(logs: RiyaazSessionLog[]): number {
  if (logs.length === 0) return 0;
  const uniqueDays = Array.from(new Set(logs.map((l) => l.dateKey)))
    .sort((a, b) => b.localeCompare(a));
  let streak = 0;
  const cursor = new Date();

  for (let i = 0; i < 365; i++) {
    const key = `${cursor.getFullYear()}-${String(cursor.getMonth() + 1).padStart(
      2,
      '0'
    )}-${String(cursor.getDate()).padStart(2, '0')}`;
    if (uniqueDays.includes(key)) {
      streak += 1;
    } else if (i > 0) {
      break;
    }
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}
