export type PitchName =
  | 'C'
  | 'C#'
  | 'D'
  | 'D#'
  | 'E'
  | 'F'
  | 'F#'
  | 'G'
  | 'G#'
  | 'A'
  | 'A#'
  | 'B';

export type TanpuraTuning = 'PA' | 'MA' | 'NI' | 'SA';
export type TanpuraSpeed = 'slow' | 'medium' | 'fast';

export interface TanpuraSampleEntry {
  buffer: AudioBuffer;
  naturalHz: number;
}

export const PITCH_FREQUENCIES: Record<PitchName, number> = {
  C: 130.81,
  'C#': 138.59,
  D: 146.83,
  'D#': 155.56,
  E: 164.81,
  F: 174.61,
  'F#': 185.0,
  G: 196.0,
  'G#': 207.65,
  A: 220.0,
  'A#': 233.08,
  B: 246.94,
};

export const PITCH_NAMES: PitchName[] = [
  'C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B',
];

/**
 * Computes exact micro-tuned Kharaj Sa fundamental (Hz) with ±50 cents fine-pitch offset.
 * Madhya Saptak Sa = 2 * getFineTunedPitchHz(pitch, fineTuneCents).
 */
export function getFineTunedPitchHz(pitch: PitchName, fineTuneCents = 0): number {
  const clampedCents = Math.max(-50, Math.min(50, fineTuneCents));
  return PITCH_FREQUENCIES[pitch] * Math.pow(2, clampedCents / 1200);
}

/**
 * Given any measured frequency in Hz (e.g. from striking physical Tabla Dayan `Na`),
 * finds the nearest PitchName `Sa` AND the exact fine-tune cent offset in [-50, +50]!
 */
export function matchFrequencyToNearestSa(detectedHz: number): {
  pitch: PitchName;
  fineTuneCents: number;
} {
  let bestPitch: PitchName = 'C#';
  let bestCents = 0;
  let bestAbs = Infinity;

  for (const p of PITCH_NAMES) {
    const madhyaSa = PITCH_FREQUENCIES[p] * 2;
    let cents = 1200 * Math.log2(detectedHz / madhyaSa);
    while (cents > 600) cents -= 1200;
    while (cents < -600) cents += 1200;
    if (Math.abs(cents) < bestAbs) {
      bestAbs = Math.abs(cents);
      bestPitch = p;
      bestCents = Math.round(cents);
    }
  }

  return {
    pitch: bestPitch,
    fineTuneCents: Math.max(-50, Math.min(50, bestCents)),
  };
}

/**
 * iShala-Class Studio Dual Acoustic Tanpura Engine:
 * - Plays real stereo Miraj Tanpura recordings across all 4 classical tunings:
 *     PA (`Pa–Sa–Sa–Sa`), MA (`Ma–Sa–Sa–Sa`), NI (`Ni–Sa–Sa–Sa`), SA (`Sa–Sa–Sa–Sa`)
 * - Honors global `fineTuneCents` (-50c..+50c) so Tanpura locks to your physical Tabla
 * - Supports `speed` ('slow' | 'medium' | 'fast') cycle overlap density
 * - Supports `dualEnabled` (Jodi Dual Tanpura: pairs left & right stereo Miraj drones
 *   offset in time with subtle +1.8c natural string shimmer for enveloping concert stage depth!)
 */
export class TanpuraDrone {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private leftPanner: StereoPannerNode | null = null;
  private rightPanner: StereoPannerNode | null = null;
  private primaryTimer: number | null = null;
  private secondaryTimer: number | null = null;
  private activeSources = new Set<AudioScheduledSourceNode>();
  private samplesByTuning: Partial<Record<TanpuraTuning, TanpuraSampleEntry>> = {};

  private destinationNode: AudioNode | null = null;
  private isPlaying = false;
  private pitch: PitchName = 'C#';
  private fineTuneCents = 0;
  private tuning: TanpuraTuning = 'PA';
  private speed: TanpuraSpeed = 'medium';
  private dualEnabled = false;
  private volume = 0.36;

  public setRealTanpuraSamples(
    samples: Partial<Record<TanpuraTuning, TanpuraSampleEntry>>
  ) {
    this.samplesByTuning = { ...samples };
  }

  private getSampleFor(tuning: TanpuraTuning): TanpuraSampleEntry | null {
    return (
      this.samplesByTuning[tuning] ??
      this.samplesByTuning.PA ??
      null
    );
  }

