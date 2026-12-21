import { ScriptCode } from '../core/scripts/bolDictionary';
import { getFineTunedPitchHz, PitchName } from './tanpuraDrone';

export type SaptakName = 'Mandra' | 'Madhya' | 'Taar';

export interface HindustaniSwaraInfo {
  index: number; // 0..11
  en: string;
  kn: string;
  hi: string;
  isAchal: boolean; // Sa (0) or Pa (7)
  isKomalOrTivra: boolean;
}

export const HINDUSTANI_SWARAS: HindustaniSwaraInfo[] = [
  { index: 0, en: 'Sa', kn: 'ಸ', hi: 'सा', isAchal: true, isKomalOrTivra: false },
  { index: 1, en: 're', kn: 'ರಿ₁', hi: 'रे॒', isAchal: false, isKomalOrTivra: true },
  { index: 2, en: 'Re', kn: 'ರಿ₂', hi: 'रे', isAchal: false, isKomalOrTivra: false },
  { index: 3, en: 'ga', kn: 'ಗ₁', hi: 'ग॒', isAchal: false, isKomalOrTivra: true },
  { index: 4, en: 'Ga', kn: 'ಗ₂', hi: 'ग', isAchal: false, isKomalOrTivra: false },
  { index: 5, en: 'Ma', kn: 'ಮ₁', hi: 'म', isAchal: false, isKomalOrTivra: false },
  { index: 6, en: 'Ma#', kn: 'ಮ₂', hi: 'म तीव्र', isAchal: false, isKomalOrTivra: true },
  { index: 7, en: 'Pa', kn: 'ಪ', hi: 'प', isAchal: true, isKomalOrTivra: false },
  { index: 8, en: 'dha', kn: 'ಧ₁', hi: 'ध॒', isAchal: false, isKomalOrTivra: true },
  { index: 9, en: 'Dha', kn: 'ಧ₂', hi: 'ध', isAchal: false, isKomalOrTivra: false },
  { index: 10, en: 'ni', kn: 'ನಿ₁', hi: 'नि॒', isAchal: false, isKomalOrTivra: true },
  { index: 11, en: 'Ni', kn: 'ನಿ₂', hi: 'नि', isAchal: false, isKomalOrTivra: false },
];

export interface VocalSwaraMatch {
  swaraIndex: number; // 0..11
  swara: HindustaniSwaraInfo;
  saptak: SaptakName;
  centsOffset: number; // -50..+50
  inTune: boolean; // within ±12 cents
  detectedHz: number;
}

/**
 * Pure helper mapping any sung frequency (Hz) against the user's selected
 * Madhya-Saptak Tonic Sa (Hz) into the nearest Hindustani Swara, Saptak,
 * and cents deviation (-50..+50).
 *
 * Note: `getFineTunedPitchHz(pitch, fineCents)` returns the low Tanpura Sa (~138.6 Hz for C#);
 * Madhya Saptak vocal Sa for C# is `base * 2` (~277.2 Hz) for female / higher voices or
 * `base` (~138.6 Hz) for male baritone — we treat `madhyaSaHz = baseSaHz * 2` as reference
 * Madhya Sa so Mandra is below `madhyaSaHz` and Taar is >= `madhyaSaHz * 2`.
 */
export function mapFrequencyToHindustaniSwara(
  hz: number,
  madhyaSaHz: number
): VocalSwaraMatch {
  const semitonesFromMadhyaSa = 12 * Math.log2(hz / madhyaSaHz);
  const nearestSemitone = Math.round(semitonesFromMadhyaSa);
  const centsOffset = Math.round((semitonesFromMadhyaSa - nearestSemitone) * 100);
  const clampedCents = Math.max(-50, Math.min(50, centsOffset));

  const swaraIndex = ((nearestSemitone % 12) + 12) % 12;
  const octaveOffset = Math.floor(nearestSemitone / 12);
  const saptak: SaptakName =
    octaveOffset < 0 ? 'Mandra' : octaveOffset >= 1 ? 'Taar' : 'Madhya';

  return {
    swaraIndex,
    swara: HINDUSTANI_SWARAS[swaraIndex],
    saptak,
    centsOffset: clampedCents,
    inTune: Math.abs(clampedCents) <= 12,
    detectedHz: Math.round(hz * 10) / 10,
  };
}

export function getSwaraLabel(info: HindustaniSwaraInfo, script: ScriptCode): string {
  return script === 'kn' ? info.kn : script === 'hi' ? info.hi : info.en;
}

export interface VocalPitchReading {
  isListening: boolean;
  match: VocalSwaraMatch | null;
  clarity: number; // 0..1
  inputLevel: number; // 0..1
  error: string | null;
}

type VocalListener = (reading: VocalPitchReading) => void;

/**
 * Real-time Vocal Swara Pitch Monitor (85 Hz – 950 Hz):
 * Uses bandpass-filtered autocorrelation with parabolic peak interpolation
 * to display the exact Hindustani Swara and cents stability as the vocalist sings.
 */
export class VocalPitchMonitor {
  private stream: MediaStream | null = null;
  private ctx: AudioContext | null = null;
  private analyser: AnalyserNode | null = null;
  private rafId: number | null = null;
  private listeners = new Set<VocalListener>();

  private targetPitch: PitchName = 'C#';
  private targetFineCents = 0;
  private smoothedHz: number | null = null;
  private holdUntilMs = 0;

