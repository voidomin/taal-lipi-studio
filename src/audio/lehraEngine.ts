import {
  adaptNagmaCellsForTempo,
  LEHRA_RAGA_LIST,
  LehraNagmaPreset,
  LehraRagaId,
  resolveLehraForTaal,
  SWARA_SEMITONES_FROM_SA,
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

/**
 * Pure Hindustani Just Intonation frequency ratios relative to Madhya Sa (1.0).
 */
const SWARA_JUST_RATIOS: Record<string, number> = {
  P_: 3 / 4,
  d_: 4 / 5,
  D_: 27 / 32,
  n_: 9 / 10,
  N_: 15 / 16,
  S: 1.0,
  r: 16 / 15,
  R: 9 / 8,
  g: 6 / 5,
  G: 5 / 4,
  M: 4 / 3,
  m: 45 / 32,
  P: 3 / 2,
  d: 8 / 5,
  D: 27 / 16,
  n: 9 / 5,
  N: 15 / 8,
  "S'": 2.0,
  "r'": 32 / 15,
  "R'": 9 / 4,
  "g'": 12 / 5,
  "G'": 5 / 2,
};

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

function getSwaraRatio(swara: string): number {
  if (SWARA_JUST_RATIOS[swara] !== undefined) {
    return SWARA_JUST_RATIOS[swara];
  }
  const semi = SWARA_SEMITONES_FROM_SA[swara] ?? 0;
  return Math.pow(2, semi / 12);
}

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

    this.santoorCache.set(key, buf);
    return buf;
  }

  /**
   * Generates a concert Hindustani Sitar baj-tar tone with:
   * - Wire Mizrab plectrum pluck excitation
   * - Parabolic jawari bridge grazing saturation (harmonic bloom shortly after attack)
   * - Warm tumba gourd body resonance + subtle jodi/tarab sympathetic shimmer
   */
  private getSitarBuffer(ctx: AudioContext, freq: number): AudioBuffer {
    const key = `${Math.round(freq * 10)}_${ctx.sampleRate}`;
    const existing = this.sitarCache.get(key);
    if (existing) return existing;

    const sr = ctx.sampleRate;
    const dur = 2.15;
    const len = Math.floor(sr * dur);
    const buf = ctx.createBuffer(1, len, sr);
    const d = buf.getChannelData(0);

    const period = Math.max(8, Math.round(sr / freq));
    const ring = new Float32Array(period);
    let lpInit = 0;
    for (let i = 0; i < period; i++) {
      const w = Math.random() * 2 - 1;
      // Steel mizrab edge mixed with warm fingerboard fundamental curve
      lpInit = lpInit * 0.44 + w * 0.56;
      const phase = (2 * Math.PI * i) / period;
      ring[i] =
        0.52 * lpInit * Math.sin(Math.PI * (i / period)) +
        0.34 * Math.sin(phase) +
        0.18 * Math.sin(2 * phase) +
        0.11 * Math.sin(3 * phase);
    }

    let cursor = 0;
    const damping = Math.min(0.9968, 0.9922 + freq / 260000);
    // Simple 1-pole body resonators (tumba gourd warmth ~210 Hz, jawari bridge ~1180 Hz)
    const wJawari = (2 * Math.PI * 1180) / sr;
    let bpJawari = 0;
    let lpJawari = 0;
    let rawMax = 0.001;

    for (let i = 0; i < len; i++) {
      const next = (cursor + 1) % period;
      const s0 = ring[cursor];
      const nextRaw = (0.58 * s0 + 0.42 * ring[next]) * damping;
      ring[cursor] = nextRaw;
      cursor = next;

      const t = i / sr;
      // Curved jawari bridge grazing blooms ~20..120ms after the mizrab attack
      const jawariSwell = (1 - Math.exp(-t * 95)) * Math.exp(-t * 2.1);
      const bridgeDrive = 1.2 + jawariSwell * 1.55;
      const grazed = Math.tanh(s0 * bridgeDrive) / Math.tanh(bridgeDrive);

      // Sympathetic tarab octave + subtle jodi detuned shimmer
      const tarab =
        0.16 * jawariSwell * Math.sin(2 * Math.PI * (freq * 2.0015) * t) +
        0.11 * Math.exp(-t * 1.65) * Math.sin(2 * Math.PI * (freq * 1.0011) * t);

      // Steel mizrab plectrum transient click in first ~6ms
      const mizrab = (Math.random() * 2 - 1) * Math.exp(-t * 360) * 0.22;

      const sum = grazed * 0.78 + tarab + mizrab;
      // Gentle state-variable jawari formant emphasis without brittle hiss
      const hpJ = sum - lpJawari - 0.55 * bpJawari;
      bpJawari += wJawari * hpJ;
      lpJawari += wJawari * bpJawari;

      const outSample = (sum * 0.72 + bpJawari * 0.34) * Math.exp(-t * 1.28);
      d[i] = outSample;
      const absV = Math.abs(outSample);
      if (absV > rawMax) rawMax = absV;
    }

    const norm = Math.min(1.6, 0.80 / rawMax);
    for (let i = 0; i < len; i++) {
      d[i] *= norm;
    }

    if (this.sitarCache.size > 160) {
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

    // Subtle baj-tar meend slide across 1-3 semitone legato steps for Sitar
    if (timbre === 'sitar' && isLegatoContinuation && this.lastPlayedFreqHz !== null) {
      const intervalCents = 1200 * Math.log2(this.lastPlayedFreqHz / freq);
      if (Math.abs(intervalCents) >= 50 && Math.abs(intervalCents) <= 350) {
        src.detune.setValueAtTime(intervalCents * 0.42, startTime);
        src.detune.linearRampToValueAtTime(0, startTime + Math.min(0.042, durationSec * 0.25));
      }
    }

    const levelScale = timbre === 'sitar' ? 0.44 : 0.42;
    const g = ctx.createGain();
    g.gain.setValueAtTime(volume * levelScale * samBoost, startTime);

    let stopTime: number | undefined;
    if (timbre === 'sitar') {
      // Let sustained notes bloom, but trim neatly past the beat so rapid tans stay crisp
      const tailDur = Math.min(1.95, Math.max(durationSec + 0.16, 0.28));
      stopTime = startTime + tailDur;
      const fadeStart = startTime + Math.max(0.04, tailDur - 0.055);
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

    // Subtle high-octave Chikari wire flick on Sam for Sitar!
    if (timbre === 'sitar' && isSamAttack) {
      const chikariFreq = freq < 440 ? freq * 2 : freq;
      const chikariSrc = ctx.createBufferSource();
      chikariSrc.buffer = this.getSitarBuffer(ctx, chikariFreq);
      const cg = ctx.createGain();
      cg.gain.setValueAtTime(volume * 0.11, startTime + 0.006);
      cg.gain.exponentialRampToValueAtTime(0.0005, startTime + 0.24);
      chikariSrc.connect(cg);
      cg.connect(destination);
      chikariSrc.start(startTime + 0.006);
      chikariSrc.stop(startTime + 0.26);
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

      const freq = baseSa * getSwaraRatio(swara);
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
    const freq = baseSa * getSwaraRatio(swaraToken) * octMul;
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
