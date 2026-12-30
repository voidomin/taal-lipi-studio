import { describe, expect, it } from 'vitest';
import {
  adaptCellsToTaal,
  adaptCompositionToTaal,
  classifyBolFamily,
} from '../taals/universalAdapter';
import { TAAL_BY_ID } from '../taals/taals';
import { TablaComposition } from '../../db/schema';

describe('Universal Taal Phrase Adapter', () => {
  const teentaal16 = [
    ['dha'], ['dha'], ['tirakita'], ['dha'],
    ['dha'], ['dha'], ['tin'], ['na'],
    ['ta'], ['ta'], ['tirakita'], ['ta'],
    ['dha'], ['dha'], ['dhin'], ['na'],
  ];

  it('classifies compositions into canonical Bol Families', () => {
    expect(classifyBolFamily(teentaal16, 'kayda').id).toBe('tirakita');
    expect(classifyBolFamily([['dha', 'tete'], ['dha', 'tete']], 'kayda').id).toBe('tete_tite');
    expect(classifyBolFamily([['dhati'], ['gena'], ['tati'], ['gena']], 'laggi').id).toBe('laggi_folk');
    expect(classifyBolFamily([['dhage'], ['na'], ['dhage'], ['na']], 'kayda').id).toBe('dhage_kinara');
    expect(classifyBolFamily([['dha']], 'tihai').id).toBe('tihai_cadence');
    expect(classifyBolFamily([['dha'], ['dhin']], 'kayda').id).toBe('foundation');
  });

  it('adapts 16-beat Teentaal phrases into Jhaptal, Ektaal, Rupak, Keherwa, and Dadra', () => {
    for (const id of ['jhaptaal', 'ektaal', 'rupak', 'keherwa', 'dadra']) {
      const target = TAAL_BY_ID[id];
      const vibhag = adaptCellsToTaal(teentaal16, target, 'vibhag_balance');
      expect(vibhag).toHaveLength(target.matras);

      const compressed = adaptCellsToTaal(teentaal16, target, 'layakari_compress');
      expect(compressed).toHaveLength(target.matras);
      // Preserves every token from source
      expect(compressed.flat().length).toBeGreaterThanOrEqual(teentaal16.flat().length);

      const cycle = adaptCellsToTaal(teentaal16, target, 'cycle_fit');
      expect(cycle.length % target.matras).toBe(0);
    }
  });

  it('preserves original composition without mutating it when adapting', () => {
    const sample: TablaComposition = {
      id: 'sample-1',
      title: 'Sample Kayda',
      taalId: 'teentaal',
      type: 'kayda',
      gharana: 'Delhi',
      instrument: 'tabla',
      tags: ['foundation'],
      notes: '',
      isFavorite: false,
      defaultBpm: 90,
      createdAt: 0,
      updatedAt: 0,
      sections: [
        {
          id: 's1',
          role: 'kayda',
          title: 'Theme',
          layaMultiplier: 1,
          cells: teentaal16,
        },
      ],
    };

    const adapted = adaptCompositionToTaal(sample, TAAL_BY_ID.jhaptaal, 'vibhag_balance');
    expect(adapted.taalId).toBe('jhaptaal');
    expect(adapted.sections[0].cells).toHaveLength(10);
    // Original untouched
    expect(sample.taalId).toBe('teentaal');
    expect(sample.sections[0].cells).toHaveLength(16);
    // Same taal returns original ref
    expect(adaptCompositionToTaal(sample, TAAL_BY_ID.teentaal)).toBe(sample);
  });
});
