import React from 'react';
import { Flag, Gauge, Sparkles, X, Zap } from 'lucide-react';
import { PlaybackState } from '../../audio/riyaazEngine';
import {
  getLaggiPatternForTaal,
  LAYAKARI_TRAINER_OPTIONS,
  Phase2LayakariId,
} from '../../core/taals/liveAccompanist';
import { TaalDefinition } from '../../core/taals/taals';

interface LiveAccompanistStripProps {
  selectedTaal: TaalDefinition;
  playbackState: PlaybackState;
  laggiActive: boolean;
  activeLayakariId: Phase2LayakariId;
  onToggleLaggi: () => void;
  onTriggerMukhda: () => void;
  onTriggerAutoTihai: () => void;
  onCancelFill: () => void;
  onSelectLayakari: (id: Phase2LayakariId) => void;
}

export const LiveAccompanistStrip: React.FC<LiveAccompanistStripProps> = ({
  selectedTaal,
  playbackState,
  laggiActive,
  activeLayakariId,
  onToggleLaggi,
  onTriggerMukhda,
  onTriggerAutoTihai,
  onCancelFill,
  onSelectLayakari,
}) => {
  const laggiSpec = getLaggiPatternForTaal(selectedTaal.id, selectedTaal.matras);
  const isPlayingTheka =
    playbackState.isPlaying && playbackState.mode === 'theka';
  const pendingFill = playbackState.pendingFill;

  return (
    <div
      className="rounded-xl p-3 space-y-2.5"
      style={{
        backgroundColor: 'var(--bg-elevated)',
        border: '1px solid var(--border-subtle)',
      }}
    >
      {/* Row 1: Live Accompanist Triggers */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <span
            className="inline-flex items-center gap-1 text-[10.5px] font-bold uppercase tracking-wider mr-1"
            style={{ color: 'var(--text-muted)' }}
          >
            <Zap className="w-3 h-3" />
            Live Accompanist
          </span>

          {laggiSpec && (
            <button
              type="button"
              onClick={onToggleLaggi}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11.5px] font-bold transition-all"
              style={{
                backgroundColor: laggiActive
                  ? 'var(--accent-sam)'
                  : 'var(--bg-surface)',
                color: laggiActive ? '#ffffff' : 'var(--text-primary)',
                border: `1px solid ${
                  laggiActive ? 'var(--accent-sam)' : 'var(--border-subtle)'
                }`,
              }}
              title={laggiSpec.description}
            >
              <Sparkles className="w-3 h-3" />
              <span>{laggiActive ? 'Laggi ON' : 'Laggi'}</span>
            </button>
          )}

          <button
            type="button"
            onClick={onTriggerMukhda}
            disabled={!isPlayingTheka}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11.5px] font-bold transition-all disabled:opacity-45 disabled:cursor-not-allowed"
            style={{
              backgroundColor: 'var(--bg-surface)',
              color: 'var(--text-primary)',
              border: '1px solid var(--border-subtle)',
            }}
            title={
              isPlayingTheka
                ? 'Trigger an authentic Mukhda pickup landing dead-on Sam (Beat 1)'
                : 'Start Taal playback first'
            }
          >
            <span>Mukhda → Sam</span>
          </button>

          <button
            type="button"
            onClick={onTriggerAutoTihai}
            disabled={!isPlayingTheka}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11.5px] font-bold transition-all disabled:opacity-45 disabled:cursor-not-allowed"
            style={{
              backgroundColor: 'var(--accent-tali-soft)',
              color: 'var(--accent-tali)',
              border: '1px solid var(--accent-tali)',
            }}
            title={
              isPlayingTheka
                ? 'Compute and play a mathematically exact Damdar Auto-Tihai resolving on Sam (Beat 1)'
                : 'Start Taal playback first'
            }
          >
            <Flag className="w-3 h-3" />
            <span>Auto-Tihai</span>
          </button>
        </div>

        {pendingFill?.active && (
          <div
            className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10.5px] font-bold"
            style={{
              backgroundColor: 'var(--accent-tali-soft)',
              color: 'var(--accent-tali)',
              border: '1px solid var(--accent-tali)',
            }}
          >
            <span>
              {pendingFill.phase === 'playing'
                ? `${pendingFill.label} · ${pendingFill.beatsRemaining}m`
                : `Queued · ${pendingFill.beatsUntilStart}m`}
            </span>
            <button
              type="button"
              onClick={onCancelFill}
              aria-label="Cancel queued fill"
              className="hover:opacity-75"
            >
              <X className="w-3 h-3" />
            </button>
          </div>
        )}
      </div>

      {/* Row 2: Layakari Trainer (1x, 1.5x Aad, 2x Dugun, 3x Tigun, 4x Chaugun — no Sawal-Jawab) */}
      <div className="flex flex-wrap items-center gap-1.5">
        <span
          className="inline-flex items-center gap-1 text-[10.5px] font-bold uppercase tracking-wider mr-1"
          style={{ color: 'var(--text-muted)' }}
        >
          <Gauge className="w-3 h-3" />
          Layakari
        </span>

        {LAYAKARI_TRAINER_OPTIONS.map((opt) => {
          const active = activeLayakariId === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => onSelectLayakari(opt.id)}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11.5px] font-bold transition-all"
              style={{
                backgroundColor: active
                  ? 'var(--accent-tali)'
                  : 'var(--bg-surface)',
                color: active ? '#ffffff' : 'var(--text-primary)',
                border: `1px solid ${
                  active ? 'var(--accent-tali)' : 'var(--border-subtle)'
                }`,
              }}
              title={`${opt.name} (${opt.ratioLabel}) — ${opt.spec.shortDesc.en}`}
            >
              <span>{opt.badge}</span>
              <span className="opacity-85 text-[10.5px]">{opt.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
