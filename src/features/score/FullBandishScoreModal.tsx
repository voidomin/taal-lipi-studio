import React, { useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  BookOpen,
  FileText,
  Printer,
  RotateCcw,
  RotateCw,
  X,
} from 'lucide-react';
import {
  FORM_TYPE_LABELS,
  formatNumberInScript,
  GHARANA_LABELS,
  UI_STRINGS,
} from '../../core/i18n/i18n';
import { ScriptCode } from '../../core/scripts/bolDictionary';
import { renderBol } from '../../core/scripts/transliterate';
import { COMPOSED_KAYDA_PRESETS } from '../../core/taals/prakarsAndRepertoire';
import { getTaalNameInScript, TAAL_BY_ID, TAALS } from '../../core/taals/taals';
import { TablaComposition } from '../../db/schema';
import { TaalMatraGrid } from '../composition/TaalMatraGrid';

interface FullBandishScoreModalProps {
  activeComposition: TablaComposition;
  allCompositions: TablaComposition[];
  script: ScriptCode;
  canUndo: boolean;
  canRedo: boolean;
  onUndo: () => void;
  onRedo: () => void;
  onReorderSections: (updated: TablaComposition) => void;
  onClose?: () => void;
}

/**
 * Unified Full Bandish Score View (reorder sections, Undo/Redo, Dual-Script view)
 * + Multi-Composition Bandish Booklet Exporter for Colleagues & Students!
 */
