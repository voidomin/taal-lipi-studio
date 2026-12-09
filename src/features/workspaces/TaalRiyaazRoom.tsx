import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Download,
  Drum,
  Edit3,
  Eye,
  EyeOff,
  Hand,
  Layers,
  Music,
  Music2,
  Play,
  Plus,
  Radio,
  RotateCcw,
  Sparkles,
  Speech,
  Square,
  Trash2,
  X,
} from 'lucide-react';
import { LehraRagaId, LehraTimbre } from '../../audio/lehraEngine';
import { LoopRange, PlaybackState, RiyaazLayerPreset } from '../../audio/riyaazEngine';
import { formatNumberInScript, UI_STRINGS } from '../../core/i18n/i18n';
import {
  EDITABLE_SWARA_TOKENS,
  LEHRA_RAGA_LIST,
  renderSwaraInScript,
  resetCustomNagmaSwaras,
  resolveLehraForTaal,
  saveCustomNagmaSwaras,
} from '../../core/lehras/lehraCompositions';
import { ScriptCode } from '../../core/scripts/bolDictionary';
import {
  buildLayakariDemoCells,
  LAYAKARI_BY_ID,
  LAYAKARI_SPECS,
  LayakariId,
} from '../../core/taals/layakari';
import { THEKA_PRAKARS, ThekaPrakar } from '../../core/taals/prakarsAndRepertoire';
import {
  getTaalMatraMap,
  getTaalNameInScript,
  TaalDefinition,
  VibhagSpec,
} from '../../core/taals/taals';
import { CircularTaalChakra } from '../chakra/CircularTaalChakra';
import { TaalMatraGrid } from '../composition/TaalMatraGrid';

interface TaalRiyaazRoomProps {
  allTaals: TaalDefinition[];
  selectedTaal: TaalDefinition;
  script: ScriptCode;
  playbackState: PlaybackState;
  onSelectTaal: (taal: TaalDefinition) => void;
  onSaveCustomTaal: (taal: TaalDefinition) => void;
  onDeleteCustomTaal: (id: string) => void;
  onPlayTaalCells: (taal: TaalDefinition, cells: string[][], label: string) => void;
  onUpdateTaalCellsLive: (cells: string[][] | null, label?: string) => void;
  onSetAutoPrakarCycleEvery: (cycles: 0 | 4 | 8) => void;
  onStrumSwarmandal: () => void;
  onPlayLehraOnly: (taal: TaalDefinition) => void;
  onToggleTabla: () => void;
  onToggleLehra: () => void;
  onToggleTanpura: () => void;
  onToggleClaps: () => void;
  onTogglePadhant: () => void;
  onApplyPreset: (preset: RiyaazLayerPreset) => void;
  onExportLehraWav: () => void;
  onStopPlayback: () => void;
  onSetLoopRange: (range: LoopRange | null) => void;
  onSetLehraTimbre: (timbre: LehraTimbre) => void;
  onSetLehraRaga: (raga: LehraRagaId) => void;
  onOpenBandishStudio: () => void;
}

