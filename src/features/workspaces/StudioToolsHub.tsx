import React, { useState } from 'react';
import {
  Activity,
  BookOpen,
  Calculator,
  Camera,
  Database,
  Download,
  Gauge,
  Upload,
} from 'lucide-react';
import { PitchName } from '../../audio/tanpuraDrone';
import { UI_STRINGS } from '../../core/i18n/i18n';
import { ScriptCode } from '../../core/scripts/bolDictionary';
import { TaalDefinition } from '../../core/taals/taals';
import { compositionRepo } from '../../db/repository';
import { CompositionSection, TablaComposition } from '../../db/schema';
import { RiyaazCoachAndDiaryModal } from '../coach/RiyaazCoachAndDiaryModal';
import { OcrImportView } from '../ocr-import/OcrImportModal';
import { FullBandishScoreModal } from '../score/FullBandishScoreModal';
import { TihaiCalculatorView } from '../tihai-calc/TihaiCalculatorView';
import { DayanTunerCard } from '../tuner/DayanTunerCard';

export type ToolsHubTab = 'tihai' | 'tuner' | 'ocr' | 'coach' | 'booklet' | 'backup';

interface StudioToolsHubProps {
  script: ScriptCode;
  selectedTaal: TaalDefinition;
  activeComposition: TablaComposition | null;
  allCompositions: TablaComposition[];
  bpm: number;
  pitch: PitchName;
  fineTuneCents: number;
  concertRefHz: 440 | 432;
  tanpuraOn: boolean;
  onSetPitch: (pitch: PitchName, fineTuneCents?: number) => void;
  onSetFineTuneCents: (cents: number) => void;
  onToggleTanpura: () => void;
  initialTab?: ToolsHubTab;
  initialCoachSubTab?: 'mic' | 'diary' | 'strokes';
  canUndo: boolean;
  canRedo: boolean;
  onUndo: () => void;
  onRedo: () => void;
  onUpdateComposition: (updated: TablaComposition) => void;
  onAuditionCells: (cells: string[][], taal: TaalDefinition, label: string) => void;
  onSaveImportedComposition: (comp: TablaComposition) => void;
  onInsertTihaiIntoActive: (sec: CompositionSection) => void;
  onLibraryRestored?: () => void;
  onNotify: (msg: string) => void;
}

