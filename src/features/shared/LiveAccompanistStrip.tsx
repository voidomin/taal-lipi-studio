import React from 'react';
import { Flag, Gauge, Sparkles, X, Zap } from 'lucide-react';
import { PlaybackState } from '../../audio/riyaazEngine';
import { ScriptCode } from '../../core/scripts/bolDictionary';
import {
  getLaggiPatternForTaal,
  LAYAKARI_TRAINER_OPTIONS,
  Phase2LayakariId,
} from '../../core/taals/liveAccompanist';
import { TaalDefinition } from '../../core/taals/taals';

const LABELS: Record<
  ScriptCode,
  {
    live: string;
    laggi: string;
    laggiOn: string;
    mukhda: string;
    autoTihai: string;
    layakari: string;
    queued: string;
    layaNames: Record<Phase2LayakariId, string>;
  }
> = {
  en: {
    live: 'Live',
    laggi: 'Laggi',
    laggiOn: 'Laggi ON',
    mukhda: 'Mukhda → Sam',
    autoTihai: 'Auto-Tihai',
    layakari: 'Layakari',
    queued: 'Queued',
    layaNames: {
      barabar: 'Thah',
      aad: 'Aad',
      dugun: 'Dugun',
      tigun: 'Tigun',
      chaugun: 'Chaugun',
    },
  },
  kn: {
    live: 'ಲೈವ್',
    laggi: 'ಲಗ್ಗಿ',
    laggiOn: 'ಲಗ್ಗಿ ಚಾಲೂ',
    mukhda: 'ಮುಖ್ರಾ → ಸಮ್',
    autoTihai: 'ಆಟೋ-ತಿಹಾಯಿ',
    layakari: 'ಲಯಕಾರಿ',
    queued: 'ಸಾಲಿನಲ್ಲಿದೆ',
    layaNames: {
      barabar: 'ಠಾಹ್',
      aad: 'ಆಡ್',
      dugun: 'ದುಗುನ್',
      tigun: 'ತಿಗುನ್',
      chaugun: 'ಚೌಗುನ್',
    },
  },
  hi: {
    live: 'लाइव',
    laggi: 'लग्गी',
    laggiOn: 'लग्गी चालू',
    mukhda: 'मुखड़ा → सम',
    autoTihai: 'ऑटो-तिहाई',
    layakari: 'लयकारी',
    queued: 'कतार में',
    layaNames: {
      barabar: 'ठाह',
      aad: 'आड़',
      dugun: 'दुगुन',
      tigun: 'तिगुन',
      chaugun: 'चौगुन',
    },
  },
};

interface LiveAccompanistStripProps {
  selectedTaal: TaalDefinition;
  playbackState: PlaybackState;
  script?: ScriptCode;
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
  script = 'en',
  laggiActive,
  activeLayakariId,
  onToggleLaggi,
  onTriggerMukhda,
  onTriggerAutoTihai,
  onCancelFill,
  onSelectLayakari,
}) => {
  const lbl = LABELS[script];
  const scriptClass =
    script === 'kn' ? 'script-kn' : script === 'hi' ? 'script-hi' : 'script-en';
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
          className={`inline-flex items-center gap-1 text-[10.5px] font-bold uppercase tracking-[0.08em] mr-1 ${scriptClass}`}
          style={{ color: 'var(--text-muted)' }}
        >
          <Zap className="w-3 h-3" />
          {lbl.live}
        </span>

        {laggiSpec && (
          <button
            type="button"
            onClick={onToggleLaggi}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11.5px] font-semibold transition-all whitespace-nowrap ${scriptClass}`}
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
            <span>{laggiActive ? lbl.laggiOn : lbl.laggi}</span>
          </button>
        )}

        <button
          type="button"
          onClick={onTriggerMukhda}
          disabled={!isPlayingTheka}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11.5px] font-semibold transition-all whitespace-nowrap disabled:opacity-45 disabled:cursor-not-allowed hover:opacity-90 ${scriptClass}`}
          style={{
            backgroundColor: 'var(--bg-surface)',
            color: 'var(--text-primary)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          <span>{lbl.mukhda}</span>
        </button>

        <button
          type="button"
          onClick={onTriggerAutoTihai}
          disabled={!isPlayingTheka}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11.5px] font-semibold transition-all whitespace-nowrap disabled:opacity-45 disabled:cursor-not-allowed hover:opacity-90 ${scriptClass}`}
          style={{
            backgroundColor: 'var(--bg-surface)',
            color: 'var(--accent-sam)',
            border: '1px solid var(--accent-sam)',
          }}
        >
          <Flag className="w-3 h-3" />
          <span>{lbl.autoTihai}</span>
        </button>

        {pendingFill?.active && (
          <div
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10.5px] font-bold whitespace-nowrap ${scriptClass}`}
            style={{
              backgroundColor: 'var(--accent-tali-soft)',
              color: 'var(--accent-tali)',
              border: '1px solid var(--accent-tali)',
            }}
          >
            <span>
              {pendingFill.phase === 'playing'
                ? `${pendingFill.label} · ${pendingFill.beatsRemaining}m`
                : `${lbl.queued} · ${pendingFill.beatsUntilStart}m`}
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

      {/* Right: Layakari Trainer */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
        <span
          className={`inline-flex items-center gap-1 text-[10.5px] font-bold uppercase tracking-[0.08em] mr-1 shrink-0 ${scriptClass}`}
          style={{ color: 'var(--text-muted)' }}
        >
          <Gauge className="w-3 h-3" />
          {lbl.layakari}
        </span>

        {LAYAKARI_TRAINER_OPTIONS.map((opt) => {
          const active = activeLayakariId === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => onSelectLayakari(opt.id)}
              className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-[11.5px] font-semibold transition-all whitespace-nowrap shrink-0 ${scriptClass}`}
              style={{
                backgroundColor: active
                  ? 'var(--bg-surface)'
                  : 'transparent',
                color: active ? 'var(--accent-bayan)' : 'var(--text-secondary)',
                border: `1px solid ${
                  active ? 'var(--accent-bayan)' : 'var(--border-subtle)'
                }`,
              }}
              title={`${opt.name} (${opt.ratioLabel}) — ${opt.spec.shortDesc[script]}`}
            >
              <span className="font-mono-beat">{opt.badge}</span>
              <span className="opacity-85 text-[11px]">{lbl.layaNames[opt.id]}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
