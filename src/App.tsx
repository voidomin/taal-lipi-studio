import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import {
  ArrowRight,
  BookOpen,
  Clock,
  Compass,
  Disc3,
  Download,
  HelpCircle,
  Languages,
  Mic,
  Moon,
  RotateCcw,
  RotateCw,
  Sun,
  Wrench,
} from 'lucide-react';
import { PlaybackState, riyaazEngine } from './audio/riyaazEngine';
import { renderStudioAudioToWav } from './audio/wavExporter';
import { useCompositionHistory } from './core/history/useUndoRedo';
import { FORM_TYPE_LABELS, UI_STRINGS } from './core/i18n/i18n';
import { ScriptCode } from './core/scripts/bolDictionary';
import { SCRIPT_LABELS } from './core/scripts/transliterate';
import {
  decodeCompositionFromShareParam,
  encodeCompositionToShareUrl,
} from './core/share/bandishShareUrl';
import {
  ComposedKaydaPreset,
  getPrakarLayaMeta,
  THEKA_ENDINGS,
  THEKA_PRAKARS,
  ThekaEnding,
  ThekaPrakar,
} from './core/taals/prakarsAndRepertoire';
import { DailyRiyaazRoutine } from './core/riyaaz/dailyRoutines';
import { GuideModalTab, StudioGuideModal } from './features/help/StudioGuideModal';
import {
  getAllTaals,
  getTaalNameInScript,
  TAAL_BY_ID,
  TAALS,
  TaalDefinition,
} from './core/taals/taals';
import {
  compositionRepo,
  db,
  DeletedCompositionEntry,
  ensureSeeded,
} from './db/repository';
import {
  CompositionSection,
  TablaComposition,
  TablaCompositionType,
} from './db/schema';
import { RiyaazBottomBar } from './features/riyaaz-bar/RiyaazBottomBar';
import { BaithakStageOverlay } from './features/stage/BaithakStageOverlay';
import { StudioToolsHub, ToolsHubTab } from './features/workspaces/StudioToolsHub';
import { TaalRiyaazRoom } from './features/workspaces/TaalRiyaazRoom';
import { UnifiedBandishStudio } from './features/workspaces/UnifiedBandishStudio';
import { VocalRiyaazStage } from './features/workspaces/VocalRiyaazStage';

