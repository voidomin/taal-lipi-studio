import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  Download,
  Edit3,
  Eye,
  EyeOff,
  Flag,
  Layers,
  Lock,
  Music,
  Play,
  Plus,
  Radio,
  RotateCcw,
  Sparkles,
  Square,
  Trash2,
  Unlock,
  X,
} from 'lucide-react';
import { LehraRagaId, LehraTimbre } from '../../audio/lehraEngine';
import { LoopRange, PlaybackState, RiyaazLayerPreset } from '../../audio/riyaazEngine';
import { formatNumberInScript, UI_STRINGS } from '../../core/i18n/i18n';
import {
  EDITABLE_SWARA_TOKENS,
  filterLehraRagasByPrahar,
  RAGA_PRAHAR_OPTIONS,
  RagaPrahar,
  renderSwaraInScript,
  resetCustomNagmaSwaras,
  resolveLehraForTaal,
  saveCustomNagmaSwaras,
} from '../../core/lehras/lehraCompositions';
import { ScriptCode } from '../../core/scripts/bolDictionary';
import { parseBulkBolLine, renderBol } from '../../core/scripts/transliterate';
import { getLehraTimbreOptions } from '../shared/audioOptionConfigs';
import {
  LEHRA_INSTRUMENT_COLORS,
  LehraInstrumentIcon,
} from '../shared/LehraInstrumentIcon';
import { LayerIsolationStrip } from '../shared/LayerIsolationStrip';
import { LiveAccompanistStrip } from '../shared/LiveAccompanistStrip';
import {
  buildLayakariDemoCells,
  LAYAKARI_BY_ID,
  LAYAKARI_SPECS,
  LayakariId,
} from '../../core/taals/layakari';
import {
  buildLayakariTrainerCells,
  getLaggiPatternForTaal,
  Phase2LayakariId,
} from '../../core/taals/liveAccompanist';
import {
  computeEndingTriggerStep,
  getPrakarLayaMeta,
  LayaBand,
  THEKA_ENDINGS,
  THEKA_PRAKARS,
  ThekaEnding,
  ThekaPrakar,
} from '../../core/taals/prakarsAndRepertoire';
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
  customPrakars?: ThekaPrakar[];
  customEndings?: ThekaEnding[];
  onSaveCustomPrakar?: (prakar: ThekaPrakar) => void;
  onDeleteCustomPrakar?: (id: string) => void;
  onSaveCustomEnding?: (ending: ThekaEnding) => void;
  onDeleteCustomEnding?: (id: string) => void;
  onSelectPrakarLaya?: (prakar: ThekaPrakar | null) => void;
  onUnlockLaya?: () => void;
  selectedEndingId?: string;
  onSelectEndingId?: (id: string) => void;
  onRequestEndWithTihai?: (ending: ThekaEnding) => void;
  onCancelEnding?: () => void;
  onAuditionEnding?: (ending: ThekaEnding) => void;
  onQueuePrakarOnNextSam?: (cells: string[][], label: string, prakar: ThekaPrakar) => void;
  onCancelQueuedPrakar?: () => void;
  onExportWavWithEnding?: (cells: string[][], ending: ThekaEnding) => void;
  onOpenDailyRoutines?: () => void;
  onTriggerMukhda?: () => void;
  onTriggerAutoTihai?: () => void;
  onCancelFill?: () => void;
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
  customPrakars = [],
  customEndings = [],
  onSaveCustomPrakar,
  onDeleteCustomPrakar,
  onSaveCustomEnding,
  onDeleteCustomEnding,
  onSelectPrakarLaya,
  onUnlockLaya,
  selectedEndingId,
  onSelectEndingId,
  onRequestEndWithTihai,
  onCancelEnding,
  onAuditionEnding,
  onQueuePrakarOnNextSam,
  onCancelQueuedPrakar,
  onExportWavWithEnding,
  onOpenDailyRoutines,
  onTriggerMukhda,
  onTriggerAutoTihai,
  onCancelFill,
}) => {
  const t = UI_STRINGS[script];
  const scriptClass =
    script === 'kn' ? 'script-kn' : script === 'hi' ? 'script-hi' : 'script-en';

  const [rightPaneTab, setRightPaneTab] = useState<'prakars' | 'endings' | 'layakari' | 'lehra'>(
    'prakars'
  );
  const [switchOnNextSam, setSwitchOnNextSam] = useState<boolean>(true);
  const [layaFilter, setLayaFilter] = useState<'all' | LayaBand>('all');
  const [selectedPrakarId, setSelectedPrakarId] = useState<string>('');
  const [selectedLayakariId, setSelectedLayakariId] = useState<LayakariId>('barabar');
  const [laggiActive, setLaggiActive] = useState<boolean>(false);
  const [ragaPrahar, setRagaPrahar] = useState<RagaPrahar>('all');
  const [showSwaraStrip, setShowSwaraStrip] = useState<boolean>(true);
  const [editingNagmaBeat, setEditingNagmaBeat] = useState<number | null>(null);
  const [nagmaEditVersion, setNagmaEditVersion] = useState<number>(0);

  useEffect(() => {
    setSelectedPrakarId('');
    setLayaFilter('all');
    setLaggiActive(false);
    setEditingNagmaBeat(null);
  }, [selectedTaal.id]);

  // Custom Taal Builder Drawer State
  const [customModalOpen, setCustomModalOpen] = useState<boolean>(false);
  const [customName, setCustomName] = useState<string>('');
  const [customPattern, setCustomPattern] = useState<string>('3+4+4+4');
  const [customKhaliVibhagIdx, setCustomKhaliVibhagIdx] = useState<number>(3);

  // Custom Form (Prakar) & Custom Ending Builders
  const [customPrakarOpen, setCustomPrakarOpen] = useState<boolean>(false);
  const [customPrakarName, setCustomPrakarName] = useState<string>('');
  const [customPrakarBand, setCustomPrakarBand] = useState<LayaBand>('madhya');
  const [customPrakarMinBpm, setCustomPrakarMinBpm] = useState<number>(60);
  const [customPrakarMaxBpm, setCustomPrakarMaxBpm] = useState<number>(160);
  const [customPrakarRecBpm, setCustomPrakarRecBpm] = useState<number>(100);
  const [customPrakarBols, setCustomPrakarBols] = useState<string>('');

  const [customEndingOpen, setCustomEndingOpen] = useState<boolean>(false);
  const [customEndingName, setCustomEndingName] = useState<string>('');
  const [customEndingKind, setCustomEndingKind] = useState<'tihai' | 'chakradar' | 'cadence'>('tihai');
  const [customEndingBols, setCustomEndingBols] = useState<string>('DhaDha TiTa Dha DhaDha TiTa Dha DhaDha TiTa Dha');
  const taalStripRef = useRef<HTMLDivElement | null>(null);

  const prakarsForTaal = useMemo(
    () => [
      ...customPrakars.filter((p) => p.taalId === selectedTaal.id),
      ...THEKA_PRAKARS.filter((p) => p.taalId === selectedTaal.id),
    ],
    [customPrakars, selectedTaal.id]
  );

  const filteredPrakarsForTaal = useMemo(() => {
    if (layaFilter === 'all') return prakarsForTaal;
    return prakarsForTaal.filter(
      (p) => getPrakarLayaMeta(p, selectedTaal).layaBand === layaFilter
    );
  }, [prakarsForTaal, layaFilter, selectedTaal]);

  const endingsForTaal = useMemo(
    () => [
      ...customEndings.filter((e) => e.taalId === selectedTaal.id),
      ...THEKA_ENDINGS.filter((e) => e.taalId === selectedTaal.id),
    ],
    [customEndings, selectedTaal.id]
  );

  const activePrakar: ThekaPrakar | undefined =
    prakarsForTaal.find((p) => p.id === selectedPrakarId) ?? prakarsForTaal[0];

  const activeEnding: ThekaEnding | undefined =
    endingsForTaal.find((e) => e.id === selectedEndingId) ?? endingsForTaal[0];

  const activeLayakari = LAYAKARI_BY_ID[selectedLayakariId];
  const activeLaggiSpec = useMemo(
    () => getLaggiPatternForTaal(selectedTaal.id, selectedTaal.matras),
    [selectedTaal.id, selectedTaal.matras]
  );

  const displayedTaalCells = useMemo(() => {
    const base =
      laggiActive && activeLaggiSpec
        ? activeLaggiSpec.cells
        : activePrakar
          ? activePrakar.cells
          : selectedTaal.theka;
    if (selectedLayakariId === 'barabar') {
      return base;
    }
    return buildLayakariDemoCells(base, activeLayakari);
  }, [laggiActive, activeLaggiSpec, activePrakar, selectedTaal.theka, selectedLayakariId, activeLayakari]);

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

  const layaBandLabel = (band: LayaBand): string => {
    switch (band) {
      case 'vilambit':
        return t.layaVilambit;
      case 'madhya':
        return t.layaMadhya;
      case 'drut':
        return t.layaDrut;
      case 'ati_drut':
        return t.layaAtiDrut;
      case 'bhajan_laggi':
        return t.layaBhajanLaggi;
    }
  };

  const handleCreateCustomPrakar = () => {
    if (!onSaveCustomPrakar || !customPrakarName.trim()) return;
    const parsed = parseBulkBolLine(
      customPrakarBols.trim() ||
        selectedTaal.theka.map((c) => c.join('')).join(' ')
    );
    if (parsed.length === 0) return;
    const cells: string[][] = Array.from({ length: selectedTaal.matras }, (_, i) =>
      parsed[i] ?? selectedTaal.theka[i] ?? ['dha']
    );
    const min = Math.max(12, Math.min(420, customPrakarMinBpm));
    const max = Math.max(min, Math.min(420, customPrakarMaxBpm));
    const rec = Math.max(min, Math.min(max, customPrakarRecBpm));
    const created: ThekaPrakar = {
      id: `custom-prakar-${Date.now()}`,
      taalId: selectedTaal.id,
      layaBand: customPrakarBand,
      bpmRange: { min, max, recommended: rec },
      lockLayaRange: customPrakarBand === 'vilambit',
      source: 'custom',
      names: {
        en: customPrakarName.trim(),
        kn: customPrakarName.trim(),
        hi: customPrakarName.trim(),
      },
      descriptions: {
        en: `${layaBandLabel(customPrakarBand)} · ${min}–${max} BPM`,
        kn: `${layaBandLabel(customPrakarBand)} · ${min}–${max} BPM`,
        hi: `${layaBandLabel(customPrakarBand)} · ${min}–${max} BPM`,
      },
      cells,
    };
    onSaveCustomPrakar(created);
    setSelectedPrakarId(created.id);
    setCustomPrakarName('');
    setCustomPrakarBols('');
    setCustomPrakarOpen(false);
    if (onSelectPrakarLaya) onSelectPrakarLaya(created);
    onPlayTaalCells(
      selectedTaal,
      created.cells,
      `${getTaalNameInScript(selectedTaal, script)} · ${created.names[script]}`
    );
  };

  const handleCreateCustomEnding = () => {
    if (!onSaveCustomEnding || !customEndingName.trim()) return;
    const parsed = parseBulkBolLine(customEndingBols.trim());
    if (parsed.length === 0) return;
    const created: ThekaEnding = {
      id: `custom-ending-${Date.now()}`,
      taalId: selectedTaal.id,
      kind: customEndingKind,
      source: 'custom',
      names: {
        en: customEndingName.trim(),
        kn: customEndingName.trim(),
        hi: customEndingName.trim(),
      },
      descriptions: {
        en: `${parsed.length}-matra custom ending landing on Sam (Beat 1).`,
        kn: `${formatNumberInScript(parsed.length, 'kn')} ಮಾತ್ರೆಯ ಕಸ್ಟಮ್ ಸಮ್ ಮುಕ್ತಾಯ.`,
        hi: `${formatNumberInScript(parsed.length, 'hi')} मात्रा का कस्टम सम समापन।`,
      },
      cells: parsed,
    };
    onSaveCustomEnding(created);
    if (onSelectEndingId) onSelectEndingId(created.id);
    setCustomEndingName('');
    setCustomEndingOpen(false);
  };

  return (
    <div className="space-y-4 pb-24">
      {/* Top Taal Cycle Selector Strip */}
      <div className="studio-card p-3.5 sm:p-4 space-y-2.5">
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

          <div className="flex flex-wrap items-center gap-2">
            {onOpenDailyRoutines && (
              <button
                type="button"
                onClick={onOpenDailyRoutines}
                className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold ${scriptClass}`}
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  color: 'var(--accent-tali)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <Clock className="w-3.5 h-3.5" />
                <span>{t.dailyRoutinesHeading}</span>
              </button>
            )}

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
              className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold text-white shadow-xs transition-opacity hover:opacity-90 ${scriptClass}`}
              style={{ backgroundColor: 'var(--accent-sam)' }}
            >
              <span>{t.openBandishStudioCta}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Scrollable Pill Strip of All 14+ Taals with Left/Right Scroll Arrows */}
        <div className="relative flex items-center gap-1">
          <button
            type="button"
            onClick={() => taalStripRef.current?.scrollBy({ left: -240, behavior: 'smooth' })}
            className="hidden sm:inline-flex items-center justify-center w-7 h-7 rounded-lg shrink-0 transition-opacity hover:opacity-90"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              color: 'var(--text-secondary)',
              border: '1px solid var(--border-subtle)',
            }}
            aria-label="Scroll taals left"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <div ref={taalStripRef} className="flex items-center gap-1.5 overflow-x-auto pb-1 pr-3 flex-1">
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
          <button
            type="button"
            onClick={() => taalStripRef.current?.scrollBy({ left: 240, behavior: 'smooth' })}
            className="hidden sm:inline-flex items-center justify-center w-7 h-7 rounded-lg shrink-0 transition-opacity hover:opacity-90"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              color: 'var(--text-secondary)',
              border: '1px solid var(--border-subtle)',
            }}
            aria-label="Scroll taals right"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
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
                className={`block text-[10.5px] font-bold mb-1 ${scriptClass}`}
                style={{ color: 'var(--text-muted)' }}
              >
                {t.customTaalNameLabel}
              </label>
              <input
                type="text"
                value={customName}
                onChange={(e) => setCustomName(e.target.value)}
                placeholder={t.customTaalNamePlaceholder}
                className={`w-full rounded-lg px-2.5 py-1.5 text-xs font-semibold outline-none ${scriptClass}`}
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  color: 'var(--text-primary)',
                }}
              />
            </div>
            <div>
              <label
                className={`block text-[10.5px] font-bold mb-1 ${scriptClass}`}
                style={{ color: 'var(--text-muted)' }}
              >
                {t.customTaalPatternLabel}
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
                className={`block text-[10.5px] font-bold mb-1 ${scriptClass}`}
                style={{ color: 'var(--text-muted)' }}
              >
                {t.customTaalKhaliLabel}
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
                className={`flex-1 py-1.5 rounded-lg text-xs font-bold text-white disabled:opacity-60 disabled:text-white/80 ${scriptClass}`}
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
        <div className="md:col-span-4 md:sticky md:top-24 studio-card p-4 sm:p-5 space-y-3.5">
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

            {/* Radel Taalmala / Sunadamala DX Style 1-Tap "End with Tihai -> Sam" */}
            {activeEnding && onRequestEndWithTihai && (
              <button
                type="button"
                disabled={!isPlayingThisTaal}
                onClick={() => {
                  if (playbackState.pendingEnding?.active && onCancelEnding) {
                    onCancelEnding();
                  } else {
                    onRequestEndWithTihai(activeEnding);
                  }
                }}
                className={`w-full inline-flex items-center justify-center gap-2 py-2 px-3 rounded-xl text-xs font-extrabold transition-all disabled:opacity-40 sm:col-span-2 md:col-span-1 ${scriptClass}`}
                style={{
                  backgroundColor: playbackState.pendingEnding?.active
                    ? '#b45309'
                    : 'var(--bg-elevated)',
                  color: playbackState.pendingEnding?.active
                    ? '#ffffff'
                    : 'var(--accent-sam)',
                  border: `1.5px solid ${
                    playbackState.pendingEnding?.active ? '#b45309' : 'var(--accent-sam)'
                  }`,
                }}
                title={activeEnding.names[script]}
              >
                <Flag className="w-3.5 h-3.5" />
                <span>
                  {playbackState.pendingEnding?.active
                    ? playbackState.pendingEnding.phase === 'playing_ending'
                      ? t.endingPlayingBanner
                      : `${t.endingCueCountdown(playbackState.pendingEnding.beatsUntilStart)} (${t.cancelEndingBtn})`
                    : t.endWithTihaiBtn}
                </span>
              </button>
            )}
          </div>

          {/* Active Vilambit / Laya Tempo Guardrail Badge */}
          {playbackState.layaLock && (
            <div
              className="rounded-xl px-3 py-2 flex items-center justify-between gap-2 text-xs"
              style={{
                backgroundColor: 'var(--accent-tali-soft)',
                border: '1px solid var(--accent-tali)',
              }}
            >
              <div className="flex items-center gap-1.5 min-w-0">
                <Lock className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--accent-tali)' }} />
                <span className={`font-bold truncate ${scriptClass}`} style={{ color: 'var(--accent-tali)' }}>
                  {playbackState.layaLock.label} ({playbackState.layaLock.min}–{playbackState.layaLock.max} BPM)
                </span>
              </div>
              {onUnlockLaya && (
                <button
                  type="button"
                  onClick={onUnlockLaya}
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10.5px] font-bold bg-white/80 dark:bg-black/30 shrink-0"
                  style={{ color: 'var(--text-primary)' }}
                >
                  <Unlock className="w-3 h-3" />
                  <span>{t.unlockLayaBtn}</span>
                </button>
              )}
            </div>
          )}

          {/* Dedicated 5-Layer Isolation Strip right below the Chakra — mobile/tablet only */}
          <div
            className="lg:hidden rounded-xl p-2.5 space-y-2"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <LayerIsolationStrip
              t={t}
              state={playbackState}
              scriptClass={scriptClass}
              variant="mobile_card"
              onToggleTabla={onToggleTabla}
              onToggleLehra={onToggleLehra}
              onToggleTanpura={onToggleTanpura}
              onToggleClaps={onToggleClaps}
              onTogglePadhant={onTogglePadhant}
            />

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
          {/* Sticky Compact Mobile Live Beat & Ending Strip (visible on < md while scrolling forms) */}
          {(() => {
            const curMatra = Math.max(1, ((playbackState.currentMatra - 1) % selectedTaal.matras) + 1);
            const curMarker = matraMetaMap[curMatra - 1]?.marker;
            const curCell = displayedTaalCells[(curMatra - 1) % displayedTaalCells.length] ?? [];
            return (
              <div
                className="md:hidden sticky top-[104px] z-20 rounded-xl px-3 py-2 flex items-center justify-between gap-2 shadow-sm backdrop-blur-md"
                style={{
                  backgroundColor: 'color-mix(in srgb, var(--bg-elevated) 94%, transparent)',
                  border: '1px solid var(--border-strong)',
                }}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className="inline-flex items-center justify-center w-7 h-7 rounded-lg text-xs font-extrabold text-white shrink-0 font-mono-beat"
                    style={{
                      backgroundColor:
                        curMarker?.kind === 'khali'
                          ? 'var(--accent-bayan)'
                          : curMarker?.kind === 'sam'
                            ? 'var(--accent-sam)'
                            : 'var(--accent-tali)',
                    }}
                  >
                    {formatNumberInScript(curMatra, script)}
                  </span>
                  <div className="min-w-0">
                    <div className={`text-xs font-bold truncate ${scriptClass}`} style={{ color: 'var(--text-primary)' }}>
                      {curCell.map((tok) => renderBol(tok, script)).join('')} ·{' '}
                      <span className="opacity-70">{curMarker ? curMarker.symbol : '·'}</span>
                    </div>
                    <div className={`text-[10px] truncate ${scriptClass}`} style={{ color: 'var(--text-muted)' }}>
                      {activePrakar ? activePrakar.names[script] : t.baseTheka}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  {activeEnding && isPlayingThisTaal && onRequestEndWithTihai && (
                    <button
                      type="button"
                      onClick={() =>
                        playbackState.pendingEnding?.active && onCancelEnding
                          ? onCancelEnding()
                          : onRequestEndWithTihai(activeEnding)
                      }
                      className="px-2 py-1 rounded-lg text-[10px] font-bold text-white"
                      style={{
                        backgroundColor: playbackState.pendingEnding?.active
                          ? '#b45309'
                          : 'var(--accent-sam)',
                      }}
                    >
                      {playbackState.pendingEnding?.active
                        ? `${playbackState.pendingEnding.beatsUntilStart}m`
                        : 'Tihai→Sam'}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() =>
                      isPlayingThisTaal ? onStopPlayback() : handlePlayCurrentSelection()
                    }
                    className="p-1.5 rounded-lg text-white"
                    style={{
                      backgroundColor: isPlayingThisTaal ? '#b91c1c' : 'var(--accent-sam)',
                    }}
                    aria-label={isPlayingThisTaal ? t.stopPlayback : t.playTaalTheka}
                  >
                    {isPlayingThisTaal ? (
                      <Square className="w-3.5 h-3.5 fill-current" />
                    ) : (
                      <Play className="w-3.5 h-3.5 fill-current" />
                    )}
                  </button>
                </div>
              </div>
            );
          })()}

          {/* Compact Above-the-Fold Live Vibhag Matra Grid (right beside sticky Taal Chakra!) */}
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

          {/* Phase 2 Live Accompanist & Layakari Trainer Strip */}
          <LiveAccompanistStrip
            selectedTaal={selectedTaal}
            playbackState={playbackState}
            script={script}
            laggiActive={laggiActive}
            activeLayakariId={
              (['barabar', 'aad', 'dugun', 'tigun', 'chaugun'] as const).includes(
                selectedLayakariId as Phase2LayakariId
              )
                ? (selectedLayakariId as Phase2LayakariId)
                : 'barabar'
            }
            onToggleLaggi={() => {
              if (!activeLaggiSpec) return;
              const nextOn = !laggiActive;
              setLaggiActive(nextOn);
              const nextCells = nextOn
                ? activeLaggiSpec.cells
                : activePrakar
                  ? activePrakar.cells
                  : selectedTaal.theka;
              const lbl = nextOn
                ? `${getTaalNameInScript(selectedTaal, script)} · ${activeLaggiSpec.label}`
                : `${getTaalNameInScript(selectedTaal, script)} · ${
                    activePrakar ? activePrakar.names[script] : t.baseTheka
                  }`;
              if (isPlayingThisTaal) {
                onUpdateTaalCellsLive(nextCells, lbl);
              }
            }}
            onTriggerMukhda={() => onTriggerMukhda?.()}
            onTriggerAutoTihai={() => onTriggerAutoTihai?.()}
            onCancelFill={() => onCancelFill?.()}
            onSelectLayakari={(id) => {
              setSelectedLayakariId(id);
              const base =
                laggiActive && activeLaggiSpec
                  ? activeLaggiSpec.cells
                  : activePrakar
                    ? activePrakar.cells
                    : selectedTaal.theka;
              const demoCells = buildLayakariTrainerCells(base, id);
              const lbl = `${getTaalNameInScript(selectedTaal, script)} · ${LAYAKARI_BY_ID[id].labels[script]}`;
              if (isPlayingThisTaal) {
                onUpdateTaalCellsLive(demoCells, lbl);
              } else {
                onPlayTaalCells(selectedTaal, demoCells, lbl);
              }
            }}
          />

          {/* Segmented Explorer Tabs (Calm underline pill switcher) */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex flex-wrap rounded-full p-1 gap-0.5 studio-pill-track">
              <button
                type="button"
                onClick={() => setRightPaneTab('prakars')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11.5px] font-semibold whitespace-nowrap transition-all ${scriptClass} ${
                  rightPaneTab === 'prakars' ? 'studio-pill-active' : 'hover:opacity-80'
                }`}
                style={{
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
                onClick={() => setRightPaneTab('endings')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11.5px] font-semibold whitespace-nowrap transition-all ${scriptClass} ${
                  rightPaneTab === 'endings' ? 'studio-pill-active' : 'hover:opacity-80'
                }`}
                style={{
                  color:
                    rightPaneTab === 'endings'
                      ? 'var(--accent-sam)'
                      : 'var(--text-secondary)',
                }}
              >
                <Flag className="w-3.5 h-3.5" />
                <span>
                  {t.tabEndings} ({formatNumberInScript(endingsForTaal.length, script)})
                </span>
              </button>

              <button
                type="button"
                onClick={() => setRightPaneTab('layakari')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11.5px] font-semibold whitespace-nowrap transition-all ${scriptClass} ${
                  rightPaneTab === 'layakari' ? 'studio-pill-active' : 'hover:opacity-80'
                }`}
                style={{
                  color:
                    rightPaneTab === 'layakari'
                      ? 'var(--accent-bayan)'
                      : 'var(--text-secondary)',
                }}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>{t.subdivisionExplorerHeading}</span>
              </button>

              <button
                type="button"
                onClick={() => setRightPaneTab('lehra')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11.5px] font-semibold whitespace-nowrap transition-all ${scriptClass} ${
                  rightPaneTab === 'lehra' ? 'studio-pill-active' : 'hover:opacity-80'
                }`}
                style={{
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

          {/* Tab 1: Laya-Categorized Prakars + Custom Form Builder + "Living Accompanist" Auto-Fill */}
          {rightPaneTab === 'prakars' && prakarsForTaal.length > 0 && (
            <div className="space-y-3">
              {/* Top Bar: Laya Band Filter Pills + "+ Custom Form" */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1">
                  {(
                    [
                      { id: 'all', label: t.layaAll },
                      { id: 'vilambit', label: t.layaVilambit },
                      { id: 'madhya', label: t.layaMadhya },
                      { id: 'drut', label: t.layaDrut },
                      { id: 'ati_drut', label: t.layaAtiDrut },
                      { id: 'bhajan_laggi', label: t.layaBhajanLaggi },
                    ] as const
                  ).map((pill) => {
                    const count =
                      pill.id === 'all'
                        ? prakarsForTaal.length
                        : prakarsForTaal.filter(
                            (p) => getPrakarLayaMeta(p, selectedTaal).layaBand === pill.id
                          ).length;
                    if (pill.id !== 'all' && count === 0) return null;
                    const active = layaFilter === pill.id;
                    return (
                      <button
                        key={pill.id}
                        type="button"
                        onClick={() => setLayaFilter(pill.id)}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all ${scriptClass}`}
                        style={{
                          backgroundColor: active
                            ? 'var(--accent-sam)'
                            : 'var(--bg-elevated)',
                          color: active ? '#ffffff' : 'var(--text-secondary)',
                          border: '1px solid var(--border-subtle)',
                        }}
                      >
                        {pill.label} ({formatNumberInScript(count, script)})
                      </button>
                    );
                  })}
                </div>

                {onSaveCustomPrakar && (
                  <button
                    type="button"
                    onClick={() => {
                      setCustomPrakarBols(
                        selectedTaal.theka.map((c) => c.join('')).join(' ')
                      );
                      setCustomPrakarOpen((v) => !v);
                    }}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold ${scriptClass}`}
                    style={{
                      backgroundColor: 'var(--accent-tali-soft)',
                      color: 'var(--accent-tali)',
                      border: '1px solid var(--accent-tali)',
                    }}
                  >
                    <Plus className="w-3 h-3" />
                    <span>{t.addCustomFormBtn.replace(/^\+\s*/, '')}</span>
                  </button>
                )}
              </div>

              {/* Custom Taal Form Inline Builder */}
              {customPrakarOpen && (
                <div
                  className="rounded-xl p-3 space-y-2.5"
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    border: '1.5px solid var(--accent-tali)',
                  }}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold" style={{ color: 'var(--accent-tali)' }}>
                      {t.addCustomFormBtn} ({getTaalNameInScript(selectedTaal, script)})
                    </span>
                    <button type="button" onClick={() => setCustomPrakarOpen(false)}>
                      <X className="w-3.5 h-3.5" style={{ color: 'var(--text-muted)' }} />
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={customPrakarName}
                      onChange={(e) => setCustomPrakarName(e.target.value)}
                      placeholder="Form Name (e.g. My Vilambit Ektaal)"
                      className="rounded-lg px-2.5 py-1.5 text-xs outline-none"
                      style={{
                        backgroundColor: 'var(--bg-surface)',
                        color: 'var(--text-primary)',
                        border: '1px solid var(--border-subtle)',
                      }}
                    />
                    <select
                      value={customPrakarBand}
                      onChange={(e) => {
                        const b = e.target.value as LayaBand;
                        setCustomPrakarBand(b);
                        if (b === 'vilambit') {
                          setCustomPrakarMinBpm(12);
                          setCustomPrakarMaxBpm(55);
                          setCustomPrakarRecBpm(30);
                        } else if (b === 'ati_drut') {
                          setCustomPrakarMinBpm(240);
                          setCustomPrakarMaxBpm(420);
                          setCustomPrakarRecBpm(300);
                        } else if (b === 'drut') {
                          setCustomPrakarMinBpm(140);
                          setCustomPrakarMaxBpm(260);
                          setCustomPrakarRecBpm(185);
                        } else {
                          setCustomPrakarMinBpm(60);
                          setCustomPrakarMaxBpm(165);
                          setCustomPrakarRecBpm(100);
                        }
                      }}
                      className="rounded-lg px-2.5 py-1.5 text-xs font-semibold outline-none"
                      style={{
                        backgroundColor: 'var(--bg-surface)',
                        color: 'var(--text-primary)',
                        border: '1px solid var(--border-subtle)',
                      }}
                    >
                      <option value="vilambit">{t.layaVilambit} (Auto-Lock)</option>
                      <option value="madhya">{t.layaMadhya}</option>
                      <option value="drut">{t.layaDrut}</option>
                      <option value="ati_drut">{t.layaAtiDrut}</option>
                      <option value="bhajan_laggi">{t.layaBhajanLaggi}</option>
                    </select>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-[11px]">
                    <label className="space-y-0.5">
                      <span style={{ color: 'var(--text-muted)' }}>Min BPM</span>
                      <input
                        type="number"
                        min={12}
                        max={420}
                        value={customPrakarMinBpm}
                        onChange={(e) => setCustomPrakarMinBpm(Number(e.target.value))}
                        className="w-full rounded-lg px-2 py-1 text-xs font-bold outline-none"
                        style={{ backgroundColor: 'var(--bg-surface)', color: 'var(--text-primary)' }}
                      />
                    </label>
                    <label className="space-y-0.5">
                      <span style={{ color: 'var(--text-muted)' }}>Rec BPM</span>
                      <input
                        type="number"
                        min={12}
                        max={420}
                        value={customPrakarRecBpm}
                        onChange={(e) => setCustomPrakarRecBpm(Number(e.target.value))}
                        className="w-full rounded-lg px-2 py-1 text-xs font-bold outline-none"
                        style={{ backgroundColor: 'var(--bg-surface)', color: 'var(--text-primary)' }}
                      />
                    </label>
                    <label className="space-y-0.5">
                      <span style={{ color: 'var(--text-muted)' }}>Max BPM</span>
                      <input
                        type="number"
                        min={12}
                        max={420}
                        value={customPrakarMaxBpm}
                        onChange={(e) => setCustomPrakarMaxBpm(Number(e.target.value))}
                        className="w-full rounded-lg px-2 py-1 text-xs font-bold outline-none"
                        style={{ backgroundColor: 'var(--bg-surface)', color: 'var(--text-primary)' }}
                      />
                    </label>
                  </div>
                  <input
                    type="text"
                    value={customPrakarBols}
                    onChange={(e) => setCustomPrakarBols(e.target.value)}
                    placeholder={`Enter ${selectedTaal.matras} beats (e.g. Dha Dhin Dhin Dha...)`}
                    className="w-full rounded-lg px-2.5 py-1.5 text-xs outline-none"
                    style={{
                      backgroundColor: 'var(--bg-surface)',
                      color: 'var(--text-primary)',
                      border: '1px solid var(--border-subtle)',
                    }}
                  />
                  <button
                    type="button"
                    onClick={handleCreateCustomPrakar}
                    className="px-3 py-1.5 rounded-lg text-xs font-bold text-white"
                    style={{ backgroundColor: 'var(--accent-sam)' }}
                  >
                    Save &amp; Play Form
                  </button>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[11px] font-semibold" style={{ color: 'var(--text-secondary)' }}>
                    Switch:
                  </span>
                  <div
                    className="inline-flex rounded-lg p-0.5 gap-0.5"
                    style={{
                      backgroundColor: 'var(--bg-elevated)',
                      border: '1px solid var(--border-subtle)',
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setSwitchOnNextSam(false)}
                      className={`px-2 py-0.5 rounded-md text-[11px] font-bold ${scriptClass}`}
                      style={{
                        backgroundColor: !switchOnNextSam ? 'var(--accent-tali)' : 'transparent',
                        color: !switchOnNextSam ? '#ffffff' : 'var(--text-secondary)',
                      }}
                    >
                      {t.switchInstantLabel}
                    </button>
                    <button
                      type="button"
                      onClick={() => setSwitchOnNextSam(true)}
                      className={`px-2 py-0.5 rounded-md text-[11px] font-bold ${scriptClass}`}
                      style={{
                        backgroundColor: switchOnNextSam ? 'var(--accent-sam)' : 'transparent',
                        color: switchOnNextSam ? '#ffffff' : 'var(--text-secondary)',
                      }}
                    >
                      {t.switchNextSamLabel}
                    </button>
                  </div>
                </div>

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

              {playbackState.pendingTransition && (
                <div
                  className="rounded-xl px-3 py-2 flex items-center justify-between gap-2 text-xs font-bold"
                  style={{
                    backgroundColor: 'var(--accent-tali-soft)',
                    border: '1px solid var(--accent-tali)',
                    color: 'var(--accent-tali)',
                  }}
                >
                  <span className={scriptClass}>
                    ⏳{' '}
                    {t.switchingToNextSam(
                      playbackState.pendingTransition.label,
                      playbackState.pendingTransition.beatsRemaining
                    )}
                  </span>
                  {onCancelQueuedPrakar && (
                    <button
                      type="button"
                      onClick={onCancelQueuedPrakar}
                      className="px-2 py-0.5 rounded-md text-[11px] font-bold bg-white/80 dark:bg-black/30"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {t.cancelBtn}
                    </button>
                  )}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 lg:max-h-[520px] lg:overflow-y-auto pr-0.5">
                {filteredPrakarsForTaal.map((prakar) => {
                  const isSel = activePrakar?.id === prakar.id;
                  const meta = getPrakarLayaMeta(prakar, selectedTaal);
                  return (
                    <div
                      key={prakar.id}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          (e.currentTarget as HTMLDivElement).click();
                        }
                      }}
                      onClick={() => {
                        setSelectedPrakarId(prakar.id);
                        const nextCells =
                          selectedLayakariId === 'barabar'
                            ? prakar.cells
                            : buildLayakariDemoCells(prakar.cells, activeLayakari);
                        const lbl = `${getTaalNameInScript(selectedTaal, script)} · ${prakar.names[script]}`;
                        if (isPlayingThisTaal) {
                          if (switchOnNextSam && onQueuePrakarOnNextSam) {
                            onQueuePrakarOnNextSam(nextCells, prakar.names[script], prakar);
                          } else {
                            if (onSelectPrakarLaya) onSelectPrakarLaya(prakar);
                            onUpdateTaalCellsLive(nextCells, lbl);
                          }
                        } else {
                          if (onSelectPrakarLaya) onSelectPrakarLaya(prakar);
                          onPlayTaalCells(selectedTaal, nextCells, lbl);
                        }
                      }}
                      className={`text-left rounded-xl p-2.5 transition-all cursor-pointer ${scriptClass}`}
                      style={{
                        backgroundColor: isSel
                          ? 'var(--accent-sam-soft)'
                          : 'var(--bg-elevated)',
                        border: `1.5px solid ${
                          isSel ? 'var(--accent-sam)' : 'var(--border-subtle)'
                        }`,
                      }}
                    >
                      <div className="flex items-start justify-between gap-1.5">
                        <div
                          className="text-xs font-bold leading-snug"
                          style={{
                            color: isSel ? 'var(--accent-sam)' : 'var(--text-primary)',
                          }}
                        >
                          {prakar.names[script]}
                        </div>
                        {prakar.source === 'custom' && onDeleteCustomPrakar && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onDeleteCustomPrakar(prakar.id);
                            }}
                            className="p-0.5 rounded opacity-70 hover:opacity-100 shrink-0"
                            style={{ color: 'var(--accent-sam)' }}
                            title="Delete Custom Form"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        )}
                      </div>
                      <div
                        className="text-[11px] mt-0.5 line-clamp-1"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        {prakar.descriptions[script]}
                      </div>
                      <div className="flex flex-wrap items-center gap-1 mt-1.5">
                        <span
                          className="inline-flex items-center gap-0.5 text-[10px] font-bold px-1.5 py-0.5 rounded"
                          style={{
                            backgroundColor: 'var(--bg-surface)',
                            color: 'var(--accent-tali)',
                          }}
                        >
                          {meta.lockLayaRange && <Lock className="w-2.5 h-2.5" />}
                          <span>
                            {layaBandLabel(meta.layaBand)} · {meta.bpmRange.min}–{meta.bpmRange.max}
                          </span>
                        </span>
                        {prakar.source && (
                          <span
                            className="text-[10px] font-semibold px-1.5 py-0.5 rounded"
                            style={{
                              backgroundColor: 'var(--bg-surface)',
                              color: 'var(--text-muted)',
                            }}
                          >
                            {prakar.source === 'guru'
                              ? 'Guru Notes'
                              : prakar.source === 'custom'
                                ? 'Custom'
                                : 'Classical'}
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Tab 1b: Radel-Style Per-Taal Endings (Tihai / Chakradar / Sam Cadence) */}
          {rightPaneTab === 'endings' && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-[11.5px]" style={{ color: 'var(--text-secondary)' }}>
                  Select your preferred Sam Ending — then tap{' '}
                  <strong>{t.endWithTihaiBtn}</strong> anytime while playing to land squarely on Beat 1 (Sam).
                </p>
                {onSaveCustomEnding && (
                  <button
                    type="button"
                    onClick={() => setCustomEndingOpen((v) => !v)}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold ${scriptClass}`}
                    style={{
                      backgroundColor: 'var(--accent-tali-soft)',
                      color: 'var(--accent-tali)',
                      border: '1px solid var(--accent-tali)',
                    }}
                  >
                    <Plus className="w-3 h-3" />
                    <span>{t.addCustomEndingBtn.replace(/^\+\s*/, '')}</span>
                  </button>
                )}
              </div>

              {customEndingOpen && (
                <div
                  className="rounded-xl p-3 space-y-2.5"
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    border: '1.5px solid var(--accent-tali)',
                  }}
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={customEndingName}
                      onChange={(e) => setCustomEndingName(e.target.value)}
                      placeholder="Ending Name (e.g. Fast Bhajan Sam Tihai)"
                      className="rounded-lg px-2.5 py-1.5 text-xs outline-none"
                      style={{
                        backgroundColor: 'var(--bg-surface)',
                        color: 'var(--text-primary)',
                        border: '1px solid var(--border-subtle)',
                      }}
                    />
                    <select
                      value={customEndingKind}
                      onChange={(e) =>
                        setCustomEndingKind(e.target.value as 'tihai' | 'chakradar' | 'cadence')
                      }
                      className="rounded-lg px-2.5 py-1.5 text-xs font-semibold outline-none"
                      style={{
                        backgroundColor: 'var(--bg-surface)',
                        color: 'var(--text-primary)',
                        border: '1px solid var(--border-subtle)',
                      }}
                    >
                      <option value="tihai">Tihai</option>
                      <option value="chakradar">Chakradar</option>
                      <option value="cadence">Soft Sam Cadence</option>
                    </select>
                  </div>
                  <input
                    type="text"
                    value={customEndingBols}
                    onChange={(e) => setCustomEndingBols(e.target.value)}
                    placeholder="Bols (last stroke = Sam, e.g. DhaDha TiTa Dha DhaDha TiTa Dha DhaDha TiTa Dha)"
                    className="w-full rounded-lg px-2.5 py-1.5 text-xs outline-none"
                    style={{
                      backgroundColor: 'var(--bg-surface)',
                      color: 'var(--text-primary)',
                      border: '1px solid var(--border-subtle)',
                    }}
                  />
                  <button
                    type="button"
                    onClick={handleCreateCustomEnding}
                    className="px-3 py-1.5 rounded-lg text-xs font-bold text-white"
                    style={{ backgroundColor: 'var(--accent-sam)' }}
                  >
                    Save Custom Ending
                  </button>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {endingsForTaal.map((ending) => {
                  const isSel = activeEnding?.id === ending.id;
                  const cueInfo = computeEndingTriggerStep(
                    0,
                    selectedTaal.matras,
                    ending.cells.length
                  );
                  return (
                    <div
                      key={ending.id}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          onSelectEndingId?.(ending.id);
                        }
                      }}
                      onClick={() => onSelectEndingId && onSelectEndingId(ending.id)}
                      className={`rounded-xl p-3 space-y-2 cursor-pointer transition-all ${scriptClass}`}
                      style={{
                        backgroundColor: isSel
                          ? 'var(--accent-sam-soft)'
                          : 'var(--bg-elevated)',
                        border: `1.5px solid ${
                          isSel ? 'var(--accent-sam)' : 'var(--border-subtle)'
                        }`,
                      }}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div
                          className="text-xs font-bold leading-snug"
                          style={{
                            color: isSel ? 'var(--accent-sam)' : 'var(--text-primary)',
                          }}
                        >
                          {ending.names[script]}
                        </div>
                        {ending.source === 'custom' && onDeleteCustomEnding && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onDeleteCustomEnding(ending.id);
                            }}
                            className="p-0.5 rounded opacity-70 hover:opacity-100 shrink-0"
                            style={{ color: 'var(--accent-sam)' }}
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        )}
                      </div>
                      <p className="text-[11px]" style={{ color: 'var(--text-secondary)' }}>
                        {ending.descriptions[script]}
                      </p>
                      <div
                        className={`text-[11px] font-semibold px-2 py-1 rounded-lg ${scriptClass}`}
                        style={{
                          backgroundColor: 'var(--bg-surface)',
                          color: 'var(--text-primary)',
                        }}
                      >
                        {ending.cells
                          .map((c) => c.map((tok) => renderBol(tok, script)).join(''))
                          .join(' · ')}
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-1.5 pt-1">
                        <span className="text-[10px] font-bold" style={{ color: 'var(--accent-tali)' }}>
                          Cues at Matra {formatNumberInScript(cueInfo.neededStartMatra, script)} → Sam
                        </span>
                        <div className="flex items-center gap-1.5">
                          {onExportWavWithEnding && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                onExportWavWithEnding(displayedTaalCells, ending);
                              }}
                              className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[10.5px] font-bold"
                              style={{
                                backgroundColor: 'var(--bg-surface)',
                                color: 'var(--accent-tali)',
                                border: '1px solid var(--border-subtle)',
                              }}
                              title={t.exportWithEndingWavBtn}
                            >
                              <Download className="w-3 h-3" />
                              <span>.WAV</span>
                            </button>
                          )}
                          {onAuditionEnding && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                onAuditionEnding(ending);
                              }}
                              className="px-2 py-1 rounded-lg text-[10.5px] font-bold"
                              style={{
                                backgroundColor: 'var(--bg-surface)',
                                color: 'var(--text-primary)',
                                border: '1px solid var(--border-subtle)',
                              }}
                            >
                              ▶ {t.auditionEndingBtn}
                            </button>
                          )}
                          {isPlayingThisTaal && onRequestEndWithTihai && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                if (onSelectEndingId) onSelectEndingId(ending.id);
                                onRequestEndWithTihai(ending);
                              }}
                              className="px-2 py-1 rounded-lg text-[10.5px] font-bold text-white"
                              style={{ backgroundColor: 'var(--accent-sam)' }}
                            >
                              {t.endWithTihaiBtn}
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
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
                        className={`px-2 py-1 rounded-lg text-[11.5px] font-bold transition-all ${scriptClass}`}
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

              <div className="flex flex-wrap items-center gap-2">
                {getLehraTimbreOptions(t).map((inst) => {
                  const active = playbackState.lehraTimbre === inst.id;
                  const visual = LEHRA_INSTRUMENT_COLORS[inst.id];
                  return (
                    <button
                      key={inst.id}
                      type="button"
                      onClick={() => onSetLehraTimbre(inst.id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${scriptClass}`}
                      style={{
                        backgroundColor: active
                          ? visual.accent
                          : 'var(--bg-surface)',
                        color: active ? '#fff' : visual.accent,
                        border: `1.5px solid ${
                          active ? visual.accent : 'var(--border-subtle)'
                        }`,
                        boxShadow: active
                          ? `0 2px 10px ${visual.softBg}`
                          : 'none',
                      }}
                    >
                      <LehraInstrumentIcon instrument={inst.id} className="w-3.5 h-3.5 shrink-0" />
                      <span>{inst.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Raga Prahar (Time-of-Day) Filter Strip */}
              <div className="flex flex-wrap items-center gap-1">
                {RAGA_PRAHAR_OPTIONS.map((opt) => {
                  const active = ragaPrahar === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setRagaPrahar(opt.id)}
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold transition-all ${scriptClass} ${
                        active ? 'studio-pill-active' : 'hover:opacity-80'
                      }`}
                      style={{
                        color: active ? 'var(--accent-tali)' : 'var(--text-secondary)',
                        border: `1px solid ${
                          active ? 'var(--accent-tali)' : 'var(--border-subtle)'
                        }`,
                      }}
                    >
                      {opt.labels[script]}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {filterLehraRagasByPrahar(ragaPrahar).map((r) => {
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
                        role="button"
                        tabIndex={editingNagmaBeat !== null ? 0 : -1}
                        onKeyDown={(e) => {
                          if (
                            editingNagmaBeat !== null &&
                            (e.key === 'Enter' || e.key === ' ')
                          ) {
                            e.preventDefault();
                            setEditingNagmaBeat(idx);
                          }
                        }}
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
        </div>
      </div>
    </div>
  );
};