  public start(
    ctx: AudioContext,
    opts?: {
      pitch?: PitchName;
      fineTuneCents?: number;
      tuning?: TanpuraTuning;
      speed?: TanpuraSpeed;
      dualEnabled?: boolean;
      volume?: number;
      destination?: AudioNode;
    }
  ) {
    this.ctx = ctx;
    if (opts?.destination) this.destinationNode = opts.destination;
    if (opts?.pitch) this.pitch = opts.pitch;
    if (opts?.fineTuneCents !== undefined) this.fineTuneCents = opts.fineTuneCents;
    if (opts?.tuning) this.tuning = opts.tuning;
    if (opts?.speed) this.speed = opts.speed;
    if (opts?.dualEnabled !== undefined) this.dualEnabled = opts.dualEnabled;
    if (opts?.volume !== undefined) this.volume = opts.volume;

    if (this.isPlaying) {
      this.stop();
    }

    this.masterGain = ctx.createGain();
    this.masterGain.gain.setValueAtTime(this.volume, ctx.currentTime);
    this.masterGain.connect(this.destinationNode ?? ctx.destination);

    this.rightPanner = ctx.createStereoPanner();
    this.rightPanner.pan.value = this.dualEnabled ? 0.34 : 0.24;
    this.rightPanner.connect(this.masterGain);

    this.leftPanner = ctx.createStereoPanner();
    this.leftPanner.pan.value = -0.30;
    this.leftPanner.connect(this.masterGain);

    this.isPlaying = true;
    this.spawnStreamGrain('primary');

    if (this.dualEnabled) {
      // Stagger second Tanpura by ~1.85s so the two 4-string cycles interleave like two live players!
      this.secondaryTimer = window.setTimeout(() => {
        if (this.isPlaying && this.dualEnabled) {
          this.spawnStreamGrain('secondary');
        }
      }, 1850);
    }
  }

  private getPlaybackRate(sample: TanpuraSampleEntry, extraCents = 0): number {
    const targetHz = getFineTunedPitchHz(this.pitch, this.fineTuneCents + extraCents);
    let ratio = targetHz / sample.naturalHz;
    if (ratio < 0.70) ratio *= 2;
    if (ratio > 1.42) ratio *= 0.5;
    return ratio;
  }

  private getSpeedOverlapFactor(): number {
    if (this.speed === 'slow') return 0.86;
    if (this.speed === 'fast') return 0.56;
    return 0.72;
  }

  private spawnStreamGrain(which: 'primary' | 'secondary') {
    const chosenTuning: TanpuraTuning =
      which === 'secondary' && this.tuning !== 'SA'
        ? this.tuning
        : this.tuning;
    const sample = this.getSampleFor(chosenTuning);
    if (!this.ctx || !this.masterGain || !sample || !this.isPlaying) return;

    const now = this.ctx.currentTime;
    const shimmerCents = which === 'secondary' ? 1.8 : 0;
    const rate = this.getPlaybackRate(sample, shimmerCents);
    const effectiveDur = sample.buffer.duration / rate;
    const fadeSec = Math.min(1.45, effectiveDur * 0.24);

    const src = this.ctx.createBufferSource();
    src.buffer = sample.buffer;
    src.playbackRate.setValueAtTime(rate, now);

    const streamTrim = this.dualEnabled ? (which === 'primary' ? 0.78 : 0.68) : 1.0;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(streamTrim, now + fadeSec);
    g.gain.setValueAtTime(
      streamTrim,
      now + Math.max(fadeSec, effectiveDur - fadeSec)
    );
    g.gain.linearRampToValueAtTime(0.0001, now + effectiveDur);

    const targetOut =
      which === 'secondary'
        ? this.leftPanner ?? this.masterGain
        : this.rightPanner ?? this.masterGain;

    src.connect(g);
    g.connect(targetOut);
    src.start(now);
    src.stop(now + effectiveDur + 0.02);

    this.activeSources.add(src);
    src.onended = () => this.activeSources.delete(src);

    const nextTriggerMs = Math.max(
      1100,
      effectiveDur * this.getSpeedOverlapFactor() * 1000
    );

    const tid = window.setTimeout(() => {
      if (!this.isPlaying) return;
      if (which === 'secondary' && !this.dualEnabled) return;
      this.spawnStreamGrain(which);
    }, nextTriggerMs);

    if (which === 'primary') {
      this.primaryTimer = tid;
    } else {
      this.secondaryTimer = tid;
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
    const clamped = Math.max(-50, Math.min(50, Math.round(cents)));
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

  public setSpeed(speed: TanpuraSpeed) {
    if (this.speed !== speed) {
      this.speed = speed;
      this.restartIfPlaying();
    }
  }

  public setDualEnabled(enabled: boolean) {
    if (this.dualEnabled !== enabled) {
      this.dualEnabled = enabled;
      this.restartIfPlaying();
    }
  }

  public stop() {
    this.isPlaying = false;
    if (this.primaryTimer !== null) {
      clearTimeout(this.primaryTimer);
      this.primaryTimer = null;
    }
    if (this.secondaryTimer !== null) {
      clearTimeout(this.secondaryTimer);
      this.secondaryTimer = null;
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
  }
}
