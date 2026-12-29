import {
  getSwaraJustRatio,
  LEHRA_RAGA_LIST,
  LehraRagaId,
} from '../core/lehras/lehraCompositions';
import { AngMarker } from '../core/taals/taals';
import { CalibratedSampleZone } from './lehraEngine';
import { getFineTunedPitchHz, PitchName } from './tanpuraDrone';

export type SwarmandalMode = 'off' | 'every_sam' | 'every_2' | 'every_4';

/**
 * iShala-Inspired Raga Swarmandal (Sympathetic Harp Zither) & Bronze Manjeera Engine:
 * - Swarmandal plucks real multi-sampled Concert Harp strings tuned in pure Just Intonation
 *   to the active Raga's exact Aroha scale (`LEHRA_RAGA_LIST[raga].swarmandalScale`) with
 *   a graceful stereo sweep (gracefully falling back to Karplus-Strong if samples aren't loaded).
 * - Manjeera renders authentic bell-bronze hand cymbals (open bell ring on Sam/Tali,
 *   crisp damped bronze touch on Khali).
 */
export interface ManjeeraStrikePlan {
  kind: 'open' | 'closed';
  gainMul: number;
}

/**
 * Resolves the authentic Hindustani Manjeera (Kansa Hand Cymbals) stroke for any Taal & Matra:
 * - Bhajan / Folk Taals (`keherwa` 8-beat & `dadra` 6-beat): plays the iconic spaced *Chhin · Chak*
 *   groove (`1: Open, 3: Closed, 5: Open, 7: Closed` for Keherwa; `1: Open, 3: Closed, 4: Open, 6: Closed`
 *   for Dadra), resting cleanly on weak off-beats.
 * - Classical Taals (`teentaal`, `jhaptaal`, `rupak`, `ektaal`, `deepchandi`, `dhamar`, etc.):
 *   marks ONLY the Taal's true Vibhag Angs (`Sam`/`Tali` = Open, `Khali` = Closed) and stays SILENT
 *   on inner matras (2, 3, 4, etc.) so Tabla & vocals breathe cleanly.
 */
export function resolveManjeeraAction(
  taalId: string,
  matraOneBased: number,
  marker?: AngMarker
): ManjeeraStrikePlan | null {
  if (taalId === 'keherwa') {
    if (matraOneBased === 1) return { kind: 'open', gainMul: 0.72 };
    if (matraOneBased === 3) return { kind: 'closed', gainMul: 0.44 };
    if (matraOneBased === 5) return { kind: 'open', gainMul: 0.50 };
    if (matraOneBased === 7) return { kind: 'closed', gainMul: 0.42 };
    return null;
  }

  if (taalId === 'dadra') {
    if (matraOneBased === 1) return { kind: 'open', gainMul: 0.72 };
    if (matraOneBased === 3) return { kind: 'closed', gainMul: 0.42 };
    if (matraOneBased === 4) return { kind: 'open', gainMul: 0.50 };
    if (matraOneBased === 6) return { kind: 'closed', gainMul: 0.40 };
    return null;
  }

  // All classical & custom Taals: mark strictly on Vibhag Angs (Sam/Tali = Open, Khali = Closed; inner beats silent)
  if (!marker) return null;
  if (marker.kind === 'sam') return { kind: 'open', gainMul: 0.72 };
  if (marker.kind === 'tali') return { kind: 'open', gainMul: 0.54 };
  return { kind: 'closed', gainMul: 0.48 };
}

export class SwarmandalAndManjeeraEngine {
  private stringCache = new Map<string, AudioBuffer>();
  private harpZonesProvider: (() => CalibratedSampleZone[]) | null = null;
  private realManjeeraProvider:
    | (() => { open: AudioBuffer | null; closed: AudioBuffer | null })
    | null = null;
  private manjeeraOpenBuf: AudioBuffer | null = null;
  private manjeeraClosedBuf: AudioBuffer | null = null;
  private activeOpenManjeeraGain: GainNode | null = null;
  private sweepToggle = 0;
  private manjeeraRr = 0;

  /** Connects shared decoded Concert Harp buffers from LehraSynth (zero duplicate RAM). */
  public setHarpZonesProvider(provider: () => CalibratedSampleZone[]) {
    this.harpZonesProvider = provider;
  }

  /** Connects real CC0 recorded Himalayan Kansa-bronze Manjeera buffers from RealTablaSampleBank. */
  public setRealManjeeraProvider(
    provider: () => { open: AudioBuffer | null; closed: AudioBuffer | null }
  ) {
    this.realManjeeraProvider = provider;
  }

