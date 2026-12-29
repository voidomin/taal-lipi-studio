import { getFineTunedPitchHz, PitchName, TanpuraTuning } from './tanpuraDrone';

export interface SampleZoneEntry {
  file: string;
  naturalHz?: number; // Measured fundamental/dominant pitch for tuned Dayan strokes
  rmsTrim?: number;   // Per-take loudness leveling factor (keeps Bayan hits even on phone speakers)
}

/**
 * Multi-zone & round-robin manifest of real studio-recorded WAV samples in /samples/tabla/.
 * Measured pitches ensure Dayan tuning locks accurately to Sa with minimal pitch-shift!
 */
const SAMPLE_MANIFEST: Record<string, SampleZoneEntry[]> = {
  na: [
    { file: 'na_c_1.wav', naturalHz: 262.86 },
    { file: 'na_cs_1.wav', naturalHz: 278.36 },
    { file: 'na_d_1.wav', naturalHz: 288.56, rmsTrim: 0.68 },
    { file: 'na_ds_1.wav', naturalHz: 309.11 },
    { file: 'na_ds_2.wav', naturalHz: 309.11 },
    { file: 'na_ds_3.wav', naturalHz: 309.32 },
    { file: 'na_f_1.wav', naturalHz: 349.46 },
    { file: 'na_g_1.wav', naturalHz: 392.05 },
    { file: 'na_a_1.wav', naturalHz: 440.08 },
    { file: 'na_b_1.wav', naturalHz: 493.87 },
  ],
  ta: [
    { file: 'ta_c_1.wav', naturalHz: 262.86 },
    { file: 'na_cs_1.wav', naturalHz: 278.36 },
    { file: 'ta_d_1.wav', naturalHz: 293.70 },
    { file: 'na_ds_1.wav', naturalHz: 309.11 },
    { file: 'na_ds_2.wav', naturalHz: 309.11 },
    { file: 'ta_f_1.wav', naturalHz: 349.47 },
    { file: 'ta_g_1.wav', naturalHz: 392.05 },
    { file: 'ta_a_1.wav', naturalHz: 440.08 },
    { file: 'ta_b_1.wav', naturalHz: 493.87 },
  ],
  tin: [
    { file: 'tin_c_1.wav', naturalHz: 262.74 },
    { file: 'tin_cs_1.wav', naturalHz: 278.32 },
    { file: 'tin_d_1.wav', naturalHz: 288.4 },
    { file: 'tin_ds_1.wav', naturalHz: 310.08 },
    { file: 'tin_ds_2.wav', naturalHz: 310.16 },
    { file: 'tin_f_1.wav', naturalHz: 349.46 },
    { file: 'tin_g_1.wav', naturalHz: 392.01 },
    { file: 'tin_a_1.wav', naturalHz: 439.95 },
    { file: 'tin_b_1.wav', naturalHz: 493.86 },
  ],
  tun: [
    { file: 'tun_c_1.wav', naturalHz: 261.85 },
    { file: 'tun_cs_1.wav', naturalHz: 284.84 },
    { file: 'tun_ds_1.wav', naturalHz: 305.7 },
    { file: 'tun_ds_2.wav', naturalHz: 317.69 },
    { file: 'tun_f_1.wav', naturalHz: 348.57 },
    { file: 'tun_g_1.wav', naturalHz: 391.68 },
    { file: 'tun_a_1.wav', naturalHz: 439.82 },
    { file: 'tun_b_1.wav', naturalHz: 493.91 },
  ],
  ti: [
    { file: 'ti_1.wav' },
    { file: 'ti_2.wav' },
    { file: 'ti_3.wav' },
  ],
  ra: [
    { file: 'ra_1.wav', rmsTrim: 1.22 },
    { file: 'ra_2.wav', rmsTrim: 0.84 },
  ],
  tta: [
    { file: 'tta_1.wav', rmsTrim: 0.82 },
    { file: 'tta_2.wav', rmsTrim: 1.14 },
    { file: 'tta_3.wav', rmsTrim: 1.14 },
  ],
  ge: [
    { file: 'ge_1.wav' },
    { file: 'ge_2.wav', rmsTrim: 1.18 },
    { file: 'ge_3.wav', rmsTrim: 0.74 },
    { file: 'ge_4.wav' },
  ],
  ga: [
    { file: 'ga_1.wav' },
    { file: 'ga_2.wav' },
  ],
  ke: [
    { file: 'ke_1.wav' },
    { file: 'ke_2.wav' },
    { file: 'ke_3.wav' },
  ],
  kat: [
    { file: 'kat_1.wav', rmsTrim: 1.18 },
    { file: 'kat_2.wav', rmsTrim: 0.86 },
  ],
  ghungroo: [
    { file: 'ghungroo.wav' },
  ],
  manjeera: [
    { file: 'manjeera_open.mp3' },
    { file: 'manjeera_closed.mp3' },
  ],
  ir: [
    { file: 'practice_ir.wav' },
    { file: 'baithak_ir.wav' },
    { file: 'darbar_ir.wav' },
  ],
  tanpura: [
    { file: 'tanpura_g.mp3', naturalHz: 131.25 },  // Pa-Sa-Sa-Sa (G3-C4-C4-C3, Sa = C3)
    { file: 'tanpura_ma.mp3', naturalHz: 131.25 }, // Ma-Sa-Sa-Sa (F3-C4-C4-C3, Sa = C3)
    { file: 'tanpura_ni.mp3', naturalHz: 131.25 }, // Ni-Sa-Sa-Sa (B3-C4-C4-C3, Sa = C3)
    { file: 'tanpura_sa.mp3', naturalHz: 131.25 }, // Sa-Sa-Sa-Sa (C4-C4-C4-C3, Sa = C3)
  ],
};

