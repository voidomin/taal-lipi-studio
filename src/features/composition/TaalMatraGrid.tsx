import React, { useEffect, useRef, useState } from 'react';
import { Eye, Hand, Repeat, X } from 'lucide-react';
import { LoopRange } from '../../audio/riyaazEngine';
import { formatNumberInScript, UI_STRINGS } from '../../core/i18n/i18n';
import { getBolMeta, HandColorRole, ScriptCode } from '../../core/scripts/bolDictionary';
import { parseCellInput, renderBol } from '../../core/scripts/transliterate';
import { AngMarker, getTaalMatraMap, TaalDefinition } from '../../core/taals/taals';

interface TaalMatraGridProps {
  taal: TaalDefinition;
  cells: string[][];
  script: ScriptCode;
  editable?: boolean;
  compact?: boolean;
  showVisualControls?: boolean;
  selectedCellIdx?: number | null;
  activePlaybackMatra?: number;
  activePlaybackSubBeat?: number;
  isSectionPlaying?: boolean;
  loopRange?: LoopRange | null;
  onChangeLoopRange?: (range: LoopRange | null) => void;
  highlightRoles?: Record<number, 'palla1' | 'palla2' | 'palla3' | 'dam' | 'sam'>;
  onSelectCell?: (cellIndex: number) => void;
  onUpdateCell?: (cellIndex: number, newTokens: string[]) => void;
}

export function livePhoneticTransformOnSpace(rawVal: string, script: ScriptCode): string {
  if (script === 'en') return rawVal;
  if (!rawVal.endsWith(' ')) return rawVal;

  const parts = rawVal.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '';
  const converted = parts.map((p) => renderBol(p, script)).join(' ');
  return `${converted} `;
}

function getHandRoleColor(role: HandColorRole, enabled: boolean): string {
  if (!enabled) return 'var(--text-primary)';
  if (role === 'both') return 'var(--accent-sam)';
  if (role === 'dayan') return 'var(--accent-tali)';
  if (role === 'bayan') return 'var(--accent-bayan)';
  if (role === 'rest') return 'var(--text-muted)';
  return 'var(--text-primary)';
}

