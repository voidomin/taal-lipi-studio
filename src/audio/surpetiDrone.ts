import { CalibratedSampleZone } from './lehraEngine';
import { getFineTunedPitchHz, PitchName, TanpuraTuning } from './tanpuraDrone';

const SURPETI_CURVE_LEN = 32;
function buildSurpetiFadeIn(peak: number): Float32Array {
  const c = new Float32Array(SURPETI_CURVE_LEN);
  for (let i = 0; i < SURPETI_CURVE_LEN; i++) {
    c[i] = Math.max(0.0002, peak * Math.sin((i / (SURPETI_CURVE_LEN - 1)) * Math.PI * 0.5));
  }
  return c;
}
function buildSurpetiFadeOut(peak: number): Float32Array {
  const c = new Float32Array(SURPETI_CURVE_LEN);
  for (let i = 0; i < SURPETI_CURVE_LEN; i++) {
    c[i] = Math.max(0.0002, peak * Math.cos((i / (SURPETI_CURVE_LEN - 1)) * Math.PI * 0.5));
  }
  return c;
}

/**
 * Authentic Sur-Peti (Indian Shruti Box) Continuous Reed Drone Engine:
 * - Zero extra sample download: reuses the studio-calibrated Indian Harmonium reed bank
 *   (`LehraSynth.getHarmoniumZones()`) to voice warm continuous `Kharaj Sa + Pa/Ma/Ni + Madhya Sa'` reeds!
 * - Equal-power overlapping bellows grains (3.8s length, 1.1s smooth crossfade) eliminate any loop click
 *   or harsh breathing gap — ideal for vocalists & Bansuri flutists alongside or instead of Tanpura!
 */
export class SurpetiDrone {
  private ctx: AudioContext | null = null;
  private destinationNode: AudioNode | null = null;
  private masterGain: GainNode | null = null;
  private warmLp: BiquadFilterNode | null = null;
  private schedulerInterval: number | null = null;
  private nextGrainTime = 0;
  private activeSources = new Set<AudioScheduledSourceNode>();

  private zonesProvider: (() => CalibratedSampleZone[]) | null = null;
  private isPlaying = false;
  private pitch: PitchName = 'C#';
  private fineTuneCents = 0;
  private tuning: TanpuraTuning = 'PA';
  private volume = 0.32;

  public setHarmoniumZonesProvider(fn: () => CalibratedSampleZone[]) {
    this.zonesProvider = fn;
  }

  private getChordFrequencies(): Array<{ hz: number; weight: number; detuneOffset: number }> {
    const kharajSa = getFineTunedPitchHz(this.pitch, this.fineTuneCents);
    const madhyaSa = kharajSa * 2;
    const secondRatio =
      this.tuning === 'MA'
        ? 4 / 3
        : this.tuning === 'NI'
          ? 15 / 8
          : this.tuning === 'SA'
            ? 2.0
            : 1.5; // PA (Just fifth 3:2)

    if (this.tuning === 'SA') {
      return [
        { hz: kharajSa, weight: 0.56, detuneOffset: -1.2 },
        { hz: madhyaSa, weight: 0.44, detuneOffset: 1.4 },
      ];
    }

    return [
      { hz: kharajSa, weight: 0.48, detuneOffset: -1.1 },
      { hz: kharajSa * secondRatio, weight: 0.34, detuneOffset: 0.8 },
      { hz: madhyaSa, weight: 0.28, detuneOffset: 1.5 },
    ];
  }