export type TanpuraRootId = 'c3' | 'ds3' | 'fs3' | 'a3';

interface TanpuraRootSpec {
  id: TanpuraRootId;
  naturalHz: number;
  gainTrim: number;
  urls: Record<TanpuraTuning, string>;
}

const TANPURA_ROOT_SPECS: Record<TanpuraRootId, TanpuraRootSpec> = {
  c3: {
    id: 'c3',
    naturalHz: 131.25,
    gainTrim: 0.94,
    urls: {
      PA: '/samples/tabla/tanpura_g.mp3',
      MA: '/samples/tabla/tanpura_ma.mp3',
      NI: '/samples/tabla/tanpura_ni.mp3',
      SA: '/samples/tabla/tanpura_sa.mp3',
    },
  },
  ds3: {
    id: 'ds3',
    naturalHz: 155.56,
    gainTrim: 1.08,
    urls: {
      PA: '/samples/tanpura/ds3_pa.mp3',
      MA: '/samples/tanpura/ds3_ma.mp3',
      NI: '/samples/tanpura/ds3_ni.mp3',
      SA: '/samples/tanpura/ds3_sa.mp3',
    },
  },
  fs3: {
    id: 'fs3',
    naturalHz: 185.0,
    gainTrim: 1.13,
    urls: {
      PA: '/samples/tanpura/fs3_pa.mp3',
      MA: '/samples/tanpura/fs3_ma.mp3',
      NI: '/samples/tanpura/fs3_ni.mp3',
      SA: '/samples/tanpura/fs3_sa.mp3',
    },
  },
  a3: {
    id: 'a3',
    naturalHz: 220.0,
    gainTrim: 1.2,
    urls: {
      PA: '/samples/tanpura/a3_pa.mp3',
      MA: '/samples/tanpura/a3_ma.mp3',
      NI: '/samples/tanpura/a3_ni.mp3',
      SA: '/samples/tanpura/a3_sa.mp3',
    },
  },
};

export function resolveNearestTanpuraRoot(
  pitch: PitchName = 'C#',
  fineTuneCents = 0
): TanpuraRootId {
  const targetHz = getFineTunedPitchHz(pitch, fineTuneCents);
  let bestId: TanpuraRootId = 'c3';
  let bestAbsCents = Infinity;
  for (const spec of Object.values(TANPURA_ROOT_SPECS)) {
    const absCents = Math.abs(1200 * Math.log2(targetHz / spec.naturalHz));
    if (absCents < bestAbsCents) {
      bestAbsCents = absCents;
      bestId = spec.id;
    }
  }
  return bestId;
}

