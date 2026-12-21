import React from 'react';
import { Drum, Hand, Music2, Radio, Speech } from 'lucide-react';
import { PlaybackState } from '../../audio/riyaazEngine';
import { StudioTranslations } from '../../core/i18n/i18n';

interface LayerIsolationStripProps {
  t: StudioTranslations;
  state: PlaybackState;
  scriptClass: string;
  variant: 'mobile_card' | 'desktop_pills' | 'popover_wrap';
  onToggleTabla: () => void;
  onToggleLehra: () => void;
  onToggleTanpura: () => void;
  onToggleClaps: () => void;
  onTogglePadhant: () => void;
}

/**
 * Shared 5-layer isolation toggle strip (Tabla / Lehra / Tanpura / Claps / Padhant)
 * rendered both in `RiyaazBottomBar` (desktop dock) and `TaalRiyaazRoom` (mobile card).
 */
export const LayerIsolationStrip: React.FC<LayerIsolationStripProps> = ({
  t,
  state,
  scriptClass,
  variant,
  onToggleTabla,
  onToggleLehra,
  onToggleTanpura,
  onToggleClaps,
  onTogglePadhant,
}) => {
  const layers = [
    {
      id: 'tabla',
      label: t.layerTabla,
      active: state.tablaEnabled,
      onClick: onToggleTabla,
      icon: <Drum className="w-3.5 h-3.5" />,
    },
    {
      id: 'lehra',
      label: t.layerLehra,
      active: state.lehraTimbre !== 'off',
      onClick: onToggleLehra,
      icon: <Radio className="w-3.5 h-3.5" />,
    },
    {
      id: 'tanpura',
      label: t.layerTanpura,
      active: state.tanpuraOn,
      onClick: onToggleTanpura,
      icon: <Music2 className="w-3.5 h-3.5" />,
    },
    {
      id: 'claps',
      label: t.layerClaps,
      active: state.clapsEnabled,
      onClick: onToggleClaps,
      icon: <Hand className="w-3.5 h-3.5" />,
    },
    {
      id: 'padhant',
      label: t.layerPadhant,
      active: state.padhantEnabled,
      onClick: onTogglePadhant,
      icon: <Speech className="w-3.5 h-3.5" />,
    },
  ];

  if (variant === 'desktop_pills') {
    return (
      <div
        className="hidden lg:inline-flex items-center rounded-xl p-0.5 gap-0.5 ml-1"
        style={{
          backgroundColor: 'var(--bg-elevated)',
          border: '1px solid var(--border-subtle)',
        }}
      >
        {layers.map((ly) => (
          <button
            key={ly.id}
            type="button"
            onClick={ly.onClick}
            aria-label={ly.label}
            aria-pressed={ly.active}
            title={ly.label}
            className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-bold transition-all ${scriptClass}`}
            style={{
              backgroundColor: ly.active ? 'var(--accent-sam)' : 'transparent',
              color: ly.active ? '#ffffff' : 'var(--text-secondary)',
            }}
          >
            {ly.icon}
            <span className="hidden xl:inline">{ly.label}</span>
          </button>
        ))}
      </div>
    );
  }

  if (variant === 'popover_wrap') {
    return (
      <div className="flex flex-wrap items-center gap-1.5">
        {layers.map((ly) => (
          <button
            key={ly.id}
            type="button"
            onClick={ly.onClick}
            className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all ${scriptClass}`}
            style={{
              backgroundColor: ly.active ? 'var(--accent-sam)' : 'var(--bg-elevated)',
              color: ly.active ? '#ffffff' : 'var(--text-muted)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            {ly.icon}
            <span>{ly.label}</span>
          </button>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-5 md:grid-cols-3 lg:grid-cols-5 gap-1">
      {layers.map((ly) => (
        <button
          key={ly.id}
          type="button"
          onClick={ly.onClick}
          aria-label={ly.label}
          aria-pressed={ly.active}
          className={`flex flex-col items-center justify-center gap-0.5 py-1.5 px-1 rounded-lg text-[10px] font-bold transition-all ${scriptClass}`}
          style={{
            backgroundColor: ly.active ? 'var(--accent-sam)' : 'var(--bg-surface)',
            color: ly.active ? '#ffffff' : 'var(--text-muted)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          {ly.icon}
          <span className="truncate max-w-full">{ly.label}</span>
        </button>
      ))}
    </div>
  );
};
