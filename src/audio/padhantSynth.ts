import { ALIAS_TO_BOL_ID } from '../core/scripts/bolDictionary';
import { AngMarker } from '../core/taals/taals';

export type PadhantVoice = 'female' | 'male';

const ATOMIC_PADHANT_SYLLABLES = [
  'dha',
  'dhin',
  'dhi',
  'na',
  'ta',
  'tin',
  'tun',
  'ti',
  'te',
  'ra',
  'ki',
  'tta',
  'ge',
  'ga',
  'ke',
  'ka',
  'kat',
  'dhet',
  'dhum',
  'kda',
  'di',
  'din',
] as const;

const COMPOUND_TO_ATOMS: Record<string, string[]> = {
  tirakita: ['ti', 'ra', 'ki', 'tta'],
  tirakitataka: ['ti', 'ra', 'ki', 'tta', 'ta', 'ka'],
  traka: ['tta', 'ka'],
  diradira: ['di', 'ra', 'di', 'ra'],
  gidataga: ['ge', 'tta', 'ta', 'ga'],
  kitataka: ['ki', 'tta', 'ta', 'ka'],
  gadigana: ['ga', 'di', 'ga', 'na'],
  katikana: ['ka', 'ti', 'ka', 'na'],
  dhumkita: ['dhum', 'ki', 'tta'],
  dhitita: ['dhi', 'ti', 'tta'],
  titita: ['ti', 'ti', 'tta'],
  tita: ['ti', 'tta'],
  tete: ['te', 'te'],
  tere: ['te', 'ra'],
  taka: ['ta', 'ka'],
  dhage: ['dha', 'ge'],
  tage: ['ta', 'ge'],
  take: ['ta', 'ke'],
  dhati: ['dha', 'ti'],
  tati: ['ta', 'ti'],
  nadha: ['na', 'dha'],
  nata: ['na', 'ta'],
  dhete: ['dhet', 'te'],
  dhere: ['dhet', 'ra'],
  dhinna: ['dhin', 'na'],
  tinna: ['tin', 'na'],
  tunna: ['tun', 'na'],
  gi: ['ge'],
  gena: ['ge', 'na'],
  kena: ['ke', 'na'],
  gina: ['ge', 'na'],
  kina: ['ki', 'na'],
  gheghe: ['ge', 'ge'],
  keke: ['ke', 'ke'],
  naga: ['na', 'ga'],
  naka: ['na', 'ka'],
};

/**
 * Studio Sample-Accurate Padhant & Baithak Hand-Clap Engine:
 * - Preloads onset-trimmed (< 1.5ms), RMS loudness-matched Indian Spoken Padhant WAVs
 *   for both Female (Vidushi hi_IN) and Male (Guru en_IN) voices.
 * - Preloads multi-sampled cupped Sam claps, crisp Tali claps, and natural Khali wave cues.
 * - Decomposes compound bols (TiRaKiTa, DhaGe, GaDiGaNa, etc.) into exact sub-beat syllables
 *   scheduled directly on AudioContext.currentTime — zero browser TTS delay or cutoffs!
 */
export class PadhantAndClapEngine {
  private femaleBuffers = new Map<string, AudioBuffer>();
  private maleBuffers = new Map<string, AudioBuffer>();
  private countInBuffers = new Map<number, AudioBuffer>();
  private samClaps: AudioBuffer[] = [];
  private taliClaps: AudioBuffer[] = [];
  private khaliWave: AudioBuffer | null = null;
  private tickFallbackBuf: AudioBuffer | null = null;

  private preloadPromise: Promise<void> | null = null;
  private rrCounter = 0;