export type AcousticSpaceId = 'practice_room' | 'baithak_hall' | 'darbar_hall';

export type SampleStrokeCategory =
  | 'na'
  | 'ta'
  | 'tin'
  | 'tun'
  | 'ti'
  | 'ra'
  | 'tta'
  | 'ge'
  | 'ga'
  | 'ke'
  | 'kat'
  | 'ghungroo';

export class RealTablaSampleBank {
  private buffers = new Map<string, AudioBuffer>();
  private tanpuraRootBuffers = new Map<string, AudioBuffer>();
  private tanpuraRootPromises = new Map<TanpuraRootId, Promise<void>>();
  private customBuffers = new Map<string, AudioBuffer>();
  private loadingPromise: Promise<void> | null = null;
  private isLoaded = false;
  private roundRobinCounters = new Map<string, number>();
  private roomImpulse: AudioBuffer | null = null;
  private baithakBalanced = false;

  public setCustomStrokeBuffer(category: string, buffer: AudioBuffer) {
    this.customBuffers.set(category, buffer);
  }

  public clearCustomStrokeBuffer(category: string) {
    this.customBuffers.delete(category);
  }

  public async preloadAll(ctx: AudioContext): Promise<void> {
    if (this.isLoaded) return;
    if (this.loadingPromise) return this.loadingPromise;

    const uniqueFiles = new Set<string>();
    Object.values(SAMPLE_MANIFEST).forEach((entries) =>
      entries.forEach((e) => uniqueFiles.add(e.file))
    );

    this.loadingPromise = (async () => {
      await Promise.all(
        Array.from(uniqueFiles).map(async (file) => {
          try {
            const resp = await fetch(`/samples/tabla/${file}`);
            if (!resp.ok) return;
            const arr = await resp.arrayBuffer();
            const decoded = await ctx.decodeAudioData(arr);
            this.buffers.set(file, decoded);
            if (file.startsWith('tanpura_')) {
              this.tanpuraRootBuffers.set(`/samples/tabla/${file}`, decoded);
            }
          } catch {
            // Ignore in headless/test environments without fetch
          }
        })
      );
      this.tanpuraRootPromises.set('c3', Promise.resolve());
      this.isLoaded = true;
    })();

    return this.loadingPromise;
  }

  /**
   * Lazily fetches & decodes ONLY the nearest Miraj Tanpura root bank (`c3`, `ds3`, `fs3`, or `a3`)
   * for the active `Sa` pitch — keeping max pitch-stretch <= ±100..200 cents with zero extra startup RAM!
   */
  public async preloadTanpuraForPitch(
    ctx: AudioContext,
    pitch: PitchName = 'C#',
    fineTuneCents = 0
  ): Promise<void> {
    const rootId = resolveNearestTanpuraRoot(pitch, fineTuneCents);
    const existing = this.tanpuraRootPromises.get(rootId);
    if (existing) return existing;

    const spec = TANPURA_ROOT_SPECS[rootId];
    const p = (async () => {
      await Promise.all(
        (Object.values(spec.urls) as string[]).map(async (url) => {
          if (this.tanpuraRootBuffers.has(url)) return;
          try {
            const resp = await fetch(url);
            if (!resp.ok) return;
            const arr = await resp.arrayBuffer();
            const decoded = await ctx.decodeAudioData(arr);
            this.tanpuraRootBuffers.set(url, decoded);
          } catch {
            // Graceful fallback to C3 root in test/offline environments
          }
        })
      );
    })();

    this.tanpuraRootPromises.set(rootId, p);
    return p;
  }

