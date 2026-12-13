import { COMPOSED_KAYDA_PRESETS } from '../core/taals/prakarsAndRepertoire';
import { TablaComposition } from './schema';

const now = Date.now();

export const SEED_COMPOSITIONS: TablaComposition[] = COMPOSED_KAYDA_PRESETS.map(
  (preset, idx) => ({
    id: `seed-v2-${preset.id}`,
    instrument: 'tabla',
    title: preset.titles.en,
    type: preset.type,
    taalId: preset.taalId,
    gharana: preset.gharana,
    syllabusLevel: preset.syllabusLevel,
    defaultBpm: preset.defaultBpm,
    tags: [
      preset.type,
      preset.gharana.toLowerCase(),
      ...(preset.id.includes('guru-') ? ['guru-notebook'] : []),
      ...(preset.id.includes('prarambhik-') ? ['prarambhik'] : []),
    ],
    notes: preset.descriptions.en,
    isFavorite: idx < 3,
    createdAt: now - idx * 50000,
    updatedAt: now - idx * 50000,
    sections: [preset.kaydaSection, ...preset.paltas, preset.tihaiSection],
  })
);
