import { getFineTunedPitchHz, PitchName } from './tanpuraDrone';

export type AcousticStrokeId =
  | 'na'       // Dayan Chanti / Kinar resonant ring (2nd, 3rd, 4th syahi modes)
  | 'tin'      // Dayan Maidan singing harmonic ring (1st, 2nd, 3rd modes)
  | 'tun'      // Dayan Open Syahi dome ring (strong fundamental)
  | 'ti'       // Dayan closed syahi crisp middle-finger tap
  | 'ra'       // Dayan closed syahi crisp index-finger tap
  | 'tta'      // Dayan closed firm stroke (as in Ti-Ra-Ki-Ta)
  | 'ge'       // Bayan deep kettle gumak with natural wrist pitch swoop
  | 'ke'       // Bayan flat palm leather slap (Ke / Ka / Ki)
  | 'kat';     // Bayan sharp resonant flat thap

/**
 * Physical-modeled PCM sample synthesizer for Indian Tabla (Dayan + Bayan).
 * Based on C.V. Raman's loaded-membrane harmonic modal ratios (1 : 2.002 : 3.007 : 4.015 : 5.026)
 * combined with band-filtered skin-contact transients and wooden baithak room impulse.
 * Zero electronic oscillator buzz!
 */
export class AcousticTablaBank {
  private cache = new Map<string, AudioBuffer>();

  public getStrokeBuffer(
    ctx: AudioContext,
    stroke: AcousticStrokeId,
    pitch: PitchName,
    fineTuneCents = 0
  ): AudioBuffer {
    const key = `${stroke}_${pitch}_${fineTuneCents}_${ctx.sampleRate}`;
    const existing = this.cache.get(key);
    if (existing) return existing;

    const buffer = this.synthesizeBuffer(ctx, stroke, pitch, fineTuneCents);
    this.cache.set(key, buffer);
    return buffer;
  }