export const StudioToolsHub: React.FC<StudioToolsHubProps> = ({
  script,
  selectedTaal,
  activeComposition,
  allCompositions,
  bpm,
  pitch,
  fineTuneCents,
  concertRefHz,
  tanpuraOn,
  onSetPitch,
  onSetFineTuneCents,
  onToggleTanpura,
  initialTab = 'tihai',
  initialCoachSubTab = 'mic',
  canUndo,
  canRedo,
  onUndo,
  onRedo,
  onUpdateComposition,
  onAuditionCells,
  onSaveImportedComposition,
  onInsertTihaiIntoActive,
  onLibraryRestored,
  onNotify,
}) => {
  const [tab, setTab] = useState<ToolsHubTab>(initialTab);
  const t = UI_STRINGS[script];
  const scriptClass =
    script === 'kn' ? 'script-kn' : script === 'hi' ? 'script-hi' : 'script-en';

  const handleExportLibrary = async () => {
    const json = await compositionRepo.exportLibraryJson();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `taal-lipi-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    onNotify(t.backupDownloadedToast);
  };

  const tabs: Array<{ id: ToolsHubTab; label: string; icon: React.ReactNode }> = [
    {
      id: 'tihai',
      label: t.toolTabTihai,
      icon: <Calculator className="w-3.5 h-3.5" />,
    },
    {
      id: 'tuner',
      label: t.toolTabTuner,
      icon: <Gauge className="w-3.5 h-3.5" />,
    },
    {
      id: 'ocr',
      label: t.toolTabOcr,
      icon: <Camera className="w-3.5 h-3.5" />,
    },
    {
      id: 'coach',
      label: t.toolTabCoach,
      icon: <Activity className="w-3.5 h-3.5" />,
    },
    {
      id: 'booklet',
      label: t.toolTabBooklet,
      icon: <BookOpen className="w-3.5 h-3.5" />,
    },
    {
      id: 'backup',
      label: t.toolTabBackup,
      icon: <Database className="w-3.5 h-3.5" />,
    },
  ];

  return (
    <div className="pb-28 lg:grid lg:grid-cols-[248px_minmax(0,1fr)] lg:gap-6 lg:items-start space-y-5 lg:space-y-0">
      <h2 className="sr-only">{t.ws3NavShort}</h2>
      {/* Clean Vertical Sidebar on Desktop (matching Stitch Tools Hub) / Horizontal Scroll Strip on Mobile */}
      <aside
        className="rounded-2xl p-2.5 lg:p-3 no-print lg:sticky lg:top-20"
        style={{
          backgroundColor: 'var(--bg-elevated)',
          border: '1px solid var(--border-subtle)',
        }}
      >
        <div
          className={`hidden lg:block px-2.5 pb-2 text-[10.5px] font-bold uppercase tracking-[0.08em] ${scriptClass}`}
          style={{ color: 'var(--text-muted)' }}
        >
          {script === 'kn'
            ? 'ಸ್ಟುಡಿಯೋ ಉಪಕರಣಗಳು'
            : script === 'hi'
              ? 'स्टूडियो उपकरण'
              : 'Studio Utilities'}
        </div>
        <div className="flex lg:flex-col items-stretch gap-1 overflow-x-auto no-scrollbar pb-0.5 lg:pb-0">
          {tabs.map((item) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`inline-flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all whitespace-nowrap shrink-0 text-left ${scriptClass} ${
                  active ? 'studio-pill-active' : 'hover:opacity-80'
                }`}
                style={{
                  color: active ? 'var(--accent-sam)' : 'var(--text-secondary)',
                }}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </aside>

      <div className="min-w-0 space-y-5">

      {/* Tool 1: Tihai, 3x3 Chakradar & Kamaali Calculator */}
      {tab === 'tihai' && (
        <TihaiCalculatorView
          initialTaalId={selectedTaal.id}
          script={script}
          hasActiveComposition={Boolean(activeComposition)}
          activeCompositionTaalId={activeComposition?.taalId}
          onAuditionCells={(cells, taalObj) =>
            onAuditionCells(cells, taalObj, 'Calculated Tihai')
          }
          onInsertIntoComposition={(sec) => {
            onInsertTihaiIntoActive(sec);
          }}
        />
      )}

      {/* Tool 1b: Live Dayan Hammer-Tuning Meter */}
      {tab === 'tuner' && (
        <DayanTunerCard
          script={script}
          pitch={pitch}
          fineTuneCents={fineTuneCents}
          concertRefHz={concertRefHz}
          tanpuraOn={tanpuraOn}
          onSetPitch={onSetPitch}
          onSetFineTuneCents={onSetFineTuneCents}
          onToggleTanpura={onToggleTanpura}
          onNotify={onNotify}
        />
      )}

      {/* Tool 2: Kannada Handwritten Diary Photo OCR */}
      {tab === 'ocr' && (
        <OcrImportView
          script={script}
          onSaveComposition={(comp) => {
            onSaveImportedComposition(comp);
          }}
        />
      )}

      {/* Tool 3: Live Mic Laya Coach, Riyaaz Streak Diary & Custom .wav Tabla Strokes */}
      {tab === 'coach' && (
        <RiyaazCoachAndDiaryModal
          script={script}
          activeTitle={activeComposition?.title ?? selectedTaal.name}
          activeTaalId={selectedTaal.id}
          bpm={bpm}
          initialTab={initialCoachSubTab}
        />
      )}

      {/* Tool 4: Full Bandish Score & Student PDF Booklet Exporter */}
      {tab === 'booklet' && (activeComposition ?? allCompositions[0]) && (
        <FullBandishScoreModal
          activeComposition={(activeComposition ?? allCompositions[0])!}
          allCompositions={allCompositions}
          script={script}
          canUndo={canUndo}
          canRedo={canRedo}
          onUndo={onUndo}
          onRedo={onRedo}
          onReorderSections={onUpdateComposition}
        />
      )}

      {/* Tool 5: Studio JSON Backup & Restore */}
      {tab === 'backup' && (
        <div
          className="rounded-2xl p-6 space-y-4"
          style={{
            backgroundColor: 'var(--bg-surface)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          <h3
            className={`font-classic text-2xl font-bold ${scriptClass}`}
            style={{ color: 'var(--text-primary)' }}
          >
            {t.toolTabBackup}
          </h3>
          <p
            className={`text-sm ${scriptClass}`}
            style={{ color: 'var(--text-secondary)' }}
          >
            {t.backupDesc}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => void handleExportLibrary()}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold text-white ${scriptClass}`}
              style={{ backgroundColor: 'var(--accent-sam)' }}
            >
              <Download className="w-4 h-4" />
              <span>{t.backupDownloadBtn}</span>
            </button>

            <label
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold cursor-pointer ${scriptClass}`}
              style={{
                backgroundColor: 'var(--bg-elevated)',
                color: 'var(--text-primary)',
                border: '1px solid var(--border-strong)',
              }}
            >
              <Upload className="w-4 h-4" />
              <span>{t.backupRestoreBtn}</span>
              <input
                type="file"
                accept="application/json"
                className="hidden"
                onChange={async (e) => {
                  const input = e.target;
                  const f = input.files?.[0];
                  if (!f) return;
                  try {
                    const count = await compositionRepo.importLibraryJson(await f.text());
                    onLibraryRestored?.();
                    onNotify(`✓ ${count}`);
                  } catch (err) {
                    const msg =
                      err instanceof Error ? err.message : 'Invalid backup JSON file.';
                    onNotify(`⚠ ${msg}`);
                  } finally {
                    input.value = '';
                  }
                }}
              />
            </label>
          </div>
        </div>
      )}
      </div>
    </div>
  );
};