export const TaalRiyaazRoom: React.FC<TaalRiyaazRoomProps> = ({
  allTaals,
  selectedTaal,
  script,
  playbackState,
  onSelectTaal,
  onSaveCustomTaal,
  onDeleteCustomTaal,
  onPlayTaalCells,
  onUpdateTaalCellsLive,
  onSetAutoPrakarCycleEvery,
  onStrumSwarmandal,
  onPlayLehraOnly,
  onToggleTabla,
  onToggleLehra,
  onToggleTanpura,
  onToggleClaps,
  onTogglePadhant,
  onApplyPreset,
  onExportLehraWav,
  onStopPlayback,
  onSetLoopRange,
  onSetLehraTimbre,
  onSetLehraRaga,
  onOpenBandishStudio,
}) => {
  const t = UI_STRINGS[script];
  const scriptClass =
    script === 'kn' ? 'script-kn' : script === 'hi' ? 'script-hi' : 'script-en';

  const [rightPaneTab, setRightPaneTab] = useState<'prakars' | 'layakari' | 'lehra'>(
    'prakars'
  );
  const [selectedPrakarId, setSelectedPrakarId] = useState<string>('');
  const [selectedLayakariId, setSelectedLayakariId] = useState<LayakariId>('barabar');
  const [showSwaraStrip, setShowSwaraStrip] = useState<boolean>(true);
  const [editingNagmaBeat, setEditingNagmaBeat] = useState<number | null>(null);
  const [nagmaEditVersion, setNagmaEditVersion] = useState<number>(0);

  // Custom Taal Builder Drawer State
  const [customModalOpen, setCustomModalOpen] = useState<boolean>(false);
  const [customName, setCustomName] = useState<string>('');
  const [customPattern, setCustomPattern] = useState<string>('3+4+4+4');
  const [customKhaliVibhagIdx, setCustomKhaliVibhagIdx] = useState<number>(3);

  const prakarsForTaal = useMemo(
    () => THEKA_PRAKARS.filter((p) => p.taalId === selectedTaal.id),
    [selectedTaal.id]
  );

  const activePrakar: ThekaPrakar | undefined =
    prakarsForTaal.find((p) => p.id === selectedPrakarId) ?? prakarsForTaal[0];

  const activeLayakari = LAYAKARI_BY_ID[selectedLayakariId];

  const displayedTaalCells = useMemo(() => {
    const base = activePrakar ? activePrakar.cells : selectedTaal.theka;
    if (selectedLayakariId === 'barabar') {
      return base;
    }
    return buildLayakariDemoCells(base, activeLayakari);
  }, [activePrakar, selectedTaal.theka, selectedLayakariId, activeLayakari]);

  const activeLehraNagma = useMemo(() => {
    void nagmaEditVersion;
    return resolveLehraForTaal(playbackState.lehraRaga, selectedTaal.matras);
  }, [playbackState.lehraRaga, selectedTaal.matras, nagmaEditVersion]);

  const matraMetaMap = useMemo(() => getTaalMatraMap(selectedTaal), [selectedTaal]);

  const isPlayingThisTaal = playbackState.isPlaying && playbackState.mode === 'theka';

  const handlePlayCurrentSelection = () => {
    const label = `${getTaalNameInScript(selectedTaal, script)} · ${
      activePrakar ? activePrakar.names[script] : t.baseTheka
    } (${activeLayakari.labels[script]})`;
    onPlayTaalCells(selectedTaal, displayedTaalCells, label);
  };

  const handleCreateCustomTaal = () => {
    const nums = customPattern
      .split(/[+,\s-]+/)
      .map((n) => parseInt(n.trim(), 10))
      .filter((n) => Number.isFinite(n) && n >= 1 && n <= 16);
    if (nums.length === 0 || !customName.trim()) return;

    let taliCounter = 2;
    const vibhags: VibhagSpec[] = nums.map((beats, idx) => {
      if (idx === 0) {
        return { beats, marker: { kind: 'sam', symbol: '×', label: 'Sam (1)' } };
      }
      if (idx + 1 === customKhaliVibhagIdx) {
        return { beats, marker: { kind: 'khali', symbol: '0', label: 'Khali' } };
      }
      const sym = String(taliCounter);
      const num = taliCounter;
      taliCounter += 1;
      return {
        beats,
        marker: { kind: 'tali', symbol: sym, number: num, label: `Tali ${sym}` },
      };
    });

    const totalMatras = nums.reduce((a, b) => a + b, 0);
    const defaultBols = ['dha', 'dhin', 'na', 'tirakita'];
    const theka: string[][] = Array.from({ length: totalMatras }, (_, i) => [
      i === totalMatras - 1 ? 'dha' : defaultBols[i % defaultBols.length],
    ]);

    const newTaal: TaalDefinition = {
      id: `custom-taal-${Date.now()}`,
      name: customName.trim(),
      nameKn: customName.trim(),
      nameHi: customName.trim(),
      matras: totalMatras,
      jati: nums.join('+'),
      jatiLabels: { en: nums.join('+'), kn: nums.join('+'), hi: nums.join('+') },
      description: `${totalMatras} Matras · Custom (${nums.join('+')})`,
      descriptions: {
        en: `${totalMatras} Matras · Custom Vibhags (${nums.join('+')})`,
        kn: `${formatNumberInScript(totalMatras, 'kn')} ಮಾತ್ರೆಗಳು · (${nums.join('+')})`,
        hi: `${formatNumberInScript(totalMatras, 'hi')} मात्राएँ · (${nums.join('+')})`,
      },
      vibhags,
      theka,
      isCustom: true,
    };

    onSaveCustomTaal(newTaal);
    onSelectTaal(newTaal);
    setCustomModalOpen(false);
  };

  return (
    <div className="space-y-4 pb-24">
      {/* Top Taal Cycle Selector Strip */}
      <div
        className="rounded-2xl p-3.5 space-y-2.5"
        style={{
          backgroundColor: 'var(--bg-surface)',
          border: '1px solid var(--border-subtle)',
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-baseline gap-2.5">
            <h2
              className={`font-classic text-xl sm:text-2xl font-bold ${scriptClass}`}
              style={{ color: 'var(--text-primary)' }}
            >
              {t.chooseTaalHeading}
            </h2>
            <span
              className={`text-xs hidden sm:inline ${scriptClass}`}
              style={{ color: 'var(--text-secondary)' }}
            >
              {formatNumberInScript(allTaals.length, script)} {t.taalCountSuffix}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCustomModalOpen((v) => !v)}
              className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold ${scriptClass}`}
              style={{
                backgroundColor: 'var(--bg-elevated)',
                color: 'var(--text-primary)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{t.newCustomTaalBtn}</span>
            </button>

            <button
              type="button"
              onClick={onOpenBandishStudio}
              className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl text-xs font-bold text-white shadow-xs ${scriptClass}`}
              style={{ backgroundColor: 'var(--accent-sam)' }}
            >
              <span>{t.openBandishStudioCta}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Scrollable Pill Strip of All 14+ Taals */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {allTaals.map((taalItem) => {
            const isSel = taalItem.id === selectedTaal.id;
            return (
              <div key={taalItem.id} className="inline-flex items-center shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    onSelectTaal(taalItem);
                    setSelectedPrakarId('');
                    setSelectedLayakariId('barabar');
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${scriptClass}`}
                  style={{
                    backgroundColor: isSel
                      ? 'var(--accent-sam)'
                      : 'var(--bg-elevated)',
                    color: isSel ? '#ffffff' : 'var(--text-primary)',
                    border: `1px solid ${
                      isSel ? 'var(--accent-sam)' : 'var(--border-subtle)'
                    }`,
                  }}
                >
                  <span>{getTaalNameInScript(taalItem, script)}</span>
                  <span
                    className="text-[10.5px] opacity-85 px-1.5 py-0.2 rounded-full"
                    style={{
                      backgroundColor: isSel
                        ? 'rgba(255,255,255,0.22)'
                        : 'var(--bg-surface)',
                    }}
                  >
                    {formatNumberInScript(taalItem.matras, script)}
                  </span>
                </button>
                {taalItem.isCustom && (
                  <button
                    type="button"
                    onClick={() => onDeleteCustomTaal(taalItem.id)}
                    className="ml-0.5 p-1 rounded text-xs opacity-60 hover:opacity-100"
                    style={{ color: 'var(--text-muted)' }}
                    title="Delete custom taal"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                )}
              </div>
            );
          })}
        </div>

        {/* Inline Custom Taal Builder Drawer */}
        {customModalOpen && (
          <div
            className="rounded-xl p-3.5 mt-2 grid grid-cols-1 sm:grid-cols-4 gap-3 items-end"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              border: '1px solid var(--border-strong)',
            }}
          >
            <div>
              <label
                className="block text-[10.5px] font-bold mb-1"
                style={{ color: 'var(--text-muted)' }}
              >
                Taal Name
              </label>
              <input
                type="text"
                value={customName}
                onChange={(e) => setCustomName(e.target.value)}
                placeholder="e.g. Pancham Sawari"
                className="w-full rounded-lg px-2.5 py-1.5 text-xs font-semibold outline-none"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  color: 'var(--text-primary)',
                }}
              />
            </div>
            <div>
              <label
                className="block text-[10.5px] font-bold mb-1"
                style={{ color: 'var(--text-muted)' }}
              >
                Vibhag Pattern (e.g. 3+4+4+4)
              </label>
              <input
                type="text"
                value={customPattern}
                onChange={(e) => setCustomPattern(e.target.value)}
                placeholder="3+4+4+4"
                className="w-full rounded-lg px-2.5 py-1.5 text-xs font-mono-beat font-semibold outline-none"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  color: 'var(--text-primary)',
                }}
              />
            </div>
            <div>
              <label
                className="block text-[10.5px] font-bold mb-1"
                style={{ color: 'var(--text-muted)' }}
              >
                Khali on Vibhag #
              </label>
              <input
                type="number"
                min={2}
                max={10}
                value={customKhaliVibhagIdx}
                onChange={(e) => setCustomKhaliVibhagIdx(Number(e.target.value))}
                className="w-full rounded-lg px-2.5 py-1.5 text-xs font-mono-beat font-semibold outline-none"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  color: 'var(--text-primary)',
                }}
              />
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCreateCustomTaal}
                disabled={!customName.trim()}
                className={`flex-1 py-1.5 rounded-lg text-xs font-bold text-white disabled:opacity-45 ${scriptClass}`}
                style={{ backgroundColor: 'var(--accent-sam)' }}
              >
                {t.saveTaalBtn}
              </button>
              <button
                type="button"
                onClick={() => setCustomModalOpen(false)}
                aria-label={t.closeBtn}
                title={t.closeBtn}
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold ${scriptClass}`}
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  color: 'var(--text-secondary)',
                }}
              >
                <X className="w-3.5 h-3.5" />
                <span>{t.cancelBtn}</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* 2-Column Sticky Riyaaz Split-Pane */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
        {/* Left Sticky Column: Circular Taal Chakra + Primary Transport */}
        <div
          className="md:col-span-4 md:sticky md:top-28 rounded-2xl p-4 space-y-3.5"
          style={{
            backgroundColor: 'var(--bg-surface)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          <div>
            <h3
              className={`font-classic text-2xl font-bold leading-tight ${scriptClass}`}
              style={{ color: 'var(--text-primary)' }}
            >
              {getTaalNameInScript(selectedTaal, script)}
            </h3>
            <p
              className={`text-[11.5px] mt-0.5 ${scriptClass}`}
              style={{ color: 'var(--text-secondary)' }}
            >
              {selectedTaal.descriptions[script]}
            </p>
          </div>

          <CircularTaalChakra
            taal={selectedTaal}
            cells={displayedTaalCells}
            script={script}
            activeMatra={playbackState.currentMatra}
            avartanCount={playbackState.avartanCount}
            isPlaying={isPlayingThisTaal}
            centerSubModeLabel={
              isPlayingThisTaal && !playbackState.tablaEnabled && !playbackState.padhantEnabled
                ? renderSwaraInScript(
                    activeLehraNagma.matraSwaras[
                      Math.max(0, (playbackState.currentMatra - 1) % selectedTaal.matras)
                    ]?.[0] ?? 'S',
                    script
                  )
                : undefined
            }
          />

          {/* Dual Primary Action: Play Taal (Tabla) OR Play Lehra Only! */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-2">
            <button
              type="button"
              onClick={() => {
                if (isPlayingThisTaal && playbackState.tablaEnabled) {
                  onStopPlayback();
                } else {
                  if (!playbackState.tablaEnabled && !playbackState.padhantEnabled) {
                    onToggleTabla();
                  }
                  handlePlayCurrentSelection();
                }
              }}
              className={`w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white shadow-sm transition-transform active:scale-98 ${scriptClass}`}
              style={{ backgroundColor: 'var(--accent-sam)' }}
            >
              {isPlayingThisTaal && playbackState.tablaEnabled ? (
                <>
                  <Square className="w-4 h-4 fill-current" />
                  <span>{t.stopPlayback}</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 fill-current" />
                  <span>
                    {t.playTaalTheka} · {activeLayakari.labels[script]}
                  </span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                if (
                  isPlayingThisTaal &&
                  !playbackState.tablaEnabled &&
                  playbackState.lehraTimbre !== 'off'
                ) {
                  onStopPlayback();
                } else {
                  onPlayLehraOnly(selectedTaal);
                }
              }}
              className={`w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-transform active:scale-98 ${scriptClass}`}
              style={{
                backgroundColor:
                  isPlayingThisTaal &&
                  !playbackState.tablaEnabled &&
                  playbackState.lehraTimbre !== 'off'
                    ? 'var(--accent-tali)'
                    : 'var(--accent-tali-soft)',
                color:
                  isPlayingThisTaal &&
                  !playbackState.tablaEnabled &&
                  playbackState.lehraTimbre !== 'off'
                    ? '#ffffff'
                    : 'var(--accent-tali)',
                border: '1px solid var(--accent-tali)',
              }}
            >
              {isPlayingThisTaal &&
              !playbackState.tablaEnabled &&
              playbackState.lehraTimbre !== 'off' ? (
                <>
                  <Square className="w-3.5 h-3.5 fill-current" />
                  <span>{t.stopPlayback}</span>
                </>
              ) : (
                <>
                  <Radio className="w-4 h-4" />
                  <span>{t.playLehraOnlyBtn}</span>
                </>
              )}
            </button>
          </div>

          {/* Dedicated 5-Layer Isolation Strip right below the Chakra */}
          <div
            className="rounded-xl p-2.5 space-y-2"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <div className="grid grid-cols-5 gap-1">
              {[
                {
                  id: 'tabla',
                  label: t.layerTabla,
                  active: playbackState.tablaEnabled,
                  onClick: onToggleTabla,
                  icon: <Drum className="w-3.5 h-3.5" />,
                },
                {
                  id: 'lehra',
                  label: t.layerLehra,
                  active: playbackState.lehraTimbre !== 'off',
                  onClick: onToggleLehra,
                  icon: <Radio className="w-3.5 h-3.5" />,
                },
                {
                  id: 'tanpura',
                  label: t.layerTanpura,
                  active: playbackState.tanpuraOn,
                  onClick: onToggleTanpura,
                  icon: <Music2 className="w-3.5 h-3.5" />,
                },
                {
                  id: 'claps',
                  label: t.layerClaps,
                  active: playbackState.clapsEnabled,
                  onClick: onToggleClaps,
                  icon: <Hand className="w-3.5 h-3.5" />,
                },
                {
                  id: 'padhant',
                  label: t.layerPadhant,
                  active: playbackState.padhantEnabled,
                  onClick: onTogglePadhant,
                  icon: <Speech className="w-3.5 h-3.5" />,
                },
              ].map((ly) => (
                <button
                  key={ly.id}
                  type="button"
                  onClick={ly.onClick}
                  className={`flex flex-col items-center justify-center gap-0.5 py-1.5 px-1 rounded-lg text-[10px] font-bold transition-all ${scriptClass}`}
                  style={{
                    backgroundColor: ly.active
                      ? 'var(--accent-sam)'
                      : 'var(--bg-surface)',
                    color: ly.active ? '#ffffff' : 'var(--text-muted)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  {ly.icon}
                  <span className="truncate max-w-full">{ly.label}</span>
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-1">
              <button
                type="button"
                onClick={() => onApplyPreset('full_ensemble')}
                className={`py-1 px-2 rounded-lg text-[10.5px] font-bold truncate ${scriptClass}`}
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  color: 'var(--text-secondary)',
                }}
              >
                {t.presetFullEnsemble}
              </button>
              <button
                type="button"
                onClick={() => onApplyPreset('padhant_claps')}
                className={`py-1 px-2 rounded-lg text-[10.5px] font-bold truncate ${scriptClass}`}
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  color: 'var(--text-secondary)',
                }}
              >
                {t.presetPadhantClaps}
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Prakars, 12 Subdivisions, Sampled Lehra Nagma & Live Matra Grid */}
        <div
          className="md:col-span-8 rounded-2xl p-4 sm:p-5 space-y-4"
          style={{
            backgroundColor: 'var(--bg-surface)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          {/* Segmented Explorer Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div
              className="inline-flex flex-wrap rounded-xl p-1 gap-1"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <button
                type="button"
                onClick={() => setRightPaneTab('prakars')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${scriptClass}`}
                style={{
                  backgroundColor:
                    rightPaneTab === 'prakars' ? 'var(--bg-surface)' : 'transparent',
                  color:
                    rightPaneTab === 'prakars'
                      ? 'var(--accent-sam)'
                      : 'var(--text-secondary)',
                }}
              >
                <Music className="w-3.5 h-3.5" />
                <span>
                  {t.thekaPrakarsHeading} (
                  {formatNumberInScript(Math.max(1, prakarsForTaal.length), script)})
                </span>
              </button>

              <button
                type="button"
                onClick={() => setRightPaneTab('layakari')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${scriptClass}`}
                style={{
                  backgroundColor:
                    rightPaneTab === 'layakari' ? 'var(--bg-surface)' : 'transparent',
                  color:
                    rightPaneTab === 'layakari'
                      ? 'var(--accent-tali)'
                      : 'var(--text-secondary)',
                }}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>{t.subdivisionExplorerHeading}</span>
              </button>

              <button
                type="button"
                onClick={() => setRightPaneTab('lehra')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${scriptClass}`}
                style={{
                  backgroundColor:
                    rightPaneTab === 'lehra' ? 'var(--bg-surface)' : 'transparent',
                  color:
                    rightPaneTab === 'lehra' || playbackState.lehraTimbre !== 'off'
                      ? 'var(--accent-sam)'
                      : 'var(--text-secondary)',
                }}
              >
                <Radio className="w-3.5 h-3.5" />
                <span>{t.lehraStripHeading}</span>
              </button>
            </div>
          </div>

          {/* Tab 1: All Prakars for Selected Taal + "Living Accompanist" Auto-Fill */}
          {rightPaneTab === 'prakars' && prakarsForTaal.length > 0 && (
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="text-[11px] font-semibold" style={{ color: 'var(--text-secondary)' }}>
                  Living Accompanist Auto-Variation:
                </span>
                <div
                  className="inline-flex rounded-lg p-0.5 gap-0.5"
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  {(
                    [
                      { cycles: 0, label: 'Static' },
                      { cycles: 4, label: 'Auto-Fill Every 4×' },
                      { cycles: 8, label: 'Auto-Fill Every 8×' },
                    ] as Array<{ cycles: 0 | 4 | 8; label: string }>
                  ).map((opt) => {
                    const active = playbackState.autoPrakarCycleEvery === opt.cycles;
                    return (
                      <button
                        key={opt.cycles}
                        type="button"
                        onClick={() => onSetAutoPrakarCycleEvery(opt.cycles)}
                        className="px-2.5 py-1 rounded-md text-[11px] font-bold transition-colors"
                        style={{
                          backgroundColor: active ? 'var(--accent-sam)' : 'transparent',
                          color: active ? '#ffffff' : 'var(--text-secondary)',
                        }}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {prakarsForTaal.map((prakar) => {
                  const isSel = activePrakar?.id === prakar.id;
                  return (
                    <button
                      key={prakar.id}
                      type="button"
                      onClick={() => {
                        setSelectedPrakarId(prakar.id);
                        const nextCells =
                          selectedLayakariId === 'barabar'
                            ? prakar.cells
                            : buildLayakariDemoCells(prakar.cells, activeLayakari);
                        const lbl = `${getTaalNameInScript(selectedTaal, script)} · ${prakar.names[script]}`;
                        if (isPlayingThisTaal) {
                          onUpdateTaalCellsLive(nextCells, lbl);
                        } else {
                          onPlayTaalCells(selectedTaal, nextCells, lbl);
                        }
                      }}
                      className={`text-left rounded-xl p-2.5 transition-all ${scriptClass}`}
                      style={{
                        backgroundColor: isSel
                          ? 'var(--accent-sam-soft)'
                          : 'var(--bg-elevated)',
                        border: `1.5px solid ${
                          isSel ? 'var(--accent-sam)' : 'var(--border-subtle)'
                        }`,
                      }}
                    >
                      <div
                        className="text-xs font-bold"
                        style={{
                          color: isSel ? 'var(--accent-sam)' : 'var(--text-primary)',
                        }}
                      >
                        {prakar.names[script]}
                      </div>
                      <div
                        className="text-[11px] mt-0.5 line-clamp-1"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        {prakar.descriptions[script]}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Tab 2: 12 Layakari, Pancha-Jati & Fractional Subdivisions */}
          {rightPaneTab === 'layakari' && (
            <div
              className="rounded-xl p-3 space-y-2.5"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              {(
                [
                  { cat: 'standard', heading: t.catStandardLaya },
                  { cat: 'jati', heading: t.catJatiLaya },
                  { cat: 'fractional', heading: t.catFractionalLaya },
                ] as const
              ).map(({ cat, heading }) => (
                <div key={cat} className="flex flex-wrap items-center gap-1.5">
                  <span
                    className={`text-[10.5px] font-bold uppercase tracking-wider mr-1 ${scriptClass}`}
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {heading}:
                  </span>
                  {LAYAKARI_SPECS.filter((s) => s.category === cat).map((spec) => {
                    const active = selectedLayakariId === spec.id;
                    return (
                      <button
                        key={spec.id}
                        type="button"
                        onClick={() => {
                          setSelectedLayakariId(spec.id);
                          const base = activePrakar
                            ? activePrakar.cells
                            : selectedTaal.theka;
                          const demoCells =
                            spec.id === 'barabar'
                              ? base
                              : buildLayakariDemoCells(base, spec);
                          const lbl = `${getTaalNameInScript(selectedTaal, script)} · ${spec.labels[script]}`;
                          if (isPlayingThisTaal) {
                            onUpdateTaalCellsLive(demoCells, lbl);
                          } else {
                            onPlayTaalCells(selectedTaal, demoCells, lbl);
                          }
                        }}
                        className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${scriptClass}`}
                        style={{
                          backgroundColor: active
                            ? 'var(--accent-tali)'
                            : 'var(--bg-surface)',
                          color: active ? '#ffffff' : 'var(--text-primary)',
                          border: '1px solid var(--border-subtle)',
                        }}
                        title={spec.shortDesc[script]}
                      >
                        {spec.labels[script]}
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
          )}

          {/* Tab 3 (or Active Strip): Real Multi-Sampled Lehra Nagma Controls */}
          {rightPaneTab === 'lehra' && (
            <div
              className="rounded-xl p-3.5 space-y-3"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div
                    className={`text-xs font-bold ${scriptClass}`}
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {activeLehraNagma.names[script]}
                  </div>
                  <div
                    className={`text-[11px] ${scriptClass}`}
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {activeLehraNagma.mood[script]}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => onPlayLehraOnly(selectedTaal)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold ${scriptClass}`}
                    style={{
                      backgroundColor: 'var(--accent-tali-soft)',
                      color: 'var(--accent-tali)',
                      border: '1px solid var(--accent-tali)',
                    }}
                  >
                    <Radio className="w-3.5 h-3.5" />
                    <span>{t.playLehraOnlyBtn}</span>
                  </button>

                  <button
                    type="button"
                    onClick={onStrumSwarmandal}
                    className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold ${scriptClass}`}
                    style={{
                      backgroundColor: 'var(--bg-surface)',
                      color: 'var(--accent-tali)',
                      border: '1px solid var(--border-subtle)',
                    }}
                    title="Strum Raga Swarmandal Harp"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Swarmandal</span>
                  </button>

                  <button
                    type="button"
                    onClick={onExportLehraWav}
                    className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold ${scriptClass}`}
                    style={{
                      backgroundColor: 'var(--bg-surface)',
                      color: 'var(--text-primary)',
                      border: '1px solid var(--border-subtle)',
                    }}
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>{t.exportLehraWavBtn}</span>
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {(
                  [
                    { id: 'off', label: t.lehraOff },
                    { id: 'harmonium', label: t.lehraHarmonium },
                    { id: 'sarangi', label: t.lehraSarangi },
                    { id: 'bansuri', label: t.lehraBansuri },
                    { id: 'santoor', label: t.lehraSantoor },
                  ] as Array<{ id: LehraTimbre; label: string }>
                ).map((inst) => {
                  const active = playbackState.lehraTimbre === inst.id;
                  return (
                    <button
                      key={inst.id}
                      type="button"
                      onClick={() => onSetLehraTimbre(inst.id)}
                      className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${scriptClass}`}
                      style={{
                        backgroundColor: active
                          ? 'var(--accent-sam)'
                          : 'var(--bg-surface)',
                        color: active ? '#fff' : 'var(--text-primary)',
                        border: '1px solid var(--border-subtle)',
                      }}
                    >
                      {inst.label}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {LEHRA_RAGA_LIST.map((r) => {
                  const active = playbackState.lehraRaga === r.id;
                  return (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => {
                        onSetLehraRaga(r.id);
                        if (playbackState.lehraTimbre === 'off') {
                          onSetLehraTimbre('harmonium');
                        }
                      }}
                      className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${scriptClass}`}
                      style={{
                        backgroundColor: active
                          ? 'var(--accent-tali)'
                          : 'var(--bg-surface)',
                        color: active ? '#fff' : 'var(--text-secondary)',
                        border: '1px solid var(--border-subtle)',
                      }}
                    >
                      {r.names[script]}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Live 3-Script Lehra Swara Strip (Always collapsible AND reopenable from ANY tab!) */}
          {(rightPaneTab === 'lehra' || playbackState.lehraTimbre !== 'off') &&
            (showSwaraStrip ? (
              <div
                className="rounded-xl p-3 space-y-2"
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                  <span
                    className={`font-bold ${scriptClass}`}
                    style={{ color: 'var(--accent-tali)' }}
                  >
                    ♫ {activeLehraNagma.names[script]} ({t.tonicSa}: {playbackState.pitch}
                    {playbackState.fineTuneCents !== 0
                      ? `${playbackState.fineTuneCents > 0 ? '+' : ''}${playbackState.fineTuneCents}c`
                      : ''}
                    ){activeLehraNagma.isCustomEdited ? ' · Custom' : ''}
                  </span>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() =>
                        setEditingNagmaBeat((cur) => (cur === null ? 0 : null))
                      }
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[11px] font-bold"
                      style={{
                        backgroundColor:
                          editingNagmaBeat !== null
                            ? 'var(--accent-sam)'
                            : 'var(--bg-surface)',
                        color:
                          editingNagmaBeat !== null
                            ? '#ffffff'
                            : 'var(--text-primary)',
                        border: '1px solid var(--border-subtle)',
                      }}
                    >
                      <Edit3 className="w-3 h-3" />
                      <span>
                        {editingNagmaBeat !== null ? 'Done Swaras' : 'Edit Nagma'}
                      </span>
                    </button>

                    {activeLehraNagma.isCustomEdited && (
                      <button
                        type="button"
                        onClick={() => {
                          resetCustomNagmaSwaras(
                            playbackState.lehraRaga,
                            selectedTaal.matras
                          );
                          setNagmaEditVersion((v) => v + 1);
                        }}
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[11px] font-semibold"
                        style={{
                          backgroundColor: 'var(--bg-surface)',
                          color: 'var(--text-secondary)',
                          border: '1px solid var(--border-subtle)',
                        }}
                        title="Reset to traditional Raga Nagma"
                      >
                        <RotateCcw className="w-3 h-3" />
                        <span>Reset</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => setShowSwaraStrip(false)}
                      aria-label={t.hideSwarasBtn}
                      title={t.hideSwarasBtn}
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[11px] font-semibold ${scriptClass}`}
                      style={{
                        backgroundColor: 'var(--bg-surface)',
                        color: 'var(--text-secondary)',
                        border: '1px solid var(--border-subtle)',
                      }}
                    >
                      <EyeOff className="w-3 h-3" />
                      <span>{t.hideSwarasBtn}</span>
                    </button>
                  </div>
                </div>

                {/* Inline Custom Nagma Swara Palette when Editing a Beat */}
                {editingNagmaBeat !== null && (
                  <div
                    className="rounded-lg p-2.5 space-y-1.5"
                    style={{
                      backgroundColor: 'var(--bg-surface)',
                      border: '1px solid var(--accent-tali)',
                    }}
                  >
                    <div className="flex items-center justify-between text-[11px] font-bold">
                      <span>
                        Editing Matra {formatNumberInScript(editingNagmaBeat + 1, script)} — Click Swara (Shift+Click to add 2nd half-beat ornament):
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {EDITABLE_SWARA_TOKENS.map((sw) => (
                        <button
                          key={sw}
                          type="button"
                          onClick={(e) => {
                            const next = activeLehraNagma.matraSwaras.map((c) => [...c]);
                            const curCell = next[editingNagmaBeat] ?? ['S'];
                            if (e.shiftKey && sw !== '—' && curCell[0] !== '—') {
                              next[editingNagmaBeat] = [curCell[0], sw];
                            } else {
                              next[editingNagmaBeat] = [sw];
                              setEditingNagmaBeat(
                                (editingNagmaBeat + 1) % selectedTaal.matras
                              );
                            }
                            saveCustomNagmaSwaras(
                              playbackState.lehraRaga,
                              selectedTaal.matras,
                              next
                            );
                            setNagmaEditVersion((v) => v + 1);
                          }}
                          className={`px-2 py-1 rounded text-xs font-bold ${scriptClass}`}
                          style={{
                            backgroundColor: 'var(--bg-elevated)',
                            color: 'var(--text-primary)',
                            border: '1px solid var(--border-subtle)',
                          }}
                        >
                          {renderSwaraInScript(sw, script)}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-4 sm:grid-cols-8 gap-1.5">
                  {activeLehraNagma.matraSwaras.map((swaraCell, idx) => {
                    const matraNum = idx + 1;
                    const isCurrentBeat =
                      playbackState.isPlaying && playbackState.currentMatra === matraNum;
                    const isSelectedForEdit = editingNagmaBeat === idx;
                    const marker = matraMetaMap[idx]?.marker;
                    return (
                      <div
                        key={matraNum}
                        onClick={() => {
                          if (editingNagmaBeat !== null) {
                            setEditingNagmaBeat(idx);
                          }
                        }}
                        className={`rounded-lg px-2 py-1.5 text-center transition-all ${
                          editingNagmaBeat !== null ? 'cursor-pointer' : ''
                        } ${scriptClass}`}
                        style={{
                          backgroundColor: isCurrentBeat
                            ? 'var(--accent-tali)'
                            : isSelectedForEdit
                              ? 'var(--accent-sam-soft)'
                              : 'var(--bg-surface)',
                          color: isCurrentBeat ? '#fff' : 'var(--text-primary)',
                          border: `${isSelectedForEdit ? '1.75px' : '1px'} solid ${
                            isSelectedForEdit || marker?.kind === 'sam'
                              ? 'var(--accent-sam)'
                              : 'var(--border-subtle)'
                          }`,
                        }}
                      >
                        <div className="flex items-center justify-between text-[9.5px] opacity-75">
                          <span>{formatNumberInScript(matraNum, script)}</span>
                          {marker && <span>{marker.symbol}</span>}
                        </div>
                        <div className="text-xs font-bold mt-0.5">
                          {swaraCell
                            .map((sw) => renderSwaraInScript(sw, script))
                            .join(' ')}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => setShowSwaraStrip(true)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-bold ${scriptClass}`}
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    color: 'var(--accent-tali)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>♫ {t.showSwarasBtn}</span>
                </button>
              </div>
            ))}

          {/* Live Vibhag Matra Grid */}
          <TaalMatraGrid
            taal={selectedTaal}
            cells={displayedTaalCells}
            script={script}
            editable={false}
            showVisualControls={true}
            isSectionPlaying={isPlayingThisTaal}
            activePlaybackMatra={playbackState.currentMatra}
            activePlaybackSubBeat={playbackState.currentSubBeat}
            loopRange={playbackState.loopRange}
            onChangeLoopRange={onSetLoopRange}
          />
        </div>
      </div>
    </div>
  );
};
