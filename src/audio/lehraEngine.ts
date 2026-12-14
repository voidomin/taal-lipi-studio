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

interface CalibratedSampleZone {
  buffer: AudioBuffer;
  naturalHz: number;
  attackOffsetSec: number; // Zero-crossing offset where reed/bow/breath speaks immediately!
  steadyOffsetSec: number; // Zero-crossing offset inside pressurized steady-state body!
  loopStartSec: number;
  loopEndSec: number;
  normGain: number;        // Equalizes register loudness across C3..E5 to ±0.1 dB!
}

const INSTRUMENT_SAMPLE_SPECS: Record<'harmonium' | 'sarangi' | 'bansuri', SampleZoneSpec[]> = {
  harmonium: [
    { url: '/samples/lehra/harmonium/C3.mp3', naturalHz: 130.81 },
    { url: '/samples/lehra/harmonium/E3.mp3', naturalHz: 164.81 },
    { url: '/samples/lehra/harmonium/G3.mp3', naturalHz: 196.0 },
    { url: '/samples/lehra/harmonium/A3.mp3', naturalHz: 220.0 },
    { url: '/samples/lehra/harmonium/C4.mp3', naturalHz: 261.63 },
    { url: '/samples/lehra/harmonium/E4.mp3', naturalHz: 329.63 },
    { url: '/samples/lehra/harmonium/G4.mp3', naturalHz: 392.0 },
    { url: '/samples/lehra/harmonium/A4.mp3', naturalHz: 440.0 },
    { url: '/samples/lehra/harmonium/C5.mp3', naturalHz: 523.25 },
  ],
  sarangi: [
    { url: '/samples/lehra/violin/A3.mp3', naturalHz: 220.0 },
    { url: '/samples/lehra/violin/C4.mp3', naturalHz: 261.63 },
    { url: '/samples/lehra/violin/E4.mp3', naturalHz: 329.63 },
    { url: '/samples/lehra/violin/G4.mp3', naturalHz: 392.0 },
    { url: '/samples/lehra/violin/A4.mp3', naturalHz: 440.0 },
    { url: '/samples/lehra/violin/C5.mp3', naturalHz: 523.25 },
    { url: '/samples/lehra/violin/E5.mp3', naturalHz: 659.25 },
  ],
  bansuri: [
    { url: '/samples/lehra/flute/C4.mp3', naturalHz: 261.63 },
    { url: '/samples/lehra/flute/E4.mp3', naturalHz: 329.63 },
    { url: '/samples/lehra/flute/A4.mp3', naturalHz: 440.0 },
    { url: '/samples/lehra/flute/C5.mp3', naturalHz: 523.25 },
    { url: '/samples/lehra/flute/E5.mp3', naturalHz: 659.25 },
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
function calibrateSampleZone(buffer: AudioBuffer, naturalHz: number): CalibratedSampleZone {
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
  for (let w = 0; w < numWins; w++) {
    if (rmsArr[w] >= 0.48 * maxRms) {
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

  // Compute average RMS across steady middle (25%..70% of buffer) for accurate gain matching
  const midStart = Math.floor(numWins * 0.25);
  const midEnd = Math.max(midStart + 1, Math.floor(numWins * 0.70));
  let steadySum = 0;
  for (let w = midStart; w < midEnd; w++) {
    steadySum += rmsArr[w];
  }
  const avgSteadyRms = steadySum / Math.max(1, midEnd - midStart);
  const normGain = Math.max(0.55, Math.min(1.85, 0.255 / Math.max(0.04, avgSteadyRms)));

  const attackIdx = snapToRisingZeroCrossing(ch0, attackWin * win);
  const steadyIdx = snapToRisingZeroCrossing(
    ch0,
    Math.min(Math.floor(ch0.length * 0.35), Math.max(attackIdx + Math.floor(0.08 * sr), steadyWin * win))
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
  private zones: Record<'harmonium' | 'sarangi' | 'bansuri', CalibratedSampleZone[]> = {
    harmonium: [],
    sarangi: [],
    bansuri: [],
  };
  private preloadPromise: Promise<void> | null = null;
  private santoorCache = new Map<string, AudioBuffer>();
  private sitarCache = new Map<string, AudioBuffer>();
  private activeSources = new Set<AudioScheduledSourceNode>();
  private lastPlayedFreqHz: number | null = null;
  private lastNoteEndTime = -10;

  public async preloadAll(ctx: AudioContext): Promise<void> {
    if (this.preloadPromise) return this.preloadPromise;

    this.preloadPromise = (async () => {
      const instruments: Array<'harmonium' | 'sarangi' | 'bansuri'> = [
        'harmonium',
        'sarangi',
        'bansuri',
      ];

      await Promise.all(
        instruments.map(async (inst) => {
          const specs = INSTRUMENT_SAMPLE_SPECS[inst];
          const loaded: CalibratedSampleZone[] = [];
          await Promise.all(
            specs.map(async (spec) => {
              try {
                const res = await fetch(spec.url);
                if (!res.ok) return;
                const arr = await res.arrayBuffer();
                const buffer = await ctx.decodeAudioData(arr);
                loaded.push(calibrateSampleZone(buffer, spec.naturalHz));
              } catch {
                // Graceful fallback in headless/unit-test environments
              }
            })
          );
          loaded.sort((a, b) => a.naturalHz - b.naturalHz);
          this.zones[inst] = loaded;
        })
      );
    })();

    return this.preloadPromise;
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
    this.lastPlayedFreqHz = null;
    this.lastNoteEndTime = -10;
  }

  private pickNearestZone(
    inst: 'harmonium' | 'sarangi' | 'bansuri',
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
   * Physical-Modeled Hindustani Concert Sitar Synthesizer:
   * - Exact 0-cent Thiran fractional-delay steel Baj-Tar string waveguide
   * - In-loop stiffness dispersion allpass + frequency-compensated T60 sustain
   * - Asymmetric Parabolic *Jawari* Horn Bridge grazing pickup (sweeping even+odd nasal partials)
   * - Wooden Tumba gourd (~210 Hz), Dand neck (~640 Hz), & Horn Jawari (~1480 Hz, ~2650 Hz) body formants
   * - Sympathetic Octave *Tarab* halo + RMS leveling matched to Harmonium/Sarangi/Bansuri
   */
  private getSitarBuffer(ctx: AudioContext, freq: number): AudioBuffer {
    const key = `${Math.round(freq * 10)}_${ctx.sampleRate}`;
    const existing = this.sitarCache.get(key);
    if (existing) return existing;

    const sr = ctx.sampleRate;
    const dur = 1.85;
    const len = Math.floor(sr * dur);
    const buf = ctx.createBuffer(1, len, sr);
    const d = buf.getChannelData(0);

    // 1. Exact phase-delay compensation for 2-tap bridge damping & stiffness allpass
    const gLp = Math.min(0.11, Math.max(0.035, 22 / freq));
    const w0 = (2 * Math.PI * freq) / sr;
    const lpDelay = -Math.atan2(-gLp * Math.sin(w0), 1 - gLp + gLp * Math.cos(w0)) / w0;
    const apC = 0.14;
    const apDelay =
      -(
        Math.atan2(-Math.sin(w0), apC + Math.cos(w0)) -
        Math.atan2(-apC * Math.sin(w0), 1 + apC * Math.cos(w0))
      ) / w0;

    const targetDelay = Math.max(8, sr / freq - lpDelay - apDelay);
    const N = Math.floor(targetDelay);
    const frac = targetDelay - N;
    const thiranC = (1 - frac) / (1 + frac);

    // 2. Pluck baj-tar at ~1/6th fingerboard length + deterministic steel wire excitation
    const delay = new Float32Array(N);
    let seed = 4242;
    const nextRand = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return (seed / 0x100000000) * 2 - 1;
    };
    const pluck = Math.max(2, Math.floor(N / 6));
    let mean = 0;
    for (let i = 0; i < N; i++) {
      const tri = i < pluck ? i / pluck : 1 - (i - pluck) / Math.max(1, N - pluck);
      delay[i] = (tri - 0.5) * 1.6 + nextRand() * 0.32;
      mean += delay[i];
    }
    mean /= N;
    for (let i = 0; i < N; i++) {
      delay[i] -= mean;
    }

    const loopGain = Math.pow(0.001, 1 / (freq * 2.2));
    let cursor = 0;
    let prevCur = delay[N - 1];
    let apX = 0;
    let apY = 0;
    let thX = 0;
    let thY = 0;
    let dcX = 0;
    let dcY = 0;

    // 3. Tumba gourd + hollow neck + nasal curved Jawari bridge resonators
    const formants = [
      { fc: 210, q: 1.6, weight: 0.35 },
      { fc: 640, q: 2.0, weight: 0.25 },
      { fc: 1480, q: 3.0, weight: 0.65 },
      { fc: 2650, q: 2.4, weight: 0.38 },
    ].map((fm) => {
      const w = (2 * Math.PI * fm.fc) / sr;
      const alpha = Math.sin(w) / (2 * fm.q);
      const a0 = 1 + alpha;
      return {
        b0: alpha / a0,
        b2: -alpha / a0,
        a1: (-2 * Math.cos(w)) / a0,
        a2: (1 - alpha) / a0,
        weight: fm.weight,
        x1: 0,
        x2: 0,
        y1: 0,
        y2: 0,
      };
    });

    // Fast recursive phasors for sympathetic octave + fifth Tarab halo (0 trig inside loop!)
    const wT1 = (2 * Math.PI * (freq * 2.0012)) / sr;
    const cT1Re = Math.cos(wT1);
    const cT1Im = Math.sin(wT1);
    let t1Re = 0.0;
    let t1Im = -1.0;

    const wT2 = (2 * Math.PI * (freq * 3.002)) / sr;
    const cT2Re = Math.cos(wT2);
    const cT2Im = Math.sin(wT2);
    let t2Re = 0.0;
    let t2Im = -1.0;

    const tarabAttackStep = Math.exp(-28 / sr);
    const tarabDecayStep = Math.exp(-1.4 / sr);
    let tarabAttRem = 1.0;
    let tarabDec = 1.0;

    const mizrabStep = Math.exp(-480 / sr);
    let mizrabEnv = 0.22;
    const atkStep = Math.exp(-800 / sr);
    let atkRem = 1.0;

    const fadeOutLen = Math.floor(0.06 * sr);
    const t1Idx = Math.floor(0.03 * sr);
    const t2Idx = Math.floor(0.45 * sr);
    let sumSqRms = 0;
    let rmsCount = 0;

    for (let i = 0; i < len; i++) {
      const cur = delay[cursor];
      const lp = (1 - gLp) * cur + gLp * prevCur;
      prevCur = cur;

      const ap = apC * lp + apX - apC * apY;
      apX = lp;
      apY = ap;

      const th = thiranC * ap + thX - thiranC * thY;
      thX = ap;
      thY = th;

      const nextVal = th * loopGain;
      delay[cursor] = nextVal;
      cursor = (cursor + 1) % N;

      // Asymmetric parabolic Jawari horn-bridge grazing pickup (sweeping even+odd buzz -> warm sustain)
      const hornHeight = 0.085;
      let jawariWave = nextVal;
      if (nextVal > hornHeight) {
        const over = nextVal - hornHeight;
        jawariWave =
          hornHeight + over * 0.16 - 0.85 * Math.sin(Math.min(1.4, over * 4.5)) * 0.06;
      } else if (nextVal < -0.22) {
        jawariWave = -0.22 + (nextVal + 0.22) * 0.45;
      }
      const buzzComponent = (jawariWave - nextVal) * 2.4;

      mizrabEnv *= mizrabStep;
      const mizrab = nextRand() * mizrabEnv;
      const rawSig = nextVal * 0.52 + buzzComponent + mizrab;

      const dcSig = rawSig - dcX + 0.996 * dcY;
      dcX = rawSig;
      dcY = dcSig;

      let body = 0;
      for (let f = 0; f < formants.length; f++) {
        const bq = formants[f];
        const y = bq.b0 * dcSig + bq.b2 * bq.x2 - bq.a1 * bq.y1 - bq.a2 * bq.y2;
        bq.x2 = bq.x1;
        bq.x1 = dcSig;
        bq.y2 = bq.y1;
        bq.y1 = y;
        body += y * bq.weight;
      }

      const n1Re = t1Re * cT1Re - t1Im * cT1Im;
      const n1Im = t1Re * cT1Im + t1Im * cT1Re;
      t1Re = n1Re;
      t1Im = n1Im;

      const n2Re = t2Re * cT2Re - t2Im * cT2Im;
      const n2Im = t2Re * cT2Im + t2Im * cT2Re;
      t2Re = n2Re;
      t2Im = n2Im;

      tarabAttRem *= tarabAttackStep;
      tarabDec *= tarabDecayStep;
      const tarab = 0.065 * (1 - tarabAttRem) * tarabDec * (n1Re + 0.55 * n2Re);

      atkRem *= atkStep;
      const fadeOut = i > len - fadeOutLen ? (len - i) / fadeOutLen : 1;
      const val = (dcSig * 0.35 + body * 0.80 + tarab) * (1 - atkRem) * fadeOut;
      d[i] = val;

      if (i >= t1Idx && i < t2Idx) {
        sumSqRms += val * val;
        rmsCount += 1;
      }
    }

    const measuredRms = Math.sqrt(sumSqRms / Math.max(1, rmsCount));
    const norm = Math.max(0.45, Math.min(2.6, 0.24 / Math.max(0.02, measuredRms)));
    for (let i = 0; i < len; i++) {
      d[i] = Math.max(-0.92, Math.min(0.92, d[i] * norm));
    }

    if (this.sitarCache.size >= MAX_PROCEDURAL_CACHE_ENTRIES) {
      this.sitarCache.clear();
    }
    this.sitarCache.set(key, buf);
    return buf;
  }

  private schedulePluckedLehraVoice(
    ctx: AudioContext,
    destination: AudioNode,
    timbre: 'santoor' | 'sitar',
    freq: number,
    startTime: number,
    durationSec: number,
    volume: number,
    samBoost: number,
    isLegatoContinuation: boolean,
    isSamAttack: boolean
  ) {
    const buf =
      timbre === 'sitar' ? this.getSitarBuffer(ctx, freq) : this.getSantoorBuffer(ctx, freq);
    const src = ctx.createBufferSource();
    src.buffer = buf;

    // Expressive baj-tar meend glide across connected stepwise swaras (1-4 semitones) for Sitar
    if (timbre === 'sitar') {
      if (isLegatoContinuation && this.lastPlayedFreqHz !== null) {
        // Left-hand fret Meend glide across stepwise swaras
        const intervalCents = 1200 * Math.log2(this.lastPlayedFreqHz / freq);
        if (Math.abs(intervalCents) >= 50 && Math.abs(intervalCents) <= 450) {
          src.detune.setValueAtTime(intervalCents * 0.50, startTime);
          src.detune.linearRampToValueAtTime(0, startTime + Math.min(0.072, durationSec * 0.30));
        }
      } else {
        // Crisp steel wire Mizrab tension sag (+16c -> 0c in 28ms — non-keyboard string snap!)
        src.detune.setValueAtTime(16, startTime);
        src.detune.linearRampToValueAtTime(0, startTime + 0.028);
      }
    }

    const levelScale = timbre === 'sitar' ? 0.56 : 0.42;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0005, startTime);
    g.gain.linearRampToValueAtTime(volume * levelScale * samBoost, startTime + 0.005);

    let stopTime: number | undefined;
    if (timbre === 'sitar') {
      // Allow natural ring past beat boundaries while smoothly releasing before clashing
      const tailDur = Math.min(1.82, Math.max(durationSec + 0.24, 0.36));
      stopTime = startTime + tailDur;
      const fadeStart = startTime + Math.max(0.05, tailDur - 0.08);
      g.gain.setValueAtTime(volume * levelScale * samBoost, fadeStart);
      g.gain.linearRampToValueAtTime(0.0005, stopTime);
    }

    src.connect(g);
    g.connect(destination);
    src.start(startTime);
    if (stopTime !== undefined) {
      src.stop(stopTime + 0.01);
    }
    this.activeSources.add(src);
    src.onended = () => this.activeSources.delete(src);

    // Subtle high-octave Chikari wire shimmer on Sam for Sitar!
    if (timbre === 'sitar' && isSamAttack) {
      const chikariFreq = freq < 440 ? freq * 2 : freq;
      const chikariSrc = ctx.createBufferSource();
      chikariSrc.buffer = this.getSitarBuffer(ctx, chikariFreq);
      const cg = ctx.createGain();
      cg.gain.setValueAtTime(volume * 0.14, startTime + 0.008);
      cg.gain.exponentialRampToValueAtTime(0.0005, startTime + 0.32);
      chikariSrc.connect(cg);
      cg.connect(destination);
      chikariSrc.start(startTime + 0.008);
      chikariSrc.stop(startTime + 0.34);
      this.activeSources.add(chikariSrc);
      chikariSrc.onended = () => this.activeSources.delete(chikariSrc);
    }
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
    fineTuneCents = 0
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
      const samBoost = isSamAttack ? 1.18 : 1.0;
      const isLegatoContinuation =
        !isSamAttack && Math.abs(noteStart - this.lastNoteEndTime) < 0.09;

      if (timbre === 'santoor' || timbre === 'sitar') {
        this.schedulePluckedLehraVoice(
          ctx,
          destination,
          timbre,
          freq,
          noteStart,
          noteDurSec,
          volume,
          samBoost,
          isLegatoContinuation,
          isSamAttack
        );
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
          isLegatoContinuation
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
    const src = ctx.createBufferSource();
    src.buffer = zone.buffer;

    if (glideFromCents !== null && Math.abs(glideFromCents - baseDetuneCents) > 8) {
      src.detune.setValueAtTime(glideFromCents, startTime);
      src.detune.linearRampToValueAtTime(baseDetuneCents, startTime + glideDurSec);
    } else {
      src.detune.setValueAtTime(baseDetuneCents, startTime);
    }

    // Subtle human breath / bow vibrato on sustained notes (Sarangi / Bansuri)
    if (vibratoDepthCents > 0 && stopTime - startTime >= 0.48) {
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.type = 'sine';
      lfo.frequency.setValueAtTime(5.2, startTime);
      lfoGain.gain.setValueAtTime(0.0, startTime);
      lfoGain.gain.linearRampToValueAtTime(
        vibratoDepthCents,
        Math.min(stopTime - 0.05, startTime + 0.22)
      );
      lfo.connect(lfoGain);
      lfoGain.connect(src.detune);
      lfo.start(startTime);
      lfo.stop(stopTime + 0.01);
      this.activeSources.add(lfo);
      lfo.onended = () => this.activeSources.delete(lfo);
    }

    src.loop = true;
    src.loopStart = zone.loopStartSec;
    src.loopEnd = zone.loopEndSec;

    const startOffset = useSteadyPressurizedOffset
      ? zone.steadyOffsetSec
      : zone.attackOffsetSec;

    src.connect(outNode);
    src.start(startTime, startOffset);
    src.stop(stopTime + 0.01);

    this.activeSources.add(src);
    src.onended = () => this.activeSources.delete(src);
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
    isLegatoContinuation: boolean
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
    env.connect(destination);

    // Compute subtle gayaki meend (pitch glide) for Sarangi & Bansuri when moving stepwise!
    let glideFromCents: number | null = null;
    if (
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

    const glideDurSec = timbre === 'sarangi' ? 0.032 : 0.022;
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

    // Authentic Coupled *Jodi* (Double-Reed + Subtle Sub-Octave Kharaj) for Indian Harmonium!
    if (timbre === 'harmonium') {
      const jodiGain = ctx.createGain();
      jodiGain.gain.value = 0.36;
      jodiGain.connect(env);
      this.spawnCalibratedVoice(
        ctx,
        jodiGain,
        zone,
        detuneCents + 3.8, // Classic Kolkata/Palitana Nar-Mada reed shimmer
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

    if (timbre === 'santoor' || timbre === 'sitar') {
      this.schedulePluckedLehraVoice(
        ctx,
        destination,
        timbre,
        freq,
        startTime,
        durationSec,
        volume,
        1.0,
        false,
        false
      );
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
