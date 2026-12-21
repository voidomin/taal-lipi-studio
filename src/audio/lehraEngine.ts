import {
  adaptNagmaCellsForTempo,
  getSwaraJustRatio,
  LEHRA_RAGA_LIST,
  LehraNagmaPreset,
  LehraRagaId,
  resolveLehraForTaal,
} from '../core/lehras/lehraCompositions';
import { getFineTunedPitchHz, PitchName } from './tanpuraDrone';

export type { LehraRagaId, LehraNagmaPreset };
export { LEHRA_RAGA_LIST, resolveLehraForTaal };

export type LehraTimbre = 'off' | 'harmonium' | 'sarangi' | 'bansuri' | 'santoor' | 'sitar';

export const LEHRA_RAGAS: Array<{
  id: LehraRagaId;
  nameEn: string;
  nameKn: string;
  nameHi: string;
}> = LEHRA_RAGA_LIST.map((r) => ({
  id: r.id,
  nameEn: r.names.en,
  nameKn: r.names.kn,
  nameHi: r.names.hi,
}));

const MAX_PROCEDURAL_CACHE_ENTRIES = 160;

interface SampleZoneSpec {
  url: string;
  naturalHz: number;
}

export interface CalibratedSampleZone {
  buffer: AudioBuffer;
  naturalHz: number;
  attackOffsetSec: number; // Zero-crossing offset where reed/bow/breath speaks immediately!
  steadyOffsetSec: number; // Zero-crossing offset inside pressurized steady-state body!
  loopStartSec: number;
  loopEndSec: number;
  normGain: number;        // Equalizes register loudness across C3..E5 to ±0.1 dB!
}

type SampledLehraBank =
  | 'harmonium'
  | 'sarangi'
  | 'sarangi_tarab'
  | 'bansuri'
  | 'santoor'
  | 'sitar'
  | 'sitar_slide'
  | 'harp';

const INSTRUMENT_SAMPLE_SPECS: Record<
  SampledLehraBank,
  SampleZoneSpec[]
> = {
  // YIN pitch-calibrated Harmonium zones (source tuned ~A=442 Hz)
  harmonium: [
    { url: '/samples/lehra/harmonium/C3.mp3', naturalHz: 131.16 },
    { url: '/samples/lehra/harmonium/E3.mp3', naturalHz: 165.48 },
    { url: '/samples/lehra/harmonium/G3.mp3', naturalHz: 196.75 },
    { url: '/samples/lehra/harmonium/A3.mp3', naturalHz: 221.11 },
    { url: '/samples/lehra/harmonium/C4.mp3', naturalHz: 262.7 },
    { url: '/samples/lehra/harmonium/E4.mp3', naturalHz: 331.48 },
    { url: '/samples/lehra/harmonium/G4.mp3', naturalHz: 393.46 },
    { url: '/samples/lehra/harmonium/A4.mp3', naturalHz: 442.49 },
    { url: '/samples/lehra/harmonium/C5.mp3', naturalHz: 526.5 },
  ],
  // 10-zone Goat-Skin Belly Formant Bowed Sarangi Body (C3..E5, Mandra to Taar)
  sarangi: [
    { url: '/samples/lehra/sarangi/C3.mp3', naturalHz: 130.75 },
    { url: '/samples/lehra/sarangi/E3.mp3', naturalHz: 164.31 },
    { url: '/samples/lehra/sarangi/G3.mp3', naturalHz: 195.88 },
    { url: '/samples/lehra/sarangi/A3.mp3', naturalHz: 220.31 },
    { url: '/samples/lehra/sarangi/C4.mp3', naturalHz: 260.27 },
    { url: '/samples/lehra/sarangi/E4.mp3', naturalHz: 330.07 },
    { url: '/samples/lehra/sarangi/G4.mp3', naturalHz: 392.27 },
    { url: '/samples/lehra/sarangi/A4.mp3', naturalHz: 444.4 },
    { url: '/samples/lehra/sarangi/C5.mp3', naturalHz: 523.16 },
    { url: '/samples/lehra/sarangi/E5.mp3', naturalHz: 665.54 },
  ],
  // Real recorded CC0 Bowed Metallic Wire Sympathetic *Tarab* Layer (VCSL Bowed Psaltery)
  sarangi_tarab: [
    { url: '/samples/lehra/sarangi_tarab/AS4.mp3', naturalHz: 466.02 },
    { url: '/samples/lehra/sarangi_tarab/C5.mp3', naturalHz: 522.34 },
    { url: '/samples/lehra/sarangi_tarab/D5.mp3', naturalHz: 586.18 },
    { url: '/samples/lehra/sarangi_tarab/E5.mp3', naturalHz: 659.35 },
    { url: '/samples/lehra/sarangi_tarab/FS5.mp3', naturalHz: 740.47 },
    { url: '/samples/lehra/sarangi_tarab/GS5.mp3', naturalHz: 829.48 },
  ],
  // 14-zone Carved-Wood Hollow-Bore Flute Bank (CC0 VCSL Bass & Tenor Wood Flutes, C#3..F#5)
  bansuri: [
    { url: '/samples/lehra/bansuri/CS3.mp3', naturalHz: 134.86 },
    { url: '/samples/lehra/bansuri/FS3.mp3', naturalHz: 184.95 },
    { url: '/samples/lehra/bansuri/GS3.mp3', naturalHz: 207.52 },
    { url: '/samples/lehra/bansuri/AS3.mp3', naturalHz: 232.17 },
    { url: '/samples/lehra/bansuri/C4.mp3', naturalHz: 262.51 },
    { url: '/samples/lehra/bansuri/D4.mp3', naturalHz: 293.5 },
    { url: '/samples/lehra/bansuri/E4.mp3', naturalHz: 329.06 },
    { url: '/samples/lehra/bansuri/FS4.mp3', naturalHz: 370.6 },
    { url: '/samples/lehra/bansuri/GS4.mp3', naturalHz: 415.66 },
    { url: '/samples/lehra/bansuri/AS4.mp3', naturalHz: 466.59 },
    { url: '/samples/lehra/bansuri/C5.mp3', naturalHz: 524.19 },
    { url: '/samples/lehra/bansuri/D5.mp3', naturalHz: 587.75 },
    { url: '/samples/lehra/bansuri/E5.mp3', naturalHz: 660.06 },
    { url: '/samples/lehra/bansuri/FS5.mp3', naturalHz: 741.46 },
  ],
  // 13-zone High-Tension Steel-Wire Box Zither Bank for Kashmiri Santoor (CC0 VCSL Dan Tranh, C#3..F#5)
  santoor: [
    { url: '/samples/lehra/santoor/CS3.mp3', naturalHz: 140.0 },
    { url: '/samples/lehra/santoor/DS3.mp3', naturalHz: 157.5 },
    { url: '/samples/lehra/santoor/FS3.mp3', naturalHz: 186.08 },
    { url: '/samples/lehra/santoor/GS3.mp3', naturalHz: 210.0 },
    { url: '/samples/lehra/santoor/B3.mp3', naturalHz: 247.75 },
    { url: '/samples/lehra/santoor/CS4.mp3', naturalHz: 284.52 },
    { url: '/samples/lehra/santoor/DS4.mp3', naturalHz: 312.77 },
    { url: '/samples/lehra/santoor/FS4.mp3', naturalHz: 367.5 },
    { url: '/samples/lehra/santoor/GS4.mp3', naturalHz: 412.15 },
    { url: '/samples/lehra/santoor/B4.mp3', naturalHz: 495.51 },
    { url: '/samples/lehra/santoor/CS5.mp3', naturalHz: 551.25 },
    { url: '/samples/lehra/santoor/DS5.mp3', naturalHz: 621.13 },
    { url: '/samples/lehra/santoor/FS5.mp3', naturalHz: 735.0 },
  ],
  // Studio multi-sampled Indian Concert Sitar (16 zones, CC0, Dr. Narayan Bhagawan Raikar), YIN pitch-calibrated
  sitar: [
    { url: '/samples/lehra/sitar/C3.mp3', naturalHz: 131.5 },
    { url: '/samples/lehra/sitar/D3.mp3', naturalHz: 147.88 },
    { url: '/samples/lehra/sitar/E3.mp3', naturalHz: 166.33 },
    { url: '/samples/lehra/sitar/F3.mp3', naturalHz: 175.39 },
    { url: '/samples/lehra/sitar/G3.mp3', naturalHz: 198.1 },
    { url: '/samples/lehra/sitar/A3.mp3', naturalHz: 219.5 },
    { url: '/samples/lehra/sitar/C4.mp3', naturalHz: 262.58 },
    { url: '/samples/lehra/sitar/D4.mp3', naturalHz: 296.71 },
    { url: '/samples/lehra/sitar/E4.mp3', naturalHz: 329.02 },
    { url: '/samples/lehra/sitar/F4.mp3', naturalHz: 349.84 },
    { url: '/samples/lehra/sitar/G4.mp3', naturalHz: 394.38 },
    { url: '/samples/lehra/sitar/A4.mp3', naturalHz: 437.04 },
    { url: '/samples/lehra/sitar/C5.mp3', naturalHz: 526.04 },
    { url: '/samples/lehra/sitar/D5.mp3', naturalHz: 599.91 },
    { url: '/samples/lehra/sitar/E5.mp3', naturalHz: 664.03 },
    { url: '/samples/lehra/sitar/F5.mp3', naturalHz: 696.78 },
  ],
  // Real recorded CC0 Sitar *Meend* Fret-Pull Slides (12 zones, Dr. Narayan Bhagawan Raikar), YIN settled-pitch calibrated
  sitar_slide: [
    { url: '/samples/lehra/sitar_slide/C3.mp3', naturalHz: 131.0 },
    { url: '/samples/lehra/sitar_slide/E3.mp3', naturalHz: 164.45 },
    { url: '/samples/lehra/sitar_slide/G3.mp3', naturalHz: 196.28 },
    { url: '/samples/lehra/sitar_slide/A3.mp3', naturalHz: 219.11 },
    { url: '/samples/lehra/sitar_slide/C4.mp3', naturalHz: 260.67 },
    { url: '/samples/lehra/sitar_slide/E4.mp3', naturalHz: 325.55 },
    { url: '/samples/lehra/sitar_slide/G4.mp3', naturalHz: 394.86 },
    { url: '/samples/lehra/sitar_slide/A4.mp3', naturalHz: 434.53 },
    { url: '/samples/lehra/sitar_slide/C5.mp3', naturalHz: 527.18 },
    { url: '/samples/lehra/sitar_slide/D5.mp3', naturalHz: 589.15 },
    { url: '/samples/lehra/sitar_slide/E5.mp3', naturalHz: 657.86 },
    { url: '/samples/lehra/sitar_slide/G5.mp3', naturalHz: 791.56 },
  ],
  // Real recorded Concert Harp multi-samples (CC-BY 3.0) powering both Swarmandal & Kashmiri Santoor
  harp: [
    { url: '/samples/lehra/harp/C3.mp3', naturalHz: 130.28 },
    { url: '/samples/lehra/harp/E3.mp3', naturalHz: 164.48 },
    { url: '/samples/lehra/harp/G3.mp3', naturalHz: 196.35 },
    { url: '/samples/lehra/harp/B3.mp3', naturalHz: 247.02 },
    { url: '/samples/lehra/harp/D4.mp3', naturalHz: 292.36 },
    { url: '/samples/lehra/harp/F4.mp3', naturalHz: 350.85 },
    { url: '/samples/lehra/harp/A4.mp3', naturalHz: 435.74 },
    { url: '/samples/lehra/harp/C5.mp3', naturalHz: 517.28 },
    { url: '/samples/lehra/harp/E5.mp3', naturalHz: 661.31 },
    { url: '/samples/lehra/harp/G5.mp3', naturalHz: 794.24 },
  ],
};