type StudioWorkspace = 'taal_room' | 'bandish_studio' | 'tools_hub';
type StudioRole = 'tabla' | 'vocal';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export const App: React.FC = () => {
  const [script, setScript] = useState<ScriptCode>(() => {
    const saved = localStorage.getItem('taal_lipi_script');
    return saved === 'kn' || saved === 'hi' || saved === 'en' ? saved : 'en';
  });

  const [darkMode, setDarkMode] = useState<boolean>(() => {
    return localStorage.getItem('taal_lipi_theme') === 'dark';
  });

  const [role, setRole] = useState<StudioRole>(() => {
    const saved = localStorage.getItem('taal_lipi_role');
    return saved === 'vocal' ? 'vocal' : 'tabla';
  });

  const [workspace, setWorkspace] = useState<StudioWorkspace>('taal_room');
  const [installPrompt, setInstallPrompt] = useState<BeforeInstallPromptEvent | null>(
    null
  );
  const [toolsTab, setToolsTab] = useState<ToolsHubTab>('tihai');
  const [coachSubTab, setCoachSubTab] = useState<'mic' | 'diary' | 'strokes'>('mic');
  const [stageModeOpen, setStageModeOpen] = useState<boolean>(false);
  const [guideModalTab, setGuideModalTab] = useState<GuideModalTab | null>(null);
  const [activeRoutine, setActiveRoutine] = useState<{
    routine: DailyRiyaazRoutine;
    stepIdx: number;
    secLeft: number;
  } | null>(null);

  const [selectedTaalId, setSelectedTaalId] = useState<string>('teentaal');
  const [activeCompId, setActiveCompId] = useState<string | null>(null);
  const [playingSectionId, setPlayingSectionId] = useState<string | null>(null);
  const [statusToast, setStatusToast] = useState<string | null>(null);
  const [deletedCompositions, setDeletedCompositions] = useState<DeletedCompositionEntry[]>(
    () => compositionRepo.getDeletedCompositions()
  );
  const [undoDeleteBanner, setUndoDeleteBanner] =
    useState<DeletedCompositionEntry | null>(null);

  const [playbackState, setPlaybackState] = useState<PlaybackState>(() =>
    riyaazEngine.getPlaybackStateSnapshot()
  );

  const t = UI_STRINGS[script];
  const scriptClass =
    script === 'kn' ? 'script-kn' : script === 'hi' ? 'script-hi' : 'script-en';

  const toastTimerRef = useRef<number | null>(null);

  // Android hardware / gesture Back-button bridge (called by MainActivity.java)
  useEffect(() => {
    const win = window as Window & { __taalLipiHandleBack?: () => boolean };
    win.__taalLipiHandleBack = () => {
      if (stageModeOpen) {
        setStageModeOpen(false);
        return true;
      }
      if (guideModalTab !== null) {
        setGuideModalTab(null);
        return true;
      }
      if (workspace !== 'taal_room') {
        setWorkspace('taal_room');
        return true;
      }
      return false;
    };
    return () => {
      delete win.__taalLipiHandleBack;
    };
  }, [stageModeOpen, guideModalTab, workspace]);

  const showToast = useCallback((msg: string) => {
    setStatusToast(msg);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setStatusToast(null);
      toastTimerRef.current = null;
    }, 3200);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const handleLibraryRestored = useCallback(() => {
    const savedScript = localStorage.getItem('taal_lipi_script');
    if (savedScript === 'en' || savedScript === 'kn' || savedScript === 'hi') {
      setScript(savedScript);
    }
    const savedTheme = localStorage.getItem('taal_lipi_theme');
    if (savedTheme === 'dark' || savedTheme === 'light') {
      setDarkMode(savedTheme === 'dark');
    }
    const savedRole = localStorage.getItem('taal_lipi_role');
    if (savedRole === 'vocal' || savedRole === 'tabla') {
      setRole(savedRole);
    }
    try {
      const rawEndings = localStorage.getItem('taal_lipi_endings_v1');
      if (rawEndings) {
        setSelectedEndingByTaal(JSON.parse(rawEndings) as Record<string, string>);
      }
    } catch {
      // Ignore corrupt endings map
    }
    setDeletedCompositions(compositionRepo.getDeletedCompositions());
    riyaazEngine.reloadSavedPrefs();
  }, []);

  const persistComp = useCallback((comp: TablaComposition) => {
    void compositionRepo.save(comp);
  }, []);

  const history = useCompositionHistory(persistComp);

  // Seed default library & import any ?bandish=... share link on startup
  useEffect(() => {
    void (async () => {
      await ensureSeeded();
      const params = new URLSearchParams(window.location.search);
      const sharedParam = params.get('bandish');
      if (sharedParam) {
        const decoded = decodeCompositionFromShareParam(sharedParam);
        if (decoded) {
          await compositionRepo.save(decoded);
          setSelectedTaalId(decoded.taalId);
          setActiveCompId(decoded.id);
          setWorkspace('bandish_studio');
          showToast(`✓ Imported: ${decoded.title}`);
        }
        params.delete('bandish');
        const nextSearch = params.toString();
        window.history.replaceState(
          {},
          '',
          `${window.location.pathname}${nextSearch ? `?${nextSearch}` : ''}`
        );
      }
    })();
  }, [showToast]);

  useEffect(() => {
    return riyaazEngine.subscribe(setPlaybackState);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    localStorage.setItem('taal_lipi_theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem('taal_lipi_script', script);
  }, [script]);

  useEffect(() => {
    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(e as BeforeInstallPromptEvent);
    };
    const onAppInstalled = () => {
      setInstallPrompt(null);
      showToast('✓ Taal Lipi installed for offline Android / Desktop use');
    };
    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    window.addEventListener('appinstalled', onAppInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstall);
      window.removeEventListener('appinstalled', onAppInstalled);
    };
  }, [showToast]);

  const handleInstallApp = async () => {
    if (!installPrompt) return;
    await installPrompt.prompt();
    const choice = await installPrompt.userChoice;
    if (choice.outcome === 'accepted') {
      setInstallPrompt(null);
    }
  };

  const handleSelectRole = useCallback(
    (nextRole: StudioRole) => {
      setRole(nextRole);
      localStorage.setItem('taal_lipi_role', nextRole);
      if (nextRole === 'vocal') {
        riyaazEngine.setLehraTimbre('off');
        riyaazEngine.setTablaEnabled(true);
        if (workspace === 'bandish_studio') {
          setWorkspace('taal_room');
        }
        showToast('Vocalist Mode — Lehra muted, Swara Pitch Monitor ready');
      } else {
        showToast('Tabla Player Mode — Full Bandish & Gharana Studio');
      }
    },
    [workspace, showToast]
  );

  const customTaals = useLiveQuery(() => db.customTaals.toArray(), []);
  const customPrakars = useLiveQuery(() => db.customPrakars.toArray(), []) ?? [];
  const customEndings = useLiveQuery(() => db.customEndings.toArray(), []) ?? [];
  const [selectedEndingByTaal, setSelectedEndingByTaal] = useState<Record<string, string>>(() => {
    try {
      const raw = localStorage.getItem('taal_lipi_endings_v1');
      return raw ? (JSON.parse(raw) as Record<string, string>) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('taal_lipi_endings_v1', JSON.stringify(selectedEndingByTaal));
    } catch {
      // Ignore storage quota errors
    }
  }, [selectedEndingByTaal]);
  const allTaals = useMemo(() => getAllTaals(customTaals ?? []), [customTaals]);

  const selectedTaal: TaalDefinition =
    TAAL_BY_ID[selectedTaalId] ??
    allTaals.find((x) => x.id === selectedTaalId) ??
    TAALS[0];

  const activeDefaultEnding: ThekaEnding | undefined = useMemo(() => {
    const forTaal = [
      ...customEndings.filter((e) => e.taalId === selectedTaal.id),
      ...THEKA_ENDINGS.filter((e) => e.taalId === selectedTaal.id),
    ];
    const selId = selectedEndingByTaal[selectedTaal.id];
    return forTaal.find((e) => e.id === selId) ?? forTaal[0];
  }, [customEndings, selectedTaal.id, selectedEndingByTaal]);

  const handleSelectPrakarLaya = useCallback(
    (prakar: ThekaPrakar | null) => {
      if (!prakar) {
        riyaazEngine.setLayaLock(null);
        return;
      }
      const meta = getPrakarLayaMeta(prakar, selectedTaal);
      if (meta.lockLayaRange) {
        const bandLabel =
          meta.layaBand === 'vilambit' ? t.layaVilambit : t.layaLockedBadge;
        riyaazEngine.setLayaLock(
          {
            min: meta.bpmRange.min,
            max: meta.bpmRange.max,
            label: bandLabel,
          },
          meta.bpmRange.recommended
        );
      } else {
        riyaazEngine.setLayaLock(null, meta.bpmRange.recommended);
      }
    },
    [selectedTaal, t.layaVilambit, t.layaLockedBadge]
  );

  const handleUnlockLaya = useCallback(() => {
    riyaazEngine.setLayaLock(null);
    showToast(`✓ ${t.unlockLayaBtn}`);
  }, [showToast, t.unlockLayaBtn]);

  const handleRequestEndWithTihai = useCallback(
    (ending: ThekaEnding, keepTanpura = role === 'vocal') => {
      if (!playbackState.isPlaying) {
        showToast('Start playback first, then tap End w/ Tihai → Sam');
        return;
      }
      riyaazEngine.requestEndWithTihai(
        ending.cells,
        ending.names[script],
        keepTanpura
      );
      showToast(`⏳ ${ending.names[script]} → Sam`);
    },
    [playbackState.isPlaying, role, script, showToast]
  );

  const applyRoutineStep = useCallback(
    (routine: DailyRiyaazRoutine, stepIdx: number) => {
      const step = routine.steps[stepIdx];
      if (!step) return;
      const targetTaal = TAAL_BY_ID[step.taalId] ?? TAALS[0];
      setSelectedTaalId(targetTaal.id);
      riyaazEngine.setLayaLock(null);
      riyaazEngine.setBpm(step.bpm);

      if (step.mode === 'shruti_only') {
        riyaazEngine.stop();
        if (!riyaazEngine.getPlaybackStateSnapshot().tanpuraOn) {
          riyaazEngine.toggleTanpura();
        }
        if (role !== 'vocal') handleSelectRole('vocal');
      } else {
        riyaazEngine.applyRiyaazPreset(step.mode, targetTaal);
        const prakar = step.prakarId
          ? THEKA_PRAKARS.find((p) => p.id === step.prakarId)
          : null;
        riyaazEngine.playTaalNow(
          targetTaal,
          prakar?.cells ?? null,
          step.titles[script]
        );
      }

      setActiveRoutine({
        routine,
        stepIdx,
        secLeft: step.durationSec,
      });
    },
    [role, handleSelectRole, script]
  );

  const handleStartRoutine = useCallback(
    (routine: DailyRiyaazRoutine) => {
      if (routine.targetRole === 'vocal' && role !== 'vocal') {
        handleSelectRole('vocal');
      } else if (routine.targetRole === 'tabla' && role !== 'tabla') {
        handleSelectRole('tabla');
      }
      setWorkspace('taal_room');
      applyRoutineStep(routine, 0);
      showToast(`▶ ${routine.names[script]}`);
    },
    [role, handleSelectRole, applyRoutineStep, script, showToast]
  );

  const handlePlaySwaraRef = useCallback(
    (tok: string, dur?: number, oct?: -1 | 0 | 1) => {
      riyaazEngine.playReferenceSwara(tok, dur, oct);
    },
    []
  );

  const handleStopRoutine = useCallback(
    (completed = false) => {
      if (activeRoutine) {
        const practicedSec = activeRoutine.routine.steps
          .slice(0, activeRoutine.stepIdx + 1)
          .reduce((acc, s, idx) => {
            if (idx < activeRoutine.stepIdx) return acc + s.durationSec;
            return acc + Math.max(0, s.durationSec - activeRoutine.secLeft);
          }, 0);
        // Avoid double-logging when riyaazEngine.stop() already logs active playback >= 6s
        if (practicedSec >= 15 && !riyaazEngine.getPlaybackStateSnapshot().isPlaying) {
          void compositionRepo.logRiyaazSession({
            taalId: selectedTaal.id,
            compositionTitle: activeRoutine.routine.names[script],
            durationSec: practicedSec,
            avartansPlayed: playbackState.avartanCount,
            maxBpm: playbackState.bpm,
          });
        }
      }
      setActiveRoutine(null);
      riyaazEngine.stop();
      if (completed) {
        showToast(t.finishRoutineToast);
      }
    },
    [activeRoutine, selectedTaal.id, script, playbackState.avartanCount, playbackState.bpm, showToast, t.finishRoutineToast]
  );

  useEffect(() => {
    if (!activeRoutine) return;
    const id = window.setInterval(() => {
      setActiveRoutine((cur) => {
        if (!cur) return null;
        if (cur.secLeft > 0) {
          return { ...cur, secLeft: cur.secLeft - 1 };
        }
        return cur;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [activeRoutine?.routine.id, activeRoutine?.stepIdx]);

  useEffect(() => {
    if (!activeRoutine || activeRoutine.secLeft > 0) return;
    const nextIdx = activeRoutine.stepIdx + 1;
    if (nextIdx < activeRoutine.routine.steps.length) {
      applyRoutineStep(activeRoutine.routine, nextIdx);
    } else {
      handleStopRoutine(true);
    }
  }, [activeRoutine, applyRoutineStep, handleStopRoutine]);

  const handleQueuePrakarOnNextSam = useCallback(
    (cells: string[][], label: string, prakar: ThekaPrakar) => {
      const meta = getPrakarLayaMeta(prakar, selectedTaal);
      const lock = meta.lockLayaRange
        ? {
            min: meta.bpmRange.min,
            max: meta.bpmRange.max,
            label: meta.layaBand === 'vilambit' ? t.layaVilambit : t.layaLockedBadge,
          }
        : null;
      riyaazEngine.queuePrakarOnNextSam(
        cells,
        label,
        lock,
        meta.bpmRange.recommended
      );
      showToast(`⏳ ${t.switchNextSamLabel}: ${label}`);
    },
    [selectedTaal, t.layaVilambit, t.layaLockedBadge, t.switchNextSamLabel, showToast]
  );

  // Automatic Screen Wake Lock while playing Tabla or Tanpura Shruti Box
  useEffect(() => {
    const active = playbackState.isPlaying || playbackState.tanpuraOn;
    if (!active) return;
    let sentinel: WakeLockSentinel | null = null;
    let cancelled = false;
    const acquire = async () => {
      try {
        if ('wakeLock' in navigator && !cancelled) {
          sentinel = await navigator.wakeLock.request('screen');
        }
      } catch {
        // Ignore on unsupported browsers / battery-saver denial
      }
    };
    const onVisibility = () => {
      if (document.visibilityState === 'visible' && !cancelled) {
        void acquire();
      }
    };
    void acquire();
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      cancelled = true;
      document.removeEventListener('visibilitychange', onVisibility);
      if (sentinel) {
        void sentinel.release().catch(() => {});
      }
    };
  }, [playbackState.isPlaying, playbackState.tanpuraOn]);

  useEffect(() => {
    riyaazEngine.configureTaal(selectedTaal, null);
  }, [selectedTaal]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [workspace, role]);

  useEffect(() => {
    if (workspace === 'bandish_studio') {
      riyaazEngine.setLayaLock(null);
    } else {
      riyaazEngine.setSectionSpeedScale(1);
    }
  }, [workspace]);

  const allCompositions = useLiveQuery(
    () => db.compositions.orderBy('updatedAt').reverse().toArray(),
    []
  );

  const compositionsInTaal = useMemo(() => {
    if (!allCompositions) return [];
    return allCompositions.filter((c) => c.taalId === selectedTaal.id);
  }, [allCompositions, selectedTaal.id]);

  const activeComposition: TablaComposition | null = useMemo(() => {
    if (!allCompositions || allCompositions.length === 0) return null;
    if (activeCompId) {
      const match = allCompositions.find((c) => c.id === activeCompId);
      if (match) return match;
    }
    const beginnerStarter = [...compositionsInTaal]
      .filter((c) => c.syllabusLevel === 'foundation')
      .sort((a, b) => a.defaultBpm - b.defaultBpm)[0];
    return beginnerStarter ?? compositionsInTaal[0] ?? allCompositions[0];
  }, [allCompositions, compositionsInTaal, activeCompId]);

  const activeCompTaal: TaalDefinition = useMemo(() => {
    if (activeComposition) {
      return (
        TAAL_BY_ID[activeComposition.taalId] ??
        allTaals.find((x) => x.id === activeComposition.taalId) ??
        selectedTaal
      );
    }
    return selectedTaal;
  }, [activeComposition, allTaals, selectedTaal]);

  const missingBuiltInCount = useMemo(() => {
    if (!allCompositions) return 0;
    return compositionRepo.getMissingSeedCompositions(
      allCompositions.map((c) => c.id)
    ).length;
  }, [allCompositions]);

  const handleDeleteComposition = useCallback(async (id: string) => {
    const deleted = await compositionRepo.remove(id);
    setDeletedCompositions(compositionRepo.getDeletedCompositions());
    if (deleted) {
      setUndoDeleteBanner(deleted);
    }
  }, []);

  const handleRestoreDeletedComposition = useCallback(
    async (id: string) => {
      const restored = await compositionRepo.restoreDeletedComposition(id);
      setDeletedCompositions(compositionRepo.getDeletedCompositions());
      if (restored) {
        setUndoDeleteBanner((cur) =>
          cur?.composition.id === id ? null : cur
        );
        setSelectedTaalId(restored.taalId);
        setActiveCompId(restored.id);
        showToast(
          script === 'kn'
            ? `✓ ಮರಳಿ ಪಡೆಯಲಾಗಿದೆ: ${restored.title}`
            : script === 'hi'
              ? `✓ पुनर्स्थापित: ${restored.title}`
              : `✓ Restored: ${restored.title}`
        );
      }
    },
    [script, showToast]
  );

  const handleRestoreMissingBuiltIns = useCallback(async () => {
    const restored = await compositionRepo.restoreMissingBuiltIns();
    setDeletedCompositions(compositionRepo.getDeletedCompositions());
    if (restored.length > 0) {
      setSelectedTaalId(restored[0].taalId);
      setActiveCompId(restored[0].id);
      showToast(
        script === 'kn'
          ? `✓ ${restored.length} ಮೂಲ ಕಾಯ್ದಾ/ರಚನೆಗಳನ್ನು ಮರಳಿ ಪಡೆಯಲಾಗಿದೆ`
          : script === 'hi'
            ? `✓ ${restored.length} मूल कायदे/रचनाएँ पुनर्स्थापित की गईं`
            : `✓ Restored ${restored.length} built-in composition(s)`
      );
    }
  }, [script, showToast]);

  const handleClearDeletedTrash = useCallback(() => {
    compositionRepo.clearDeletedTrash();
    setDeletedCompositions([]);
    setUndoDeleteBanner(null);
  }, []);

  useEffect(() => {
    if (!undoDeleteBanner) return;
    const timer = window.setTimeout(() => setUndoDeleteBanner(null), 9000);
    return () => window.clearTimeout(timer);
  }, [undoDeleteBanner]);

  const handleUpdateCompositionWithHistory = useCallback(
    (updated: TablaComposition) => {
      if (activeComposition) {
        history.recordAndSave(activeComposition, updated);
      } else {
        void compositionRepo.save(updated);
      }
    },
    [activeComposition, history]
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const targetEl = e.target as HTMLElement | null;
      const tag = targetEl?.tagName;
      const isTyping =
        tag === 'INPUT' ||
        tag === 'TEXTAREA' ||
        tag === 'SELECT' ||
        Boolean(targetEl?.isContentEditable);
      const isInteractive = tag === 'BUTTON' || tag === 'A';

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z' && !isTyping) {
        e.preventDefault();
        if (e.shiftKey) {
          history.redo(activeComposition);
        } else {
          history.undo(activeComposition);
        }
        return;
      }

      if (e.altKey && e.key === '1') {
        e.preventDefault();
        setScript('en');
      } else if (e.altKey && e.key === '2') {
        e.preventDefault();
        setScript('kn');
      } else if (e.altKey && e.key === '3') {
        e.preventDefault();
        setScript('hi');
      } else if (
        e.key.toLowerCase() === 'f' &&
        !isTyping &&
        !e.metaKey &&
        !e.ctrlKey &&
        !e.altKey
      ) {
        e.preventDefault();
        setStageModeOpen((v) => !v);
      } else if (e.code === 'Space' && !isTyping && !isInteractive) {
        e.preventDefault();
        riyaazEngine.togglePlay();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeComposition, history]);

  const ensureCompositionForSelectedTaal = async (): Promise<TablaComposition> => {
    const inSelected = allCompositions?.find((c) => c.taalId === selectedTaal.id);
    if (inSelected) {
      setActiveCompId(inSelected.id);
      return inSelected;
    }
    return handleCreateNewComposition('kayda');
  };

  const handleOpenBandishStudio = async () => {
    await ensureCompositionForSelectedTaal();
    setWorkspace('bandish_studio');
  };

  const handleCreateNewComposition = async (
    formType: TablaCompositionType = 'kayda'
  ): Promise<TablaComposition> => {
    const now = Date.now();
    const formName = FORM_TYPE_LABELS[formType]?.[script] ?? formType;
    const title = `${getTaalNameInScript(selectedTaal, script)} ${formName}`;
    const isBodyOnly =
      formType === 'tukda' ||
      formType === 'chakradar' ||
      formType === 'paran' ||
      formType === 'uthan' ||
      formType === 'gat';

    const fresh: TablaComposition = {
      id: `comp-${now}`,
      instrument: 'tabla',
      title,
      type: formType,
      taalId: selectedTaal.id,
      gharana: 'Delhi',
      defaultBpm: 92,
      tags: [formType],
      notes: '',
      isFavorite: false,
      createdAt: now,
      updatedAt: now,
      sections: [
        {
          id: `sec-${now}-main`,
          role: isBodyOnly ? 'body' : 'kayda',
          title: isBodyOnly ? formName : t.kaydaThemeTitle,
          layaMultiplier: 2,
          cells: selectedTaal.theka.map((c) => [...c]),
        },
      ],
    };
    await compositionRepo.save(fresh);
    setActiveCompId(fresh.id);
    return fresh;
  };

  const handleLoadPresetKayda = async (preset: ComposedKaydaPreset) => {
    const now = Date.now();
    const loaded: TablaComposition = {
      id: `comp-preset-${now}`,
      instrument: 'tabla',
      title: preset.titles[script],
      type: preset.type,
      taalId: preset.taalId,
      gharana: preset.gharana,
      defaultBpm: preset.defaultBpm,
      tags: ['preset', preset.type],
      notes: preset.descriptions[script],
      isFavorite: true,
      createdAt: now,
      updatedAt: now,
      sections: [
        { ...preset.kaydaSection, id: `sec-${now}-k` },
        ...preset.paltas.map((p, i) => ({ ...p, id: `sec-${now}-p${i}` })),
        { ...preset.tihaiSection, id: `sec-${now}-t` },
      ],
    };
    await compositionRepo.save(loaded);
    setSelectedTaalId(preset.taalId);
    setActiveCompId(loaded.id);
    riyaazEngine.setBpm(preset.defaultBpm);
    showToast(`✓ ${preset.titles[script]}`);
  };

  const handleDownloadWav = async (
    kind: 'lehra_backing' | 'bandish_solo',
    overridePrakarCells?: string[][],
    overrideEnding?: ThekaEnding
  ) => {
    const targetTaal =
      kind === 'bandish_solo' ? activeCompTaal : selectedTaal;
    showToast('Rendering studio .WAV...');
    try {
      const { blob, filename } = await renderStudioAudioToWav({
        kind,
        taal: targetTaal,
        state: playbackState,
        avartans: 4,
        composition: activeComposition,
        prakarCells: overridePrakarCells,
        endingCells: overrideEnding?.cells,
        includeTabla:
          kind === 'bandish_solo' || Boolean(overridePrakarCells || overrideEnding),
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      a.click();
      URL.revokeObjectURL(url);
      showToast(`✓ ${filename}`);
    } catch {
      showToast('Could not render .WAV');
    }
  };

  const handleShareActiveBandish = async () => {
    if (!activeComposition) return;
    const url = encodeCompositionToShareUrl(activeComposition);
    try {
      await navigator.clipboard.writeText(url);
      showToast(t.shareLinkCopiedToast);
    } catch {
      window.prompt('Copy shareable Bandish link:', url);
    }
  };

  const stageCells: string[][] = useMemo(() => {
    if (playbackState.activeSectionId && activeComposition) {
      const sec = activeComposition.sections.find(
        (s) => s.id === playbackState.activeSectionId
      );
      if (sec) return sec.cells;
    }
    return selectedTaal.theka;
  }, [playbackState.activeSectionId, activeComposition, selectedTaal.theka]);

  const workspaceNavItems: Array<{
    id: StudioWorkspace;
    label: string;
    shortLabel: string;
    icon: React.ReactNode;
  }> =
    role === 'vocal'
      ? [
          {
            id: 'taal_room',
            label: t.vocalNav1,
            shortLabel: t.vocalNav1Short,
            icon: <Mic className="w-3.5 h-3.5 shrink-0" />,
          },
          {
            id: 'tools_hub',
            label: t.vocalNav2,
            shortLabel: t.vocalNav2Short,
            icon: <Disc3 className="w-3.5 h-3.5 shrink-0" />,
          },
        ]
      : [
          {
            id: 'taal_room',
            label: t.ws1Nav,
            shortLabel: t.ws1NavShort,
            icon: <Compass className="w-3.5 h-3.5 shrink-0" />,
          },
          {
            id: 'bandish_studio',
            label: t.ws2Nav,
            shortLabel: t.ws2NavShort,
            icon: <BookOpen className="w-3.5 h-3.5 shrink-0" />,
          },
          {
            id: 'tools_hub',
            label: t.ws3Nav,
            shortLabel: t.ws3NavShort,
            icon: <Wrench className="w-3.5 h-3.5 shrink-0" />,
          },
        ];

  const activeBarTaal =
    workspace === 'bandish_studio' ? activeCompTaal : selectedTaal;

  return (
    <div
      className="min-h-screen flex flex-col"
      onPointerDown={() => riyaazEngine.warmupSamples()}
    >
      {guideModalTab && (
        <StudioGuideModal
          script={script}
          initialTab={guideModalTab}
          onStartRoutine={handleStartRoutine}
          onClose={() => setGuideModalTab(null)}
        />
      )}

      {/* Full-Screen Baithak Stage Overlay (4–6 Feet Distance View) */}
      {stageModeOpen && (
        <BaithakStageOverlay
          taal={activeBarTaal}
          activeCells={stageCells}
          script={script}
          state={playbackState}
          onTogglePlay={() => riyaazEngine.togglePlay()}
          onSetBpm={(b) => riyaazEngine.setBpm(b)}
          onToggleTanpura={() => riyaazEngine.toggleTanpura()}
          onTriggerDefaultEnding={
            activeDefaultEnding
              ? () => handleRequestEndWithTihai(activeDefaultEnding, role === 'vocal')
              : undefined
          }
          onCancelEnding={() => riyaazEngine.cancelEndWithTihai()}
          onStrumSwarmandal={() => riyaazEngine.strumSwarmandalNow()}
          onClose={() => setStageModeOpen(false)}
        />
      )}

      {/* Deterministic Responsive Top Studio Header (1 row on xl+, clean 2-tier on mobile/tablet/1024px) */}
      <header
        className="sticky top-0 z-30 backdrop-blur-md px-3 sm:px-6 py-2 no-print"
        style={{
          backgroundColor: 'color-mix(in srgb, var(--bg-canvas) 95%, transparent)',
          borderBottom: '1px solid var(--border-subtle)',
          paddingTop: 'calc(0.5rem + env(safe-area-inset-top, 0px))',
          paddingLeft: 'max(0.75rem, env(safe-area-inset-left, 0px))',
          paddingRight: 'max(0.75rem, env(safe-area-inset-right, 0px))',
        }}
      >
        <div className="max-w-[1440px] mx-auto space-y-2 xl:space-y-0 xl:flex xl:items-center xl:justify-between xl:gap-4">
          {/* Row 1 (Mobile/Tablet) / Left+Right (Desktop Wrapper) */}
          <div className="flex flex-wrap items-center justify-between gap-1.5 sm:gap-2">
            {/* Brand Identity + Symbol + Role Switcher (Tabla | Vocal) */}
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <img
                src="/favicon.svg"
                alt="Taal Lipi"
                className="w-6 h-6 sm:w-8 sm:h-8 rounded-lg shadow-xs shrink-0"
              />
              <h1
                className={`font-classic text-lg sm:text-2xl font-bold leading-none ${scriptClass}`}
                style={{ color: 'var(--text-primary)' }}
              >
                {t.appTitle}
              </h1>
              <div
                className="inline-flex items-center rounded-xl p-0.5 gap-0.5"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  border: '1px solid var(--border-strong)',
                }}
                role="group"
                aria-label="Practice Role Mode"
              >
                <button
                  type="button"
                  onClick={() => handleSelectRole('tabla')}
                  className={`px-1.5 sm:px-2 py-0.5 rounded-lg text-[10px] sm:text-[11px] font-extrabold transition-all ${scriptClass}`}
                  style={{
                    backgroundColor:
                      role === 'tabla' ? 'var(--accent-sam)' : 'transparent',
                    color: role === 'tabla' ? '#fff' : 'var(--text-secondary)',
                  }}
                >
                  {t.roleTabla}
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectRole('vocal')}
                  className={`px-1.5 sm:px-2 py-0.5 rounded-lg text-[10px] sm:text-[11px] font-extrabold transition-all ${scriptClass}`}
                  style={{
                    backgroundColor:
                      role === 'vocal' ? 'var(--accent-sam)' : 'transparent',
                    color: role === 'vocal' ? '#fff' : 'var(--text-secondary)',
                  }}
                >
                  {t.roleVocal}
                </button>
              </div>
            </div>

            {/* Mobile/Tablet/1024px Right Controls (Hidden on xl+ because rendered at far right on xl+) */}
            <div className="flex xl:hidden items-center gap-1">
              <div
                className="inline-flex items-center rounded-xl p-0.5 gap-0.5"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  border: '1px solid var(--border-strong)',
                }}
              >
                {(['en', 'kn', 'hi'] as ScriptCode[]).map((code) => {
                  const active = script === code;
                  const fCls =
                    code === 'kn'
                      ? 'script-kn'
                      : code === 'hi'
                        ? 'script-hi'
                        : 'script-en';
                  const shortLabel = code === 'en' ? 'EN' : code === 'kn' ? 'ಕ' : 'हिं';
                  return (
                    <button
                      key={code}
                      type="button"
                      onClick={() => setScript(code)}
                      className={`px-1.5 sm:px-2 py-1 rounded-lg text-[10.5px] sm:text-[11px] font-bold transition-all ${fCls}`}
                      style={{
                        backgroundColor: active ? 'var(--accent-sam)' : 'transparent',
                        color: active ? '#fff' : 'var(--text-secondary)',
                      }}
                    >
                      <span className="sm:hidden">{shortLabel}</span>
                      <span className="hidden sm:inline">{SCRIPT_LABELS[code].native}</span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => setGuideModalTab('workflows')}
                className="p-1.5 rounded-xl"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  color: 'var(--accent-tali)',
                  border: '1px solid var(--border-subtle)',
                }}
                aria-label={t.quickGuideBtn}
                title={t.quickGuideBtn}
              >
                <HelpCircle className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => setDarkMode((d) => !d)}
                className="p-1.5 rounded-xl"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  color: 'var(--text-secondary)',
                  border: '1px solid var(--border-subtle)',
                }}
                aria-label="Toggle Light / Dark Theme"
                title="Toggle Light / Dark Theme"
              >
                {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Center: 3 Unified Workspaces Switcher (Full-width 3-col grid on mobile/tablet/1024px, pill bar on xl+) */}
          <nav
            className={`${
              role === 'vocal' ? 'grid grid-cols-2' : 'grid grid-cols-3'
            } xl:inline-flex items-center rounded-xl p-1 gap-1`}
            style={{
              backgroundColor: 'var(--bg-surface)',
              border: '1px solid var(--border-strong)',
            }}
          >
            {workspaceNavItems.map((item) => {
              const active = workspace === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    if (item.id === 'bandish_studio') {
                      void handleOpenBandishStudio();
                    } else if (role === 'vocal' && item.id === 'tools_hub') {
                      setToolsTab('coach');
                      setCoachSubTab('diary');
                      setWorkspace('tools_hub');
                    } else {
                      setWorkspace(item.id);
                    }
                  }}
                  className={`inline-flex items-center justify-center gap-1.5 px-2 sm:px-3.5 py-1.5 rounded-lg text-[11px] sm:text-xs font-bold transition-all truncate ${scriptClass}`}
                  style={{
                    backgroundColor: active ? 'var(--accent-sam)' : 'transparent',
                    color: active ? '#fff' : 'var(--text-secondary)',
                  }}
                >
                  {item.icon}
                  <span className="sm:hidden truncate">{item.shortLabel}</span>
                  <span className="hidden sm:inline truncate">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Desktop Right Controls (xl+) */}
          <div className="hidden xl:flex items-center gap-1.5 shrink-0">
            {workspace === 'bandish_studio' && activeComposition && (
              <>
                <button
                  type="button"
                  disabled={!history.canUndo(activeComposition.id)}
                  onClick={() => history.undo(activeComposition)}
                  className="p-1.5 rounded-lg disabled:opacity-35"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    color: 'var(--text-secondary)',
                    border: '1px solid var(--border-subtle)',
                  }}
                  aria-label={t.undoBtn}
                  title={`${t.undoBtn} (Cmd+Z)`}
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  disabled={!history.canRedo(activeComposition.id)}
                  onClick={() => history.redo(activeComposition)}
                  className="p-1.5 rounded-lg disabled:opacity-35"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    color: 'var(--text-secondary)',
                    border: '1px solid var(--border-subtle)',
                  }}
                  aria-label={t.redoBtn}
                  title={`${t.redoBtn} (Cmd+Shift+Z)`}
                >
                  <RotateCw className="w-3.5 h-3.5" />
                </button>
              </>
            )}

            <div
              className="inline-flex items-center rounded-xl p-0.5 gap-0.5"
              style={{
                backgroundColor: 'var(--bg-surface)',
                border: '1.5px solid var(--border-strong)',
              }}
            >
              <Languages
                className="w-3.5 h-3.5 mx-1.5"
                style={{ color: 'var(--accent-sam)' }}
              />
              {(['en', 'kn', 'hi'] as ScriptCode[]).map((code) => {
                const active = script === code;
                const fCls =
                  code === 'kn'
                    ? 'script-kn'
                    : code === 'hi'
                      ? 'script-hi'
                      : 'script-en';
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setScript(code)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${fCls}`}
                    style={{
                      backgroundColor: active ? 'var(--accent-sam)' : 'transparent',
                      color: active ? '#fff' : 'var(--text-secondary)',
                    }}
                  >
                    {SCRIPT_LABELS[code].native}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setGuideModalTab('workflows')}
              className="p-1.5 rounded-xl"
              style={{
                backgroundColor: 'var(--bg-surface)',
                color: 'var(--accent-tali)',
                border: '1px solid var(--border-subtle)',
              }}
              aria-label={t.quickGuideBtn}
              title={t.quickGuideBtn}
            >
              <HelpCircle className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setDarkMode((d) => !d)}
              className="p-1.5 rounded-xl"
              style={{
                backgroundColor: 'var(--bg-surface)',
                color: 'var(--text-secondary)',
                border: '1px solid var(--border-subtle)',
              }}
              aria-label="Toggle Light / Dark Theme"
              title="Toggle Light / Dark Theme"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {installPrompt && (
              <button
                type="button"
                onClick={() => void handleInstallApp()}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-[11px] font-bold text-white shadow-xs"
                style={{ backgroundColor: 'var(--accent-sam)' }}
                title="Install Taal Lipi for Offline Practice"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Install</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {statusToast && (
        <div
          className={`fixed bottom-16 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-xl text-xs font-bold shadow-lg pointer-events-none ${scriptClass}`}
          style={{
            backgroundColor: 'var(--text-primary)',
            color: 'var(--bg-canvas)',
          }}
        >
          {statusToast}
        </div>
      )}

      {undoDeleteBanner && (
        <div
          className={`fixed bottom-28 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-bold shadow-xl ${scriptClass}`}
          style={{
            backgroundColor: 'var(--text-primary)',
            color: 'var(--bg-canvas)',
          }}
        >
          <span className="truncate max-w-[230px] sm:max-w-[360px]">
            {script === 'kn'
              ? `ಅಳಿಸಲಾಗಿದೆ: ${undoDeleteBanner.composition.title}`
              : script === 'hi'
                ? `हटाया गया: ${undoDeleteBanner.composition.title}`
                : `Deleted: ${undoDeleteBanner.composition.title}`}
          </span>
          <button
            type="button"
            onClick={() =>
              void handleRestoreDeletedComposition(
                undoDeleteBanner.composition.id
              )
            }
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg font-extrabold shrink-0"
            style={{
              backgroundColor: 'var(--accent-sam)',
              color: '#ffffff',
            }}
          >
            <RotateCcw className="w-3 h-3" />
            <span>
              {script === 'kn'
                ? 'ಮರಳಿ ಪಡೆಯಿರಿ'
                : script === 'hi'
                  ? 'वापस लाएँ'
                  : 'Undo'}
            </span>
          </button>
        </div>
      )}

      {/* Main Studio Content */}
      <main className="flex-1 max-w-[1440px] w-full mx-auto px-3 sm:px-6 pt-4 sm:pt-5">
        {activeRoutine && (() => {
          const curStep = activeRoutine.routine.steps[activeRoutine.stepIdx];
          const mm = String(Math.floor(activeRoutine.secLeft / 60)).padStart(2, '0');
          const ss = String(activeRoutine.secLeft % 60).padStart(2, '0');
          const hasNext = activeRoutine.stepIdx + 1 < activeRoutine.routine.steps.length;
          return (
            <div
              className="mb-4 rounded-2xl p-3 sm:p-4 flex flex-wrap items-center justify-between gap-3 shadow-xs no-print"
              style={{
                backgroundColor: 'var(--accent-sam-soft)',
                border: '1.5px solid var(--accent-sam)',
              }}
            >
              <div className="space-y-0.5 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-extrabold text-white"
                    style={{ backgroundColor: 'var(--accent-sam)' }}
                  >
                    <Clock className="w-3 h-3" />
                    Step {activeRoutine.stepIdx + 1}/{activeRoutine.routine.steps.length} · {mm}:{ss}
                  </span>
                  <span className={`text-xs font-extrabold ${scriptClass}`} style={{ color: 'var(--accent-sam)' }}>
                    {activeRoutine.routine.names[script]}
                  </span>
                </div>
                <div className={`text-sm font-bold ${scriptClass}`} style={{ color: 'var(--text-primary)' }}>
                  {curStep?.titles[script]}
                </div>
                <p className={`text-[11px] ${scriptClass}`} style={{ color: 'var(--text-secondary)' }}>
                  {curStep?.tip[script]}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {hasNext && (
                  <button
                    type="button"
                    onClick={() => applyRoutineStep(activeRoutine.routine, activeRoutine.stepIdx + 1)}
                    className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold text-white ${scriptClass}`}
                    style={{ backgroundColor: 'var(--accent-tali)' }}
                  >
                    <span>{t.nextStepBtn}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => handleStopRoutine(false)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold ${scriptClass}`}
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    color: 'var(--text-primary)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  {t.stopRoutineBtn}
                </button>
              </div>
            </div>
          );
        })()}

        {workspace === 'taal_room' && role === 'vocal' && (
          <VocalRiyaazStage
            allTaals={allTaals}
            selectedTaal={selectedTaal}
            script={script}
            playbackState={playbackState}
            onSelectTaal={(newTaal) => {
              riyaazEngine.stop();
              riyaazEngine.setLayaLock(null);
              riyaazEngine.setLoopRange(null);
              setSelectedTaalId(newTaal.id);
              const firstInTaal = allCompositions?.find((c) => c.taalId === newTaal.id);
              if (firstInTaal) setActiveCompId(firstInTaal.id);
            }}
            onPlayTaalCells={(taalObj, cells, label) => {
              riyaazEngine.playTaalNow(taalObj, cells, label);
            }}
            onUpdateTaalCellsLive={(cells, label) => {
              riyaazEngine.updateThekaCellsLive(cells, label);
            }}
            onSetAutoPrakarCycleEvery={(cycles) => {
              riyaazEngine.setAutoPrakarCycleEvery(cycles);
            }}
            onStopPlayback={() => riyaazEngine.stop()}
            onSetPitch={(p, cents) => riyaazEngine.setPitch(p, cents)}
            onSetFineTuneCents={(c) => riyaazEngine.setFineTuneCents(c)}
            onToggleTanpura={() => riyaazEngine.toggleTanpura()}
            onToggleSurpeti={() => riyaazEngine.toggleSurpeti()}
            onSetTanpuraTuning={(tn) => riyaazEngine.setTanpuraTuning(tn)}
            onSetTanpuraSpeed={(sp) => riyaazEngine.setTanpuraSpeed(sp)}
            onSetDualTanpura={(d) => riyaazEngine.setDualTanpuraEnabled(d)}
            onSetLehraRaga={(r) => riyaazEngine.setLehraRaga(r)}
            onSetSwarmandalMode={(m) => riyaazEngine.setSwarmandalMode(m)}
            onStrumSwarmandal={() => riyaazEngine.strumSwarmandalNow()}
            onSetManjeera={(en) => riyaazEngine.setManjeeraEnabled(en)}
            customPrakars={customPrakars}
            customEndings={customEndings}
            onSelectPrakarLaya={handleSelectPrakarLaya}
            onUnlockLaya={handleUnlockLaya}
            selectedEndingId={activeDefaultEnding?.id}
            onSelectEndingId={(eid) =>
              setSelectedEndingByTaal((prev) => ({ ...prev, [selectedTaal.id]: eid }))
            }
            onRequestEndWithTihai={(ed, keepTanpura) =>
              handleRequestEndWithTihai(ed, keepTanpura)
            }
            onCancelEnding={() => riyaazEngine.cancelEndWithTihai()}
            onQueuePrakarOnNextSam={handleQueuePrakarOnNextSam}
            onCancelQueuedPrakar={() => riyaazEngine.cancelQueuedPrakar()}
            onSetConcertRefHz={(hz) => {
              riyaazEngine.setConcertRefHz(hz);
              showToast(`Concert Tuning: A4 = ${hz} Hz`);
            }}
            onPlaySwaraRef={handlePlaySwaraRef}
            onOpenDailyRoutines={() => setGuideModalTab('routines')}
          />
        )}

        {workspace === 'taal_room' && role === 'tabla' && (
          <TaalRiyaazRoom
            allTaals={allTaals}
            selectedTaal={selectedTaal}
            script={script}
            playbackState={playbackState}
            onSelectTaal={(newTaal) => {
              riyaazEngine.stop();
              riyaazEngine.setLayaLock(null);
              riyaazEngine.setLoopRange(null);
              setSelectedTaalId(newTaal.id);
              const firstInTaal = allCompositions?.find((c) => c.taalId === newTaal.id);
              if (firstInTaal) setActiveCompId(firstInTaal.id);
            }}
            onSaveCustomTaal={(ct) => void compositionRepo.saveCustomTaal(ct)}
            onDeleteCustomTaal={(id) => {
              void compositionRepo.deleteCustomTaal(id);
              if (selectedTaalId === id) setSelectedTaalId('teentaal');
            }}
            onPlayTaalCells={(taalObj, cells, label) => {
              riyaazEngine.playTaalNow(taalObj, cells, label);
            }}
            onUpdateTaalCellsLive={(cells, label) => {
              riyaazEngine.updateThekaCellsLive(cells, label);
            }}
            onSetAutoPrakarCycleEvery={(cycles) => {
              riyaazEngine.setAutoPrakarCycleEvery(cycles);
            }}
            onStrumSwarmandal={() => riyaazEngine.strumSwarmandalNow()}
            onPlayLehraOnly={(taalObj) => {
              riyaazEngine.playLehraOnlyNow(
                taalObj,
                `${getTaalNameInScript(taalObj, script)} · ${t.layerLehra}`
              );
            }}
            onToggleTabla={() => riyaazEngine.toggleTablaEnabled()}
            onToggleLehra={() => riyaazEngine.toggleLehraEnabled()}
            onToggleTanpura={() => riyaazEngine.toggleTanpura()}
            onToggleClaps={() => riyaazEngine.toggleClapsEnabled()}
            onTogglePadhant={() => riyaazEngine.togglePadhantEnabled()}
            onApplyPreset={(pr) => riyaazEngine.applyRiyaazPreset(pr, selectedTaal)}
            onExportLehraWav={() => void handleDownloadWav('lehra_backing')}
            onStopPlayback={() => riyaazEngine.stop()}
            onSetLoopRange={(r) => riyaazEngine.setLoopRange(r)}
            onSetLehraTimbre={(timbre) => riyaazEngine.setLehraTimbre(timbre)}
            onSetLehraRaga={(raga) => riyaazEngine.setLehraRaga(raga)}
            onOpenBandishStudio={() => void handleOpenBandishStudio()}
            customPrakars={customPrakars}
            customEndings={customEndings}
            onSaveCustomPrakar={(pr) => {
              void compositionRepo.saveCustomPrakar(pr);
              showToast(`✓ Saved custom form: ${pr.names[script]}`);
            }}
            onDeleteCustomPrakar={(id) => void compositionRepo.deleteCustomPrakar(id)}
            onSaveCustomEnding={(ed) => {
              void compositionRepo.saveCustomEnding(ed);
              showToast(`✓ Saved custom ending: ${ed.names[script]}`);
            }}
            onDeleteCustomEnding={(id) => void compositionRepo.deleteCustomEnding(id)}
            onSelectPrakarLaya={handleSelectPrakarLaya}
            onUnlockLaya={handleUnlockLaya}
            selectedEndingId={activeDefaultEnding?.id}
            onSelectEndingId={(eid) =>
              setSelectedEndingByTaal((prev) => ({ ...prev, [selectedTaal.id]: eid }))
            }
            onRequestEndWithTihai={(ed) => handleRequestEndWithTihai(ed, false)}
            onCancelEnding={() => riyaazEngine.cancelEndWithTihai()}
            onQueuePrakarOnNextSam={handleQueuePrakarOnNextSam}
            onCancelQueuedPrakar={() => riyaazEngine.cancelQueuedPrakar()}
            onTriggerMukhda={() => {
              if (!riyaazEngine.triggerMukhdaPickup()) {
                showToast('Start Taal playback first to trigger Mukhda → Sam');
              } else {
                showToast('✨ Mukhda pickup queued → Sam');
              }
            }}
            onTriggerAutoTihai={() => {
              if (!riyaazEngine.triggerAutoTihaiFill(true)) {
                showToast('Start Taal playback first to trigger Auto-Tihai');
              } else {
                showToast('🥁 Auto-Tihai queued → Sam');
              }
            }}
            onCancelFill={() => riyaazEngine.cancelQueuedFill()}
            onOpenDailyRoutines={() => setGuideModalTab('routines')}
            onExportWavWithEnding={(cells, ed) =>
              void handleDownloadWav('lehra_backing', cells, ed)
            }
            onAuditionEnding={(ed) =>
              riyaazEngine.playSectionNow(
                selectedTaal,
                ed.cells,
                ed.id,
                `${ed.names[script]} (Sam Ending)`
              )
            }
          />
        )}

        {workspace === 'bandish_studio' && activeComposition && (
          <UnifiedBandishStudio
            taal={activeCompTaal}
            script={script}
            allCompositions={allCompositions ?? [activeComposition]}
            activeComposition={activeComposition}
            playbackState={playbackState}
            playingSectionId={playingSectionId}
            onSelectComposition={(comp) => {
              riyaazEngine.stop();
              setSelectedTaalId(comp.taalId);
              setActiveCompId(comp.id);
            }}
            onCreateNewComposition={(formType) =>
              void handleCreateNewComposition(formType)
            }
            onLoadPresetKayda={(preset) => void handleLoadPresetKayda(preset)}
            onDeleteComposition={(id) => void handleDeleteComposition(id)}
            deletedCompositions={deletedCompositions}
            missingBuiltInCount={missingBuiltInCount}
            onRestoreDeletedComposition={(id) =>
              void handleRestoreDeletedComposition(id)
            }
            onRestoreMissingBuiltIns={() => void handleRestoreMissingBuiltIns()}
            onClearDeletedTrash={handleClearDeletedTrash}
            onUpdateComposition={handleUpdateCompositionWithHistory}
            onPlaySection={(sec: CompositionSection) => {
              setPlayingSectionId(sec.id);
              riyaazEngine.playSectionNow(
                activeCompTaal,
                sec.cells,
                sec.id,
                sec.title,
                activeComposition.id
              );
            }}
            onAuditionCells={(cells, label) => {
              riyaazEngine.playSectionNow(
                activeCompTaal,
                cells,
                null,
                label,
                activeComposition.id
              );
            }}
            onPlayFullSolo={() =>
              riyaazEngine.playFullSoloSequence(activeCompTaal, activeComposition)
            }
            onPlaySetlist={(comps) =>
              riyaazEngine.playConcertSetlist(
                activeCompTaal,
                comps.map((c) => ({
                  taal: TAAL_BY_ID[c.taalId] ?? activeCompTaal,
                  comp: c,
                })),
                true
              )
            }
            onPlayBaseTaal={() => {
              if (!playbackState.tablaEnabled && !playbackState.padhantEnabled) {
                riyaazEngine.setTablaEnabled(true);
              }
              riyaazEngine.playTaalNow(
                activeCompTaal,
                null,
                getTaalNameInScript(activeCompTaal, script)
              );
            }}
            onPlayLehraOnly={() =>
              riyaazEngine.playLehraOnlyNow(
                activeCompTaal,
                `${getTaalNameInScript(activeCompTaal, script)} · ${t.layerLehra}`
              )
            }
            onExportSoloWav={() => void handleDownloadWav('bandish_solo')}
            onShareBandish={() => void handleShareActiveBandish()}
            onStopPlayback={() => riyaazEngine.stop()}
            onSetLoopRange={(r) => riyaazEngine.setLoopRange(r)}
            onSetSectionSpeedScale={(scale) =>
              riyaazEngine.setSectionSpeedScale(scale)
            }
            canUndo={history.canUndo(activeComposition.id)}
            canRedo={history.canRedo(activeComposition.id)}
            onUndo={() => history.undo(activeComposition)}
            onRedo={() => history.redo(activeComposition)}
          />
        )}

        {workspace === 'tools_hub' && (
          <StudioToolsHub
            key={`${toolsTab}-${coachSubTab}`}
            script={script}
            selectedTaal={selectedTaal}
            activeComposition={activeComposition}
            allCompositions={allCompositions ?? []}
            bpm={playbackState.bpm}
            pitch={playbackState.pitch}
            fineTuneCents={playbackState.fineTuneCents}
            concertRefHz={playbackState.concertRefHz}
            tanpuraOn={playbackState.tanpuraOn}
            onSetPitch={(p, cents) => riyaazEngine.setPitch(p, cents)}
            onSetFineTuneCents={(c) => riyaazEngine.setFineTuneCents(c)}
            onToggleTanpura={() => riyaazEngine.toggleTanpura()}
            initialTab={toolsTab}
            initialCoachSubTab={coachSubTab}
            canUndo={activeComposition ? history.canUndo(activeComposition.id) : false}
            canRedo={activeComposition ? history.canRedo(activeComposition.id) : false}
            onUndo={() => history.undo(activeComposition)}
            onRedo={() => history.redo(activeComposition)}
            onUpdateComposition={handleUpdateCompositionWithHistory}
            onAuditionCells={(cells, taalObj, label) => {
              riyaazEngine.playSectionNow(
                taalObj,
                cells,
                null,
                label,
                activeComposition?.id
              );
            }}
            onSaveImportedComposition={async (comp) => {
              await compositionRepo.save(comp);
              setSelectedTaalId(comp.taalId);
              setActiveCompId(comp.id);
              setWorkspace('bandish_studio');
              showToast(`✓ ${comp.title}`);
            }}
            onInsertTihaiIntoActive={(sec) => {
              if (!activeComposition) return;
              const withoutOld = activeComposition.sections.filter(
                (s) => s.role !== 'tihai'
              );
              handleUpdateCompositionWithHistory({
                ...activeComposition,
                sections: [...withoutOld, sec],
              });
              setWorkspace('bandish_studio');
              showToast(`✓ ${sec.title}`);
            }}
            onLibraryRestored={handleLibraryRestored}
            onNotify={showToast}
          />
        )}
      </main>

      {/* Adaptive Responsive Transport & 5-Layer Isolation Console */}
      <RiyaazBottomBar
        taal={activeBarTaal}
        script={script}
        state={playbackState}
        onPlayBaseTaal={() => {
          riyaazEngine.playTaalNow(
            activeBarTaal,
            null,
            getTaalNameInScript(activeBarTaal, script)
          );
        }}
        onPlayLehraOnly={() => {
          riyaazEngine.playLehraOnlyNow(
            activeBarTaal,
            `${getTaalNameInScript(activeBarTaal, script)} · ${t.layerLehra}`
          );
        }}
        onStopPlayback={() => riyaazEngine.stop()}
        onSetBpm={(bpm) => riyaazEngine.setBpm(bpm)}
        onSetCountIn={(en) => riyaazEngine.setCountInEnabled(en)}
        onToggleTabla={() => riyaazEngine.toggleTablaEnabled()}
        onToggleLehra={() => riyaazEngine.toggleLehraEnabled()}
        onToggleTanpura={() => riyaazEngine.toggleTanpura()}
        onToggleClaps={() => riyaazEngine.toggleClapsEnabled()}
        onTogglePadhant={() => riyaazEngine.togglePadhantEnabled()}
        onApplyPreset={(pr) => riyaazEngine.applyRiyaazPreset(pr, activeBarTaal)}
        onSetPadhantVoice={(v) => riyaazEngine.setPadhantVoice(v)}
        onSetLehra={(timbre) => riyaazEngine.setLehraTimbre(timbre)}
        onSetLehraRaga={(raga) => riyaazEngine.setLehraRaga(raga)}
        onSetPitch={(pitch, cents) => riyaazEngine.setPitch(pitch, cents)}
        onSetFineTuneCents={(cents) => riyaazEngine.setFineTuneCents(cents)}
        onSetTanpuraTuning={(tuning) => riyaazEngine.setTanpuraTuning(tuning)}
        onSetTanpuraSpeed={(speed) => riyaazEngine.setTanpuraSpeed(speed)}
        onSetDualTanpura={(dual) => riyaazEngine.setDualTanpuraEnabled(dual)}
        onSetSwarmandalMode={(mode) => riyaazEngine.setSwarmandalMode(mode)}
        onSetSwarmandalVolume={(vol) => riyaazEngine.setSwarmandalVolume(vol)}
        onStrumSwarmandal={() => riyaazEngine.strumSwarmandalNow()}
        onSetManjeera={(en) => riyaazEngine.setManjeeraEnabled(en)}
        onNotify={showToast}
        onSetDayanVolume={(v) => riyaazEngine.setDayanVolume(v)}
        onSetBayanVolume={(v) => riyaazEngine.setBayanVolume(v)}
        onSetLehraVolume={(v) => riyaazEngine.setLehraVolume(v)}
        onSetTanpuraVolume={(vol) => riyaazEngine.setTanpuraVolume(vol)}
        onSetClapsVolume={(vol) => riyaazEngine.setClapsVolume(vol)}
        onSetPadhantVolume={(vol) => riyaazEngine.setPadhantVolume(vol)}
        onSetRoomReverb={(on) => riyaazEngine.setRoomReverb(on)}
        onUpdateSpeedTrainer={(patch) => riyaazEngine.updateSpeedTrainer(patch)}
        onUpdateGapTrainer={(patch) => riyaazEngine.updateGapTrainer(patch)}
        onToggleBell={() =>
          riyaazEngine.setMetronomeBell(!playbackState.metronomeBell)
        }
        onOpenStageMode={() => setStageModeOpen(true)}
        onOpenMicCoach={() => {
          setToolsTab('coach');
          setCoachSubTab('mic');
          setWorkspace('tools_hub');
        }}
        onOpenCustomStrokes={() => {
          setToolsTab('coach');
          setCoachSubTab('strokes');
          setWorkspace('tools_hub');
        }}
        onUnlockLaya={handleUnlockLaya}
        onTriggerDefaultEnding={
          activeDefaultEnding
            ? () => handleRequestEndWithTihai(activeDefaultEnding, role === 'vocal')
            : undefined
        }
        onCancelEnding={() => riyaazEngine.cancelEndWithTihai()}
        onSetConcertRefHz={(hz) => {
          riyaazEngine.setConcertRefHz(hz);
          showToast(`Concert Tuning: A4 = ${hz} Hz`);
        }}
        onSetAudioProfile={(prof) => {
          riyaazEngine.setAudioProfile(prof);
          showToast(
            prof === 'dry_earphones'
              ? '✓ Dry Earphones Profile (Binaural IEM Crossfeed ON)'
              : prof === 'phone_speaker'
                ? '✓ Phone Speaker Profile (Balanced Bayan)'
                : '✓ Acoustic Room Profile'
          );
        }}
        onSetAcousticSpace={(space) => {
          riyaazEngine.setAcousticSpace(space);
          showToast(
            space === 'practice_room'
              ? '✓ Acoustic Space: Intimate Practice Room'
              : space === 'darbar_hall'
                ? '✓ Acoustic Space: Darbar Concert Hall'
                : '✓ Acoustic Space: Classic Baithak Hall'
          );
        }}
        onSetBinauralCrossfeed={(en) => {
          riyaazEngine.setBinauralCrossfeed(en);
          showToast(en ? '✓ Binaural IEM Crossfeed ON' : 'Binaural IEM Crossfeed OFF');
        }}
        onSetHumanizeAmount={(amt) => riyaazEngine.setHumanizeAmount(amt)}
        onToggleSurpeti={() => riyaazEngine.toggleSurpeti()}
        onSetSurpetiVolume={(vol) => riyaazEngine.setSurpetiVolume(vol)}
        onSetHapticSam={(en) => {
          riyaazEngine.setHapticSamEnabled(en);
          showToast(en ? `✓ ${t.hapticSamLabel} ON` : `${t.hapticSamLabel} OFF`);
        }}
      />
    </div>
  );
};

export default App;
