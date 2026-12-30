import React, { useEffect, useRef, useState } from 'react';
import {
  Bell,
  BellOff,
  Flag,
  Gauge,
  Lock,
  Maximize2,
  Mic,
  Play,
  Radio,
  Sliders,
  Sparkles,
  Square,
  Timer,
  X,
} from 'lucide-react';
import { dayanPitchTuner } from '../../audio/dayanPitchTuner';
import { LEHRA_RAGAS, LehraRagaId, LehraTimbre } from '../../audio/lehraEngine';
import { PadhantVoice } from '../../audio/padhantSynth';
import {
  AcousticSpaceId,
  AudioRoomProfile,
  GapTrainerConfig,
  PlaybackState,
  RiyaazLayerPreset,
  SpeedTrainerConfig,
} from '../../audio/riyaazEngine';
import {
  downloadOfflineHdPack,
  getOfflineHdPackStatus,
  OfflinePackStatus,
} from '../../audio/offlinePackManager';
import { SwarmandalMode } from '../../audio/swarmandalSynth';
import {
  formatPitchShrutiSummary,
  PITCH_NAMES,
  PitchName,
  SHRUTI_REFERENCE_BY_PITCH,
  TanpuraSpeed,
  TanpuraTuning,
} from '../../audio/tanpuraDrone';
import { formatNumberInScript, UI_STRINGS } from '../../core/i18n/i18n';
import { ScriptCode } from '../../core/scripts/bolDictionary';
import { getTaalNameInScript, TaalDefinition } from '../../core/taals/taals';
import {
  getLehraTimbreOptions,
  TANPURA_SPEED_OPTIONS,
  TANPURA_TUNING_OPTIONS,
} from '../shared/audioOptionConfigs';
import { LayerIsolationStrip } from '../shared/LayerIsolationStrip';
import {
  LEHRA_INSTRUMENT_COLORS,
  LehraInstrumentIcon,
} from '../shared/LehraInstrumentIcon';
import { useDismissiblePopover } from '../shared/useDismissiblePopover';

interface RiyaazBottomBarProps {
  taal: TaalDefinition;
  script: ScriptCode;
  state: PlaybackState;
  onPlayBaseTaal: () => void;
  onPlayLehraOnly: () => void;
  onStopPlayback: () => void;
  onSetBpm: (bpm: number) => void;
  onSetCountIn: (enabled: boolean) => void;
  onToggleTabla: () => void;
  onToggleLehra: () => void;
  onToggleTanpura: () => void;
  onToggleClaps: () => void;
  onTogglePadhant: () => void;
  onApplyPreset: (preset: RiyaazLayerPreset) => void;
  onSetPadhantVoice: (voice: PadhantVoice) => void;
  onSetLehra: (timbre: LehraTimbre) => void;
  onSetLehraRaga: (raga: LehraRagaId) => void;
  onSetPitch: (pitch: PitchName, fineTuneCents?: number) => void;
  onSetFineTuneCents: (cents: number) => void;
  onSetTanpuraTuning: (tuning: TanpuraTuning) => void;
  onSetTanpuraSpeed: (speed: TanpuraSpeed) => void;
  onSetDualTanpura: (enabled: boolean) => void;
  onSetSwarmandalMode: (mode: SwarmandalMode) => void;
  onSetSwarmandalVolume: (vol: number) => void;
  onStrumSwarmandal: () => void;
  onSetManjeera: (enabled: boolean) => void;
  onNotify?: (msg: string) => void;
  onSetDayanVolume: (vol: number) => void;
  onSetBayanVolume: (vol: number) => void;
  onSetLehraVolume: (vol: number) => void;
  onSetTanpuraVolume: (vol: number) => void;
  onSetClapsVolume: (vol: number) => void;
  onSetPadhantVolume: (vol: number) => void;
  onSetRoomReverb: (on: boolean) => void;
  onUpdateSpeedTrainer: (patch: Partial<SpeedTrainerConfig>) => void;
  onUpdateGapTrainer: (patch: Partial<GapTrainerConfig>) => void;
  onToggleBell: () => void;
  onOpenStageMode: () => void;
  onOpenMicCoach: () => void;
  onOpenCustomStrokes?: () => void;
  onUnlockLaya?: () => void;
  onTriggerDefaultEnding?: () => void;
  onCancelEnding?: () => void;
  onSetConcertRefHz?: (hz: 440 | 432) => void;
  onSetAudioProfile?: (profile: AudioRoomProfile) => void;
  onSetAcousticSpace?: (space: AcousticSpaceId) => void;
  onSetBinauralCrossfeed?: (enabled: boolean) => void;
  onSetHumanizeAmount?: (amount: number) => void;
  onToggleSurpeti?: () => void;
  onSetSurpetiVolume?: (vol: number) => void;
  onSetHapticSam?: (enabled: boolean) => void;
}

/**
 * Adaptive Responsive Studio Transport & 5-Layer Isolation Console:
 * - Desktop (>= 1024px): Single-row precision bar with inline 1-click Layer Isolation Pills
 *   (Tabla, Lehra, Tanpura, Claps, Padhant) + floating Studio Sound & Trainer popovers.
 * - Mobile & Tablet (< 1024px): Spacious zero-overflow thumb bar (Play, Lehra Only, BPM, Mixer)
 *   + full-width slide-up Bottom Sheet so zero controls ever clip or wrap awkwardly.
 */