  private pickNearestHarpZone(targetHz: number): {
    zone: CalibratedSampleZone;
    detuneCents: number;
  } | null {
    const list = this.harpZonesProvider?.() ?? [];
    if (list.length === 0) return null;
    let best = list[0];
    let bestAbs = Infinity;
    for (const z of list) {
      const c = Math.abs(1200 * Math.log2(targetHz / z.naturalHz));
      if (c < bestAbs) {
        bestAbs = c;
        best = z;
      }
    }
    return {
      zone: best,
      detuneCents: 1200 * Math.log2(targetHz / best.naturalHz),
    };
  }

  private getPluckedStringBuffer(ctx: AudioContext, freq: number): AudioBuffer {
    const key = `${Math.round(freq * 10)}_${ctx.sampleRate}`;
    const cached = this.stringCache.get(key);
    if (cached) return cached;

    const sr = ctx.sampleRate;
    const dur = 2.3;
    const len = Math.floor(sr * dur);
    const buf = ctx.createBuffer(1, len, sr);
    const out = buf.getChannelData(0);

    // Karplus-Strong waveguide zither string with warm wooden soundboard body!
    const period = Math.max(8, Math.round(sr / freq));
    const ring = new Float32Array(period);
    let lpInit = 0;
    for (let i = 0; i < period; i++) {
      const w = Math.random() * 2 - 1;
      // Soft fingertip pluck excitation (warm, non-metallic)
      lpInit = lpInit * 0.62 + w * 0.38;
      ring[i] = lpInit * Math.sin((Math.PI * i) / period);
    }

    let cursor = 0;
    const damping = Math.min(0.9968, 0.991 + freq / 220000);
    for (let i = 0; i < len; i++) {
      const next = (cursor + 1) % period;
      const sample = ring[cursor];
      // Two-point lowpass string reflection + tiny sympathetic shimmer
      ring[cursor] = (0.54 * sample + 0.46 * ring[next]) * damping;
      cursor = next;

      const t = i / sr;
      const env = (1 - Math.exp(-t * 900)) * Math.exp(-t * 1.45);
      out[i] = sample * env * 0.75;
    }

    if (this.stringCache.size > 160) {
      this.stringCache.clear();
    }
    this.stringCache.set(key, buf);
    return buf;
  }

  private ensureManjeeraBuffers(ctx: AudioContext) {
    if (
      this.manjeeraOpenBuf &&
      this.manjeeraClosedBuf &&
      this.manjeeraOpenBuf.sampleRate === ctx.sampleRate
    ) {
      return;
    }

    const sr = ctx.sampleRate;

    // 1. Open resonant Kansa-bronze Manjeera bell (Sam & Tali)
    const openLen = Math.floor(sr * 0.68);
    const openBuf = ctx.createBuffer(1, openLen, sr);
    const od = openBuf.getChannelData(0);
    const modes = [
      { f: 2740, amp: 0.44, dec: 5.8 },
      { f: 4160, amp: 0.30, dec: 7.4 },
      { f: 5845, amp: 0.18, dec: 10.5 },
      { f: 7980, amp: 0.10, dec: 15.0 },
      { f: 2747, amp: 0.14, dec: 6.1 }, // Natural bronze acoustic beat shimmer!
    ];
    for (let i = 0; i < openLen; i++) {
      const t = i / sr;
      const chink = (Math.random() * 2 - 1) * Math.exp(-t * 680) * 0.25;
      let sum = 0;
      for (const m of modes) {
        sum += m.amp * Math.sin(2 * Math.PI * m.f * t) * Math.exp(-t * m.dec);
      }
      od[i] = Math.tanh((sum + chink) * 1.1) * 0.62;
    }
    this.manjeeraOpenBuf = openBuf;

    // 2. Damped closed bronze click (Khali)
    const closedLen = Math.floor(sr * 0.11);
    const closedBuf = ctx.createBuffer(1, closedLen, sr);
    const cd = closedBuf.getChannelData(0);
    for (let i = 0; i < closedLen; i++) {
      const t = i / sr;
      const chink = (Math.random() * 2 - 1) * Math.exp(-t * 520) * 0.28;
      const body =
        (0.45 * Math.sin(2 * Math.PI * 2680 * t) +
          0.25 * Math.sin(2 * Math.PI * 4050 * t)) *
        Math.exp(-t * 48.0);
      cd[i] = Math.tanh(body + chink) * 0.48;
    }
    this.manjeeraClosedBuf = closedBuf;
  }