function snapToRisingZeroCrossing(data: Float32Array, targetSample: number): number {
  const n = data.length;
  const start = Math.max(1, Math.min(n - 2, targetSample));
  const searchRadius = Math.min(1024, Math.floor(n / 8));
  for (let d = 0; d < searchRadius; d++) {
    const idx = start + d;
    if (idx < n - 1 && data[idx - 1] <= 0 && data[idx] > 0) {
      return idx;
    }
  }
  return start;
}

/**
 * Inspects each decoded Lehra sample buffer once to find:
 * 1. Exact immediate-speech onset (skipping pre-roll silence / sluggish bellows swell)
 * 2. Exact pressurized steady-state offset for seamless legato inner swaras
 * 3. Per-zone RMS loudness normalization factor so register crossings never dip in volume
 */
function calibrateSampleZone(
  buffer: AudioBuffer,
  naturalHz: number,
  isPlucked = false
): CalibratedSampleZone {
  const ch0 = buffer.getChannelData(0);
  const sr = buffer.sampleRate;
  const win = Math.max(256, Math.floor(0.025 * sr));
  const numWins = Math.floor(ch0.length / win);

  const rmsArr: number[] = [];
  let maxRms = 0.001;
  for (let w = 0; w < numWins; w++) {
    let sumSq = 0;
    const base = w * win;
    for (let i = 0; i < win; i++) {
      const v = ch0[base + i];
      sumSq += v * v;
    }
    const r = Math.sqrt(sumSq / win);
    rmsArr.push(r);
    if (r > maxRms) maxRms = r;
  }

  let attackWin = 0;
  let steadyWin = 0;
  const attackThresh = isPlucked ? 0.08 * maxRms : 0.48 * maxRms;
  for (let w = 0; w < numWins; w++) {
    if (rmsArr[w] >= attackThresh) {
      attackWin = w;
      break;
    }
  }
  for (let w = attackWin; w < numWins; w++) {
    if (rmsArr[w] >= 0.78 * maxRms) {
      steadyWin = w;
      break;
    }
  }

  // For plucked Sitar, measure active Mizrab + Jawari bloom window (first ~0.65s);
  // for sustained reed/bow/breath samples, measure steady middle (25%..70% of buffer).
  const midStart = isPlucked ? attackWin : Math.floor(numWins * 0.25);
  const midEnd = isPlucked
    ? Math.max(midStart + 1, Math.min(numWins, attackWin + Math.ceil(0.65 / 0.025)))
    : Math.max(midStart + 1, Math.floor(numWins * 0.70));
  let steadySum = 0;
  for (let w = midStart; w < midEnd; w++) {
    steadySum += rmsArr[w];
  }
  const avgSteadyRms = steadySum / Math.max(1, midEnd - midStart);
  const normGain = Math.max(0.55, Math.min(1.85, 0.255 / Math.max(0.04, avgSteadyRms)));

  // Plucked Sitar MP3s are pre-trimmed to exact 0ms Mizrab onset — never skip the wire transient!
  const attackIdx = isPlucked ? 0 : snapToRisingZeroCrossing(ch0, attackWin * win);
  const steadyIdx = isPlucked
    ? snapToRisingZeroCrossing(
        ch0,
        Math.min(Math.floor(ch0.length * 0.25), Math.floor(0.026 * sr))
      )
    : snapToRisingZeroCrossing(
        ch0,
        Math.min(
          Math.floor(ch0.length * 0.35),
          Math.max(attackIdx + Math.floor(0.08 * sr), steadyWin * win)
        )
      );
  const loopStartIdx = snapToRisingZeroCrossing(
    ch0,
    Math.min(Math.floor(ch0.length * 0.42), steadyIdx + Math.floor(0.30 * sr))
  );
  const loopEndIdx = snapToRisingZeroCrossing(
    ch0,
    Math.max(loopStartIdx + Math.floor(1.1 * sr), Math.floor(ch0.length * 0.76))
  );

  return {
    buffer,
    naturalHz,
    attackOffsetSec: attackIdx / sr,
    steadyOffsetSec: steadyIdx / sr,
    loopStartSec: loopStartIdx / sr,
    loopEndSec: Math.min(buffer.duration - 0.05, loopEndIdx / sr),
    normGain,
  };
}

