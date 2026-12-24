import {
  getFineTunedPitchHz,
  matchFrequencyToNearestSa,
  PitchName,
} from './tanpuraDrone';

export interface DayanTunerReading {
  isListening: boolean;
  isAutoMatchingApp: boolean;
  detectedHz: number | null;
  targetSaHz: number;
  centsOffset: number | null; // negative = flat, positive = sharp
  inTune: boolean;            // within ±4 cents!
  clarity: number;            // 0..1 harmonic confidence
  inputLevel: number;         // 0..1 RMS
  error: string | null;
}

type TunerListener = (reading: DayanTunerReading) => void;
type AutoMatchCallback = (matched: {
  pitch: PitchName;
  fineTuneCents: number;
  detectedHz: number;
}) => void;

/**
 * Live Microphone Tabla Dayan Syahi / Kinar Pitch Tuner + iShala-Style "Match My Tabla" Auto-Tune:
 * - Measures exact cents deviation from your selected Tonic Sa (including global ±50c fine-tune).
 * - `startAutoMatchAppToTabla()` listens for 1 clean open `Na`/`Tin` strike on your physical drum
 *   and automatically tunes the entire app (`Sa` key + `±cents` fine-pitch) to match your Tabla!
 */
export class DayanPitchTuner {
  private stream: MediaStream | null = null;
  private ctx: AudioContext | null = null;
  private analyser: AnalyserNode | null = null;
  private rafId: number | null = null;
  private listeners = new Set<TunerListener>();

  private targetPitch: PitchName = 'C#';
  private targetFineCents = 0;
  private autoMatchConcertRefHz: 440 | 432 = 440;
  private smoothedCents: number | null = null;
  private holdUntilMs = 0;
  private pendingAutoMatchCb: AutoMatchCallback | null = null;

  private state: DayanTunerReading = {
    isListening: false,
    isAutoMatchingApp: false,
    detectedHz: null,
    targetSaHz: Number((getFineTunedPitchHz('C#', 0) * 2).toFixed(2)),
    centsOffset: null,
    inTune: false,
    clarity: 0,
    inputLevel: 0,
    error: null,
  };

  public subscribe(fn: TunerListener): () => void {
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

  public setTargetPitch(pitch: PitchName, fineTuneCents = 0) {
    this.targetPitch = pitch;
    this.targetFineCents = fineTuneCents;
    this.state.targetSaHz = Number(
      (getFineTunedPitchHz(pitch, fineTuneCents) * 2).toFixed(2)
    );
    this.smoothedCents = null;
    this.emit();
  }

  private startGen = 0;

  public async start(pitch: PitchName, fineTuneCents = 0): Promise<void> {
    this.setTargetPitch(pitch, fineTuneCents);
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
      hp.frequency.value = 180;

      const lp = this.ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 950;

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
          : 'Microphone access was denied for the Dayan Tuner.';
      this.state.isListening = false;
      this.state.isAutoMatchingApp = false;
      this.pendingAutoMatchCb = null;
      this.emit();
    }
  }

