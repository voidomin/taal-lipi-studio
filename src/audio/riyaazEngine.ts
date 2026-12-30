import { computeMatraSubSlots } from '../core/scripts/bolDictionary';
import {
  buildMukhdaPickup,
  buildSmartAutoTihai,
} from '../core/taals/liveAccompanist';
import {
  computeEndingTriggerStep,
  getPrakarLayaMeta,
  THEKA_PRAKARS,
} from '../core/taals/prakarsAndRepertoire';
import { AngMarker, getTaalMatraMap, TaalDefinition } from '../core/taals/taals';
import { compositionRepo, db } from '../db/repository';
import { CompositionSection, TablaComposition } from '../db/schema';
import { AcousticStrokeId, AcousticTablaBank } from './acousticTablaSynth';
import { resolveBolStrokeEvents } from './bolStrokePlan';
import { LehraRagaId, LehraSynth, LehraTimbre } from './lehraEngine';
import { PadhantAndClapEngine, PadhantVoice } from './padhantSynth';
import { AcousticSpaceId, RealTablaSampleBank, SampleStrokeCategory } from './realSampleBank';
import { SurpetiDrone } from './surpetiDrone';
import { SwarmandalAndManjeeraEngine, SwarmandalMode } from './swarmandalSynth';
import { PitchName, TanpuraDrone, TanpuraSpeed, TanpuraTuning } from './tanpuraDrone';

const STUDIO_PREFS_STORAGE_KEY = 'taal_lipi_studio_prefs_v1';

export type PlaybackMode = 'theka' | 'section' | 'solo_sequence';

export type RiyaazLayerPreset =
  | 'lehra_only'
  | 'full_ensemble'
  | 'tabla_solo'
  | 'padhant_claps';

export interface SpeedTrainerConfig {
  enabled: boolean;
  stepBpm: number;
  everyAvartans: number;
  targetBpm: number;
}

export interface GapTrainerConfig {
  enabled: boolean;
  playAvartans: number;
  muteAvartans: number;
}

export interface LoopRange {
  start: number; // 1-based matra inclusive
  end: number;   // 1-based matra inclusive
}

export interface SoloQueueItem {
  id: string;
  sectionId: string | null;
  compId?: string;
  taal?: TaalDefinition;
  bpm?: number;
  label: string;
  cells: string[][];
}

export interface LayaLockConstraint {
  min: number;
  max: number;
  label: string;
}

export interface PendingEndingState {
  active: boolean;
  label: string;
  phase: 'queued' | 'playing_ending';
  beatsUntilStart: number;
  beatsRemainingTotal: number;
  keepTanpura: boolean;
}

export type AudioRoomProfile = 'acoustic_room' | 'dry_earphones' | 'phone_speaker';
export type { AcousticSpaceId };

export interface PendingTransitionState {
  label: string;
  beatsRemaining: number;
}

export interface PendingFillState {
  active: boolean;
  label: string;
  phase: 'queued' | 'playing';
  beatsUntilStart: number;
  beatsRemaining: number;
}

export interface PlaybackState {
  isPlaying: boolean;
  isCountingIn: boolean;
  countInBeat: number;       // 4, 3, 2, 1 during count-in (0 otherwise)
  countInEnabled: boolean;
  samplesReady: boolean;
  bpm: number;
  currentMatra: number;      // 1-based (0 when stopped)
  currentSubBeat: number;    // 0-based active sub-bol index inside currentMatra!
  avartanCount: number;
  mode: PlaybackMode;
  tablaEnabled: boolean;
  clapsEnabled: boolean;
  padhantEnabled: boolean;
  padhantVoice: PadhantVoice;
  loopRange: LoopRange | null;
  activeLabel: string;
  activeSectionId: string | null;
  activeSetlistCompId?: string | null;
  pitch: PitchName;
  fineTuneCents: number; // -50c .. +50c global micro-pitch shruti adjustment!
  concertRefHz: 440 | 432;
  audioProfile: AudioRoomProfile;
  acousticSpace: AcousticSpaceId;
  binauralCrossfeedOn: boolean;
  humanizeAmount: number; // 0 (Strict Metronome) .. 100 (Live Ustad)
  tanpuraOn: boolean;
  surpetiOn: boolean;
  surpetiVolume: number;
  tanpuraTuning: TanpuraTuning;
  tanpuraSpeed: TanpuraSpeed;
  dualTanpuraEnabled: boolean;
  swarmandalMode: SwarmandalMode;
  swarmandalVolume: number;
  manjeeraEnabled: boolean;
  autoPrakarCycleEvery: 0 | 4 | 8;
  sectionSpeedScale: 0.5 | 1 | 2;
  dayanVolume: number;
  bayanVolume: number;
  lehraVolume: number;
  tanpuraVolume: number;
  clapsVolume: number;
  padhantVolume: number;
  roomReverbOn: boolean;
  lehraTimbre: LehraTimbre;
  lehraRaga: LehraRagaId;
  metronomeBell: boolean;
  hapticSamEnabled: boolean;
  speedTrainer: SpeedTrainerConfig;
  gapTrainer: GapTrainerConfig;
  inGapCycle: boolean;
  layaLock: LayaLockConstraint | null;
  pendingEnding: PendingEndingState | null;
  pendingTransition: PendingTransitionState | null;
  pendingFill: PendingFillState | null;
}

type StateListener = (state: PlaybackState) => void;

export class RiyaazAudioEngine {
  private ctx: AudioContext | null = null;
  private masterCompressor: DynamicsCompressorNode | null = null;
  private convolver: ConvolverNode | null = null;
  private dryBus: GainNode | null = null;
  private wetBus: GainNode | null = null;
  private dayanPanner: StereoPannerNode | null = null;
  private bayanPanner: StereoPannerNode | null = null;
  private dayanOpenReverbSend: GainNode | null = null;
  private dayanClosedBus: GainNode | null = null;
  private bayanOpenReverbSend: GainNode | null = null;
  private bayanClosedBus: GainNode | null = null;
  private bayanSubHp: BiquadFilterNode | null = null;
  private bayanHarmonicWarmth: BiquadFilterNode | null = null;
  private bayanExciterGain: GainNode | null = null;
  private bayanTrimGain: GainNode | null = null;
  private bayanTruePan: StereoPannerNode | null = null;
  private lehraBus: GainNode | null = null;
  private padhantBus: GainNode | null = null;
  private tanpuraBus: GainNode | null = null;
  private ensemblePercBus: GainNode | null = null;
  private swarmandalBus: GainNode | null = null;
  private profileLowShelf: BiquadFilterNode | null = null;
  private profileMidNotch: BiquadFilterNode | null = null;
  private profileHighShelf: BiquadFilterNode | null = null;
  private crossfeedDirectGain: GainNode | null = null;
  private crossfeedBlendGain: GainNode | null = null;
  private flamHumanCounter = 0;

  private realBank = new RealTablaSampleBank();
  private fallbackBank = new AcousticTablaBank();
  private lehra = new LehraSynth();
  private padhant = new PadhantAndClapEngine();
  private tanpura = new TanpuraDrone();
  private surpeti = new SurpetiDrone();
  private swarmandal = new SwarmandalAndManjeeraEngine();

  private activeOpenDayanGain: GainNode | null = null;
  private activeOpenBayanGain: GainNode | null = null;
  private lastBayanOpenTime = -10; // For phrase-aware Bayan meend inflection!
  private lastClosedStrokeTime = -10; // For natural finger humanization on fast TiRaKiTa/Rela rolls!
  private closedRollCounter = 0;
  private lastActiveLehraTimbre: Exclude<LehraTimbre, 'off'> = 'harmonium';

  private schedulerTimer: number | null = null;
  private uiTimers: number[] = [];
  private listeners = new Set<StateListener>();
  private playGeneration = 0;

  // Scheduled beat timestamps (in AudioContext seconds) for Real-Time Mic Laya Meter!
  private recentGridTimestamps: number[] = [];

  private taal: TaalDefinition | null = null;
  private activeCompIdForLog: string | undefined = undefined;
  private thekaOverrideCells: string[][] | null = null;
  private sectionCells: string[][] | null = null;

  private soloQueue: SoloQueueItem[] = [];
  private soloQueueIdx = 0;
  private soloCellCursor = 0;

  private nextMatraTime = 0;
  private scheduledMatraIdx = 0;
  private remainingCountInBeats = 0;
  private completedAvartansInRun = 0;
  private runStartedAtMs = 0;
  private runMaxBpm = 0;

  private activeEnding: {
    cells: string[][];
    label: string;
    keepTanpura: boolean;
    triggerStep: number | null;
    cursor: number;
    stopScheduled: boolean;
  } | null = null;
  private endingStopTimer: number | null = null;
  private queuedPrakar: {
    cells: string[][];
    label: string;
    lock: LayaLockConstraint | null;
    targetBpm?: number;
  } | null = null;
  private queuedFill: {
    cells: string[][];
    label: string;
    triggerStep: number;
    cursor: number;
  } | null = null;

  private state: PlaybackState = {
    isPlaying: false,
    isCountingIn: false,
    countInBeat: 0,
    countInEnabled: false,
    samplesReady: false,
    bpm: 92,
    currentMatra: 0,
    currentSubBeat: 0,
    avartanCount: 1,
    mode: 'theka',
    tablaEnabled: true,
    clapsEnabled: false,
    padhantEnabled: false,
    padhantVoice: 'female',
    loopRange: null,
    activeLabel: '',
    activeSectionId: null,
    activeSetlistCompId: null,
    pitch: 'C#',
    fineTuneCents: 0,
    concertRefHz: 440,
    audioProfile:
      typeof navigator !== 'undefined' && /Android|iPhone|iPad|iPod/i.test(navigator.userAgent)
        ? 'phone_speaker'
        : 'acoustic_room',
    acousticSpace: 'baithak_hall',
    binauralCrossfeedOn: false,
    humanizeAmount: 65,
    tanpuraOn: false,
    surpetiOn: false,
    surpetiVolume: 0.32,
    tanpuraTuning: 'PA',
    tanpuraSpeed: 'medium',
    dualTanpuraEnabled: false,
    swarmandalMode: 'off',
    swarmandalVolume: 0.45,
    manjeeraEnabled: false,
    autoPrakarCycleEvery: 0,
    sectionSpeedScale: 1,
    dayanVolume: 0.92,
    bayanVolume: 0.95,
    lehraVolume: 0.52,
    tanpuraVolume: 0.36,
    clapsVolume: 0.78,
    padhantVolume: 0.88,
    roomReverbOn: true,
    lehraTimbre: 'off',
    lehraRaga: 'chandrakauns',
    metronomeBell: true,
    hapticSamEnabled: false,
    speedTrainer: {
      enabled: false,
      stepBpm: 5,
      everyAvartans: 4,
      targetBpm: 150,
    },
    gapTrainer: {
      enabled: false,
      playAvartans: 2,
      muteAvartans: 2,
    },
    inGapCycle: false,
    layaLock: null,
    pendingEnding: null,
    pendingTransition: null,
    pendingFill: null,
  };

  constructor() {
    this.restoreSavedPrefs();
    this.swarmandal.setHarpZonesProvider(() => this.lehra.getHarpZones());
    this.swarmandal.setRealManjeeraProvider(() => this.realBank.getManjeeraBuffers());
    this.surpeti.setHarmoniumZonesProvider(() => this.lehra.getHarmoniumZones());
  }