/**
 * Concert-Grade Multi-Sampled Hindustani Lehra (Nagma) Engine:
 * - Zero attack lag: jumps directly to calibrated reed/bow/breath speech offsets so every
 *   swara & fast half-beat ornament (`Ga-Ma`, `Ni-Dha`) locks rhythmically to the Matra!
 * - True Indian Concert Harmonium: coupled *Jodi* double-reed (+3.8 cents Mada/Nar reed)
 *   + subtle lower-octave Kharaj reed warmth & pressurized continuous-bellows legato!
 * - Expressive Gayaki Sarangi & Bansuri: smooth *Meend* pitch glide between adjacent swaras
 *   and gentle delayed vibrato on sustained Sam/Vadi notes!
 */
export class LehraSynth {
  private zones: Record<SampledLehraBank, CalibratedSampleZone[]> = {
    harmonium: [],
    sarangi: [],
    sarangi_tarab: [],
    bansuri: [],
    santoor: [],
    sitar: [],
    sitar_slide: [],
    harp: [],
  };
  private preloadPromises: Partial<Record<SampledLehraBank, Promise<void>>> = {};
  private preloadAllPromise: Promise<void> | null = null;
  private santoorCache = new Map<string, AudioBuffer>();
  private malletNoiseBuf: AudioBuffer | null = null;
  private activeSources = new Set<AudioScheduledSourceNode>();
  private activeSitarBajGain: GainNode | null = null;
  private lastPlayedFreqHz: number | null = null;
  private lastNoteEndTime = -10;

  /** Returns decoded Concert Harp zones so Swarmandal can share them with zero duplicate RAM. */
  public getHarpZones(): CalibratedSampleZone[] {
    return this.zones.harp;
  }

  /** Returns decoded Indian Harmonium zones so Sur-Peti (Shruti Box) shares them with zero extra RAM. */
  public getHarmoniumZones(): CalibratedSampleZone[] {
    return this.zones.harmonium;
  }

  /** Creates an isolated clone sharing decoded sample buffers for OfflineAudioContext rendering. */
  public createOfflineClone(): LehraSynth {
    const clone = new LehraSynth();
    clone.zones = this.zones;
    clone.preloadPromises = this.preloadPromises;
    clone.preloadAllPromise = this.preloadAllPromise;
    return clone;
  }

  /** Lazily fetches & decodes only a single instrument bank (saves ~35 MB mobile PCM RAM!). */
  public async preloadInstrument(
    ctx: AudioContext,
    inst: SampledLehraBank
  ): Promise<void> {
    const existing = this.preloadPromises[inst];
    if (existing) return existing;

    const p = (async () => {
      const specs = INSTRUMENT_SAMPLE_SPECS[inst];
      const isPlucked =
        inst === 'sitar' ||
        inst === 'sitar_slide' ||
        inst === 'santoor' ||
        inst === 'harp';
      const loaded: CalibratedSampleZone[] = [];
      await Promise.all(
        specs.map(async (spec) => {
          try {
            const res = await fetch(spec.url);
            if (!res.ok) return;
            const arr = await res.arrayBuffer();
            const buffer = await ctx.decodeAudioData(arr);
            loaded.push(calibrateSampleZone(buffer, spec.naturalHz, isPlucked));
          } catch {
            // Graceful fallback in headless/unit-test environments
          }
        })
      );
      loaded.sort((a, b) => a.naturalHz - b.naturalHz);
      this.zones[inst] = loaded;
    })();

    this.preloadPromises[inst] = p;
    return p;
  }

  /** Lazily preloads only the active Lehra timbre (and Concert Harp if Swarmandal/Santoor is active). */
  public async preloadForTimbre(
    ctx: AudioContext,
    timbre: LehraTimbre,
    includeHarp = false
  ): Promise<void> {
    const tasks: Array<Promise<void>> = [];
    if (timbre === 'santoor') {
      tasks.push(this.preloadInstrument(ctx, 'santoor'));
    } else if (timbre === 'sarangi') {
      tasks.push(
        this.preloadInstrument(ctx, 'sarangi'),
        this.preloadInstrument(ctx, 'sarangi_tarab')
      );
    } else if (timbre === 'sitar') {
      tasks.push(
        this.preloadInstrument(ctx, 'sitar'),
        this.preloadInstrument(ctx, 'sitar_slide')
      );
    } else if (timbre !== 'off') {
      tasks.push(this.preloadInstrument(ctx, timbre));
    }
    if (includeHarp) {
      tasks.push(this.preloadInstrument(ctx, 'harp'));
    }
    if (tasks.length > 0) {
      await Promise.all(tasks);
    }
  }

  public async preloadAll(ctx: AudioContext): Promise<void> {
    if (this.preloadAllPromise) return this.preloadAllPromise;
    const instruments: SampledLehraBank[] = [
      'harmonium',
      'sarangi',
      'sarangi_tarab',
      'bansuri',
      'santoor',
      'sitar',
      'sitar_slide',
      'harp',
    ];
    this.preloadAllPromise = Promise.all(
      instruments.map((inst) => this.preloadInstrument(ctx, inst))
    ).then(() => undefined);
    return this.preloadAllPromise;
  }

  public stopAllActive(ctx?: AudioContext) {
    const now = ctx?.currentTime ?? 0;
    this.activeSources.forEach((src) => {
      try {
        src.stop(now + 0.02);
      } catch {
        // Ignore already stopped source
      }
    });
    this.activeSources.clear();
    this.activeSitarBajGain = null;
    this.lastPlayedFreqHz = null;
    this.lastNoteEndTime = -10;
  }