  public getTanpuraBuffer(
    tuning: TanpuraTuning = 'PA',
    pitch: PitchName = 'C#',
    fineTuneCents = 0
  ): { buffer: AudioBuffer; naturalHz: number; gainTrim: number } | null {
    const preferredRoot = resolveNearestTanpuraRoot(pitch, fineTuneCents);
    const candidateRoots: TanpuraRootId[] =
      preferredRoot === 'c3' ? ['c3'] : [preferredRoot, 'c3'];

    for (const rId of candidateRoots) {
      const spec = TANPURA_ROOT_SPECS[rId];
      const url = spec.urls[tuning] ?? spec.urls.PA;
      const buf =
        this.tanpuraRootBuffers.get(url) ??
        this.tanpuraRootBuffers.get(spec.urls.PA);
      if (buf) {
        return { buffer: buf, naturalHz: spec.naturalHz, gainTrim: spec.gainTrim };
      }
    }

    const legacyFile =
      tuning === 'MA'
        ? 'tanpura_ma.mp3'
        : tuning === 'NI'
          ? 'tanpura_ni.mp3'
          : tuning === 'SA'
            ? 'tanpura_sa.mp3'
            : 'tanpura_g.mp3';
    const legacyBuf =
      this.buffers.get(legacyFile) ?? this.buffers.get('tanpura_g.mp3');
    if (!legacyBuf) return null;
    return { buffer: legacyBuf, naturalHz: 131.25, gainTrim: 0.94 };
  }

  public getTanpuraSamples(
    pitch: PitchName = 'C#',
    fineTuneCents = 0
  ): Partial<Record<TanpuraTuning, { buffer: AudioBuffer; naturalHz: number; gainTrim: number }>> {
    const out: Partial<
      Record<TanpuraTuning, { buffer: AudioBuffer; naturalHz: number; gainTrim: number }>
    > = {};
    for (const tuning of ['PA', 'MA', 'NI', 'SA'] as TanpuraTuning[]) {
      const entry = this.getTanpuraBuffer(tuning, pitch, fineTuneCents);
      if (entry) out[tuning] = entry;
    }
    return out;
  }

  public getManjeeraBuffers(): { open: AudioBuffer | null; closed: AudioBuffer | null } {
    return {
      open: this.buffers.get('manjeera_open.mp3') ?? null,
      closed: this.buffers.get('manjeera_closed.mp3') ?? null,
    };
  }

  public getRoomImpulse(
    ctx: AudioContext,
    space: AcousticSpaceId = 'baithak_hall'
  ): AudioBuffer {
    const file =
      space === 'practice_room'
        ? 'practice_ir.wav'
        : space === 'darbar_hall'
          ? 'darbar_ir.wav'
          : 'baithak_ir.wav';
    const realIr = this.buffers.get(file) ?? this.buffers.get('baithak_ir.wav');
    if (realIr) {
      // Balance baithak_ir.wav (+1.63 dB left tilt) once in-place without clipping
      if (file === 'baithak_ir.wav' && !this.baithakBalanced && realIr.numberOfChannels >= 2) {
        const ch0 = realIr.getChannelData(0);
        const ch1 = realIr.getChannelData(1);
        let lSq = 0;
        let rSq = 0;
        for (let i = 0; i < ch0.length; i++) {
          lSq += ch0[i] * ch0[i];
          rSq += ch1[i] * ch1[i];
        }
        if (lSq > 0 && rSq > 0) {
          const target = Math.sqrt(lSq * rSq);
          const gL = Math.sqrt(target / lSq);
          const gR = Math.sqrt(target / rSq);
          for (let i = 0; i < ch0.length; i++) {
            ch0[i] *= gL;
            ch1[i] *= gR;
          }
        }
        this.baithakBalanced = true;
      }
      return realIr;
    }
    if (this.roomImpulse && this.roomImpulse.sampleRate === ctx.sampleRate) {
      return this.roomImpulse;
    }
    const sr = ctx.sampleRate;
    const len = Math.floor(sr * 0.36);
    const buf = ctx.createBuffer(2, len, sr);
    const earlyReflections = [
      { ms: 7.5, gainL: 0.32, gainR: 0.18 },
      { ms: 12.8, gainL: -0.16, gainR: 0.28 },
      { ms: 18.4, gainL: 0.22, gainR: -0.19 },
      { ms: 26.2, gainL: -0.14, gainR: 0.15 },
    ];
    for (let ch = 0; ch < 2; ch++) {
      const d = buf.getChannelData(ch);
      for (const er of earlyReflections) {
        const idx = Math.min(len - 1, Math.floor((er.ms / 1000) * sr));
        d[idx] += ch === 0 ? er.gainL : er.gainR;
      }
      let lp = 0;
      for (let i = Math.floor(0.006 * sr); i < len; i++) {
        const t = i / sr;
        const w = Math.random() * 2 - 1;
        lp = lp * 0.84 + w * 0.16;
        d[i] += lp * Math.exp(-t * 11.5) * 0.22;
      }
    }
    this.roomImpulse = buf;
    return buf;
  }

