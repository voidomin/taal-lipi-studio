import React, { useEffect, useMemo, useState } from 'react';
import {
  Activity,
  Bell,
  Clock,
  Flag,
  Lock,
  Mic,
  MicOff,
  Music2,
  Play,
  SlidersHorizontal,
  Sparkles,
  Square,
  Unlock,
  Volume2,
} from 'lucide-react';
import { PlaybackState } from '../../audio/riyaazEngine';
import { SwarmandalMode } from '../../audio/swarmandalSynth';
import {
  formatPitchShrutiSummary,
  PITCH_NAMES,
  PitchName,
  SHRUTI_REFERENCE_BY_PITCH,
  TanpuraSpeed,
  TanpuraTuning,
} from '../../audio/tanpuraDrone';
import {
  TANPURA_SPEED_OPTIONS,
  TANPURA_TUNING_OPTIONS,
} from '../shared/audioOptionConfigs';
import {
  getSwaraLabel,
  HINDUSTANI_SWARAS,
  vocalPitchMonitor,
  VocalPitchReading,
} from '../../audio/vocalPitchMonitor';
import { formatNumberInScript, UI_STRINGS } from '../../core/i18n/i18n';
import {
  buildRagaAlankarSequence,
  CHROMATIC_SWARA_TOKENS,
  getRagaArohaTokens,
  getRagaScaleIndices,
  LEHRA_RAGA_LIST,
  LehraRagaId,
  renderSwaraInScript,
  VOCAL_ALANKAR_PATTERNS,
  VocalAlankarPatternId,
} from '../../core/lehras/lehraCompositions';
import { ScriptCode } from '../../core/scripts/bolDictionary';
import {
  getPrakarLayaMeta,
  LayaBand,
  THEKA_ENDINGS,
  THEKA_PRAKARS,
  ThekaEnding,
  ThekaPrakar,
} from '../../core/taals/prakarsAndRepertoire';
import { getTaalNameInScript, TaalDefinition } from '../../core/taals/taals';
import { CircularTaalChakra } from '../chakra/CircularTaalChakra';

interface VocalRiyaazStageProps {
  allTaals: TaalDefinition[];
  selectedTaal: TaalDefinition;
  script: ScriptCode;
  playbackState: PlaybackState;
  onSelectTaal: (taal: TaalDefinition) => void;
  onPlayTaalCells: (taal: TaalDefinition, cells: string[][], label: string) => void;
  onUpdateTaalCellsLive: (cells: string[][], label: string) => void;
  onSetAutoPrakarCycleEvery: (cycles: 0 | 4 | 8) => void;
  onStopPlayback: () => void;
  onSetPitch: (pitch: PitchName, fineCents?: number) => void;
  onSetFineTuneCents: (cents: number) => void;
  onToggleTanpura: () => void;
  onToggleSurpeti?: () => void;
  onSetTanpuraTuning: (tuning: TanpuraTuning) => void;
  onSetTanpuraSpeed: (speed: TanpuraSpeed) => void;
  onSetDualTanpura: (dual: boolean) => void;
  onSetLehraRaga: (ragaId: LehraRagaId) => void;
  onSetSwarmandalMode: (mode: SwarmandalMode) => void;
  onStrumSwarmandal: () => void;
  onSetManjeera: (enabled: boolean) => void;
  customPrakars?: ThekaPrakar[];
  customEndings?: ThekaEnding[];
  onSelectPrakarLaya?: (prakar: ThekaPrakar | null) => void;
  onUnlockLaya?: () => void;
  selectedEndingId?: string;
  onSelectEndingId?: (id: string) => void;
  onRequestEndWithTihai?: (ending: ThekaEnding, keepTanpura: boolean) => void;
  onCancelEnding?: () => void;
  onQueuePrakarOnNextSam?: (cells: string[][], label: string, prakar: ThekaPrakar) => void;
  onCancelQueuedPrakar?: () => void;
  onSetConcertRefHz?: (hz: 440 | 432) => void;
  onPlaySwaraRef?: (
    swaraToken: string,
    durationSec?: number,
    octaveShift?: -1 | 0 | 1
  ) => void;
  onOpenDailyRoutines?: () => void;
}

