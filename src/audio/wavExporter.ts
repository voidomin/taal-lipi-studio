import { computeMatraSubSlots } from '../core/scripts/bolDictionary';
import { computeEndingTriggerStep } from '../core/taals/prakarsAndRepertoire';
import { getTaalMatraMap, TaalDefinition } from '../core/taals/taals';
import { TablaComposition } from '../db/schema';
import { resolveBolStrokeEvents, StrokeChokeGroup } from './bolStrokePlan';
import { LehraRagaId, LehraTimbre } from './lehraEngine';
import { PlaybackState, riyaazEngine } from './riyaazEngine';
import { SampleStrokeCategory } from './realSampleBank';
import { getFineTunedPitchHz } from './tanpuraDrone';

function audioBufferToWavBlob(buffer: AudioBuffer): Blob {
  const numChannels = Math.min(2, buffer.numberOfChannels);
  const sampleRate = buffer.sampleRate;
  const numFrames = buffer.length;
  const bytesPerSample = 2;
  const blockAlign = numChannels * bytesPerSample;
  const dataSize = numFrames * blockAlign;
  const arrayBuffer = new ArrayBuffer(44 + dataSize);
  const view = new DataView(arrayBuffer);

  const writeStr = (offset: number, str: string) => {
    for (let i = 0; i < str.length; i++) {
      view.setUint8(offset + i, str.charCodeAt(i));
    }
  };

  writeStr(0, 'RIFF');
  view.setUint32(4, 36 + dataSize, true);
  writeStr(8, 'WAVE');
  writeStr(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true); // PCM
  view.setUint16(22, numChannels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * blockAlign, true);
  view.setUint16(32, blockAlign, true);
  view.setUint16(34, 16, true);
  writeStr(36, 'data');
  view.setUint32(40, dataSize, true);

  const ch0 = buffer.getChannelData(0);
  const ch1 = numChannels > 1 ? buffer.getChannelData(1) : ch0;

  let offset = 44;
  for (let i = 0; i < numFrames; i++) {
    const s0 = Math.max(-1, Math.min(1, ch0[i]));
    view.setInt16(offset, s0 < 0 ? s0 * 0x8000 : s0 * 0x7fff, true);
    offset += 2;
    if (numChannels > 1) {
      const s1 = Math.max(-1, Math.min(1, ch1[i]));
      view.setInt16(offset, s1 < 0 ? s1 * 0x8000 : s1 * 0x7fff, true);
      offset += 2;
    }
  }

  return new Blob([arrayBuffer], { type: 'audio/wav' });
}

export interface WavRenderOptions {
  kind: 'lehra_backing' | 'bandish_solo';
  taal: TaalDefinition;
  state: PlaybackState;
  avartans?: number;
  composition?: TablaComposition | null;
  prakarCells?: string[][] | null;
  endingCells?: string[][] | null;
  includeTabla?: boolean;
}

/**
 * Offline Studio WAV Bounce Engine:
 * Renders a stereo loopable Lehra + Tanpura (+ optional Claps/Tabla) Riyaaz Track
 * OR a complete Bandish Solo (Theka -> Theme -> Paltas -> Tihai) in < 1 second!
 */