  /**
   * Selects the closest pitch-matched or round-robin real WAV buffer and calculates
   * exact fine-detune in cents so tuned Dayan strokes match `pitch` seamlessly.
   */
  public selectStrokeSample(
    category: SampleStrokeCategory,
    pitch: PitchName,
    fineTuneCents = 0
  ): { buffer: AudioBuffer; detuneCents: number; gainTrim?: number } | null {
    // Prefer user-imported custom stroke sample if configured!
    const customBuf = this.customBuffers.get(category);
    if (customBuf) {
      return { buffer: customBuf, detuneCents: fineTuneCents };
    }

    const entries = SAMPLE_MANIFEST[category];
    if (!entries || entries.length === 0) return null;

    const rr = (this.roundRobinCounters.get(category) ?? 0) + 1;
    this.roundRobinCounters.set(category, rr);

    // Tuned Dayan categories: pick closest naturalHz zone to minimize pitch stretching!
    if (category === 'na' || category === 'ta' || category === 'tin' || category === 'tun') {
      const baseSaMid = getFineTunedPitchHz(pitch, fineTuneCents) * 2;
      // Fold high keys (G4..B4) if closer to lower octave, or find closest semitone distance
      let bestCandidates: Array<{ entry: SampleZoneEntry; cents: number }> = [];

      for (const entry of entries) {
        if (!this.buffers.has(entry.file) || !entry.naturalHz) continue;
        // Consider target in middle register; if > +650 cents away, fold down an octave for natural skin tone
        let cents = 1200 * Math.log2(baseSaMid / entry.naturalHz);
        if (cents > 650) cents -= 1200;
        if (cents < -650) cents += 1200;
        bestCandidates.push({ entry, cents });
      }

      if (bestCandidates.length === 0) return null;

      // Sort by smallest absolute pitch shift
      bestCandidates.sort((a, b) => Math.abs(a.cents) - Math.abs(b.cents));
      const minAbs = Math.abs(bestCandidates[0].cents);
      // Group all recordings within 35 cents of the best zone for genuine round-robin variety!
      const closePool = bestCandidates.filter((c) => Math.abs(c.cents) <= minAbs + 35);
      const chosen = closePool[rr % closePool.length];
      const buffer = this.buffers.get(chosen.entry.file);
      if (!buffer) return null;

      // Add tiny human micro-variation (±3 cents) and apply per-take rmsTrim leveling
      const microHumanCents = ((rr % 3) - 1) * 2.5;
      return {
        buffer,
        detuneCents: chosen.cents + microHumanCents,
        gainTrim: chosen.entry.rmsTrim ?? 1.0,
      };
    }

    // Untuned / Percussive Bayan & Closed Syahi categories: pure round-robin with subtle human feel!
    const available = entries.filter((e) => this.buffers.has(e.file));
    if (available.length === 0) return null;
    const chosen = available[rr % available.length];
    const buffer = this.buffers.get(chosen.file)!;

    // Subtle organic pitch tracking on closed Dayan Syahi strokes (35% of tonic offset from C#)
    // so Te/Ra/Tta always feel tuned to the same physical Dayan drum!
    let detuneCents = ((rr % 3) - 1) * 8;
    if (category === 'ge') {
      detuneCents = ((rr % 4) - 1.5) * 9;
    } else if (category === 'ti' || category === 'ra' || category === 'tta') {
      const refCsHz = 277.18;
      const baseSaMid = getFineTunedPitchHz(pitch, fineTuneCents) * 2;
      let semiOffset = 1200 * Math.log2(baseSaMid / refCsHz);
      if (semiOffset > 600) semiOffset -= 1200;
      if (semiOffset < -600) semiOffset += 1200;
      detuneCents = semiOffset * 0.35 + ((rr % 3) - 1) * 7;
    }

    return { buffer, detuneCents, gainTrim: chosen.rmsTrim ?? 1.0 };
  }
}
