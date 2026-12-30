import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Calculator,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Copy,
  Download,
  Edit3,
  FlipHorizontal,
  ListMusic,
  PanelLeftClose,
  PanelLeftOpen,
  Play,
  Plus,
  Printer,
  Radio,
  RotateCcw,
  RotateCw,
  Search,
  Share2,
  Sparkles,
  Square,
  Star,
  Trash2,
  Type,
  Wand2,
  X,
} from 'lucide-react';
import { LoopRange, PlaybackState } from '../../audio/riyaazEngine';
import {
  FORM_TYPE_LABELS,
  formatNumberInScript,
  GHARANA_LABELS,
  UI_STRINGS,
} from '../../core/i18n/i18n';
import { generateSmartPaltasFromKayda } from '../../core/palta/paltaGenerator';
import { QUICK_PALETTE_BOLS, ScriptCode } from '../../core/scripts/bolDictionary';
import {
  parseBulkBolLine,
  renderBol,
  toKhaliBol,
} from '../../core/scripts/transliterate';
import { LAYAKARI_SPECS } from '../../core/taals/layakari';
import {
  NOTEBOOK_WARMUP_DRILLS,
  WarmUpDrillPreset,
} from '../../core/taals/guruNotebookSyllabus';
import {
  COMPOSED_KAYDA_PRESETS,
  COMPOSED_TIHAIS,
  ComposedKaydaPreset,
  ComposedTihaiPreset,
  resolveCanonicalPreset,
} from '../../core/taals/prakarsAndRepertoire';
import {
  getAllTaals,
  getTaalNameInScript,
  TAAL_BY_ID,
  TaalDefinition,
} from '../../core/taals/taals';
import {
  adaptCellsToTaal,
  adaptCompositionToTaal,
  BOL_FAMILIES,
  BolFamilyId,
  classifyBolFamily,
  TAAL_ADAPT_MODES,
  TaalAdaptMode,
} from '../../core/taals/universalAdapter';
import { LayaSubdivision } from '../../core/tihai/tihaiCalculator';
import { compositionRepo, DeletedCompositionEntry } from '../../db/repository';
import {
  CompositionSection,
  GHARANAS,
  Gharana,
  TablaComposition,
  TablaCompositionType,
} from '../../db/schema';
import { livePhoneticTransformOnSpace, TaalMatraGrid } from '../composition/TaalMatraGrid';
import { useDismissiblePopover } from '../shared/useDismissiblePopover';
import { TihaiCalculatorView } from '../tihai-calc/TihaiCalculatorView';

type FormFilter =
  | 'all'
  | 'kayda'
  | 'peshkar'
  | 'rela'
  | 'tukda_chakradar'
  | 'paran_uthan'
  | 'laggi';

type LevelFilter = 'all' | 'foundation' | 'intermediate' | 'concert' | 'favorites';
type SpeedFilter = 'all' | 'slow' | 'medium' | 'fast';
type LineageFilter = 'all' | 'prarambhik' | 'guru' | 'custom' | Gharana;

interface UnifiedBandishStudioProps {
  taal: TaalDefinition;
  script: ScriptCode;
  allCompositions: TablaComposition[];
  activeComposition: TablaComposition;
  playbackState: PlaybackState;
  playingSectionId: string | null;
  onSelectComposition: (comp: TablaComposition) => void;
  onCreateNewComposition: (formType: TablaCompositionType) => void;
  onLoadPresetKayda: (preset: ComposedKaydaPreset) => void;
  onDeleteComposition: (id: string) => void;
  deletedCompositions?: DeletedCompositionEntry[];
  missingBuiltInCount?: number;
  onRestoreDeletedComposition?: (id: string) => void;
  onRestoreMissingBuiltIns?: () => void;
  onClearDeletedTrash?: () => void;
  onUpdateComposition: (updated: TablaComposition) => void;
  onPlaySection: (section: CompositionSection) => void;
  onAuditionCells: (cells: string[][], label: string) => void;
  onPlayInTaal?: (cells: string[][], taal: TaalDefinition, label: string) => void;
  onPlayFullSolo: () => void;
  onPlaySetlist?: (comps: TablaComposition[]) => void;
  onPlayBaseTaal: () => void;
  onPlayLehraOnly: () => void;
  onExportSoloWav: () => void;
  onShareBandish: () => void;
  onStopPlayback: () => void;
  onSetLoopRange: (range: LoopRange | null) => void;
  onSetSectionSpeedScale: (scale: 0.5 | 1 | 2) => void;
  canUndo?: boolean;
  canRedo?: boolean;
  onUndo?: () => void;
  onRedo?: () => void;
}

const PALTA_NATIVE_FORMS: TablaCompositionType[] = [
  'kayda',
  'peshkar',
  'rela',
  'laggi',
];

