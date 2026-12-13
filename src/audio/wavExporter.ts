import { ALIAS_TO_BOL_ID, computeMatraSubSlots } from '../core/scripts/bolDictionary';
import { computeEndingTriggerStep } from '../core/taals/prakarsAndRepertoire';
import { getTaalMatraMap, TaalDefinition } from '../core/taals/taals';
import { TablaComposition } from '../db/schema';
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
  const { realBank, lehra, padhant } = riyaazEngine.getEngineModules();

  await Promise.all([
    realBank.preloadAll(liveCtx),
    lehra.preloadAll(liveCtx),
    padhant.preloadAll(liveCtx),
  ]);

  const { taal, state } = opts;
  const matraDur = 60 / state.bpm;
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
    const basePattern = opts.prakarCells && opts.prakarCells.length > 0 ? opts.prakarCells : taal.theka;
    for (let c = 0; c < cycles; c++) {
      cellsToRender.push(...basePattern.map((cell) => [...cell]));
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
  const totalSec = cellsToRender.length * matraDur + tailSec;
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

  const lehraPanner = offline.createStereoPanner();
  lehraPanner.pan.value = -0.3;
  const lehraLp = offline.createBiquadFilter();
  lehraLp.type = 'lowpass';
  lehraLp.frequency.value = 3400;
  lehraLp.connect(lehraPanner);
  lehraPanner.connect(compNode);

  const effectiveFineCents = state.fineTuneCents + (state.concertRefHz === 432 ? -32 : 0);

  // 1. Continuous Tanpura Drone across totalSec (panned +0.32 right)
  const tanpuraSample = realBank.getTanpuraBuffer(state.tanpuraTuning);
  if (tanpuraSample && state.tanpuraVolume > 0.01) {
    const tanPanner = offline.createStereoPanner();
    tanPanner.pan.value = 0.32;
    const tanGain = offline.createGain();
    tanGain.gain.value = state.tanpuraVolume * 0.85;
    tanGain.connect(tanPanner);
    tanPanner.connect(compNode);

    let rate =
      getFineTunedPitchHz(state.pitch, effectiveFineCents) /
      tanpuraSample.naturalHz;
    if (rate < 0.7) rate *= 2;
    if (rate > 1.42) rate *= 0.5;
    const grainDur = tanpuraSample.buffer.duration / rate;
    const stepDur = Math.max(1.8, grainDur * 0.72);

    for (let t = 0; t < totalSec; t += stepDur) {
      const src = offline.createBufferSource();
      src.buffer = tanpuraSample.buffer;
      src.playbackRate.setValueAtTime(rate, t);
      const g = offline.createGain();
      const fade = Math.min(1.0, grainDur * 0.22);
      g.gain.setValueAtTime(t === 0 ? 0.85 : 0.001, t);
      g.gain.linearRampToValueAtTime(1.0, t + fade);
      g.gain.setValueAtTime(1.0, t + Math.max(fade, grainDur - fade));
      g.gain.linearRampToValueAtTime(0.001, t + grainDur);
      src.connect(g);
      g.connect(tanGain);
      src.start(t);
    }
  }

  const effectiveLehraTimbre: LehraTimbre =
    opts.kind === 'lehra_backing' && state.lehraTimbre === 'off'
      ? 'harmonium'
      : state.lehraTimbre;
  const effectiveLehraRaga: LehraRagaId = state.lehraRaga;
  const includeTabla = opts.includeTabla ?? opts.kind === 'bandish_solo';

  const fireOfflineTabla = (
    cat: SampleStrokeCategory,
    time: number,
    gainVal: number,
    panVal: number
  ) => {
    const picked = realBank.selectStrokeSample(cat, state.pitch, effectiveFineCents);
    if (!picked) return;
    const src = offline.createBufferSource();
    src.buffer = picked.buffer;
    src.detune.setValueAtTime(picked.detuneCents, time);
    const g = offline.createGain();
    g.gain.setValueAtTime(gainVal, time);
    const p = offline.createStereoPanner();
    p.pan.value = panVal;
    src.connect(g);
    g.connect(p);
    p.connect(compNode);
    src.start(time);
  };

  // 2. Schedule every matra across the sequence
  cellsToRender.forEach((bolTokens, idx) => {
    const tStart = idx * matraDur;
    const matraOneBased = (idx % taal.matras) + 1;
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
        effectiveFineCents
      );
    }

    if (meta?.marker?.kind === 'sam' && state.metronomeBell) {
      fireOfflineTabla('ghungroo', tStart, 0.25, 0);
    }

    if (meta?.marker && state.clapsEnabled) {
      padhant.triggerAngClapOrWave(
        offline as unknown as AudioContext,
        centerBus,
        tStart,
        meta.marker,
        state.clapsVolume
      );
    }

    if (includeTabla) {
      const slots = computeMatraSubSlots(bolTokens, matraDur);
      slots.forEach(({ rawToken: rawTok, offsetSec, durationSec: subDur }) => {
        const subT = tStart + offsetSec;
        const id =
          ALIAS_TO_BOL_ID[rawTok] ??
          ALIAS_TO_BOL_ID[rawTok.toLowerCase()] ??
          rawTok.toLowerCase();
        if (!id || id === 'avagraha') return;

        const dVol = state.dayanVolume * 0.92;
        const bVol = state.bayanVolume * 0.94;

        if (id === 'dha' || id === 'dhin' || id === 'dhi') {
          fireOfflineTabla('ge', subT, bVol, -0.08);
          fireOfflineTabla(id === 'dha' ? 'na' : 'tin', subT + 0.004, dVol, 0.08);
        } else if (id === 'tirakita') {
          const st = subDur / 4;
          fireOfflineTabla('ti', subT, dVol * 0.84, 0.08);
          fireOfflineTabla('ra', subT + st, dVol * 0.8, 0.08);
          fireOfflineTabla('ke', subT + st * 2, bVol * 0.82, -0.08);
          fireOfflineTabla('tta', subT + st * 3, dVol * 0.88, 0.08);
        } else if (id === 'tirakitataka') {
          const st = subDur / 6;
          fireOfflineTabla('ti', subT, dVol * 0.8, 0.08);
          fireOfflineTabla('ra', subT + st, dVol * 0.74, 0.08);
          fireOfflineTabla('ke', subT + st * 2, bVol * 0.72, -0.08);
          fireOfflineTabla('tta', subT + st * 3, dVol * 0.82, 0.08);
          fireOfflineTabla('tta', subT + st * 4, dVol * 0.78, 0.08);
          fireOfflineTabla('ke', subT + st * 5, bVol * 0.74, -0.08);
        } else if (id === 'traka') {
          const flamDelay = Math.min(0.032, subDur * 0.16);
          fireOfflineTabla('tta', subT, dVol * 0.88, 0.08);
          fireOfflineTabla('ra', subT + flamDelay, dVol * 0.78, 0.08);
          fireOfflineTabla('ke', subT + subDur * 0.5, bVol * 0.84, -0.08);
        } else if (id === 'dhitita') {
          const st = subDur / 3;
          fireOfflineTabla('ge', subT, bVol * 0.94, -0.08);
          fireOfflineTabla('tin', subT + 0.004, dVol * 0.9, 0.08);
          fireOfflineTabla('ti', subT + st, dVol * 0.8, 0.08);
          fireOfflineTabla('tta', subT + st * 2, dVol * 0.82, 0.08);
        } else if (id === 'titita') {
          const st = subDur / 3;
          fireOfflineTabla('tin', subT, dVol * 0.9, 0.08);
          fireOfflineTabla('ti', subT + st, dVol * 0.8, 0.08);
          fireOfflineTabla('tta', subT + st * 2, dVol * 0.82, 0.08);
        } else if (id === 'nadha') {
          fireOfflineTabla('na', subT, dVol * 0.9, 0.08);
          fireOfflineTabla('ge', subT + subDur * 0.5, bVol * 0.94, -0.08);
          fireOfflineTabla('na', subT + subDur * 0.5 + 0.004, dVol * 0.92, 0.08);
        } else if (id === 'nata') {
          fireOfflineTabla('na', subT, dVol * 0.88, 0.08);
          fireOfflineTabla('ta', subT + subDur * 0.5, dVol * 0.92, 0.08);
        } else if (id === 'diradira') {
          const st = subDur / 4;
          fireOfflineTabla('ti', subT, dVol * 0.82, 0.08);
          fireOfflineTabla('ra', subT + st, dVol * 0.74, 0.08);
          fireOfflineTabla('ti', subT + st * 2, dVol * 0.8, 0.08);
          fireOfflineTabla('ra', subT + st * 3, dVol * 0.74, 0.08);
        } else if (id === 'gidataga') {
          const st = subDur / 4;
          fireOfflineTabla('ge', subT, bVol * 0.88, -0.08);
          fireOfflineTabla('tta', subT + st, dVol * 0.78, 0.08);
          fireOfflineTabla('ti', subT + st * 2, dVol * 0.76, 0.08);
          fireOfflineTabla('ga', subT + st * 3, bVol * 0.84, -0.08);
        } else if (id === 'kitataka') {
          const st = subDur / 4;
          fireOfflineTabla('ke', subT, bVol * 0.74, -0.08);
          fireOfflineTabla('tta', subT + st, dVol * 0.8, 0.08);
          fireOfflineTabla('ti', subT + st * 2, dVol * 0.76, 0.08);
          fireOfflineTabla('ke', subT + st * 3, bVol * 0.72, -0.08);
        } else if (id === 'gadigana') {
          const st = subDur / 4;
          fireOfflineTabla('ga', subT, bVol * 0.86, -0.08);
          fireOfflineTabla('tin', subT + st, dVol * 0.84, 0.08);
          fireOfflineTabla('ge', subT + st * 2, bVol * 0.84, -0.08);
          fireOfflineTabla('na', subT + st * 3, dVol * 0.9, 0.08);
        } else if (id === 'katikana') {
          const st = subDur / 4;
          fireOfflineTabla('ke', subT, bVol * 0.76, -0.08);
          fireOfflineTabla('ti', subT + st, dVol * 0.78, 0.08);
          fireOfflineTabla('ke', subT + st * 2, bVol * 0.74, -0.08);
          fireOfflineTabla('na', subT + st * 3, dVol * 0.88, 0.08);
        } else if (id === 'dhage') {
          fireOfflineTabla('ge', subT, bVol * 0.9, -0.08);
          fireOfflineTabla('na', subT + 0.004, dVol * 0.88, 0.08);
          fireOfflineTabla('ge', subT + subDur * 0.5, bVol * 0.84, -0.08);
        } else if (id === 'dhati') {
          fireOfflineTabla('ge', subT, bVol * 0.9, -0.08);
          fireOfflineTabla('na', subT + 0.004, dVol * 0.88, 0.08);
          fireOfflineTabla('ti', subT + subDur * 0.5, dVol * 0.82, 0.08);
        } else if (id === 'tati') {
          fireOfflineTabla('ta', subT, dVol * 0.9, 0.08);
          fireOfflineTabla('ti', subT + subDur * 0.5, dVol * 0.82, 0.08);
        } else if (id === 'tage') {
          fireOfflineTabla('ta', subT, dVol * 0.9, 0.08);
          fireOfflineTabla('ge', subT + subDur * 0.5, bVol * 0.88, -0.08);
        } else if (id === 'dhinna') {
          fireOfflineTabla('ge', subT, bVol * 0.92, -0.08);
          fireOfflineTabla('tin', subT + 0.004, dVol * 0.88, 0.08);
          fireOfflineTabla('na', subT + subDur * 0.5, dVol * 0.86, 0.08);
        } else if (id === 'tinna') {
          fireOfflineTabla('tin', subT, dVol * 0.9, 0.08);
          fireOfflineTabla('na', subT + subDur * 0.5, dVol * 0.86, 0.08);
        } else if (id === 'gena' || id === 'gina') {
          fireOfflineTabla('ge', subT, bVol * 0.9, -0.08);
          fireOfflineTabla('na', subT + subDur * 0.5, dVol * 0.88, 0.08);
        } else if (id === 'kena' || id === 'kina') {
          fireOfflineTabla('ke', subT, bVol * 0.78, -0.08);
          fireOfflineTabla('na', subT + subDur * 0.5, dVol * 0.88, 0.08);
        } else if (id === 'taka') {
          fireOfflineTabla('tta', subT, dVol * 0.82, 0.08);
          fireOfflineTabla('ke', subT + subDur * 0.5, bVol * 0.74, -0.08);
        } else if (id === 'tete' || id === 'tita') {
          fireOfflineTabla('ti', subT, dVol * 0.85, 0.08);
          fireOfflineTabla('tta', subT + subDur * 0.5, dVol * 0.84, 0.08);
        } else if (id === 'na' || id === 'ta') {
          fireOfflineTabla(id, subT, dVol, 0.08);
        } else if (id === 'tin' || id === 'din' || id === 'di') {
          fireOfflineTabla('tin', subT, dVol, 0.08);
        } else if (id === 'tun') {
          fireOfflineTabla('tun', subT, dVol, 0.08);
        } else if (id === 'ge' || id === 'gi' || id === 'ga') {
          fireOfflineTabla('ge', subT, bVol, -0.08);
        } else if (id === 'ke' || id === 'ka' || id === 'ki') {
          fireOfflineTabla('ke', subT, bVol * 0.86, -0.08);
        } else if (id === 'kat') {
          fireOfflineTabla('kat', subT, bVol, -0.08);
        } else {
          fireOfflineTabla('ti', subT, dVol * 0.86, 0.08);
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