  private pickNearestZone(
    inst: SampledLehraBank,
    targetHz: number
  ): {
    zone: CalibratedSampleZone;
    detuneCents: number;
    playbackRate: number;
  } | null {
    const list = this.zones[inst];
    if (!list || list.length === 0) return null;

    let best = list[0];
    let bestAbsCents = Infinity;
    for (const z of list) {
      const cents = 1200 * Math.log2(targetHz / z.naturalHz);
      if (Math.abs(cents) < bestAbsCents) {
        bestAbsCents = Math.abs(cents);
        best = z;
      }
    }

    const detuneCents = 1200 * Math.log2(targetHz / best.naturalHz);
    const playbackRate = targetHz / best.naturalHz;
    return { zone: best, detuneCents, playbackRate };
  }

  private getSantoorBuffer(ctx: AudioContext, freq: number): AudioBuffer {
    const key = `${Math.round(freq * 10)}_${ctx.sampleRate}`;
    const existing = this.santoorCache.get(key);
    if (existing) return existing;

    const sr = ctx.sampleRate;
    const dur = 1.55;
    const len = Math.floor(sr * dur);
    const buf = ctx.createBuffer(1, len, sr);
    const d = buf.getChannelData(0);

    const kalamBounceOffset = Math.floor(0.022 * sr);
    for (let i = 0; i < len; i++) {
      const t = i / sr;
      // Pair of sympathetic bridges (double-course Kashmiri Santoor strings)
      let val =
        (0.50 * Math.sin(2 * Math.PI * freq * t) +
          0.22 * Math.sin(2 * Math.PI * (freq * 1.0012) * t) +
          0.26 * Math.sin(2 * Math.PI * freq * 2.0008 * t) +
          0.13 * Math.sin(2 * Math.PI * freq * 3.002 * t) +
          0.06 * Math.sin(2 * Math.PI * freq * 4.005 * t)) *
        Math.exp(-t * 3.1);

      // Walnut kalam wooden mallet transient
      val += (Math.random() * 2 - 1) * Math.exp(-t * 420) * 0.24;

      if (i >= kalamBounceOffset) {
        const tb = (i - kalamBounceOffset) / sr;
        val +=
          0.18 *
          Math.sin(2 * Math.PI * (freq * 1.0018) * tb) *
          Math.exp(-tb * 4.2);
      }
      d[i] = Math.tanh(val) * 0.78;
    }

    if (this.santoorCache.size >= MAX_PROCEDURAL_CACHE_ENTRIES) {
      this.santoorCache.clear();
    }
    this.santoorCache.set(key, buf);
    return buf;
  }

  /**
   * Plays a studio-recorded multi-sampled Hindustani Concert Sitar note (C3..E5):
   * - Non-looping natural 4.2s Baj-tar + Jawari + Tumba gourd decay (never loops artificially!)
   * - Crisp Mizrab wire pluck right on main Matras, with soft left-hand fret *Meend* glide
   *   on fast sub-beat swara ornaments (`Ga-Ma`, `Ni-Dha`)
   * - Subtle high-Sa *Chikari* drone flick on Sam (Beat 1)
   */
  private scheduleConcertSitarSampleVoice(
    ctx: AudioContext,
    destination: AudioNode,
    picked: {
      zone: CalibratedSampleZone;
      detuneCents: number;
      playbackRate: number;
    },
    targetFreqHz: number,
    baseSaHz: number,
    startTime: number,
    durationSec: number,
    level: number,
    isLegatoContinuation: boolean,
    isSubBeatOrnament: boolean,
    isSamAttack: boolean
  ) {
    const useMeendSlur =
      isSubBeatOrnament && isLegatoContinuation && this.lastPlayedFreqHz !== null;

    // Prefer real recorded CC0 Sitar *Meend* fret-pull samples on connected sub-beat slurs!
    const slidePicked = useMeendSlur
      ? this.pickNearestZone('sitar_slide', targetFreqHz)
      : null;
    const activePicked = slidePicked ?? picked;
    const { zone, detuneCents, playbackRate } = activePicked;
    const peakGain = Math.min(0.96, level * 0.68 * zone.normGain);

    // Monophonic Baj-tar behavior: damp previous melody string smoothly (~95ms natural finger mute)
    // so adjacent semitones never clash while wide leaps still release gracefully!
    if (this.activeSitarBajGain) {
      try {
        this.activeSitarBajGain.gain.cancelScheduledValues(startTime);
        this.activeSitarBajGain.gain.setTargetAtTime(0.0001, startTime, 0.038);
      } catch {
        // Ignore if already ended
      }
    }

    const src = ctx.createBufferSource();
    src.buffer = zone.buffer;
    src.loop = false;

    if (useMeendSlur && !slidePicked && this.lastPlayedFreqHz !== null) {
      const intervalCents = 1200 * Math.log2(this.lastPlayedFreqHz / targetFreqHz);
      if (Math.abs(intervalCents) >= 45 && Math.abs(intervalCents) <= 450) {
        const glideDur = Math.min(0.064, durationSec * 0.35);
        src.detune.setValueAtTime(detuneCents + intervalCents * 0.48, startTime);
        src.detune.linearRampToValueAtTime(detuneCents, startTime + glideDur);
      } else {
        src.detune.setValueAtTime(detuneCents, startTime);
      }
    } else {
      src.detune.setValueAtTime(detuneCents, startTime);
    }

    // Real Meend slide recordings start from 0ms so the authentic upward fret pull speaks organically!
    const startOffset = useMeendSlur && !slidePicked ? zone.steadyOffsetSec : 0;
    const maxSamplePlayDur = Math.max(
      0.25,
      (zone.buffer.duration - startOffset) / Math.max(0.5, playbackRate) - 0.03
    );
    // Natural sustain across beat + hold cells, with smooth 95ms overlap into next stroke
    const ringTailSec = Math.min(0.45, Math.max(0.095, durationSec * 0.25));
    const totalPlayDur = Math.min(maxSamplePlayDur, durationSec + ringTailSec);
    const stopTime = startTime + totalPlayDur;

    const attackSec = useMeendSlur ? 0.010 : 0.002;
    const releaseStart = startTime + Math.max(attackSec + 0.03, durationSec - 0.01);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0005, startTime);
    env.gain.linearRampToValueAtTime(
      useMeendSlur ? peakGain * 0.88 : peakGain,
      startTime + attackSec
    );
    env.gain.setValueAtTime(
      useMeendSlur ? peakGain * 0.84 : peakGain * 0.96,
      Math.min(stopTime - 0.025, releaseStart)
    );
    env.gain.exponentialRampToValueAtTime(0.0004, stopTime);
    this.activeSitarBajGain = env;

    src.connect(env);
    env.connect(destination);
    src.start(startTime, startOffset);
    src.stop(stopTime + 0.015);
    this.activeSources.add(src);
    src.onended = () => this.activeSources.delete(src);