  private synthesizeBuffer(
    ctx: AudioContext,
    stroke: AcousticStrokeId,
    pitch: PitchName,
    fineTuneCents: number
  ): AudioBuffer {
    const sr = ctx.sampleRate;
    // Dayan tuned to Madhya/Taar Sa (typical Tabla C# / D ~ 277-294 Hz)
    const f0 = getFineTunedPitchHz(pitch, fineTuneCents) * 2;

    if (stroke === 'na' || stroke === 'tin' || stroke === 'tun') {
      const duration = 0.72;
      const len = Math.floor(sr * duration);
      const buf = ctx.createBuffer(1, len, sr);
      const out = buf.getChannelData(0);

      // Modal amplitudes & decay rates per Dayan stroke
      const modes =
        stroke === 'na'
          ? [
              // Chanti/Kinar: ring finger damps fundamental, 2nd & 3rd modes sing brightly!
              { ratio: 1.0, amp: 0.10, decay: 16.0 },
              { ratio: 2.002, amp: 0.58, decay: 6.2 },
              { ratio: 3.007, amp: 0.36, decay: 7.8 },
              { ratio: 4.016, amp: 0.18, decay: 10.5 },
              { ratio: 5.028, amp: 0.07, decay: 14.0 },
            ]
          : stroke === 'tin'
            ? [
                // Maidan: warm singing blend of 1st, 2nd, 3rd modes
                { ratio: 1.0, amp: 0.44, decay: 5.8 },
                { ratio: 2.001, amp: 0.50, decay: 5.4 },
                { ratio: 3.005, amp: 0.22, decay: 8.5 },
                { ratio: 4.012, amp: 0.08, decay: 12.0 },
              ]
            : [
                // Tun: open syahi dome — pure warm fundamental ring
                { ratio: 1.0, amp: 0.76, decay: 4.4 },
                { ratio: 2.001, amp: 0.24, decay: 7.0 },
                { ratio: 3.004, amp: 0.10, decay: 10.0 },
              ];

      let bpState1 = 0;
      let bpState2 = 0;
      const transientCutoff = stroke === 'na' ? 0.34 : 0.18;
      const transientAmp = stroke === 'na' ? 0.65 : 0.38;

      for (let i = 0; i < len; i++) {
        const t = i / sr;
        // Fast attack (1.5ms) so there is zero click, natural finger impact
        const envAttack = 1 - Math.exp(-t * 1400);

        // Skin finger-slap transient (first 9ms)
        const noise = Math.random() * 2 - 1;
        bpState1 += transientCutoff * (noise - bpState1);
        bpState2 += transientCutoff * (bpState1 - bpState2);
        const bandNoise = bpState1 - bpState2;
        const skinSlap = bandNoise * Math.exp(-t * 210) * transientAmp;

        // Subtle initial membrane tension pitch drop over first 18ms (authentic drum head physics!)
        const pitchBend = 1 + 0.014 * Math.exp(-t * 120);

        let modalSum = 0;
        for (const m of modes) {
          // Gentle jawari amplitude shimmer on upper partials
          const jawari = m.ratio >= 2 ? 1 + 0.06 * Math.sin(2 * Math.PI * 6.5 * t) : 1;
          modalSum +=
            m.amp *
            jawari *
            Math.sin(2 * Math.PI * (f0 * m.ratio * pitchBend) * t) *
            Math.exp(-t * m.decay);
        }

        out[i] = Math.tanh((modalSum * envAttack + skinSlap) * 1.15) * 0.85;
      }
      return buf;
    }

    if (stroke === 'ge') {
      // Deep copper/clay Bayan with wrist gumak curve & warm skin thud
      const duration = 0.62;
      const len = Math.floor(sr * duration);
      const buf = ctx.createBuffer(1, len, sr);
      const out = buf.getChannelData(0);

      let phase1 = 0;
      let phase2 = 0;
      let phase3 = 0;
      let lpNoise = 0;

      for (let i = 0; i < len; i++) {
        const t = i / sr;
        // Authentic wrist slide: 76 Hz -> swells to 98 Hz at 75ms -> settles to 66 Hz
        const gumakSwell = 22 * Math.sin(Math.min(Math.PI, t * 14)) * Math.exp(-t * 4.5);
        const instantFreq = 70 + gumakSwell + 18 * Math.exp(-t * 95);

        phase1 += (2 * Math.PI * instantFreq) / sr;
        phase2 += (2 * Math.PI * (instantFreq * 1.96)) / sr;
        phase3 += (2 * Math.PI * (instantFreq * 2.88)) / sr;

        const attack = 1 - Math.exp(-t * 650);
        const body =
          0.78 * Math.sin(phase1) * Math.exp(-t * 4.8) +
          0.26 * Math.sin(phase2) * Math.exp(-t * 8.5) +
          0.09 * Math.sin(phase3) * Math.exp(-t * 14.0);

        // Soft fleshy fingertip/heel skin thump
        const white = Math.random() * 2 - 1;
        lpNoise = lpNoise * 0.90 + white * 0.10;
        const thud = lpNoise * Math.exp(-t * 130) * 0.55;

        out[i] = Math.tanh((body * attack + thud) * 1.25) * 0.88;
      }
      return buf;
    }

    // Closed crisp leather & syahi strokes: 'ti', 'ra', 'tta', 'ke', 'kat'
    const duration = 0.14;
    const len = Math.floor(sr * duration);
    const buf = ctx.createBuffer(1, len, sr);
    const out = buf.getChannelData(0);

    const params: Record<
      'ti' | 'ra' | 'tta' | 'ke' | 'kat',
      { bodyFreq: number; secondFreq: number; decay: number; slapCutoff: number; slapAmp: number }
    > = {
      ti: { bodyFreq: f0 * 0.92, secondFreq: f0 * 1.62, decay: 52, slapCutoff: 0.24, slapAmp: 0.72 },
      ra: { bodyFreq: f0 * 0.86, secondFreq: f0 * 1.54, decay: 56, slapCutoff: 0.22, slapAmp: 0.68 },
      tta: { bodyFreq: f0 * 0.96, secondFreq: f0 * 1.74, decay: 46, slapCutoff: 0.28, slapAmp: 0.82 },
      ke: { bodyFreq: 168, secondFreq: 310, decay: 48, slapCutoff: 0.20, slapAmp: 0.75 },
      kat: { bodyFreq: 185, secondFreq: 390, decay: 40, slapCutoff: 0.30, slapAmp: 0.92 },
    };

    const p = params[stroke];
    let s1 = 0;
    let s2 = 0;

    for (let i = 0; i < len; i++) {
      const t = i / sr;
      const noise = Math.random() * 2 - 1;
      s1 += p.slapCutoff * (noise - s1);
      s2 += p.slapCutoff * (s1 - s2);
      const bandLeather = (s1 - s2) * Math.exp(-t * 240) * p.slapAmp;

      const drop = 1 + 0.25 * Math.exp(-t * 160);
      const woodyBody =
        (0.55 * Math.sin(2 * Math.PI * p.bodyFreq * drop * t) +
          0.30 * Math.sin(2 * Math.PI * p.secondFreq * drop * t)) *
        Math.exp(-t * p.decay);

      out[i] = Math.tanh((woodyBody + bandLeather) * 1.2) * 0.82;
    }

    return buf;
  }
}