export async function renderStudioAudioToWav(
  opts: WavRenderOptions
): Promise<{ blob: Blob; filename: string }> {
  const liveCtx = riyaazEngine.getAudioContext();
  const { realBank, lehra: liveLehra, padhant, swarmandal, surpeti } = riyaazEngine.getEngineModules();

  const { taal, state } = opts;
  const effectiveFineCents = state.fineTuneCents + (state.concertRefHz === 432 ? -32 : 0);

  await Promise.all([
    realBank.preloadAll(liveCtx),
    realBank.preloadTanpuraForPitch(liveCtx, state.pitch, effectiveFineCents),
    liveLehra.preloadAll(liveCtx),
    padhant.preloadAll(liveCtx),
  ]);
  const lehra = liveLehra.createOfflineClone();
  const effectiveSpeedScale =
    opts.kind === 'bandish_solo' ? state.sectionSpeedScale : 1;
  const matraDur = 60 / Math.max(12, Math.min(420, state.bpm * effectiveSpeedScale));
  const matraMap = getTaalMatraMap(taal);

  // Build flat sequence of cells to render
  const cellsToRender: string[][] = [];
  if (opts.kind === 'bandish_solo' && opts.composition) {
    const comp = opts.composition;
    cellsToRender.push(...taal.theka.map((c) => [...c]));
    for (const sec of comp.sections) {
      const sCells = sec.cells.map((c) => [...c]);
      if (
        sec.role === 'tihai' &&
        sCells.length > taal.matras &&
        sCells.length % taal.matras === 1
      ) {
        // Hold tail of final Sam!
        cellsToRender.push(...sCells);
      } else {
        cellsToRender.push(...sCells);
      }
    }
  } else {
    const cycles = Math.max(1, opts.avartans ?? 4);
    const fullPattern =
      opts.prakarCells && opts.prakarCells.length > 0 ? opts.prakarCells : taal.theka;
    const basePattern =
      state.loopRange &&
      state.loopRange.start >= 1 &&
      state.loopRange.end >= state.loopRange.start
        ? fullPattern.slice(state.loopRange.start - 1, state.loopRange.end)
        : fullPattern;
    const activeSlice = basePattern.length > 0 ? basePattern : fullPattern;
    for (let c = 0; c < cycles; c++) {
      cellsToRender.push(...activeSlice.map((cell) => [...cell]));
    }
    if (opts.endingCells && opts.endingCells.length > 0) {
      const { waitBeats } = computeEndingTriggerStep(
        cellsToRender.length,
        taal.matras,
        opts.endingCells.length
      );
      for (let w = 0; w < waitBeats; w++) {
        cellsToRender.push([...(basePattern[w % basePattern.length] ?? ['avagraha'])]);
      }
      cellsToRender.push(...opts.endingCells.map((cell) => [...cell]));
    }
  }

  const tailSec =
    opts.kind === 'bandish_solo' || (opts.endingCells && opts.endingCells.length > 0)
      ? 1.6
      : 0.25;
  const totalSec = Math.min(180, cellsToRender.length * matraDur + tailSec);
  const sr = 44100;
  const offline = new OfflineAudioContext(2, Math.ceil(totalSec * sr), sr);

  const compNode = offline.createDynamicsCompressor();
  compNode.threshold.value = -6;
  compNode.knee.value = 12;
  compNode.ratio.value = 3;
  compNode.connect(offline.destination);

  const centerBus = offline.createGain();
  centerBus.gain.value = 0.92;
  centerBus.connect(compNode);

  // Room reverb send when roomReverbOn is active (matches live calibrated wet balance across all 3 spaces!)
  const wetSend = offline.createGain();
  wetSend.gain.value = state.roomReverbOn
    ? state.acousticSpace === 'darbar_hall'
      ? 0.72
      : state.acousticSpace === 'practice_room'
        ? 0.32
        : 0.48
    : 0.0;
  if (state.roomReverbOn) {
    const conv = offline.createConvolver();
    conv.buffer = realBank.getRoomImpulse(
      offline as unknown as AudioContext,
      state.acousticSpace
    );
    const revHp = offline.createBiquadFilter();
    revHp.type = 'highpass';
    revHp.frequency.value = 185;
    wetSend.connect(conv);
    conv.connect(revHp);
    revHp.connect(compNode);
  }

  // High-pass Padhant bus for clean spoken bols in WAV export
  const padhantBus = offline.createGain();
  const padhantHp = offline.createBiquadFilter();
  padhantHp.type = 'highpass';
  padhantHp.frequency.value = 160;
  padhantBus.connect(padhantHp);
  padhantHp.connect(centerBus);

  // Subtle ensemble room buses matching live engine (Swarmandal 0.24, Claps/Manjeera/Ghungroo 0.16)
  const swarmandalBus = offline.createGain();
  swarmandalBus.connect(centerBus);
  const ensemblePercBus = offline.createGain();
  ensemblePercBus.connect(centerBus);
  if (state.roomReverbOn) {
    const swRev = offline.createGain();
    swRev.gain.value = 0.24;
    swarmandalBus.connect(swRev);
    swRev.connect(wetSend);

    const epRev = offline.createGain();
    epRev.gain.value = 0.16;
    ensemblePercBus.connect(epRev);
    epRev.connect(wetSend);
  }

  const effectiveLehraTimbre: LehraTimbre =
    opts.kind === 'lehra_backing' && state.lehraTimbre === 'off'
      ? 'harmonium'
      : state.lehraTimbre;
  const effectiveLehraRaga: LehraRagaId = state.lehraRaga;
  const includeTabla = opts.includeTabla ?? opts.kind === 'bandish_solo';

  const lehraPanner = offline.createStereoPanner();
  lehraPanner.pan.value = -0.3;
  const lehraLp = offline.createBiquadFilter();
  lehraLp.type = 'lowpass';
  lehraLp.frequency.value = 7200;
  lehraLp.connect(lehraPanner);
  lehraPanner.connect(compNode);

  // 1. Continuous Tanpura Drone (Single or Dual Jodi Stereo) across totalSec
  const tanpuraSample = realBank.getTanpuraBuffer(
    state.tanpuraTuning,
    state.pitch,
    effectiveFineCents
  );
  if (tanpuraSample && state.tanpuraOn && state.tanpuraVolume > 0.01) {
    const scheduleTanpuraLayer = (panPos: number, startOffsetSec: number, shimmerCents: number, trim: number) => {
      const tanPanner = offline.createStereoPanner();
      tanPanner.pan.value = panPos;
      const tanGain = offline.createGain();
      tanGain.gain.value = state.tanpuraVolume * 0.85 * trim * tanpuraSample.gainTrim;
      tanGain.connect(tanPanner);
      tanPanner.connect(compNode);

      let rate =
        getFineTunedPitchHz(state.pitch, effectiveFineCents + shimmerCents) /
        tanpuraSample.naturalHz;
      if (rate < 0.7) rate *= 2;
      if (rate > 1.42) rate *= 0.5;
      const grainDur = tanpuraSample.buffer.duration / rate;
      const overlap = state.tanpuraSpeed === 'slow' ? 0.86 : state.tanpuraSpeed === 'fast' ? 0.56 : 0.72;
      const stepDur = Math.max(1.4, grainDur * overlap);
      const epLen = 32;
      const epIn = new Float32Array(epLen);
      const epOut = new Float32Array(epLen);
      for (let i = 0; i < epLen; i++) {
        epIn[i] = Math.max(0.0001, Math.sin((i / (epLen - 1)) * Math.PI * 0.5));
        epOut[i] = Math.max(0.0001, Math.cos((i / (epLen - 1)) * Math.PI * 0.5));
      }

      for (let t = startOffsetSec; t < totalSec; t += stepDur) {
        const src = offline.createBufferSource();
        src.buffer = tanpuraSample.buffer;
        src.playbackRate.setValueAtTime(rate, t);
        const g = offline.createGain();
        const fade = Math.min(1.0, grainDur * 0.22);
        if (t === 0) {
          g.gain.setValueAtTime(0.85, t);
          g.gain.linearRampToValueAtTime(1.0, t + fade);
        } else {
          g.gain.setValueCurveAtTime(epIn, t, fade);
        }
        const outStart = t + Math.max(fade, grainDur - fade);
        g.gain.setValueAtTime(1.0, outStart);
        g.gain.setValueCurveAtTime(epOut, outStart, fade);
        src.connect(g);
        g.connect(tanGain);
        src.start(t);
      }
    };

    scheduleTanpuraLayer(state.dualTanpuraEnabled ? 0.34 : 0.26, 0, 0, state.dualTanpuraEnabled ? 0.78 : 1.0);
    if (state.dualTanpuraEnabled) {
      scheduleTanpuraLayer(-0.30, 1.85, 1.8, 0.68);
    }
  }

  // 1b. Optional Sur-Peti (Shruti Box) Continuous Reed Drone
  if (state.surpetiOn && state.surpetiVolume > 0.01) {
    surpeti.renderOffline(
      offline,
      compNode,
      totalSec,
      state.pitch,
      effectiveFineCents,
      state.tanpuraTuning,
      state.surpetiVolume
    );
  }

  let activeOpenDayanGain: GainNode | null = null;
  let activeOpenBayanGain: GainNode | null = null;
  const isAtiDrut = state.bpm * effectiveSpeedScale >= 240;
  const chokeTc = isAtiDrut ? 0.005 : 0.012;

  const fireOfflineTabla = (
    cat: SampleStrokeCategory,
    chokeGroup: StrokeChokeGroup,
    time: number,
    gainVal: number,
    panVal: number
  ) => {
    if (chokeGroup === 'dayan_closed' && activeOpenDayanGain) {
      try {
        activeOpenDayanGain.gain.setTargetAtTime(0.0001, time, chokeTc);
      } catch {
        // Ignore
      }
      activeOpenDayanGain = null;
    } else if (chokeGroup === 'bayan_closed' && activeOpenBayanGain) {
      try {
        activeOpenBayanGain.gain.setTargetAtTime(0.0001, time, isAtiDrut ? 0.006 : 0.015);
      } catch {
        // Ignore
      }
      activeOpenBayanGain = null;
    }

    const picked = realBank.selectStrokeSample(cat, state.pitch, effectiveFineCents);
    if (!picked) return;
    const src = offline.createBufferSource();
    src.buffer = picked.buffer;
    src.detune.setValueAtTime(picked.detuneCents, time);

    const effGain = picked.gainTrim ? gainVal * picked.gainTrim : gainVal;
    const g = offline.createGain();
    g.gain.setValueAtTime(Math.min(1.3, effGain), time);

    if (chokeGroup === 'dayan_open') {
      activeOpenDayanGain = g;
    } else if (chokeGroup === 'bayan_open') {
      activeOpenBayanGain = g;
    }

    const p = offline.createStereoPanner();
    p.pan.value = panVal;
    src.connect(g);
    g.connect(p);
    p.connect(compNode);
    if (state.roomReverbOn) {
      const isClosed = chokeGroup === 'dayan_closed' || chokeGroup === 'bayan_closed';
      if (isClosed) {
        const closedSend = offline.createGain();
        closedSend.gain.value = 0.12;
        p.connect(closedSend);
        closedSend.connect(wetSend);
      } else {
        p.connect(wetSend);
      }
    }
    src.start(time);
  };

  // 2. Schedule every matra across the sequence
  cellsToRender.forEach((bolTokens, idx) => {
    const tStart = idx * matraDur;
    const matraOneBased = (idx % taal.matras) + 1;
    const avartanOneBased = Math.floor(idx / taal.matras) + 1;
    const meta = matraMap[matraOneBased - 1];

    if (effectiveLehraTimbre !== 'off') {
      lehra.scheduleMatraNote(
        offline as unknown as AudioContext,
        lehraLp,
        taal.matras,
        matraOneBased,
        tStart,
        matraDur,
        state.pitch,
        effectiveLehraTimbre,
        effectiveLehraRaga,
        Math.max(0.45, state.lehraVolume),
        effectiveFineCents,
        avartanOneBased,
        state.humanizeAmount / 100
      );
    }

    if (
      meta?.marker?.kind === 'sam' &&
      state.swarmandalMode !== 'off' &&
      state.swarmandalVolume > 0.01
    ) {
      const cycleInterval =
        state.swarmandalMode === 'every_sam'
          ? 1
          : state.swarmandalMode === 'every_2'
            ? 2
            : 4;
      if ((avartanOneBased - 1) % cycleInterval === 0) {
        swarmandal.triggerSwarmandalSweep(
          offline as unknown as AudioContext,
          swarmandalBus,
          tStart,
          effectiveLehraRaga,
          state.pitch,
          effectiveFineCents,
          state.swarmandalVolume
        );
      }
    }

    if (meta?.marker?.kind === 'sam' && state.metronomeBell) {
      fireOfflineTabla('ghungroo', 'dayan_open', tStart, 0.18, 0);
    }

    if (state.manjeeraEnabled) {
      swarmandal.triggerManjeera(
        offline as unknown as AudioContext,
        ensemblePercBus,
        tStart,
        taal.id,
        matraOneBased,
        meta?.marker,
        0.52
      );
    }

    if (meta?.marker && state.clapsEnabled) {
      padhant.triggerAngClapOrWave(
        offline as unknown as AudioContext,
        ensemblePercBus,
        tStart,
        meta.marker,
        state.clapsVolume
      );
    }

    if (state.padhantEnabled && state.padhantVolume > 0.01) {
      const slots = computeMatraSubSlots(bolTokens, matraDur);
      slots.forEach(({ rawToken, offsetSec, durationSec: subDur }, sIdx) => {
        padhant.schedulePadhantBol(
          offline as unknown as AudioContext,
          padhantBus,
          tStart + offsetSec,
          subDur,
          rawToken,
          state.padhantVoice,
          state.padhantVolume * 0.85,
          sIdx === 0 ? meta?.marker?.kind : undefined
        );
      });
    }

    if (includeTabla) {
      const isKhaliVibhag = Boolean(
        meta && taal.vibhags[meta.vibhagIndex]?.marker.kind === 'khali'
      );
      const hNorm = state.humanizeAmount / 100;
      const slots = computeMatraSubSlots(bolTokens, matraDur);
      slots.forEach(({ rawToken: rawTok, offsetSec, durationSec: subDur }, sIdx) => {
        const subT = tStart + offsetSec;
        const isSamHit = sIdx === 0 && meta?.marker?.kind === 'sam';
        const isPreSamPickup = matraOneBased === taal.matras && sIdx === slots.length - 1;
        const rawAccent = isSamHit
          ? 1.15
          : sIdx === 0 && meta?.marker?.kind === 'tali'
            ? 1.06
            : isPreSamPickup
              ? 1.03
              : isKhaliVibhag
                ? sIdx === 0
                  ? 0.89
                  : 0.85
                : sIdx === 0
                  ? 0.98
                  : 0.94;
        const strictAccent = isSamHit ? 1.04 : 0.98;
        const accent = strictAccent + (rawAccent - strictAccent) * hNorm;

        const dVol = state.dayanVolume * accent;
        const bVol = state.bayanVolume * accent;
        const events = resolveBolStrokeEvents(rawTok, subDur, dVol, bVol);
        for (const ev of events) {
          const isBayan = ev.chokeGroup === 'bayan_open' || ev.chokeGroup === 'bayan_closed';
          fireOfflineTabla(
            ev.category,
            ev.chokeGroup,
            subT + ev.delaySec,
            ev.gain,
            isBayan ? -0.08 : 0.08
          );
        }
      });
    }
  });

  const rendered = await offline.startRendering();
  const blob = audioBufferToWavBlob(rendered);
  const safeName = (
    opts.kind === 'bandish_solo' && opts.composition
      ? opts.composition.title
      : `${taal.name}-${effectiveLehraRaga}-lehra`
  )
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

  return {
    blob,
    filename: `${safeName}-${state.pitch.replace('#', 'sharp')}-${state.bpm}bpm.wav`,
  };
}