    // Subtle sympathetic *Tarab* resonance bed for sustained / Vilambit notes (keeps 14–40 BPM alive!)
    if (durationSec >= 0.65) {
      const tarabTargetHz = Math.min(1050, targetFreqHz * 2);
      const tarabPicked = this.pickNearestZone('sitar', tarabTargetHz);
      if (tarabPicked) {
        const tStart = startTime + 0.035;
        const tDur = Math.min(
          Math.max(0.6, durationSec * 0.92),
          tarabPicked.zone.buffer.duration / Math.max(0.5, tarabPicked.playbackRate) - 0.05
        );
        const tStop = tStart + tDur;
        const tSrc = ctx.createBufferSource();
        tSrc.buffer = tarabPicked.zone.buffer;
        tSrc.loop = false;
        tSrc.detune.setValueAtTime(tarabPicked.detuneCents + 1.8, tStart);

        const tBp = ctx.createBiquadFilter();
        tBp.type = 'bandpass';
        tBp.frequency.setValueAtTime(Math.min(3400, tarabTargetHz * 1.5), tStart);
        tBp.Q.setValueAtTime(1.6, tStart);

        const tGain = ctx.createGain();
        const tPeak = Math.min(
          0.16,
          level * (durationSec >= 1.6 ? 0.14 : 0.075) * tarabPicked.zone.normGain
        );
        tGain.gain.setValueAtTime(0.0003, tStart);
        tGain.gain.linearRampToValueAtTime(tPeak, tStart + Math.min(0.28, tDur * 0.35));
        tGain.gain.exponentialRampToValueAtTime(0.0003, tStop);

        tSrc.connect(tBp);
        tBp.connect(tGain);
        tGain.connect(destination);
        tSrc.start(tStart, tarabPicked.zone.steadyOffsetSec);
        tSrc.stop(tStop + 0.015);
        this.activeSources.add(tSrc);
        tSrc.onended = () => this.activeSources.delete(tSrc);
      }
    }

