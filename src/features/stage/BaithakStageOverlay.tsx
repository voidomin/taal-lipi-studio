import React, { useEffect } from 'react';
import { Flag, Minimize2, Minus, Play, Plus, Sparkles, Square } from 'lucide-react';
import { PlaybackState } from '../../audio/riyaazEngine';
import { formatNumberInScript, UI_STRINGS } from '../../core/i18n/i18n';
import { ScriptCode } from '../../core/scripts/bolDictionary';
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
  onTriggerDefaultEnding?: () => void;
  onCancelEnding?: () => void;
  onStrumSwarmandal?: () => void;
  onClose: () => void;
}

/**
 * Full-Screen "Baithak / Stage Mode" designed to be read clearly from 4–6 feet away
 * while sitting on the floor/carpet with physical Tabla!
 */
export const BaithakStageOverlay: React.FC<BaithakStageOverlayProps> = ({
  taal,
  activeCells,
  script,
  state,
  onTogglePlay,
  onSetBpm,
  onTriggerDefaultEnding,
  onCancelEnding,
  onStrumSwarmandal,
  onClose,
}) => {
  const t = UI_STRINGS[script];
  const scriptClass =
    script === 'kn' ? 'script-kn' : script === 'hi' ? 'script-hi' : 'script-en';

  const clampBpm = (next: number) => {
    const min = state.layaLock ? state.layaLock.min : 12;
    const max = state.layaLock ? state.layaLock.max : 420;
    return Math.max(min, Math.min(max, next));
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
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
        } else if (state.isPlaying && onTriggerDefaultEnding) {
          onTriggerDefaultEnding();
        }
      } else if (e.key.toLowerCase() === 's' && onStrumSwarmandal) {
        e.preventDefault();
        onStrumSwarmandal();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [
    onClose,
    onSetBpm,
    state.bpm,
    state.layaLock,
    state.pendingEnding?.active,
    state.isPlaying,
    onCancelEnding,
    onTriggerDefaultEnding,
    onStrumSwarmandal,
  ]);

  const matraMap = getTaalMatraMap(taal);
  const M = taal.matras;
  const currentIdx = state.currentMatra > 0 ? (state.currentMatra - 1) % activeCells.length : 0;
  const currentMeta =
    state.currentMatra > 0 ? matraMap[(state.currentMatra - 1) % M] : matraMap[0];

  const isSamNow = state.isPlaying && !state.isCountingIn && state.currentMatra === 1;
  const isKhaliNow =
    state.isPlaying && !state.isCountingIn && currentMeta?.marker?.kind === 'khali';

  // Show 4-beat window starting at current vibhag start for easy lookahead reading!
  const windowStart = Math.floor(currentIdx / 4) * 4;
  const windowCells = activeCells.slice(windowStart, windowStart + 4);

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col justify-between p-6 sm:p-10 dark select-none transition-shadow duration-300"
      style={{
        backgroundColor: '#110F0D',
        color: '#F5EFE6',
        boxShadow: isSamNow
          ? 'inset 0 0 90px rgba(229, 90, 68, 0.42)'
          : isKhaliNow
            ? 'inset 0 0 70px rgba(148, 168, 188, 0.25)'
            : 'none',
      }}
    >
      {/* Top Stage Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-3">
            <h2 className={`font-classic text-3xl sm:text-4xl font-bold ${scriptClass}`}>
              {getTaalNameInScript(taal, script)}
            </h2>
            {state.activeLabel && (
              <span
                className={`text-sm font-bold px-3 py-1 rounded-full ${scriptClass}`}
                style={{ backgroundColor: 'rgba(229,90,68,0.2)', color: '#E55A44' }}
              >
                {state.activeLabel}
              </span>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold"
          style={{
            backgroundColor: '#24201C',
            color: '#F5EFE6',
            border: '1px solid #3D362F',
          }}
        >
          <Minimize2 className="w-4 h-4" />
          <span>ESC</span>
        </button>
      </div>

      {/* Center Stage: Giant Taal Chakra + Huge Distance-Readable Bols */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center my-auto max-w-6xl mx-auto w-full">
        <div className="lg:col-span-5 flex justify-center scale-110 sm:scale-125">
          <CircularTaalChakra
            taal={taal}
            cells={activeCells}
            script={script}
            activeMatra={state.currentMatra}
            avartanCount={state.avartanCount}
            isPlaying={state.isPlaying}
          />
        </div>

        <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
          {state.isCountingIn ? (
            <div className="py-10">
              <div className="text-sm uppercase tracking-widest text-[#E89B3C] font-bold mb-2">
                Get Ready — Pickup Into Sam
              </div>
              <div className="text-7xl sm:text-8xl font-extrabold text-[#E55A44] font-mono-beat">
                {formatNumberInScript(state.countInBeat, script)}
              </div>
            </div>
          ) : (
            <>
              {/* Huge Current Beat & Marker Banner */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
                <div
                  className={`px-5 py-2 rounded-2xl text-2xl sm:text-3xl font-extrabold ${scriptClass}`}
                  style={{
                    backgroundColor: isSamNow ? '#E55A44' : '#24201C',
                    color: '#FFFFFF',
                    border: '2px solid #3D362F',
                  }}
                >
                  {t.matra}{' '}
                  {formatNumberInScript(
                    state.currentMatra > 0 ? state.currentMatra : 1,
                    script
                  )}{' '}
                  / {formatNumberInScript(taal.matras, script)}
                </div>

                {currentMeta?.marker && (
                  <div
                    className={`px-4 py-2 rounded-2xl text-xl font-bold ${scriptClass}`}
                    style={{
                      backgroundColor:
                        currentMeta.marker.kind === 'sam'
                          ? 'rgba(229,90,68,0.22)'
                          : currentMeta.marker.kind === 'tali'
                            ? 'rgba(232,155,60,0.22)'
                            : 'rgba(148,168,188,0.2)',
                      color:
                        currentMeta.marker.kind === 'sam'
                          ? '#E55A44'
                          : currentMeta.marker.kind === 'tali'
                            ? '#E89B3C'
                            : '#94A8BC',
                    }}
                  >
                    {currentMeta.marker.symbol}{' '}
                    {currentMeta.marker.kind === 'sam'
                      ? t.sam
                      : currentMeta.marker.kind === 'tali'
                        ? t.tali
                        : t.khali}
                  </div>
                )}

                <div className={`text-xl font-semibold text-[#C2B7A8] ${scriptClass}`}>
                  {t.avartan} {formatNumberInScript(state.avartanCount, script)}
                </div>
              </div>

              {/* Giant 4-Beat Lookahead Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {windowCells.map((c, idx) => {
                  const beatNum = ((windowStart + idx) % M) + 1;
                  const active = state.isPlaying && state.currentMatra === beatNum;
                  return (
                    <div
                      key={idx}
                      className="rounded-2xl p-4 sm:p-5 flex flex-col justify-between min-h-[120px]"
                      style={{
                        backgroundColor: active ? 'rgba(229,90,68,0.22)' : '#1D1A17',
                        border: `2.5px solid ${active ? '#E55A44' : '#352F29'}`,
                      }}
                    >
                      <span className="text-sm font-mono-beat text-[#877C6F]">
                        {formatNumberInScript(beatNum, script)}
                      </span>
                      <div
                        className={`text-2xl sm:text-3xl font-extrabold tracking-tight my-auto ${scriptClass}`}
                      >
                        {c.map((tok, sIdx) => (
                          <span
                            key={sIdx}
                            className="mx-0.5 px-1 rounded"
                            style={{
                              backgroundColor:
                                active && state.currentSubBeat === sIdx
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
                  );
                })}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Bottom Giant Hands-Friendly Controls */}
      <div className="space-y-3 max-w-4xl mx-auto w-full">
        {state.pendingEnding?.active && (
          <div
            className="rounded-xl px-4 py-2 text-center text-sm font-extrabold tracking-wide animate-pulse"
            style={{
              backgroundColor: '#b45309',
              color: '#ffffff',
            }}
          >
            ⏳ {state.pendingEnding.phase === 'playing_ending'
              ? `${state.pendingEnding.label} — ${t.endingPlayingBanner}`
              : `${state.pendingEnding.label} — ${t.endingCueCountdown(state.pendingEnding.beatsUntilStart)}`}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 w-full">
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onTogglePlay}
              className={`inline-flex items-center gap-3 px-7 py-3.5 rounded-2xl text-lg font-extrabold text-white ${scriptClass}`}
              style={{ backgroundColor: state.isPlaying ? '#b91c1c' : '#E55A44' }}
            >
              {state.isPlaying ? (
                <>
                  <Square className="w-6 h-6 fill-current" />
                  <span>{t.stopPlayback} (Space)</span>
                </>
              ) : (
                <>
                  <Play className="w-6 h-6 fill-current" />
                  <span>{t.playTaalBtn} (Space)</span>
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
                className={`inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl text-sm sm:text-base font-extrabold text-white disabled:opacity-35 ${scriptClass}`}
                style={{
                  backgroundColor: state.pendingEnding?.active ? '#b45309' : '#1E6B7B',
                }}
              >
                <Flag className="w-5 h-5" />
                <span>
                  {state.pendingEnding?.active
                    ? `${t.cancelEndingBtn} (E)`
                    : `${t.endWithTihaiBtn} (E)`}
                </span>
              </button>
            )}

            {onStrumSwarmandal && (
              <button
                type="button"
                onClick={onStrumSwarmandal}
                className="inline-flex items-center gap-1.5 px-4 py-3.5 rounded-2xl text-sm font-bold bg-[#24201C] text-[#F2B34D]"
                title="Strum Swarmandal (S)"
              >
                <Sparkles className="w-4 h-4" />
                <span>♫ (S)</span>
              </button>
            )}
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onSetBpm(clampBpm(state.bpm - 5))}
              className="p-3.5 rounded-2xl bg-[#24201C] text-white"
            >
              <Minus className="w-5 h-5" />
            </button>
            <div className={`text-2xl sm:text-3xl font-extrabold min-w-[130px] text-center ${scriptClass}`}>
              {formatNumberInScript(state.bpm, script)} BPM
            </div>
            <button
              type="button"
              onClick={() => onSetBpm(clampBpm(state.bpm + 5))}
              className="p-3.5 rounded-2xl bg-[#24201C] text-white"
            >
              <Plus className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
