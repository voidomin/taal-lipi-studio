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
      className="rounded-2xl px-4 py-3 flex flex-col 2xl:flex-row 2xl:items-center 2xl:justify-between gap-2.5"
      style={{
        backgroundColor: 'var(--bg-elevated)',
        border: '1px solid var(--border-subtle)',
      }}
    >
      {/* Left: Live Accompanist Triggers */}
      <div className="flex flex-wrap items-center gap-2">
        <span
          className="inline-flex items-center gap-1 text-[10.5px] font-bold uppercase tracking-[0.08em] mr-1"
          style={{ color: 'var(--text-muted)' }}
        >
          <Zap className="w-3 h-3" />
          Live
        </span>

        {laggiSpec && (
          <button
            type="button"
            onClick={onToggleLaggi}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11.5px] font-semibold transition-all whitespace-nowrap"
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
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11.5px] font-semibold transition-all whitespace-nowrap disabled:opacity-45 disabled:cursor-not-allowed hover:opacity-90"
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
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11.5px] font-semibold transition-all whitespace-nowrap disabled:opacity-45 disabled:cursor-not-allowed hover:opacity-90"
          style={{
            backgroundColor: 'var(--bg-surface)',
            color: 'var(--accent-sam)',
            border: '1px solid var(--accent-sam)',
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

        {pendingFill?.active && (
          <div
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10.5px] font-bold whitespace-nowrap"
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

      {/* Divider on Wide Desktop */}
      <div
        className="hidden 2xl:block w-px h-6 shrink-0"
        style={{ backgroundColor: 'var(--border-subtle)' }}
      />

      {/* Right: Layakari Trainer — ALWAYS single horizontal row on desktop (fixes 4× Chaugun wrap!) */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
        <span
          className="inline-flex items-center gap-1 text-[10.5px] font-bold uppercase tracking-[0.08em] mr-1 shrink-0"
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
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-[11.5px] font-semibold transition-all whitespace-nowrap shrink-0"
              style={{
                backgroundColor: active
                  ? 'var(--bg-surface)'
                  : 'transparent',
                color: active ? 'var(--accent-bayan)' : 'var(--text-secondary)',
                border: `1px solid ${
                  active ? 'var(--accent-bayan)' : 'var(--border-subtle)'
                }`,
              }}
              title={`${opt.name} (${opt.ratioLabel}) — ${opt.spec.shortDesc.en}`}
            >
              <span className="font-mono-beat">{opt.badge}</span>
              <span className="opacity-85 text-[11px]">{opt.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