export const RiyaazBottomBar: React.FC<RiyaazBottomBarProps> = ({
  taal,
  script,
  state,
  onPlayBaseTaal,
  onPlayLehraOnly,
  onStopPlayback,
  onSetBpm,
  onSetCountIn,
  onToggleTabla,
  onToggleLehra,
  onToggleTanpura,
  onToggleClaps,
  onTogglePadhant,
  onApplyPreset,
  onSetPadhantVoice,
  onSetLehra,
  onSetLehraRaga,
  onSetPitch,
  onSetFineTuneCents,
  onSetTanpuraTuning,
  onSetTanpuraSpeed,
  onSetDualTanpura,
  onSetSwarmandalMode,
  onSetSwarmandalVolume,
  onStrumSwarmandal,
  onSetManjeera,
  onNotify,
  onSetDayanVolume,
  onSetBayanVolume,
  onSetLehraVolume,
  onSetTanpuraVolume,
  onSetClapsVolume,
  onSetPadhantVolume,
  onSetRoomReverb,
  onUpdateSpeedTrainer,
  onUpdateGapTrainer,
  onToggleBell,
  onOpenStageMode,
  onOpenMicCoach,
  onOpenCustomStrokes,
  onUnlockLaya,
  onTriggerDefaultEnding,
  onCancelEnding,
  onSetConcertRefHz,
  onSetAudioProfile,
  onSetAcousticSpace,
  onSetBinauralCrossfeed,
  onSetHumanizeAmount,
  onToggleSurpeti,
  onSetSurpetiVolume,
  onSetHapticSam,
}) => {
  const tapTimesRef = useRef<number[]>([]);
  const footerRef = useRef<HTMLElement | null>(null);
  const [openPanel, setOpenPanel] = useState<'studio_sound' | 'trainer' | null>(null);
  const [soundTab, setSoundTab] = useState<'mix' | 'tone' | 'room'>('mix');
  const [autoMatchingTabla, setAutoMatchingTabla] = useState<boolean>(false);
  const [packStatus, setPackStatus] = useState<OfflinePackStatus | null>(null);
  const [cachingPack, setCachingPack] = useState(false);
  const [cacheProgress, setCacheProgress] = useState<{ done: number; total: number } | null>(null);

  useEffect(() => {
    if (openPanel !== 'studio_sound') return;
    let active = true;
    void getOfflineHdPackStatus().then((st) => {
      if (active) setPackStatus(st);
    });
    return () => {
      active = false;
    };
  }, [openPanel]);

  const t = UI_STRINGS[script];
  const scriptClass =
    script === 'kn' ? 'script-kn' : script === 'hi' ? 'script-hi' : 'script-en';

  useDismissiblePopover(footerRef, openPanel !== null, () => setOpenPanel(null));

  useEffect(() => {
    if (openPanel !== 'studio_sound' && autoMatchingTabla) {
      dayanPitchTuner.stop();
      setAutoMatchingTabla(false);
    }
  }, [openPanel, autoMatchingTabla]);

  useEffect(() => {
    return () => {
      dayanPitchTuner.stop();
    };
  }, []);

  const handleTapTempo = () => {
    const now = performance.now();
    const recent = tapTimesRef.current.filter((x) => now - x < 3000);
    recent.push(now);
    tapTimesRef.current = recent;

    if (recent.length >= 2) {
      let sumIntervals = 0;
      for (let i = 1; i < recent.length; i++) {
        sumIntervals += recent[i] - recent[i - 1];
      }
      const avgMs = sumIntervals / (recent.length - 1);
      onSetBpm(Math.round(60000 / avgMs));
    }
  };

  const taalName = getTaalNameInScript(taal, script);
  const lehraActive = state.lehraTimbre !== 'off';
  const timbreOptions = getLehraTimbreOptions(t);

  return (
    <footer
      ref={footerRef}
      className="fixed bottom-0 inset-x-0 z-30 studio-bar no-print"
      style={{
        borderTop: '1px solid var(--border-subtle)',
        paddingBottom: 'env(safe-area-inset-bottom, 0px)',
        paddingLeft: 'env(safe-area-inset-left, 0px)',
        paddingRight: 'env(safe-area-inset-right, 0px)',
      }}
    >
      {/* Live Gap-Cycle ("Sawaal-Jawaab") Indicator Strip when Active */}
      {state.isPlaying && state.inGapCycle && (
        <div
          className={`px-4 py-1 text-center text-xs font-bold ${scriptClass}`}
          style={{
            backgroundColor: 'var(--accent-tali)',
            color: '#ffffff',
          }}
        >
          ⚡ {t.gapActiveBanner}
        </div>
      )}

      {/* Responsive Slide-Up Sheet (Mobile/Tablet) / Floating Popover (Desktop) */}
      {openPanel && (
        <div
          className={`fixed inset-x-0 bottom-[56px] lg:inset-x-auto lg:bottom-16 lg:right-4 z-40 lg:w-[440px] ${
            openPanel === 'studio_sound' ? 'h-[470px] lg:h-[510px]' : ''
          } max-h-[78vh] overflow-y-auto rounded-t-2xl lg:rounded-2xl p-4`}
          style={{
            backgroundColor: 'var(--bg-surface)',
            border: '1px solid var(--border-strong)',
            boxShadow: 'var(--shadow-float)',
          }}
        >
          {openPanel === 'studio_sound' ? (
            <div className="space-y-3.5">
              <div
                className="sticky -top-4 z-10 -mx-4 px-4 pt-3 pb-2.5 space-y-2.5 border-b"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                <div className="flex items-center justify-between">
                  <span className={`text-xs font-bold ${scriptClass}`}>
                    {t.mixerTitle}
                  </span>
                  <button
                    type="button"
                    onClick={() => setOpenPanel(null)}
                    aria-label={t.closeBtn}
                    title={t.closeBtn}
                    className="p-1.5 rounded-lg hover:opacity-80"
                    style={{
                      backgroundColor: 'var(--bg-elevated)',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Scalable 3-Tab Studio Sound Switcher */}
                <div className="grid grid-cols-3 rounded-full p-0.5 gap-0.5 studio-pill-track">
                  {(
                    [
                      {
                        id: 'mix',
                        label:
                          script === 'kn'
                            ? 'ಮಿಕ್ಸ್ & ಪದರ'
                            : script === 'hi'
                              ? 'मिक्स व परत'
                              : 'Mix & Layers',
                      },
                      {
                        id: 'tone',
                        label:
                          script === 'kn'
                            ? 'ಶ್ರುತಿ & ಸ್ವರ'
                            : script === 'hi'
                              ? 'श्रुति व स्वर'
                              : 'Pitch & Tone',
                      },
                      {
                        id: 'room',
                        label:
                          script === 'kn'
                            ? 'ಕೊಠಡಿ & ಇತರೆ'
                            : script === 'hi'
                              ? 'कक्ष व अन्य'
                              : 'Room & More',
                      },
                    ] as const
                  ).map((tab) => {
                    const active = soundTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setSoundTab(tab.id)}
                        className={`py-1 px-2 rounded-full text-[11px] font-semibold transition-all whitespace-nowrap ${
                          active ? 'studio-pill-active' : 'hover:opacity-80'
                        }`}
                        style={{
                          color: active ? 'var(--accent-sam)' : 'var(--text-secondary)',
                        }}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* TAB 1: MIX & LAYERS (Presets + 5-Layer Toggles) */}
              <div className={soundTab === 'mix' ? 'space-y-3' : 'hidden'}>
              {/* 1-Click Riyaaz Mode Presets */}
              <div className="grid grid-cols-2 gap-1.5">
                {(
                  [
                    { id: 'lehra_only', label: t.presetLehraOnly },
                    { id: 'full_ensemble', label: t.presetFullEnsemble },
                    { id: 'tabla_solo', label: t.presetTablaSolo },
                    { id: 'padhant_claps', label: t.presetPadhantClaps },
                  ] as Array<{ id: RiyaazLayerPreset; label: string }>
                ).map((pr) => (
                  <button
                    key={pr.id}
                    type="button"
                    onClick={() => onApplyPreset(pr.id)}
                    className={`px-2.5 py-1.5 rounded-xl text-[11px] font-bold text-left transition-all ${scriptClass}`}
                    style={{
                      backgroundColor: 'var(--bg-elevated)',
                      color: 'var(--text-primary)',
                      border: '1px solid var(--border-subtle)',
                    }}
                  >
                    ▶ {pr.label}
                  </button>
                ))}
              </div>

              {/* 5 Independent Layer Toggle Pills (Especially Handy on Mobile/Tablet!) */}
              <LayerIsolationStrip
                t={t}
                state={state}
                scriptClass={scriptClass}
                variant="popover_wrap"
                onToggleTabla={onToggleTabla}
                onToggleLehra={onToggleLehra}
                onToggleTanpura={onToggleTanpura}
                onToggleClaps={onToggleClaps}
                onTogglePadhant={onTogglePadhant}
              />

              </div>

              {/* TAB 2: PITCH & TONE (Lehra, Raga, Sa, Fine-Tune, Dual Tanpura, Swarmandal) */}
              <div className={soundTab === 'tone' ? 'space-y-3' : 'hidden'}>
              {/* Lehra Instrument (Visual SVG Pills) */}
              <div>
                <label
                  className={`block text-[10px] font-bold mb-1.5 ${scriptClass}`}
                  style={{ color: 'var(--text-muted)' }}
                >
                  {t.lehraChannel}
                </label>
                <div className="grid grid-cols-3 gap-1.5">
                  {timbreOptions.map((opt) => {
                    const active = state.lehraTimbre === opt.id;
                    const visual = LEHRA_INSTRUMENT_COLORS[opt.id];
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => onSetLehra(opt.id)}
                        className={`inline-flex items-center justify-center gap-1 px-2 py-1.5 rounded-xl text-[11px] font-semibold transition-all ${scriptClass}`}
                        style={{
                          backgroundColor: active
                            ? visual.accent
                            : 'var(--bg-elevated)',
                          color: active ? '#fff' : visual.accent,
                          border: `1.5px solid ${
                            active ? visual.accent : 'var(--border-subtle)'
                          }`,
                        }}
                      >
                        <LehraInstrumentIcon instrument={opt.id} className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate">{opt.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Raga, Sa Pitch & Padhant Voice */}
              <div className="grid grid-cols-2 gap-2">

                <div>
                  <label
                    className={`block text-[10px] font-bold mb-1 ${scriptClass}`}
                    style={{ color: 'var(--text-muted)' }}
                  >
                    Raga
                  </label>
                  <select
                    value={state.lehraRaga}
                    onChange={(e) => onSetLehraRaga(e.target.value as LehraRagaId)}
                    className={`w-full rounded-lg px-2 py-1.5 text-xs font-bold outline-none ${scriptClass}`}
                    style={{
                      backgroundColor: 'var(--bg-elevated)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    {LEHRA_RAGAS.map((r) => (
                      <option key={r.id} value={r.id}>
                        {script === 'kn'
                          ? r.nameKn
                          : script === 'hi'
                            ? r.nameHi
                            : r.nameEn}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* 6-Ch / 7-Slider Responsive Studio Selectors (1-col on mobile so labels never crush!) */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <select
                  value={state.pitch}
                  onChange={(e) => onSetPitch(e.target.value as PitchName)}
                  title={`${formatPitchShrutiSummary(state.pitch, script)} (${SHRUTI_REFERENCE_BY_PITCH[state.pitch].recommendedFor[script]})`}
                  className={`rounded-lg px-2 py-1.5 text-xs font-bold outline-none ${scriptClass}`}
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    color: 'var(--text-primary)',
                  }}
                >
                  {PITCH_NAMES.map((p) => {
                    const sh = SHRUTI_REFERENCE_BY_PITCH[p];
                    return (
                      <option key={p} value={p}>
                        {p} · {sh.karnatic[script]} ({sh.hindustani[script]})
                      </option>
                    );
                  })}
                </select>

                <select
                  value={state.tanpuraTuning}
                  onChange={(e) => onSetTanpuraTuning(e.target.value as TanpuraTuning)}
                  className={`rounded-lg px-2 py-1.5 text-xs font-bold outline-none ${scriptClass}`}
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    color: 'var(--text-primary)',
                  }}
                >
                  {TANPURA_TUNING_OPTIONS.map((tn) => (
                    <option key={tn.id} value={tn.id}>
                      {t.tanpuraLabel}: {tn.shortLabel}
                    </option>
                  ))}
                </select>

                <select
                  value={state.padhantVoice}
                  onChange={(e) => onSetPadhantVoice(e.target.value as PadhantVoice)}
                  className={`rounded-lg px-2 py-1.5 text-xs font-bold outline-none ${scriptClass}`}
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    color: 'var(--text-primary)',
                  }}
                >
                  <option value="female">{t.voiceFemale}</option>
                  <option value="male">{t.voiceMale}</option>
                </select>
              </div>

              <div
                className={`text-[10.5px] font-semibold px-2 py-1 rounded-lg flex items-center justify-between gap-2 ${scriptClass}`}
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  color: 'var(--text-secondary)',
                }}
              >
                <span>{formatPitchShrutiSummary(state.pitch, script)}</span>
                <span style={{ color: 'var(--accent-tali)' }}>
                  {SHRUTI_REFERENCE_BY_PITCH[state.pitch].recommendedFor[script]}
                </span>
              </div>

              {/* iShala-Class Micro-Pitch (±50c) + 1-Click "Match My Tabla" + Dual Tanpura & Swarmandal */}
              <div
                className="rounded-xl p-2.5 space-y-2"
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className={`text-[11px] font-bold ${scriptClass}`}>
                    {t.finePitchLabel}{' '}
                    <strong style={{ color: 'var(--accent-sam)' }}>
                      {state.fineTuneCents > 0
                        ? `+${state.fineTuneCents}`
                        : state.fineTuneCents}
                      c
                    </strong>
                  </span>
                  <div className="flex items-center gap-1">
                    {state.fineTuneCents !== 0 && (
                      <button
                        type="button"
                        onClick={() => {
                          onSetFineTuneCents(0);
                          onNotify?.(`Fine-Pitch offset disabled — returned to standard ${state.pitch} (0c)`);
                        }}
                        className="px-2 py-0.5 rounded text-[10px] font-bold"
                        style={{
                          backgroundColor: 'var(--bg-surface)',
                          color: 'var(--accent-sam)',
                          border: '1px solid var(--border-subtle)',
                        }}
                        title="Disable micro-pitch offset (0c = standard concert tuning)"
                      >
                        Disable (Reset 0c)
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        if (autoMatchingTabla) {
                          dayanPitchTuner.stop();
                          setAutoMatchingTabla(false);
                          return;
                        }
                        setAutoMatchingTabla(true);
                        void dayanPitchTuner
                          .startAutoMatchAppToTabla(
                            state.pitch,
                            state.fineTuneCents,
                            (matched) => {
                              setAutoMatchingTabla(false);
                              dayanPitchTuner.stop();
                              onSetPitch(matched.pitch, matched.fineTuneCents);
                              const sign = matched.fineTuneCents >= 0 ? '+' : '';
                              onNotify?.(
                                `✓ Matched Tabla: Sa = ${matched.pitch} (${sign}${matched.fineTuneCents}c)`
                              );
                            },
                            state.concertRefHz
                          )
                          .catch(() => {
                            dayanPitchTuner.stop();
                            setAutoMatchingTabla(false);
                            onNotify?.('Microphone access denied for Match My Tabla.');
                          });
                      }}
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[10.5px] font-bold"
                      style={{
                        backgroundColor: autoMatchingTabla
                          ? 'var(--accent-sam)'
                          : 'var(--bg-surface)',
                        color: autoMatchingTabla ? '#fff' : 'var(--accent-sam)',
                        border: '1px solid var(--accent-sam)',
                      }}
                    >
                      <Sparkles className="w-3 h-3" />
                      <span className={scriptClass}>
                        {autoMatchingTabla ? t.strikeNaPrompt : t.matchMyTablaBtn}
                      </span>
                    </button>
                  </div>
                </div>

                <input
                  type="range"
                  min={-50}
                  max={50}
                  step={1}
                  value={state.fineTuneCents}
                  onChange={(e) => onSetFineTuneCents(Number(e.target.value))}
                  className="w-full accent-[var(--accent-sam)] cursor-pointer"
                />

                <div className="grid grid-cols-2 gap-1.5 pt-0.5">
                  <select
                    value={state.tanpuraSpeed}
                    onChange={(e) =>
                      onSetTanpuraSpeed(e.target.value as TanpuraSpeed)
                    }
                    className="rounded-lg px-2 py-1 text-[11px] font-bold outline-none"
                    style={{
                      backgroundColor: 'var(--bg-surface)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    {TANPURA_SPEED_OPTIONS.map((sp) => (
                      <option key={sp.id} value={sp.id}>
                        Tanpura Speed: {sp.label}
                      </option>
                    ))}
                  </select>

                  <label
                    className="inline-flex items-center justify-between px-2 py-1 rounded-lg text-[11px] font-bold cursor-pointer"
                    style={{
                      backgroundColor: state.dualTanpuraEnabled
                        ? 'var(--accent-tali-soft)'
                        : 'var(--bg-surface)',
                      color: state.dualTanpuraEnabled
                        ? 'var(--accent-tali)'
                        : 'var(--text-primary)',
                    }}
                  >
                    <span className={scriptClass}>{t.dualTanpuraLabel}</span>
                    <input
                      type="checkbox"
                      checked={state.dualTanpuraEnabled}
                      onChange={(e) => onSetDualTanpura(e.target.checked)}
                      className="accent-[var(--accent-tali)]"
                    />
                  </label>

                  {onToggleSurpeti && (
                    <label
                      className={`col-span-2 inline-flex items-center justify-between px-2 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${scriptClass}`}
                      style={{
                        backgroundColor: state.surpetiOn
                          ? 'var(--accent-sam-soft)'
                          : 'var(--bg-surface)',
                        color: state.surpetiOn
                          ? 'var(--accent-sam)'
                          : 'var(--text-primary)',
                      }}
                    >
                      <span>{t.surpetiToggleLabel} · {state.tanpuraTuning}</span>
                      <input
                        type="checkbox"
                        checked={state.surpetiOn}
                        onChange={() => onToggleSurpeti()}
                        className="accent-[var(--accent-sam)]"
                      />
                    </label>
                  )}
                </div>

                <div className="grid grid-cols-3 gap-1.5 items-center pt-0.5">
                  <select
                    value={state.swarmandalMode}
                    onChange={(e) =>
                      onSetSwarmandalMode(e.target.value as SwarmandalMode)
                    }
                    className="col-span-2 rounded-lg px-2 py-1 text-[11px] font-bold outline-none"
                    style={{
                      backgroundColor: 'var(--bg-surface)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    <option value="off">Swarmandal: Off</option>
                    <option value="every_sam">Swarmandal: Every Sam</option>
                    <option value="every_2">Swarmandal: Every 2 Cycles</option>
                    <option value="every_4">Swarmandal: Every 4 Cycles</option>
                  </select>

                  <button
                    type="button"
                    onClick={onStrumSwarmandal}
                    className={`px-2 py-1 rounded-lg text-[11px] font-bold ${scriptClass}`}
                    style={{
                      backgroundColor: 'var(--bg-surface)',
                      color: 'var(--accent-tali)',
                      border: '1px solid var(--border-subtle)',
                    }}
                  >
                    {t.strumBtn}
                  </button>
                </div>
              </div>
              </div>

              {/* 6-Channel Matched Volume Faders (Shown in Mix & Layers tab) */}
              <div
                className={soundTab === 'mix' ? 'space-y-1.5 pt-2' : 'hidden'}
                style={{ borderTop: '1px solid var(--border-subtle)' }}
              >
                {(
                  [
                    {
                      label: t.dayanChannel,
                      val: state.dayanVolume,
                      max: 1.25,
                      set: onSetDayanVolume,
                    },
                    {
                      label: t.bayanChannel,
                      val: state.bayanVolume,
                      max: 1.25,
                      set: onSetBayanVolume,
                    },
                    {
                      label: t.lehraChannel,
                      val: state.lehraVolume,
                      max: 1.0,
                      set: onSetLehraVolume,
                    },
                    {
                      label: t.tanpuraChannel,
                      val: state.tanpuraVolume,
                      max: 1.0,
                      set: onSetTanpuraVolume,
                    },
                    ...(onSetSurpetiVolume
                      ? [
                          {
                            label: t.surpetiChannel,
                            val: state.surpetiVolume,
                            max: 1.0,
                            set: onSetSurpetiVolume,
                          },
                        ]
                      : []),
                    {
                      label: t.swarmandalChannel,
                      val: state.swarmandalVolume,
                      max: 1.0,
                      set: onSetSwarmandalVolume,
                    },
                    {
                      label: t.layerClaps,
                      val: state.clapsVolume,
                      max: 1.25,
                      set: onSetClapsVolume,
                    },
                    {
                      label: t.layerPadhant,
                      val: state.padhantVolume,
                      max: 1.25,
                      set: onSetPadhantVolume,
                    },
                  ] as const
                ).map((ch) => (
                  <div
                    key={ch.label}
                    className="flex items-center justify-between gap-2"
                  >
                    <span
                      className={`text-[11px] font-medium w-28 truncate ${scriptClass}`}
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {ch.label}
                    </span>
                    <input
                      type="range"
                      min={0}
                      max={ch.max}
                      step={0.02}
                      value={ch.val}
                      onChange={(e) => ch.set(Number(e.target.value))}
                      className="flex-1 accent-[var(--accent-sam)] cursor-pointer"
                    />
                    <span className="text-[10px] font-mono-beat w-9 text-right">
                      {formatNumberInScript(
                        Math.round((ch.val / ch.max) * 100),
                        script
                      )}
                      %
                    </span>
                  </div>
                ))}
              </div>

              {/* TAB 3: ROOM & MORE (Audio Profile, Acoustic Space, Binaural, Humanize, Haptic, Offline Pack) */}
              <div className={soundTab === 'room' ? 'space-y-3' : 'hidden'}>
                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {onSetAudioProfile && (
                      <div
                        className="inline-flex rounded-lg p-0.5 gap-0.5"
                        style={{
                          backgroundColor: 'var(--bg-elevated)',
                          border: '1px solid var(--border-subtle)',
                        }}
                      >
                        {(
                          [
                            { id: 'acoustic_room', label: t.audioProfileRoom },
                            { id: 'dry_earphones', label: t.audioProfileDry },
                            { id: 'phone_speaker', label: t.audioProfilePhone },
                          ] as const
                        ).map((prof) => {
                          const active = state.audioProfile === prof.id;
                          return (
                            <button
                              key={prof.id}
                              type="button"
                              onClick={() => onSetAudioProfile(prof.id)}
                              className={`px-2 py-0.5 rounded text-[10.5px] font-bold ${scriptClass}`}
                              style={{
                                backgroundColor: active ? 'var(--accent-sam)' : 'transparent',
                                color: active ? '#fff' : 'var(--text-secondary)',
                              }}
                            >
                              {prof.label}
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {onSetConcertRefHz && (
                      <div
                        className="inline-flex rounded-lg p-0.5 gap-0.5"
                        style={{
                          backgroundColor: 'var(--bg-elevated)',
                          border: '1px solid var(--border-subtle)',
                        }}
                      >
                        {([440, 432] as const).map((hz) => {
                          const active = state.concertRefHz === hz;
                          return (
                            <button
                              key={hz}
                              type="button"
                              onClick={() => onSetConcertRefHz(hz)}
                              className="px-1.5 py-0.5 rounded text-[10.5px] font-bold"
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

                    <label className="inline-flex items-center gap-1 text-[10.5px] cursor-pointer ml-1">
                      <input
                        type="checkbox"
                        checked={state.roomReverbOn}
                        onChange={(e) => onSetRoomReverb(e.target.checked)}
                        className="accent-[var(--accent-sam)]"
                      />
                      <span className={scriptClass}>{t.roomAcousticLabel}</span>
                    </label>
                  </div>

                  {/* Tier 3: 3 Acoustic Spaces + Binaural IEM Crossfeed + Living Accompanist Humanize */}
                  {(onSetAcousticSpace || onSetBinauralCrossfeed || onSetHumanizeAmount) && (
                    <div
                      className="w-full space-y-2 pt-2"
                      style={{ borderTop: '1px solid var(--border-subtle)' }}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-1.5">
                        {onSetAcousticSpace && (
                          <div
                            className="inline-flex rounded-lg p-0.5 gap-0.5"
                            style={{
                              backgroundColor: 'var(--bg-elevated)',
                              border: '1px solid var(--border-subtle)',
                            }}
                          >
                            {(
                              [
                                { id: 'practice_room', label: t.spacePracticeRoom },
                                { id: 'baithak_hall', label: t.spaceBaithakHall },
                                { id: 'darbar_hall', label: t.spaceDarbarHall },
                              ] as const
                            ).map((sp) => {
                              const active = state.acousticSpace === sp.id && state.roomReverbOn;
                              return (
                                <button
                                  key={sp.id}
                                  type="button"
                                  onClick={() => onSetAcousticSpace(sp.id)}
                                  className={`px-2 py-0.5 rounded text-[10px] font-bold ${scriptClass}`}
                                  style={{
                                    backgroundColor: active ? 'var(--accent-tali)' : 'transparent',
                                    color: active ? '#fff' : 'var(--text-secondary)',
                                  }}
                                >
                                  {sp.label}
                                </button>
                              );
                            })}
                          </div>
                        )}

                        {onSetBinauralCrossfeed && (
                          <label className={`inline-flex items-center gap-1 text-[10.5px] font-semibold cursor-pointer ${scriptClass}`}>
                            <input
                              type="checkbox"
                              checked={state.binauralCrossfeedOn}
                              onChange={(e) => onSetBinauralCrossfeed(e.target.checked)}
                              className="accent-[var(--accent-sam)]"
                            />
                            <span>{t.iemCrossfeedLabel}</span>
                          </label>
                        )}
                      </div>

                      {onSetHumanizeAmount && (
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`text-[10.5px] font-semibold whitespace-nowrap ${scriptClass}`}
                            style={{ color: 'var(--text-secondary)' }}
                          >
                            {t.livingFeelLabel}
                          </span>
                          <span className={`text-[9.5px] ${scriptClass}`} style={{ color: 'var(--text-muted)' }}>
                            {t.livingStrictLabel}
                          </span>
                          <input
                            type="range"
                            min={0}
                            max={100}
                            step={5}
                            value={state.humanizeAmount}
                            onChange={(e) => onSetHumanizeAmount(Number(e.target.value))}
                            aria-label="Living Accompanist Humanize Amount"
                            className="flex-1 accent-[var(--accent-sam)] cursor-pointer"
                          />
                          <span className={`text-[9.5px] ${scriptClass}`} style={{ color: 'var(--text-muted)' }}>
                            {t.livingUstadLabel} ({formatNumberInScript(state.humanizeAmount, script)}%)
                          </span>
                        </div>
                      )}

                      {packStatus?.supported && (
                        <div className={`flex items-center justify-between gap-2 text-[10.5px] ${scriptClass}`}>
                          <span style={{ color: 'var(--text-secondary)' }}>
                            {t.hdOfflinePackLabel}{' '}
                            <strong style={{ color: packStatus.isComplete ? 'var(--accent-tali)' : 'var(--text-primary)' }}>
                              {cachingPack && cacheProgress
                                ? `${formatNumberInScript(cacheProgress.done, script)}/${formatNumberInScript(cacheProgress.total, script)}`
                                : `${formatNumberInScript(packStatus.cachedCount, script)}/${formatNumberInScript(packStatus.totalCount, script)}`}
                            </strong>
                          </span>
                          {!packStatus.isComplete && (
                            <button
                              type="button"
                              disabled={cachingPack}
                              onClick={() => {
                                setCachingPack(true);
                                void downloadOfflineHdPack((done, total) => {
                                  setCacheProgress({ done, total });
                                }).then((next) => {
                                  setPackStatus(next);
                                  setCachingPack(false);
                                  setCacheProgress(null);
                                  onNotify?.(
                                    next.isComplete
                                      ? `✓ All ${next.totalCount} HD studio audio stems cached offline!`
                                      : `Cached ${next.cachedCount}/${next.totalCount} stems.`
                                  );
                                });
                              }}
                              className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${scriptClass}`}
                              style={{
                                backgroundColor: 'var(--accent-sam-soft)',
                                color: 'var(--accent-sam)',
                                border: '1px solid var(--accent-sam)',
                              }}
                            >
                              {cachingPack ? '...' : t.cacheOfflineBtn}
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  )}

                  <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => onSetManjeera(!state.manjeeraEnabled)}
                    className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-bold ${scriptClass}`}
                    style={{
                      backgroundColor: state.manjeeraEnabled
                        ? 'var(--accent-tali-soft)'
                        : 'var(--bg-elevated)',
                      color: state.manjeeraEnabled
                        ? 'var(--accent-tali)'
                        : 'var(--text-muted)',
                    }}
                  >
                    <span>{t.manjeeraLabel}</span>
                  </button>

                  <button
                    type="button"
                    onClick={onToggleBell}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold ${scriptClass}`}
                    style={{
                      backgroundColor: state.metronomeBell
                        ? 'var(--accent-tali-soft)'
                        : 'var(--bg-elevated)',
                      color: state.metronomeBell
                        ? 'var(--accent-tali)'
                        : 'var(--text-muted)',
                    }}
                  >
                    {state.metronomeBell ? (
                      <Bell className="w-3.5 h-3.5" />
                    ) : (
                      <BellOff className="w-3.5 h-3.5" />
                    )}
                    <span>{t.samBellLabel}</span>
                  </button>

                  {onSetHapticSam && (
                    <button
                      type="button"
                      onClick={() => onSetHapticSam(!state.hapticSamEnabled)}
                      className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-lg text-xs font-bold ${scriptClass}`}
                      style={{
                        backgroundColor: state.hapticSamEnabled
                          ? 'var(--accent-sam-soft)'
                          : 'var(--bg-elevated)',
                        color: state.hapticSamEnabled
                          ? 'var(--accent-sam)'
                          : 'var(--text-muted)',
                      }}
                    >
                      <span aria-hidden="true">📳</span>
                      <span>{t.hapticSamLabel}</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Mobile Quick Access Row (Count-In, Trainer, Mic Coach, Stage Mode) */}
              <div
                className="flex lg:hidden flex-wrap items-center justify-between gap-1.5 pt-2"
                style={{ borderTop: '1px solid var(--border-subtle)' }}
              >
                <button
                  type="button"
                  onClick={() => onSetCountIn(!state.countInEnabled)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-bold ${scriptClass}`}
                  style={{
                    backgroundColor: state.countInEnabled
                      ? 'var(--accent-tali-soft)'
                      : 'var(--bg-elevated)',
                    color: state.countInEnabled
                      ? 'var(--accent-tali)'
                      : 'var(--text-secondary)',
                  }}
                >
                  {t.countInLabel}
                </button>

                <button
                  type="button"
                  onClick={() => setOpenPanel('trainer')}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-bold ${scriptClass}`}
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    color: 'var(--text-primary)',
                  }}
                >
                  {t.speedTrainerBtn} / Gap
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setOpenPanel(null);
                    onOpenStageMode();
                  }}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-bold ${scriptClass}`}
                  style={{
                    backgroundColor: 'var(--text-primary)',
                    color: 'var(--bg-canvas)',
                  }}
                >
                  {t.baithakStageBtn}
                </button>
              </div>

              {onOpenCustomStrokes && (
                <button
                  type="button"
                  onClick={() => {
                    setOpenPanel(null);
                    onOpenCustomStrokes();
                  }}
                  className={`w-full text-left pt-2 text-xs font-bold hover:opacity-85 ${scriptClass}`}
                  style={{
                    color: 'var(--accent-sam)',
                    borderTop: '1px solid var(--border-subtle)',
                  }}
                >
                  {t.customStrokesLink}
                </button>
              )}
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className={`text-xs font-bold ${scriptClass}`}>
                  {t.speedTrainerTitle} & {t.gapTrainerTitle}
                </span>
                <button
                  type="button"
                  onClick={() => setOpenPanel(null)}
                  aria-label={t.closeBtn}
                  title={t.closeBtn}
                  className="p-1.5 rounded-lg hover:opacity-80"
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* 0. Classical 6-Zone Laya Quick Jump (12–420 BPM) */}
              <div className="space-y-1.5">
                <span className="text-[10.5px] font-bold" style={{ color: 'var(--text-muted)' }}>
                  Classical Laya Tempo Zones (12–420 BPM)
                </span>
                <div className="grid grid-cols-3 gap-1.5">
                  {[
                    { label: 'Ati-Vilambit · 24', bpm: 24 },
                    { label: 'Vilambit · 48', bpm: 48 },
                    { label: 'Madhya · 96', bpm: 96 },
                    { label: 'Drut · 190', bpm: 190 },
                    { label: 'Ati-Drut · 300', bpm: 300 },
                    { label: 'Jhalla · 380', bpm: 380 },
                  ].map((z) => (
                    <button
                      key={z.bpm}
                      type="button"
                      onClick={() => onSetBpm(z.bpm)}
                      className="px-2 py-1.5 rounded-lg text-[11px] font-bold transition-colors"
                      style={{
                        backgroundColor:
                          Math.abs(state.bpm - z.bpm) <= 8
                            ? 'var(--accent-sam)'
                            : 'var(--bg-elevated)',
                        color:
                          Math.abs(state.bpm - z.bpm) <= 8
                            ? '#ffffff'
                            : 'var(--text-primary)',
                      }}
                    >
                      {z.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* 1. Auto-Accelerate Speed Trainer */}
              <div className="space-y-2.5">
                <label className="flex items-center justify-between text-xs font-semibold cursor-pointer">
                  <span className={scriptClass} style={{ color: 'var(--accent-sam)' }}>
                    {t.speedTrainerEnable}
                  </span>
                  <input
                    type="checkbox"
                    checked={state.speedTrainer.enabled}
                    onChange={(e) =>
                      onUpdateSpeedTrainer({ enabled: e.target.checked })
                    }
                    className="accent-[var(--accent-sam)] w-4 h-4"
                  />
                </label>

                {/* 6-Ch / 7-Slider Responsive Studio Selectors (1-col on mobile so labels never crush!) */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <div>
                    <label
                      className={`block text-[10px] mb-1 ${scriptClass}`}
                      style={{ color: 'var(--text-muted)' }}
                    >
                      {t.speedStepLabel}
                    </label>
                    <select
                      value={state.speedTrainer.stepBpm}
                      onChange={(e) =>
                        onUpdateSpeedTrainer({ stepBpm: Number(e.target.value) })
                      }
                      className="w-full rounded-lg px-2 py-1.5 text-xs font-bold"
                      style={{
                        backgroundColor: 'var(--bg-elevated)',
                        color: 'var(--text-primary)',
                      }}
                    >
                      <option value={2}>+2</option>
                      <option value={5}>+5</option>
                      <option value={10}>+10</option>
                    </select>
                  </div>

                  <div>
                    <label
                      className={`block text-[10px] mb-1 ${scriptClass}`}
                      style={{ color: 'var(--text-muted)' }}
                    >
                      {t.speedEveryAvartanLabel}
                    </label>
                    <select
                      value={state.speedTrainer.everyAvartans}
                      onChange={(e) =>
                        onUpdateSpeedTrainer({
                          everyAvartans: Number(e.target.value),
                        })
                      }
                      className="w-full rounded-lg px-2 py-1.5 text-xs font-bold"
                      style={{
                        backgroundColor: 'var(--bg-elevated)',
                        color: 'var(--text-primary)',
                      }}
                    >
                      <option value={2}>{formatNumberInScript(2, script)}×</option>
                      <option value={4}>{formatNumberInScript(4, script)}×</option>
                      <option value={8}>{formatNumberInScript(8, script)}×</option>
                    </select>
                  </div>

                  <div>
                    <label
                      className={`block text-[10px] mb-1 ${scriptClass}`}
                      style={{ color: 'var(--text-muted)' }}
                    >
                      {t.speedTargetBpmLabel}
                    </label>
                    <input
                      type="number"
                      min={20}
                      max={420}
                      step={5}
                      value={state.speedTrainer.targetBpm}
                      onChange={(e) =>
                        onUpdateSpeedTrainer({
                          targetBpm: Number(e.target.value),
                        })
                      }
                      className="w-full rounded-lg px-2 py-1.5 text-xs font-bold outline-none"
                      style={{
                        backgroundColor: 'var(--bg-elevated)',
                        color: 'var(--text-primary)',
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* 2. Sawaal–Jawaab Mute-Cycle Gap Laya Trainer */}
              <div
                className="space-y-2.5 pt-3"
                style={{ borderTop: '1px solid var(--border-subtle)' }}
              >
                <label className="flex items-center justify-between text-xs font-semibold cursor-pointer">
                  <span className={scriptClass} style={{ color: 'var(--accent-tali)' }}>
                    {t.gapTrainerEnable}
                  </span>
                  <input
                    type="checkbox"
                    checked={state.gapTrainer.enabled}
                    onChange={(e) =>
                      onUpdateGapTrainer({ enabled: e.target.checked })
                    }
                    className="accent-[var(--accent-tali)] w-4 h-4"
                  />
                </label>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label
                      className={`block text-[10px] mb-1 ${scriptClass}`}
                      style={{ color: 'var(--text-muted)' }}
                    >
                      Play Cycles ({t.avartan})
                    </label>
                    <select
                      value={state.gapTrainer.playAvartans}
                      onChange={(e) =>
                        onUpdateGapTrainer({
                          playAvartans: Number(e.target.value),
                        })
                      }
                      className="w-full rounded-lg px-2 py-1.5 text-xs font-bold"
                      style={{
                        backgroundColor: 'var(--bg-elevated)',
                        color: 'var(--text-primary)',
                      }}
                    >
                      <option value={1}>1 {t.avartan}</option>
                      <option value={2}>2 {t.avartan}</option>
                      <option value={4}>4 {t.avartan}</option>
                    </select>
                  </div>

                  <div>
                    <label
                      className={`block text-[10px] mb-1 ${scriptClass}`}
                      style={{ color: 'var(--text-muted)' }}
                    >
                      Silent Gap Cycles (Lehra ON)
                    </label>
                    <select
                      value={state.gapTrainer.muteAvartans}
                      onChange={(e) =>
                        onUpdateGapTrainer({
                          muteAvartans: Number(e.target.value),
                        })
                      }
                      className="w-full rounded-lg px-2 py-1.5 text-xs font-bold"
                      style={{
                        backgroundColor: 'var(--bg-elevated)',
                        color: 'var(--text-primary)',
                      }}
                    >
                      <option value={1}>1 {t.avartan}</option>
                      <option value={2}>2 {t.avartan}</option>
                      <option value={4}>4 {t.avartan}</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* MAIN SINGLE-ROW RESPONSIVE TRANSPORT CONSOLE */}
      <div className="max-w-[1440px] mx-auto h-[56px] px-2 sm:px-4 flex items-center justify-between gap-1 sm:gap-1.5 whitespace-nowrap">
        {/* Left: Play/Stop + 1-Click Lehra Only (on Mobile) + Beat Counter */}
        <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => onSetCountIn(!state.countInEnabled)}
            className={`hidden xl:inline-flex items-center gap-1 px-2 py-1.5 rounded-lg text-[11px] font-bold ${scriptClass}`}
            style={{
              backgroundColor: state.countInEnabled
                ? 'var(--accent-tali-soft)'
                : 'var(--bg-elevated)',
              color: state.countInEnabled
                ? 'var(--accent-tali)'
                : 'var(--text-muted)',
              border: '1px solid var(--border-subtle)',
            }}
            title={t.countInLabel}
          >
            <Timer className="w-3.5 h-3.5" />
            <span>{formatNumberInScript('1-4', script)}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              if (state.isPlaying) onStopPlayback();
              else onPlayBaseTaal();
            }}
            className={`inline-flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl text-xs font-bold text-white shadow-xs transition-transform active:scale-95 ${scriptClass}`}
            style={{ backgroundColor: 'var(--accent-sam)' }}
          >
            {state.isPlaying ? (
              <>
                <Square className="w-3.5 h-3.5 fill-current" />
                <span>{t.stopPlayback}</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 fill-current" />
                <span className="sm:hidden">{t.playShortBtn}</span>
                <span className="hidden sm:inline">{t.playTaalBtn}</span>
              </>
            )}
          </button>

          {state.isPlaying &&
            state.mode === 'theka' &&
            onTriggerDefaultEnding && (
              <button
                type="button"
                onClick={() => {
                  if (state.pendingEnding?.active && onCancelEnding) {
                    onCancelEnding();
                  } else {
                    onTriggerDefaultEnding();
                  }
                }}
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-[11px] font-extrabold transition-all shrink-0 ${scriptClass}`}
                style={{
                  backgroundColor: state.pendingEnding?.active
                    ? '#b45309'
                    : 'var(--accent-tali-soft)',
                  color: state.pendingEnding?.active
                    ? '#ffffff'
                    : 'var(--accent-tali)',
                  border: '1px solid var(--accent-tali)',
                }}
                title={
                  state.pendingEnding?.active
                    ? t.cancelEndingBtn
                    : t.endWithTihaiBtn
                }
              >
                <Flag className="w-3 h-3" />
                <span className="hidden sm:inline">
                  {state.pendingEnding?.active
                    ? state.pendingEnding.phase === 'playing_ending'
                      ? t.endingPlayingBanner
                      : t.endingCueCountdown(state.pendingEnding.beatsUntilStart)
                    : 'End → Sam'}
                </span>
              </button>
            )}

          {/* Quick "Lehra Only" Button on Mobile/Tablet where inline pills collapse */}
          <button
            type="button"
            onClick={onPlayLehraOnly}
            className={`lg:hidden inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold ${scriptClass}`}
            style={{
              backgroundColor:
                lehraActive && !state.tablaEnabled
                  ? 'var(--accent-tali)'
                  : 'var(--bg-elevated)',
              color:
                lehraActive && !state.tablaEnabled
                  ? '#ffffff'
                  : 'var(--text-primary)',
              border: '1px solid var(--border-subtle)',
            }}
            title={t.playLehraOnlyBtn}
          >
            <Radio className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{t.layerLehra}</span>
          </button>

          <div
            className={`${
              state.isPlaying ? 'flex' : 'hidden sm:flex'
            } px-1.5 sm:px-2 py-1.5 rounded-xl items-center gap-1 sm:gap-1.5 text-[11px] sm:text-xs ${scriptClass}`}
            style={{
              backgroundColor: 'var(--bg-elevated)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <span
              className="w-2 h-2 rounded-full shrink-0"
              style={{
                backgroundColor: state.isCountingIn
                  ? 'var(--accent-tali)'
                  : state.isPlaying && state.currentMatra === 1
                    ? 'var(--accent-sam)'
                    : state.isPlaying
                      ? 'var(--accent-tali)'
                      : 'var(--border-strong)',
              }}
            />
            <span className="font-bold" style={{ color: 'var(--text-primary)' }}>
              {state.isCountingIn
                ? formatNumberInScript(state.countInBeat, script)
                : state.isPlaying
                  ? `${formatNumberInScript(state.currentMatra, script)}/${formatNumberInScript(taal.matras, script)}`
                  : `${taalName}`}
            </span>
          </div>
        </div>

        {/* Center: BPM Controls + Inline 5-Layer Isolation Pills (Desktop >= 1024px) */}
        <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => onSetBpm(state.bpm - 5)}
            className="px-2 py-1.5 rounded-lg text-xs font-mono-beat font-bold min-w-[30px]"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              color: 'var(--text-secondary)',
            }}
          >
            −{formatNumberInScript(5, script)}
          </button>

          <input
            type="range"
            min={state.layaLock ? Math.max(12, state.layaLock.min) : 12}
            max={state.layaLock ? Math.min(420, state.layaLock.max) : 420}
            value={state.bpm}
            onChange={(e) => onSetBpm(Number(e.target.value))}
            className="hidden md:inline-block w-16 xl:w-20 accent-[var(--accent-sam)] cursor-pointer"
          />

          <span
            className={`text-xs font-bold min-w-[34px] text-center ${scriptClass}`}
            style={{ color: 'var(--text-primary)' }}
            title={
              state.layaLock
                ? `${t.layaLockedBadge}: ${state.layaLock.min}–${state.layaLock.max} BPM`
                : t.bpmUnit
            }
          >
            {formatNumberInScript(state.bpm, script)}
          </span>

          {state.layaLock && onUnlockLaya && (
            <button
              type="button"
              onClick={onUnlockLaya}
              className="hidden lg:inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md text-[10px] font-bold"
              style={{
                backgroundColor: 'var(--accent-tali-soft)',
                color: 'var(--accent-tali)',
                border: '1px solid var(--accent-tali)',
              }}
              title={`${state.layaLock.label} (${state.layaLock.min}–${state.layaLock.max} BPM) — ${t.unlockLayaBtn}`}
            >
              <Lock className="w-2.5 h-2.5" />
              <span>{state.layaLock.min}–{state.layaLock.max}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => onSetBpm(state.bpm + 5)}
            className="px-2 py-1.5 rounded-lg text-xs font-mono-beat font-bold min-w-[30px]"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              color: 'var(--text-secondary)',
            }}
          >
            +{formatNumberInScript(5, script)}
          </button>

          <button
            type="button"
            onClick={handleTapTempo}
            className={`hidden xl:inline-block px-2 py-1 rounded-lg text-[11px] font-bold ${scriptClass}`}
            style={{
              backgroundColor: 'var(--bg-elevated)',
              color: 'var(--text-secondary)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            {t.tapTempo}
          </button>

          {/* Desktop 5-Layer Direct Isolation Pills! */}
          <LayerIsolationStrip
            t={t}
            state={state}
            scriptClass={scriptClass}
            variant="desktop_pills"
            onToggleTabla={onToggleTabla}
            onToggleLehra={onToggleLehra}
            onToggleTanpura={onToggleTanpura}
            onToggleClaps={onToggleClaps}
            onTogglePadhant={onTogglePadhant}
          />
        </div>

        {/* Right: Sa Pitch + Trainer + Studio Mixer + Mic Coach + Stage Mode */}
        <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
          <div className="hidden sm:inline-flex items-center gap-1">
            <select
              value={state.pitch}
              onChange={(e) => {
                if (e.target.value === '__reset_fine__') {
                  onSetFineTuneCents(0);
                  onNotify?.(`Fine-Pitch disabled — Sa set to standard ${state.pitch} (0c)`);
                  return;
                }
                onSetPitch(e.target.value as PitchName);
              }}
              title={
                state.fineTuneCents !== 0
                  ? `Tuned ${state.fineTuneCents > 0 ? '+' : ''}${state.fineTuneCents} cents from standard ${state.pitch} (100c = 1 semitone). Select Reset to disable.`
                  : `Standard concert Sa = ${state.pitch} (0c)`
              }
              className={`min-w-[70px] rounded-lg px-2 py-1.5 text-xs font-bold outline-none ${scriptClass}`}
              style={{
                backgroundColor: 'var(--bg-elevated)',
                color: 'var(--text-primary)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              {state.fineTuneCents !== 0 && (
                <option value="__reset_fine__">
                  ↺ Reset to {state.pitch} (Disable {state.fineTuneCents > 0 ? '+' : ''}
                  {state.fineTuneCents}c)
                </option>
              )}
              {PITCH_NAMES.map((p) => (
                <option key={p} value={p}>
                  {t.tonicSa}:{p}
                  {p === state.pitch && state.fineTuneCents !== 0
                    ? `${state.fineTuneCents > 0 ? '+' : ''}${state.fineTuneCents}c`
                    : ''}
                </option>
              ))}
            </select>

            {state.fineTuneCents !== 0 && (
              <button
                type="button"
                onClick={() => {
                  onSetFineTuneCents(0);
                  onNotify?.(`Fine-Pitch disabled — Sa set to standard ${state.pitch} (0c)`);
                }}
                title={`Click to disable ${state.fineTuneCents > 0 ? '+' : ''}${state.fineTuneCents}c micro-tune offset and return to standard ${state.pitch} (0c)`}
                aria-label="Disable fine-pitch offset"
                className="px-1.5 py-1 rounded-lg text-[10px] font-extrabold transition-colors hover:opacity-85"
                style={{
                  backgroundColor: 'var(--accent-sam-soft)',
                  color: 'var(--accent-sam)',
                  border: '1px solid var(--accent-sam)',
                }}
              >
                0c ✕
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() =>
              setOpenPanel((p) => (p === 'trainer' ? null : 'trainer'))
            }
            aria-label={t.speedTrainerBtn}
            title={`${t.speedTrainerBtn} & Gap Trainer`}
            className={`hidden md:inline-flex items-center gap-1 px-2 py-1.5 rounded-lg text-[11px] font-bold ${scriptClass}`}
            style={{
              backgroundColor:
                state.speedTrainer.enabled || state.gapTrainer.enabled
                  ? 'var(--accent-tali)'
                  : openPanel === 'trainer'
                    ? 'var(--accent-sam-soft)'
                    : 'var(--bg-elevated)',
              color:
                state.speedTrainer.enabled || state.gapTrainer.enabled
                  ? '#fff'
                  : openPanel === 'trainer'
                    ? 'var(--accent-sam)'
                    : 'var(--text-secondary)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <Gauge className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={() =>
              setOpenPanel((p) => (p === 'studio_sound' ? null : 'studio_sound'))
            }
            aria-label={t.mixerBtn}
            title={t.mixerBtn}
            className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold ${scriptClass}`}
            style={{
              backgroundColor:
                openPanel === 'studio_sound'
                  ? 'var(--accent-sam)'
                  : 'var(--accent-sam-soft)',
              color:
                openPanel === 'studio_sound' ? '#fff' : 'var(--accent-sam)',
              border: '1px solid var(--accent-sam)',
            }}
          >
            <Sliders className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{t.mixerBtn}</span>
          </button>

          <button
            type="button"
            onClick={onOpenMicCoach}
            aria-label={t.micCoachBtn}
            title={t.micCoachBtn}
            className="hidden md:inline-flex items-center p-1.5 rounded-lg"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              color: 'var(--text-secondary)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <Mic className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={() => {
              setOpenPanel(null);
              onOpenStageMode();
            }}
            aria-label={t.baithakStageBtn}
            title={`${t.baithakStageBtn} (F)`}
            className={`inline-flex items-center gap-1 p-1.5 sm:px-2.5 sm:py-1.5 rounded-lg text-xs font-bold shrink-0 ${scriptClass}`}
            style={{
              backgroundColor: 'var(--text-primary)',
              color: 'var(--bg-canvas)',
            }}
          >
            <Maximize2 className="w-3.5 h-3.5" />
            <span className="hidden 2xl:inline">{t.baithakStageBtn}</span>
          </button>
        </div>
      </div>
    </footer>
  );
};
