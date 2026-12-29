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
  gainTrim?: number;
}

const EP_CURVE_LEN = 32;
function buildEqualPowerFadeIn(peak: number): Float32Array {
  const c = new Float32Array(EP_CURVE_LEN);
  for (let i = 0; i < EP_CURVE_LEN; i++) {
    c[i] = Math.max(0.0001, peak * Math.sin((i / (EP_CURVE_LEN - 1)) * Math.PI * 0.5));
  }
  return c;
}
function buildEqualPowerFadeOut(peak: number): Float32Array {
  const c = new Float32Array(EP_CURVE_LEN);
  for (let i = 0; i < EP_CURVE_LEN; i++) {
    c[i] = Math.max(0.0001, peak * Math.cos((i / (EP_CURVE_LEN - 1)) * Math.PI * 0.5));
  }
  return c;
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

export interface ShrutiReferenceInfo {
  pitch: PitchName;
  hindustani: { en: string; kn: string; hi: string };
  karnatic: { en: string; kn: string; hi: string };
  recommendedFor: { en: string; kn: string; hi: string };
}

/**
 * 12-Note Western ↔ Hindustani (Safed/Kali) ↔ Karnatic (Mane/Shruti) Equivalency
 * & Vocal/Instrument Tonic Guide from Guru Notebook pp. 50–51.
 */
export const SHRUTI_REFERENCE_BY_PITCH: Record<PitchName, ShrutiReferenceInfo> = {
  C: {
    pitch: 'C',
    hindustani: { en: 'White 1 (Safed 1)', kn: 'ಬಿಳಿ ೧ (ಸಫೇದ್ ೧)', hi: 'सफ़ेद १' },
    karnatic: { en: '1 Shruti (1st Mane)', kn: '೧ನೇ ಮನೆ (೧ ಶ್ರುತಿ)', hi: '१ श्रुति' },
    recommendedFor: {
      en: 'Male Vocal · Sarod',
      kn: 'ಪುರುಷ ಗಾಯನ · ಸರೋದ್',
      hi: 'पुरुष गायन · सरोद',
    },
  },
  'C#': {
    pitch: 'C#',
    hindustani: { en: 'Black 1 (Kali 1)', kn: 'ಕಪ್ಪು ೧ (ಕಾಲಿ ೧)', hi: 'काली १' },
    karnatic: { en: '1½ Shruti', kn: '೧½ ಶ್ರುತಿ', hi: '१½ श्रुति' },
    recommendedFor: {
      en: 'Male Vocal · Sitar · Solo Tabla',
      kn: 'ಪುರುಷ ಗಾಯನ · ಸಿತಾರ್ · ತಬಲಾ ಸೋಲೋ',
      hi: 'पुरुष गायन · सितार · तबला एकल',
    },
  },
  D: {
    pitch: 'D',
    hindustani: { en: 'White 2 (Safed 2)', kn: 'ಬಿಳಿ ೨ (ಸಫೇದ್ ೨)', hi: 'सफ़ेद २' },
    karnatic: { en: '2 Shruti (2nd Mane)', kn: '೨ನೇ ಮನೆ (೨ ಶ್ರುತಿ)', hi: '२ श्रुति' },
    recommendedFor: {
      en: 'Male Vocal · Sitar',
      kn: 'ಪುರುಷ ಗಾಯನ · ಸಿತಾರ್',
      hi: 'पुरुष गायन · सितार',
    },
  },
  'D#': {
    pitch: 'D#',
    hindustani: { en: 'Black 2 (Kali 2)', kn: 'ಕಪ್ಪು ೨ (ಕಾಲಿ ೨)', hi: 'काली २' },
    karnatic: { en: '2½ Shruti', kn: '೨½ ಶ್ರುತಿ', hi: '२½ श्रुति' },
    recommendedFor: {
      en: 'Male Vocal · Santoor',
      kn: 'ಪುರುಷ ಗಾಯನ · ಸಂತೂರ್',
      hi: 'पुरुष गायन · संतूर',
    },
  },
  E: {
    pitch: 'E',
    hindustani: { en: 'White 3 (Safed 3)', kn: 'ಬಿಳಿ ೩ (ಸಫೇದ್ ೩)', hi: 'सफ़ेद ३' },
    karnatic: { en: '3 Shruti (3rd Mane)', kn: '೩ನೇ ಮನೆ (೩ ಶ್ರುತಿ)', hi: '३ श्रुति' },
    recommendedFor: {
      en: 'Bansuri Flute · Sarangi · Violin',
      kn: 'ಕೊಳಲು (ಬಾನ್ಸುರಿ) · ಸಾರಂಗಿ · ಪಿಟೀಲು',
      hi: 'बाँसुरी · सारंगी · वायलिन',
    },
  },
  F: {
    pitch: 'F',
    hindustani: { en: 'White 4 (Safed 4)', kn: 'ಬಿಳಿ ೪ (ಸಫೇದ್ ೪)', hi: 'सफ़ेद ४' },
    karnatic: { en: '4 Shruti (4th Mane)', kn: '೪ನೇ ಮನೆ (೪ ಶ್ರುತಿ)', hi: '४ श्रुति' },
    recommendedFor: {
      en: 'Bansuri Flute · Sarangi · Violin',
      kn: 'ಕೊಳಲು · ಸಾರಂಗಿ · ಪಿಟೀಲು',
      hi: 'बाँसुरी · सारंगी · वायलिन',
    },
  },
  'F#': {
    pitch: 'F#',
    hindustani: { en: 'Black 3 (Kali 3)', kn: 'ಕಪ್ಪು ೩ (ಕಾಲಿ ೩)', hi: 'काली ३' },
    karnatic: { en: '4½ Shruti', kn: '೪½ ಶ್ರುತಿ', hi: '४½ श्रुति' },
    recommendedFor: {
      en: 'High Male / Low Female Vocal',
      kn: 'ಮಧ್ಯಮ ಶ್ರುತಿ ಗಾಯನ',
      hi: 'मध्यम श्रुति गायन',
    },
  },
  G: {
    pitch: 'G',
    hindustani: { en: 'White 5 (Safed 5)', kn: 'ಬಿಳಿ ೫ (ಸಫೇದ್ ೫)', hi: 'सफ़ेद ५' },
    karnatic: { en: '5 Shruti (5th Mane)', kn: '೫ನೇ ಮನೆ (೫ ಶ್ರುತಿ)', hi: '५ श्रुति' },
    recommendedFor: {
      en: 'Female Vocal',
      kn: 'ಮಹಿಳಾ ಗಾಯನ',
      hi: 'महिला गायन',
    },
  },
  'G#': {
    pitch: 'G#',
    hindustani: { en: 'Black 4 (Kali 4)', kn: 'ಕಪ್ಪು ೪ (ಕಾಲಿ ೪)', hi: 'काली ४' },
    karnatic: { en: '5½ Shruti', kn: '೫½ ಶ್ರುತಿ', hi: '५½ श्रुति' },
    recommendedFor: {
      en: 'Female Vocal (Standard)',
      kn: 'ಮಹಿಳಾ ಗಾಯನ (ಪ್ರಮುಖ ಶ್ರುತಿ)',
      hi: 'महिला गायन (मानक श्रुति)',
    },
  },
  A: {
    pitch: 'A',
    hindustani: { en: 'White 6 (Safed 6)', kn: 'ಬಿಳಿ ೬ (ಸಫೇದ್ ೬)', hi: 'सफ़ेद ६' },
    karnatic: { en: '6 Shruti (6th Mane)', kn: '೬ನೇ ಮನೆ (೬ ಶ್ರುತಿ)', hi: '६ श्रुति' },
    recommendedFor: {
      en: 'Female Vocal',
      kn: 'ಮಹಿಳಾ ಗಾಯನ',
      hi: 'महिला गायन',
    },
  },
  'A#': {
    pitch: 'A#',
    hindustani: { en: 'Black 5 (Kali 5)', kn: 'ಕಪ್ಪು ೫ (ಕಾಲಿ ೫)', hi: 'काली ५' },
    karnatic: { en: '6½ Shruti', kn: '೬½ ಶ್ರುತಿ', hi: '६½ श्रुति' },
    recommendedFor: {
      en: 'Female Vocal · Clarinet & Sax',
      kn: 'ಮಹಿಳಾ ಗಾಯನ · ಕ್ಲಾರಿನೆಟ್ / ಸ್ಯಾಕ್ಸ್',
      hi: 'महिला गायन · क्लैरिनेट / सैक्स',
    },
  },
  B: {
    pitch: 'B',
    hindustani: { en: 'White 7 (Safed 7)', kn: 'ಬಿಳಿ ೭ (ಸಫೇದ್ ೭)', hi: 'सफ़ेद ७' },
    karnatic: { en: '7 Shruti (7th Mane)', kn: '೭ನೇ ಮನೆ (೭ ಶ್ರುತಿ)', hi: '७ श्रुति' },
    recommendedFor: {
      en: 'Sarod · High Vocal',
      kn: 'ಸರೋದ್ · ತಾರ ಶ್ರುತಿ ಗಾಯನ',
      hi: 'सरोद · तार श्रुति गायन',
    },
  },
};

export function formatPitchShrutiSummary(
  pitch: PitchName,
  script: 'en' | 'kn' | 'hi' = 'en'
): string {
  const info = SHRUTI_REFERENCE_BY_PITCH[pitch];
  return `${pitch} · ${info.hindustani[script]} · ${info.karnatic[script]}`;
}

/**
 * Computes exact micro-tuned Kharaj Sa fundamental (Hz) with ±50 cents fine-pitch offset.
 * Madhya Saptak Sa = 2 * getFineTunedPitchHz(pitch, fineTuneCents).
 */
export function getFineTunedPitchHz(pitch: PitchName, fineTuneCents = 0): number {
  const clampedCents = Math.max(-120, Math.min(120, fineTuneCents));
  return PITCH_FREQUENCIES[pitch] * Math.pow(2, clampedCents / 1200);
}

/**
 * Given any measured frequency in Hz (e.g. from striking physical Tabla Dayan `Na`),
 * finds the nearest PitchName `Sa` AND the exact fine-tune cent offset in [-50, +50]
 * relative to the active concert pitch standard (`440 Hz` or `432 Hz`)!
 */
export function matchFrequencyToNearestSa(
  detectedHz: number,
  concertRefHz: 440 | 432 = 440
): {
  pitch: PitchName;
  fineTuneCents: number;
} {
  let bestPitch: PitchName = 'C#';
  let bestCents = 0;
  let bestAbs = Infinity;
  const refShiftCents = concertRefHz === 432 ? -32 : 0;

  for (const p of PITCH_NAMES) {
    const madhyaSa = getFineTunedPitchHz(p, refShiftCents) * 2;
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
  private schedulerInterval: number | null = null;
  private nextPrimaryTime = 0;
  private nextSecondaryTime = 0;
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
    samples: Partial<Record<TanpuraTuning, TanpuraSampleEntry>>,
    restartIfRootChanged = false
  ) {
    const prevHz = this.samplesByTuning.PA?.naturalHz;
    const nextHz = samples.PA?.naturalHz;
    this.samplesByTuning = { ...samples };
    if (
      restartIfRootChanged &&
      this.isPlaying &&
      prevHz !== undefined &&
      nextHz !== undefined &&
      Math.abs(prevHz - nextHz) > 1.0
    ) {
      this.restartIfPlaying();
    }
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
    const now = ctx.currentTime;
    this.nextPrimaryTime = now + 0.02;
    // Stagger second Tanpura by ~1.85s so the two 4-string cycles interleave like two live players!
    this.nextSecondaryTime = now + 1.87;

    this.runLookaheadScheduler();
    this.schedulerInterval = window.setInterval(() => {
      this.runLookaheadScheduler();
    }, 250);
  }

  private runLookaheadScheduler() {
    if (!this.ctx || !this.isPlaying) return;
    const horizon = this.ctx.currentTime + 1.6;

    while (this.nextPrimaryTime < horizon) {
      const step = this.spawnStreamGrain('primary', this.nextPrimaryTime);
      if (step <= 0) break;
      this.nextPrimaryTime += step;
    }

    if (this.dualEnabled) {
      while (this.nextSecondaryTime < horizon) {
        const step = this.spawnStreamGrain('secondary', this.nextSecondaryTime);
        if (step <= 0) break;
        this.nextSecondaryTime += step;
      }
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

  private spawnStreamGrain(which: 'primary' | 'secondary', scheduledTime: number): number {
    const sample = this.getSampleFor(this.tuning);
    if (!this.ctx || !this.masterGain || !sample || !this.isPlaying) return 0;

    const startTime = Math.max(this.ctx.currentTime + 0.01, scheduledTime);
    const shimmerCents = which === 'secondary' ? 1.8 : 0;
    const rate = this.getPlaybackRate(sample, shimmerCents);
    const effectiveDur = sample.buffer.duration / rate;
    const fadeSec = Math.min(1.45, effectiveDur * 0.24);

    const src = this.ctx.createBufferSource();
    src.buffer = sample.buffer;
    src.playbackRate.setValueAtTime(rate, startTime);

    const rootTrim = sample.gainTrim ?? 1.0;
    const streamTrim = (this.dualEnabled ? (which === 'primary' ? 0.78 : 0.68) : 1.0) * rootTrim;
    const g = this.ctx.createGain();
    g.gain.setValueCurveAtTime(buildEqualPowerFadeIn(streamTrim), startTime, fadeSec);
    g.gain.setValueAtTime(
      streamTrim,
      startTime + Math.max(fadeSec, effectiveDur - fadeSec)
    );
    g.gain.setValueCurveAtTime(
      buildEqualPowerFadeOut(streamTrim),
      startTime + Math.max(fadeSec, effectiveDur - fadeSec),
      fadeSec
    );

    const targetOut =
      which === 'secondary'
        ? this.leftPanner ?? this.masterGain
        : this.rightPanner ?? this.masterGain;

    src.connect(g);
    g.connect(targetOut);
    src.start(startTime);
    src.stop(startTime + effectiveDur + 0.02);

    this.activeSources.add(src);
    src.onended = () => this.activeSources.delete(src);

    return Math.max(1.1, effectiveDur * this.getSpeedOverlapFactor());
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
  }
}