export const TaalMatraGrid: React.FC<TaalMatraGridProps> = React.memo(({
  taal,
  cells,
  script,
  editable = false,
  compact = false,
  showVisualControls = false,
  selectedCellIdx = null,
  activePlaybackMatra = 0,
  activePlaybackSubBeat = 0,
  isSectionPlaying = false,
  loopRange = null,
  onChangeLoopRange,
  highlightRoles,
  onSelectCell,
  onUpdateCell,
}) => {
  const [editingIdx, setEditingIdx] = useState<number | null>(null);
  const [draftValue, setDraftValue] = useState<string>('');
  const [loopAnchorBeat, setLoopAnchorBeat] = useState<number | null>(null);
  const [showHandColors, setShowHandColors] = useState<boolean>(() => {
    return localStorage.getItem('taal_lipi_hand_colors') === '1';
  });
  const [showNikas, setShowNikas] = useState<boolean>(() => {
    return localStorage.getItem('taal_lipi_nikas') === '1';
  });

  const inputRef = useRef<HTMLInputElement | null>(null);
  const editHandledRef = useRef<boolean>(false);

  useEffect(() => {
    setLoopAnchorBeat(null);
  }, [taal.id, cells.length]);

  const t = UI_STRINGS[script];
  const matraMap = getTaalMatraMap(taal);
  const M = taal.matras;

  const scriptClass =
    script === 'kn' ? 'script-kn' : script === 'hi' ? 'script-hi' : 'script-en';

  const toggleHandColors = () => {
    setShowHandColors((v) => {
      localStorage.setItem('taal_lipi_hand_colors', !v ? '1' : '0');
      return !v;
    });
  };

  const toggleNikas = () => {
    setShowNikas((v) => {
      localStorage.setItem('taal_lipi_nikas', !v ? '1' : '0');
      return !v;
    });
  };

  const renderMarkerBadge = (marker?: AngMarker, isResolutionSam = false) => {
    if (isResolutionSam) {
      return (
        <span
          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold ${scriptClass}`}
          style={{
            backgroundColor: 'var(--accent-sam)',
            color: '#fff',
          }}
        >
          × {t.samResolution}
        </span>
      );
    }

    if (!marker) return null;

    if (marker.kind === 'sam') {
      return (
        <span
          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold ${scriptClass}`}
          style={{
            backgroundColor: 'var(--accent-sam-soft)',
            color: 'var(--accent-sam)',
            border: '1px solid var(--accent-sam)',
          }}
        >
          <span>×</span>
          <span>{t.sam}</span>
        </span>
      );
    }

    if (marker.kind === 'tali') {
      return (
        <span
          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold ${scriptClass}`}
          style={{
            backgroundColor: 'var(--accent-tali-soft)',
            color: 'var(--accent-tali)',
          }}
        >
          <span>{formatNumberInScript(marker.symbol, script)}</span>
          <span>{t.tali}</span>
        </span>
      );
    }

    return (
      <span
        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold ${scriptClass}`}
        style={{
          backgroundColor: 'var(--accent-khali-soft)',
          color: 'var(--accent-khali)',
        }}
      >
        <span>{formatNumberInScript('0', script)}</span>
        <span>{t.khali}</span>
      </span>
    );
  };

  const avartanRows: Array<{ avartanNum: number; startGlobalIdx: number; slice: string[][] }> = [];
  for (let i = 0; i < cells.length; i += M) {
    avartanRows.push({
      avartanNum: Math.floor(i / M) + 1,
      startGlobalIdx: i,
      slice: cells.slice(i, i + M),
    });
  }

  useEffect(() => {
    if (editingIdx !== null && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [editingIdx]);

  const startEditing = (globalIdx: number) => {
    if (!editable) return;
    onSelectCell?.(globalIdx);
    const currentTokens = cells[globalIdx] ?? [];
    const displayStr = currentTokens.map((tok) => renderBol(tok, script)).join(' ');
    setDraftValue(displayStr);
    setEditingIdx(globalIdx);
  };

  const commitEdit = (globalIdx: number, nextIdxToEdit: number | null = null) => {
    if (editingIdx === null) return;
    const parsed = parseCellInput(draftValue);
    onUpdateCell?.(globalIdx, parsed.length > 0 ? parsed : ['avagraha']);
    if (nextIdxToEdit !== null && nextIdxToEdit >= 0 && nextIdxToEdit < cells.length) {
      const nextTokens = cells[nextIdxToEdit] ?? [];
      setDraftValue(nextTokens.map((tok) => renderBol(tok, script)).join(' '));
      setEditingIdx(nextIdxToEdit);
      onSelectCell?.(nextIdxToEdit);
    } else {
      setEditingIdx(null);
    }
  };

  const handleCellClick = (e: React.MouseEvent, globalIdx: number) => {
    if (editingIdx === globalIdx) return;

    // Shift+Click sets a Beat-Range Loop (Soundslice / Ableton style)!
    if (e.shiftKey && onChangeLoopRange) {
      const beatOneBased = globalIdx + 1;
      if (loopAnchorBeat === null) {
        setLoopAnchorBeat(beatOneBased);
        onChangeLoopRange({ start: beatOneBased, end: beatOneBased });
      } else {
        const s = Math.min(loopAnchorBeat, beatOneBased);
        const end = Math.max(loopAnchorBeat, beatOneBased);
        onChangeLoopRange({ start: s, end });
        setLoopAnchorBeat(null);
      }
      return;
    }

    onSelectCell?.(globalIdx);
  };

  const livePhoneticPreview =
    editingIdx !== null && draftValue.trim()
      ? parseCellInput(draftValue)
          .map((tok) => renderBol(tok, script))
          .join(' ')
      : '';

  return (
    <div className="space-y-2.5">
      {/* Optional Visual Aids & Loop Range Ribbon */}
      {(showVisualControls || loopRange) && !compact && (
        <div className="flex flex-wrap items-center justify-between gap-2 pb-0.5 no-print">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={toggleHandColors}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors ${scriptClass}`}
              style={{
                backgroundColor: showHandColors
                  ? 'var(--accent-sam-soft)'
                  : 'var(--bg-elevated)',
                color: showHandColors ? 'var(--accent-sam)' : 'var(--text-muted)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <Eye className="w-3 h-3" />
              <span>{t.handColorsToggle}</span>
            </button>

            <button
              type="button"
              onClick={toggleNikas}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors ${scriptClass}`}
              style={{
                backgroundColor: showNikas
                  ? 'var(--accent-tali-soft)'
                  : 'var(--bg-elevated)',
                color: showNikas ? 'var(--accent-tali)' : 'var(--text-muted)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <Hand className="w-3 h-3" />
              <span>{t.nikasOverlayToggle}</span>
            </button>

            {showHandColors && (
              <div
                className={`inline-flex flex-wrap items-center gap-2.5 px-2.5 py-1 rounded-lg text-[10.5px] font-semibold ${scriptClass}`}
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  border: '1px solid var(--border-subtle)',
                  color: 'var(--text-secondary)',
                }}
              >
                <span className="inline-flex items-center gap-1" style={{ color: 'var(--accent-sam)' }}>
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: 'var(--accent-sam)' }} />
                  {t.legendBothHands}
                </span>
                <span className="inline-flex items-center gap-1" style={{ color: 'var(--accent-tali)' }}>
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: 'var(--accent-tali)' }} />
                  {t.legendDayan}
                </span>
                <span className="inline-flex items-center gap-1" style={{ color: 'var(--accent-bayan)' }}>
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: 'var(--accent-bayan)' }} />
                  {t.legendBayan}
                </span>
                <span className="inline-flex items-center gap-1" style={{ color: 'var(--text-primary)' }}>
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: 'var(--text-primary)' }} />
                  {t.legendClosed}
                </span>
              </div>
            )}
          </div>

          <div className="flex items-center gap-2">
            {loopRange ? (
              <div
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-bold ${scriptClass}`}
                style={{
                  backgroundColor: 'var(--accent-tali-soft)',
                  color: 'var(--accent-tali)',
                  border: '1px solid var(--accent-tali)',
                }}
              >
                <Repeat className="w-3 h-3" />
                <span>
                  Loop {formatNumberInScript(loopRange.start, script)}–
                  {formatNumberInScript(loopRange.end, script)}
                </span>
                {onChangeLoopRange && (
                  <button
                    type="button"
                    onClick={() => {
                      setLoopAnchorBeat(null);
                      onChangeLoopRange(null);
                    }}
                    className="ml-1 hover:opacity-80"
                    title={t.clearLoopBtn}
                  >
                    <X className="w-3 h-3" />
                  </button>
                )}
              </div>
            ) : (
              onChangeLoopRange && (
                <span
                  className={`text-[10.5px] hidden sm:inline ${scriptClass}`}
                  style={{ color: 'var(--text-muted)' }}
                >
                  ↻ {t.loopRangeHint}
                </span>
              )
            )}
          </div>
        </div>
      )}

      {avartanRows.map(({ avartanNum, startGlobalIdx, slice }) => {
        const isTrailingSamResolution = avartanNum > 1 && slice.length === 1;

        const vibhagGroups: Array<{
          vibhagIdx: number;
          marker?: AngMarker;
          items: Array<{ globalIdx: number; matraNum: number; tokens: string[] }>;
        }> = [];

        let cursor = 0;
        taal.vibhags.forEach((vibhag, vIdx) => {
          if (cursor >= slice.length) return;
          const items: Array<{ globalIdx: number; matraNum: number; tokens: string[] }> = [];
          for (let b = 0; b < vibhag.beats && cursor < slice.length; b++) {
            items.push({
              globalIdx: startGlobalIdx + cursor,
              matraNum: cursor + 1,
              tokens: slice[cursor],
            });
            cursor += 1;
          }
          vibhagGroups.push({
            vibhagIdx: vIdx,
            marker: vibhag.marker,
            items,
          });
        });

        const vibhagGridCols = isTrailingSamResolution
          ? 'grid-cols-1 max-w-xs'
          : vibhagGroups.length >= 6
            ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
            : vibhagGroups.length >= 4
              ? 'grid-cols-1 md:grid-cols-2'
              : vibhagGroups.length === 3
                ? 'grid-cols-1 md:grid-cols-3'
                : 'grid-cols-1 md:grid-cols-2';

        return (
          <div key={avartanNum} className="relative">
            {avartanRows.length > 1 && (
              <div className="flex items-center gap-2 mb-1.5">
                <span
                  className={`text-[11px] font-semibold px-2.5 py-0.5 rounded ${scriptClass}`}
                  style={{
                    backgroundColor: 'var(--bg-subtle)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  {isTrailingSamResolution
                    ? t.samResolution
                    : `${t.avartan} ${formatNumberInScript(avartanNum, script)}`}
                </span>
              </div>
            )}

            <div className={`grid gap-2.5 ${vibhagGridCols}`}>
              {vibhagGroups.map((vGroup) => {
                const isSamVibhag = vGroup.marker?.kind === 'sam';
                const isKhaliVibhag = vGroup.marker?.kind === 'khali';
                const firstBeat = vGroup.items[0].matraNum;
                const lastBeat = vGroup.items[vGroup.items.length - 1].matraNum;

                return (
                  <div
                    key={vGroup.vibhagIdx}
                    className="rounded-xl p-2.5 transition-colors"
                    style={{
                      backgroundColor: isKhaliVibhag
                        ? 'var(--bg-canvas)'
                        : 'var(--bg-elevated)',
                      border: `1px solid ${
                        isSamVibhag ? 'var(--border-strong)' : 'var(--border-subtle)'
                      }`,
                    }}
                  >
                    <div className="flex items-center justify-between mb-2 px-0.5">
                      {renderMarkerBadge(vGroup.marker, isTrailingSamResolution)}
                      <span
                        className={`text-[11px] ${scriptClass}`}
                        style={{ color: 'var(--text-muted)' }}
                      >
                        {vGroup.items.length === 1
                          ? t.singleBeat(firstBeat)
                          : t.beatRange(firstBeat, lastBeat)}
                      </span>
                    </div>

                    <div
                      className={`grid gap-1.5 ${
                        vGroup.items.length === 1
                          ? 'grid-cols-1'
                          : vGroup.items.length === 2
                            ? 'grid-cols-2'
                            : vGroup.items.length === 3
                              ? 'grid-cols-3'
                              : vGroup.items.length === 4
                                ? 'grid-cols-2 sm:grid-cols-4'
                                : 'grid-cols-2 sm:grid-cols-3 md:grid-cols-5'
                      }`}
                    >
                      {vGroup.items.map(({ globalIdx, matraNum, tokens }) => {
                        const isSelected = selectedCellIdx === globalIdx;
                        const isEditing = editingIdx === globalIdx;
                        const isPlayingNow =
                          isSectionPlaying && activePlaybackMatra === matraNum;
                        const inLoopRange =
                          loopRange !== null &&
                          globalIdx + 1 >= loopRange.start &&
                          globalIdx + 1 <= loopRange.end;

                        const role = highlightRoles?.[globalIdx];
                        const meta = matraMap[matraNum - 1];

                        let cellBg = 'var(--bg-surface)';
                        let cellBorder = 'var(--border-subtle)';

                        if (inLoopRange) {
                          cellBg = 'var(--accent-tali-soft)';
                          cellBorder = 'var(--accent-tali)';
                        } else if (
                          role === 'palla1' ||
                          role === 'palla2' ||
                          role === 'palla3'
                        ) {
                          cellBg = 'var(--accent-tali-soft)';
                          cellBorder = 'var(--accent-tali)';
                        } else if (role === 'sam' || isTrailingSamResolution) {
                          cellBg = 'var(--accent-sam-soft)';
                          cellBorder = 'var(--accent-sam)';
                        } else if (role === 'dam') {
                          cellBg = 'var(--accent-khali-soft)';
                        }

                        if (isSelected) {
                          cellBorder = 'var(--accent-sam)';
                        }

                        const renderedTokens = (
                          tokens.length > 0 ? tokens : ['avagraha']
                        ).map((tok) => {
                          const bolMeta = getBolMeta(tok);
                          return {
                            raw: tok,
                            text: renderBol(tok, script),
                            isRest: tok === 'avagraha',
                            handRole: bolMeta.handRole,
                            nikas: bolMeta.nikas,
                            isResonant:
                              bolMeta.handRole === 'both' ||
                              bolMeta.handRole === 'dayan',
                          };
                        });

                        return (
                          <div
                            key={globalIdx}
                            role="button"
                            tabIndex={editable || onChangeLoopRange ? 0 : -1}
                            onClick={(e) => handleCellClick(e, globalIdx)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                handleCellClick(
                                  e as unknown as React.MouseEvent<HTMLDivElement>,
                                  globalIdx
                                );
                              }
                            }}
                            onDoubleClick={() => startEditing(globalIdx)}
                            className={`group relative rounded-lg px-1.5 ${
                              compact ? 'py-1.5 min-h-[48px]' : 'py-2 min-h-[64px]'
                            } flex flex-col justify-between transition-all select-none ${
                              editable || onChangeLoopRange
                                ? 'cursor-pointer hover:-translate-y-[1px]'
                                : ''
                            } ${isPlayingNow ? 'matra-playing' : ''}`}
                            style={{
                              backgroundColor: cellBg,
                              border: `${
                                isSelected || inLoopRange ? '1.75px' : '1px'
                              } solid ${cellBorder}`,
                            }}
                          >
                            {isEditing && script !== 'en' && livePhoneticPreview && (
                              <div
                                className={`absolute -top-7 left-1/2 -translate-x-1/2 z-20 whitespace-nowrap px-2.5 py-0.5 rounded-full text-xs font-bold shadow-md ${scriptClass}`}
                                style={{
                                  backgroundColor: 'var(--accent-sam)',
                                  color: '#fff',
                                }}
                              >
                                → {livePhoneticPreview}
                              </div>
                            )}

                            <div className="flex items-center justify-between">
                              <span
                                className={`text-[10px] font-semibold leading-none ${scriptClass}`}
                                style={{
                                  color:
                                    meta?.marker?.kind === 'sam'
                                      ? 'var(--accent-sam)'
                                      : 'var(--text-muted)',
                                }}
                              >
                                {formatNumberInScript(matraNum, script)}
                              </span>
                              {editable && !isEditing && (
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    startEditing(globalIdx);
                                  }}
                                  className="opacity-0 group-hover:opacity-100 text-[9.5px] px-1 rounded transition-opacity no-print"
                                  style={{
                                    color: 'var(--text-muted)',
                                    backgroundColor: 'var(--bg-subtle)',
                                  }}
                                >
                                  ✎
                                </button>
                              )}
                            </div>

                            {isEditing ? (
                              <input
                                ref={inputRef}
                                type="text"
                                value={draftValue}
                                onChange={(e) => {
                                  setDraftValue(
                                    livePhoneticTransformOnSpace(
                                      e.target.value,
                                      script
                                    )
                                  );
                                }}
                                onBlur={() => {
                                  if (editHandledRef.current) {
                                    editHandledRef.current = false;
                                    return;
                                  }
                                  commitEdit(globalIdx, null);
                                }}
                                onKeyDown={(e) => {
                                  if (e.key === 'Enter') {
                                    e.preventDefault();
                                    editHandledRef.current = true;
                                    commitEdit(globalIdx, globalIdx + 1);
                                  } else if (e.key === 'Tab') {
                                    e.preventDefault();
                                    editHandledRef.current = true;
                                    commitEdit(
                                      globalIdx,
                                      e.shiftKey ? globalIdx - 1 : globalIdx + 1
                                    );
                                  } else if (
                                    e.key === 'ArrowRight' &&
                                    (e.currentTarget.selectionStart ?? 0) >=
                                      e.currentTarget.value.length
                                  ) {
                                    e.preventDefault();
                                    editHandledRef.current = true;
                                    commitEdit(globalIdx, globalIdx + 1);
                                  } else if (
                                    e.key === 'ArrowLeft' &&
                                    (e.currentTarget.selectionStart ?? 0) === 0
                                  ) {
                                    e.preventDefault();
                                    editHandledRef.current = true;
                                    commitEdit(globalIdx, globalIdx - 1);
                                  } else if (e.key === 'ArrowDown') {
                                    e.preventDefault();
                                    editHandledRef.current = true;
                                    commitEdit(globalIdx, globalIdx + taal.matras);
                                  } else if (e.key === 'ArrowUp') {
                                    e.preventDefault();
                                    editHandledRef.current = true;
                                    commitEdit(globalIdx, globalIdx - taal.matras);
                                  } else if (e.key === 'Escape') {
                                    editHandledRef.current = true;
                                    setEditingIdx(null);
                                  }
                                }}
                                className={`w-full text-center text-sm font-semibold bg-transparent outline-none border-b ${scriptClass}`}
                                style={{
                                  color: 'var(--text-primary)',
                                  borderColor: 'var(--accent-sam)',
                                }}
                              />
                            ) : (
                              <div className="flex flex-col items-center justify-center my-auto pt-1">
                                <div
                                  className={`inline-flex flex-wrap items-baseline justify-center gap-x-1 gap-y-0.5 text-center ${
                                    renderedTokens.length > 1
                                      ? 'bhatkhande-chand px-1'
                                      : ''
                                  } ${scriptClass}`}
                                >
                                  {renderedTokens.map((tok, tIdx) => {
                                    const isSubActive =
                                      isPlayingNow && activePlaybackSubBeat === tIdx;
                                    const isLongWord = tok.text.length >= 7;
                                    const manySubBeats = renderedTokens.length >= 4;

                                    return (
                                      <span
                                        key={tIdx}
                                        className={`inline-flex flex-col items-center leading-snug break-words rounded px-0.5 transition-transform ${
                                          isSubActive ? 'scale-110 font-extrabold' : ''
                                        } ${
                                          manySubBeats
                                            ? 'text-[11px]'
                                            : renderedTokens.length > 2 || isLongWord
                                              ? 'text-[12.5px]'
                                              : renderedTokens.length === 2
                                                ? 'text-[13.5px]'
                                                : 'text-[15px]'
                                        } ${
                                          tok.isRest
                                            ? 'font-normal opacity-50'
                                            : tok.isResonant
                                              ? 'font-bold'
                                              : 'font-semibold'
                                        }`}
                                        style={{
                                          backgroundColor: isSubActive
                                            ? 'var(--accent-sam)'
                                            : 'transparent',
                                          color: isSubActive
                                            ? '#ffffff'
                                            : tok.isRest
                                              ? 'var(--text-muted)'
                                              : getHandRoleColor(
                                                  tok.handRole,
                                                  showHandColors
                                                ),
                                        }}
                                      >
                                        <span>{tok.text}</span>
                                        {showNikas && !compact && (
                                          <span
                                            className="text-[8.5px] font-mono-beat font-normal opacity-75 leading-none mt-0.5"
                                            style={{
                                              color: isSubActive
                                                ? '#ffffff'
                                                : 'var(--text-muted)',
                                            }}
                                          >
                                            {tok.nikas}
                                          </span>
                                        )}
                                      </span>
                                    );
                                  })}
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
});
TaalMatraGrid.displayName = 'TaalMatraGrid';