export const UnifiedBandishStudio: React.FC<UnifiedBandishStudioProps> = ({
  taal,
  script,
  allCompositions,
  activeComposition,
  playbackState,
  playingSectionId,
  onSelectComposition,
  onCreateNewComposition,
  onLoadPresetKayda,
  onDeleteComposition,
  deletedCompositions = [],
  missingBuiltInCount = 0,
  onRestoreDeletedComposition,
  onRestoreMissingBuiltIns,
  onClearDeletedTrash,
  onUpdateComposition,
  onPlaySection,
  onAuditionCells,
  onPlayInTaal,
  onPlayFullSolo,
  onPlaySetlist,
  onPlayBaseTaal,
  onPlayLehraOnly,
  onExportSoloWav,
  onShareBandish,
  onStopPlayback,
  onSetLoopRange,
  onSetSectionSpeedScale,
  canUndo = false,
  canRedo = false,
  onUndo,
  onRedo,
}) => {
  const t = UI_STRINGS[script];
  const scriptClass =
    script === 'kn' ? 'script-kn' : script === 'hi' ? 'script-hi' : 'script-en';

  // Sidebar & Calm Edit Mode State
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );
  const [moreFiltersOpen, setMoreFiltersOpen] = useState<boolean>(false);
  const [taalScope, setTaalScope] = useState<'current' | 'all'>('current');
  const [formFilter, setFormFilter] = useState<FormFilter>('all');
  const [levelFilter, setLevelFilter] = useState<LevelFilter>('all');
  const [speedFilter, setSpeedFilter] = useState<SpeedFilter>('all');
  const [lineageFilter, setLineageFilter] = useState<LineageFilter>('all');
  const [bolFamilyFilter, setBolFamilyFilter] = useState<'all' | BolFamilyId>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [newFormMenuOpen, setNewFormMenuOpen] = useState<boolean>(false);
  const [syllabusDrawerOpen, setSyllabusDrawerOpen] = useState<boolean>(false);
  const [trashDrawerOpen, setTrashDrawerOpen] = useState<boolean>(false);

  const [isEditMode, setIsEditMode] = useState<boolean>(false);
  const [adaptTargetTaalId, setAdaptTargetTaalId] = useState<string>('');
  const [adaptMode, setAdaptMode] = useState<TaalAdaptMode>('vibhag_balance');
  const [paletteMode, setPaletteMode] = useState<'replace' | 'append'>('replace');
  const [lineEditSectionId, setLineEditSectionId] = useState<string | null>(null);
  const [lineDraft, setLineDraft] = useState<string>('');

  // V6 Focused Practice vs Full Manuscript + Auto-Advance + Export Dropdown
  const [viewMode, setViewMode] = useState<'focused' | 'manuscript'>('focused');
  const [focusedStepId, setFocusedStepId] = useState<string>('');
  const [autoAdvanceEvery, setAutoAdvanceEvery] = useState<0 | 2 | 4>(0);
  const [exportMenuOpen, setExportMenuOpen] = useState<boolean>(false);
  const exportMenuRef = useRef<HTMLDivElement | null>(null);
  const lastAutoAdvanceKeyRef = useRef<string>('');

  // Notebook Warm-Up Bol Drills ("Prectic") + 108x / 1000x Cycle Counter
  const [warmupOpen, setWarmupOpen] = useState<boolean>(false);
  const [selectedWarmupId, setSelectedWarmupId] = useState<string>(
    NOTEBOOK_WARMUP_DRILLS[0].id
  );
  const [warmupTargetReps, setWarmupTargetReps] = useState<21 | 108 | 1000>(108);
  const [warmupRunning, setWarmupRunning] = useState<boolean>(false);
  const [warmupCyclesDone, setWarmupCyclesDone] = useState<number>(0);
  const lastWarmupAvartanRef = useRef<number>(-1);

  // Lesson / Concert Setlist Queue State (persisted across reloads)
  const [setlistOpen, setSetlistOpen] = useState<boolean>(false);
  const [setlistIds, setSetlistIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem('taal_lipi_setlist_v1');
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('taal_lipi_setlist_v1', JSON.stringify(setlistIds));
    } catch {
      // Ignore storage errors
    }
  }, [setlistIds]);

  // Prune ghost setlist IDs whenever compositions are deleted
  useEffect(() => {
    if (allCompositions.length === 0) return;
    setSetlistIds((prev) => {
      const valid = prev.filter((id) => allCompositions.some((c) => c.id === id));
      return valid.length === prev.length ? prev : valid;
    });
  }, [allCompositions]);

  const setlistComps = useMemo(
    () =>
      setlistIds
        .map((id) => allCompositions.find((c) => c.id === id))
        .filter((c): c is TablaComposition => Boolean(c)),
    [setlistIds, allCompositions]
  );

  const toggleInSetlist = (compId: string) => {
    setSetlistIds((prev) =>
      prev.includes(compId) ? prev.filter((id) => id !== compId) : [...prev, compId]
    );
  };

  const moveSetlistIdx = (idx: number, dir: -1 | 1) => {
    const nextIdx = idx + dir;
    setSetlistIds((prev) => {
      if (nextIdx < 0 || nextIdx >= prev.length) return prev;
      const copy = [...prev];
      const [moved] = copy.splice(idx, 1);
      copy.splice(nextIdx, 0, moved);
      return copy;
    });
  };

  const handleLoadStarterSetlist = () => {
    const starterIds = [
      'seed-v2-preset-prarambhik-teentaal-step0-open',
      'seed-v2-preset-prarambhik-teentaal-dhadhatete',
      'seed-v2-preset-prarambhik-teentaal-dhagenatin',
    ].filter((id) => allCompositions.some((c) => c.id === id));
    if (starterIds.length > 0) {
      setSetlistIds(starterIds);
      setSetlistOpen(true);
    }
  };

  const activeWarmup: WarmUpDrillPreset =
    NOTEBOOK_WARMUP_DRILLS.find((d) => d.id === selectedWarmupId) ??
    NOTEBOOK_WARMUP_DRILLS[0];

  useEffect(() => {
    if (!warmupRunning || !playbackState.isPlaying) {
      lastWarmupAvartanRef.current = playbackState.avartanCount;
      return;
    }
    if (playbackState.avartanCount !== lastWarmupAvartanRef.current) {
      if (lastWarmupAvartanRef.current >= 0 && playbackState.avartanCount > lastWarmupAvartanRef.current) {
        setWarmupCyclesDone((prev) => prev + 1);
      }
      lastWarmupAvartanRef.current = playbackState.avartanCount;
    }
  }, [warmupRunning, playbackState.isPlaying, playbackState.avartanCount]);

  // Inline Tihai Drawer State
  const [tihaiDrawerOpen, setTihaiDrawerOpen] = useState<boolean>(false);
  const [tihaiSubTab, setTihaiSubTab] = useState<'presets' | 'calculator'>('presets');

  const newFormMenuRef = useRef<HTMLDivElement | null>(null);
  const themeRef = useRef<HTMLDivElement | null>(null);
  const paltasRef = useRef<HTMLDivElement | null>(null);
  const tihaiRef = useRef<HTMLDivElement | null>(null);

  useDismissiblePopover(newFormMenuRef, newFormMenuOpen, () => setNewFormMenuOpen(false));
  useDismissiblePopover(exportMenuRef, exportMenuOpen, () => setExportMenuOpen(false));

  const primarySection: CompositionSection =
    activeComposition.sections.find(
      (s) => s.role === 'kayda' || s.role === 'body' || s.role === 'mukhra'
    ) ?? activeComposition.sections[0];

  useEffect(() => {
    setAdaptTargetTaalId('');
  }, [activeComposition.id]);

  const activeBolFamily = useMemo(
    () => classifyBolFamily(primarySection.cells, activeComposition.type),
    [primarySection.cells, activeComposition.type]
  );

  const adaptTaalOptions = useMemo(() => getAllTaals([]), []);
  const adaptTargetTaal: TaalDefinition | null =
    adaptTargetTaalId && adaptTargetTaalId !== activeComposition.taalId
      ? TAAL_BY_ID[adaptTargetTaalId] ?? null
      : null;

  const adaptedPreviewCells = useMemo(() => {
    if (!adaptTargetTaal) return null;
    return adaptCellsToTaal(primarySection.cells, adaptTargetTaal, adaptMode);
  }, [adaptTargetTaal, primarySection.cells, adaptMode]);

  const paltas: CompositionSection[] = activeComposition.sections.filter(
    (s) => s.role === 'palta'
  );

  const tihaiSection: CompositionSection | undefined = activeComposition.sections.find(
    (s) => s.role === 'tihai'
  );

  // Ordered steps for Focused Practice stepper: Theme -> Palta 1..N -> Tihai
  const practiceSteps = useMemo(() => {
    const steps: Array<{
      id: string;
      shortLabel: string;
      section?: CompositionSection;
      kind: 'theme' | 'palta' | 'tihai';
    }> = [];
    if (primarySection) {
      steps.push({
        id: primarySection.id,
        shortLabel: t.jumpTheme,
        section: primarySection,
        kind: 'theme',
      });
    }
    paltas.forEach((p, idx) => {
      steps.push({
        id: p.id,
        shortLabel: `P${formatNumberInScript(idx + 1, script)}`,
        section: p,
        kind: 'palta',
      });
    });
    steps.push({
      id: tihaiSection?.id ?? '__tihai_placeholder__',
      shortLabel: t.jumpTihai,
      section: tihaiSection,
      kind: 'tihai',
    });
    return steps;
  }, [primarySection, paltas, tihaiSection, script, t.jumpTheme, t.jumpTihai]);

  // Reset focused step to Theme when switching composition
  useEffect(() => {
    if (primarySection?.id) {
      setFocusedStepId(primarySection.id);
      lastAutoAdvanceKeyRef.current = '';
    }
  }, [activeComposition.id, primarySection?.id]);

  // Follow active section automatically during Full Solo Sequence
  useEffect(() => {
    if (
      playbackState.isPlaying &&
      playbackState.mode === 'solo_sequence' &&
      playbackState.activeSectionId
    ) {
      const exists = practiceSteps.some(
        (st) => st.id === playbackState.activeSectionId
      );
      if (exists) {
        setFocusedStepId(playbackState.activeSectionId);
      }
    }
  }, [playbackState.isPlaying, playbackState.mode, playbackState.activeSectionId, practiceSteps]);

  const activeStepIdx = Math.max(
    0,
    practiceSteps.findIndex((st) => st.id === focusedStepId)
  );
  const activeStep = practiceSteps[activeStepIdx] ?? practiceSteps[0];

  const handleSelectStep = (idx: number, autoPlayIfRunning = true) => {
    const clamped = Math.max(0, Math.min(practiceSteps.length - 1, idx));
    const target = practiceSteps[clamped];
    if (!target) return;
    setFocusedStepId(target.id);
    if (
      autoPlayIfRunning &&
      playbackState.isPlaying &&
      playbackState.mode === 'section' &&
      target.section
    ) {
      onPlaySection(target.section);
    }
  };

  // Hands-free Auto-Advance every 2x or 4x Avartans on Sam!
  useEffect(() => {
    if (
      viewMode !== 'focused' ||
      autoAdvanceEvery === 0 ||
      !playbackState.isPlaying ||
      playbackState.mode !== 'section' ||
      playbackState.currentMatra !== 1 ||
      playbackState.avartanCount <= 1
    ) {
      return;
    }
    if ((playbackState.avartanCount - 1) % autoAdvanceEvery !== 0) return;

    const advanceKey = `${activeStep?.id ?? ''}-${playbackState.avartanCount}`;
    if (lastAutoAdvanceKeyRef.current === advanceKey) return;
    lastAutoAdvanceKeyRef.current = advanceKey;

    const playableSteps = practiceSteps.filter((st) => Boolean(st.section));
    if (playableSteps.length < 2) return;
    const curPlayIdx = playableSteps.findIndex((st) => st.id === activeStep?.id);
    const nextStep = playableSteps[(curPlayIdx + 1) % playableSteps.length];
    if (nextStep?.section) {
      setFocusedStepId(nextStep.id);
      onPlaySection(nextStep.section);
    }
  }, [
    viewMode,
    autoAdvanceEvery,
    playbackState.isPlaying,
    playbackState.mode,
    playbackState.currentMatra,
    playbackState.avartanCount,
    activeStep?.id,
    practiceSteps,
    onPlaySection,
  ]);

  const isPaltaForm =
    PALTA_NATIVE_FORMS.includes(activeComposition.type) || paltas.length > 0;

  const [selectedTarget, setSelectedTarget] = useState<{
    sectionId: string;
    cellIdx: number;
  }>({
    sectionId: primarySection?.id ?? '',
    cellIdx: 0,
  });

  // Look up localized title/description if this composition came from a canonical preset!
  const matchedCanonicalPreset = useMemo(
    () => resolveCanonicalPreset(activeComposition),
    [activeComposition.id]
  );

  const displayTitle = useMemo(() => {
    if (
      matchedCanonicalPreset &&
      activeComposition.title === matchedCanonicalPreset.titles.en
    ) {
      return matchedCanonicalPreset.titles[script];
    }
    return activeComposition.title;
  }, [matchedCanonicalPreset, activeComposition.title, script]);

  const displayNotes = useMemo(() => {
    if (
      matchedCanonicalPreset &&
      activeComposition.notes === matchedCanonicalPreset.descriptions.en
    ) {
      return matchedCanonicalPreset.descriptions[script];
    }
    return activeComposition.notes;
  }, [matchedCanonicalPreset, activeComposition.notes, script]);

  const resolveCompLevel = (c: TablaComposition) => {
    const preset = resolveCanonicalPreset(c);
    return c.syllabusLevel ?? preset?.syllabusLevel ?? (c.id.startsWith('seed-') ? 'intermediate' : undefined);
  };

  const filteredCompositions = useMemo(() => {
    return allCompositions.filter((c) => {
      if (taalScope === 'current' && c.taalId !== taal.id) return false;
      if (formFilter === 'kayda' && c.type !== 'kayda') return false;
      if (formFilter === 'peshkar' && c.type !== 'peshkar') return false;
      if (formFilter === 'rela' && c.type !== 'rela') return false;
      if (
        formFilter === 'tukda_chakradar' &&
        c.type !== 'tukda' &&
        c.type !== 'chakradar'
      ) {
        return false;
      }
      if (
        formFilter === 'paran_uthan' &&
        c.type !== 'paran' &&
        c.type !== 'uthan' &&
        c.type !== 'gat'
      ) {
        return false;
      }
      if (formFilter === 'laggi' && c.type !== 'laggi') return false;

      if (levelFilter === 'favorites' && !c.isFavorite) return false;
      if (
        levelFilter !== 'all' &&
        levelFilter !== 'favorites' &&
        resolveCompLevel(c) !== levelFilter
      ) {
        return false;
      }

      if (speedFilter === 'slow' && c.defaultBpm > 75) return false;
      if (speedFilter === 'medium' && (c.defaultBpm <= 75 || c.defaultBpm > 130)) {
        return false;
      }
      if (speedFilter === 'fast' && c.defaultBpm <= 130) return false;

      if (lineageFilter === 'prarambhik' && !c.id.includes('prarambhik-') && !c.tags.includes('prarambhik')) {
        return false;
      }
      if (lineageFilter === 'guru' && !c.id.includes('guru-') && !c.tags.includes('guru-notebook')) {
        return false;
      }
      if (lineageFilter === 'custom' && c.id.startsWith('seed-')) {
        return false;
      }
      if (
        lineageFilter !== 'all' &&
        lineageFilter !== 'prarambhik' &&
        lineageFilter !== 'guru' &&
        lineageFilter !== 'custom' &&
        c.gharana !== lineageFilter
      ) {
        return false;
      }

      if (bolFamilyFilter !== 'all') {
        const leadSec =
          c.sections.find(
            (s) => s.role === 'kayda' || s.role === 'body' || s.role === 'mukhra'
          ) ?? c.sections[0];
        if (!leadSec || classifyBolFamily(leadSec.cells, c.type).id !== bolFamilyFilter) {
          return false;
        }
      }

      if (searchQuery.trim()) {
        const q = searchQuery.trim().toLowerCase();
        const pMatch = resolveCanonicalPreset(c);
        const hay = [
          c.title,
          c.gharana,
          c.type,
          pMatch?.titles.kn ?? '',
          pMatch?.titles.hi ?? '',
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [
    allCompositions,
    taalScope,
    taal.id,
    formFilter,
    levelFilter,
    speedFilter,
    lineageFilter,
    bolFamilyFilter,
    searchQuery,
  ]);

  const hasActiveFilters =
    formFilter !== 'all' ||
    levelFilter !== 'all' ||
    speedFilter !== 'all' ||
    lineageFilter !== 'all' ||
    searchQuery.trim().length > 0;

  const resetAllFilters = () => {
    setFormFilter('all');
    setLevelFilter('all');
    setSpeedFilter('all');
    setLineageFilter('all');
    setSearchQuery('');
  };

  const groupedCompositions = useMemo(() => {
    const groups: Array<{
      key: string;
      label: string;
      items: TablaComposition[];
    }> = [
      { key: 'foundation', label: 'Level 1 · Foundation Kaydas', items: [] },
      { key: 'intermediate', label: 'Level 2 · Gharana Kaydas, Relas & Laggis', items: [] },
      { key: 'concert', label: 'Level 3 · Concert Solo (Peshkar, Paran, Chakradar)', items: [] },
      { key: 'custom', label: 'My Custom Compositions', items: [] },
    ];

    for (const comp of filteredCompositions) {
      const isSeed = comp.id.startsWith('seed-');
      if (!isSeed) {
        groups[3].items.push(comp);
        continue;
      }
      const preset = resolveCanonicalPreset(comp);
      const level = comp.syllabusLevel ?? preset?.syllabusLevel;
      if (level === 'foundation') {
        groups[0].items.push(comp);
      } else if (level === 'concert') {
        groups[2].items.push(comp);
      } else {
        groups[1].items.push(comp);
      }
    }

    // Order Foundation items slowest-first so Year-1 Prarambhik starters appear right at the top
    groups[0].items.sort((a, b) => a.defaultBpm - b.defaultBpm);

    return groups.filter((g) => g.items.length > 0);
  }, [filteredCompositions]);

  const presetsForSidebar = useMemo(() => {
    return COMPOSED_KAYDA_PRESETS.filter((p) =>
      taalScope === 'current' ? p.taalId === taal.id : true
    );
  }, [taalScope, taal.id]);

  const tihaiPresets = useMemo(() => {
    const exact = COMPOSED_TIHAIS.filter((item) => item.taalId === taal.id);
    return exact.length > 0 ? exact : COMPOSED_TIHAIS;
  }, [taal.id]);

  const standardLayaSpecs = LAYAKARI_SPECS.filter((s) => s.category === 'standard');

  const updateSectionById = (
    secId: string,
    updater: (sec: CompositionSection) => CompositionSection
  ) => {
    onUpdateComposition({
      ...activeComposition,
      sections: activeComposition.sections.map((s) => (s.id === secId ? updater(s) : s)),
    });
  };

  const handlePaletteClick = (bolId: string) => {
    const targetSec =
      activeComposition.sections.find((s) => s.id === selectedTarget.sectionId) ??
      primarySection;
    if (!targetSec) return;

    const idx = Math.min(
      selectedTarget.cellIdx,
      Math.max(0, targetSec.cells.length - 1)
    );

    updateSectionById(targetSec.id, (sec) => ({
      ...sec,
      cells: sec.cells.map((c, cIdx) => {
        if (cIdx !== idx) return c;
        if (paletteMode === 'replace') return [bolId];
        return [...c.filter((x) => x !== 'avagraha'), bolId];
      }),
    }));

    if (paletteMode === 'replace') {
      setSelectedTarget({
        sectionId: targetSec.id,
        cellIdx: (idx + 1) % Math.max(1, targetSec.cells.length),
      });
    }
  };

  const handleMirrorBhariKhali = (sec: CompositionSection) => {
    const half = Math.floor(sec.cells.length / 2);
    if (half < 2) return;
    updateSectionById(sec.id, (s) => ({
      ...s,
      cells: s.cells.map((cell, idx) => {
        if (idx < half) return cell;
        const src = s.cells[idx - half] ?? cell;
        if (idx >= s.cells.length - 2) {
          return src.map((tok) =>
            tok === 'tin'
              ? 'dhin'
              : tok === 'tinna'
                ? 'dhinna'
                : tok === 'tun'
                  ? 'dhin'
                  : tok === 'ki' || tok === 'ke'
                    ? 'ge'
                    : tok === 'kena'
                      ? 'gena'
                      : tok
          );
        }
        return src.map((tok) => toKhaliBol(tok));
      }),
    }));
  };

  const addPalta = () => {
    const num = paltas.length + 1;
    const defaultTitle =
      script === 'kn'
        ? `ಪಲ್ಟಾ ${formatNumberInScript(num, 'kn')}`
        : script === 'hi'
          ? `पलटा ${formatNumberInScript(num, 'hi')}`
          : `Palta ${num}`;

    const newPalta: CompositionSection = {
      id: `sec-palta-${Date.now()}`,
      role: 'palta',
      title: defaultTitle,
      layaMultiplier: primarySection?.layaMultiplier ?? 2,
      cells: primarySection
        ? primarySection.cells.map((c) => [...c])
        : Array.from({ length: taal.matras }, () => ['avagraha']),
    };

    const tIdx = activeComposition.sections.findIndex((s) => s.role === 'tihai');
    const nextSections = [...activeComposition.sections];
    if (tIdx >= 0) {
      nextSections.splice(tIdx, 0, newPalta);
    } else {
      nextSections.push(newPalta);
    }

    onUpdateComposition({ ...activeComposition, sections: nextSections });
    setSelectedTarget({ sectionId: newPalta.id, cellIdx: 0 });
    setIsEditMode(true);
  };

  const handleSmartGeneratePaltas = () => {
    if (!primarySection) return;
    const generated = generateSmartPaltasFromKayda(
      primarySection,
      script,
      paltas.length + 1
    );
    if (generated.length === 0) return;

    const tIdx = activeComposition.sections.findIndex((s) => s.role === 'tihai');
    const nextSections = [...activeComposition.sections];
    if (tIdx >= 0) {
      nextSections.splice(tIdx, 0, ...generated);
    } else {
      nextSections.push(...generated);
    }

    onUpdateComposition({ ...activeComposition, sections: nextSections });
    setSelectedTarget({ sectionId: generated[0].id, cellIdx: 0 });
  };

  const attachTihaiSection = (newSec: CompositionSection) => {
    const withoutOldTihai = activeComposition.sections.filter(
      (s) => s.role !== 'tihai'
    );
    onUpdateComposition({
      ...activeComposition,
      sections: [...withoutOldTihai, newSec],
    });
    setTihaiDrawerOpen(false);
  };

  const handleAttachTihaiPreset = (preset: ComposedTihaiPreset) => {
    attachTihaiSection({
      id: `sec-tihai-${Date.now()}`,
      role: 'tihai',
      title: preset.names[script],
      layaMultiplier: preset.layaMultiplier,
      cells: preset.cells.map((c) => [...c]),
      notes: preset.descriptions[script],
    });
  };

  const isPlayingFullSolo =
    playbackState.isPlaying && playbackState.mode === 'solo_sequence';
  const isPlayingBaseTaal =
    playbackState.isPlaying && playbackState.mode === 'theka';

  const isSectionCurrentlyPlaying = (secId: string) =>
    playbackState.isPlaying &&
    ((playbackState.mode === 'section' &&
      (playingSectionId === secId || playbackState.activeSectionId === secId)) ||
      (playbackState.mode === 'solo_sequence' &&
        playbackState.activeSectionId === secId));

  const openLineEditorFor = (sec: CompositionSection) => {
    if (lineEditSectionId === sec.id) {
      setLineEditSectionId(null);
      return;
    }
    const str = sec.cells
      .map((c) => {
        const r = c.map((tok) => renderBol(tok, script));
        return r.length > 1 ? `[${r.join(' ')}]` : r[0] ?? 'S';
      })
      .join(' ');
    setLineDraft(str);
    setLineEditSectionId(sec.id);
  };

  return (
    <div className="pb-28 space-y-3">
      {/* STICKY FLOATING REOPEN PILL WHEN SIDEBAR IS COLLAPSED (Never scrolls offscreen!) */}
      {!sidebarOpen && (
        <div className="sticky top-16 z-20 flex items-center no-print pointer-events-none">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            className={`pointer-events-auto inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold shadow-md transition-transform active:scale-95 ${scriptClass}`}
            style={{
              backgroundColor: 'var(--bg-surface)',
              color: 'var(--accent-sam)',
              border: '1.5px solid var(--accent-sam)',
            }}
          >
            <PanelLeftOpen className="w-4 h-4" />
            <span>
              {t.repertoireSidebarTitle} (
              {formatNumberInScript(filteredCompositions.length, script)})
            </span>
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* LEFT COLLAPSIBLE REPERTOIRE SIDEBAR (Collapsible on ALL screen sizes!) */}
        {sidebarOpen && (
          <aside className="lg:col-span-4 xl:col-span-3 lg:sticky lg:top-20 studio-card p-4 space-y-3.5 no-print">
            <div className="flex items-center justify-between gap-1.5">
              <div className="flex items-center gap-1.5 min-w-0">
                <h3
                  className={`text-xs font-bold truncate ${scriptClass}`}
                  style={{ color: 'var(--text-primary)' }}
                >
                  {t.repertoireSidebarTitle}
                </h3>
                <span
                  className={`text-[10.5px] font-bold px-1.5 py-0.5 rounded-full shrink-0 ${scriptClass}`}
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    color: 'var(--accent-sam)',
                  }}
                >
                  {formatNumberInScript(filteredCompositions.length, script)}
                </span>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <div ref={newFormMenuRef} className="relative">
                  <button
                    type="button"
                    onClick={() => setNewFormMenuOpen((v) => !v)}
                    className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold text-white whitespace-nowrap ${scriptClass}`}
                    style={{ backgroundColor: 'var(--accent-sam)' }}
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>
                      {script === 'en'
                        ? 'New'
                        : t.newCustomKayda.replace(/^\+\s*/, '')}
                    </span>
                  </button>

                  {newFormMenuOpen && (
                    <div
                      className="absolute right-0 mt-1.5 w-48 rounded-xl p-1.5 shadow-xl z-30 space-y-0.5"
                      style={{
                        backgroundColor: 'var(--bg-surface)',
                        border: '1.5px solid var(--border-strong)',
                      }}
                    >
                      {(
                        [
                          'kayda',
                          'peshkar',
                          'rela',
                          'tukda',
                          'chakradar',
                          'paran',
                          'uthan',
                          'laggi',
                        ] as TablaCompositionType[]
                      ).map((fType) => (
                        <button
                          key={fType}
                          type="button"
                          onClick={() => {
                            setNewFormMenuOpen(false);
                            onCreateNewComposition(fType);
                            setIsEditMode(true);
                          }}
                          className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-semibold hover:opacity-85 ${scriptClass}`}
                          style={{ color: 'var(--text-primary)' }}
                        >
                          + {FORM_TYPE_LABELS[fType]?.[script] ?? fType}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setSidebarOpen(false)}
                  aria-label={t.closeBtn}
                  title={t.closeBtn}
                  className="p-1.5 rounded-lg inline-flex items-center justify-center hover:opacity-80"
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    color: 'var(--text-secondary)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <PanelLeftClose className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Taal Scope Toggle: Selected Taal vs All Taals */}
            <div
              className="grid grid-cols-2 rounded-xl p-0.5 text-xs font-bold"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <button
                type="button"
                onClick={() => setTaalScope('current')}
                className={`py-1 rounded-lg transition-all ${scriptClass}`}
                style={{
                  backgroundColor:
                    taalScope === 'current' ? 'var(--bg-surface)' : 'transparent',
                  color:
                    taalScope === 'current'
                      ? 'var(--accent-sam)'
                      : 'var(--text-secondary)',
                }}
              >
                {getTaalNameInScript(taal, script)}
              </button>
              <button
                type="button"
                onClick={() => setTaalScope('all')}
                className={`py-1 rounded-lg transition-all ${scriptClass}`}
                style={{
                  backgroundColor:
                    taalScope === 'all' ? 'var(--bg-surface)' : 'transparent',
                  color:
                    taalScope === 'all'
                      ? 'var(--accent-sam)'
                      : 'var(--text-secondary)',
                }}
              >
                {t.allTaalsFilter}
              </button>
            </div>

            {/* Bol Family Filter Chips (Group similar kaydas across taals) */}
            <div className="flex flex-wrap items-center gap-1">
              <button
                type="button"
                onClick={() => setBolFamilyFilter('all')}
                className={`px-2 py-0.5 rounded-full text-[10px] font-semibold transition-all ${scriptClass}`}
                style={{
                  backgroundColor:
                    bolFamilyFilter === 'all' ? 'var(--accent-bayan)' : 'var(--bg-elevated)',
                  color: bolFamilyFilter === 'all' ? '#fff' : 'var(--text-secondary)',
                }}
              >
                {script === 'kn' ? 'ಎಲ್ಲಾ ಕುಟುಂಬಗಳು' : script === 'hi' ? 'सभी परिवार' : 'All Families'}
              </button>
              {(Object.keys(BOL_FAMILIES) as BolFamilyId[]).map((fid) => {
                const info = BOL_FAMILIES[fid];
                const active = bolFamilyFilter === fid;
                return (
                  <button
                    key={fid}
                    type="button"
                    onClick={() => setBolFamilyFilter(active ? 'all' : fid)}
                    className={`px-2 py-0.5 rounded-full text-[10px] font-semibold transition-all ${scriptClass}`}
                    style={{
                      backgroundColor: active ? 'var(--accent-bayan)' : 'var(--bg-elevated)',
                      color: active ? '#fff' : 'var(--text-secondary)',
                    }}
                  >
                    {info.shortLabels[script]}
                  </button>
                );
              })}
            </div>

            {/* Form Filter Pills */}
            <div className="flex flex-wrap gap-1">
              {(
                [
                  { id: 'all', label: t.allFormsFilter },
                  { id: 'kayda', label: FORM_TYPE_LABELS.kayda[script] },
                  { id: 'peshkar', label: FORM_TYPE_LABELS.peshkar[script] },
                  { id: 'rela', label: FORM_TYPE_LABELS.rela[script] },
                  {
                    id: 'tukda_chakradar',
                    label: `${FORM_TYPE_LABELS.tukda[script]} / ${FORM_TYPE_LABELS.chakradar[script]}`,
                  },
                  {
                    id: 'paran_uthan',
                    label: `${FORM_TYPE_LABELS.paran[script]} / ${FORM_TYPE_LABELS.uthan[script]}`,
                  },
                  { id: 'laggi', label: FORM_TYPE_LABELS.laggi[script] },
                ] as Array<{ id: FormFilter; label: string }>
              ).map((f) => {
                const active = formFilter === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setFormFilter(f.id)}
                    className={`px-2 py-0.5 rounded-lg text-[11px] font-bold transition-all ${scriptClass}`}
                    style={{
                      backgroundColor: active
                        ? 'var(--accent-sam-soft)'
                        : 'var(--bg-elevated)',
                      color: active ? 'var(--accent-sam)' : 'var(--text-secondary)',
                      border: `1px solid ${
                        active ? 'var(--accent-sam)' : 'var(--border-subtle)'
                      }`,
                    }}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>

            {/* Difficulty Filter Pills + Collapsible Secondary Filters */}
            <div className="flex flex-wrap items-center justify-between gap-1">
              <div className="flex flex-wrap gap-1">
                {(
                  [
                    { id: 'all', label: t.filterAllLevels },
                    { id: 'foundation', label: t.filterBeginner },
                    { id: 'intermediate', label: t.filterIntermediate },
                    { id: 'concert', label: t.filterConcert },
                  ] as Array<{ id: LevelFilter; label: string }>
                ).map((lv) => {
                  const active = levelFilter === lv.id;
                  return (
                    <button
                      key={lv.id}
                      type="button"
                      onClick={() => setLevelFilter(lv.id)}
                      className={`px-2 py-0.5 rounded-lg text-[10.5px] font-bold transition-all ${scriptClass}`}
                      style={{
                        backgroundColor: active
                          ? lv.id === 'foundation'
                            ? '#15803d'
                            : 'var(--accent-tali)'
                          : 'var(--bg-elevated)',
                        color: active ? '#fff' : 'var(--text-secondary)',
                        border: `1px solid ${active ? 'transparent' : 'var(--border-subtle)'}`,
                      }}
                    >
                      {lv.label}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => setMoreFiltersOpen((v) => !v)}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[10.5px] font-bold"
                style={{
                  backgroundColor:
                    moreFiltersOpen ||
                    levelFilter === 'favorites' ||
                    speedFilter !== 'all' ||
                    lineageFilter !== 'all'
                      ? 'var(--accent-sam-soft)'
                      : 'var(--bg-elevated)',
                  color:
                    moreFiltersOpen ||
                    levelFilter === 'favorites' ||
                    speedFilter !== 'all' ||
                    lineageFilter !== 'all'
                      ? 'var(--accent-sam)'
                      : 'var(--text-secondary)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <span>Filters</span>
                {(levelFilter === 'favorites' ||
                  speedFilter !== 'all' ||
                  lineageFilter !== 'all') && (
                  <span className="w-1.5 h-1.5 rounded-full bg-current" />
                )}
                {moreFiltersOpen ? (
                  <ChevronUp className="w-3 h-3" />
                ) : (
                  <ChevronDown className="w-3 h-3" />
                )}
              </button>
            </div>

            {/* Collapsible Tempo Speed Chips + Favorites + Lineage/Source Dropdown */}
            {(moreFiltersOpen ||
              levelFilter === 'favorites' ||
              speedFilter !== 'all' ||
              lineageFilter !== 'all') && (
              <div className="space-y-1.5 pt-1" style={{ borderTop: '1px dashed var(--border-subtle)' }}>
                <div className="flex flex-wrap gap-1">
                  <button
                    type="button"
                    onClick={() =>
                      setLevelFilter((prev) => (prev === 'favorites' ? 'all' : 'favorites'))
                    }
                    className={`px-2 py-0.5 rounded-lg text-[10.5px] font-bold transition-all ${scriptClass}`}
                    style={{
                      backgroundColor:
                        levelFilter === 'favorites'
                          ? 'var(--accent-tali)'
                          : 'var(--bg-elevated)',
                      color: levelFilter === 'favorites' ? '#fff' : 'var(--text-secondary)',
                      border: '1px solid var(--border-subtle)',
                    }}
                  >
                    {t.filterFavoritesOnly}
                  </button>
                  {(
                    [
                      { id: 'all', label: t.filterAllSpeeds },
                      { id: 'slow', label: t.filterSlowBpm },
                      { id: 'medium', label: t.filterMediumBpm },
                      { id: 'fast', label: t.filterFastBpm },
                    ] as Array<{ id: SpeedFilter; label: string }>
                  ).map((sp) => {
                    const active = speedFilter === sp.id;
                    return (
                      <button
                        key={sp.id}
                        type="button"
                        onClick={() => setSpeedFilter(sp.id)}
                        className={`px-2 py-0.5 rounded-lg text-[10.5px] font-bold transition-all ${scriptClass}`}
                        style={{
                          backgroundColor: active
                            ? 'var(--accent-bayan)'
                            : 'var(--bg-elevated)',
                          color: active ? '#fff' : 'var(--text-secondary)',
                          border: '1px solid var(--border-subtle)',
                        }}
                      >
                        {sp.label}
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center gap-1.5">
                  <select
                    aria-label={t.filterAllLineages}
                    value={lineageFilter}
                    onChange={(e) => setLineageFilter(e.target.value as LineageFilter)}
                    className={`flex-1 rounded-lg px-2 py-1 text-[11px] font-semibold outline-none ${scriptClass}`}
                    style={{
                      backgroundColor: 'var(--bg-elevated)',
                      color: 'var(--text-primary)',
                      border: '1px solid var(--border-subtle)',
                    }}
                  >
                    <option value="all">{t.filterAllLineages}</option>
                    <option value="prarambhik">{t.filterBeginnerSource}</option>
                    <option value="guru">{t.filterGuruSource}</option>
                    <option value="custom">{t.filterCustomSource}</option>
                    {GHARANAS.map((gh) => (
                      <option key={gh} value={gh}>
                        {GHARANA_LABELS[gh]?.[script] ?? gh}
                      </option>
                    ))}
                  </select>

                  {hasActiveFilters && (
                    <button
                      type="button"
                      onClick={resetAllFilters}
                      className={`px-2 py-1 rounded-lg text-[10.5px] font-bold shrink-0 ${scriptClass}`}
                      style={{
                        backgroundColor: 'var(--accent-sam-soft)',
                        color: 'var(--accent-sam)',
                      }}
                    >
                      {t.resetFiltersBtn.split(' ')[0]}
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* Search Input */}
            <div
              className="flex items-center gap-2 rounded-xl px-2.5 py-1.5"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <Search className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--text-muted)' }} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.searchRepertoirePlaceholder}
                className={`w-full bg-transparent text-xs outline-none ${scriptClass}`}
                style={{ color: 'var(--text-primary)' }}
              />
            </div>

            {/* Scrollable Composition List Grouped by Syllabus Level */}
            <div className="space-y-3 max-h-[460px] overflow-y-auto pr-0.5">
              {groupedCompositions.length === 0 && (
                <div
                  className="rounded-xl p-4 text-center space-y-2"
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    border: '1px dashed var(--border-subtle)',
                  }}
                >
                  <p className={`text-xs font-medium ${scriptClass}`} style={{ color: 'var(--text-muted)' }}>
                    {t.noMatchingCompsHint}
                  </p>
                  {hasActiveFilters && (
                    <button
                      type="button"
                      onClick={resetAllFilters}
                      className={`px-3 py-1 rounded-lg text-xs font-bold text-white ${scriptClass}`}
                      style={{ backgroundColor: 'var(--accent-sam)' }}
                    >
                      {t.resetFiltersBtn}
                    </button>
                  )}
                </div>
              )}

              {groupedCompositions.map((group) => (
                <div key={group.key} className="space-y-1.5">
                  <div
                    className="px-1 text-[10px] font-extrabold uppercase tracking-wider flex items-center justify-between"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    <span className="truncate">{group.label}</span>
                    <span>{formatNumberInScript(group.items.length, script)}</span>
                  </div>
                  {group.items.map((comp) => {
                    const active = comp.id === activeComposition.id;
                    const paltaCnt = comp.sections.filter((s) => s.role === 'palta').length;
                    const canonical = resolveCanonicalPreset(comp);
                    const itemTitle =
                      canonical && comp.title === canonical.titles.en
                        ? canonical.titles[script]
                        : comp.title;
                    const compTaalObj = TAAL_BY_ID[comp.taalId];
                    const mainLaya = comp.sections[0]?.layaMultiplier ?? 2;
                    const speedTone =
                      comp.defaultBpm <= 75
                        ? '#15803d'
                        : comp.defaultBpm <= 130
                          ? '#b45309'
                          : 'var(--accent-sam)';

                    return (
                      <div
                        key={comp.id}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            onSelectComposition(comp);
                            if (typeof window !== 'undefined' && window.innerWidth < 1024) {
                              setSidebarOpen(false);
                            }
                          }
                        }}
                        onClick={() => {
                          onSelectComposition(comp);
                          if (typeof window !== 'undefined' && window.innerWidth < 1024) {
                            setSidebarOpen(false);
                          }
                        }}
                        className={`group flex items-start justify-between gap-2 rounded-xl p-2.5 cursor-pointer transition-all ${scriptClass}`}
                        style={{
                          backgroundColor: active
                            ? 'var(--accent-sam-soft)'
                            : 'var(--bg-elevated)',
                          border: `1.5px solid ${
                            active ? 'var(--accent-sam)' : 'var(--border-subtle)'
                          }`,
                        }}
                      >
                        <div className="min-w-0 flex-1">
                          <div
                            className="text-xs font-bold leading-snug line-clamp-2"
                            style={{
                              color: active ? 'var(--accent-sam)' : 'var(--text-primary)',
                            }}
                          >
                            {itemTitle}
                          </div>
                          <div
                            className="text-[10.5px] mt-1 flex flex-wrap items-center gap-1"
                            style={{ color: 'var(--text-muted)' }}
                          >
                            <span
                              className="px-1.5 py-0.2 rounded text-[9.5px] font-extrabold text-white"
                              style={{ backgroundColor: speedTone }}
                            >
                              {formatNumberInScript(comp.defaultBpm, script)} BPM
                            </span>
                            {mainLaya === 1 && (
                              <span
                                className="px-1.5 py-0.2 rounded text-[9.5px] font-bold"
                                style={{
                                  backgroundColor: 'var(--bg-surface)',
                                  color: '#15803d',
                                  border: '1px solid var(--border-subtle)',
                                }}
                              >
                                1× Barabar
                              </span>
                            )}
                            {taalScope === 'all' && compTaalObj && (
                              <span>{getTaalNameInScript(compTaalObj, script)} ·</span>
                            )}
                            <span>{FORM_TYPE_LABELS[comp.type]?.[script] ?? comp.type}</span>
                            <span>·</span>
                            <span>{GHARANA_LABELS[comp.gharana]?.[script] ?? comp.gharana}</span>
                            {paltaCnt > 0 && (
                              <span>
                                · {formatNumberInScript(paltaCnt, script)} {t.jumpPaltas}
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="flex flex-col items-center gap-1 shrink-0">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              void compositionRepo.save({
                                ...comp,
                                isFavorite: !comp.isFavorite,
                                updatedAt: comp.updatedAt,
                              });
                            }}
                            className="p-1 rounded transition-transform active:scale-90"
                            style={{
                              color: comp.isFavorite ? '#d97706' : 'var(--text-muted)',
                            }}
                            aria-label="Toggle Favorite"
                            title="Toggle Favorite"
                          >
                            <Star
                              className={`w-3.5 h-3.5 ${comp.isFavorite ? 'fill-current' : ''}`}
                            />
                          </button>

                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleInSetlist(comp.id);
                            }}
                            className="p-1 rounded transition-transform active:scale-90"
                            style={{
                              color: setlistIds.includes(comp.id)
                                ? 'var(--accent-tali)'
                                : 'var(--text-muted)',
                            }}
                            aria-label={t.addToSetlistTitle}
                            title={t.addToSetlistTitle}
                          >
                            <ListMusic className="w-3.5 h-3.5" />
                          </button>

                          {allCompositions.length > 1 && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                onDeleteComposition(comp.id);
                              }}
                              className="p-1 rounded opacity-0 group-hover:opacity-75 hover:!opacity-100"
                              style={{ color: 'var(--text-muted)' }}
                              aria-label={`Delete ${comp.title}`}
                              title="Delete"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>

            {/* Optional Syllabus Reset / Load Fresh Copy Drawer */}
            <div className="pt-1 space-y-2" style={{ borderTop: '1px solid var(--border-subtle)' }}>
              {missingBuiltInCount > 0 && onRestoreMissingBuiltIns && (
                <button
                  type="button"
                  onClick={onRestoreMissingBuiltIns}
                  className={`w-full flex items-center justify-between px-2.5 py-2 rounded-xl text-xs font-bold transition-all hover:opacity-90 ${scriptClass}`}
                  style={{
                    backgroundColor: 'var(--accent-sam-soft)',
                    color: 'var(--accent-sam)',
                    border: '1px solid var(--accent-sam)',
                  }}
                >
                  <span className="inline-flex items-center gap-1.5">
                    <RotateCcw className="w-3.5 h-3.5 shrink-0" />
                    <span>
                      {script === 'kn'
                        ? 'ಅಳಿಸಿದ ಮೂಲ ಕಾಯ್ದಾಗಳನ್ನು ಮರಳಿ ಪಡೆಯಿರಿ'
                        : script === 'hi'
                          ? 'हटाए गए मूल कायदे वापस लाएँ'
                          : 'Restore Deleted Built-in Kaydas'}
                    </span>
                  </span>
                  <span className="px-1.5 py-0.5 rounded-md text-[10px] bg-white/70 dark:bg-black/30">
                    {formatNumberInScript(missingBuiltInCount, script)}
                  </span>
                </button>
              )}

              {deletedCompositions.length > 0 && (
                <div>
                  <button
                    type="button"
                    onClick={() => setTrashDrawerOpen((v) => !v)}
                    className={`w-full flex items-center justify-between py-1 text-xs font-bold ${scriptClass}`}
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>
                        {script === 'kn'
                          ? `ಇತ್ತೀಚೆಗೆ ಅಳಿಸಿದವು (${formatNumberInScript(deletedCompositions.length, script)})`
                          : script === 'hi'
                            ? `हाल ही में हटाए गए (${formatNumberInScript(deletedCompositions.length, script)})`
                            : `Recently Deleted (${deletedCompositions.length})`}
                      </span>
                    </span>
                    {trashDrawerOpen ? (
                      <ChevronUp className="w-3.5 h-3.5" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5" />
                    )}
                  </button>

                  {trashDrawerOpen && (
                    <div className="space-y-1.5 mt-1.5 max-h-44 overflow-y-auto pr-0.5">
                      {deletedCompositions.map((entry) => (
                        <div
                          key={entry.composition.id}
                          className="flex items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-xs"
                          style={{
                            backgroundColor: 'var(--bg-elevated)',
                            border: '1px solid var(--border-subtle)',
                          }}
                        >
                          <span
                            className={`truncate font-semibold ${scriptClass}`}
                            style={{ color: 'var(--text-primary)' }}
                          >
                            {entry.composition.title}
                          </span>
                          {onRestoreDeletedComposition && (
                            <button
                              type="button"
                              onClick={() =>
                                onRestoreDeletedComposition(entry.composition.id)
                              }
                              className="px-2 py-0.5 rounded-md text-[10.5px] font-bold shrink-0 text-white"
                              style={{ backgroundColor: 'var(--accent-sam)' }}
                            >
                              {script === 'kn'
                                ? 'ಮರಳಿ ಪಡೆಯಿರಿ'
                                : script === 'hi'
                                  ? 'वापस लाएँ'
                                  : 'Restore'}
                            </button>
                          )}
                        </div>
                      ))}
                      {onClearDeletedTrash && (
                        <button
                          type="button"
                          onClick={onClearDeletedTrash}
                          className={`w-full text-center py-1 text-[10.5px] font-semibold opacity-75 hover:opacity-100 ${scriptClass}`}
                          style={{ color: 'var(--text-muted)' }}
                        >
                          {script === 'kn'
                            ? 'ಅಳಿಸಿದ ಪಟ್ಟಿಯನ್ನು ತೆರವುಗೊಳಿಸಿ'
                            : script === 'hi'
                              ? 'ट्रैश साफ़ करें'
                              : 'Clear Recently Deleted'}
                        </button>
                      )}
                    </div>
                  )}
                </div>
              )}

              <button
                type="button"
                onClick={() => setSyllabusDrawerOpen((v) => !v)}
                className={`w-full flex items-center justify-between py-1.5 text-xs font-bold ${scriptClass}`}
                style={{ color: 'var(--accent-tali)' }}
              >
                <span className="inline-flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{t.precomposedKaydas}</span>
                </span>
                {syllabusDrawerOpen ? (
                  <ChevronUp className="w-3.5 h-3.5" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5" />
                )}
              </button>

              {syllabusDrawerOpen && (
                <div className="space-y-1.5 mt-2 max-h-52 overflow-y-auto pr-0.5">
                  {presetsForSidebar.map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => onLoadPresetKayda(preset)}
                      className={`w-full text-left rounded-lg px-2.5 py-2 text-xs transition-all hover:opacity-90 ${scriptClass}`}
                      style={{
                        backgroundColor: 'var(--bg-elevated)',
                        border: '1px solid var(--border-subtle)',
                      }}
                    >
                      <div className="font-bold" style={{ color: 'var(--accent-sam)' }}>
                        + {preset.titles[script]}
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </aside>
        )}

        {/* RIGHT UNIFIED CONTINUOUS CLASSICAL MANUSCRIPT CANVAS */}
        <div
          className={
            sidebarOpen
              ? 'lg:col-span-8 xl:col-span-9 space-y-5'
              : 'lg:col-span-12 space-y-5'
          }
        >
          {/* BANDISH HEADER + QUICK SECTION JUMP PILLS + EDIT MODE TOGGLE */}
          <div className="studio-card p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="space-y-1.5 flex-1 min-w-[240px]">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`inline-block text-xs font-bold px-2.5 py-0.5 rounded-full ${scriptClass}`}
                    style={{
                      backgroundColor: 'var(--accent-sam-soft)',
                      color: 'var(--accent-sam)',
                    }}
                  >
                    {getTaalNameInScript(taal, script)} ·{' '}
                    {formatNumberInScript(taal.matras, script)} {t.matras}
                  </span>

                  {isEditMode ? (
                    <>
                      <select
                        value={activeComposition.type}
                        onChange={(e) =>
                          onUpdateComposition({
                            ...activeComposition,
                            type: e.target.value as TablaCompositionType,
                          })
                        }
                        className={`rounded-lg px-2 py-0.5 text-xs font-bold outline-none ${scriptClass}`}
                        style={{
                          backgroundColor: 'var(--bg-elevated)',
                          color: 'var(--accent-tali)',
                          border: '1px solid var(--border-subtle)',
                        }}
                      >
                        {Object.keys(FORM_TYPE_LABELS).map((k) => (
                          <option key={k} value={k}>
                            {FORM_TYPE_LABELS[k]?.[script] ?? k}
                          </option>
                        ))}
                      </select>

                      <select
                        value={activeComposition.gharana}
                        onChange={(e) =>
                          onUpdateComposition({
                            ...activeComposition,
                            gharana: e.target.value as Gharana,
                          })
                        }
                        className={`rounded-lg px-2 py-0.5 text-xs font-bold outline-none ${scriptClass}`}
                        style={{
                          backgroundColor: 'var(--bg-elevated)',
                          color: 'var(--text-secondary)',
                          border: '1px solid var(--border-subtle)',
                        }}
                      >
                        {GHARANAS.map((g) => (
                          <option key={g} value={g}>
                            {GHARANA_LABELS[g]?.[script] ?? g}
                          </option>
                        ))}
                      </select>
                    </>
                  ) : (
                    <>
                      <span
                        className={`inline-block text-xs font-bold px-2.5 py-0.5 rounded-full ${scriptClass}`}
                        style={{
                          backgroundColor: 'var(--accent-tali-soft)',
                          color: 'var(--accent-tali)',
                        }}
                      >
                        {FORM_TYPE_LABELS[activeComposition.type]?.[script] ??
                          activeComposition.type}
                      </span>
                      <span
                        className={`inline-block text-xs font-semibold px-2.5 py-0.5 rounded-full ${scriptClass}`}
                        style={{
                          backgroundColor: 'var(--bg-elevated)',
                          color: 'var(--text-secondary)',
                        }}
                      >
                        {GHARANA_LABELS[activeComposition.gharana]?.[script] ??
                          activeComposition.gharana}
                      </span>
                      <span
                        className={`inline-block text-[11px] font-semibold px-2 py-0.5 rounded-full ${scriptClass}`}
                        style={{
                          backgroundColor: 'var(--accent-bayan-soft)',
                          color: 'var(--accent-bayan)',
                        }}
                        title={`Bol Family: ${activeBolFamily.label}`}
                      >
                        {activeBolFamily.shortLabels[script]}
                      </span>
                      <select
                        value={adaptTargetTaalId}
                        onChange={(e) => setAdaptTargetTaalId(e.target.value)}
                        aria-label="Play this composition in another taal"
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold outline-none cursor-pointer ${scriptClass}`}
                        style={{
                          backgroundColor: adaptTargetTaal
                            ? 'var(--accent-sam-soft)'
                            : 'var(--bg-elevated)',
                          color: adaptTargetTaal
                            ? 'var(--accent-sam)'
                            : 'var(--text-secondary)',
                          border: `1px solid ${
                            adaptTargetTaal
                              ? 'var(--accent-sam)'
                              : 'var(--border-subtle)'
                          }`,
                        }}
                      >
                        <option value="">
                          {script === 'kn'
                            ? 'ತಾಳದಲ್ಲಿ ನುಡಿಸಿ: ಮೂಲ'
                            : script === 'hi'
                              ? 'ताल में बजाएँ: मूल'
                              : 'Play in Taal: Original'}
                        </option>
                        {adaptTaalOptions
                          .filter((opt) => opt.id !== activeComposition.taalId)
                          .map((opt) => (
                            <option key={opt.id} value={opt.id}>
                              → {getTaalNameInScript(opt, script)} ({opt.matras}m)
                            </option>
                          ))}
                      </select>
                    </>
                  )}
                </div>

                {/* Universal Taal Adapter Bar (visible only when adapting to another taal) */}
                {adaptTargetTaal && adaptedPreviewCells && (
                  <div
                    className="flex flex-wrap items-center justify-between gap-2 rounded-xl px-3 py-2 text-[11.5px]"
                    style={{
                      backgroundColor: 'var(--bg-elevated)',
                      border: '1px solid var(--border-subtle)',
                    }}
                  >
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="font-bold" style={{ color: 'var(--accent-sam)' }}>
                        Adapted → {getTaalNameInScript(adaptTargetTaal, script)} ({adaptTargetTaal.matras}m)
                      </span>
                      <div className="inline-flex rounded-full p-0.5 gap-0.5 studio-pill-track">
                        {TAAL_ADAPT_MODES.map((m) => (
                          <button
                            key={m.id}
                            type="button"
                            onClick={() => setAdaptMode(m.id)}
                            className={`px-2 py-0.5 rounded-full text-[10.5px] font-semibold transition-all ${
                              adaptMode === m.id ? 'studio-pill-active' : 'hover:opacity-80'
                            }`}
                            style={{
                              color:
                                adaptMode === m.id
                                  ? 'var(--accent-bayan)'
                                  : 'var(--text-secondary)',
                            }}
                            title={m.description}
                          >
                            {m.shortLabels[script]}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          const lbl = `${activeComposition.title} (${adaptTargetTaal.name})`;
                          if (onPlayInTaal) {
                            onPlayInTaal(adaptedPreviewCells, adaptTargetTaal, lbl);
                          } else {
                            onAuditionCells(adaptedPreviewCells, lbl);
                          }
                        }}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold text-white"
                        style={{ backgroundColor: 'var(--accent-sam)' }}
                      >
                        <Play className="w-3 h-3 fill-current" />
                        <span>
                          {script === 'kn'
                            ? 'ನುಡಿಸಿ'
                            : script === 'hi'
                              ? 'बजाएँ'
                              : 'Play Adapted'}
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          const adapted = adaptCompositionToTaal(
                            activeComposition,
                            adaptTargetTaal,
                            adaptMode
                          );
                          const copy: TablaComposition = {
                            ...adapted,
                            id: `adapted-${Date.now()}`,
                            title: `${activeComposition.title} (${adaptTargetTaal.name})`,
                            createdAt: Date.now(),
                            updatedAt: Date.now(),
                          };
                          void compositionRepo.save(copy);
                          setAdaptTargetTaalId('');
                        }}
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold ${scriptClass}`}
                        style={{
                          backgroundColor: 'var(--accent-bayan-soft)',
                          color: 'var(--accent-bayan)',
                          border: '1px solid var(--accent-bayan)',
                        }}
                        title="Save this adapted version as a new editable composition in your library"
                      >
                        <Copy className="w-3 h-3" />
                        <span>
                          {script === 'kn'
                            ? 'ಪ್ರತಿ ಉಳಿಸಿ'
                            : script === 'hi'
                              ? 'प्रति सहेजें'
                              : 'Save Copy'}
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setAdaptTargetTaalId('')}
                        className={`px-2 py-1 rounded-full text-[11px] font-semibold ${scriptClass}`}
                        style={{
                          backgroundColor: 'var(--bg-surface)',
                          color: 'var(--text-secondary)',
                          border: '1px solid var(--border-subtle)',
                        }}
                      >
                        {script === 'kn' ? 'ಮರುಹೊಂದಿಸಿ' : script === 'hi' ? 'रीसेट' : 'Reset'}
                      </button>
                    </div>
                  </div>
                )}

                {isEditMode ? (
                  <textarea
                    rows={2}
                    value={activeComposition.title}
                    onChange={(e) =>
                      onUpdateComposition({
                        ...activeComposition,
                        title:
                          script === 'en'
                            ? e.target.value
                            : livePhoneticTransformOnSpace(e.target.value, script),
                      })
                    }
                    className={`w-full font-classic text-xl sm:text-2xl font-bold bg-transparent outline-none border-b resize-none ${scriptClass}`}
                    style={{
                      color: 'var(--text-primary)',
                      borderColor: 'var(--border-strong)',
                    }}
                  />
                ) : (
                  <h2
                    className={`font-classic text-2xl sm:text-3xl font-bold leading-snug ${scriptClass}`}
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {displayTitle}
                  </h2>
                )}

                {displayNotes && (
                  <p
                    className={`text-xs sm:text-sm ${scriptClass}`}
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {displayNotes}
                  </p>
                )}
              </div>

              {/* Right Header Actions: Play Full Solo + Play Base Taal + Edit Mode + Print */}
              <div className="flex flex-wrap items-center gap-2 no-print">
                <button
                  type="button"
                  onClick={() => {
                    if (isPlayingFullSolo) onStopPlayback();
                    else onPlayFullSolo();
                  }}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white shadow-xs transition-transform active:scale-95 ${scriptClass}`}
                  style={{ backgroundColor: 'var(--accent-sam)' }}
                  title="Plays Opening Theka → Theme → All Paltas → Tihai → Sam!"
                >
                  {isPlayingFullSolo ? (
                    <>
                      <Square className="w-3.5 h-3.5 fill-current" />
                      <span>{t.stopPlayback}</span>
                    </>
                  ) : (
                    <>
                      <ListMusic className="w-4 h-4" />
                      <span>{t.playFullSoloBtn}</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    if (isPlayingBaseTaal) onStopPlayback();
                    else onPlayBaseTaal();
                  }}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold ${scriptClass}`}
                  style={{
                    backgroundColor: isPlayingBaseTaal
                      ? 'var(--accent-tali)'
                      : 'var(--bg-elevated)',
                    color: isPlayingBaseTaal ? '#fff' : 'var(--text-secondary)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <Play className="w-3 h-3 fill-current" />
                  <span>{t.playTaalBtn}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    if (
                      isPlayingBaseTaal &&
                      !playbackState.tablaEnabled &&
                      playbackState.lehraTimbre !== 'off'
                    ) {
                      onStopPlayback();
                    } else {
                      onPlayLehraOnly();
                    }
                  }}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold ${scriptClass}`}
                  style={{
                    backgroundColor:
                      isPlayingBaseTaal &&
                      !playbackState.tablaEnabled &&
                      playbackState.lehraTimbre !== 'off'
                        ? 'var(--accent-tali)'
                        : 'var(--accent-tali-soft)',
                    color:
                      isPlayingBaseTaal &&
                      !playbackState.tablaEnabled &&
                      playbackState.lehraTimbre !== 'off'
                        ? '#fff'
                        : 'var(--accent-tali)',
                    border: '1px solid var(--accent-tali)',
                  }}
                  title={t.playLehraOnlyBtn}
                >
                  <Radio className="w-3.5 h-3.5" />
                  <span>{t.playLehraOnlyBtn}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setIsEditMode((v) => !v)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${scriptClass}`}
                  style={{
                    backgroundColor: isEditMode
                      ? 'var(--accent-tali)'
                      : 'var(--bg-elevated)',
                    color: isEditMode ? '#fff' : 'var(--text-primary)',
                    border: `1px solid ${
                      isEditMode ? 'var(--accent-tali)' : 'var(--border-subtle)'
                    }`,
                  }}
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>{isEditMode ? t.doneEditingBtn : t.editModeToggle}</span>
                </button>

                {onUndo && onRedo && (
                  <div className="inline-flex lg:hidden items-center gap-1">
                    <button
                      type="button"
                      disabled={!canUndo}
                      onClick={onUndo}
                      className="p-2 rounded-xl disabled:opacity-35"
                      style={{
                        backgroundColor: 'var(--bg-elevated)',
                        color: 'var(--text-secondary)',
                        border: '1px solid var(--border-subtle)',
                      }}
                      title={t.undoBtn}
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      disabled={!canRedo}
                      onClick={onRedo}
                      className="p-2 rounded-xl disabled:opacity-35"
                      style={{
                        backgroundColor: 'var(--bg-elevated)',
                        color: 'var(--text-secondary)',
                        border: '1px solid var(--border-subtle)',
                      }}
                      title={t.redoBtn}
                    >
                      <RotateCw className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}

                {/* Unified Export ▾ Dropdown (WAV · Share · Print/PDF) */}
                <div className="relative" ref={exportMenuRef}>
                  <button
                    type="button"
                    onClick={() => setExportMenuOpen((v) => !v)}
                    className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold ${scriptClass}`}
                    style={{
                      backgroundColor: 'var(--bg-elevated)',
                      color: 'var(--text-primary)',
                      border: '1px solid var(--border-subtle)',
                    }}
                    aria-expanded={exportMenuOpen}
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Export</span>
                    <ChevronDown className="w-3.5 h-3.5 opacity-70" />
                  </button>

                  {exportMenuOpen && (
                    <div
                      className="absolute right-0 mt-1.5 w-48 rounded-xl p-1.5 shadow-lg z-30 space-y-1"
                      style={{
                        backgroundColor: 'var(--bg-surface)',
                        border: '1px solid var(--border-strong)',
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => {
                          setExportMenuOpen(false);
                          onExportSoloWav();
                        }}
                        className={`w-full flex items-center gap-2 px-2.5 py-2 rounded-lg text-xs font-semibold text-left hover:opacity-85 ${scriptClass}`}
                        style={{
                          backgroundColor: 'var(--bg-elevated)',
                          color: 'var(--text-primary)',
                        }}
                      >
                        <Download className="w-3.5 h-3.5" style={{ color: 'var(--accent-sam)' }} />
                        <span>{t.exportSoloWavBtn}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setExportMenuOpen(false);
                          onShareBandish();
                        }}
                        className={`w-full flex items-center gap-2 px-2.5 py-2 rounded-lg text-xs font-semibold text-left hover:opacity-85 ${scriptClass}`}
                        style={{
                          backgroundColor: 'var(--bg-elevated)',
                          color: 'var(--text-primary)',
                        }}
                      >
                        <Share2 className="w-3.5 h-3.5" style={{ color: 'var(--accent-tali)' }} />
                        <span>{t.shareBandishBtn}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setExportMenuOpen(false);
                          window.print();
                        }}
                        className={`w-full flex items-center gap-2 px-2.5 py-2 rounded-lg text-xs font-semibold text-left hover:opacity-85 ${scriptClass}`}
                        style={{
                          backgroundColor: 'var(--bg-elevated)',
                          color: 'var(--text-primary)',
                        }}
                      >
                        <Printer className="w-3.5 h-3.5" style={{ color: 'var(--text-secondary)' }} />
                        <span>{t.printSheetBtn}</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* View Mode Switcher (Focused Practice vs Full Manuscript) + Practice Controls */}
            <div
              className="flex flex-wrap items-center justify-between gap-2.5 pt-3 no-print"
              style={{ borderTop: '1px solid var(--border-subtle)' }}
            >
              {/* Focused Practice vs Full Manuscript Toggle */}
              <div
                className="inline-flex items-center rounded-xl p-0.5 gap-0.5"
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  border: '1px solid var(--border-strong)',
                }}
              >
                <button
                  type="button"
                  onClick={() => setViewMode('focused')}
                  className="px-3 py-1 rounded-lg text-xs font-bold transition-all"
                  style={{
                    backgroundColor:
                      viewMode === 'focused' ? 'var(--accent-sam)' : 'transparent',
                    color: viewMode === 'focused' ? '#fff' : 'var(--text-secondary)',
                  }}
                >
                  Focused Practice
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('manuscript')}
                  className="px-3 py-1 rounded-lg text-xs font-bold transition-all"
                  style={{
                    backgroundColor:
                      viewMode === 'manuscript' ? 'var(--accent-sam)' : 'transparent',
                    color: viewMode === 'manuscript' ? '#fff' : 'var(--text-secondary)',
                  }}
                >
                  Full Manuscript
                </button>
              </div>

              {viewMode === 'focused' ? (
                <div className="flex flex-wrap items-center gap-2">
                  {/* Practice Speed Multiplier: 0.5x Thah · 1x Normal · 2x Dugun */}
                  <div
                    className="inline-flex items-center rounded-xl p-0.5 gap-0.5"
                    style={{
                      backgroundColor: 'var(--bg-elevated)',
                      border: '1px solid var(--border-subtle)',
                    }}
                    title="Section Practice Speed Multiplier"
                  >
                    {(
                      [
                        { scale: 0.5, label: '0.5× Thah' },
                        { scale: 1, label: '1× Normal' },
                        { scale: 2, label: '2× Dugun' },
                      ] as const
                    ).map((opt) => {
                      const active = playbackState.sectionSpeedScale === opt.scale;
                      return (
                        <button
                          key={opt.scale}
                          type="button"
                          onClick={() => onSetSectionSpeedScale(opt.scale)}
                          className="px-2 py-1 rounded-lg text-[11px] font-bold transition-all"
                          style={{
                            backgroundColor: active
                              ? 'var(--accent-tali)'
                              : 'transparent',
                            color: active ? '#fff' : 'var(--text-secondary)',
                          }}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>

                  {/* Hands-Free Auto-Advance Every 2x / 4x Cycles */}
                  <div
                    className="inline-flex items-center rounded-xl p-0.5 gap-0.5"
                    style={{
                      backgroundColor: 'var(--bg-elevated)',
                      border: '1px solid var(--border-subtle)',
                    }}
                    title="Auto-Advance to next Palta on Sam"
                  >
                    <span
                      className="text-[10px] font-bold px-1.5"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      Auto-Next:
                    </span>
                    {([0, 2, 4] as const).map((cy) => {
                      const active = autoAdvanceEvery === cy;
                      return (
                        <button
                          key={cy}
                          type="button"
                          onClick={() => setAutoAdvanceEvery(cy)}
                          className="px-2 py-1 rounded-lg text-[11px] font-bold transition-all"
                          style={{
                            backgroundColor: active
                              ? 'var(--accent-sam)'
                              : 'transparent',
                            color: active ? '#fff' : 'var(--text-secondary)',
                          }}
                        >
                          {cy === 0 ? 'Off' : `${cy}×`}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      themeRef.current?.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start',
                      })
                    }
                    className={`px-3 py-1 rounded-lg text-xs font-bold ${scriptClass}`}
                    style={{
                      backgroundColor: 'var(--bg-elevated)',
                      color: 'var(--text-primary)',
                      border: '1px solid var(--border-subtle)',
                    }}
                  >
                    1. {t.jumpTheme}
                  </button>

                  {isPaltaForm && (
                    <button
                      type="button"
                      onClick={() =>
                        paltasRef.current?.scrollIntoView({
                          behavior: 'smooth',
                          block: 'start',
                        })
                      }
                      className={`px-3 py-1 rounded-lg text-xs font-bold ${scriptClass}`}
                      style={{
                        backgroundColor: 'var(--bg-elevated)',
                        color: 'var(--text-primary)',
                        border: '1px solid var(--border-subtle)',
                      }}
                    >
                      2. {t.jumpPaltas} ({formatNumberInScript(paltas.length, script)})
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() =>
                      tihaiRef.current?.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start',
                      })
                    }
                    className={`px-3 py-1 rounded-lg text-xs font-bold ${scriptClass}`}
                    style={{
                      backgroundColor: 'var(--bg-elevated)',
                      color: 'var(--text-primary)',
                      border: '1px solid var(--border-subtle)',
                    }}
                  >
                    {isPaltaForm ? '3.' : '2.'} {t.jumpTihai}
                  </button>
                </div>
              )}

              {playbackState.isPlaying && playbackState.activeLabel && (
                <span
                  className={`text-xs font-bold px-2.5 py-1 rounded-lg ${scriptClass}`}
                  style={{
                    backgroundColor: 'var(--accent-sam-soft)',
                    color: 'var(--accent-sam)',
                  }}
                >
                  ▶ {playbackState.activeLabel}
                </span>
              )}
            </div>

            {/* Focused Practice Stepper Ribbon (← Prev | Theme · P1 · P2 ... · Tihai | Next →) */}
            {viewMode === 'focused' && practiceSteps.length > 0 && (
              <div
                className="flex flex-wrap items-center justify-between gap-2 pt-2.5 no-print"
                style={{ borderTop: '1px dashed var(--border-subtle)' }}
              >
                <button
                  type="button"
                  disabled={activeStepIdx <= 0}
                  onClick={() => handleSelectStep(activeStepIdx - 1)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold disabled:opacity-35"
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    color: 'var(--text-primary)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>Prev</span>
                </button>

                <div className="flex flex-wrap items-center justify-center gap-1 flex-1">
                  {practiceSteps.map((st, idx) => {
                    const active = idx === activeStepIdx;
                    const playingThisStep = st.section
                      ? isSectionCurrentlyPlaying(st.section.id)
                      : false;
                    return (
                      <button
                        key={st.id}
                        type="button"
                        onClick={() => handleSelectStep(idx)}
                        className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${scriptClass}`}
                        style={{
                          backgroundColor: active
                            ? 'var(--accent-sam)'
                            : playingThisStep
                              ? 'var(--accent-sam-soft)'
                              : 'var(--bg-elevated)',
                          color: active
                            ? '#fff'
                            : playingThisStep
                              ? 'var(--accent-sam)'
                              : 'var(--text-secondary)',
                          border: `1px solid ${
                            active || playingThisStep
                              ? 'var(--accent-sam)'
                              : 'var(--border-subtle)'
                          }`,
                        }}
                      >
                        {st.shortLabel}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  disabled={activeStepIdx >= practiceSteps.length - 1}
                  onClick={() => handleSelectStep(activeStepIdx + 1)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold disabled:opacity-35"
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    color: 'var(--text-primary)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <span>Next</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>

          {/* PINNED 1-LINE PARENT THEME REFERENCE STRIP (Shown in Focused Practice when viewing a Palta or Tihai) */}
          {viewMode === 'focused' &&
            activeStep &&
            activeStep.kind !== 'theme' &&
            primarySection && (
              <div
                className="rounded-xl px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 no-print"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  border: '1px solid var(--border-strong)',
                }}
              >
                <div className="flex flex-wrap items-center gap-2 min-w-0 flex-1">
                  <span
                    className="text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-md shrink-0"
                    style={{
                      backgroundColor: 'var(--accent-sam-soft)',
                      color: 'var(--accent-sam)',
                    }}
                  >
                    {script === 'kn'
                      ? 'ಮೂಲ ಬೋಲ್'
                      : script === 'hi'
                        ? 'मूल बोल'
                        : 'Bol (Theme) Ref'}
                  </span>
                  <span
                    className={`text-xs font-semibold truncate ${scriptClass}`}
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {primarySection.cells
                      .map((c) => c.map((tok) => renderBol(tok, script)).join(''))
                      .join(' · ')}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => handleSelectStep(0)}
                  className="text-[11px] font-bold underline shrink-0"
                  style={{ color: 'var(--accent-sam)' }}
                >
                  {script === 'kn'
                    ? 'ಮೂಲ ಬೋಲ್‌ಗೆ ಹಿಂತಿರುಗಿ'
                    : script === 'hi'
                      ? 'मूल बोल पर लौटें'
                      : 'Back to Bol (Theme)'}
                </button>
              </div>
            )}

          {/* CONTEXTUAL INLINE BOL PALETTE (ONLY SHOWN WHEN EDIT MODE IS ON!) */}
          {isEditMode && (
            <div
              className="rounded-2xl p-3.5 space-y-2.5 shadow-sm no-print"
              style={{
                backgroundColor: 'var(--bg-surface)',
                border: '1.5px solid var(--accent-tali)',
              }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className={`text-xs font-bold ${scriptClass}`}
                  style={{ color: 'var(--accent-tali)' }}
                >
                  ✎ {t.quickBolPalette}
                </span>

                <div
                  className="inline-flex rounded-lg p-0.5 text-[11px] font-semibold"
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setPaletteMode('replace')}
                    className={`px-2.5 py-1 rounded-md ${scriptClass}`}
                    style={{
                      backgroundColor:
                        paletteMode === 'replace' ? 'var(--bg-surface)' : 'transparent',
                      color:
                        paletteMode === 'replace'
                          ? 'var(--accent-sam)'
                          : 'var(--text-secondary)',
                    }}
                  >
                    {t.replaceAndAdvance}
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaletteMode('append')}
                    className={`px-2.5 py-1 rounded-md ${scriptClass}`}
                    style={{
                      backgroundColor:
                        paletteMode === 'append' ? 'var(--bg-surface)' : 'transparent',
                      color:
                        paletteMode === 'append'
                          ? 'var(--accent-sam)'
                          : 'var(--text-secondary)',
                    }}
                  >
                    {t.subdivideMatra}
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {QUICK_PALETTE_BOLS.map((bolId) => (
                  <button
                    key={bolId}
                    type="button"
                    onClick={() => handlePaletteClick(bolId)}
                    className={`px-3 py-1 rounded-lg text-sm font-bold transition-transform active:scale-95 ${scriptClass}`}
                    style={{
                      backgroundColor: 'var(--bg-elevated)',
                      color: 'var(--text-primary)',
                      border: '1px solid var(--border-subtle)',
                    }}
                  >
                    {renderBol(bolId, script)}
                  </button>
                ))}
              </div>

              <p
                className={`text-[11px] ${scriptClass}`}
                style={{ color: 'var(--text-muted)' }}
              >
                {t.phoneticHint}
              </p>
            </div>
          )}

          {/* COMPACT 2-COL UTILITY STRIP: GURU WARM-UP DRILLS + LESSON SETLIST QUEUE */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 no-print">
            {/* COLLAPSIBLE GURU WARM-UP BOL DRILLS & 108x / 1000x CYCLE COUNTER */}
            <div
              className={`rounded-2xl overflow-hidden ${warmupOpen ? 'sm:col-span-2' : ''}`}
              style={{
                backgroundColor: 'var(--bg-surface)',
                border: '1px solid var(--border-subtle)',
              }}
            >
            <button
              type="button"
              onClick={() => setWarmupOpen((v) => !v)}
              className="w-full px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-left"
              style={{ backgroundColor: 'var(--bg-elevated)' }}
            >
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 shrink-0" style={{ color: 'var(--accent-sam)' }} />
                <span className={`text-xs font-bold ${scriptClass}`} style={{ color: 'var(--text-primary)' }}>
                  {t.warmupDrillsHeading}
                </span>
                <span
                  className="px-2 py-0.5 rounded-full text-[10px] font-bold"
                  style={{
                    backgroundColor: warmupRunning && playbackState.isPlaying ? 'var(--accent-sam)' : 'var(--bg-surface)',
                    color: warmupRunning && playbackState.isPlaying ? '#fff' : 'var(--accent-tali)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  {formatNumberInScript(warmupCyclesDone, script)} / {formatNumberInScript(warmupTargetReps, script)}×
                </span>
              </div>
              {warmupOpen ? (
                <ChevronUp className="w-4 h-4" style={{ color: 'var(--text-muted)' }} />
              ) : (
                <ChevronDown className="w-4 h-4" style={{ color: 'var(--text-muted)' }} />
              )}
            </button>

            {warmupOpen && (
              <div className="p-4 space-y-3">
                <div className="flex flex-wrap gap-1.5">
                  {NOTEBOOK_WARMUP_DRILLS.map((drill) => {
                    const sel = drill.id === activeWarmup.id;
                    return (
                      <button
                        key={drill.id}
                        type="button"
                        onClick={() => {
                          setSelectedWarmupId(drill.id);
                          setWarmupTargetReps(drill.targetReps);
                          setWarmupCyclesDone(0);
                          setWarmupRunning(false);
                        }}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all ${scriptClass}`}
                        style={{
                          backgroundColor: sel ? 'var(--accent-sam)' : 'var(--bg-elevated)',
                          color: sel ? '#fff' : 'var(--text-secondary)',
                          border: '1px solid var(--border-subtle)',
                        }}
                      >
                        {drill.pageRef} · {drill.names[script].split('—')[1]?.split('(')[0]?.trim() || drill.names[script]}
                      </button>
                    );
                  })}
                </div>

                <div
                  className="rounded-xl p-3 space-y-2"
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <div className={`text-xs font-bold ${scriptClass}`} style={{ color: 'var(--text-primary)' }}>
                        {activeWarmup.names[script]}
                      </div>
                      <p className={`text-[11px] ${scriptClass}`} style={{ color: 'var(--text-secondary)' }}>
                        {activeWarmup.focusTip[script]}
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5">
                      {([21, 108, 1000] as const).map((goal) => (
                        <button
                          key={goal}
                          type="button"
                          onClick={() => setWarmupTargetReps(goal)}
                          className="px-2 py-0.5 rounded-md text-[10.5px] font-bold"
                          style={{
                            backgroundColor: warmupTargetReps === goal ? 'var(--accent-tali)' : 'var(--bg-surface)',
                            color: warmupTargetReps === goal ? '#fff' : 'var(--text-secondary)',
                            border: '1px solid var(--border-subtle)',
                          }}
                        >
                          {formatNumberInScript(goal, script)}×
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {activeWarmup.cells.map((cell, idx) => (
                      <span
                        key={idx}
                        className={`px-2 py-1 rounded-lg text-xs font-bold ${scriptClass}`}
                        style={{
                          backgroundColor: 'var(--bg-surface)',
                          color: 'var(--text-primary)',
                          border: '1px solid var(--border-subtle)',
                        }}
                      >
                        {cell.map((tok) => renderBol(tok, script)).join('')}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                    <div className="flex-1 min-w-[140px] h-2 rounded-full overflow-hidden" style={{ backgroundColor: 'var(--bg-surface)' }}>
                      <div
                        className="h-full transition-all"
                        style={{
                          width: `${Math.min(100, (warmupCyclesDone / warmupTargetReps) * 100)}%`,
                          backgroundColor: 'var(--accent-sam)',
                        }}
                      />
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          setWarmupCyclesDone(0);
                          lastWarmupAvartanRef.current = playbackState.avartanCount;
                        }}
                        className="px-2 py-1 rounded-lg text-[11px] font-bold"
                        style={{
                          backgroundColor: 'var(--bg-surface)',
                          color: 'var(--text-secondary)',
                          border: '1px solid var(--border-subtle)',
                        }}
                      >
                        Reset
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (warmupRunning && playbackState.isPlaying) {
                            setWarmupRunning(false);
                            onStopPlayback();
                          } else {
                            lastWarmupAvartanRef.current = playbackState.avartanCount;
                            setWarmupRunning(true);
                            onAuditionCells(activeWarmup.cells, activeWarmup.names[script]);
                          }
                        }}
                        className="inline-flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-bold text-white"
                        style={{
                          backgroundColor:
                            warmupRunning && playbackState.isPlaying
                              ? '#b91c1c'
                              : 'var(--accent-sam)',
                        }}
                      >
                        {warmupRunning && playbackState.isPlaying ? (
                          <>
                            <Square className="w-3 h-3 fill-current" />
                            <span>{t.stopPlayback}</span>
                          </>
                        ) : (
                          <>
                            <Play className="w-3 h-3 fill-current" />
                            <span>Loop Drill</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* COLLAPSIBLE LESSON / CONCERT SETLIST QUEUE */}
          <div
            className={`rounded-2xl overflow-hidden ${setlistOpen ? 'sm:col-span-2' : ''}`}
            style={{
              backgroundColor: 'var(--bg-surface)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <button
              type="button"
              onClick={() => setSetlistOpen((v) => !v)}
              className="w-full px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-left"
              style={{ backgroundColor: 'var(--bg-elevated)' }}
            >
              <div className="flex items-center gap-2">
                <ListMusic className="w-4 h-4 shrink-0" style={{ color: 'var(--accent-tali)' }} />
                <span className={`text-xs font-bold ${scriptClass}`} style={{ color: 'var(--text-primary)' }}>
                  {t.setlistHeading}
                </span>
                <span
                  className="px-2 py-0.5 rounded-full text-[10px] font-bold"
                  style={{
                    backgroundColor:
                      isPlayingFullSolo && setlistComps.some((c) => c.id === playbackState.activeSetlistCompId)
                        ? 'var(--accent-tali)'
                        : 'var(--bg-surface)',
                    color:
                      isPlayingFullSolo && setlistComps.some((c) => c.id === playbackState.activeSetlistCompId)
                        ? '#fff'
                        : 'var(--accent-tali)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  {formatNumberInScript(setlistComps.length, script)}
                </span>
              </div>
              {setlistOpen ? (
                <ChevronUp className="w-4 h-4" style={{ color: 'var(--text-muted)' }} />
              ) : (
                <ChevronDown className="w-4 h-4" style={{ color: 'var(--text-muted)' }} />
              )}
            </button>

            {setlistOpen && (
              <div className="p-4 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        if (!setlistIds.includes(activeComposition.id)) {
                          toggleInSetlist(activeComposition.id);
                        }
                      }}
                      disabled={setlistIds.includes(activeComposition.id)}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold disabled:opacity-45 ${scriptClass}`}
                      style={{
                        backgroundColor: 'var(--bg-elevated)',
                        color: 'var(--text-primary)',
                        border: '1px solid var(--border-subtle)',
                      }}
                    >
                      <Plus className="w-3 h-3" />
                      <span>Queue Active</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleLoadStarterSetlist}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold ${scriptClass}`}
                      style={{
                        backgroundColor: 'var(--bg-elevated)',
                        color: 'var(--accent-tali)',
                        border: '1px solid var(--border-subtle)',
                      }}
                    >
                      {t.loadStarterSetBtn}
                    </button>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {setlistComps.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setSetlistIds([])}
                        className="px-2 py-1 rounded-lg text-[11px] font-bold"
                        style={{
                          backgroundColor: 'var(--bg-elevated)',
                          color: 'var(--text-muted)',
                        }}
                      >
                        Clear
                      </button>
                    )}

                    {onPlaySetlist && setlistComps.length > 0 && (
                      <button
                        type="button"
                        onClick={() => {
                          if (isPlayingFullSolo) onStopPlayback();
                          else onPlaySetlist(setlistComps);
                        }}
                        className={`inline-flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-bold text-white ${scriptClass}`}
                        style={{
                          backgroundColor: isPlayingFullSolo ? '#b91c1c' : 'var(--accent-sam)',
                        }}
                      >
                        {isPlayingFullSolo ? (
                          <>
                            <Square className="w-3 h-3 fill-current" />
                            <span>{t.stopPlayback}</span>
                          </>
                        ) : (
                          <>
                            <Play className="w-3 h-3 fill-current" />
                            <span>{t.playSetlistBtn}</span>
                          </>
                        )}
                      </button>
                    )}
                  </div>
                </div>

                {setlistComps.length === 0 ? (
                  <p className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                    Tap the list icon on any composition card in the left sidebar (or click &ldquo;{t.loadStarterSetBtn}&rdquo;) to queue pieces for uninterrupted solo flow.
                  </p>
                ) : (
                  <div className="space-y-1.5">
                    {setlistComps.map((sc, idx) => {
                      const isLive = isPlayingFullSolo && playbackState.activeSetlistCompId === sc.id;
                      const scTaal =
                        TAAL_BY_ID[sc.taalId] ??
                        getAllTaals().find((tl) => tl.id === sc.taalId);
                      return (
                        <div
                          key={sc.id}
                          role="button"
                          tabIndex={0}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              onSelectComposition(sc);
                            }
                          }}
                          onClick={() => onSelectComposition(sc)}
                          className="rounded-xl px-3 py-2 flex items-center justify-between gap-2 cursor-pointer"
                          style={{
                            backgroundColor: isLive ? 'var(--accent-sam-soft)' : 'var(--bg-elevated)',
                            border: `1px solid ${isLive ? 'var(--accent-sam)' : 'var(--border-subtle)'}`,
                          }}
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <span
                              className="w-5 h-5 rounded-full text-[10px] font-extrabold inline-flex items-center justify-center shrink-0"
                              style={{
                                backgroundColor: isLive ? 'var(--accent-sam)' : 'var(--bg-surface)',
                                color: isLive ? '#fff' : 'var(--text-secondary)',
                              }}
                            >
                              {formatNumberInScript(idx + 1, script)}
                            </span>
                            <div className="min-w-0">
                              <div className={`text-xs font-bold truncate ${scriptClass}`} style={{ color: 'var(--text-primary)' }}>
                                {sc.title}
                              </div>
                              <div className="text-[10px]" style={{ color: 'var(--text-muted)' }}>
                                {scTaal ? getTaalNameInScript(scTaal, script) : sc.taalId} · {sc.defaultBpm} BPM · {sc.sections.length} parts
                              </div>
                            </div>
                          </div>

                          <div
                            role="toolbar"
                            className="flex items-center gap-1 shrink-0"
                            onClick={(e) => e.stopPropagation()}
                            onKeyDown={(e) => e.stopPropagation()}
                          >
                            <button
                              type="button"
                              disabled={idx === 0}
                              onClick={() => moveSetlistIdx(idx, -1)}
                              className="p-1 rounded disabled:opacity-30"
                              style={{ color: 'var(--text-secondary)' }}
                              title="Move Up"
                            >
                              <ChevronUp className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              disabled={idx === setlistComps.length - 1}
                              onClick={() => moveSetlistIdx(idx, 1)}
                              className="p-1 rounded disabled:opacity-30"
                              style={{ color: 'var(--text-secondary)' }}
                              title="Move Down"
                            >
                              <ChevronDown className="w-3.5 h-3.5" />
                            </button>
                          <button
                              type="button"
                              onClick={() => toggleInSetlist(sc.id)}
                              className="p-1 rounded"
                              style={{ color: 'var(--accent-sam)' }}
                              title="Remove from Setlist"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </div>
          </div>

          {(resolveCompLevel(activeComposition) === 'foundation' || activeComposition.defaultBpm <= 65) && (
            <div
              className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold flex items-center gap-2 no-print ${scriptClass}`}
              style={{
                backgroundColor: 'rgba(21, 128, 61, 0.1)',
                border: '1px solid rgba(21, 128, 61, 0.3)',
                color: '#15803d',
              }}
            >
              <span>🌱</span>
              <span>{t.slowRiyazGuideHint}</span>
            </div>
          )}

          {/* SECTION 1: THEME / BODY */}
          {primarySection &&
            (viewMode === 'manuscript' || activeStep?.kind === 'theme') && (
            <section
              ref={themeRef}
              className="studio-card p-5 space-y-4 scroll-mt-28"
              style={{
                border: `1.5px solid ${
                  isSectionCurrentlyPlaying(primarySection.id)
                    ? 'var(--accent-sam)'
                    : 'var(--border-subtle)'
                }`,
              }}
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className={`flex items-center gap-2 min-w-0 ${isEditMode ? 'w-full' : 'flex-1'}`}>
                  <span
                    className={`text-xs font-bold px-2.5 py-0.5 rounded-full shrink-0 ${scriptClass}`}
                    style={{
                      backgroundColor: 'var(--accent-sam-soft)',
                      color: 'var(--accent-sam)',
                    }}
                  >
                    {t.jumpTheme}
                  </span>
                  {isEditMode ? (
                    <input
                      type="text"
                      value={primarySection.title}
                      onChange={(e) =>
                        updateSectionById(primarySection.id, (s) => ({
                          ...s,
                          title: livePhoneticTransformOnSpace(e.target.value, script),
                        }))
                      }
                      className={`font-classic text-xl font-bold bg-transparent outline-none flex-1 min-w-0 w-full ${scriptClass}`}
                      style={{ color: 'var(--text-primary)' }}
                    />
                  ) : (
                    <h3
                      className={`font-classic text-xl font-bold ${scriptClass}`}
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {primarySection.title}
                    </h3>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-1.5 no-print">
                  {isEditMode && (
                    <>
                      <select
                        value={primarySection.layaMultiplier}
                        onChange={(e) =>
                          updateSectionById(primarySection.id, (s) => ({
                            ...s,
                            layaMultiplier: Number(e.target.value) as LayaSubdivision,
                          }))
                        }
                        className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold outline-none ${scriptClass}`}
                        style={{
                          backgroundColor: 'var(--bg-elevated)',
                          color: 'var(--text-primary)',
                          border: '1px solid var(--border-subtle)',
                        }}
                      >
                        {standardLayaSpecs.map((sp) => (
                          <option key={sp.id} value={sp.numerator}>
                            {sp.labels[script]}
                          </option>
                        ))}
                      </select>

                      <button
                        type="button"
                        onClick={() => handleMirrorBhariKhali(primarySection)}
                        className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold ${scriptClass}`}
                        style={{
                          backgroundColor: 'var(--bg-elevated)',
                          color: 'var(--text-secondary)',
                          border: '1px solid var(--border-subtle)',
                        }}
                      >
                        <FlipHorizontal className="w-3.5 h-3.5" />
                        <span>{t.mirrorBhariToKhali}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => openLineEditorFor(primarySection)}
                        className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold ${scriptClass}`}
                        style={{
                          backgroundColor: 'var(--bg-elevated)',
                          color: 'var(--text-secondary)',
                          border: '1px solid var(--border-subtle)',
                        }}
                      >
                        <Type className="w-3.5 h-3.5" />
                        <span>{t.lineEdit}</span>
                      </button>
                    </>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      if (isSectionCurrentlyPlaying(primarySection.id)) onStopPlayback();
                      else onPlaySection(primarySection);
                    }}
                    className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl text-xs font-bold text-white ${scriptClass}`}
                    style={{ backgroundColor: 'var(--accent-sam)' }}
                  >
                    {isSectionCurrentlyPlaying(primarySection.id) ? (
                      <>
                        <Square className="w-3 h-3 fill-current" />
                        <span>{t.stopPlayback}</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3 h-3 fill-current" />
                        <span>{t.playThisKayda}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {lineEditSectionId === primarySection.id && (
                <div
                  className="rounded-xl p-3 space-y-2 no-print"
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    border: '1px solid var(--border-strong)',
                  }}
                >
                  <textarea
                    rows={2}
                    value={lineDraft}
                    onChange={(e) =>
                      setLineDraft(livePhoneticTransformOnSpace(e.target.value, script))
                    }
                    className={`w-full rounded-lg p-2.5 text-sm outline-none ${scriptClass}`}
                    style={{
                      backgroundColor: 'var(--bg-surface)',
                      color: 'var(--text-primary)',
                    }}
                  />
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setLineEditSectionId(null)}
                      className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold ${scriptClass}`}
                      style={{
                        backgroundColor: 'var(--bg-surface)',
                        color: 'var(--text-secondary)',
                        border: '1px solid var(--border-subtle)',
                      }}
                    >
                      <X className="w-3.5 h-3.5" />
                      <span>{t.cancelBtn}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const parsed = parseBulkBolLine(lineDraft);
                        if (parsed.length > 0) {
                          updateSectionById(primarySection.id, (sec) => ({
                            ...sec,
                            cells: parsed,
                          }));
                        }
                        setLineEditSectionId(null);
                      }}
                      className={`px-4 py-1.5 rounded-lg text-xs font-bold text-white ${scriptClass}`}
                      style={{ backgroundColor: 'var(--accent-sam)' }}
                    >
                      ✓ {t.applyBolsBtn}
                    </button>
                  </div>
                </div>
              )}

              <TaalMatraGrid
                taal={taal}
                cells={primarySection.cells}
                script={script}
                editable={true}
                showVisualControls={true}
                selectedCellIdx={
                  isEditMode && selectedTarget.sectionId === primarySection.id
                    ? selectedTarget.cellIdx
                    : null
                }
                isSectionPlaying={isSectionCurrentlyPlaying(primarySection.id)}
                activePlaybackMatra={playbackState.currentMatra}
                activePlaybackSubBeat={playbackState.currentSubBeat}
                loopRange={playbackState.loopRange}
                onChangeLoopRange={onSetLoopRange}
                onSelectCell={(cellIdx) =>
                  setSelectedTarget({ sectionId: primarySection.id, cellIdx })
                }
                onUpdateCell={(cellIdx, newTokens) =>
                  updateSectionById(primarySection.id, (sec) => ({
                    ...sec,
                    cells: sec.cells.map((c, i) => (i === cellIdx ? newTokens : c)),
                  }))
                }
              />
            </section>
          )}

          {/* SECTION 2: PALTAS & PRASTAR (Form-Smart: Shown for Kayda/Peshkar/Rela/Laggi or when Paltas exist!) */}
          {(isPaltaForm || isEditMode) &&
            (viewMode === 'manuscript' || activeStep?.kind === 'palta') && (
            <section ref={paltasRef} className="space-y-4 scroll-mt-28">
              <div
                className="rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <div className="flex items-center gap-2">
                  <h3
                    className={`font-classic text-xl font-bold ${scriptClass}`}
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {t.paltasListHeading}
                  </h3>
                  <span
                    className={`text-xs font-bold px-2 py-0.5 rounded-full ${scriptClass}`}
                    style={{
                      backgroundColor: 'var(--accent-tali-soft)',
                      color: 'var(--accent-tali)',
                    }}
                  >
                    {formatNumberInScript(paltas.length, script)}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2 no-print">
                  <button
                    type="button"
                    onClick={handleSmartGeneratePaltas}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-white transition-transform active:scale-95 ${scriptClass}`}
                    style={{ backgroundColor: 'var(--accent-sam)' }}
                  >
                    <Wand2 className="w-3.5 h-3.5" />
                    <span>{t.smartGeneratePaltasBtn}</span>
                  </button>

                  <button
                    type="button"
                    onClick={addPalta}
                    className={`inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-bold ${scriptClass}`}
                    style={{
                      backgroundColor: 'var(--bg-elevated)',
                      color: 'var(--text-primary)',
                      border: '1px solid var(--border-subtle)',
                    }}
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>{t.addPaltaFromKayda}</span>
                  </button>
                </div>
              </div>

              {paltas.length === 0 ? (
                <div
                  className={`rounded-2xl p-6 text-center text-xs ${scriptClass}`}
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    color: 'var(--text-secondary)',
                    border: '1px dashed var(--border-strong)',
                  }}
                >
                  {t.noPaltasYet}
                </div>
              ) : (
                <div className="space-y-4">
                  {paltas.map((palta, pIdx) => {
                    if (viewMode === 'focused' && activeStep?.id !== palta.id) {
                      return null;
                    }
                    const playingThis = isSectionCurrentlyPlaying(palta.id);
                    return (
                      <div
                        key={palta.id}
                        className="rounded-2xl p-4 sm:p-5 space-y-3.5"
                        style={{
                          backgroundColor: 'var(--bg-surface)',
                          border: `1.5px solid ${
                            playingThis ||
                            (isEditMode && selectedTarget.sectionId === palta.id)
                              ? 'var(--accent-sam)'
                              : 'var(--border-subtle)'
                          }`,
                        }}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2 flex-1 min-w-[200px]">
                            <span
                              className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${scriptClass}`}
                              style={{
                                backgroundColor: 'var(--accent-tali-soft)',
                                color: 'var(--accent-tali)',
                              }}
                            >
                              #{formatNumberInScript(pIdx + 1, script)}
                            </span>
                            {isEditMode ? (
                              <input
                                type="text"
                                value={palta.title}
                                onChange={(e) =>
                                  updateSectionById(palta.id, (s) => ({
                                    ...s,
                                    title: livePhoneticTransformOnSpace(
                                      e.target.value,
                                      script
                                    ),
                                  }))
                                }
                                className={`font-classic text-lg font-bold bg-transparent outline-none flex-1 ${scriptClass}`}
                                style={{ color: 'var(--text-primary)' }}
                              />
                            ) : (
                              <h4
                                className={`font-classic text-lg font-bold ${scriptClass}`}
                                style={{ color: 'var(--text-primary)' }}
                              >
                                {palta.title}
                              </h4>
                            )}
                          </div>

                          <div className="flex flex-wrap items-center gap-1.5 no-print">
                            {isEditMode && (
                              <>
                                <select
                                  value={palta.layaMultiplier}
                                  onChange={(e) =>
                                    updateSectionById(palta.id, (s) => ({
                                      ...s,
                                      layaMultiplier: Number(
                                        e.target.value
                                      ) as LayaSubdivision,
                                    }))
                                  }
                                  className={`rounded-lg px-2 py-1 text-xs font-semibold outline-none ${scriptClass}`}
                                  style={{
                                    backgroundColor: 'var(--bg-elevated)',
                                    color: 'var(--text-primary)',
                                    border: '1px solid var(--border-subtle)',
                                  }}
                                >
                                  {standardLayaSpecs.map((sp) => (
                                    <option key={sp.id} value={sp.numerator}>
                                      {sp.labels[script]}
                                    </option>
                                  ))}
                                </select>

                                <button
                                  type="button"
                                  onClick={() => handleMirrorBhariKhali(palta)}
                                  className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-semibold ${scriptClass}`}
                                  style={{
                                    backgroundColor: 'var(--bg-elevated)',
                                    color: 'var(--text-secondary)',
                                  }}
                                  title={t.mirrorBhariToKhali}
                                >
                                  <FlipHorizontal className="w-3.5 h-3.5" />
                                </button>

                                <button
                                  type="button"
                                  onClick={() => {
                                    const copy: CompositionSection = {
                                      ...palta,
                                      id: `sec-palta-${Date.now()}`,
                                      title: `${palta.title} +`,
                                      cells: palta.cells.map((c) => [...c]),
                                    };
                                    const tIdx = activeComposition.sections.findIndex(
                                      (s) => s.role === 'tihai'
                                    );
                                    const nextSecs = [...activeComposition.sections];
                                    if (tIdx >= 0) nextSecs.splice(tIdx, 0, copy);
                                    else nextSecs.push(copy);
                                    onUpdateComposition({
                                      ...activeComposition,
                                      sections: nextSecs,
                                    });
                                  }}
                                  className="p-1.5 rounded-lg"
                                  style={{
                                    backgroundColor: 'var(--bg-elevated)',
                                    color: 'var(--text-secondary)',
                                  }}
                                  title="Duplicate Palta"
                                >
                                  <Copy className="w-3.5 h-3.5" />
                                </button>

                                <button
                                  type="button"
                                  onClick={() =>
                                    onUpdateComposition({
                                      ...activeComposition,
                                      sections: activeComposition.sections.filter(
                                        (s) => s.id !== palta.id
                                      ),
                                    })
                                  }
                                  className="p-1.5 rounded-lg"
                                  style={{
                                    backgroundColor: 'var(--bg-elevated)',
                                    color: 'var(--text-muted)',
                                  }}
                                  aria-label={`Delete ${palta.title || 'Palta'}`}
                                  title="Delete Palta"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </>
                            )}

                            <button
                              type="button"
                              onClick={() => {
                                if (playingThis) onStopPlayback();
                                else onPlaySection(palta);
                              }}
                              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold text-white ${scriptClass}`}
                              style={{ backgroundColor: 'var(--accent-sam)' }}
                            >
                              {playingThis ? (
                                <>
                                  <Square className="w-3 h-3 fill-current" />
                                  <span>{t.stopPlayback}</span>
                                </>
                              ) : (
                                <>
                                  <Play className="w-3 h-3 fill-current" />
                                  <span>{t.playThisPalta}</span>
                                </>
                              )}
                            </button>
                          </div>
                        </div>

                        <TaalMatraGrid
                          taal={taal}
                          cells={palta.cells}
                          script={script}
                          editable={true}
                          showVisualControls={false}
                          selectedCellIdx={
                            isEditMode && selectedTarget.sectionId === palta.id
                              ? selectedTarget.cellIdx
                              : null
                          }
                          isSectionPlaying={playingThis}
                          activePlaybackMatra={playbackState.currentMatra}
                          activePlaybackSubBeat={playbackState.currentSubBeat}
                          loopRange={playbackState.loopRange}
                          onChangeLoopRange={onSetLoopRange}
                          onSelectCell={(cellIdx) =>
                            setSelectedTarget({ sectionId: palta.id, cellIdx })
                          }
                          onUpdateCell={(cellIdx, newTokens) =>
                            updateSectionById(palta.id, (sec) => ({
                              ...sec,
                              cells: sec.cells.map((c, i) =>
                                i === cellIdx ? newTokens : c
                              ),
                            }))
                          }
                        />
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
          )}

          {/* SECTION 3: CLOSING TIHAI + INLINE PRESET / CALCULATOR DRAWER */}
          {(viewMode === 'manuscript' || activeStep?.kind === 'tihai') && (
          <section
            ref={tihaiRef}
            className="studio-card p-5 space-y-4 scroll-mt-28"
            style={{
              border: '1.5px solid var(--accent-tali)',
            }}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span
                  className={`text-[11px] font-bold uppercase tracking-wider ${scriptClass}`}
                  style={{ color: 'var(--accent-tali)' }}
                >
                  ★ {t.attachedTihaiHeading}
                </span>
                <h3
                  className={`font-classic text-xl font-bold ${scriptClass}`}
                  style={{ color: 'var(--text-primary)' }}
                >
                  {tihaiSection ? tihaiSection.title : t.jumpTihai}
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-2 no-print">
                <button
                  type="button"
                  onClick={() => setTihaiDrawerOpen((v) => !v)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold ${scriptClass}`}
                  style={{
                    backgroundColor: tihaiDrawerOpen
                      ? 'var(--accent-tali)'
                      : 'var(--bg-elevated)',
                    color: tihaiDrawerOpen ? '#fff' : 'var(--text-primary)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <Calculator className="w-3.5 h-3.5" />
                  <span>{t.changeTihaiBtn}</span>
                </button>

                {tihaiSection && (
                  <button
                    type="button"
                    onClick={() => {
                      if (isSectionCurrentlyPlaying(tihaiSection.id)) {
                        onStopPlayback();
                      } else {
                        onPlaySection(tihaiSection);
                      }
                    }}
                    className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl text-xs font-bold text-white ${scriptClass}`}
                    style={{ backgroundColor: 'var(--accent-sam)' }}
                  >
                    {isSectionCurrentlyPlaying(tihaiSection.id) ? (
                      <>
                        <Square className="w-3 h-3 fill-current" />
                        <span>{t.stopPlayback}</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3 h-3 fill-current" />
                        <span>{t.playTihai}</span>
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>

            {tihaiSection && (
              <TaalMatraGrid
                taal={taal}
                cells={tihaiSection.cells}
                script={script}
                editable={true}
                showVisualControls={false}
                selectedCellIdx={
                  isEditMode && selectedTarget.sectionId === tihaiSection.id
                    ? selectedTarget.cellIdx
                    : null
                }
                isSectionPlaying={isSectionCurrentlyPlaying(tihaiSection.id)}
                activePlaybackMatra={playbackState.currentMatra}
                activePlaybackSubBeat={playbackState.currentSubBeat}
                onSelectCell={(cellIdx) =>
                  setSelectedTarget({ sectionId: tihaiSection.id, cellIdx })
                }
                onUpdateCell={(cellIdx, newTokens) =>
                  updateSectionById(tihaiSection.id, (sec) => ({
                    ...sec,
                    cells: sec.cells.map((c, i) => (i === cellIdx ? newTokens : c)),
                  }))
                }
              />
            )}

            {/* Inline Tihai Preset & Mathematical Calculator Drawer */}
            {tihaiDrawerOpen && (
              <div
                className="rounded-xl p-4 space-y-4 mt-3 no-print"
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  border: '1px solid var(--border-strong)',
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <div
                    className="inline-flex rounded-xl p-1 gap-1"
                    style={{ backgroundColor: 'var(--bg-surface)' }}
                  >
                    <button
                      type="button"
                      onClick={() => setTihaiSubTab('presets')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold ${scriptClass}`}
                      style={{
                        backgroundColor:
                          tihaiSubTab === 'presets'
                            ? 'var(--accent-sam-soft)'
                            : 'transparent',
                        color:
                          tihaiSubTab === 'presets'
                            ? 'var(--accent-sam)'
                            : 'var(--text-secondary)',
                      }}
                    >
                      {t.composedTihaisTab}
                    </button>
                    <button
                      type="button"
                      onClick={() => setTihaiSubTab('calculator')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold ${scriptClass}`}
                      style={{
                        backgroundColor:
                          tihaiSubTab === 'calculator'
                            ? 'var(--accent-sam-soft)'
                            : 'transparent',
                        color:
                          tihaiSubTab === 'calculator'
                            ? 'var(--accent-sam)'
                            : 'var(--text-secondary)',
                      }}
                    >
                      {t.tihaiCalculatorTab}
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setTihaiDrawerOpen(false)}
                    aria-label={t.closeBtn}
                    title={t.closeBtn}
                    className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold ${scriptClass}`}
                    style={{
                      backgroundColor: 'var(--bg-surface)',
                      color: 'var(--text-secondary)',
                      border: '1px solid var(--border-subtle)',
                    }}
                  >
                    <X className="w-3.5 h-3.5" />
                    <span>{t.closeBtn}</span>
                  </button>
                </div>

                {tihaiSubTab === 'presets' ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {tihaiPresets.map((preset) => (
                      <div
                        key={preset.id}
                        className="rounded-xl p-3.5 space-y-2"
                        style={{
                          backgroundColor: 'var(--bg-surface)',
                          border: '1px solid var(--border-subtle)',
                        }}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <span
                              className={`inline-block text-[10px] font-bold px-2 py-0.5 rounded-full mb-1 ${scriptClass}`}
                              style={{
                                backgroundColor: 'var(--accent-tali-soft)',
                                color: 'var(--accent-tali)',
                              }}
                            >
                              {preset.kind === 'bedam'
                                ? t.bedamBadge
                                : preset.kind === 'chakradar'
                                  ? t.chakradarBadge
                                  : t.damdarBadge}
                            </span>
                            <div
                              className={`text-xs font-bold ${scriptClass}`}
                              style={{ color: 'var(--text-primary)' }}
                            >
                              {preset.names[script]}
                            </div>
                            <div
                              className={`text-[11px] mt-0.5 ${scriptClass}`}
                              style={{ color: 'var(--text-secondary)' }}
                            >
                              {preset.descriptions[script]}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 pt-1">
                          <button
                            type="button"
                            onClick={() =>
                              onAuditionCells(preset.cells, preset.names[script])
                            }
                            className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold ${scriptClass}`}
                            style={{
                              backgroundColor: 'var(--bg-elevated)',
                              color: 'var(--text-primary)',
                            }}
                          >
                            <Play className="w-3 h-3 fill-current" />
                            <span>{t.playTihai}</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => handleAttachTihaiPreset(preset)}
                            className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold text-white ${scriptClass}`}
                            style={{ backgroundColor: 'var(--accent-sam)' }}
                          >
                            <Check className="w-3 h-3" />
                            <span>{t.attachToCurrentKayda}</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <TihaiCalculatorView
                    initialTaalId={taal.id}
                    script={script}
                    hasActiveComposition={true}
                    onAuditionCells={(cells) =>
                      onAuditionCells(cells, 'Calculated Tihai')
                    }
                    onInsertIntoComposition={(sec) => attachTihaiSection(sec)}
                  />
                )}
              </div>
            )}
          </section>
          )}
        </div>
      </div>
    </div>
  );
};