  public triggerSwarmandalSweep(
    ctx: AudioContext,
    destination: AudioNode,
    startTime: number,
    raga: LehraRagaId,
    pitch: PitchName,
    fineTuneCents = 0,
    volume = 0.42,
    direction?: 'asc' | 'desc'
  ) {
    if (volume <= 0.005) return;

    const ragaMeta =
      LEHRA_RAGA_LIST.find((r) => r.id === raga) ?? LEHRA_RAGA_LIST[0];
    const baseSa = getFineTunedPitchHz(pitch, fineTuneCents) * 2;
    const dir = direction ?? (this.sweepToggle++ % 2 === 0 ? 'asc' : 'desc');

    const scale =
      dir === 'asc'
        ? [...ragaMeta.swarmandalScale]
        : [...ragaMeta.swarmandalScale].reverse();

    const stepSec = 0.042; // Graceful 42ms finger harp glissando across Raga strings
    let cumulativeOffset = 0;
    scale.forEach((swara, idx) => {
      const freq = baseSa * getSwaraJustRatio(swara);
      const t = startTime + cumulativeOffset;
      // Natural human finger acceleration curve across the harp strings (slightly faster through middle strings, poised landing)
      const accel =
        idx === scale.length - 2 ? 1.18 : idx > 1 && idx < scale.length - 2 ? 0.88 : 1.04;
      cumulativeOffset += stepSec * accel;
      const picked = this.pickNearestHarpZone(freq);

      const src = ctx.createBufferSource();
      const pan = ctx.createStereoPanner();
      const frac = scale.length > 1 ? idx / (scale.length - 1) : 0.5;
      pan.pan.value = -0.28 + frac * 0.56;

      const g = ctx.createGain();
      // Accent the final landing string (Taar Sa or Madhya Sa) gently
      const stringAccent = idx === scale.length - 1 ? 1.15 : 0.88;

      if (picked) {
        src.buffer = picked.zone.buffer;
        src.detune.setValueAtTime(picked.detuneCents, t);
        const peak = Math.min(0.88, volume * 0.52 * stringAccent * picked.zone.normGain);
        g.gain.setValueAtTime(0.0004, t);
        g.gain.linearRampToValueAtTime(peak, t + 0.004);
        g.gain.exponentialRampToValueAtTime(0.0004, t + 2.45);
        src.connect(g);
        g.connect(pan);
        pan.connect(destination);
        src.start(t, 0);
        src.stop(t + 2.48);
      } else {
        src.buffer = this.getPluckedStringBuffer(ctx, freq);
        g.gain.setValueAtTime(Math.min(0.9, volume * 0.55 * stringAccent), t);
        src.connect(g);
        g.connect(pan);
        pan.connect(destination);
        src.start(t);
      }
    });
  }

  public triggerManjeera(
    ctx: AudioContext,
    destination: AudioNode,
    time: number,
    taalId: string,
    matraOneBased: number,
    marker?: AngMarker,
    volume = 0.48
  ) {
    if (volume <= 0.005) return;

    const action = resolveManjeeraAction(taalId, matraOneBased, marker);
    if (!action) return;

    const isOpenClash = action.kind === 'open';

    // Physical two-hand bronze cup choke: clapping the cups shut ("Chak") damps any previous open "Chhin" ring!
    if (!isOpenClash && this.activeOpenManjeeraGain) {
      try {
        this.activeOpenManjeeraGain.gain.cancelScheduledValues(time);
        this.activeOpenManjeeraGain.gain.setTargetAtTime(0.0001, time, 0.009);
      } catch {
        // Ignore if already ended
      }
      this.activeOpenManjeeraGain = null;
    }

    const real = this.realManjeeraProvider?.();
    let buf: AudioBuffer | null = isOpenClash
      ? real?.open ?? null
      : real?.closed ?? null;
    if (!buf) {
      this.ensureManjeeraBuffers(ctx);
      buf = isOpenClash ? this.manjeeraOpenBuf : this.manjeeraClosedBuf;
    }
    if (!buf) return;

    this.manjeeraRr = (this.manjeeraRr + 1) % 5;
    const microCents = [-12, 8, -5, 14, -9][this.manjeeraRr];

    const src = ctx.createBufferSource();
    src.buffer = buf;
    src.detune.setValueAtTime(microCents, time);

    const g = ctx.createGain();
    g.gain.setValueAtTime(Math.min(0.95, volume * action.gainMul), time);
    if (isOpenClash) {
      this.activeOpenManjeeraGain = g;
    }

    src.connect(g);
    g.connect(destination);
    src.start(time);
  }
}