  /**
   * Listens for a single clear open Dayan `Na` or `Tin` hit and locks the entire studio's
   * `Sa` + `fineTuneCents` (-50c..+50c) to your physical Tabla!
   */
  public async startAutoMatchAppToTabla(
    currentPitch: PitchName,
    currentFineCents: number,
    onMatched: AutoMatchCallback,
    concertRefHz: 440 | 432 = 440
  ): Promise<void> {
    this.pendingAutoMatchCb = onMatched;
    this.autoMatchConcertRefHz = concertRefHz;
    this.state.isAutoMatchingApp = true;
    this.emit();
    const effCents = currentFineCents + (concertRefHz === 432 ? -32 : 0);
    if (!this.state.isListening) {
      await this.start(currentPitch, effCents);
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
    this.pendingAutoMatchCb = null;
    this.state.isListening = false;
    this.state.isAutoMatchingApp = false;
    this.state.inputLevel = 0;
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
    this.state.inputLevel = Math.min(1, rms * 8);

    const nowMs = performance.now();
    if (rms >= 0.013) {
      const detected = this.detectFundamentalHz(buf, this.ctx.sampleRate);
      if (detected && detected.clarity >= 0.68) {
        if (this.state.isAutoMatchingApp && this.pendingAutoMatchCb && detected.clarity >= 0.72) {
          const matched = matchFrequencyToNearestSa(detected.hz, this.autoMatchConcertRefHz);
          const cb = this.pendingAutoMatchCb;
          this.pendingAutoMatchCb = null;
          this.state.isAutoMatchingApp = false;
          const matchedEffCents =
            matched.fineTuneCents + (this.autoMatchConcertRefHz === 432 ? -32 : 0);
          this.setTargetPitch(matched.pitch, matchedEffCents);
          cb({
            pitch: matched.pitch,
            fineTuneCents: matched.fineTuneCents,
            detectedHz: Math.round(detected.hz * 10) / 10,
          });
        }

        const targetHz = getFineTunedPitchHz(this.targetPitch, this.targetFineCents) * 2;
        let rawCents = 1200 * Math.log2(detected.hz / targetHz);
        while (rawCents > 600) rawCents -= 1200;
        while (rawCents < -600) rawCents += 1200;

        this.smoothedCents =
          this.smoothedCents === null
            ? rawCents
            : this.smoothedCents * 0.65 + rawCents * 0.35;

        const roundedCents = Math.round(this.smoothedCents * 10) / 10;
        this.state.detectedHz = Math.round(detected.hz * 10) / 10;
        this.state.centsOffset = roundedCents;
        this.state.inTune = Math.abs(roundedCents) <= 4.0;
        this.state.clarity = Math.round(detected.clarity * 100) / 100;
        this.holdUntilMs = nowMs + 2200;
      }
    } else if (nowMs > this.holdUntilMs) {
      this.smoothedCents = null;
    }

    this.emit();
    this.rafId = requestAnimationFrame(this.tick);
  };

  private detectFundamentalHz(
    buf: Float32Array,
    sampleRate: number
  ): { hz: number; clarity: number } | null {
    const minFreq = 195;
    const maxFreq = 620;
    const minLag = Math.floor(sampleRate / maxFreq);
    const maxLag = Math.ceil(sampleRate / minFreq);
    const halfLen = Math.floor(buf.length / 2);

    let bestLag = -1;
    let bestCorr = 0;

    for (let lag = minLag; lag <= Math.min(maxLag, halfLen); lag++) {
      let num = 0;
      let den1 = 0;
      let den2 = 0;
      for (let i = 0; i < halfLen; i++) {
        const a = buf[i];
        const b = buf[i + lag];
        num += a * b;
        den1 += a * a;
        den2 += b * b;
      }
      const denom = Math.sqrt(den1 * den2);
      const corr = denom > 1e-8 ? num / denom : 0;
      if (corr > bestCorr) {
        bestCorr = corr;
        bestLag = lag;
      }
    }

    if (bestLag <= minLag || bestLag >= maxLag || bestCorr < 0.65) {
      return null;
    }

    const corrAt = (lag: number) => {
      let num = 0;
      let d1 = 0;
      let d2 = 0;
      for (let i = 0; i < halfLen; i++) {
        num += buf[i] * buf[i + lag];
        d1 += buf[i] * buf[i];
        d2 += buf[i + lag] * buf[i + lag];
      }
      const dm = Math.sqrt(d1 * d2);
      return dm > 1e-8 ? num / dm : 0;
    };

    const y1 = corrAt(bestLag - 1);
    const y2 = bestCorr;
    const y3 = corrAt(bestLag + 1);
    const denom = 2 * (2 * y2 - y1 - y3);
    const shift = Math.abs(denom) > 1e-7 ? (y3 - y1) / denom : 0;
    const refinedLag = bestLag + Math.max(-0.5, Math.min(0.5, shift));

    return {
      hz: sampleRate / refinedLag,
      clarity: bestCorr,
    };
  }
}

export const dayanPitchTuner = new DayanPitchTuner();
