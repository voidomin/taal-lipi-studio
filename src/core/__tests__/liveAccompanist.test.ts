import { describe, expect, it } from 'vitest';
import {
  beatsUntilNextSam,
  buildLayakariTrainerCells,
  buildMukhdaPickup,
  buildSmartAutoTihai,
  getLaggiPatternForTaal,
  LAYAKARI_TRAINER_OPTIONS,
  PHASE2_LAYAKARI_IDS,
} from '../taals/liveAccompanist';
import { TAAL_BY_ID } from '../taals/taals';

describe('Phase 2 Live Accompanist & Layakari Trainer', () => {
  it('returns curated Laggi patterns for Keherwa, Dadra, and compatible 6/8-beat taals', () => {
    const keherwa = getLaggiPatternForTaal('keherwa', 8);
    expect(keherwa).not.toBeNull();
    expect(keherwa?.cells).toHaveLength(8);

    const dadra = getLaggiPatternForTaal('dadra', 6);
    expect(dadra).not.toBeNull();
    expect(dadra?.cells).toHaveLength(6);

    const generic8 = getLaggiPatternForTaal('custom-8', 8);
    expect(generic8?.cells).toHaveLength(8);

    const generic6 = getLaggiPatternForTaal('custom-6', 6);
    expect(generic6?.cells).toHaveLength(6);

    // Teentaal (16 matras) does not expose a Laggi fallback
    expect(getLaggiPatternForTaal('teentaal', 16)).toBeNull();
  });

  it('computes beatsUntilNextSam accurately across cycle boundaries', () => {
    expect(beatsUntilNextSam(0, 16)).toBe(16);
    expect(beatsUntilNextSam(8, 16)).toBe(8);
    expect(beatsUntilNextSam(15, 16)).toBe(1);
    expect(beatsUntilNextSam(16, 16)).toBe(16);
    expect(beatsUntilNextSam(2, 6)).toBe(4);
  });

  it('builds Any-Beat Mukhda pickups that land dead-on Beat 1 (Sam)', () => {
    // Teentaal beat 9 (step 8) -> 8 beats left -> 8-beat Mukhda starting immediately
    const m8 = buildMukhdaPickup(16, 8);
    expect(m8.length).toBe(8);
    expect(m8.waitBeats).toBe(0);
    expect((m8.triggerStep + m8.length) % 16).toBe(0);

    // Teentaal beat 1 (step 0) -> 16 beats left -> waits 8, plays 8-beat Mukhda into Sam
    const m16 = buildMukhdaPickup(16, 0);
    expect(m16.length).toBe(8);
    expect(m16.waitBeats).toBe(8);
    expect((m16.triggerStep + m16.length) % 16).toBe(0);

    // Teentaal beat 12 (step 11) -> 5 beats left -> picks 4-beat Mukhda, waits 1
    const m4 = buildMukhdaPickup(16, 11);
    expect(m4.length).toBe(4);
    expect(m4.waitBeats).toBe(1);
    expect((m4.triggerStep + m4.length) % 16).toBe(0);

    // Teentaal beat 14 (step 13) -> 3 beats left -> picks 2-beat Mohra
    const m2 = buildMukhdaPickup(16, 13);
    expect(m2.length).toBe(2);
    expect(m2.waitBeats).toBe(1);
    expect((m2.triggerStep + m2.length) % 16).toBe(0);

    // Teentaal beat 16 (step 15) -> 1 beat left -> 1-beat tirakita
    const m1 = buildMukhdaPickup(16, 15);
    expect(m1.length).toBe(1);
    expect(m1.waitBeats).toBe(0);
    expect((m1.triggerStep + m1.length) % 16).toBe(0);

    // Explicit preferred length respected when it fits
    const mp = buildMukhdaPickup(16, 8, 4);
    expect(mp.length).toBe(4);
    expect(mp.waitBeats).toBe(4);
    expect((mp.triggerStep + mp.length) % 16).toBe(0);
  });

  it('builds Smart Auto-Tihai resolving dead-on Sam (both Damdar and Bedam)', () => {
    // Classic 11-beat Teentaal Damdar Tihai triggered on Beat 6 (step 5 -> 11 beats left)
    const damdar = buildSmartAutoTihai(16, 5, {
      preferDamdar: true,
      includeSamHit: true,
    });
    expect(damdar.isBedam).toBe(false);
    expect(damdar.pallaUnits).toBe(3);
    expect(damdar.damUnits).toBe(1);
    expect(damdar.cells).toHaveLength(11);
    // Final stroke lands on Beat 1 (step % 16 === 0)
    expect((damdar.triggerStep + damdar.cells.length - 1) % 16).toBe(0);

    // Live fill variant omits the final Sam beat so the engine Sam plays directly
    const damdarFill = buildSmartAutoTihai(16, 5, {
      preferDamdar: true,
      includeSamHit: false,
    });
    expect(damdarFill.cells).toHaveLength(10);
    expect((damdarFill.triggerStep + damdarFill.cells.length) % 16).toBe(0);

    // Solved Bedam variant on a shorter remaining span
    const bedam = buildSmartAutoTihai(16, 9, {
      preferDamdar: false,
      includeSamHit: true,
    });
    expect(bedam.cells.length).toBeGreaterThanOrEqual(3);
    expect((bedam.triggerStep + bedam.cells.length - 1) % 16).toBe(0);

    // Very short remaining span (< 5 beats) wraps cleanly into next cycle's Sam
    const wrap = buildSmartAutoTihai(8, 6, {
      preferDamdar: true,
      includeSamHit: true,
    });
    expect(wrap.cells.length).toBeGreaterThanOrEqual(3);
    expect((wrap.triggerStep + wrap.cells.length - 1) % 8).toBe(0);
  });

  it('exposes exactly the 5 Phase 2 Layakari trainer modes without Sawal-Jawab', () => {
    expect(PHASE2_LAYAKARI_IDS).toEqual([
      'barabar',
      'aad',
      'dugun',
      'tigun',
      'chaugun',
    ]);
    expect(LAYAKARI_TRAINER_OPTIONS.map((o) => o.badge)).toEqual([
      '1×',
      '1.5×',
      '2×',
      '3×',
      '4×',
    ]);

    const teentaal = TAAL_BY_ID.teentaal;
    const barabar = buildLayakariTrainerCells(teentaal.theka, 'barabar');
    expect(barabar).toHaveLength(16);
    expect(barabar[0]).toEqual(teentaal.theka[0]);

    const aad = buildLayakariTrainerCells(teentaal.theka, 'aad');
    expect(aad).toHaveLength(16);

    const dugun = buildLayakariTrainerCells(teentaal.theka, 'dugun');
    expect(dugun).toHaveLength(16);
    expect(dugun[0]).toHaveLength(2);

    const tigun = buildLayakariTrainerCells(teentaal.theka, 'tigun');
    expect(tigun).toHaveLength(16);
    expect(tigun[0]).toHaveLength(3);

    const chaugun = buildLayakariTrainerCells(teentaal.theka, 'chaugun');
    expect(chaugun).toHaveLength(16);
    expect(chaugun[0]).toHaveLength(4);
  });
});