export const FullBandishScoreModal: React.FC<FullBandishScoreModalProps> = ({
  activeComposition,
  allCompositions,
  script,
  canUndo,
  canRedo,
  onUndo,
  onRedo,
  onReorderSections,
  onClose,
}) => {
  const t = UI_STRINGS[script];
  const scriptClass =
    script === 'kn' ? 'script-kn' : script === 'hi' ? 'script-hi' : 'script-en';

  const [tab, setTab] = useState<'single' | 'booklet'>('single');
  const [dualScriptEnglish, setDualScriptEnglish] = useState<boolean>(script !== 'en');
  const [selectedIds, setSelectedIds] = useState<string[]>([activeComposition.id]);

  const moveSection = (idx: number, dir: -1 | 1) => {
    const targetIdx = idx + dir;
    if (targetIdx < 0 || targetIdx >= activeComposition.sections.length) return;
    const next = [...activeComposition.sections];
    const [moved] = next.splice(idx, 1);
    next.splice(targetIdx, 0, moved);
    onReorderSections({ ...activeComposition, sections: next });
  };

  const toggleBookletSelection = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const compositionsToRender =
    tab === 'single'
      ? [activeComposition]
      : allCompositions.filter((c) => selectedIds.includes(c.id));

  return (
    <div
      className="rounded-2xl p-5 sm:p-6 space-y-6 pb-28"
      style={{
        backgroundColor: 'var(--bg-surface)',
        border: '1px solid var(--border-subtle)',
      }}
    >
      {/* Top Toolbar (Hidden when printing!) */}
      <div className="flex flex-wrap items-center justify-between gap-3 no-print">
        <div
          className="inline-flex rounded-xl p-1 gap-1"
          style={{
            backgroundColor: 'var(--bg-elevated)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          <button
            type="button"
            onClick={() => setTab('single')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold ${scriptClass}`}
            style={{
              backgroundColor: tab === 'single' ? 'var(--bg-surface)' : 'transparent',
              color: tab === 'single' ? 'var(--accent-sam)' : 'var(--text-secondary)',
            }}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>{t.scoreSingleTab}</span>
          </button>

          <button
            type="button"
            onClick={() => setTab('booklet')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold ${scriptClass}`}
            style={{
              backgroundColor: tab === 'booklet' ? 'var(--bg-surface)' : 'transparent',
              color: tab === 'booklet' ? 'var(--accent-sam)' : 'var(--text-secondary)',
            }}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>
              {t.scoreBookletTab} ({formatNumberInScript(selectedIds.length, script)})
            </span>
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {script !== 'en' && (
            <label
              className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1.5 rounded-lg cursor-pointer ${scriptClass}`}
              style={{ backgroundColor: 'var(--bg-elevated)' }}
            >
              <input
                type="checkbox"
                checked={dualScriptEnglish}
                onChange={(e) => setDualScriptEnglish(e.target.checked)}
                className="accent-[var(--accent-sam)]"
              />
              <span>{t.scoreDualEnglishLabel}</span>
            </label>
          )}

          <button
            type="button"
            disabled={!canUndo}
            onClick={onUndo}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold disabled:opacity-40"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              color: 'var(--text-primary)',
            }}
            title="Undo (Cmd+Z)"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{t.undoBtn}</span>
          </button>

          <button
            type="button"
            disabled={!canRedo}
            onClick={onRedo}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold disabled:opacity-40"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              color: 'var(--text-primary)',
            }}
            title="Redo (Cmd+Shift+Z)"
          >
            <RotateCw className="w-3.5 h-3.5" />
            <span>{t.redoBtn}</span>
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl text-xs font-bold text-white ${scriptClass}`}
            style={{ backgroundColor: 'var(--accent-sam)' }}
          >
            <Printer className="w-3.5 h-3.5" />
            <span>{t.printSheetBtn} / PDF</span>
          </button>

          {onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label={t.closeBtn}
              title={t.closeBtn}
              className="p-1.5 rounded-lg"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                color: 'var(--text-secondary)',
              }}
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Multi-Composition Selector when in Booklet Mode */}
      {tab === 'booklet' && (
        <div
          className="rounded-xl p-4 space-y-2 no-print"
          style={{
            backgroundColor: 'var(--bg-elevated)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          <div className={`text-xs font-bold ${scriptClass}`} style={{ color: 'var(--text-primary)' }}>
            {t.scoreSelectPrompt}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
            {allCompositions.map((c) => {
              const checked = selectedIds.includes(c.id);
              const rawPresetId = c.id.replace(/^seed-v\d+-/, '');
              const pMatch = COMPOSED_KAYDA_PRESETS.find((p) => p.id === rawPresetId);
              const cTitle =
                pMatch && c.title === pMatch.titles.en ? pMatch.titles[script] : c.title;
              return (
                <label
                  key={c.id}
                  className={`flex items-center gap-2 p-2 rounded-lg text-xs font-semibold cursor-pointer ${scriptClass}`}
                  style={{
                    backgroundColor: checked ? 'var(--bg-surface)' : 'transparent',
                    border: `1px solid ${
                      checked ? 'var(--accent-sam)' : 'var(--border-subtle)'
                    }`,
                  }}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleBookletSelection(c.id)}
                    className="accent-[var(--accent-sam)]"
                  />
                  <span className="truncate">{cTitle}</span>
                </label>
              );
            })}
          </div>
        </div>
      )}

      {/* Classical Manuscript Score Pages */}
      <div className="space-y-10">
        {compositionsToRender.map((comp) => {
          const cTaal = TAAL_BY_ID[comp.taalId] ?? TAALS[0];
          const rawPresetId = comp.id.replace(/^seed-v\d+-/, '');
          const pMatch = COMPOSED_KAYDA_PRESETS.find((p) => p.id === rawPresetId);
          const compTitle =
            pMatch && comp.title === pMatch.titles.en
              ? pMatch.titles[script]
              : comp.title;
          const compNotes =
            pMatch && comp.notes === pMatch.descriptions.en
              ? pMatch.descriptions[script]
              : comp.notes;
          return (
            <article
              key={comp.id}
              className="space-y-4 pt-2"
              style={{ borderTop: '2px solid var(--border-strong)' }}
            >
              <div>
                <div className={`flex items-center gap-2 text-xs font-bold ${scriptClass}`} style={{ color: 'var(--accent-sam)' }}>
                  <span>{FORM_TYPE_LABELS[comp.type]?.[script] ?? comp.type}</span>
                  <span>·</span>
                  <span>{getTaalNameInScript(cTaal, script)}</span>
                  <span>·</span>
                  <span>{GHARANA_LABELS[comp.gharana]?.[script] ?? comp.gharana}</span>
                </div>
                <h2 className={`font-classic text-3xl font-bold mt-0.5 ${scriptClass}`}>
                  {compTitle}
                </h2>
                {compNotes && (
                  <p className={`text-xs mt-1 ${scriptClass}`} style={{ color: 'var(--text-secondary)' }}>
                    {compNotes}
                  </p>
                )}
              </div>

              <div className="space-y-5">
                {comp.sections.map((sec, idx) => (
                  <div key={sec.id} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <h3 className={`font-classic text-lg font-bold ${scriptClass}`}>
                        {sec.title}
                      </h3>

                      {tab === 'single' && comp.sections.length > 1 && (
                        <div className="flex items-center gap-1 no-print">
                          <button
                            type="button"
                            disabled={idx === 0}
                            onClick={() => moveSection(idx, -1)}
                            className="p-1 rounded disabled:opacity-30"
                            style={{ backgroundColor: 'var(--bg-elevated)' }}
                            title="Move Section Up"
                          >
                            <ArrowUp className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            disabled={idx === comp.sections.length - 1}
                            onClick={() => moveSection(idx, 1)}
                            className="p-1 rounded disabled:opacity-30"
                            style={{ backgroundColor: 'var(--bg-elevated)' }}
                            title="Move Section Down"
                          >
                            <ArrowDown className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}
                    </div>

                    <TaalMatraGrid
                      taal={cTaal}
                      cells={sec.cells}
                      script={script}
                      editable={false}
                      compact={true}
                    />

                    {dualScriptEnglish && script !== 'en' && (
                      <div
                        className="text-xs font-mono-beat px-2.5 py-1.5 rounded-lg"
                        style={{
                          backgroundColor: 'var(--bg-elevated)',
                          color: 'var(--text-secondary)',
                        }}
                      >
                        {sec.cells
                          .map((c) => c.map((tok) => renderBol(tok, 'en')).join('-'))
                          .join('  |  ')}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