  private state: VocalPitchReading = {
    isListening: false,
    match: null,
    clarity: 0,
    inputLevel: 0,
    error: null,
  };

  public subscribe(fn: VocalListener): () => void {
    this.listeners.add(fn);
    fn({ ...this.state });
    return () => {
      this.listeners.delete(fn);
    };
  }

  private emit() {
    const snap = { ...this.state };
    this.listeners.forEach((fn) => fn(snap));
  }

  public setTargetPitch(pitch: PitchName, fineCents = 0) {
    this.targetPitch = pitch;
    this.targetFineCents = fineCents;
    if (this.smoothedHz) {
      const madhyaSa = getFineTunedPitchHz(this.targetPitch, this.targetFineCents) * 2;
      this.state.match = mapFrequencyToHindustaniSwara(this.smoothedHz, madhyaSa);
      this.emit();
    }
  }

  private startGen = 0;

  public async start(pitch: PitchName, fineCents = 0): Promise<void> {
    this.setTargetPitch(pitch, fineCents);
    if (this.state.isListening) return;
    const gen = ++this.startGen;

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: false,
          noiseSuppression: false,
          autoGainControl: false,
        },
      });
      if (gen !== this.startGen) {
        stream.getTracks().forEach((tr) => tr.stop());
        return;
      }
      this.stream = stream;
      this.ctx = new AudioContext();
      if (this.ctx.state === 'suspended') {
        void this.ctx.resume();
      }
      const src = this.ctx.createMediaStreamSource(this.stream);

      const hp = this.ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = 75;

      const lp = this.ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 1200;

      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 4096;

      src.connect(hp);
      hp.connect(lp);
      lp.connect(this.analyser);

      this.state.isListening = true;
      this.state.error = null;
      this.emit();
      this.tick();
    } catch (err) {
      this.state.error =
        err instanceof Error
          ? err.message
          : 'Microphone access was denied for the Vocal Pitch Monitor.';
      this.state.isListening = false;
      this.emit();
    }
  }

  public stop() {
    this.startGen += 1;
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    if (this.stream) {
      this.stream.getTracks().forEach((t) => t.stop());
      this.stream = null;
    }
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
    }
    this.analyser = null;
    this.smoothedHz = null;
    this.state.isListening = false;
    this.state.inputLevel = 0;
    this.state.match = null;
    this.emit();
  }

  private tick = () => {
    if (!this.state.isListening || !this.analyser || !this.ctx) return;

    const buf = new Float32Array(this.analyser.fftSize);
    this.analyser.getFloatTimeDomainData(buf);

    let sumSq = 0;
    for (let i = 0; i < buf.length; i++) {
      sumSq += buf[i] * buf[i];
    }
    const rms = Math.sqrt(sumSq / buf.length);
    this.state.inputLevel = Math.min(1, rms * 9);

    const nowMs = performance.now();
    if (rms >= 0.011) {
      const detected = this.detectVocalHz(buf, this.ctx.sampleRate);
      if (detected && detected.clarity >= 0.62) {
        this.smoothedHz =
          this.smoothedHz === null || Math.abs(detected.hz - this.smoothedHz) / this.smoothedHz > 0.08
            ? detected.hz
            : this.smoothedHz * 0.6 + detected.hz * 0.4;

        const madhyaSa = getFineTunedPitchHz(this.targetPitch, this.targetFineCents) * 2;
        this.state.match = mapFrequencyToHindustaniSwara(this.smoothedHz, madhyaSa);
        this.state.clarity = Math.round(detected.clarity * 100) / 100;
        this.holdUntilMs = nowMs + 1400;
      }
    } else if (nowMs > this.holdUntilMs) {
      this.smoothedHz = null;
      this.state.match = null;
      this.state.clarity = 0;
    }

    this.emit();
    this.rafId = requestAnimationFrame(this.tick);
  };

  private detectVocalHz(
    buf: Float32Array,
    sampleRate: number
  ): { hz: number; clarity: number } | null {
    const n = buf.length;
    const minLag = Math.max(20, Math.floor(sampleRate / 950));
    const maxLag = Math.min(Math.floor(n / 2), Math.floor(sampleRate / 85));

    let energy = 0;
    for (let i = 0; i < n; i++) energy += buf[i] * buf[i];
    if (energy < 1e-6) return null;

    let bestLag = -1;
    let bestCorr = 0;
    const corrs = new Float32Array(maxLag + 2);

    for (let lag = minLag; lag <= maxLag; lag++) {
      let sum = 0;
      const limit = n - lag;
      for (let i = 0; i < limit; i++) {
        sum += buf[i] * buf[i + lag];
      }
      const norm = sum / energy;
      corrs[lag] = norm;
      if (norm > bestCorr) {
        bestCorr = norm;
        bestLag = lag;
      }
    }

    if (bestLag < minLag || bestCorr < 0.55) return null;

    let refinedLag = bestLag;
    if (bestLag > minLag && bestLag < maxLag) {
      const y1 = corrs[bestLag - 1];
      const y2 = corrs[bestLag];
      const y3 = corrs[bestLag + 1];
      const denom = 2 * (2 * y2 - y1 - y3);
      if (Math.abs(denom) > 1e-6) {
        refinedLag = bestLag + (y3 - y1) / denom;
      }
    }

    const hz = sampleRate / refinedLag;
    if (hz < 85 || hz > 950) return null;
    return { hz, clarity: Math.min(1, bestCorr) };
  }
}

export const vocalPitchMonitor = new VocalPitchMonitor();