  private restoreSavedPrefs() {
    try {
      if (typeof localStorage === 'undefined') return;
      const raw = localStorage.getItem(STUDIO_PREFS_STORAGE_KEY);
      if (!raw) return;
      const p = JSON.parse(raw) as Partial<PlaybackState>;
      if (typeof p.bpm === 'number') this.state.bpm = Math.max(12, Math.min(420, Math.round(p.bpm)));
      if (typeof p.pitch === 'string') this.state.pitch = p.pitch;
      if (typeof p.fineTuneCents === 'number') {
        this.state.fineTuneCents = Math.max(-50, Math.min(50, Math.round(p.fineTuneCents)));
      }
      if (p.tanpuraTuning) this.state.tanpuraTuning = p.tanpuraTuning;
      if (p.tanpuraSpeed) this.state.tanpuraSpeed = p.tanpuraSpeed;
      if (typeof p.dualTanpuraEnabled === 'boolean') {
        this.state.dualTanpuraEnabled = p.dualTanpuraEnabled;
      }
      if (p.swarmandalMode) this.state.swarmandalMode = p.swarmandalMode;
      if (typeof p.swarmandalVolume === 'number') {
        this.state.swarmandalVolume = Math.max(0, Math.min(1, p.swarmandalVolume));
      }
      if (typeof p.manjeeraEnabled === 'boolean') this.state.manjeeraEnabled = p.manjeeraEnabled;
      if (p.autoPrakarCycleEvery === 0 || p.autoPrakarCycleEvery === 4 || p.autoPrakarCycleEvery === 8) {
        this.state.autoPrakarCycleEvery = p.autoPrakarCycleEvery;
      }
      if (p.lehraRaga) this.state.lehraRaga = p.lehraRaga;
      if (p.lehraTimbre) {
        this.state.lehraTimbre = p.lehraTimbre;
        if (p.lehraTimbre !== 'off') this.lastActiveLehraTimbre = p.lehraTimbre;
      }
      if (p.padhantVoice) this.state.padhantVoice = p.padhantVoice;
      if (typeof p.dayanVolume === 'number') this.state.dayanVolume = p.dayanVolume;
      if (typeof p.bayanVolume === 'number') this.state.bayanVolume = p.bayanVolume;
      if (typeof p.lehraVolume === 'number') this.state.lehraVolume = p.lehraVolume;
      if (typeof p.tanpuraVolume === 'number') this.state.tanpuraVolume = p.tanpuraVolume;
      if (typeof p.clapsVolume === 'number') this.state.clapsVolume = p.clapsVolume;
      if (typeof p.padhantVolume === 'number') this.state.padhantVolume = p.padhantVolume;
      if (typeof p.roomReverbOn === 'boolean') this.state.roomReverbOn = p.roomReverbOn;
      if (typeof p.metronomeBell === 'boolean') this.state.metronomeBell = p.metronomeBell;
      if (typeof p.countInEnabled === 'boolean') this.state.countInEnabled = p.countInEnabled;
      if (p.concertRefHz === 440 || p.concertRefHz === 432) {
        this.state.concertRefHz = p.concertRefHz;
      }
      if (
        p.audioProfile === 'acoustic_room' ||
        p.audioProfile === 'dry_earphones' ||
        p.audioProfile === 'phone_speaker'
      ) {
        this.state.audioProfile = p.audioProfile;
      }
      if (
        p.acousticSpace === 'practice_room' ||
        p.acousticSpace === 'baithak_hall' ||
        p.acousticSpace === 'darbar_hall'
      ) {
        this.state.acousticSpace = p.acousticSpace;
      }
      if (typeof p.binauralCrossfeedOn === 'boolean') {
        this.state.binauralCrossfeedOn = p.binauralCrossfeedOn;
      } else {
        this.state.binauralCrossfeedOn = this.state.audioProfile === 'dry_earphones';
      }
      if (typeof p.humanizeAmount === 'number') {
        this.state.humanizeAmount = Math.max(0, Math.min(100, Math.round(p.humanizeAmount)));
      }
      if (typeof p.surpetiVolume === 'number') {
        this.state.surpetiVolume = Math.max(0, Math.min(1, p.surpetiVolume));
      }
      if (typeof p.hapticSamEnabled === 'boolean') {
        this.state.hapticSamEnabled = p.hapticSamEnabled;
      }
    } catch {
      // Ignore corrupt localStorage JSON
    }
  }

  public reloadSavedPrefs() {
    this.restoreSavedPrefs();
    if (this.ctx) {
      const now = this.ctx.currentTime;
      const effCents = this.getEffectiveFineCents();
      this.tanpura.setPitch(this.state.pitch, effCents);
      this.surpeti.setPitch(this.state.pitch, effCents);
      this.tanpura.setTuning(this.state.tanpuraTuning);
      this.surpeti.setTuning(this.state.tanpuraTuning);
      this.tanpura.setSpeed(this.state.tanpuraSpeed);
      this.tanpura.setDualEnabled(this.state.dualTanpuraEnabled);
      this.tanpura.setVolume(this.state.tanpuraVolume);
      this.surpeti.setVolume(this.state.surpetiVolume);
      if (this.convolver) {
        this.convolver.buffer = this.realBank.getRoomImpulse(this.ctx, this.state.acousticSpace);
      }
      if (this.wetBus) {
        this.wetBus.gain.setTargetAtTime(this.computeTargetWetGain(), now, 0.04);
      }
      if (this.crossfeedDirectGain) {
        this.crossfeedDirectGain.gain.setTargetAtTime(
          this.state.binauralCrossfeedOn ? 0.90 : 1.0,
          now,
          0.04
        );
      }
      if (this.crossfeedBlendGain) {
        this.crossfeedBlendGain.gain.setTargetAtTime(
          this.state.binauralCrossfeedOn ? 0.22 : 0.0,
          now,
          0.04
        );
      }
      if (this.lehraBus) {
        this.lehraBus.gain.setTargetAtTime(
          this.state.lehraVolume * 1.05,
          now,
          0.03
        );
      }
    }
    this.emit();
  }

  private persistSavedPrefs() {
    try {
      if (typeof localStorage === 'undefined') return;
      const s = this.state;
      const toSave: Partial<PlaybackState> = {
        bpm: s.bpm,
        pitch: s.pitch,
        fineTuneCents: s.fineTuneCents,
        tanpuraTuning: s.tanpuraTuning,
        tanpuraSpeed: s.tanpuraSpeed,
        dualTanpuraEnabled: s.dualTanpuraEnabled,
        swarmandalMode: s.swarmandalMode,
        swarmandalVolume: s.swarmandalVolume,
        manjeeraEnabled: s.manjeeraEnabled,
        autoPrakarCycleEvery: s.autoPrakarCycleEvery,
        lehraRaga: s.lehraRaga,
        lehraTimbre: s.lehraTimbre,
        padhantVoice: s.padhantVoice,
        dayanVolume: s.dayanVolume,
        bayanVolume: s.bayanVolume,
        lehraVolume: s.lehraVolume,
        tanpuraVolume: s.tanpuraVolume,
        clapsVolume: s.clapsVolume,
        padhantVolume: s.padhantVolume,
        roomReverbOn: s.roomReverbOn,
        metronomeBell: s.metronomeBell,
        countInEnabled: s.countInEnabled,
        concertRefHz: s.concertRefHz,
        audioProfile: s.audioProfile,
        acousticSpace: s.acousticSpace,
        binauralCrossfeedOn: s.binauralCrossfeedOn,
        humanizeAmount: Math.max(0, Math.min(100, Math.round(s.humanizeAmount))),
        surpetiVolume: Math.max(0, Math.min(1, s.surpetiVolume)),
        hapticSamEnabled: Boolean(s.hapticSamEnabled),
      };
      const serialized = JSON.stringify(toSave);
      if (serialized.length < 4096) {
        localStorage.setItem(STUDIO_PREFS_STORAGE_KEY, serialized); // NOSONAR: client-only validated mixer prefs
      }
    } catch {
      // Ignore quota errors
    }
  }

  public getAudioContext(): AudioContext {
    return this.ensureContext();
  }

  /**
   * Returns the master accompaniment output node so the Session Recorder can mix
   * live physical Tabla microphone audio TOGETHER with Lehra, Tanpura & Swarmandal!
   */
  public getMasterAudioOutputNode(): AudioNode {
    this.ensureContext();
    return this.masterCompressor!;
  }

  public getPlaybackStateSnapshot(): PlaybackState {
    return { ...this.state };
  }

  /**
   * Used by the Real-Time Microphone Laya Meter to measure exact millisecond offset
   * of physical Tabla hits relative to the scheduled rhythmic grid!
   */
  public getNearestBeatDeltaMs(hitAudioTimeSec: number): number | null {
    if (this.recentGridTimestamps.length === 0) return null;
    let bestDeltaSec = Infinity;
    for (const gridTime of this.recentGridTimestamps) {
      const diff = hitAudioTimeSec - gridTime; // negative = early/rushing, positive = late/dragging
      if (Math.abs(diff) < Math.abs(bestDeltaSec)) {
        bestDeltaSec = diff;
      }
    }
    if (Math.abs(bestDeltaSec) > 0.45) return null;
    return Math.round(bestDeltaSec * 1000);
  }