  public async preloadAll(ctx: AudioContext): Promise<void> {
    if (this.preloadPromise) return this.preloadPromise;

    this.preloadPromise = (async () => {
      const fetchBuf = async (url: string): Promise<AudioBuffer | null> => {
        try {
          const res = await fetch(url);
          if (!res.ok) return null;
          const arr = await res.arrayBuffer();
          return await ctx.decodeAudioData(arr);
        } catch {
          return null;
        }
      };

      const tasks: Array<Promise<void>> = [];

      for (const syl of ATOMIC_PADHANT_SYLLABLES) {
        tasks.push(
          fetchBuf(`/samples/padhant/${syl}.wav`).then((b) => {
            if (b) this.femaleBuffers.set(syl, b);
          })
        );
        tasks.push(
          fetchBuf(`/samples/padhant/m_${syl}.wav`).then((b) => {
            if (b) this.maleBuffers.set(syl, b);
          })
        );
      }

      for (const n of [1, 2, 3, 4]) {
        tasks.push(
          fetchBuf(`/samples/padhant/count_${n}.wav`).then((b) => {
            if (b) this.countInBuffers.set(n, b);
          })
        );
      }

      for (const idx of [1, 2]) {
        tasks.push(
          fetchBuf(`/samples/claps/sam_clap_${idx}.wav`).then((b) => {
            if (b) this.samClaps.push(b);
          })
        );
        tasks.push(
          fetchBuf(`/samples/claps/tali_clap_${idx}.wav`).then((b) => {
            if (b) this.taliClaps.push(b);
          })
        );
      }

      tasks.push(
        fetchBuf('/samples/claps/khali_wave.wav').then((b) => {
          if (b) this.khaliWave = b;
        })
      );

      await Promise.all(tasks);
    })();

    return this.preloadPromise;
  }