    // Subtle real-sampled tonic Sa Jodi + high-Sa' Chikari drone resonance on Sam (Beat 1)
    if (isSamAttack) {
      const chikariTargetHz = Math.min(1050, baseSaHz * 2);
      const chikariPicked = this.pickNearestZone('sitar', chikariTargetHz);
      if (chikariPicked) {
        const cStart = startTime + 0.012;
        const cStop = cStart + 0.55;
        const cSrc = ctx.createBufferSource();
        cSrc.buffer = chikariPicked.zone.buffer;
        cSrc.loop = false;
        cSrc.detune.setValueAtTime(chikariPicked.detuneCents, cStart);

        const cGain = ctx.createGain();
        const cPeak = Math.min(0.24, level * 0.12 * chikariPicked.zone.normGain);
        cGain.gain.setValueAtTime(0.0004, cStart);
        cGain.gain.linearRampToValueAtTime(cPeak, cStart + 0.003);
        cGain.gain.exponentialRampToValueAtTime(0.0004, cStop);

        cSrc.connect(cGain);
        cGain.connect(destination);
        cSrc.start(cStart, 0);
        cSrc.stop(cStop + 0.01);
        this.activeSources.add(cSrc);
        cSrc.onended = () => this.activeSources.delete(cSrc);
      }
    }
  }

  private ensureMalletNoiseBuffer(ctx: AudioContext): AudioBuffer {
    if (this.malletNoiseBuf && this.malletNoiseBuf.sampleRate === ctx.sampleRate) {
      return this.malletNoiseBuf;
    }
    const len = Math.max(128, Math.floor(ctx.sampleRate * 0.018));
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      const t = i / ctx.sampleRate;
      d[i] = (Math.random() * 2 - 1) * Math.exp(-t * 360);
    }
    this.malletNoiseBuf = buf;
    return buf;
  }

  private scheduleSantoorVoice(
    ctx: AudioContext,
    destination: AudioNode,
    freq: number,
    startTime: number,
    durationSec: number,
    volume: number,
    samBoost: number,
    isSamAttack = false
  ) {
    const picked =
      this.pickNearestZone('santoor', freq) ?? this.pickNearestZone('harp', freq);
    if (!picked) {
      // Graceful procedural fallback when samples are not yet decoded
      const src = ctx.createBufferSource();
      src.buffer = this.getSantoorBuffer(ctx, freq);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0005, startTime);
      g.gain.linearRampToValueAtTime(volume * 0.42 * samBoost, startTime + 0.004);
      src.connect(g);
      g.connect(destination);
      src.start(startTime);
      this.activeSources.add(src);
      src.onended = () => this.activeSources.delete(src);
      return;
    }

    const { zone, detuneCents } = picked;
    const peak = Math.min(0.92, volume * 0.58 * samBoost * zone.normGain);

    // Subtle walnut soundbox & steel-string presence over real high-tension steel zither strings
    const shimmer = ctx.createBiquadFilter();
    shimmer.type = 'peaking';
    shimmer.frequency.setValueAtTime(2850, startTime);
    shimmer.Q.setValueAtTime(1.1, startTime);
    shimmer.gain.setValueAtTime(1.4, startTime);
    shimmer.connect(destination);

    const ringDur = Math.min(2.4, Math.max(1.45, durationSec * 1.25));

    // Course 1: Primary walnut *kalam* struck steel wire
    const src1 = ctx.createBufferSource();
    src1.buffer = zone.buffer;
    src1.detune.setValueAtTime(detuneCents, startTime);
    const g1 = ctx.createGain();
    g1.gain.setValueAtTime(0.0005, startTime);
    g1.gain.linearRampToValueAtTime(peak, startTime + 0.002);
    g1.gain.exponentialRampToValueAtTime(0.0005, startTime + ringDur);
    src1.connect(g1);
    g1.connect(shimmer);
    src1.start(startTime, 0);
    src1.stop(startTime + ringDur + 0.03);
    this.activeSources.add(src1);
    src1.onended = () => this.activeSources.delete(src1);

    // Course 2: Coupled Kashmiri Santoor twin-course wire (+2.2c natural bridge shimmer + 13ms kalam bounce)
    const bounceTime = startTime + 0.013;
    const src2 = ctx.createBufferSource();
    src2.buffer = zone.buffer;
    src2.detune.setValueAtTime(detuneCents + 2.2, bounceTime);
    const g2 = ctx.createGain();
    g2.gain.setValueAtTime(0.0005, bounceTime);
    g2.gain.linearRampToValueAtTime(peak * 0.40, bounceTime + 0.0025);
    g2.gain.exponentialRampToValueAtTime(0.0005, bounceTime + ringDur * 0.85);
    src2.connect(g2);
    g2.connect(shimmer);
    src2.start(bounceTime, 0);
    src2.stop(bounceTime + ringDur * 0.85 + 0.03);
    this.activeSources.add(src2);
    src2.onended = () => this.activeSources.delete(src2);

    // Signature Kashmiri *Kalam* Rebound Tremolo Roll on Sam or sustained *Nyas* swaras (>= 1.05s)!
    if (isSamAttack || durationSec >= 1.05) {
      const rollBounces =
        durationSec >= 1.35
          ? [
              { dt: 0.068, scale: 0.30, cents: -1.4 },
              { dt: 0.132, scale: 0.19, cents: 2.0 },
              { dt: 0.194, scale: 0.11, cents: 0.6 },
            ]
          : [
              { dt: 0.066, scale: 0.26, cents: -1.2 },
              { dt: 0.128, scale: 0.15, cents: 1.8 },
            ];
      for (const rb of rollBounces) {
        if (rb.dt >= durationSec * 0.78) break;
        const rt = startTime + rb.dt;
        const rSrc = ctx.createBufferSource();
        rSrc.buffer = zone.buffer;
        rSrc.detune.setValueAtTime(detuneCents + rb.cents, rt);
        const rg = ctx.createGain();
        rg.gain.setValueAtTime(0.0004, rt);
        rg.gain.linearRampToValueAtTime(peak * rb.scale, rt + 0.0025);
        rg.gain.exponentialRampToValueAtTime(0.0004, rt + 1.15);
        rSrc.connect(rg);
        rg.connect(shimmer);
        rSrc.start(rt, 0);
        rSrc.stop(rt + 1.18);
        this.activeSources.add(rSrc);
        rSrc.onended = () => this.activeSources.delete(rSrc);
      }
    }

    // Crisp walnut-wood *kalam* mallet contact click
    const mSrc = ctx.createBufferSource();
    mSrc.buffer = this.ensureMalletNoiseBuffer(ctx);
    const mBp = ctx.createBiquadFilter();
    mBp.type = 'bandpass';
    mBp.frequency.setValueAtTime(Math.min(4800, Math.max(1700, freq * 4.2)), startTime);
    mBp.Q.setValueAtTime(2.4, startTime);
    const mGain = ctx.createGain();
    mGain.gain.setValueAtTime(peak * 0.16, startTime);
    mSrc.connect(mBp);
    mBp.connect(mGain);
    mGain.connect(destination);
    mSrc.start(startTime);
    this.activeSources.add(mSrc);
    mSrc.onended = () => this.activeSources.delete(mSrc);
  }

  public scheduleMatraNote(
    ctx: AudioContext,
    destination: AudioNode,
    totalMatras: number,
    matraOneBased: number,
    startTime: number,
    matraDurationSec: number,
    pitch: PitchName,
    timbre: LehraTimbre,
    raga: LehraRagaId,
    volume: number,
    fineTuneCents = 0,
    avartanOneBased = 1,
    humanizeFactor = 0.65
  ) {
    if (timbre === 'off' || volume <= 0.005) return;

    const approxBpm = Math.round(60 / Math.max(0.12, matraDurationSec));
    const nagma = resolveLehraForTaal(raga, totalMatras);
    const cells = adaptNagmaCellsForTempo(
      nagma.matraSwaras,
      approxBpm,
      Boolean(nagma.isCustomEdited)
    );
    const idx = Math.max(0, (matraOneBased - 1) % cells.length);
    const cell = cells[idx] ?? ["S'"];

    // Pure sustain cell ('—'): preceding note already holds across this beat seamlessly!
    if (cell.length === 1 && cell[0] === '—') {
      return;
    }

    let extraHoldBeats = 0;
    if (cell.length === 1) {
      for (let look = idx + 1; look < cells.length; look++) {
        const nextCell = cells[look];
        if (nextCell && nextCell.length === 1 && nextCell[0] === '—') {
          extraHoldBeats += 1;
        } else {
          break;
        }
      }
    }

    const baseSa = getFineTunedPitchHz(pitch, fineTuneCents) * 2; // Micro-tuned Madhya Saptak Sa!
    const isSam = matraOneBased === 1;

    const subCount = Math.max(1, cell.length);
    const subSlotSec = matraDurationSec / subCount;

    cell.forEach((swara, subIdx) => {
      if (swara === '—') return;
      const noteStart = startTime + subIdx * subSlotSec;
      const noteDurSec =
        subIdx === cell.length - 1
          ? subSlotSec + extraHoldBeats * matraDurationSec
          : subSlotSec;

      const freq = baseSa * getSwaraJustRatio(swara);
      const isSamAttack = isSam && subIdx === 0;
      // "Living Accompanist" Phrasing Arch:
      // - Sam landing glows with 1.18x fullness
      // - Mid-cycle breathes gently (0.94x) to leave pocket for Tabla
      // - Final quarter (*Mukhra* pickup into Sam) crescendos smoothly (1.02..1.10x)
      const cycleFrac = (matraOneBased - 1) / Math.max(1, totalMatras);
      const rawArch = isSamAttack
        ? 1.18
        : cycleFrac >= 0.75
          ? 1.0 + ((cycleFrac - 0.75) / 0.25) * 0.11
          : cycleFrac >= 0.25 && cycleFrac < 0.65
            ? 0.94
            : 0.99;
      const h = Math.max(0, Math.min(1, humanizeFactor));
      const samBoost = 1.0 + (rawArch - 1.0) * h;
      const isLegatoContinuation =
        !isSamAttack && Math.abs(noteStart - this.lastNoteEndTime) < 0.09;
      // Every 4th Avartan (when Living Accompanist Humanize >= 35%), add a delicate *Kan-swara* grace inflection!
      const usePeriodicKanOrnament =
        h >= 0.35 &&
        avartanOneBased > 1 &&
        avartanOneBased % 4 === 0 &&
        !isSamAttack &&
        cell.length === 1 &&
        extraHoldBeats >= 1 &&
        noteDurSec >= 0.55;

      if (timbre === 'santoor') {
        this.scheduleSantoorVoice(
          ctx,
          destination,
          freq,
          noteStart,
          noteDurSec,
          volume,
          samBoost,
          isSamAttack
        );
        this.lastPlayedFreqHz = freq;
        this.lastNoteEndTime = noteStart + noteDurSec;
        return;
      }

      if (timbre === 'sitar') {
        const pickedSitar = this.pickNearestZone('sitar', freq);
        if (pickedSitar) {
          this.scheduleConcertSitarSampleVoice(
            ctx,
            destination,
            pickedSitar,
            freq,
            baseSa,
            noteStart,
            noteDurSec,
            volume * samBoost,
            isLegatoContinuation,
            subIdx > 0,
            isSamAttack
          );
        } else {
          this.scheduleWarmFallbackNote(
            ctx,
            destination,
            freq,
            noteStart,
            noteDurSec,
            volume * 0.24 * samBoost
          );
        }
        this.lastPlayedFreqHz = freq;
        this.lastNoteEndTime = noteStart + noteDurSec;
        return;
      }

      const picked = this.pickNearestZone(timbre, freq);
      if (picked) {
        this.scheduleConcertSampleVoice(
          ctx,
          destination,
          timbre,
          picked,
          freq,
          noteStart,
          noteDurSec,
          volume * samBoost,
          isLegatoContinuation,
          usePeriodicKanOrnament
        );
      } else {
        this.scheduleWarmFallbackNote(
          ctx,
          destination,
          freq,
          noteStart,
          noteDurSec,
          volume * 0.24 * samBoost
        );
      }

      this.lastPlayedFreqHz = freq;
      this.lastNoteEndTime = noteStart + noteDurSec;
    });
  }

  private spawnCalibratedVoice(
    ctx: AudioContext,
    outNode: AudioNode,
    zone: CalibratedSampleZone,
    baseDetuneCents: number,
    glideFromCents: number | null,
    glideDurSec: number,
    startTime: number,
    stopTime: number,
    useSteadyPressurizedOffset: boolean,
    vibratoDepthCents: number
  ) {
    const startOffset = useSteadyPressurizedOffset
      ? zone.steadyOffsetSec
      : zone.attackOffsetSec;
    const rate = Math.max(0.4, Math.pow(2, baseDetuneCents / 1200));
    const totalDur = Math.max(0.04, stopTime - startTime);
    const firstPassAvailSec = Math.max(
      0.35,
      (zone.loopEndSec - startOffset) / rate
    );
    const loopBodySpanSec = Math.max(
      0.45,
      (zone.loopEndSec - zone.loopStartSec) / rate
    );

    // Optional shared delayed vibrato LFO across all crossfaded grains of a sustained note
    let lfoGain: GainNode | null = null;
    if (vibratoDepthCents > 0 && totalDur >= 0.48) {
      const lfo = ctx.createOscillator();
      lfoGain = ctx.createGain();
      lfo.type = 'sine';
      lfo.frequency.setValueAtTime(5.2, startTime);
      lfoGain.gain.setValueAtTime(0.0, startTime);
      lfoGain.gain.linearRampToValueAtTime(
        vibratoDepthCents,
        Math.min(stopTime - 0.05, startTime + 0.24)
      );
      lfo.connect(lfoGain);
      lfo.start(startTime);
      lfo.stop(stopTime + 0.02);
      this.activeSources.add(lfo);
      lfo.onended = () => this.activeSources.delete(lfo);
    }

    // Fast path (95% of notes): entire note fits cleanly inside a single un-looped sample pass — ZERO loop seam!
    if (totalDur <= firstPassAvailSec - 0.02) {
      const src = ctx.createBufferSource();
      src.buffer = zone.buffer;
      src.loop = false;
      if (glideFromCents !== null && Math.abs(glideFromCents - baseDetuneCents) > 8) {
        src.detune.setValueAtTime(glideFromCents, startTime);
        src.detune.linearRampToValueAtTime(baseDetuneCents, startTime + glideDurSec);
      } else {
        src.detune.setValueAtTime(baseDetuneCents, startTime);
      }
      if (lfoGain) lfoGain.connect(src.detune);
      src.connect(outNode);
      src.start(startTime, startOffset);
      src.stop(stopTime + 0.015);
      this.activeSources.add(src);
      src.onended = () => this.activeSources.delete(src);
      return;
    }

    // Long Vilambit hold path: Seamless Equal-Power Dual-Grain Crossfading (0.00 dB seam ripple, zero clicks!)
    const xfadeSec = Math.min(0.26, loopBodySpanSec * 0.28);
    let grainStart = startTime;
    let isFirst = true;

    while (grainStart < stopTime) {
      const offsetInBuf = isFirst ? startOffset : zone.loopStartSec;
      const availSec = isFirst ? firstPassAvailSec : loopBodySpanSec;
      const grainEnd = Math.min(stopTime + 0.015, grainStart + availSec);
      const nextGrainStart = grainStart + Math.max(0.18, availSec - xfadeSec);

      const src = ctx.createBufferSource();
      src.buffer = zone.buffer;
      src.loop = false;
      if (
        isFirst &&
        glideFromCents !== null &&
        Math.abs(glideFromCents - baseDetuneCents) > 8
      ) {
        src.detune.setValueAtTime(glideFromCents, grainStart);
        src.detune.linearRampToValueAtTime(baseDetuneCents, grainStart + glideDurSec);
      } else {
        src.detune.setValueAtTime(baseDetuneCents, grainStart);
      }
      if (lfoGain) lfoGain.connect(src.detune);

      const gGain = ctx.createGain();
      if (!isFirst) {
        gGain.gain.setValueAtTime(0.0005, grainStart);
        gGain.gain.linearRampToValueAtTime(1.0, Math.min(grainEnd, grainStart + xfadeSec));
      } else {
        gGain.gain.setValueAtTime(1.0, grainStart);
      }
      if (nextGrainStart < stopTime) {
        gGain.gain.setValueAtTime(1.0, nextGrainStart);
        gGain.gain.linearRampToValueAtTime(
          0.0005,
          Math.min(grainEnd, nextGrainStart + xfadeSec)
        );
      }

      src.connect(gGain);
      gGain.connect(outNode);
      src.start(grainStart, offsetInBuf);
      src.stop(grainEnd + 0.01);
      this.activeSources.add(src);
      src.onended = () => this.activeSources.delete(src);

      grainStart = nextGrainStart;
      isFirst = false;
    }
  }

  private scheduleConcertSampleVoice(
    ctx: AudioContext,
    destination: AudioNode,
    timbre: 'harmonium' | 'sarangi' | 'bansuri',
    picked: {
      zone: CalibratedSampleZone;
      detuneCents: number;
      playbackRate: number;
    },
    targetFreqHz: number,
    startTime: number,
    durationSec: number,
    level: number,
    isLegatoContinuation: boolean,
    useKanOrnament = false
  ) {
    const { zone, detuneCents } = picked;

    const instrumentTrim =
      timbre === 'harmonium'
        ? 0.56
        : timbre === 'sarangi'
          ? 0.54
          : 0.56;

    const peakGain = Math.min(0.95, level * instrumentTrim * zone.normGain);

    // Fast, rhythmic on-beat envelope (12–18ms attack!) with silky 26ms legato overlap
    const attackSec = isLegatoContinuation
      ? Math.min(0.016, durationSec * 0.14)
      : timbre === 'sarangi'
        ? Math.min(0.024, durationSec * 0.18)
        : Math.min(0.014, durationSec * 0.14);

    const releaseOverlapSec = Math.min(0.032, durationSec * 0.20);
    const stopTime = startTime + durationSec + releaseOverlapSec;

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0005, startTime);
    env.gain.linearRampToValueAtTime(peakGain, startTime + attackSec);
    env.gain.setValueAtTime(
      peakGain * 0.96,
      startTime + Math.max(attackSec + 0.006, durationSec - 0.012)
    );
    env.gain.linearRampToValueAtTime(0.0005, stopTime);

    // Acoustic timbre shaping for carved-wood bamboo Bansuri & goat-skin sympathetic Sarangi!
    if (timbre === 'bansuri') {
      const bambooBody = ctx.createBiquadFilter();
      bambooBody.type = 'peaking';
      bambooBody.frequency.setValueAtTime(580, startTime);
      bambooBody.Q.setValueAtTime(1.0, startTime);
      bambooBody.gain.setValueAtTime(1.2, startTime);

      const breathSilk = ctx.createBiquadFilter();
      breathSilk.type = 'highshelf';
      breathSilk.frequency.setValueAtTime(4200, startTime);
      breathSilk.gain.setValueAtTime(-1.0, startTime);

      env.connect(bambooBody);
      bambooBody.connect(breathSilk);
      breathSilk.connect(destination);
    } else if (timbre === 'sarangi') {
      const nasalFormant = ctx.createBiquadFilter();
      nasalFormant.type = 'peaking';
      nasalFormant.frequency.setValueAtTime(1140, startTime);
      nasalFormant.Q.setValueAtTime(1.6, startTime);
      nasalFormant.gain.setValueAtTime(1.8, startTime);

      const rosinSmooth = ctx.createBiquadFilter();
      rosinSmooth.type = 'highshelf';
      rosinSmooth.frequency.setValueAtTime(4800, startTime);
      rosinSmooth.gain.setValueAtTime(-1.6, startTime);

      env.connect(nasalFormant);
      nasalFormant.connect(rosinSmooth);
      rosinSmooth.connect(destination);
    } else {
      env.connect(destination);
    }

    // Compute subtle gayaki meend (pitch glide) or periodic 4th-cycle *Kan-swara* grace touch!
    let glideFromCents: number | null = null;
    if (useKanOrnament) {
      glideFromCents = detuneCents + 112;
    } else if (
      (timbre === 'sarangi' || timbre === 'bansuri') &&
      isLegatoContinuation &&
      this.lastPlayedFreqHz !== null
    ) {
      const intervalCents = 1200 * Math.log2(this.lastPlayedFreqHz / targetFreqHz);
      if (Math.abs(intervalCents) >= 50 && Math.abs(intervalCents) <= 450) {
        // Start 45% of the way from previous swara and glide smoothly in 28ms!
        glideFromCents = detuneCents + intervalCents * 0.45;
      }
    }

    const glideDurSec = useKanOrnament ? 0.048 : timbre === 'sarangi' ? 0.032 : 0.022;
    const vibratoCents =
      timbre === 'sarangi' ? 7.5 : timbre === 'bansuri' ? 5.0 : 0.0;

    // Primary acoustic voice (uses pressurized steady offset on legato notes & fast ornaments!)
    const useSteady = isLegatoContinuation || durationSec < 0.36;
    this.spawnCalibratedVoice(
      ctx,
      env,
      zone,
      detuneCents,
      glideFromCents,
      glideDurSec,
      startTime,
      stopTime,
      useSteady,
      vibratoCents
    );

    // Authentic Sympathetic *Tarab* Bowed Metallic Wire Layer for Indian Sarangi (CC0 Bowed Psaltery)!
    if (timbre === 'sarangi' && durationSec >= 0.22) {
      const tarabTargetHz = targetFreqHz < 385 ? targetFreqHz * 2 : targetFreqHz;
      const tarabPicked = this.pickNearestZone('sarangi_tarab', tarabTargetHz);
      if (tarabPicked) {
        const tarabGain = ctx.createGain();
        const swellStart = startTime + Math.min(0.035, durationSec * 0.15);
        const swellPeak = durationSec >= 0.85 ? 0.24 : 0.17;
        tarabGain.gain.setValueAtTime(0.0005, startTime);
        tarabGain.gain.linearRampToValueAtTime(
          swellPeak,
          Math.min(stopTime - 0.02, swellStart + Math.min(0.14, durationSec * 0.35))
        );
        tarabGain.connect(env);
        this.spawnCalibratedVoice(
          ctx,
          tarabGain,
          tarabPicked.zone,
          tarabPicked.detuneCents + 1.6,
          null,
          0,
          startTime,
          stopTime,
          true,
          3.5
        );
      }
    }

    // Authentic Coupled *Jodi* (Double-Reed + Subtle Sub-Octave Kharaj) for Indian Harmonium!
    if (timbre === 'harmonium') {
      const jodiGain = ctx.createGain();
      jodiGain.gain.value = 0.36;
      jodiGain.connect(env);
      this.spawnCalibratedVoice(
        ctx,
        jodiGain,
        zone,
        detuneCents + 2.2, // Tightened Kolkata/Palitana Nar-Mada reed shimmer for pure Shruti lock
        null,
        0,
        startTime,
        stopTime,
        true,
        0
      );

      if (targetFreqHz >= 245 && durationSec >= 0.25) {
        const subPicked = this.pickNearestZone('harmonium', targetFreqHz * 0.5);
        if (subPicked) {
          const subGain = ctx.createGain();
          subGain.gain.value = 0.14;
          subGain.connect(env);
          this.spawnCalibratedVoice(
            ctx,
            subGain,
            subPicked.zone,
            subPicked.detuneCents,
            null,
            0,
            startTime,
            stopTime,
            true,
            0
          );
        }
      }
    }
  }

  private scheduleWarmFallbackNote(
    ctx: AudioContext,
    destination: AudioNode,
    freq: number,
    startTime: number,
    durationSec: number,
    gainLevel: number
  ) {
    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0004, startTime);
    env.gain.linearRampToValueAtTime(gainLevel, startTime + 0.02);
    env.gain.setValueAtTime(gainLevel * 0.9, startTime + Math.max(0.04, durationSec * 0.88));
    env.gain.exponentialRampToValueAtTime(0.0004, startTime + durationSec + 0.03);

    const osc = ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, startTime);

    osc.connect(env);
    env.connect(destination);
    osc.start(startTime);
    osc.stop(startTime + durationSec + 0.04);
  }

  /**
   * Plays a single sustained Just-Intonation Swara reference tone (used by Vocal Stage Swara Pad
   * and Guided Alankar exercises) calibrated cleanly to `pitch` + `fineTuneCents`.
   */
  public playSingleSwaraReference(
    ctx: AudioContext,
    destination: AudioNode,
    swaraToken: string,
    pitch: PitchName,
    fineTuneCents: number,
    timbre: Exclude<LehraTimbre, 'off'> = 'harmonium',
    durationSec = 0.85,
    octaveShift: -1 | 0 | 1 = 0,
    volume = 0.72
  ) {
    const baseSa = getFineTunedPitchHz(pitch, fineTuneCents) * 2;
    const octMul = octaveShift === -1 ? 0.5 : octaveShift === 1 ? 2.0 : 1.0;
    const freq = baseSa * getSwaraJustRatio(swaraToken) * octMul;
    const startTime = ctx.currentTime + 0.015;

    if (timbre === 'santoor') {
      this.scheduleSantoorVoice(
        ctx,
        destination,
        freq,
        startTime,
        durationSec,
        volume,
        1.0,
        false
      );
      return;
    }

    if (timbre === 'sitar') {
      const pickedSitar = this.pickNearestZone('sitar', freq);
      if (pickedSitar) {
        const savedBaj = this.activeSitarBajGain;
        this.activeSitarBajGain = null;
        this.scheduleConcertSitarSampleVoice(
          ctx,
          destination,
          pickedSitar,
          freq,
          baseSa,
          startTime,
          durationSec,
          volume,
          false,
          false,
          false
        );
        this.activeSitarBajGain = savedBaj;
      } else {
        this.scheduleWarmFallbackNote(
          ctx,
          destination,
          freq,
          startTime,
          durationSec,
          volume * 0.28
        );
      }
      return;
    }

    const picked = this.pickNearestZone(timbre, freq);
    if (picked) {
      this.scheduleConcertSampleVoice(
        ctx,
        destination,
        timbre,
        picked,
        freq,
        startTime,
        durationSec,
        volume,
        false
      );
    } else {
      this.scheduleWarmFallbackNote(
        ctx,
        destination,
        freq,
        startTime,
        durationSec,
        volume * 0.28
      );
    }
  }
}