  private pickNearestZone(targetHz: number): { zone: CalibratedSampleZone; detuneCents: number } | null {
    const zones = this.zonesProvider?.() ?? [];
    if (zones.length === 0) return null;
    let best = zones[0];
    let bestAbs = Infinity;
    for (const z of zones) {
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

  public start(
    ctx: AudioContext,
    opts?: {
      pitch?: PitchName;
      fineTuneCents?: number;
      tuning?: TanpuraTuning;
      volume?: number;
      destination?: AudioNode;
    }
  ) {
    this.ctx = ctx;
    if (opts?.destination) this.destinationNode = opts.destination;
    if (opts?.pitch) this.pitch = opts.pitch;
    if (opts?.fineTuneCents !== undefined) this.fineTuneCents = opts.fineTuneCents;
    if (opts?.tuning) this.tuning = opts.tuning;
    if (opts?.volume !== undefined) this.volume = opts.volume;

    if (this.isPlaying) {
      this.stop();
    }

    this.warmLp = ctx.createBiquadFilter();
    this.warmLp.type = 'lowpass';
    this.warmLp.frequency.setValueAtTime(2750, ctx.currentTime);
    this.warmLp.Q.setValueAtTime(0.65, ctx.currentTime);

    this.masterGain = ctx.createGain();
    this.masterGain.gain.setValueAtTime(this.volume, ctx.currentTime);

    this.warmLp.connect(this.masterGain);
    this.masterGain.connect(this.destinationNode ?? ctx.destination);

    this.isPlaying = true;
    this.nextGrainTime = ctx.currentTime + 0.02;
    this.runScheduler();
    this.schedulerInterval = window.setInterval(() => this.runScheduler(), 280);
  }

  private runScheduler() {
    if (!this.ctx || !this.isPlaying) return;
    const horizon = this.ctx.currentTime + 1.8;
    while (this.nextGrainTime < horizon) {
      const step = this.spawnBellowsGrain(this.nextGrainTime);
      if (step <= 0) break;
      this.nextGrainTime += step;
    }
  }

  private spawnBellowsGrain(scheduledTime: number): number {
    if (!this.ctx || !this.warmLp || !this.isPlaying) return 0;
    const startTime = Math.max(this.ctx.currentTime + 0.01, scheduledTime);
    const grainDur = 3.8;
    const fadeSec = 1.1;
    const notes = this.getChordFrequencies();

    let spawnedAny = false;
    for (const note of notes) {
      const picked = this.pickNearestZone(note.hz);
      if (picked) {
        spawnedAny = true;
        const { zone, detuneCents } = picked;
        const src = this.ctx.createBufferSource();
        src.buffer = zone.buffer;
        src.loop = true;
        src.loopStart = zone.loopStartSec;
        src.loopEnd = zone.loopEndSec;
        src.detune.setValueAtTime(detuneCents + note.detuneOffset, startTime);

        const g = this.ctx.createGain();
        const peak = Math.min(0.45, note.weight * 0.44 * zone.normGain);
        g.gain.setValueCurveAtTime(buildSurpetiFadeIn(peak), startTime, fadeSec);
        g.gain.setValueAtTime(peak, startTime + grainDur - fadeSec);
        g.gain.setValueCurveAtTime(buildSurpetiFadeOut(peak), startTime + grainDur - fadeSec, fadeSec);

        src.connect(g);
        g.connect(this.warmLp);
        src.start(startTime, zone.steadyOffsetSec);
        src.stop(startTime + grainDur + 0.03);
        this.activeSources.add(src);
        src.onended = () => this.activeSources.delete(src);
      } else {
        // Warm organic reed oscillator fallback if Harmonium bank is still decoding
        spawnedAny = true;
        const osc = this.ctx.createOscillator();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(note.hz, startTime);
        osc.detune.setValueAtTime(note.detuneOffset, startTime);
        const g = this.ctx.createGain();
        const peak = note.weight * 0.14;
        g.gain.setValueCurveAtTime(buildSurpetiFadeIn(peak), startTime, fadeSec);
        g.gain.setValueAtTime(peak, startTime + grainDur - fadeSec);
        g.gain.setValueCurveAtTime(buildSurpetiFadeOut(peak), startTime + grainDur - fadeSec, fadeSec);
        osc.connect(g);
        g.connect(this.warmLp);
        osc.start(startTime);
        osc.stop(startTime + grainDur + 0.03);
        this.activeSources.add(osc);
        osc.onended = () => this.activeSources.delete(osc);
      }
    }

    return spawnedAny ? grainDur - fadeSec : 0;
  }

  /** Renders continuous Sur-Peti reed drone into an OfflineAudioContext for WAV export. */
  public renderOffline(
    offline: OfflineAudioContext,
    destination: AudioNode,
    totalSec: number,
    pitch: PitchName,
    fineTuneCents: number,
    tuning: TanpuraTuning,
    volume: number
  ) {
    if (volume <= 0.005) return;
    this.pitch = pitch;
    this.fineTuneCents = fineTuneCents;
    this.tuning = tuning;

    const lp = offline.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 2750;
    const master = offline.createGain();
    master.gain.value = volume * 0.85;
    lp.connect(master);
    master.connect(destination);

    const notes = this.getChordFrequencies();
    const grainDur = 3.8;
    const fadeSec = 1.05;
    const step = grainDur - fadeSec;

    for (let t = 0; t < totalSec; t += step) {
      const end = Math.min(totalSec, t + grainDur);
      for (const note of notes) {
        const picked = this.pickNearestZone(note.hz);
        if (!picked) continue;
        const src = offline.createBufferSource();
        src.buffer = picked.zone.buffer;
        src.loop = true;
        src.loopStart = picked.zone.loopStartSec;
        src.loopEnd = picked.zone.loopEndSec;
        src.detune.setValueAtTime(picked.detuneCents + note.detuneOffset, t);

        const g = offline.createGain();
        const peak = Math.min(0.45, note.weight * 0.44 * picked.zone.normGain);
        const segDur = Math.max(0.08, end - t);
        const fIn = Math.min(segDur * 0.45, t === 0 ? 0.12 : fadeSec);
        const fOut = Math.min(segDur * 0.45, Math.max(0.04, segDur * 0.35));
        const holdAt = Math.max(t + fIn, end - fOut);
        g.gain.setValueCurveAtTime(buildSurpetiFadeIn(peak), t, Math.max(0.02, fIn));
        g.gain.setValueAtTime(peak, holdAt);
        g.gain.setValueCurveAtTime(buildSurpetiFadeOut(peak), holdAt, Math.max(0.02, end - holdAt));

        src.connect(g);
        g.connect(lp);
        src.start(t, picked.zone.steadyOffsetSec);
        src.stop(end + 0.02);
      }
    }
  }

  public setVolume(vol: number) {
    this.volume = Math.max(0, Math.min(1, vol));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.05);
    }
  }

