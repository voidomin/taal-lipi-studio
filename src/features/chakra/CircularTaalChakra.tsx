import React from 'react';
import { formatNumberInScript, UI_STRINGS } from '../../core/i18n/i18n';
import { ScriptCode } from '../../core/scripts/bolDictionary';
import { renderBol } from '../../core/scripts/transliterate';
import { getTaalMatraMap, TaalDefinition } from '../../core/taals/taals';

interface CircularTaalChakraProps {
  taal: TaalDefinition;
  cells: string[][];
  script: ScriptCode;
  activeMatra: number; // 1-based (0 when stopped)
  avartanCount: number;
  isPlaying: boolean;
  centerSubModeLabel?: string;
}

/**
 * Mathematically Centered Responsive Circular Avartan Dial (Taal Chakra) with Sam (×) at 12 o'clock.
 * Uses a pure `relative aspect-square` wrapper + `absolute inset-0 flex items-center justify-center`
 * center hub so the active Bol & Avartan readout NEVER shift off-center on any screen size,
 * zoom level, Stage Mode scale, or script (English / ಕನ್ನಡ / देवनागरी)!
 */
export const CircularTaalChakra: React.FC<CircularTaalChakraProps> = React.memo(({
  taal,
  cells,
  script,
  activeMatra,
  avartanCount,
  isPlaying,
  centerSubModeLabel,
}) => {
  const t = UI_STRINGS[script];
  const scriptClass =
    script === 'kn' ? 'script-kn' : script === 'hi' ? 'script-hi' : 'script-en';

  const matraMap = getTaalMatraMap(taal);
  const M = taal.matras;
  const size = 280;
  const cx = size / 2;
  const cy = size / 2;
  const radius = 108;

  const currentIdx = activeMatra > 0 ? (activeMatra - 1) % M : 0;
  const currentTokens = cells[currentIdx] ?? taal.theka[currentIdx] ?? ['dha'];
  const centerBolText = currentTokens.map((tok) => renderBol(tok, script)).join(' ');

  const activeAngleRad =
    ((activeMatra > 0 ? activeMatra - 1 : 0) / M) * 2 * Math.PI - Math.PI / 2;
  const needleX = cx + (radius - 26) * Math.cos(activeAngleRad);
  const needleY = cy + (radius - 26) * Math.sin(activeAngleRad);

  return (
    <div
      className="rounded-2xl p-3 sm:p-4 flex items-center justify-center w-full"
      style={{
        backgroundColor: 'var(--bg-elevated)',
        border: '1px solid var(--border-subtle)',
      }}
    >
      {/* Pure Square Aspect-Locked Wrapper — Guarantees Exact (50%, 50%) Centering! */}
      <div className="relative w-full max-w-[268px] aspect-square mx-auto select-none">
        <svg
          viewBox={`0 0 ${size} ${size}`}
          className="w-full h-full block overflow-visible"
        >
          {/* Outer Guide Ring */}
          <circle
            cx={cx}
            cy={cy}
            r={radius}
            fill="none"
            stroke="var(--border-strong)"
            strokeWidth={1.75}
            strokeDasharray="3 3"
          />

          {/* Vibhag Sector Divider Spokes (drawn cleanly inside the ring without crossing beat numbers) */}
          {matraMap
            .filter((m) => m.isVibhagStart)
            .map((m) => {
              const angle = ((m.matraNumber - 1) / M) * 2 * Math.PI - Math.PI / 2;
              const x1 = cx + (radius - 28) * Math.cos(angle);
              const y1 = cy + (radius - 28) * Math.sin(angle);
              const x2 = cx + (radius - 17) * Math.cos(angle);
              const y2 = cy + (radius - 17) * Math.sin(angle);
              return (
                <line
                  key={`spoke-${m.matraNumber}`}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke={
                    m.marker?.kind === 'sam'
                      ? 'var(--accent-sam)'
                      : 'var(--border-strong)'
                  }
                  strokeWidth={m.marker?.kind === 'sam' ? 2.4 : 1.4}
                  strokeLinecap="round"
                />
              );
            })}

          {/* Rotating Pointer Arm when Playing */}
          {isPlaying && activeMatra > 0 && (
            <line
              x1={cx}
              y1={cy}
              x2={needleX}
              y2={needleY}
              stroke="var(--accent-sam)"
              strokeWidth={2.5}
              strokeLinecap="round"
            />
          )}

          {/* Matra Nodes Around the Perimeter */}
          {matraMap.map((meta) => {
            const idx = meta.matraNumber - 1;
            const angle = (idx / M) * 2 * Math.PI - Math.PI / 2;
            const nx = cx + radius * Math.cos(angle);
            const ny = cy + radius * Math.sin(angle);

            const isCurrent = isPlaying && activeMatra === meta.matraNumber;
            const isSam = meta.marker?.kind === 'sam';
            const isTali = meta.marker?.kind === 'tali';
            const isKhali = meta.marker?.kind === 'khali';

            const nodeRadius = isCurrent
              ? 16.5
              : isSam
                ? 14
                : isTali || isKhali
                  ? 12.5
                  : 11;

            let fill = 'var(--bg-surface)';
            let stroke = 'var(--border-strong)';
            let textColor = 'var(--text-secondary)';

            if (isCurrent) {
              fill = 'var(--accent-sam)';
              stroke = 'var(--accent-sam)';
              textColor = '#ffffff';
            } else if (isSam) {
              fill = 'var(--accent-sam-soft)';
              stroke = 'var(--accent-sam)';
              textColor = 'var(--accent-sam)';
            } else if (isTali) {
              fill = 'var(--accent-tali-soft)';
              stroke = 'var(--accent-tali)';
              textColor = 'var(--accent-tali)';
            } else if (isKhali) {
              fill = 'var(--bg-canvas)';
              stroke = 'var(--accent-khali)';
              textColor = 'var(--accent-khali)';
            }

            return (
              <g key={meta.matraNumber}>
                {isCurrent && (
                  <circle
                    cx={nx}
                    cy={ny}
                    r={nodeRadius + 4}
                    fill="none"
                    stroke="var(--accent-sam)"
                    strokeOpacity={0.35}
                    strokeWidth={2}
                  />
                )}
                <circle
                  cx={nx}
                  cy={ny}
                  r={nodeRadius}
                  fill={fill}
                  stroke={stroke}
                  strokeWidth={isCurrent || isSam ? 2 : 1.3}
                />
                <text
                  x={nx}
                  y={ny}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontSize={isSam || isCurrent ? 10.5 : 9.5}
                  fontWeight={isCurrent || isSam || isTali ? 700 : 600}
                  fill={textColor}
                >
                  {isSam && !isCurrent
                    ? '×'
                    : formatNumberInScript(meta.matraNumber, script)}
                </text>
              </g>
            );
          })}

          {/* Center Readout Hub Circle */}
          <circle
            cx={cx}
            cy={cy}
            r={58}
            fill="var(--bg-surface)"
            stroke="var(--border-subtle)"
            strokeWidth={1.5}
          />
        </svg>

        {/* Locked Absolute Center Readout Overlay */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none px-12">
          <div
            className={`text-sm sm:text-base font-bold leading-tight max-w-[96px] truncate ${scriptClass}`}
            style={{ color: isPlaying ? 'var(--accent-sam)' : 'var(--text-primary)' }}
          >
            {isPlaying ? centerSubModeLabel || centerBolText : '×'}
          </div>
          <div
            className={`text-[10px] font-semibold mt-0.5 leading-tight ${scriptClass}`}
            style={{ color: 'var(--text-muted)' }}
          >
            {isPlaying
              ? `${t.avartan} ${formatNumberInScript(avartanCount, script)}`
              : t.taalChakraLabel}
          </div>
        </div>
      </div>
    </div>
  );
});
CircularTaalChakra.displayName = 'CircularTaalChakra';