  private ensureTickFallback(ctx: AudioContext): AudioBuffer {
    if (this.tickFallbackBuf && this.tickFallbackBuf.sampleRate === ctx.sampleRate) {
      return this.tickFallbackBuf;
    }
    const sr = ctx.sampleRate;
    const len = Math.floor(sr * 0.06);
    const buf = ctx.createBuffer(1, len, sr);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      const t = i / sr;
      d[i] =
        (0.7 * Math.sin(2 * Math.PI * 1080 * t) +
          0.3 * Math.sin(2 * Math.PI * 2160 * t)) *
        Math.exp(-t * 90) *
        0.7;
    }
    this.tickFallbackBuf = buf;
    return buf;
  }

  public triggerAngClapOrWave(
    ctx: AudioContext,
    destination: AudioNode,
    time: number,
    marker: AngMarker,
    volume = 0.78
  ) {
    if (volume <= 0.005) return;
    this.rrCounter += 1;

    let buf: AudioBuffer | null = null;
    let gainVal = volume;

    if (marker.kind === 'sam') {
      buf =
        this.samClaps.length > 0
          ? this.samClaps[this.rrCounter % this.samClaps.length]
          : null;
      gainVal = volume * 1.08;
    } else if (marker.kind === 'tali') {
      buf =
        this.taliClaps.length > 0
          ? this.taliClaps[this.rrCounter % this.taliClaps.length]
          : null;
      gainVal = volume * 0.88;
    } else {
      buf = this.khaliWave;
      gainVal = volume * 0.72;
    }

    if (!buf) {
      buf = this.ensureTickFallback(ctx);
      gainVal = marker.kind === 'khali' ? volume * 0.25 : volume * 0.55;
    }

    const src = ctx.createBufferSource();
    src.buffer = buf;
    // Tiny human micro-pitch variance (±18 cents) so consecutive claps feel alive
    const microCents = ((this.rrCounter % 3) - 1) * 16;
    src.detune.setValueAtTime(microCents, time);

    const g = ctx.createGain();
    g.gain.setValueAtTime(Math.min(1.25, gainVal), time);

    src.connect(g);
    g.connect(destination);
    src.start(time);
  }

  public triggerCountInCue(
    ctx: AudioContext,
    destination: AudioNode,
    time: number,
    cueNumberRemaining: number // 4 -> '1', 3 -> '2', 2 -> '3', 1 -> '4'
  ) {
    const spokenIdx = Math.max(1, Math.min(4, 5 - cueNumberRemaining));
    const spokenBuf = this.countInBuffers.get(spokenIdx);
    const tickBuf = this.ensureTickFallback(ctx);

    // Crisp wood-tick anchor
    const tickSrc = ctx.createBufferSource();
    tickSrc.buffer = tickBuf;
    tickSrc.detune.setValueAtTime(spokenIdx === 1 ? 220 : 0, time);
    const tg = ctx.createGain();
    tg.gain.setValueAtTime(spokenIdx === 1 ? 0.52 : 0.36, time);
    tickSrc.connect(tg);
    tg.connect(destination);
    tickSrc.start(time);

    // Spoken Indian count ("Ek, Do, Teen, Chaar")
    if (spokenBuf) {
      const vSrc = ctx.createBufferSource();
      vSrc.buffer = spokenBuf;
      const vg = ctx.createGain();
      vg.gain.setValueAtTime(0.76, time);
      vSrc.connect(vg);
      vg.connect(destination);
      vSrc.start(time);
    }
  }

  /**
   * Sample-accurate, Formant-Preserved Spoken Padhant Bol Recitation!
   * - Decomposes compound bols into crisp atomic syllables.
   * - Caps `playbackRate` tightly to `1.00..1.08x` (<= +133 cents) so fast tempos up to 420 BPM
   *   NEVER suffer from `1.48x` chipmunk pitch-shifting; vowel tails trim cleanly with a smooth release!
   * - Applies subtle classical *Chhand* pitch inflection (+22c poised lift on Sam, -26c open inflection on Khali).
   */
  public schedulePadhantBol(
    ctx: AudioContext,
    destination: AudioNode,
    time: number,
    slotDuration: number,
    rawToken: string,
    voice: PadhantVoice,
    volume: number,
    angKind?: 'sam' | 'tali' | 'khali'
  ) {
    if (volume <= 0.005) return;

    const id =
      ALIAS_TO_BOL_ID[rawToken] ??
      ALIAS_TO_BOL_ID[rawToken.toLowerCase()] ??
      rawToken.toLowerCase();

    if (!id || id === 'avagraha') return;

    const atoms = COMPOUND_TO_ATOMS[id] ?? [id];
    const subDur = slotDuration / atoms.length;
    const bank = voice === 'male' ? this.maleBuffers : this.femaleBuffers;

    const chhandCents =
      angKind === 'sam' ? 22 : angKind === 'khali' ? -26 : 0;

    atoms.forEach((atom, idx) => {
      const buf = bank.get(atom) ?? this.femaleBuffers.get(atom);
      const tStart = time + idx * subDur;

      if (!buf) {
        return;
      }

      const src = ctx.createBufferSource();
      src.buffer = buf;

      // Preserve natural adult vocal formants (cap rate <= 1.08x instead of 1.48x chipmunk shift!)
      let rate = 1.0;
      if (buf.duration > subDur * 0.94) {
        rate = Math.min(1.08, 1.0 + (buf.duration - subDur * 0.94) * 0.25);
      }
      src.playbackRate.setValueAtTime(rate, tStart);
      if (idx === 0 && chhandCents !== 0) {
        src.detune.setValueAtTime(chhandCents, tStart);
      }

      const effectiveDur = Math.min(
        buf.duration / rate,
        Math.max(0.054, subDur * 0.96)
      );
      const releaseSec = Math.min(0.026, effectiveDur * 0.32);

      const env = ctx.createGain();
      const targetGain = Math.min(1.15, volume * 0.92);
      env.gain.setValueAtTime(0.001, tStart);
      env.gain.linearRampToValueAtTime(targetGain, tStart + 0.0035);
      env.gain.setValueAtTime(
        targetGain,
        tStart + Math.max(0.005, effectiveDur - releaseSec)
      );
      env.gain.exponentialRampToValueAtTime(0.0005, tStart + effectiveDur + 0.006);

      src.connect(env);
      env.connect(destination);
      src.start(tStart);
      src.stop(tStart + effectiveDur + 0.012);
    });
  }
}