  private restartIfPlaying() {
    if (this.isPlaying && this.ctx) {
      this.start(this.ctx);
    }
  }

  public setPitch(pitch: PitchName, fineTuneCents?: number) {
    const nextFine = fineTuneCents !== undefined ? fineTuneCents : this.fineTuneCents;
    const changed = this.pitch !== pitch || this.fineTuneCents !== nextFine;
    this.pitch = pitch;
    this.fineTuneCents = nextFine;
    if (changed) this.restartIfPlaying();
  }

  public setFineTuneCents(cents: number) {
    const clamped = Math.max(-120, Math.min(120, Math.round(cents)));
    if (this.fineTuneCents !== clamped) {
      this.fineTuneCents = clamped;
      this.restartIfPlaying();
    }
  }

  public setTuning(tuning: TanpuraTuning) {
    if (this.tuning !== tuning) {
      this.tuning = tuning;
      this.restartIfPlaying();
    }
  }

  public stop() {
    this.isPlaying = false;
    if (this.schedulerInterval !== null) {
      clearInterval(this.schedulerInterval);
      this.schedulerInterval = null;
    }
    this.activeSources.forEach((s) => {
      try {
        s.stop();
      } catch {
        // Ignore already stopped
      }
    });
    this.activeSources.clear();
    if (this.masterGain && this.ctx) {
      try {
        this.masterGain.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.06);
      } catch {
        // Ignore
      }
      this.masterGain = null;
    }
    this.warmLp = null;
  }
}