export const VocalRiyaazStage: React.FC<VocalRiyaazStageProps> = ({
  allTaals,
  selectedTaal,
  script,
  playbackState,
  onSelectTaal,
  onPlayTaalCells,
  onUpdateTaalCellsLive,
  onSetAutoPrakarCycleEvery,
  onStopPlayback,
  onSetPitch,
  onSetFineTuneCents,
  onToggleTanpura,
  onToggleSurpeti,
  onSetTanpuraTuning,
  onSetTanpuraSpeed,
  onSetDualTanpura,
  onSetLehraRaga,
  onSetSwarmandalMode,
  onStrumSwarmandal,
  onSetManjeera,
  customPrakars = [],
  customEndings = [],
  onSelectPrakarLaya,
  onUnlockLaya,
  selectedEndingId,
  onSelectEndingId,
  onRequestEndWithTihai,
  onCancelEnding,
  onQueuePrakarOnNextSam,
  onCancelQueuedPrakar,
  onSetConcertRefHz,
  onPlaySwaraRef,
  onOpenDailyRoutines,
}) => {
  const t = UI_STRINGS[script];
  const scriptClass =
    script === 'kn' ? 'script-kn' : script === 'hi' ? 'script-hi' : 'script-en';

  const [layaFilter, setLayaFilter] = useState<'all' | LayaBand>('all');
  const [keepTanpuraOnEnd, setKeepTanpuraOnEnd] = useState<boolean>(true);
  const [switchOnNextSam, setSwitchOnNextSam] = useState<boolean>(true);
  const [selectedSaptak, setSelectedSaptak] = useState<-1 | 0 | 1>(0);
  const [auditionSwaraIdx, setAuditionSwaraIdx] = useState<number | null>(null);
  const [alankarId, setAlankarId] = useState<VocalAlankarPatternId>('aroha_avaroha');
  const [alankarPlaying, setAlankarPlaying] = useState<boolean>(false);
  const [alankarCursor, setAlankarCursor] = useState<number>(0);

  const prakars = useMemo(
    () => [
      ...customPrakars.filter((p) => p.taalId === selectedTaal.id),
      ...THEKA_PRAKARS.filter((p) => p.taalId === selectedTaal.id),
    ],
    [customPrakars, selectedTaal.id]
  );

  const filteredPrakars = useMemo(() => {
    if (layaFilter === 'all') return prakars;
    return prakars.filter(
      (p) => getPrakarLayaMeta(p, selectedTaal).layaBand === layaFilter
    );
  }, [prakars, layaFilter, selectedTaal]);

  const endings = useMemo(
    () => [
      ...customEndings.filter((e) => e.taalId === selectedTaal.id),
      ...THEKA_ENDINGS.filter((e) => e.taalId === selectedTaal.id),
    ],
    [customEndings, selectedTaal.id]
  );

  const [selectedPrakarId, setSelectedPrakarId] = useState<string>(
    prakars[0]?.id ?? 'default'
  );

  useEffect(() => {
    setSelectedPrakarId(prakars[0]?.id ?? 'default');
  }, [selectedTaal.id, prakars]);

  const activePrakar: ThekaPrakar | null =
    prakars.find((p) => p.id === selectedPrakarId) ?? prakars[0] ?? null;

  const activeEnding: ThekaEnding | null =
    endings.find((e) => e.id === selectedEndingId) ?? endings[0] ?? null;

  const activeCells: string[][] = activePrakar
    ? activePrakar.cells
    : selectedTaal.theka;

  // Live Vocal Swara Pitch Monitor state
  const [vocalReading, setVocalReading] = useState<VocalPitchReading>(() => ({
    isListening: false,
    match: null,
    clarity: 0,
    inputLevel: 0,
    error: null,
  }));

  useEffect(() => {
    return vocalPitchMonitor.subscribe(setVocalReading);
  }, []);

  const effectiveVocalCents =
    playbackState.fineTuneCents + (playbackState.concertRefHz === 432 ? -32 : 0);

  useEffect(() => {
    vocalPitchMonitor.setTargetPitch(playbackState.pitch, effectiveVocalCents);
  }, [playbackState.pitch, effectiveVocalCents]);

  useEffect(() => {
    return () => {
      vocalPitchMonitor.stop();
    };
  }, []);

  const ragaScaleSet = useMemo(
    () => getRagaScaleIndices(playbackState.lehraRaga),
    [playbackState.lehraRaga]
  );
  const ragaArohaTokens = useMemo(
    () => getRagaArohaTokens(playbackState.lehraRaga),
    [playbackState.lehraRaga]
  );
  const activeRagaMeta = useMemo(
    () =>
      LEHRA_RAGA_LIST.find((r) => r.id === playbackState.lehraRaga) ??
      LEHRA_RAGA_LIST[0],
    [playbackState.lehraRaga]
  );
  const alankarSequence = useMemo(
    () => buildRagaAlankarSequence(playbackState.lehraRaga, alankarId),
    [playbackState.lehraRaga, alankarId]
  );
  const activeAlankarPreset = useMemo(
    () =>
      VOCAL_ALANKAR_PATTERNS.find((p) => p.id === alankarId) ??
      VOCAL_ALANKAR_PATTERNS[0],
    [alankarId]
  );

  const handleAuditionSwaraIdx = (idx: number) => {
    const tok = CHROMATIC_SWARA_TOKENS[idx] ?? 'S';
    setAuditionSwaraIdx(idx);
    onPlaySwaraRef?.(tok, 0.95, selectedSaptak);
    window.setTimeout(() => {
      setAuditionSwaraIdx((cur) => (cur === idx ? null : cur));
    }, 450);
  };

  useEffect(() => {
    if (!alankarPlaying || alankarSequence.length === 0) return;
    let step = 0;
    const stepMs = Math.max(240, Math.round(60000 / Math.max(36, playbackState.bpm)));
    const noteDur = Math.min(1.15, (stepMs / 1000) * 0.9);
    const playStep = () => {
      const idx = step % alankarSequence.length;
      setAlankarCursor(idx);
      onPlaySwaraRef?.(alankarSequence[idx], noteDur, selectedSaptak);
      step += 1;
    };
    playStep();
    const timer = window.setInterval(playStep, stepMs);
    return () => window.clearInterval(timer);
  }, [alankarPlaying, alankarSequence, playbackState.bpm, selectedSaptak, onPlaySwaraRef]);

  const handleSelectPrakar = (prakar: ThekaPrakar) => {
    setSelectedPrakarId(prakar.id);
    const label = `${getTaalNameInScript(selectedTaal, script)} · ${prakar.names[script]}`;
    if (playbackState.isPlaying) {
      if (switchOnNextSam && onQueuePrakarOnNextSam) {
        onQueuePrakarOnNextSam(prakar.cells, prakar.names[script], prakar);
      } else {
        if (onSelectPrakarLaya) onSelectPrakarLaya(prakar);
        onUpdateTaalCellsLive(prakar.cells, label);
      }
    } else if (onSelectPrakarLaya) {
      onSelectPrakarLaya(prakar);
    }
  };

  const handlePlayToggle = () => {
    if (playbackState.isPlaying) {
      onStopPlayback();
      return;
    }
    const label = activePrakar
      ? `${getTaalNameInScript(selectedTaal, script)} · ${activePrakar.names[script]}`
      : getTaalNameInScript(selectedTaal, script);
    onPlayTaalCells(selectedTaal, activeCells, label);
  };

  const toggleVocalMic = () => {
    if (vocalReading.isListening) {
      vocalPitchMonitor.stop();
    } else {
      void vocalPitchMonitor.start(playbackState.pitch, effectiveVocalCents);
    }
  };

  const needlePct = vocalReading.match
    ? Math.max(2, Math.min(98, 50 + (vocalReading.match.centsOffset / 50) * 46))
    : 50;

  const matchStatusColor = !vocalReading.match
    ? 'var(--text-muted)'
    : vocalReading.match.inTune
      ? '#15803d'
      : Math.abs(vocalReading.match.centsOffset) <= 25
        ? '#b45309'
        : '#b91c1c';

  return (
    <div className="space-y-4 pb-24">
      {/* Compact Vocalist Welcome & Taal Selector Strip */}
      <section
        className="rounded-2xl p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
        style={{
          backgroundColor: 'var(--bg-elevated)',
          border: '1px solid var(--border-subtle)',
        }}
      >
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider ${scriptClass}`}
              style={{
                backgroundColor: 'rgba(181, 61, 47, 0.12)',
                color: 'var(--accent-sam)',
              }}
            >
              {t.vocalModeBadge}
            </span>
            <span className="text-[11px] font-semibold" style={{ color: 'var(--text-muted)' }}>
              {selectedTaal.matras} {t.matras} · {playbackState.pitch}
              {playbackState.fineTuneCents !== 0
                ? ` (${playbackState.fineTuneCents > 0 ? '+' : ''}${playbackState.fineTuneCents}c)`
                : ''}
            </span>
            {onOpenDailyRoutines && (
              <button
                type="button"
                onClick={onOpenDailyRoutines}
                className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10.5px] font-extrabold transition-opacity hover:opacity-90 ${scriptClass}`}
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  color: 'var(--accent-tali)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <Clock className="w-3 h-3" />
                <span>{t.dailyRoutinesHeading}</span>
              </button>
            )}
          </div>
          <h2 className={`text-lg sm:text-xl font-bold ${scriptClass}`}>
            {getTaalNameInScript(selectedTaal, script)} — {t.vocalStageTitle}
          </h2>
          <p className={`text-xs ${scriptClass}`} style={{ color: 'var(--text-muted)' }}>
            {t.vocalStageSubtitle}
          </p>
        </div>

        {/* Taal Quick Picker + Main Play Accompaniment CTA */}
        <div className="flex flex-wrap items-center gap-2 shrink-0">

          <select
            aria-label="Select Taal for Vocal Riyaaz"
            value={selectedTaal.id}
            onChange={(e) => {
              const found = allTaals.find((tl) => tl.id === e.target.value);
              if (found) onSelectTaal(found);
            }}
            className={`px-3 py-2 rounded-xl text-xs font-bold ${scriptClass}`}
            style={{
              backgroundColor: 'var(--bg-surface)',
              border: '1px solid var(--border-strong)',
              color: 'var(--text-primary)',
            }}
          >
            {allTaals.map((tl) => (
              <option key={tl.id} value={tl.id}>
                {getTaalNameInScript(tl, script)} ({tl.matras}m)
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={handlePlayToggle}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-extrabold shadow-sm transition-transform active:scale-95"
            style={{
              backgroundColor: playbackState.isPlaying
                ? '#b91c1c'
                : 'var(--accent-sam)',
              color: '#fff',
            }}
          >
            {playbackState.isPlaying ? (
              <>
                <Square className="w-3.5 h-3.5 fill-current" />
                <span className={scriptClass}>{t.stopAccompanimentBtn}</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 fill-current" />
                <span className={scriptClass}>{t.playAccompanimentBtn}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              if (playbackState.isPlaying) {
                onStopPlayback();
                if (!playbackState.tanpuraOn) onToggleTanpura();
              } else {
                onToggleTanpura();
              }
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-extrabold transition-all ${scriptClass}`}
            style={{
              backgroundColor:
                playbackState.tanpuraOn && !playbackState.isPlaying
                  ? '#15803d'
                  : 'var(--bg-surface)',
              color:
                playbackState.tanpuraOn && !playbackState.isPlaying
                  ? '#ffffff'
                  : 'var(--accent-bayan)',
              border: '1.5px solid var(--accent-bayan)',
            }}
            title={t.shrutiBoxOnlyBtn}
          >
            <Volume2 className="w-3.5 h-3.5" />
            <span>
              {playbackState.tanpuraOn && !playbackState.isPlaying
                ? t.shrutiBoxActiveLabel
                : t.shrutiBoxOnlyBtn}
            </span>
          </button>

          {activeEnding && onRequestEndWithTihai && (
            <button
              type="button"
              disabled={!playbackState.isPlaying}
              onClick={() => {
                if (playbackState.pendingEnding?.active && onCancelEnding) {
                  onCancelEnding();
                } else {
                  onRequestEndWithTihai(activeEnding, keepTanpuraOnEnd);
                }
              }}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-extrabold transition-all disabled:opacity-40 ${scriptClass}`}
              style={{
                backgroundColor: playbackState.pendingEnding?.active
                  ? '#b45309'
                  : 'var(--bg-surface)',
                color: playbackState.pendingEnding?.active
                  ? '#ffffff'
                  : 'var(--accent-sam)',
                border: '1.5px solid var(--accent-sam)',
              }}
              title={activeEnding.names[script]}
            >
              <Flag className="w-3.5 h-3.5" />
              <span>
                {playbackState.pendingEnding?.active
                  ? playbackState.pendingEnding.phase === 'playing_ending'
                    ? t.endingPlayingBanner
                    : `${t.endingCueCountdown(playbackState.pendingEnding.beatsUntilStart)} (${t.cancelEndingBtn})`
                  : t.endWithTihaiBtn}
              </span>
            </button>
          )}
        </div>
      </section>

      {/* Main 2-Column Vocal Stage: Left = Circular Taal Chakra + Prakar, Right = Live Swara Pitch Monitor */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* Left: Centered Circular Taal Chakra + Theka/Prakar Controls */}
        <section
          className="lg:col-span-5 rounded-2xl p-4 sm:p-5 flex flex-col items-center justify-between gap-4"
          style={{
            backgroundColor: 'var(--bg-elevated)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          <div className="w-full flex items-center justify-between gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
              Live Taal Chakra
            </span>
            <div className="flex items-center gap-1">
              <span className="text-[10px] font-semibold" style={{ color: 'var(--text-muted)' }}>
                Auto-Fill:
              </span>
              {([0, 4, 8] as const).map((cy) => {
                const active = playbackState.autoPrakarCycleEvery === cy;
                return (
                  <button
                    key={cy}
                    type="button"
                    onClick={() => onSetAutoPrakarCycleEvery(cy)}
                    className="px-2 py-0.5 rounded-md text-[10px] font-bold"
                    style={{
                      backgroundColor: active
                        ? 'var(--accent-sam)'
                        : 'var(--bg-surface)',
                      color: active ? '#fff' : 'var(--text-secondary)',
                      border: '1px solid var(--border-subtle)',
                    }}
                  >
                    {cy === 0 ? 'Off' : `${cy}×`}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="w-full flex justify-center py-1">
            <CircularTaalChakra
              taal={selectedTaal}
              cells={activeCells}
              script={script}
              activeMatra={playbackState.currentMatra}
              avartanCount={playbackState.avartanCount}
              isPlaying={playbackState.isPlaying}
            />
          </div>

          {/* Laya Band Filter + Prakar (Accompaniment Variation) Pills + Sam Ending Selector */}
          {prakars.length > 0 && (
            <div className="w-full space-y-2.5">
              {playbackState.layaLock && (
                <div
                  className="rounded-lg px-2.5 py-1.5 flex items-center justify-between gap-2 text-[11px]"
                  style={{
                    backgroundColor: 'var(--accent-tali-soft)',
                    border: '1px solid var(--accent-tali)',
                  }}
                >
                  <span className="inline-flex items-center gap-1 font-bold" style={{ color: 'var(--accent-tali)' }}>
                    <Lock className="w-3 h-3" />
                    {playbackState.layaLock.label} ({playbackState.layaLock.min}–{playbackState.layaLock.max} BPM)
                  </span>
                  {onUnlockLaya && (
                    <button
                      type="button"
                      onClick={onUnlockLaya}
                      className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-white/80 dark:bg-black/30 font-bold text-[10px]"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      <Unlock className="w-2.5 h-2.5" />
                      {t.unlockLayaBtn}
                    </button>
                  )}
                </div>
              )}

              <div className="flex flex-wrap gap-1">
                {(
                  [
                    { id: 'all', label: t.layaAll },
                    { id: 'vilambit', label: t.layaVilambit },
                    { id: 'madhya', label: t.layaMadhya },
                    { id: 'drut', label: t.layaDrut },
                    { id: 'ati_drut', label: t.layaAtiDrut },
                    { id: 'bhajan_laggi', label: t.layaBhajanLaggi },
                  ] as const
                ).map((pill) => {
                  const cnt =
                    pill.id === 'all'
                      ? prakars.length
                      : prakars.filter(
                          (p) => getPrakarLayaMeta(p, selectedTaal).layaBand === pill.id
                        ).length;
                  if (pill.id !== 'all' && cnt === 0) return null;
                  const active = layaFilter === pill.id;
                  return (
                    <button
                      key={pill.id}
                      type="button"
                      onClick={() => setLayaFilter(pill.id)}
                      className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${scriptClass}`}
                      style={{
                        backgroundColor: active
                          ? 'var(--accent-tali)'
                          : 'var(--bg-surface)',
                        color: active ? '#fff' : 'var(--text-secondary)',
                        border: '1px solid var(--border-subtle)',
                      }}
                    >
                      {pill.label} ({formatNumberInScript(cnt, script)})
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-1.5">
                <div className="text-[10px] font-bold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                  Theka / Prakar Style
                </div>
                <div className="inline-flex rounded-md p-0.5 gap-0.5" style={{ backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-subtle)' }}>
                  <button
                    type="button"
                    onClick={() => setSwitchOnNextSam(false)}
                    className="px-1.5 py-0.5 rounded text-[9.5px] font-bold"
                    style={{
                      backgroundColor: !switchOnNextSam ? 'var(--accent-tali)' : 'transparent',
                      color: !switchOnNextSam ? '#fff' : 'var(--text-secondary)',
                    }}
                  >
                    {t.switchInstantLabel}
                  </button>
                  <button
                    type="button"
                    onClick={() => setSwitchOnNextSam(true)}
                    className="px-1.5 py-0.5 rounded text-[9.5px] font-bold"
                    style={{
                      backgroundColor: switchOnNextSam ? 'var(--accent-sam)' : 'transparent',
                      color: switchOnNextSam ? '#fff' : 'var(--text-secondary)',
                    }}
                  >
                    {t.switchNextSamLabel}
                  </button>
                </div>
              </div>
              {playbackState.pendingTransition && (
                <div
                  className="rounded-lg px-2.5 py-1 flex items-center justify-between gap-2 text-[10.5px] font-bold"
                  style={{
                    backgroundColor: 'var(--accent-tali-soft)',
                    border: '1px solid var(--accent-tali)',
                    color: 'var(--accent-tali)',
                  }}
                >
                  <span>
                    ⏳ {t.switchingToNextSam(playbackState.pendingTransition.label, playbackState.pendingTransition.beatsRemaining)}
                  </span>
                  {onCancelQueuedPrakar && (
                    <button
                      type="button"
                      onClick={onCancelQueuedPrakar}
                      className="px-1.5 py-0.5 rounded bg-white/80 dark:bg-black/30"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {t.cancelBtn}
                    </button>
                  )}
                </div>
              )}
              <div className="flex flex-wrap gap-1.5 max-h-36 overflow-y-auto pr-0.5">
                {filteredPrakars.map((pr) => {
                  const active = pr.id === activePrakar?.id;
                  const meta = getPrakarLayaMeta(pr, selectedTaal);
                  return (
                    <button
                      key={pr.id}
                      type="button"
                      onClick={() => handleSelectPrakar(pr)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all inline-flex items-center gap-1 ${scriptClass}`}
                      style={{
                        backgroundColor: active
                          ? 'var(--accent-sam)'
                          : 'var(--bg-surface)',
                        color: active ? '#fff' : 'var(--text-secondary)',
                        border: '1px solid var(--border-subtle)',
                      }}
                      title={`${meta.bpmRange.min}–${meta.bpmRange.max} BPM`}
                    >
                      {meta.lockLayaRange && <Lock className="w-2.5 h-2.5 opacity-80" />}
                      <span>{pr.names[script]}</span>
                    </button>
                  );
                })}
              </div>

              {/* Ending Style Picker & Shruti Box Keep-Tanpura Toggle */}
              {endings.length > 0 && (
                <div
                  className="pt-2 space-y-1.5"
                  style={{ borderTop: '1px dashed var(--border-subtle)' }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                      {t.tabEndings}
                    </span>
                    <label className="inline-flex items-center gap-1 text-[10.5px] font-semibold cursor-pointer" style={{ color: 'var(--text-secondary)' }}>
                      <input
                        type="checkbox"
                        checked={keepTanpuraOnEnd}
                        onChange={(e) => setKeepTanpuraOnEnd(e.target.checked)}
                      />
                      <span>{t.keepTanpuraOnEnd}</span>
                    </label>
                  </div>
                  <select
                    value={activeEnding?.id ?? ''}
                    onChange={(e) => onSelectEndingId && onSelectEndingId(e.target.value)}
                    className={`w-full rounded-lg px-2.5 py-1.5 text-[11px] font-semibold outline-none ${scriptClass}`}
                    style={{
                      backgroundColor: 'var(--bg-surface)',
                      color: 'var(--text-primary)',
                      border: '1px solid var(--border-subtle)',
                    }}
                  >
                    {endings.map((ed) => (
                      <option key={ed.id} value={ed.id}>
                        {ed.names[script]}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>
          )}
        </section>

        {/* Right: Live Vocal Swara Pitch Monitor */}
        <section
          className="lg:col-span-7 rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-4"
          style={{
            backgroundColor: 'var(--bg-elevated)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="flex items-center gap-1.5">
                <Activity className="w-4 h-4" style={{ color: 'var(--accent-sam)' }} />
                <h3 className="text-sm font-bold">Live Vocal Swara Pitch Monitor</h3>
              </div>
              <p className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                Sing any Swara against Tonic Sa ({playbackState.pitch}) to check exact intonation &amp; stability.
              </p>
            </div>

            <button
              type="button"
              onClick={toggleVocalMic}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all"
              style={{
                backgroundColor: vocalReading.isListening
                  ? '#b91c1c'
                  : 'var(--accent-sam)',
                color: '#fff',
              }}
            >
              {vocalReading.isListening ? (
                <>
                  <MicOff className="w-3.5 h-3.5" />
                  Stop Pitch Mic
                </>
              ) : (
                <>
                  <Mic className="w-3.5 h-3.5" />
                  Start Pitch Mic
                </>
              )}
            </button>
          </div>

          {vocalReading.error && (
            <div
              className="px-3 py-2 rounded-xl text-xs font-medium"
              style={{
                backgroundColor: 'rgba(185, 28, 28, 0.1)',
                color: '#b91c1c',
              }}
            >
              {vocalReading.error}
            </div>
          )}

          {/* 12-Swara Interactive Reference Pad + Pitch Ribbon */}
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className={`text-[10.5px] font-semibold ${scriptClass}`} style={{ color: 'var(--text-muted)' }}>
                ♫ {t.swaraTapHint}
              </span>
              <div
                className="inline-flex rounded-lg p-0.5 gap-0.5"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                {(
                  [
                    { val: -1 as const, label: t.saptakMandra },
                    { val: 0 as const, label: t.saptakMadhya },
                    { val: 1 as const, label: t.saptakTaar },
                  ]
                ).map((sap) => {
                  const active = selectedSaptak === sap.val;
                  return (
                    <button
                      key={sap.val}
                      type="button"
                      onClick={() => setSelectedSaptak(sap.val)}
                      className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${scriptClass}`}
                      style={{
                        backgroundColor: active ? 'var(--accent-tali)' : 'transparent',
                        color: active ? '#fff' : 'var(--text-secondary)',
                      }}
                    >
                      {sap.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-6 sm:grid-cols-12 gap-1.5">
              {HINDUSTANI_SWARAS.map((sw) => {
                const isDetected = vocalReading.match?.swaraIndex === sw.index;
                const isAuditioning = auditionSwaraIdx === sw.index;
                const inRaga = ragaScaleSet.has(sw.index);
                return (
                  <button
                    key={sw.index}
                    type="button"
                    onClick={() => handleAuditionSwaraIdx(sw.index)}
                    className={`relative rounded-xl py-2.5 px-1 text-center transition-all cursor-pointer active:scale-95 ${scriptClass}`}
                    style={{
                      backgroundColor: isDetected
                        ? vocalReading.match?.inTune
                          ? '#15803d'
                          : 'var(--accent-sam)'
                        : isAuditioning
                          ? 'var(--accent-tali)'
                          : sw.isAchal
                            ? 'rgba(181, 61, 47, 0.09)'
                            : inRaga
                              ? 'var(--bg-surface)'
                              : 'var(--bg-canvas)',
                      color:
                        isDetected || isAuditioning
                          ? '#fff'
                          : sw.isAchal
                            ? 'var(--accent-sam)'
                            : 'var(--text-secondary)',
                      border:
                        isDetected || isAuditioning
                          ? '1.5px solid transparent'
                          : `1px solid ${inRaga ? 'var(--border-strong)' : 'var(--border-subtle)'}`,
                      transform: isDetected || isAuditioning ? 'scale(1.06)' : 'scale(1)',
                      opacity: inRaga || isDetected || isAuditioning ? 1 : 0.72,
                    }}
                    title={`${getSwaraLabel(sw, script)} — tap to hear`}
                  >
                    {inRaga && !isDetected && !isAuditioning && (
                      <span
                        className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full"
                        style={{ backgroundColor: 'var(--accent-tali)' }}
                      />
                    )}
                    <div className="text-xs sm:text-sm font-extrabold leading-tight">
                      {getSwaraLabel(sw, script)}
                    </div>
                    <div className="text-[9px] opacity-75 mt-0.5">
                      {sw.isAchal ? 'Achal' : sw.isKomalOrTivra ? (sw.index === 6 ? 'Tivra' : 'Komal') : 'Shuddha'}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Large Swara Readout + ±50c Precision Intonation Needle */}
          <div
            className="rounded-2xl p-4 space-y-3"
            style={{
              backgroundColor: 'var(--bg-surface)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <div className="text-[10px] font-bold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                  Detected Swara
                </div>
                <div className="flex items-baseline gap-2.5 mt-0.5">
                  <span
                    className={`text-3xl sm:text-4xl font-black tracking-tight ${scriptClass}`}
                    style={{ color: matchStatusColor }}
                  >
                    {vocalReading.match
                      ? getSwaraLabel(vocalReading.match.swara, script)
                      : '—'}
                  </span>
                  {vocalReading.match && (
                    <span
                      className="px-2 py-0.5 rounded-full text-[11px] font-bold"
                      style={{
                        backgroundColor: 'var(--bg-elevated)',
                        color: 'var(--text-secondary)',
                        border: '1px solid var(--border-subtle)',
                      }}
                    >
                      {vocalReading.match.saptak} Saptak
                    </span>
                  )}
                </div>
              </div>

              <div className="text-right">
                <div
                  className="text-lg font-extrabold tabular-nums"
                  style={{ color: matchStatusColor }}
                >
                  {vocalReading.match
                    ? `${vocalReading.match.centsOffset > 0 ? '+' : ''}${vocalReading.match.centsOffset}¢`
                    : '0¢'}
                </div>
                <div className="text-[11px] font-mono" style={{ color: 'var(--text-muted)' }}>
                  {vocalReading.match
                    ? `${vocalReading.match.detectedHz.toFixed(1)} Hz`
                    : vocalReading.isListening
                      ? 'Listening for voice…'
                      : 'Mic idle'}
                </div>
              </div>
            </div>

            {/* ±50c Needle Track */}
            <div className="space-y-1">
              <div className="relative h-3 rounded-full overflow-hidden" style={{ backgroundColor: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)' }}>
                {/* Center ±12c In-Tune Sweet Spot */}
                <div
                  className="absolute top-0 bottom-0 left-[38%] right-[38%]"
                  style={{ backgroundColor: 'rgba(21, 128, 61, 0.22)' }}
                />
                {/* Center Zero Tick */}
                <div
                  className="absolute top-0 bottom-0 left-1/2 w-0.5 -translate-x-1/2"
                  style={{ backgroundColor: 'var(--border-strong)' }}
                />
                {/* Live Needle */}
                <div
                  className="absolute top-0 bottom-0 w-2.5 -translate-x-1/2 rounded-full transition-all duration-75"
                  style={{
                    left: `${needlePct}%`,
                    backgroundColor: matchStatusColor,
                    opacity: vocalReading.match ? 1 : 0.3,
                  }}
                />
              </div>
              <div className="flex justify-between text-[10px] font-mono" style={{ color: 'var(--text-muted)' }}>
                <span>-50¢ Flat (Komaltar)</span>
                <span>0¢ Pure Swara</span>
                <span>+50¢ Sharp (Tivratar)</span>
              </div>
            </div>
          </div>

          {/* Raga Aroha & Guided Alankar Practice Strip */}
          <div
            className="rounded-2xl p-4 space-y-2.5"
            style={{
              backgroundColor: 'var(--bg-surface)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <Music2 className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--accent-tali)' }} />
                  <h4 className={`text-xs font-bold ${scriptClass}`}>
                    {t.alankarHeading}
                  </h4>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold whitespace-nowrap shrink-0 ${scriptClass}`}
                    style={{
                      backgroundColor: 'var(--accent-tali-soft)',
                      color: 'var(--accent-tali)',
                    }}
                  >
                    {activeRagaMeta.names[script]}
                  </span>
                </div>
                <p className={`text-[10.5px] mt-0.5 ${scriptClass}`} style={{ color: 'var(--text-muted)' }}>
                  {alankarId === 'aroha_avaroha'
                    ? `${ragaArohaTokens.map((tok) => renderSwaraInScript(tok, script)).join(' ')}  —  ${[
                        ...ragaArohaTokens,
                      ]
                        .reverse()
                        .map((tok) => renderSwaraInScript(tok, script))
                        .join(' ')}`
                    : activeAlankarPreset.hint[script]}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setAlankarPlaying((p) => !p)}
                className={`inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-white whitespace-nowrap shrink-0 self-start sm:self-auto ${scriptClass}`}
                style={{
                  backgroundColor: alankarPlaying ? '#b91c1c' : 'var(--accent-tali)',
                }}
              >
                {alankarPlaying ? (
                  <>
                    <Square className="w-3 h-3 fill-current" />
                    <span>{t.stopAlankarBtn}</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3 h-3 fill-current" />
                    <span>
                      {t.playAlankarBtn} ({formatNumberInScript(playbackState.bpm, script)} BPM)
                    </span>
                  </>
                )}
              </button>
            </div>

            {/* Raga Aroha Quick Audition Bar */}
            <div className="flex flex-wrap items-center gap-1">
              <span className={`text-[10px] font-bold uppercase mr-1 ${scriptClass}`} style={{ color: 'var(--text-muted)' }}>
                {t.ragaScaleBadge}:
              </span>
              {ragaArohaTokens.map((tok, i) => (
                <button
                  key={`${tok}-${i}`}
                  type="button"
                  onClick={() => onPlaySwaraRef?.(tok, 0.85, selectedSaptak)}
                  className={`px-2 py-0.5 rounded-md text-[11px] font-bold transition-transform active:scale-95 ${scriptClass}`}
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    color: tok === 'S' || tok === "S'" || tok === 'P' ? 'var(--accent-sam)' : 'var(--text-primary)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  {renderSwaraInScript(tok, script)}
                </button>
              ))}
            </div>

            {/* 5 Guided Alankar Pattern Pills */}
            <div className="flex flex-wrap gap-1">
              {VOCAL_ALANKAR_PATTERNS.map((pat) => {
                const active = pat.id === alankarId;
                return (
                  <button
                    key={pat.id}
                    type="button"
                    onClick={() => {
                      setAlankarId(pat.id);
                      setAlankarCursor(0);
                    }}
                    className={`px-2 py-0.5 rounded-lg text-[10.5px] font-bold ${scriptClass}`}
                    style={{
                      backgroundColor: active ? 'var(--accent-sam)' : 'var(--bg-elevated)',
                      color: active ? '#fff' : 'var(--text-secondary)',
                      border: '1px solid var(--border-subtle)',
                    }}
                  >
                    {pat.names[script]}
                  </button>
                );
              })}
            </div>

            {/* Live Alankar Swara Sequence Preview */}
            <div className="flex flex-wrap gap-1 max-h-20 overflow-y-auto pt-0.5">
              {alankarSequence.map((tok, idx) => {
                const isCur = alankarPlaying && alankarCursor === idx;
                return (
                  <button
                    key={`${tok}-${idx}`}
                    type="button"
                    onClick={() => onPlaySwaraRef?.(tok, 0.75, selectedSaptak)}
                    className={`px-1.5 py-0.5 rounded text-[11px] font-bold transition-colors ${scriptClass}`}
                    style={{
                      backgroundColor: isCur ? 'var(--accent-sam)' : 'var(--bg-elevated)',
                      color: isCur ? '#fff' : 'var(--text-primary)',
                      border: `1px solid ${isCur ? 'var(--accent-sam)' : 'var(--border-subtle)'}`,
                    }}
                  >
                    {renderSwaraInScript(tok, script)}
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      </div>

      {/* Bottom 2-Card Accompaniment Strip: Dual Acoustic Tanpura + Raga Swarmandal & Manjeera */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Card 1: Dual Acoustic Tanpura & Fine Pitch */}
        <section
          className="rounded-2xl p-4 sm:p-5 space-y-3"
          style={{
            backgroundColor: 'var(--bg-elevated)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Volume2 className="w-4 h-4" style={{ color: 'var(--accent-sam)' }} />
              <h3 className="text-sm font-bold">Acoustic Tanpura &amp; Shruti</h3>
            </div>
            <button
              type="button"
              onClick={onToggleTanpura}
              className="px-3 py-1 rounded-xl text-xs font-bold transition-all"
              style={{
                backgroundColor: playbackState.tanpuraOn
                  ? 'var(--accent-sam)'
                  : 'var(--bg-surface)',
                color: playbackState.tanpuraOn ? '#fff' : 'var(--text-secondary)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              {playbackState.tanpuraOn ? 'Tanpura ON' : 'Tanpura OFF'}
            </button>
          </div>

          {/* Tonic Sa Grid */}
          <div className="space-y-1">
            <div className="flex flex-wrap items-center justify-between gap-1 text-[11px]">
              <span className={`font-semibold ${scriptClass}`} style={{ color: 'var(--text-muted)' }}>
                {formatPitchShrutiSummary(playbackState.pitch, script)} ·{' '}
                <strong style={{ color: 'var(--accent-tali)' }}>
                  {SHRUTI_REFERENCE_BY_PITCH[playbackState.pitch].recommendedFor[script]}
                </strong>
              </span>
              <div className="flex items-center gap-1.5 font-mono text-[11px]" style={{ color: 'var(--text-secondary)' }}>
                <span>
                  Fine: {playbackState.fineTuneCents > 0 ? '+' : ''}
                  {playbackState.fineTuneCents}¢
                </span>
                {playbackState.fineTuneCents !== 0 && (
                  <button
                    type="button"
                    onClick={() => onSetFineTuneCents(0)}
                    className="px-1.5 py-0.5 rounded text-[10px] font-bold"
                    style={{
                      backgroundColor: 'var(--accent-sam-soft)',
                      color: 'var(--accent-sam)',
                      border: '1px solid var(--accent-sam)',
                    }}
                    title="Disable fine-pitch offset (reset to 0c)"
                  >
                    Disable (0c)
                  </button>
                )}
              </div>
            </div>
            <div className="grid grid-cols-6 sm:grid-cols-12 gap-1">
              {PITCH_NAMES.map((p) => {
                const active = playbackState.pitch === p;
                const sh = SHRUTI_REFERENCE_BY_PITCH[p];
                return (
                  <button
                    key={p}
                    type="button"
                    title={`${formatPitchShrutiSummary(p, script)} — ${sh.recommendedFor[script]}`}
                    onClick={() => onSetPitch(p)}
                    className="py-1.5 rounded-lg text-[11px] font-bold transition-all"
                    style={{
                      backgroundColor: active
                        ? 'var(--accent-sam)'
                        : 'var(--bg-surface)',
                      color: active ? '#fff' : 'var(--text-secondary)',
                      border: '1px solid var(--border-subtle)',
                    }}
                  >
                    {p}
                  </button>
                );
              })}
            </div>
            <input
              type="range"
              aria-label="Global Fine Pitch Cents"
              min={-50}
              max={50}
              step={1}
              value={playbackState.fineTuneCents}
              onChange={(e) => onSetFineTuneCents(Number(e.target.value))}
              className="w-full accent-[var(--accent-sam)] mt-1"
            />
          </div>

          {/* Tuning + Speed + Dual Tanpura Row */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <div className="flex items-center gap-1">
              {TANPURA_TUNING_OPTIONS.map((tn) => {
                const active = playbackState.tanpuraTuning === tn.id;
                return (
                  <button
                    key={tn.id}
                    type="button"
                    onClick={() => onSetTanpuraTuning(tn.id)}
                    className="px-2 py-1 rounded-lg text-[11px] font-bold"
                    style={{
                      backgroundColor: active
                        ? 'var(--accent-sam)'
                        : 'var(--bg-surface)',
                      color: active ? '#fff' : 'var(--text-secondary)',
                      border: '1px solid var(--border-subtle)',
                    }}
                  >
                    {tn.intervalLabel}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-1">
              {TANPURA_SPEED_OPTIONS.map((sp) => {
                const active = playbackState.tanpuraSpeed === sp.id;
                return (
                  <button
                    key={sp.id}
                    type="button"
                    onClick={() => onSetTanpuraSpeed(sp.id)}
                    className="px-2 py-1 rounded-lg text-[11px] font-bold"
                    style={{
                      backgroundColor: active
                        ? 'var(--accent-sam)'
                        : 'var(--bg-surface)',
                      color: active ? '#fff' : 'var(--text-secondary)',
                      border: '1px solid var(--border-subtle)',
                    }}
                  >
                    {sp.label}
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => onSetDualTanpura(!playbackState.dualTanpuraEnabled)}
                className="px-2.5 py-1 rounded-lg text-[11px] font-bold ml-1"
                style={{
                  backgroundColor: playbackState.dualTanpuraEnabled
                    ? 'var(--accent-bayan)'
                    : 'var(--bg-surface)',
                  color: playbackState.dualTanpuraEnabled ? '#fff' : 'var(--text-secondary)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                Dual {playbackState.dualTanpuraEnabled ? 'ON' : 'OFF'}
              </button>

              {onToggleSurpeti && (
                <button
                  type="button"
                  onClick={onToggleSurpeti}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold ml-1 ${scriptClass}`}
                  style={{
                    backgroundColor: playbackState.surpetiOn
                      ? 'var(--accent-sam)'
                      : 'var(--bg-surface)',
                    color: playbackState.surpetiOn ? '#fff' : 'var(--text-secondary)',
                    border: '1px solid var(--border-subtle)',
                  }}
                  title={t.surpetiToggleLabel}
                >
                  {t.surpetiChannel} {playbackState.surpetiOn ? 'ON' : 'OFF'}
                </button>
              )}

              {onSetConcertRefHz && (
                <div
                  className="inline-flex rounded-lg p-0.5 gap-0.5 ml-1"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    border: '1px solid var(--border-subtle)',
                  }}
                  title={t.concertRefLabel}
                >
                  {([440, 432] as const).map((hz) => {
                    const active = playbackState.concertRefHz === hz;
                    return (
                      <button
                        key={hz}
                        type="button"
                        onClick={() => onSetConcertRefHz(hz)}
                        className="px-1.5 py-0.5 rounded text-[10px] font-bold"
                        style={{
                          backgroundColor: active ? 'var(--accent-tali)' : 'transparent',
                          color: active ? '#fff' : 'var(--text-secondary)',
                        }}
                      >
                        {hz}Hz
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Card 2: Raga Atmosphere (Swarmandal & Manjeera) */}
        <section
          className="rounded-2xl p-4 sm:p-5 space-y-3"
          style={{
            backgroundColor: 'var(--bg-elevated)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4" style={{ color: 'var(--accent-sam)' }} />
              <h3 className="text-sm font-bold">Raga Swarmandal &amp; Manjeera</h3>
            </div>
            <button
              type="button"
              onClick={onStrumSwarmandal}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-bold whitespace-nowrap shrink-0"
              style={{
                backgroundColor: 'var(--bg-surface)',
                color: 'var(--accent-sam)',
                border: '1px solid var(--border-strong)',
              }}
            >
              <Music2 className="w-3.5 h-3.5" />
              Strum Now
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-[11px] font-semibold block" style={{ color: 'var(--text-muted)' }}>
                Raga Scale (20 Ragas)
              </label>
              <select
                aria-label="Select Raga for Swarmandal"
                value={playbackState.lehraRaga}
                onChange={(e) => onSetLehraRaga(e.target.value as LehraRagaId)}
                className="w-full px-3 py-2 rounded-xl text-xs font-bold"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  border: '1px solid var(--border-strong)',
                  color: 'var(--text-primary)',
                }}
              >
                {LEHRA_RAGA_LIST.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.names[script]}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <span className="text-[11px] font-semibold block" style={{ color: 'var(--text-muted)' }}>
                Swarmandal Mode
              </span>
              <div className="grid grid-cols-4 gap-1">
                {(
                  [
                    { id: 'off', label: 'Off' },
                    { id: 'every_sam', label: 'Sam' },
                    { id: 'every_2', label: 'Every 2×' },
                    { id: 'every_4', label: 'Every 4×' },
                  ] as Array<{ id: SwarmandalMode; label: string }>
                ).map(({ id: m, label }) => {
                  const active = playbackState.swarmandalMode === m;
                  return (
                    <button
                      key={m}
                      type="button"
                      onClick={() => onSetSwarmandalMode(m)}
                      className="py-1.5 rounded-lg text-[11px] font-bold"
                      style={{
                        backgroundColor: active
                          ? 'var(--accent-sam)'
                          : 'var(--bg-surface)',
                        color: active ? '#fff' : 'var(--text-secondary)',
                        border: '1px solid var(--border-subtle)',
                      }}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div
            className="flex items-center justify-between pt-2 border-t"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            <div className="flex items-center gap-2 text-xs font-semibold">
              <Bell className="w-3.5 h-3.5" style={{ color: 'var(--accent-sam)' }} />
              <span>Bronze Manjeera (Bhajan / Dadra / Keherwa)</span>
            </div>
            <button
              type="button"
              onClick={() => onSetManjeera(!playbackState.manjeeraEnabled)}
              className="px-3 py-1 rounded-xl text-xs font-bold whitespace-nowrap shrink-0"
              style={{
                backgroundColor: playbackState.manjeeraEnabled
                  ? 'var(--accent-sam)'
                  : 'var(--bg-surface)',
                color: playbackState.manjeeraEnabled ? '#fff' : 'var(--text-secondary)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              {playbackState.manjeeraEnabled ? 'Manjeera ON' : 'Manjeera OFF'}
            </button>
          </div>

          <div className="flex items-center gap-1.5 text-[11px]" style={{ color: 'var(--text-muted)' }}>
            <SlidersHorizontal className="w-3.5 h-3.5 shrink-0" />
            <span>
              Tip: Use the bottom bar anytime to adjust BPM, Volume Mixer, or switch back to Tabla mode.
            </span>
          </div>
        </section>
      </div>
    </div>
  );
};