  private ensureContext(): AudioContext {
    if (!this.ctx) {
      // Allow Web Audio playback on iOS 17+ Safari even when physical mute switch is ON
      try {
        const navAudio = (navigator as Navigator & { audioSession?: { type: string } }).audioSession;
        if (navAudio && navAudio.type !== 'playback') {
          navAudio.type = 'playback';
        }
      } catch {
        // Ignore on browsers without navigator.audioSession
      }

      this.ctx = new AudioContext();

      // Master stage glue compressor + transparent true-peak limiter so peaks never clip on any device
      const isDry = this.state.audioProfile === 'dry_earphones';
      const isPhone = this.state.audioProfile === 'phone_speaker';
      this.masterCompressor = this.ctx.createDynamicsCompressor();
      this.masterCompressor.threshold.value = isDry ? -9.5 : isPhone ? -10 : -7.5;
      this.masterCompressor.knee.value = 12;
      this.masterCompressor.ratio.value = isDry ? 2.0 : isPhone ? 2.2 : 2.5;
      this.masterCompressor.attack.value = 0.004;
      this.masterCompressor.release.value = 0.16;

      const masterLimiter = this.ctx.createDynamicsCompressor();
      masterLimiter.threshold.value = -1.2;
      masterLimiter.knee.value = 2;
      masterLimiter.ratio.value = 12;
      masterLimiter.attack.value = 0.001;
      masterLimiter.release.value = 0.06;

      this.masterCompressor.connect(masterLimiter);
      masterLimiter.connect(this.ctx.destination);

      // Dedicated Audio-Profile Mastering EQ stage so Acoustic Room / Dry Earphones (IEM) / Phone Speaker
      // are immediately distinguishable and IEMs sound warm & fatigue-free like acoustic speakers!
      const profileLowShelf = this.ctx.createBiquadFilter();
      profileLowShelf.type = 'lowshelf';
      profileLowShelf.frequency.value = 180;
      profileLowShelf.gain.value = isDry ? 2.2 : isPhone ? -1.5 : 0.8;
      this.profileLowShelf = profileLowShelf;

      const profileMidNotch = this.ctx.createBiquadFilter();
      profileMidNotch.type = 'peaking';
      profileMidNotch.frequency.value = isPhone ? 2500 : 3800;
      profileMidNotch.Q.value = 1.1;
      profileMidNotch.gain.value = isDry ? -3.2 : isPhone ? 2.2 : 0.0;
      this.profileMidNotch = profileMidNotch;

      const profileHighShelf = this.ctx.createBiquadFilter();
      profileHighShelf.type = 'highshelf';
      profileHighShelf.frequency.value = 8500;
      profileHighShelf.gain.value = isDry ? -2.4 : isPhone ? -1.0 : 0.6;
      this.profileHighShelf = profileHighShelf;

      profileLowShelf.connect(profileMidNotch);
      profileMidNotch.connect(profileHighShelf);

      // Binaural IEM Speaker-Simulation Crossfeed Network (active in Dry Earphones profile):
      // Blends ~22% head-shadowed (< 720 Hz) + 0.34 ms interaural-delayed opposite-ear signal so
      // Tabla, Tanpura, and Lehra sit naturally 5 ft in front of you instead of hard-isolated inside the skull!
      const cfOn = this.state.binauralCrossfeedOn;
      const crossfeedDirectGain = this.ctx.createGain();
      crossfeedDirectGain.gain.value = cfOn ? 0.90 : 1.0;
      this.crossfeedDirectGain = crossfeedDirectGain;

      const crossfeedBlendGain = this.ctx.createGain();
      crossfeedBlendGain.gain.value = cfOn ? 0.22 : 0.0;
      this.crossfeedBlendGain = crossfeedBlendGain;

      const cfSplit = this.ctx.createChannelSplitter(2);
      const cfMerge = this.ctx.createChannelMerger(2);
      const cfDelayLtoR = this.ctx.createDelay(0.01);
      cfDelayLtoR.delayTime.value = 0.00034;
      const cfDelayRtoL = this.ctx.createDelay(0.01);
      cfDelayRtoL.delayTime.value = 0.00034;
      const cfShadowLtoR = this.ctx.createBiquadFilter();
      cfShadowLtoR.type = 'lowpass';
      cfShadowLtoR.frequency.value = 720;
      const cfShadowRtoL = this.ctx.createBiquadFilter();
      cfShadowRtoL.type = 'lowpass';
      cfShadowRtoL.frequency.value = 720;

      profileHighShelf.connect(crossfeedDirectGain);
      crossfeedDirectGain.connect(this.masterCompressor);

      profileHighShelf.connect(cfSplit);
      cfSplit.connect(cfDelayLtoR, 0);
      cfDelayLtoR.connect(cfShadowLtoR);
      cfShadowLtoR.connect(cfMerge, 0, 1);

      cfSplit.connect(cfDelayRtoL, 1);
      cfDelayRtoL.connect(cfShadowRtoL);
      cfShadowRtoL.connect(cfMerge, 0, 0);

      cfMerge.connect(crossfeedBlendGain);
      crossfeedBlendGain.connect(this.masterCompressor);

      this.dryBus = this.ctx.createGain();
      this.wetBus = this.ctx.createGain();
      this.convolver = this.ctx.createConvolver();

      this.convolver.buffer = this.realBank.getRoomImpulse(this.ctx, this.state.acousticSpace);
      this.dryBus.gain.value = 0.96;
      this.wetBus.gain.value = this.computeTargetWetGain();

      // High-pass the room reverb return at 185 Hz so Bayan sub-bass stays tight while warm room body shines!
      const reverbHp = this.ctx.createBiquadFilter();
      reverbHp.type = 'highpass';
      reverbHp.frequency.value = 185;

      this.dryBus.connect(profileLowShelf);
      this.convolver.connect(reverbHp);
      reverbHp.connect(this.wetBus);
      this.wetBus.connect(profileLowShelf);

      // Concert-stage stereo positioning + skin presence EQ:
      // - Dayan (+0.08 right) with +2.2 dB Chanti/Syahi clarity shelf at 2.7 kHz
      // - Bayan (-0.08 left) with +2.0 dB leather-articulation lift at 1.9 kHz for crisp Ke/Kat
      // - Closed strokes send minimal room reverb (0.22x) so Ke & TiRaKiTa stay razor-sharp!
      const dayanEq = this.ctx.createBiquadFilter();
      dayanEq.type = 'peaking';
      dayanEq.frequency.value = 2700;
      dayanEq.Q.value = 1.0;
      dayanEq.gain.value = 2.2;

      this.dayanPanner = this.ctx.createStereoPanner();
      this.dayanPanner.pan.value = 0.08;
      this.dayanOpenReverbSend = this.ctx.createGain();
      this.dayanOpenReverbSend.gain.value = 0.95;

      dayanEq.connect(this.dayanPanner);
      this.dayanPanner.connect(this.dryBus);
      this.dayanPanner.connect(this.dayanOpenReverbSend);
      this.dayanOpenReverbSend.connect(this.convolver);

      // Separate dry-focused bus for closed Dayan syahi strokes (Ti, Ra, Tta) — crisp, natural acoustic tone!
      this.dayanClosedBus = this.ctx.createGain();
      const dayanClosedPanner = this.ctx.createStereoPanner();
      dayanClosedPanner.pan.value = 0.08;
      const dayanClosedRev = this.ctx.createGain();
      dayanClosedRev.gain.value = 0.10;
      const dayanClosedWarmLp = this.ctx.createBiquadFilter();
      dayanClosedWarmLp.type = 'lowpass';
      dayanClosedWarmLp.frequency.value = 6500;
      dayanClosedWarmLp.Q.value = 0.55;
      this.dayanClosedBus.connect(dayanClosedWarmLp);
      dayanClosedWarmLp.connect(dayanClosedPanner);
      dayanClosedPanner.connect(this.dryBus);
      dayanClosedPanner.connect(dayanClosedRev);
      dayanClosedRev.connect(this.convolver);
      // Reuse dayanPanner input via dayanEq:
      const dayanOpenInput = dayanEq;
      this.dayanPanner = dayanOpenInput as unknown as StereoPannerNode;

      const bayanSubHp = this.ctx.createBiquadFilter();
      bayanSubHp.type = 'highpass';
      bayanSubHp.frequency.value = isPhone ? 68 : 28;
      bayanSubHp.Q.value = 0.7;
      this.bayanSubHp = bayanSubHp;

      const bayanHarmonicWarmth = this.ctx.createBiquadFilter();
      bayanHarmonicWarmth.type = 'peaking';
      bayanHarmonicWarmth.frequency.value = 215;
      bayanHarmonicWarmth.Q.value = 1.0;
      bayanHarmonicWarmth.gain.value = isPhone ? 4.8 : 0.0;
      this.bayanHarmonicWarmth = bayanHarmonicWarmth;

      const bayanOpenEq = this.ctx.createBiquadFilter();
      bayanOpenEq.type = 'peaking';
      bayanOpenEq.frequency.value = 880;
      bayanOpenEq.Q.value = 1.2;
      bayanOpenEq.gain.value = 1.4;

      const bayanTrimGain = this.ctx.createGain();
      bayanTrimGain.gain.value = isPhone ? 0.82 : 1.0;
      this.bayanTrimGain = bayanTrimGain;

      const bayanPanNode = this.ctx.createStereoPanner();
      bayanPanNode.pan.value = isPhone ? 0.0 : -0.08;
      this.bayanTruePan = bayanPanNode;
      this.bayanOpenReverbSend = this.ctx.createGain();
      this.bayanOpenReverbSend.gain.value = 0.65;

      bayanSubHp.connect(bayanHarmonicWarmth);
      bayanHarmonicWarmth.connect(bayanOpenEq);
      bayanOpenEq.connect(bayanTrimGain);
      bayanTrimGain.connect(bayanPanNode);
      bayanPanNode.connect(this.dryBus);
      bayanPanNode.connect(this.bayanOpenReverbSend);
      this.bayanOpenReverbSend.connect(this.convolver);

      // Parallel Missing-Fundamental Harmonic Bass Exciter for phone micro-speakers:
      // Generates warm 2nd/3rd harmonics (125–240 Hz) from deep 60–115 Hz Bayan energy!
      const exciterSrcBp = this.ctx.createBiquadFilter();
      exciterSrcBp.type = 'bandpass';
      exciterSrcBp.frequency.value = 88;
      exciterSrcBp.Q.value = 1.1;

      const exciterShaper = this.ctx.createWaveShaper();
      const curve = new Float32Array(1024);
      for (let i = 0; i < 1024; i++) {
        const x = (i * 2) / 1023 - 1;
        curve[i] = Math.tanh(x * 2.8) + 0.18 * x * x; // Warm asymmetric even+odd bass harmonics
      }
      exciterShaper.curve = curve;
      exciterShaper.oversample = '2x';

      const exciterOutBp = this.ctx.createBiquadFilter();
      exciterOutBp.type = 'bandpass';
      exciterOutBp.frequency.value = 185;
      exciterOutBp.Q.value = 0.9;

      const bayanExciterGain = this.ctx.createGain();
      bayanExciterGain.gain.value = isPhone ? 0.42 : 0.0;
      this.bayanExciterGain = bayanExciterGain;

      bayanSubHp.connect(exciterSrcBp);
      exciterSrcBp.connect(exciterShaper);
      exciterShaper.connect(exciterOutBp);
      exciterOutBp.connect(bayanExciterGain);
      bayanExciterGain.connect(bayanPanNode);

      this.bayanPanner = bayanSubHp as unknown as StereoPannerNode;

      // Dedicated dry flat-palm bus for Bayan closed strokes (Ke, Ka, Ki, Kat)
      this.bayanClosedBus = this.ctx.createGain();
      const bayanClosedWarmLp = this.ctx.createBiquadFilter();
      bayanClosedWarmLp.type = 'lowpass';
      bayanClosedWarmLp.frequency.value = 5500;
      bayanClosedWarmLp.Q.value = 0.55;
      const bayanClosedPan = this.ctx.createStereoPanner();
      bayanClosedPan.pan.value = -0.08;
      const bayanClosedRev = this.ctx.createGain();
      bayanClosedRev.gain.value = 0.09;
      this.bayanClosedBus.connect(bayanClosedWarmLp);
      bayanClosedWarmLp.connect(bayanClosedPan);
      bayanClosedPan.connect(this.dryBus);
      bayanClosedPan.connect(bayanClosedRev);
      bayanClosedRev.connect(this.convolver);

      // Open, natural concert Lehra bus (high-pass 110Hz, gentle -1.4dB pocket at 285Hz, open reed air up to 7.2kHz!)
      this.lehraBus = this.ctx.createGain();
      const lehraHp = this.ctx.createBiquadFilter();
      lehraHp.type = 'highpass';
      lehraHp.frequency.value = 110;

      const lehraMidDip = this.ctx.createBiquadFilter();
      lehraMidDip.type = 'peaking';
      lehraMidDip.frequency.value = 285;
      lehraMidDip.Q.value = 1.6;
      lehraMidDip.gain.value = -1.4;

      const lehraPresence = this.ctx.createBiquadFilter();
      lehraPresence.type = 'peaking';
      lehraPresence.frequency.value = 1850;
      lehraPresence.Q.value = 0.9;
      lehraPresence.gain.value = 1.6;

      const lehraWarmLp = this.ctx.createBiquadFilter();
      lehraWarmLp.type = 'lowpass';
      lehraWarmLp.frequency.value = 7200;
      lehraWarmLp.Q.value = 0.55;

      const lehraPanner = this.ctx.createStereoPanner();
      lehraPanner.pan.value = -0.26;
      const lehraReverbSend = this.ctx.createGain();
      lehraReverbSend.gain.value = 0.28;

      this.lehraBus.connect(lehraHp);
      lehraHp.connect(lehraMidDip);
      lehraMidDip.connect(lehraPresence);
      lehraPresence.connect(lehraWarmLp);
      lehraWarmLp.connect(lehraPanner);
      lehraPanner.connect(this.dryBus);
      lehraPanner.connect(lehraReverbSend);
      lehraReverbSend.connect(this.convolver);

      // Route Tanpura through dryBus (+ gentle room reflection send) so it receives
      // Master Profile EQ & Binaural IEM Crossfeed without double-panning skew!
      this.tanpuraBus = this.ctx.createGain();
      this.tanpuraBus.gain.value = 1.0;
      const tanpuraRoomSend = this.ctx.createGain();
      tanpuraRoomSend.gain.value = 0.09;
      this.tanpuraBus.connect(this.dryBus);
      this.tanpuraBus.connect(tanpuraRoomSend);
      tanpuraRoomSend.connect(this.convolver);

      // Subtle ensemble room buses so Swarmandal, Claps, Manjeera & Ghungroo share the active room space
      this.swarmandalBus = this.ctx.createGain();
      const swarmandalRevSend = this.ctx.createGain();
      swarmandalRevSend.gain.value = 0.24;
      this.swarmandalBus.connect(this.dryBus);
      this.swarmandalBus.connect(swarmandalRevSend);
      swarmandalRevSend.connect(this.convolver);

      this.ensemblePercBus = this.ctx.createGain();
      const ensemblePercRevSend = this.ctx.createGain();
      ensemblePercRevSend.gain.value = 0.16;
      this.ensemblePercBus.connect(this.dryBus);
      this.ensemblePercBus.connect(ensemblePercRevSend);
      ensemblePercRevSend.connect(this.convolver);

      // Dedicated 160 Hz high-pass Padhant bus so spoken vocal plosives never muddy Bayan or pump compressor
      this.padhantBus = this.ctx.createGain();
      const padhantHp = this.ctx.createBiquadFilter();
      padhantHp.type = 'highpass';
      padhantHp.frequency.value = 160;
      padhantHp.Q.value = 0.7;
      this.padhantBus.connect(padhantHp);
      padhantHp.connect(this.dryBus);

      void Promise.all([
        this.realBank.preloadAll(this.ctx),
        this.realBank.preloadTanpuraForPitch(
          this.ctx,
          this.state.pitch,
          this.getEffectiveFineCents()
        ),
        this.lehra.preloadForTimbre(
          this.ctx,
          this.state.lehraTimbre,
          this.state.swarmandalMode !== 'off'
        ),
        this.padhant.preloadAll(this.ctx),
      ]).then(async () => {
        if (this.convolver && this.ctx) {
          this.convolver.buffer = this.realBank.getRoomImpulse(this.ctx, this.state.acousticSpace);
        }
        this.tanpura.setRealTanpuraSamples(
          this.realBank.getTanpuraSamples(this.state.pitch, this.getEffectiveFineCents()),
          true
        );
        await this.loadSavedCustomStrokes();
        this.state.samplesReady = true;
        this.emit();
      });
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public async loadSavedCustomStrokes(): Promise<void> {
    if (!this.ctx) return;
    try {
      const records = await db.customStrokes.toArray();
      for (const rec of records) {
        const arr = await rec.audioBlob.arrayBuffer();
        const decoded = await this.ctx.decodeAudioData(arr);
        this.realBank.setCustomStrokeBuffer(rec.category, decoded);
      }
    } catch {
      // Ignore in test env
    }
  }

  public async applyCustomStrokeBlob(category: string, fileName: string, blob: Blob): Promise<void> {
    const ctx = this.ensureContext();
    const arr = await blob.arrayBuffer();
    const decoded = await ctx.decodeAudioData(arr);
    this.realBank.setCustomStrokeBuffer(category, decoded);
    await compositionRepo.saveCustomStroke({
      category,
      fileName,
      audioBlob: blob,
      updatedAt: Date.now(),
    });
  }

  public async resetCustomStroke(category: string): Promise<void> {
    this.realBank.clearCustomStrokeBuffer(category);
    await compositionRepo.removeCustomStroke(category);
  }

  public warmupSamples() {
    this.ensureContext();
  }

  public subscribe(listener: StateListener): () => void {
    this.listeners.add(listener);
    listener({ ...this.state });
    return () => {
      this.listeners.delete(listener);
    };
  }

  private emit() {
    this.persistSavedPrefs();
    const snapshot: PlaybackState = {
      ...this.state,
      speedTrainer: { ...this.state.speedTrainer },
      gapTrainer: { ...this.state.gapTrainer },
      loopRange: this.state.loopRange ? { ...this.state.loopRange } : null,
    };
    this.listeners.forEach((fn) => fn(snapshot));
  }

  public getEngineModules() {
    return {
      realBank: this.realBank,
      fallbackBank: this.fallbackBank,
      lehra: this.lehra,
      padhant: this.padhant,
      swarmandal: this.swarmandal,
      surpeti: this.surpeti,
    };
  }

  public configureTaal(taal: TaalDefinition, thekaPrakarCells?: string[][] | null) {
    this.taal = taal;
    this.thekaOverrideCells = thekaPrakarCells ?? null;
  }

  /**
   * Updates active Theka / Prakar / Layakari cells seamlessly in real time without stopping!
   */
  public updateThekaCellsLive(cells: string[][] | null, label?: string) {
    this.thekaOverrideCells = cells;
    if (label && this.state.isPlaying && this.state.mode === 'theka') {
      this.state.activeLabel = label;
      this.emit();
    }
  }

  public setLoopRange(range: LoopRange | null) {
    this.state.loopRange = range;
    this.emit();
  }

  public setCountInEnabled(enabled: boolean) {
    this.state.countInEnabled = enabled;
    this.emit();
  }

  public setTablaEnabled(enabled: boolean) {
    this.state.tablaEnabled = enabled;
    this.emit();
  }

  public toggleTablaEnabled() {
    this.setTablaEnabled(!this.state.tablaEnabled);
  }

  public setClapsEnabled(enabled: boolean) {
    const ctx = this.ensureContext();
    void this.padhant.preloadAll(ctx);
    this.state.clapsEnabled = enabled;
    this.emit();
  }

  public toggleClapsEnabled() {
    this.setClapsEnabled(!this.state.clapsEnabled);
  }

  public setPadhantEnabled(enabled: boolean) {
    const ctx = this.ensureContext();
    void this.padhant.preloadAll(ctx);
    this.state.padhantEnabled = enabled;
    this.emit();
  }

  public togglePadhantEnabled() {
    this.setPadhantEnabled(!this.state.padhantEnabled);
  }

  public setPadhantVoice(voice: PadhantVoice) {
    this.state.padhantVoice = voice;
    this.emit();
  }

  public setClapsVolume(vol: number) {
    this.state.clapsVolume = Math.max(0, Math.min(1.25, vol));
    this.emit();
  }

  public setPadhantVolume(vol: number) {
    this.state.padhantVolume = Math.max(0, Math.min(1.25, vol));
    this.emit();
  }

  public toggleLehraEnabled() {
    if (this.state.lehraTimbre === 'off') {
      this.setLehraTimbre(this.lastActiveLehraTimbre);
    } else {
      this.setLehraTimbre('off');
    }
  }

  public applyRiyaazPreset(preset: RiyaazLayerPreset, taalOverride?: TaalDefinition) {
    const ctx = this.ensureContext();
    const nextLehraTimbre =
      preset === 'lehra_only' || preset === 'full_ensemble'
        ? this.state.lehraTimbre === 'off'
          ? this.lastActiveLehraTimbre
          : this.state.lehraTimbre
        : this.state.lehraTimbre;
    void Promise.all([
      this.realBank.preloadAll(ctx),
      this.lehra.preloadForTimbre(
        ctx,
        nextLehraTimbre,
        this.state.swarmandalMode !== 'off'
      ),
      this.padhant.preloadAll(ctx),
    ]);

    if (preset === 'lehra_only') {
      this.state.tablaEnabled = false;
      this.state.padhantEnabled = false;
      this.state.clapsEnabled = false;
      if (this.state.lehraTimbre === 'off') {
        this.state.lehraTimbre = this.lastActiveLehraTimbre;
      }
      if (!this.state.tanpuraOn) {
        this.toggleTanpura();
      }
      const target = taalOverride ?? this.taal;
      if (target && !this.state.isPlaying) {
        this.playTaalNow(target, null, `${target.name} · Lehra Only`);
      }
    } else if (preset === 'full_ensemble') {
      this.state.tablaEnabled = true;
      this.state.padhantEnabled = false;
      if (this.state.lehraTimbre === 'off') {
        this.state.lehraTimbre = this.lastActiveLehraTimbre;
      }
      if (!this.state.tanpuraOn) {
        this.toggleTanpura();
      }
    } else if (preset === 'tabla_solo') {
      this.state.tablaEnabled = true;
      this.state.lehraTimbre = 'off';
      this.lehra.stopAllActive(ctx);
      this.state.padhantEnabled = false;
      this.state.clapsEnabled = false;
    } else if (preset === 'padhant_claps') {
      this.state.padhantEnabled = true;
      this.state.clapsEnabled = true;
      this.state.tablaEnabled = false;
    }

    this.emit();
  }

  public playLehraOnlyNow(taal: TaalDefinition, label = '') {
    this.state.tablaEnabled = false;
    this.state.padhantEnabled = false;
    if (this.state.lehraTimbre === 'off') {
      this.state.lehraTimbre = this.lastActiveLehraTimbre;
    }
    this.playTaalNow(taal, null, label || `${taal.name} — Lehra`);
  }

  public setLehraRaga(raga: LehraRagaId) {
    this.state.lehraRaga = raga;
    this.emit();
  }

  public playReferenceSwara(
    swaraToken: string,
    durationSec = 0.85,
    octaveShift: -1 | 0 | 1 = 0
  ) {
    const ctx = this.ensureContext();
    if (!this.dryBus) return;
    if (ctx.state === 'suspended') {
      void ctx.resume();
    }
    const chosenTimbre =
      this.state.lehraTimbre !== 'off' ? this.state.lehraTimbre : 'harmonium';
    void this.lehra.preloadForTimbre(ctx, chosenTimbre).then(() => {
      if (!this.ctx || !this.dryBus) return;
      this.lehra.playSingleSwaraReference(
        this.ctx,
        this.dryBus,
        swaraToken,
        this.state.pitch,
        this.getEffectiveFineCents(),
        chosenTimbre,
        durationSec,
        octaveShift,
        0.74
      );
    });
  }

  public playTaalNow(
    taal: TaalDefinition,
    prakarCells?: string[][] | null,
    label = ''
  ) {
    this.stop();
    const gen = ++this.playGeneration;
    const ctx = this.ensureContext();
    void Promise.all([
      this.realBank.preloadAll(ctx),
      this.realBank.preloadTanpuraForPitch(ctx, this.state.pitch, this.getEffectiveFineCents()),
      this.lehra.preloadForTimbre(
        ctx,
        this.state.lehraTimbre,
        this.state.swarmandalMode !== 'off'
      ),
      this.padhant.preloadAll(ctx),
    ]).then(() => {
      if (gen !== this.playGeneration) return;
      this.tanpura.setRealTanpuraSamples(
        this.realBank.getTanpuraSamples(this.state.pitch, this.getEffectiveFineCents()),
        true
      );
      this.state.samplesReady = true;
      this.state.sectionSpeedScale = 1;
      this.taal = taal;
      this.activeCompIdForLog = undefined;
      this.thekaOverrideCells = prakarCells ?? null;
      this.state.mode = 'theka';
      this.state.activeSectionId = null;
      this.state.activeLabel = label || taal.name;
      this.startInternal();
    });
  }

  public setSectionSpeedScale(scale: 0.5 | 1 | 2) {
    this.state.sectionSpeedScale = scale;
    this.emit();
  }

  public playSectionNow(
    taal: TaalDefinition,
    cells: string[][],
    sectionId: string | null = null,
    label = '',
    compId?: string
  ) {
    this.stop();
    const gen = ++this.playGeneration;
    const ctx = this.ensureContext();
    void Promise.all([
      this.realBank.preloadAll(ctx),
      this.realBank.preloadTanpuraForPitch(ctx, this.state.pitch, this.getEffectiveFineCents()),
      this.lehra.preloadForTimbre(
        ctx,
        this.state.lehraTimbre,
        this.state.swarmandalMode !== 'off'
      ),
      this.padhant.preloadAll(ctx),
    ]).then(() => {
      if (gen !== this.playGeneration) return;
      this.tanpura.setRealTanpuraSamples(
        this.realBank.getTanpuraSamples(this.state.pitch, this.getEffectiveFineCents()),
        true
      );
      this.state.samplesReady = true;
      this.taal = taal;
      this.activeCompIdForLog = compId;
      // If playing a Tihai/Chakradar that ends on Beat 1 (Sam) of the next cycle,
      // pad beats 2..M with the Taal's Theka so Sam doesn't double-fire!
      const normalizedCells = cells.map((c) => [...c]);
      if (
        normalizedCells.length > taal.matras &&
        normalizedCells.length % taal.matras === 1
      ) {
        for (let m = 1; m < taal.matras; m++) {
          normalizedCells.push(taal.theka[m] ?? ['avagraha']);
        }
      }
      this.sectionCells = normalizedCells;
      this.state.mode = 'section';
      this.state.activeSectionId = sectionId;
      this.state.activeLabel = label;
      this.startInternal();
    });
  }

  private buildQueueItemsForComp(
    taal: TaalDefinition,
    comp: TablaComposition,
    includeOpeningTheka: boolean
  ): SoloQueueItem[] {
    const queue: SoloQueueItem[] = [];
    const compBpm = Math.max(12, Math.min(420, comp.defaultBpm || this.state.bpm));
    if (includeOpeningTheka) {
      queue.push({
        id: `solo-${comp.id}-intro-theka`,
        sectionId: null,
        compId: comp.id,
        taal,
        bpm: compBpm,
        label: `${taal.name} — Opening Theka`,
        cells: taal.theka.map((c) => [...c]),
      });
    }

    const kaydaSec = comp.sections.find((s) => s.role === 'kayda') ?? comp.sections[0];
    if (kaydaSec) {
      const allPairs = kaydaSec.cells.every((c) => c.length === 2);
      if (allPairs) {
        const thahCells: string[][] = [];
        kaydaSec.cells.forEach((pair) => {
          thahCells.push([pair[0]]);
          thahCells.push([pair[1]]);
        });
        queue.push({
          id: `${kaydaSec.id}-thah`,
          sectionId: kaydaSec.id,
          compId: comp.id,
          taal,
          bpm: compBpm,
          label: `${comp.title} · ${kaydaSec.title} (Barabar / Thah)`,
          cells: thahCells,
        });
      }

      queue.push({
        id: `${kaydaSec.id}-main`,
        sectionId: kaydaSec.id,
        compId: comp.id,
        taal,
        bpm: compBpm,
        label: `${comp.title} · ${kaydaSec.title}`,
        cells: kaydaSec.cells.map((c) => [...c]),
      });
    }

    comp.sections
      .filter((s) => s.id !== kaydaSec?.id && s.role !== 'tihai')
      .forEach((palta: CompositionSection) => {
        queue.push({
          id: palta.id,
          sectionId: palta.id,
          compId: comp.id,
          taal,
          bpm: compBpm,
          label: `${comp.title} · ${palta.title}`,
          cells: palta.cells.map((c) => [...c]),
        });
      });

    const tihaiSec = comp.sections.find((s) => s.role === 'tihai');
    if (tihaiSec) {
      const tCells = tihaiSec.cells.map((c) => [...c]);
      const remainder = tCells.length % taal.matras;
      if (remainder === 1) {
        for (let m = 1; m < taal.matras; m++) {
          tCells.push(taal.theka[m] ?? ['avagraha']);
        }
      }
      queue.push({
        id: tihaiSec.id,
        sectionId: tihaiSec.id,
        compId: comp.id,
        taal,
        bpm: compBpm,
        label: `${comp.title} · ${tihaiSec.title}`,
        cells: tCells,
      });
    }

    return queue;
  }

  public playFullSoloSequence(taal: TaalDefinition, comp: TablaComposition) {
    this.playConcertSetlist(taal, [{ taal, comp }], true);
  }

  public playConcertSetlist(
    initialTaal: TaalDefinition,
    entries: Array<{ taal: TaalDefinition; comp: TablaComposition }>,
    includeIntroTheka = false
  ) {
    if (entries.length === 0) return;
    this.stop();
    const gen = ++this.playGeneration;
    const ctx = this.ensureContext();
    void Promise.all([
      this.realBank.preloadAll(ctx),
      this.realBank.preloadTanpuraForPitch(ctx, this.state.pitch, this.getEffectiveFineCents()),
      this.lehra.preloadForTimbre(
        ctx,
        this.state.lehraTimbre,
        this.state.swarmandalMode !== 'off'
      ),
      this.padhant.preloadAll(ctx),
    ]).then(() => {
      if (gen !== this.playGeneration) return;
      this.tanpura.setRealTanpuraSamples(
        this.realBank.getTanpuraSamples(this.state.pitch, this.getEffectiveFineCents()),
        true
      );
      this.state.samplesReady = true;
      this.state.sectionSpeedScale = 1;
      const first = entries[0];
      this.taal = first.taal ?? initialTaal;
      this.activeCompIdForLog = first.comp.id;
      this.state.bpm = Math.max(12, Math.min(420, first.comp.defaultBpm || this.state.bpm));

      const queue: SoloQueueItem[] = [];
      entries.forEach((entry, idx) => {
        queue.push(
          ...this.buildQueueItemsForComp(
            entry.taal,
            entry.comp,
            includeIntroTheka && idx === 0
          )
        );
      });

      this.soloQueue = queue;
      this.soloQueueIdx = 0;
      this.soloCellCursor = 0;
      this.state.mode = 'solo_sequence';
      this.state.activeSectionId = queue[0]?.sectionId ?? null;
      this.state.activeSetlistCompId = queue[0]?.compId ?? first.comp.id;
      this.state.activeLabel = queue[0]?.label ?? first.comp.title;
      this.startInternal();
    });
  }

  public setBpm(bpm: number) {
    const lock = this.state.layaLock;
    const minBpm = lock ? Math.max(12, lock.min) : 12;
    const maxBpm = lock ? Math.min(420, lock.max) : 420;
    this.state.bpm = Math.max(minBpm, Math.min(maxBpm, Math.round(bpm)));
    if (this.state.isPlaying) {
      this.runMaxBpm = Math.max(this.runMaxBpm, this.state.bpm);
    }
    this.emit();
  }

  public setLayaLock(lock: LayaLockConstraint | null, recommendedBpm?: number) {
    this.state.layaLock = lock ? { ...lock } : null;
    if (typeof recommendedBpm === 'number') {
      const minBpm = lock ? Math.max(12, lock.min) : 12;
      const maxBpm = lock ? Math.min(420, lock.max) : 420;
      this.state.bpm = Math.max(minBpm, Math.min(maxBpm, Math.round(recommendedBpm)));
    } else if (lock) {
      this.state.bpm = Math.max(
        Math.max(12, lock.min),
        Math.min(Math.min(420, lock.max), this.state.bpm)
      );
    }
    this.emit();
  }

  public requestEndWithTihai(
    endingCells: string[][],
    label: string,
    keepTanpura = true
  ) {
    if (!this.state.isPlaying || !this.taal || endingCells.length === 0) return;
    if (this.endingStopTimer !== null) {
      clearTimeout(this.endingStopTimer);
      this.endingStopTimer = null;
    }
    const { triggerStep, waitBeats } = computeEndingTriggerStep(
      this.scheduledMatraIdx,
      this.taal.matras,
      endingCells.length
    );
    this.activeEnding = {
      cells: endingCells.map((c) => [...c]),
      label,
      keepTanpura,
      triggerStep,
      cursor: 0,
      stopScheduled: false,
    };
    this.state.pendingEnding = {
      active: true,
      label,
      phase: waitBeats === 0 ? 'playing_ending' : 'queued',
      beatsUntilStart: waitBeats,
      beatsRemainingTotal: waitBeats + endingCells.length,
      keepTanpura,
    };
    this.emit();
  }

  public cancelEndWithTihai() {
    this.activeEnding = null;
    if (this.endingStopTimer !== null) {
      clearTimeout(this.endingStopTimer);
      this.endingStopTimer = null;
    }
    if (this.state.pendingEnding) {
      this.state.pendingEnding = null;
      this.emit();
    }
  }

  public queuePrakarOnNextSam(
    cells: string[][],
    label: string,
    lock: LayaLockConstraint | null,
    targetBpm?: number
  ) {
    if (!this.state.isPlaying || this.state.mode !== 'theka' || !this.taal) {
      this.setLayaLock(lock, targetBpm);
      if (this.taal) {
        this.playTaalNow(this.taal, cells, label);
      }
      return;
    }
    const M = Math.max(1, this.taal.matras);
    const rem = M - (this.scheduledMatraIdx % M);
    this.queuedPrakar = {
      cells: cells.map((c) => [...c]),
      label,
      lock: lock ? { ...lock } : null,
      targetBpm,
    };
    this.state.pendingTransition = {
      label,
      beatsRemaining: rem === M ? 0 : rem,
    };
    this.emit();
  }

  public cancelQueuedPrakar() {
    this.queuedPrakar = null;
    if (this.state.pendingTransition) {
      this.state.pendingTransition = null;
      this.emit();
    }
  }

  public triggerMukhdaPickup(): boolean {
    if (!this.state.isPlaying || this.state.mode !== 'theka' || !this.taal) {
      return false;
    }
    const plan = buildMukhdaPickup(this.taal.matras, this.scheduledMatraIdx);
    this.queuedFill = {
      cells: plan.cells,
      label: plan.label,
      triggerStep: plan.triggerStep,
      cursor: 0,
    };
    this.state.pendingFill = {
      active: true,
      label: plan.label,
      phase: plan.waitBeats === 0 ? 'playing' : 'queued',
      beatsUntilStart: plan.waitBeats,
      beatsRemaining: plan.waitBeats + plan.cells.length,
    };
    this.emit();
    return true;
  }

  public triggerAutoTihaiFill(preferDamdar = true): boolean {
    if (!this.state.isPlaying || this.state.mode !== 'theka' || !this.taal) {
      return false;
    }
    const plan = buildSmartAutoTihai(this.taal.matras, this.scheduledMatraIdx, {
      preferDamdar,
      includeSamHit: false,
    });
    if (plan.cells.length === 0) return false;
    this.queuedFill = {
      cells: plan.cells,
      label: plan.label,
      triggerStep: plan.triggerStep,
      cursor: 0,
    };
    this.state.pendingFill = {
      active: true,
      label: plan.label,
      phase: plan.waitBeats === 0 ? 'playing' : 'queued',
      beatsUntilStart: plan.waitBeats,
      beatsRemaining: plan.waitBeats + plan.cells.length,
    };
    this.emit();
    return true;
  }

  public cancelQueuedFill() {
    this.queuedFill = null;
    if (this.state.pendingFill) {
      this.state.pendingFill = null;
      this.emit();
    }
  }

  private computeTargetWetGain(): number {
    if (!this.state.roomReverbOn) return 0.0;
    const isDry = this.state.audioProfile === 'dry_earphones';
    const isPhone = this.state.audioProfile === 'phone_speaker';
    // Calibrated against Web Audio ConvolverNode.normalize (~ -10 to -12 dB internal scaling)
    // so Practice Room (tight wood), Baithak Hall (warm chamber), and Darbar Hall (lush auditorium)
    // are immediately and musically distinct!
    const spaceScale =
      this.state.acousticSpace === 'practice_room'
        ? 0.65
        : this.state.acousticSpace === 'darbar_hall'
          ? 1.58
          : 1.0;
    const base = isDry ? 0.36 : isPhone ? 0.24 : 0.58;
    return Math.min(1.05, base * spaceScale);
  }

  public setAcousticSpace(space: AcousticSpaceId) {
    this.state.acousticSpace = space;
    if (!this.state.roomReverbOn) {
      this.state.roomReverbOn = true;
    }
    if (this.ctx && this.convolver) {
      this.convolver.buffer = this.realBank.getRoomImpulse(this.ctx, space);
      if (this.wetBus) {
        this.wetBus.gain.setTargetAtTime(this.computeTargetWetGain(), this.ctx.currentTime, 0.04);
      }
    }
    this.emit();
  }

  public setBinauralCrossfeed(enabled: boolean) {
    this.state.binauralCrossfeedOn = enabled;
    if (this.ctx) {
      const now = this.ctx.currentTime;
      if (this.crossfeedDirectGain) {
        this.crossfeedDirectGain.gain.setTargetAtTime(enabled ? 0.90 : 1.0, now, 0.04);
      }
      if (this.crossfeedBlendGain) {
        this.crossfeedBlendGain.gain.setTargetAtTime(enabled ? 0.22 : 0.0, now, 0.04);
      }
    }
    this.emit();
  }

  public setHumanizeAmount(amount: number) {
    this.state.humanizeAmount = Math.max(0, Math.min(100, Math.round(amount)));
    this.emit();
  }

  public setSurpetiVolume(vol: number) {
    this.state.surpetiVolume = Math.max(0, Math.min(1, vol));
    this.surpeti.setVolume(this.state.surpetiVolume);
    this.emit();
  }

  public toggleSurpeti() {
    const ctx = this.ensureContext();
    void this.lehra.preloadInstrument(ctx, 'harmonium').then(() => {
      if (this.state.surpetiOn) {
        this.surpeti.stop();
        this.state.surpetiOn = false;
      } else {
        this.surpeti.start(ctx, {
          pitch: this.state.pitch,
          fineTuneCents: this.getEffectiveFineCents(),
          tuning: this.state.tanpuraTuning,
          volume: this.state.surpetiVolume,
          destination: this.tanpuraBus ?? this.dryBus ?? ctx.destination,
        });
        this.state.surpetiOn = true;
      }
      this.emit();
    });
  }

  public setAudioProfile(profile: AudioRoomProfile) {
    this.state.audioProfile = profile;
    const isDry = profile === 'dry_earphones';
    const isPhone = profile === 'phone_speaker';
    this.state.roomReverbOn = !isDry;
    this.state.binauralCrossfeedOn = isDry;
    if (this.ctx) {
      const now = this.ctx.currentTime;
      if (this.wetBus) {
        this.wetBus.gain.setTargetAtTime(this.computeTargetWetGain(), now, 0.04);
      }
      if (this.profileLowShelf) {
        this.profileLowShelf.gain.setTargetAtTime(isDry ? 2.2 : isPhone ? -1.5 : 0.8, now, 0.04);
      }
      if (this.profileMidNotch) {
        this.profileMidNotch.frequency.setTargetAtTime(isPhone ? 2500 : 3800, now, 0.04);
        this.profileMidNotch.gain.setTargetAtTime(isDry ? -3.2 : isPhone ? 2.2 : 0.0, now, 0.04);
      }
      if (this.profileHighShelf) {
        this.profileHighShelf.gain.setTargetAtTime(isDry ? -2.4 : isPhone ? -1.0 : 0.6, now, 0.04);
      }
      if (this.crossfeedDirectGain) {
        this.crossfeedDirectGain.gain.setTargetAtTime(isDry ? 0.90 : 1.0, now, 0.04);
      }
      if (this.crossfeedBlendGain) {
        this.crossfeedBlendGain.gain.setTargetAtTime(isDry ? 0.22 : 0.0, now, 0.04);
      }
      if (this.masterCompressor) {
        this.masterCompressor.threshold.setValueAtTime(isDry ? -9.5 : isPhone ? -10 : -7.5, now);
        this.masterCompressor.ratio.setValueAtTime(isDry ? 2.0 : isPhone ? 2.2 : 2.5, now);
      }
      if (this.bayanSubHp) {
        this.bayanSubHp.frequency.setTargetAtTime(isPhone ? 68 : 28, now, 0.04);
      }
      if (this.bayanHarmonicWarmth) {
        this.bayanHarmonicWarmth.gain.setTargetAtTime(isPhone ? 5.2 : 0.0, now, 0.04);
      }
      if (this.bayanExciterGain) {
        this.bayanExciterGain.gain.setTargetAtTime(isPhone ? 0.48 : 0.0, now, 0.04);
      }
      if (this.bayanTrimGain) {
        this.bayanTrimGain.gain.setTargetAtTime(isPhone ? 0.82 : 1.0, now, 0.04);
      }
      if (this.bayanTruePan) {
        this.bayanTruePan.pan.setTargetAtTime(isPhone ? 0.0 : -0.08, now, 0.04);
      }
    }
    this.emit();
  }

  public setConcertRefHz(hz: 440 | 432) {
    this.state.concertRefHz = hz;
    const effCents = this.getEffectiveFineCents();
    this.tanpura.setRealTanpuraSamples(
      this.realBank.getTanpuraSamples(this.state.pitch, effCents)
    );
    this.tanpura.setPitch(this.state.pitch, effCents);
    this.surpeti.setPitch(this.state.pitch, effCents);
    if (this.ctx) {
      void this.realBank
        .preloadTanpuraForPitch(this.ctx, this.state.pitch, effCents)
        .then(() => {
          this.tanpura.setRealTanpuraSamples(
            this.realBank.getTanpuraSamples(this.state.pitch, this.getEffectiveFineCents()),
            true
          );
        });
    }
    this.emit();
  }

  public setHapticSamEnabled(enabled: boolean) {
    this.state.hapticSamEnabled = enabled;
    if (enabled && typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      try {
        navigator.vibrate(25);
      } catch {
        // Ignore on unsupported platforms
      }
    }
    this.emit();
  }

  private getEffectiveFineCents(): number {
    return this.state.fineTuneCents + (this.state.concertRefHz === 432 ? -32 : 0);
  }

  public setDayanVolume(vol: number) {
    this.state.dayanVolume = Math.max(0, Math.min(1.25, vol));
    this.emit();
  }

  public setBayanVolume(vol: number) {
    this.state.bayanVolume = Math.max(0, Math.min(1.25, vol));
    this.emit();
  }

  public setLehraVolume(vol: number) {
    this.state.lehraVolume = Math.max(0, Math.min(1.0, vol));
    this.emit();
  }

  public setRoomReverb(enabled: boolean) {
    this.state.roomReverbOn = enabled;
    if (this.wetBus && this.ctx) {
      this.wetBus.gain.setTargetAtTime(this.computeTargetWetGain(), this.ctx.currentTime, 0.04);
    }
    this.emit();
  }

  public updateSpeedTrainer(patch: Partial<SpeedTrainerConfig>) {
    this.state.speedTrainer = { ...this.state.speedTrainer, ...patch };
    this.emit();
  }

  public updateGapTrainer(patch: Partial<GapTrainerConfig>) {
    this.state.gapTrainer = { ...this.state.gapTrainer, ...patch };
    if (!this.state.gapTrainer.enabled) {
      this.state.inGapCycle = false;
    }
    this.emit();
  }

  public setPitch(pitch: PitchName, fineTuneCents?: number) {
    this.state.pitch = pitch;
    if (fineTuneCents !== undefined) {
      this.state.fineTuneCents = Math.max(-50, Math.min(50, Math.round(fineTuneCents)));
    }
    const effCents = this.getEffectiveFineCents();
    this.tanpura.setRealTanpuraSamples(
      this.realBank.getTanpuraSamples(this.state.pitch, effCents)
    );
    this.tanpura.setPitch(this.state.pitch, effCents);
    this.surpeti.setPitch(this.state.pitch, effCents);
    if (this.ctx) {
      void this.realBank
        .preloadTanpuraForPitch(this.ctx, this.state.pitch, effCents)
        .then(() => {
          this.tanpura.setRealTanpuraSamples(
            this.realBank.getTanpuraSamples(this.state.pitch, this.getEffectiveFineCents()),
            true
          );
        });
    }
    this.emit();
  }

  public setFineTuneCents(cents: number) {
    this.state.fineTuneCents = Math.max(-50, Math.min(50, Math.round(cents)));
    const eff = this.getEffectiveFineCents();
    this.tanpura.setFineTuneCents(eff);
    this.surpeti.setFineTuneCents(eff);
    this.emit();
  }

  public setTanpuraTuning(tuning: TanpuraTuning) {
    this.state.tanpuraTuning = tuning;
    this.tanpura.setTuning(tuning);
    this.surpeti.setTuning(tuning);
    this.emit();
  }

  public setTanpuraSpeed(speed: TanpuraSpeed) {
    this.state.tanpuraSpeed = speed;
    this.tanpura.setSpeed(speed);
    this.emit();
  }

  public setDualTanpuraEnabled(enabled: boolean) {
    this.state.dualTanpuraEnabled = enabled;
    this.tanpura.setDualEnabled(enabled);
    this.emit();
  }

  public setSwarmandalMode(mode: SwarmandalMode) {
    this.state.swarmandalMode = mode;
    if (mode !== 'off') {
      const ctx = this.ensureContext();
      void this.lehra.preloadInstrument(ctx, 'harp').then(() => {
        if (!this.state.isPlaying && this.state.swarmandalMode !== 'off') {
          this.strumSwarmandalNow();
        }
      });
    }
    this.emit();
  }

  public setSwarmandalVolume(vol: number) {
    this.state.swarmandalVolume = Math.max(0, Math.min(1, vol));
    this.emit();
  }

  public strumSwarmandalNow() {
    const ctx = this.ensureContext();
    if (!this.dryBus) return;
    void this.lehra.preloadInstrument(ctx, 'harp').then(() => {
      if (!this.ctx || !this.dryBus) return;
      this.swarmandal.triggerSwarmandalSweep(
        this.ctx,
        this.dryBus,
        this.ctx.currentTime + 0.02,
        this.state.lehraRaga,
        this.state.pitch,
        this.getEffectiveFineCents(),
        Math.max(0.35, this.state.swarmandalVolume)
      );
    });
  }

  public setManjeeraEnabled(enabled: boolean) {
    this.state.manjeeraEnabled = enabled;
    this.emit();
  }

  public setAutoPrakarCycleEvery(cycles: 0 | 4 | 8) {
    this.state.autoPrakarCycleEvery = cycles;
    this.emit();
  }

  public setTanpuraVolume(volume: number) {
    this.state.tanpuraVolume = volume;
    this.tanpura.setVolume(volume);
    this.emit();
  }

  public setLehraTimbre(timbre: LehraTimbre) {
    const ctx = this.ensureContext();
    if (timbre !== 'off') {
      this.lastActiveLehraTimbre = timbre;
    }
    if (timbre === 'off') {
      this.lehra.stopAllActive(ctx);
    } else if (!this.state.isPlaying) {
      // Audition a gentle tonic Sa note when picking a Lehra instrument while stopped
      void this.lehra.preloadForTimbre(ctx, timbre).then(() => {
        if (!this.state.isPlaying && this.lehraBus) {
          this.lehra.scheduleMatraNote(
            ctx,
            this.lehraBus,
            this.taal?.matras ?? 16,
            1,
            ctx.currentTime + 0.03,
            0.75,
            this.state.pitch,
            timbre,
            this.state.lehraRaga,
            this.state.lehraVolume,
            this.getEffectiveFineCents()
          );
        }
      });
    } else {
      void this.lehra.preloadForTimbre(ctx, timbre);
    }
    this.state.lehraTimbre = timbre;
    this.emit();
  }

  public setMetronomeBell(enabled: boolean) {
    this.state.metronomeBell = enabled;
    this.emit();
  }

  public toggleTanpura() {
    const ctx = this.ensureContext();
    const effCents = this.getEffectiveFineCents();
    void Promise.all([
      this.realBank.preloadAll(ctx),
      this.realBank.preloadTanpuraForPitch(ctx, this.state.pitch, effCents),
    ]).then(() => {
      if (this.convolver && this.ctx) {
        this.convolver.buffer = this.realBank.getRoomImpulse(this.ctx);
      }
      this.tanpura.setRealTanpuraSamples(
        this.realBank.getTanpuraSamples(this.state.pitch, this.getEffectiveFineCents())
      );
      if (this.state.tanpuraOn) {
        this.tanpura.stop();
        this.state.tanpuraOn = false;
      } else {
        this.tanpura.start(ctx, {
          pitch: this.state.pitch,
          fineTuneCents: this.getEffectiveFineCents(),
          tuning: this.state.tanpuraTuning,
          speed: this.state.tanpuraSpeed,
          dualEnabled: this.state.dualTanpuraEnabled,
          volume: this.state.tanpuraVolume,
          destination: this.tanpuraBus ?? this.dryBus ?? ctx.destination,
        });
        this.state.tanpuraOn = true;
      }
      this.emit();
    });
  }

  public togglePlay() {
    if (this.state.isPlaying) {
      this.stop();
    } else if (this.taal) {
      this.playTaalNow(this.taal, this.thekaOverrideCells, this.taal.name);
    }
  }

  public ensurePlaying() {
    if (!this.state.isPlaying && this.taal) {
      this.playTaalNow(this.taal, this.thekaOverrideCells, this.taal.name);
    }
  }

  private startInternal() {
    if (!this.taal || !this.ctx || this.state.isPlaying) return;
    this.state.isPlaying = true;
    this.state.avartanCount = 1;
    this.scheduledMatraIdx = 0;
    this.completedAvartansInRun = 0;
    this.remainingCountInBeats = this.state.countInEnabled ? 4 : 0;
    this.state.isCountingIn = this.remainingCountInBeats > 0;
    this.state.countInBeat = this.remainingCountInBeats;
    this.recentGridTimestamps = [];
    this.lastBayanOpenTime = -10;
    this.runStartedAtMs = Date.now();
    this.runMaxBpm = this.state.bpm;
    this.activeEnding = null;
    this.state.pendingEnding = null;
    this.queuedPrakar = null;
    this.state.pendingTransition = null;
    this.queuedFill = null;
    this.state.pendingFill = null;
    if (this.endingStopTimer !== null) {
      clearTimeout(this.endingStopTimer);
      this.endingStopTimer = null;
    }
    this.nextMatraTime = this.ctx.currentTime + 0.05;

    this.schedulerTimer = window.setInterval(() => this.schedulerTick(), 22);
    this.emit();
  }

  public stop() {
    const wasPlaying = this.state.isPlaying;
    const elapsedSec = Math.round((Date.now() - this.runStartedAtMs) / 1000);
    const playedCycles = this.state.avartanCount;
    const loggedTaalId = this.taal?.id ?? 'teentaal';
    const loggedTitle = this.state.activeLabel || this.taal?.name || 'Riyaaz';
    const loggedCompId = this.activeCompIdForLog;
    const maxBpm = Math.max(this.runMaxBpm, this.state.bpm);

    this.state.isPlaying = false;
    this.state.isCountingIn = false;
    this.state.inGapCycle = false;
    this.playGeneration += 1;
    this.state.countInBeat = 0;
    this.state.currentMatra = 0;
    this.state.currentSubBeat = 0;
    this.activeEnding = null;
    this.state.pendingEnding = null;
    this.queuedPrakar = null;
    this.state.pendingTransition = null;
    this.queuedFill = null;
    this.state.pendingFill = null;
    if (this.endingStopTimer !== null) {
      clearTimeout(this.endingStopTimer);
      this.endingStopTimer = null;
    }

    if (this.schedulerTimer !== null) {
      clearInterval(this.schedulerTimer);
      this.schedulerTimer = null;
    }
    this.lehra.stopAllActive(this.ctx ?? undefined);
    this.uiTimers.forEach((id) => clearTimeout(id));
    this.uiTimers = [];

    if (wasPlaying && elapsedSec >= 6) {
      void compositionRepo.logRiyaazSession({
        taalId: loggedTaalId,
        compositionId: loggedCompId,
        compositionTitle: loggedTitle,
        durationSec: elapsedSec,
        avartansPlayed: playedCycles,
        maxBpm,
      });
    }

    this.emit();
  }

  private schedulerTick() {
    if (!this.ctx || !this.state.isPlaying || !this.taal) return;
    const lookaheadSec = 0.13;

    while (this.nextMatraTime < this.ctx.currentTime + lookaheadSec) {
      if (this.state.mode === 'solo_sequence' && this.soloCellCursor === 0) {
        const nextSoloItem = this.soloQueue[this.soloQueueIdx];
        if (nextSoloItem?.taal && this.taal.id !== nextSoloItem.taal.id) {
          this.taal = nextSoloItem.taal;
        }
        if (
          nextSoloItem?.compId &&
          nextSoloItem.compId !== this.activeCompIdForLog &&
          typeof nextSoloItem.bpm === 'number' &&
          !this.state.speedTrainer.enabled
        ) {
          this.state.bpm = Math.max(12, Math.min(420, nextSoloItem.bpm));
          this.runMaxBpm = Math.max(this.runMaxBpm, this.state.bpm);
        }
        if (nextSoloItem?.compId) {
          this.activeCompIdForLog = nextSoloItem.compId;
        }
      }

      const effectiveSpeedScale =
        this.state.mode === 'section' ? this.state.sectionSpeedScale : 1;
      const matraDuration = 60 / (this.state.bpm * effectiveSpeedScale);

      // 1. Optional 4-Beat Spoken Count-In before Beat 1 (Sam)!
      if (this.remainingCountInBeats > 0 && this.dryBus) {
        const cueNum = this.remainingCountInBeats;
        this.padhant.triggerCountInCue(
          this.ctx,
          this.dryBus,
          this.nextMatraTime,
          cueNum
        );
        const dMs = Math.max(0, (this.nextMatraTime - this.ctx.currentTime) * 1000);
        const tid = window.setTimeout(() => {
          if (!this.state.isPlaying) return;
          this.state.isCountingIn = true;
          this.state.countInBeat = cueNum;
          this.state.currentMatra = 0;
          this.emit();
        }, dMs);
        this.uiTimers.push(tid);

        this.remainingCountInBeats -= 1;
        this.nextMatraTime += matraDuration;
        continue;
      }

      if (this.activeEnding?.stopScheduled) break;

      if (this.state.mode === 'solo_sequence') {
        const curSoloItem = this.soloQueue[this.soloQueueIdx];
        if (curSoloItem?.taal && this.taal.id !== curSoloItem.taal.id) {
          this.taal = curSoloItem.taal;
        }
      }

      const taalLen = this.taal.matras;
      let matraInTaal = (this.scheduledMatraIdx % taalLen) + 1;

      // Apply any queued "Switch Form on Sam" seamlessly at Beat 1!
      if (
        matraInTaal === 1 &&
        this.queuedPrakar &&
        this.state.mode === 'theka' &&
        !this.activeEnding
      ) {
        const nextForm = this.queuedPrakar;
        this.queuedPrakar = null;
        this.thekaOverrideCells = nextForm.cells;
        this.state.activeLabel = nextForm.label;
        this.state.layaLock = nextForm.lock;
        if (typeof nextForm.targetBpm === 'number') {
          const minB = nextForm.lock ? Math.max(12, nextForm.lock.min) : 12;
          const maxB = nextForm.lock ? Math.min(420, nextForm.lock.max) : 420;
          this.state.bpm = Math.max(minB, Math.min(maxB, Math.round(nextForm.targetBpm)));
        }
        this.state.pendingTransition = null;
      }

      let bolTokens: string[] = ['avagraha'];
      let activeSecId = this.state.activeSectionId;
      let activeLbl = this.state.activeLabel;
      let activeCompForUi = this.state.activeSetlistCompId;

      const avartan = Math.floor(this.scheduledMatraIdx / taalLen) + 1;

      const ending = this.activeEnding;
      const inActiveEndingNow =
        Boolean(ending) &&
        ending!.triggerStep !== null &&
        this.scheduledMatraIdx >= ending!.triggerStep;

      const fill = this.queuedFill;
      const inActiveFillNow =
        !inActiveEndingNow &&
        Boolean(fill) &&
        this.state.mode === 'theka' &&
        this.scheduledMatraIdx >= fill!.triggerStep;

      let capFillSnapshot: PendingFillState | null = null;
      if (fill && !inActiveEndingNow) {
        const capStepForFill = this.scheduledMatraIdx;
        capFillSnapshot = {
          active: true,
          label: fill.label,
          phase: capStepForFill >= fill.triggerStep ? 'playing' : 'queued',
          beatsUntilStart: Math.max(0, fill.triggerStep - capStepForFill),
          beatsRemaining: Math.max(
            0,
            fill.triggerStep + fill.cells.length - capStepForFill
          ),
        };
      }

      if (inActiveEndingNow && ending) {
        bolTokens = ending.cells[ending.cursor] ?? ['dha'];
        activeLbl = ending.label;
        const isFinalSamStroke = ending.cursor === ending.cells.length - 1;
        ending.cursor += 1;
        if (isFinalSamStroke) {
          ending.stopScheduled = true;
          const keepTanpuraOnFinish = ending.keepTanpura;
          const holdSec = Math.max(0.55, Math.min(1.6, matraDuration * 0.95));
          const stopDelayMs = Math.max(
            20,
            (this.nextMatraTime + holdSec - this.ctx.currentTime) * 1000
          );
          this.endingStopTimer = window.setTimeout(() => {
            const hadTanpura = this.state.tanpuraOn;
            this.stop();
            if (!keepTanpuraOnFinish && hadTanpura) {
              this.toggleTanpura();
            }
          }, stopDelayMs);
        }
      } else if (inActiveFillNow && fill) {
        bolTokens = fill.cells[fill.cursor] ?? ['dha'];
        activeLbl = fill.label;
        fill.cursor += 1;
        if (fill.cursor >= fill.cells.length) {
          this.queuedFill = null;
          capFillSnapshot = null;
        }
      } else if (this.state.mode === 'solo_sequence') {
        const item = this.soloQueue[this.soloQueueIdx];
        if (!item) break;
        if (item.taal && this.taal?.id !== item.taal.id) {
          this.taal = item.taal;
        }
        const itemTaalLen = item.taal?.matras ?? taalLen;
        bolTokens = item.cells[this.soloCellCursor] ?? ['avagraha'];
        matraInTaal = (this.soloCellCursor % itemTaalLen) + 1;
        activeSecId = item.sectionId;
        activeLbl = item.label;
        activeCompForUi = item.compId ?? this.state.activeSetlistCompId ?? null;

        this.soloCellCursor += 1;
        if (this.soloCellCursor >= item.cells.length) {
          this.soloCellCursor = 0;
          this.soloQueueIdx = (this.soloQueueIdx + 1) % this.soloQueue.length;
        }
      } else {
        let cells =
          this.state.mode === 'section' && this.sectionCells && this.sectionCells.length > 0
            ? this.sectionCells
            : this.thekaOverrideCells ?? this.taal.theka;

        // "Living Accompanist" Auto-Prakar Fill on every Nth cycle (filtered safely by active BPM!)
        if (
          this.state.mode === 'theka' &&
          this.state.autoPrakarCycleEvery > 0 &&
          avartan % this.state.autoPrakarCycleEvery === 0 &&
          !this.state.loopRange
        ) {
          const allForTaal = THEKA_PRAKARS.filter((p) => p.taalId === this.taal!.id);
          const layaMatched = allForTaal.filter((p) => {
            const meta = getPrakarLayaMeta(p, this.taal!);
            return (
              this.state.bpm >= meta.bpmRange.min - 15 &&
              this.state.bpm <= meta.bpmRange.max + 20
            );
          });
          const prakars = layaMatched.length > 1 ? layaMatched : allForTaal;
          if (prakars.length > 1) {
            const fillIdx =
              1 +
              (Math.floor(avartan / this.state.autoPrakarCycleEvery - 1) %
                (prakars.length - 1));
            cells = prakars[fillIdx].cells;
          } else if (prakars.length === 1) {
            cells = prakars[0].cells;
          }
        }

        if (cells.length === 0) break;

        // Support Beat-Range Looping (e.g. Loop Matras 5..8)!
        if (this.state.loopRange && cells.length >= this.state.loopRange.start) {
          const sIdx = Math.max(0, this.state.loopRange.start - 1);
          const eIdx = Math.min(cells.length - 1, this.state.loopRange.end - 1);
          const span = Math.max(1, eIdx - sIdx + 1);
          const cellIdx = sIdx + (this.scheduledMatraIdx % span);
          bolTokens = cells[cellIdx] ?? ['avagraha'];
          matraInTaal = (cellIdx % taalLen) + 1;
        } else {
          const cellIdx = this.scheduledMatraIdx % cells.length;
          bolTokens = cells[cellIdx] ?? ['avagraha'];
          matraInTaal = (cellIdx % taalLen) + 1;
        }
      }
      const playCyc = Math.max(1, this.state.gapTrainer.playAvartans);
      const muteCyc = Math.max(1, this.state.gapTrainer.muteAvartans);
      const spanCyc = playCyc + muteCyc;
      const isGapMuteNow =
        !inActiveEndingNow &&
        this.state.gapTrainer.enabled &&
        (avartan - 1) % spanCyc >= playCyc;

      if (
        matraInTaal === 1 &&
        this.scheduledMatraIdx > 0 &&
        this.state.speedTrainer.enabled &&
        !this.activeEnding
      ) {
        this.completedAvartansInRun += 1;
        const capBpm = Math.min(
          this.state.speedTrainer.targetBpm,
          this.state.layaLock ? this.state.layaLock.max : 420
        );
        if (
          this.completedAvartansInRun %
            Math.max(1, this.state.speedTrainer.everyAvartans) ===
            0 &&
          this.state.bpm < capBpm
        ) {
          this.state.bpm = Math.min(
            capBpm,
            this.state.bpm + this.state.speedTrainer.stepBpm
          );
          this.runMaxBpm = Math.max(this.runMaxBpm, this.state.bpm);
        }
      }

      const matraMap = getTaalMatraMap(this.taal);
      const meta = matraMap[matraInTaal - 1];
      const isKhaliVibhag = Boolean(
        meta && this.taal.vibhags[meta.vibhagIndex]?.marker.kind === 'khali'
      );

      // Store timestamp for Mic Laya Timing Coach!
      this.recentGridTimestamps.push(this.nextMatraTime);
      if (this.recentGridTimestamps.length > 24) {
        this.recentGridTimestamps.shift();
      }

      this.scheduleMatraAudio(
        this.nextMatraTime,
        matraDuration,
        matraInTaal,
        avartan,
        bolTokens,
        meta?.marker,
        isGapMuteNow,
        isKhaliVibhag
      );

      const capEnding = this.activeEnding;
      const capStepIdx = this.scheduledMatraIdx;
      const capPendingSnapshot: PendingEndingState | null =
        capEnding && capEnding.triggerStep !== null
          ? {
              active: true,
              label: capEnding.label,
              phase: capStepIdx >= capEnding.triggerStep ? 'playing_ending' : 'queued',
              beatsUntilStart: Math.max(0, capEnding.triggerStep - capStepIdx),
              beatsRemainingTotal: Math.max(
                0,
                capEnding.triggerStep + capEnding.cells.length - capStepIdx
              ),
              keepTanpura: capEnding.keepTanpura,
            }
          : null;

      // Sub-beat Karaoke UI highlights!
      const safeSubCount = Math.max(1, bolTokens.length);
      const subDurSec = matraDuration / safeSubCount;
      for (let sub = 0; sub < safeSubCount; sub++) {
        const subTime = this.nextMatraTime + sub * subDurSec;
        const delayMs = Math.max(0, (subTime - this.ctx.currentTime) * 1000);
        const capMatra = matraInTaal;
        const capSub = sub;
        const capAvartan = avartan;
        const capSecId = activeSecId;
        const capLbl = activeLbl;
        const capSetlistCompId =
          this.state.mode === 'solo_sequence' ? activeCompForUi : null;
        const capGap = isGapMuteNow;

        const tid = window.setTimeout(() => {
          if (!this.state.isPlaying) return;
          this.state.isCountingIn = false;
          this.state.countInBeat = 0;
          this.state.currentMatra = capMatra;
          this.state.currentSubBeat = capSub;
          this.state.avartanCount = capAvartan;
          this.state.activeSectionId = capSecId;
          this.state.activeSetlistCompId = capSetlistCompId;
          this.state.activeLabel = capLbl;
          this.state.inGapCycle = capGap;
          if (
            this.state.hapticSamEnabled &&
            capMatra === 1 &&
            capSub === 0 &&
            !capGap &&
            typeof navigator !== 'undefined' &&
            typeof navigator.vibrate === 'function'
          ) {
            try {
              navigator.vibrate(28);
            } catch {
              // Ignore
            }
          }
          if (this.activeEnding) {
            this.state.pendingEnding = capPendingSnapshot;
          }
          this.state.pendingFill = capFillSnapshot;
          this.emit();
        }, delayMs);
        this.uiTimers.push(tid);
      }

      // Trim expired timer refs periodically
      if (this.uiTimers.length > 80) {
        this.uiTimers = this.uiTimers.slice(-40);
      }

      this.nextMatraTime += matraDuration;
      this.scheduledMatraIdx += 1;
    }
  }

  private scheduleMatraAudio(
    startTime: number,
    matraDuration: number,
    matraOneBased: number,
    avartanOneBased: number,
    bolTokens: string[],
    marker?: AngMarker,
    isGapMuteNow = false,
    isKhaliVibhag = false
  ) {
    if (!this.ctx || !this.dryBus || !this.taal) return;

    // 1. Multi-Sampled 20-Raga Tempo-Adaptive Lehra (ALWAYS stays ON even during Gap Cycles!)
    if (this.state.lehraTimbre !== 'off' && this.state.lehraVolume > 0.01) {
      const effCents = this.getEffectiveFineCents();
      this.lehra.scheduleMatraNote(
        this.ctx,
        this.lehraBus ?? this.dryBus,
        this.taal.matras,
        matraOneBased,
        startTime,
        matraDuration,
        this.state.pitch,
        this.state.lehraTimbre,
        this.state.lehraRaga,
        this.state.lehraVolume,
        effCents,
        avartanOneBased,
        this.state.humanizeAmount / 100
      );
    }

    // 1b. Raga-Tuned Swarmandal Harp Glissando on Sam (every 1, 2, or 4 cycles)!
    if (
      marker?.kind === 'sam' &&
      this.state.swarmandalMode !== 'off' &&
      this.state.swarmandalVolume > 0.01
    ) {
      const cycleInterval =
        this.state.swarmandalMode === 'every_sam'
          ? 1
          : this.state.swarmandalMode === 'every_2'
            ? 2
            : 4;
      if ((avartanOneBased - 1) % cycleInterval === 0) {
        this.swarmandal.triggerSwarmandalSweep(
          this.ctx,
          this.swarmandalBus ?? this.dryBus,
          startTime,
          this.state.lehraRaga,
          this.state.pitch,
          this.getEffectiveFineCents(),
          this.state.swarmandalVolume
        );
      }
    }

    // 2. Sam Ghungroo Bell & Optional Bronze Manjeera Cymbals
    if (this.state.metronomeBell && marker && marker.kind === 'sam' && !isGapMuteNow) {
      this.triggerSamGhungroo(startTime);
    }
    if (this.state.manjeeraEnabled && !isGapMuteNow) {
      this.swarmandal.triggerManjeera(
        this.ctx,
        this.ensemblePercBus ?? this.dryBus,
        startTime,
        this.taal.id,
        matraOneBased,
        marker,
        0.52
      );
    }

    // 3. Independent Baithak Hand-Claps on Sam/Tali & Wave on Khali!
    if (marker && this.state.clapsEnabled && this.state.clapsVolume > 0.01 && !isGapMuteNow) {
      this.padhant.triggerAngClapOrWave(
        this.ctx,
        this.ensemblePercBus ?? this.dryBus,
        startTime,
        marker,
        this.state.clapsVolume
      );
    }

    //During a Mute-Cycle Gap Trainer silent cycle, mute Tabla & Padhant so the musician keeps laya!
    if (isGapMuteNow) return;

    // 4. Independent Sub-Beat Layers: Tabla Strokes AND/OR Sample-Accurate Spoken Padhant!
    const slots = computeMatraSubSlots(bolTokens, matraDuration);

    slots.forEach(({ rawToken: rawTok, offsetSec, durationSec: subDuration }, idx) => {
      const t = startTime + offsetSec;
      if (slots.length > 1 && idx > 0) {
        this.recentGridTimestamps.push(t);
      }

      // Authentic Hindustani *Theka Vazan* (Vibhag breathing contour):
      // - Sam: authoritative 1.15 weight
      // - Tali (Bhari vibhag head): 1.06
      // - Pre-Sam pickup beat (Amad / Mukhra lead-in): 1.03
      // - Khali vibhag beats: 0.88 airy *bandh* lightness
      // - Bhari inner beats: 0.98 buoyant pulse (with subtle 0.94 off-beat sub-slot pocket)
      const isSamHit = idx === 0 && marker?.kind === 'sam';
      const isPreSamPickup = matraOneBased === this.taal!.matras && idx === slots.length - 1;
      const rawAccent = isSamHit
        ? 1.15
        : idx === 0 && marker?.kind === 'tali'
          ? 1.06
          : isPreSamPickup
            ? 1.03
            : isKhaliVibhag
              ? idx === 0
                ? 0.89
                : 0.85
              : idx === 0
                ? 0.98
                : 0.94;
      const hNorm = this.state.humanizeAmount / 100;
      // Blend from Strict Metronome (0% = uniform pulse, Sam 1.04) -> Live Ustad (100% = full Vibhag vazan)
      const strictAccent = isSamHit ? 1.04 : 0.98;
      const accent = strictAccent + (rawAccent - strictAccent) * hNorm;

      // Subtle ±0..2.2 ms human micro-timing breath on non-Sam beats scaled by Humanize slider!
      const microGrooveSec =
        isSamHit || this.state.bpm >= 240 || hNorm <= 0.01
          ? 0
          : ((((matraOneBased * 3 + idx + avartanOneBased) % 5) - 2) * 0.0011 * hNorm);

      if (this.state.tablaEnabled) {
        this.triggerBolSequence(Math.max(startTime, t + microGrooveSec), subDuration, rawTok, accent, isSamHit);
      }

      // Clarity Guard at Ati-Drut (260–420 BPM): speak beat-head clearly instead of overlapping sub-syllables
      const allowPadhantHere = this.state.bpm < 260 || idx === 0;
      if (allowPadhantHere && this.state.padhantEnabled && this.state.padhantVolume > 0.01) {
        const speedAtten = this.state.bpm >= 260 ? 0.72 : 1.0;
        this.padhant.schedulePadhantBol(
          this.ctx!,
          this.padhantBus ?? this.dryBus!,
          t,
          Math.max(subDuration, 0.14),
          rawTok,
          this.state.padhantVoice,
          this.state.padhantVolume * accent * speedAtten,
          idx === 0 ? marker?.kind : undefined
        );
      }
    });
  }

  private triggerBolSequence(
    time: number,
    slotDuration: number,
    rawToken: string,
    accent: number,
    isSamHit = false
  ) {
    const events = resolveBolStrokeEvents(
      rawToken,
      slotDuration,
      this.state.dayanVolume * accent,
      this.state.bayanVolume * accent
    );
    // Tempo-aware Dayan-Bayan flam breathing scaled by Humanize slider (0% = crisp fixed, 100% = live ustad)
    const hNorm = this.state.humanizeAmount / 100;
    this.flamHumanCounter = (this.flamHumanCounter + 1) % 5;
    const flamJitter = [-0.0014, 0.0010, -0.0007, 0.0017, 0.0004][this.flamHumanCounter] * hNorm;
    for (const ev of events) {
      let dSec = ev.delaySec;
      if (dSec > 0 && dSec <= 0.006) {
        dSec = Math.max(0.0022, dSec + (isSamHit ? 0.0014 * hNorm : flamJitter));
      }
      this.fireStroke(ev.category, ev.chokeGroup, time + dSec, ev.gain);
    }
  }

  private fireStroke(
    category: SampleStrokeCategory,
    chokeGroup: 'dayan_open' | 'dayan_closed' | 'bayan_open' | 'bayan_closed',
    time: number,
    gainVal: number
  ) {
    if (!this.ctx || !this.dryBus || !this.convolver || gainVal <= 0.003) return;

    const isAtiDrut = this.state.bpm >= 240;
    const chokeTc = isAtiDrut ? 0.005 : 0.012;

    if (chokeGroup === 'dayan_closed' && this.activeOpenDayanGain) {
      try {
        this.activeOpenDayanGain.gain.cancelScheduledValues(time);
        this.activeOpenDayanGain.gain.setTargetAtTime(0.0001, time, chokeTc);
      } catch {
        // Ignore
      }
      this.activeOpenDayanGain = null;
    } else if (chokeGroup === 'bayan_closed' && this.activeOpenBayanGain) {
      try {
        this.activeOpenBayanGain.gain.cancelScheduledValues(time);
        this.activeOpenBayanGain.gain.setTargetAtTime(0.0001, time, isAtiDrut ? 0.006 : 0.015);
      } catch {
        // Ignore
      }
      this.activeOpenBayanGain = null;
    }

    const picked = this.realBank.selectStrokeSample(
      category,
      this.state.pitch,
      this.getEffectiveFineCents()
    );
    const src = this.ctx.createBufferSource();

    let rollVelocityMul = 1.0;
    if (picked) {
      src.buffer = picked.buffer;
      let detuneVal = picked.detuneCents;

      // Natural finger micro-humanization on consecutive fast closed rolls (TiRaKiTa / TeTe / Rela)
      if (chokeGroup === 'dayan_closed' || chokeGroup === 'bayan_closed') {
        const dtClosed = time - this.lastClosedStrokeTime;
        if (dtClosed > 0.015 && dtClosed < 0.24) {
          this.closedRollCounter = (this.closedRollCounter + 1) % 4;
          const handPattern = [1.04, 0.94, 0.98, 0.92][this.closedRollCounter];
          const microPitch = [-16, 14, -8, 18][this.closedRollCounter];
          rollVelocityMul = handPattern;
          detuneVal += microPitch;
        } else {
          this.closedRollCounter = 0;
        }
        this.lastClosedStrokeTime = time;
      }

      src.detune.setValueAtTime(detuneVal, time);

      // Post-Attack Phrase-Aware Bayan Meend / Gumak scaled by Humanize slider:
      // Preserves 100% natural un-warped leather attack for the first 28 ms, then slides wrist pressure!
      const hNorm = this.state.humanizeAmount / 100;
      if (chokeGroup === 'bayan_open' && this.state.bpm < 220 && hNorm >= 0.15) {
        const dt = time - this.lastBayanOpenTime;
        if (dt > 0.04 && dt < 0.68) {
          src.detune.setValueAtTime(detuneVal, time);
          src.detune.setValueAtTime(detuneVal - 16 * hNorm, time + 0.028);
          src.detune.linearRampToValueAtTime(detuneVal + 140 * hNorm, time + 0.165);
          src.detune.linearRampToValueAtTime(detuneVal, time + 0.44);
        }
        this.lastBayanOpenTime = time;
      } else if (chokeGroup === 'bayan_open') {
        this.lastBayanOpenTime = time;
      }
    } else {
      const fbMap: Record<SampleStrokeCategory, AcousticStrokeId> = {
        na: 'na',
        ta: 'na',
        tin: 'tin',
        tun: 'tun',
        ti: 'ti',
        ra: 'ra',
        tta: 'tta',
        ge: 'ge',
        ga: 'ge',
        ke: 'ke',
        kat: 'kat',
        ghungroo: 'na',
      };
      src.buffer = this.fallbackBank.getStrokeBuffer(
        this.ctx,
        fbMap[category],
        this.state.pitch,
        this.getEffectiveFineCents()
      );
    }

    const effectiveGain =
      (picked?.gainTrim ? gainVal * picked.gainTrim : gainVal) * rollVelocityMul;

    // 3-Tier Acoustic Multi-Velocity Timbre & Nonlinear Membrane Tension Response:
    // - Soft (*rakha* / Khali / filler, velNorm < 0.45): warm, rounded skin edge (4.2–6.2 kHz LPF)
    // - Medium (*theka*, 0.45..0.75): open natural skin response
    // - Accent (*Sam / Tali / Kat*, > 0.75): crisp *chanti/leather* presence bite + subtle +5c initial skin-tension snap!
    const velNorm = Math.max(0, Math.min(1, (effectiveGain - 0.34) / 0.62));
    if (
      picked &&
      velNorm > 0.78 &&
      (chokeGroup === 'dayan_open' || category === 'kat')
    ) {
      const snapCents = (velNorm - 0.78) * 24; // up to +5.3 cents transient skin-tension snap over 34 ms
      try {
        src.detune.setValueAtTime(picked.detuneCents + snapCents, time);
        src.detune.linearRampToValueAtTime(picked.detuneCents, time + 0.034);
      } catch {
        // Ignore if detune automation already scheduled
      }
    }

    const isClosedStroke =
      chokeGroup === 'dayan_closed' || chokeGroup === 'bayan_closed';
    const velFilter = this.ctx.createBiquadFilter();
    if (!isClosedStroke && velNorm < 0.48) {
      // Soft open *rakha* strokes warm up smoothly; closed strokes (Ta-Ka / Ti-Ra-Ki-Ta) stay crisp & dry!
      velFilter.type = 'lowpass';
      const cutoff =
        chokeGroup === 'bayan_open'
          ? 2800 + velNorm * 5200
          : 4100 + velNorm * 7800;
      velFilter.frequency.setValueAtTime(cutoff, time);
      velFilter.Q.setValueAtTime(0.65, time);
    } else if (velNorm > 0.72 || category === 'kat') {
      velFilter.type = 'peaking';
      const biteFreq =
        category === 'kat' || chokeGroup === 'bayan_closed'
          ? 1950
          : chokeGroup === 'dayan_closed'
            ? 2650
            : chokeGroup === 'bayan_open'
              ? 920
              : 2950;
      const boostDb =
        category === 'kat'
          ? 1.8 + Math.max(0, velNorm - 0.5) * 3.2
          : Math.max(0, velNorm - 0.72) * 7.8;
      velFilter.frequency.setValueAtTime(biteFreq, time);
      velFilter.Q.setValueAtTime(1.15, time);
      velFilter.gain.setValueAtTime(boostDb, time);
    } else {
      velFilter.type = 'lowpass';
      velFilter.frequency.setValueAtTime(15000, time);
      velFilter.Q.setValueAtTime(0.5, time);
    }

    const g = this.ctx.createGain();
    g.gain.setValueAtTime(Math.min(1.3, effectiveGain), time);

    // Ati-Drut Anti-Mud Tail Shaping (240–420 BPM): gently damp bass/open ring and closed tails before next fast hit
    if (isAtiDrut) {
      const beatSec = 60 / Math.max(240, this.state.bpm);
      if (chokeGroup === 'bayan_open' || chokeGroup === 'dayan_open') {
        const sustainEnd = time + Math.max(0.075, beatSec * 1.05);
        try {
          g.gain.setTargetAtTime(0.0001, sustainEnd, chokeGroup === 'bayan_open' ? 0.028 : 0.032);
        } catch {
          // Ignore
        }
      } else {
        const closedEnd = time + Math.max(0.032, beatSec * 0.24);
        try {
          g.gain.setTargetAtTime(0.0001, closedEnd, 0.012);
        } catch {
          // Ignore
        }
      }
    }

    if (chokeGroup === 'dayan_open') {
      this.activeOpenDayanGain = g;
    } else if (chokeGroup === 'bayan_open') {
      this.activeOpenBayanGain = g;
    }

    src.connect(velFilter);
    velFilter.connect(g);
    if (chokeGroup === 'bayan_closed' && this.bayanClosedBus) {
      g.connect(this.bayanClosedBus);
    } else if (chokeGroup === 'dayan_closed' && this.dayanClosedBus) {
      g.connect(this.dayanClosedBus);
    } else if (chokeGroup === 'bayan_open' && this.bayanPanner) {
      g.connect(this.bayanPanner);
    } else if (chokeGroup === 'dayan_open' && this.dayanPanner) {
      g.connect(this.dayanPanner);
    } else {
      g.connect(this.dryBus);
      g.connect(this.convolver);
    }
    src.start(time);
  }

  private triggerSamGhungroo(time: number) {
    if (!this.ctx || !this.dryBus) return;
    const ghungroo = this.realBank.selectStrokeSample('ghungroo', this.state.pitch);
    if (ghungroo) {
      const src = this.ctx.createBufferSource();
      src.buffer = ghungroo.buffer;
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.18, time);
      src.connect(g);
      g.connect(this.ensemblePercBus ?? this.dryBus);
      src.start(time);
    }
  }
}

export const riyaazEngine = new RiyaazAudioEngine();
