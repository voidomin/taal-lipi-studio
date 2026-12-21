import React, { useCallback, useEffect, useMemo, useRef } from 'react';
import {
  Flag,
  Lock,
  Minimize2,
  Minus,
  Play,
  Plus,
  Sparkles,
  Square,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { PlaybackState } from '../../audio/riyaazEngine';
import { formatNumberInScript, UI_STRINGS } from '../../core/i18n/i18n';
import { getBolMeta, ScriptCode } from '../../core/scripts/bolDictionary';
import { renderBol } from '../../core/scripts/transliterate';
import { getTaalMatraMap, getTaalNameInScript, TaalDefinition } from '../../core/taals/taals';
import { CircularTaalChakra } from '../chakra/CircularTaalChakra';

interface BaithakStageOverlayProps {
  taal: TaalDefinition;
  activeCells: string[][];
  script: ScriptCode;
  state: PlaybackState;
  onTogglePlay: () => void;
  onSetBpm: (bpm: number) => void;
  onToggleTanpura?: () => void;
  onTriggerDefaultEnding?: () => void;
  onCancelEnding?: () => void;
  onStrumSwarmandal?: () => void;
  onClose: () => void;
}

/**
 * Full-Screen "Baithak / Stage Mode" — redesigned for unclipped proportions,
 * full-cycle Vibhag awareness, Two-Tier Current/Next Beat Spotlight, and
 * distraction-free hands-friendly controls from 4–6 feet away.
 */
export const BaithakStageOverlay: React.FC<BaithakStageOverlayProps> = ({
  taal,
  activeCells,
  script,
  state,
  onTogglePlay,
  onSetBpm,
  onToggleTanpura,
  onTriggerDefaultEnding,
  onCancelEnding,
  onStrumSwarmandal,
  onClose,
}) => {
  const t = UI_STRINGS[script];
  const scriptClass =
    script === 'kn' ? 'script-kn' : script === 'hi' ? 'script-hi' : 'script-en';

  const tapTimesRef = useRef<number[]>([]);

  const clampBpm = useCallback(
    (next: number) => {
      const min = state.layaLock ? state.layaLock.min : 12;
      const max = state.layaLock ? state.layaLock.max : 420;
      return Math.max(min, Math.min(max, next));
    },
    [state.layaLock]
  );

  const handleTapTempo = useCallback(() => {
    const now = performance.now();
    const recent = tapTimesRef.current.filter((ts) => now - ts < 2200);
    recent.push(now);
    tapTimesRef.current = recent.slice(-5);
    if (recent.length >= 2) {
      let totalMs = 0;
      for (let i = 1; i < recent.length; i++) {
        totalMs += recent[i] - recent[i - 1];
      }
      const avgMs = totalMs / (recent.length - 1);
      if (avgMs > 120) {
        onSetBpm(clampBpm(Math.round(60000 / avgMs)));
      }
    }
  }, [clampBpm, onSetBpm]);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        onSetBpm(clampBpm(state.bpm + 5));
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        onSetBpm(clampBpm(state.bpm - 5));
      } else if (e.key.toLowerCase() === 'e') {
        e.preventDefault();
        if (state.pendingEnding?.active && onCancelEnding) {
          onCancelEnding();
        } else if (
          state.isPlaying &&
          state.mode === 'theka' &&
          !state.isCountingIn &&
          onTriggerDefaultEnding
        ) {
          onTriggerDefaultEnding();
        }
      } else if (e.key.toLowerCase() === 's' && onStrumSwarmandal) {
        e.preventDefault();
        onStrumSwarmandal();
      } else if (e.key.toLowerCase() === 't') {
        e.preventDefault();
        handleTapTempo();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [
    onClose,
    onSetBpm,
    clampBpm,
    handleTapTempo,
    state.bpm,
    state.pendingEnding?.active,
    state.isPlaying,
    state.mode,
    state.isCountingIn,
    onCancelEnding,
    onTriggerDefaultEnding,
    onStrumSwarmandal,
  ]);

  const matraMap = useMemo(() => getTaalMatraMap(taal), [taal]);
  const M = taal.matras;
  const activeBeat =
    state.currentMatra > 0 ? ((state.currentMatra - 1) % M) + 1 : 1;
  const currentIdx = (activeBeat - 1) % Math.max(1, activeCells.length);
  const nextIdx = (currentIdx + 1) % Math.max(1, activeCells.length);
  const nextBeat = (activeBeat % M) + 1;

  const currentMeta = matraMap[activeBeat - 1] ?? matraMap[0];
  const isSamNow = state.isPlaying && !state.isCountingIn && activeBeat === 1;
  const isKhaliNow =
    state.isPlaying && !state.isCountingIn && currentMeta?.marker?.kind === 'khali';

  const currentCell = activeCells[currentIdx] ?? ['dha'];
  const nextCell = activeCells[nextIdx] ?? ['dha'];

  const currentNikas = useMemo(() => {
    const firstTok = currentCell[0];
    return firstTok ? getBolMeta(firstTok)?.nikas : undefined;
  }, [currentCell]);

  // Group cycle beats by Vibhag for the full-cycle visual rail
  const vibhagGroups = useMemo(() => {
    const groups: Array<{
      vibhagIdx: number;
      markerSymbol: string;
      markerKind: 'sam' | 'tali' | 'khali';
      beats: number[];
    }> = [];
    let cursor = 1;
    taal.vibhags.forEach((vb, vIdx) => {
      const beats: number[] = [];
      for (let i = 0; i < vb.beats; i++) {
        beats.push(cursor++);
      }
      groups.push({
        vibhagIdx: vIdx,
        markerSymbol: vb.marker.symbol,
        markerKind: vb.marker.kind,
        beats,
      });
    });
    return groups;
  }, [taal.vibhags]);

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col justify-between p-3 sm:p-5 lg:p-8 dark select-none overflow-y-auto transition-shadow duration-300"
      style={{
        backgroundColor: '#120F0D',
        color: '#F5EFE6',
        paddingTop: 'max(0.75rem, env(safe-area-inset-top, 0px))',
        paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom, 0px))',
        paddingLeft: 'max(0.75rem, env(safe-area-inset-left, 0px))',
        paddingRight: 'max(0.75rem, env(safe-area-inset-right, 0px))',
        boxShadow: isSamNow
          ? 'inset 0 0 84px rgba(229, 90, 68, 0.36)'
          : isKhaliNow
            ? 'inset 0 0 64px rgba(148, 168, 188, 0.22)'
            : 'none',
      }}
    >
      {/* Top Concert Spotlight Header */}
      <header className="flex flex-wrap items-center justify-between gap-3 max-w-6xl mx-auto w-full">
        <div className="flex flex-wrap items-center gap-2.5 min-w-0">
          <h2 className={`font-classic text-2xl sm:text-3xl font-bold ${scriptClass}`}>
            {getTaalNameInScript(taal, script)}
          </h2>
          {state.activeLabel && (
            <span
              className={`text-xs sm:text-sm font-bold px-3 py-1 rounded-full truncate max-w-[260px] sm:max-w-md ${scriptClass}`}
              style={{
                backgroundColor: 'rgba(229,90,68,0.18)',
                color: '#F29D8E',
                border: '1px solid rgba(229,90,68,0.35)',
              }}
            >
              {state.activeLabel}
            </span>
          )}
          <span
            className="text-xs font-semibold px-2.5 py-1 rounded-full"
            style={{
              backgroundColor: '#211C18',
              color: '#D5C7B6',
              border: '1px solid #38302A',
            }}
          >
            Sa: {state.pitch} · {state.concertRefHz} Hz
          </span>
          {state.layaLock && (
            <span
              className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full"
              style={{
                backgroundColor: 'rgba(232,155,60,0.18)',
                color: '#F3B45C',
                border: '1px solid rgba(232,155,60,0.35)',
              }}
            >
              <Lock className="w-3 h-3" />
              {state.layaLock.label}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {onToggleTanpura && (
            <button
              type="button"
              onClick={onToggleTanpura}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-colors"
              style={{
                backgroundColor: state.tanpuraOn
                  ? 'rgba(34, 197, 94, 0.2)'
                  : '#211C18',
                color: state.tanpuraOn ? '#86EFAC' : '#B9AA98',
                border: `1px solid ${state.tanpuraOn ? 'rgba(34,197,94,0.45)' : '#38302A'}`,
              }}
            >
              {state.tanpuraOn ? (
                <Volume2 className="w-3.5 h-3.5" />
              ) : (
                <VolumeX className="w-3.5 h-3.5" />
              )}
              <span>Tanpura {state.tanpuraOn ? 'ON' : 'OFF'}</span>
            </button>
          )}

          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold"
            style={{
              backgroundColor: '#24201C',
              color: '#F5EFE6',
              border: '1px solid #3D362F',
            }}
          >
            <Minimize2 className="w-4 h-4" />
            <span>Esc</span>
          </button>
        </div>
      </header>

      {/* Main Arena: Side-by-side from sm+ (fits 844×390 Landscape Phone above the fold!) */}
      <main className="grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-5 lg:gap-8 items-center my-auto py-1.5 sm:py-3 max-w-6xl mx-auto w-full">
        {/* Left: Clean Responsive Chakra (No scale-125 Overflow) */}
        <div className="sm:col-span-5 flex justify-center items-center">
          <div className="w-full max-w-[185px] sm:max-w-[230px] md:max-w-[320px] lg:max-w-[400px]">
            <CircularTaalChakra
              taal={taal}
              cells={activeCells}
              script={script}
              activeMatra={state.currentMatra}
              avartanCount={state.avartanCount}
              isPlaying={state.isPlaying}
            />
          </div>
        </div>

        {/* Right: Beat Spotlight + Full Vibhag Cycle Rail */}
        <div className="sm:col-span-7 space-y-2.5 sm:space-y-3 lg:space-y-4">
          {state.isCountingIn ? (
            <div
              className="rounded-3xl p-8 text-center space-y-2"
              style={{
                backgroundColor: '#1B1714',
                border: '1.5px solid #3A322B',
              }}
            >
              <div className="text-xs sm:text-sm uppercase tracking-widest text-[#E89B3C] font-bold">
                Get Ready — Pickup Into Sam
              </div>
              <div className="text-7xl sm:text-8xl font-extrabold text-[#E55A44] font-mono-beat">
                {formatNumberInScript(state.countInBeat, script)}
              </div>
            </div>
          ) : (
            <>
              {/* Telemetry Pills */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`px-3.5 py-1.5 rounded-xl text-base sm:text-lg font-extrabold ${scriptClass}`}
                    style={{
                      backgroundColor: isSamNow ? '#E55A44' : '#24201C',
                      color: '#FFFFFF',
                      border: '1px solid #3D362F',
                    }}
                  >
                    {t.matra} {formatNumberInScript(activeBeat, script)} /{' '}
                    {formatNumberInScript(M, script)}
                  </span>

                  {currentMeta?.marker && (
                    <span
                      className={`px-3.5 py-1.5 rounded-xl text-sm sm:text-base font-bold ${scriptClass}`}
                      style={{
                        backgroundColor:
                          currentMeta.marker.kind === 'sam'
                            ? 'rgba(229,90,68,0.22)'
                            : currentMeta.marker.kind === 'tali'
                              ? 'rgba(232,155,60,0.22)'
                              : 'rgba(148,168,188,0.2)',
                        color:
                          currentMeta.marker.kind === 'sam'
                            ? '#FF8A78'
                            : currentMeta.marker.kind === 'tali'
                              ? '#F6B85E'
                              : '#B2C6DB',
                      }}
                    >
                      {currentMeta.marker.symbol}{' '}
                      {currentMeta.marker.kind === 'sam'
                        ? t.sam
                        : currentMeta.marker.kind === 'tali'
                          ? t.tali
                          : t.khali}
                    </span>
                  )}
                </div>

                <span
                  className={`text-sm sm:text-base font-semibold text-[#C2B7A8] ${scriptClass}`}
                >
                  {t.avartan} {formatNumberInScript(state.avartanCount, script)}
                </span>
              </div>

              {/* Two-Tier Hero Spotlight: NOW Beat + NEXT Beat */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div
                  className="sm:col-span-2 rounded-3xl p-5 sm:p-6 flex flex-col justify-between min-h-[146px] transition-colors"
                  style={{
                    backgroundColor: isSamNow
                      ? 'rgba(229,90,68,0.24)'
                      : 'rgba(229,90,68,0.12)',
                    border: '2px solid #E55A44',
                  }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#FF9B8B]">
                      {t.stageCurrentBeat} · {formatNumberInScript(activeBeat, script)}
                    </span>
                    {currentNikas && (
                      <span
                        className="text-[11px] font-mono-beat px-2 py-0.5 rounded-md"
                        style={{
                          backgroundColor: 'rgba(255,255,255,0.08)',
                          color: '#DFD2C3',
                        }}
                      >
                        {currentNikas}
                      </span>
                    )}
                  </div>

                  <div
                    className={`text-3xl sm:text-5xl font-extrabold tracking-tight my-2 flex flex-wrap items-center gap-1 ${scriptClass}`}
                  >
                    {currentCell.map((tok, sIdx) => (
                      <span
                        key={sIdx}
                        className="px-2 py-0.5 rounded-xl"
                        style={{
                          backgroundColor:
                            state.isPlaying && state.currentSubBeat === sIdx
                              ? '#E55A44'
                              : 'transparent',
                          color: '#FFFFFF',
                        }}
                      >
                        {renderBol(tok, script)}
                      </span>
                    ))}
                  </div>
                </div>

                <div
                  className="rounded-3xl p-4 sm:p-5 flex flex-col justify-between min-h-[120px] opacity-85"
                  style={{
                    backgroundColor: '#1B1714',
                    border: '1.5px solid #352F29',
                  }}
                >
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#9A8E80]">
                    {t.stageNextBeat} · {formatNumberInScript(nextBeat, script)}
                  </span>
                  <div
                    className={`text-xl sm:text-2xl font-bold text-[#E6DACB] my-auto ${scriptClass}`}
                  >
                    {nextCell.map((tok) => renderBol(tok, script)).join(' ')}
                  </div>
                </div>
              </div>

              {/* Full Cycle Vibhag Progress Rail */}
              <div
                className="rounded-2xl p-3 sm:p-3.5 space-y-2"
                style={{
                  backgroundColor: '#1A1613',
                  border: '1px solid #322C26',
                }}
              >
                <div className="flex items-center justify-between text-[10.5px] font-bold uppercase tracking-wider text-[#9A8E80]">
                  <span>{t.stageCycleTrack}</span>
                  <span>
                    {taal.vibhags.map((v) => formatNumberInScript(v.beats, script)).join(' + ')}
                  </span>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {vibhagGroups.map((vg) => (
                    <div
                      key={vg.vibhagIdx}
                      className="flex flex-wrap items-center gap-1 rounded-xl px-1.5 py-1"
                      style={{
                        backgroundColor: '#211C18',
                        border: '1px solid #302923',
                      }}
                    >
                      <span
                        className="text-[10px] font-extrabold px-1.5 py-0.5 rounded"
                        style={{
                          color:
                            vg.markerKind === 'sam'
                              ? '#FF8A78'
                              : vg.markerKind === 'khali'
                                ? '#9AB0C4'
                                : '#E89B3C',
                        }}
                      >
                        {vg.markerSymbol}
                      </span>

                      {vg.beats.map((bNum) => {
                        const isCur = state.isPlaying && activeBeat === bNum;
                        const cell = activeCells[(bNum - 1) % Math.max(1, activeCells.length)] ?? ['dha'];
                        return (
                          <div
                            key={bNum}
                            className="px-2 py-1 rounded-lg text-center min-w-[34px] transition-all"
                            style={{
                              backgroundColor: isCur
                                ? bNum === 1
                                  ? '#E55A44'
                                  : '#D9822B'
                                : '#241F1B',
                              color: isCur ? '#FFFFFF' : '#C8BAA8',
                              border: `1px solid ${isCur ? '#FFFFFF44' : '#332C26'}`,
                            }}
                          >
                            <div className="text-[9px] font-mono-beat opacity-75">
                              {formatNumberInScript(bNum, script)}
                            </div>
                            <div className={`text-[11px] font-bold leading-tight truncate max-w-[64px] ${scriptClass}`}>
                              {cell.map((tok) => renderBol(tok, script)).join('')}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </main>

      {/* Grounded 3-Zone Concert Footer Dock */}
      <footer className="space-y-2.5 max-w-6xl mx-auto w-full pt-2">
        {state.pendingEnding?.active && (
          <div
            className="rounded-xl px-4 py-2 text-center text-xs sm:text-sm font-extrabold tracking-wide animate-pulse"
            style={{ backgroundColor: '#b45309', color: '#ffffff' }}
          >
            ⏳{' '}
            {state.pendingEnding.phase === 'playing_ending'
              ? `${state.pendingEnding.label} — ${t.endingPlayingBanner}`
              : `${state.pendingEnding.label} — ${t.endingCueCountdown(state.pendingEnding.beatsUntilStart)}`}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Primary Concert Transport */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onTogglePlay}
              className={`inline-flex items-center gap-2.5 px-6 py-3 rounded-2xl text-base sm:text-lg font-extrabold text-white shadow-sm transition-transform active:scale-97 ${scriptClass}`}
              style={{ backgroundColor: state.isPlaying ? '#b91c1c' : '#E55A44' }}
            >
              {state.isPlaying ? (
                <>
                  <Square className="w-5 h-5 fill-current" />
                  <span>
                    {t.stopPlayback} <span className="hidden sm:inline">(Space)</span>
                  </span>
                </>
              ) : (
                <>
                  <Play className="w-5 h-5 fill-current" />
                  <span>
                    {t.playTaalBtn} <span className="hidden sm:inline">(Space)</span>
                  </span>
                </>
              )}
            </button>

            {onTriggerDefaultEnding && (
              <button
                type="button"
                disabled={!state.isPlaying}
                onClick={() =>
                  state.pendingEnding?.active && onCancelEnding
                    ? onCancelEnding()
                    : onTriggerDefaultEnding()
                }
                className={`inline-flex items-center gap-2 px-4 sm:px-5 py-3 rounded-2xl text-xs sm:text-sm font-extrabold text-white disabled:opacity-35 ${scriptClass}`}
                style={{
                  backgroundColor: state.pendingEnding?.active ? '#b45309' : '#1E6B7B',
                }}
              >
                <Flag className="w-4 h-4" />
                <span>
                  {state.pendingEnding?.active ? t.cancelEndingBtn : t.endWithTihaiBtn}{' '}
                  <span className="hidden sm:inline">(E)</span>
                </span>
              </button>
            )}

            {onStrumSwarmandal && (
              <button
                type="button"
                onClick={onStrumSwarmandal}
                className="inline-flex items-center gap-1.5 px-3.5 py-3 rounded-2xl text-xs sm:text-sm font-bold bg-[#24201C] text-[#F2B34D] border border-[#38302A]"
                title="Strum Swarmandal (S)"
              >
                <Sparkles className="w-4 h-4" />
                <span>
                  ♫ <span className="hidden sm:inline">(S)</span>
                </span>
              </button>
            )}
          </div>

          {/* Tempo Stepper + Tap Tempo */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onSetBpm(clampBpm(state.bpm - 5))}
              className="p-3 rounded-2xl bg-[#24201C] text-white border border-[#38302A]"
              aria-label="-5 BPM"
            >
              <Minus className="w-4 h-4" />
            </button>
            <div className={`text-xl sm:text-2xl font-extrabold min-w-[115px] text-center ${scriptClass}`}>
              {formatNumberInScript(state.bpm, script)} BPM
            </div>
            <button
              type="button"
              onClick={() => onSetBpm(clampBpm(state.bpm + 5))}
              className="p-3 rounded-2xl bg-[#24201C] text-white border border-[#38302A]"
              aria-label="+5 BPM"
            >
              <Plus className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleTapTempo}
              className={`px-3.5 py-3 rounded-2xl text-xs font-extrabold uppercase tracking-wider bg-[#24201C] text-[#E89B3C] border border-[#38302A] active:scale-95 ${scriptClass}`}
              title="Tap Tempo (T)"
            >
              {t.stageTapTempo} <span className="hidden sm:inline">(T)</span>
            </button>
          </div>
        </div>

        <div className="hidden sm:block text-[11px] text-[#8E8173] text-center">
          Space: Play/Stop · E: Tihai→Sam · S: Strum · T: Tap Tempo · ↑/↓: ±5 BPM · Esc: Exit
        </div>
      </footer>
    </div>
  );
};
