import React, { useMemo, useState } from 'react';
import { ArrowRight, Calculator, CheckCircle2, Play, Sparkles } from 'lucide-react';
import { formatNumberInScript, UI_STRINGS } from '../../core/i18n/i18n';
import { ScriptCode } from '../../core/scripts/bolDictionary';
import { parseCellInput, renderBol } from '../../core/scripts/transliterate';
import { LAYAKARI_SPECS } from '../../core/taals/layakari';
import { getTaalNameInScript, TAAL_BY_ID, TAALS, TaalDefinition } from '../../core/taals/taals';
import {
  buildChakradarGridCells,
  buildDefaultPallaBols,
  buildTihaiGridCells,
  calculateChakradarSolutions,
  calculateKamaaliChakradarSolutions,
  calculateTihaiSolutions,
  ChakradarSolution,
  findStartMatraForPhrase,
  LAYA_OPTIONS,
  LayaSubdivision,
  TihaiSolution,
} from '../../core/tihai/tihaiCalculator';
import { CompositionSection } from '../../db/schema';
import { livePhoneticTransformOnSpace, TaalMatraGrid } from '../composition/TaalMatraGrid';

interface TihaiCalculatorViewProps {
  initialTaalId: string;
  script: ScriptCode;
  hasActiveComposition: boolean;
  activeCompositionTaalId?: string;
  onAuditionCells: (cells: string[][], taal: TaalDefinition) => void;
  onInsertIntoComposition: (section: CompositionSection) => void;
}

export const TihaiCalculatorView: React.FC<TihaiCalculatorViewProps> = ({
  initialTaalId,
  script,
  hasActiveComposition,
  activeCompositionTaalId,
  onAuditionCells,
  onInsertIntoComposition,
}) => {
  const t = UI_STRINGS[script];
  const [calcKind, setCalcKind] = useState<'simple' | 'chakradar' | 'kamaali'>('simple');
  const [taalId, setTaalId] = useState<string>(initialTaalId);
  const [startMatra, setStartMatra] = useState<number>(1);
  const [targetMatra, setTargetMatra] = useState<number>(1);
  const [avartans, setAvartans] = useState<number>(1);
  const [subdivision, setSubdivision] = useState<LayaSubdivision>(1);
  const [selectedSolutionIdx, setSelectedSolutionIdx] = useState<number>(0);
  const [customPallaInput, setCustomPallaInput] = useState<string>('');

  const [revPhraseUnits, setRevPhraseUnits] = useState<number>(5);
  const [revDamUnits, setRevDamUnits] = useState<number>(1);

  const taal = TAAL_BY_ID[taalId] ?? TAALS[0];
  const scriptClass =
    script === 'kn' ? 'script-kn' : script === 'hi' ? 'script-hi' : 'script-en';

  const simpleSolutions = useMemo(
    () =>
      calculateTihaiSolutions({
        matrasInTaal: taal.matras,
        startMatra: Math.min(startMatra, taal.matras),
        targetMatra: Math.min(targetMatra, taal.matras),
        avartans,
        subdivision,
      }),
    [taal.matras, startMatra, targetMatra, avartans, subdivision]
  );

  const chakradarSolutions = useMemo(
    () =>
      calcKind === 'kamaali'
        ? calculateKamaaliChakradarSolutions({
            matrasInTaal: taal.matras,
            startMatra: 1,
            targetMatra: 1,
            avartans: Math.max(2, avartans),
            subdivision,
          })
        : calculateChakradarSolutions({
            matrasInTaal: taal.matras,
            startMatra: 1,
            targetMatra: 1,
            avartans: Math.max(2, avartans),
            subdivision,
          }),
    [calcKind, taal.matras, avartans, subdivision]
  );

  const activeSimple: TihaiSolution | undefined =
    simpleSolutions[Math.min(selectedSolutionIdx, Math.max(0, simpleSolutions.length - 1))];

  const activeChakra: ChakradarSolution | undefined =
    chakradarSolutions[Math.min(selectedSolutionIdx, Math.max(0, chakradarSolutions.length - 1))];

  const customPallaTokens = useMemo(() => {
    if (!activeSimple) return undefined;
    const parsed = parseCellInput(customPallaInput);
    return parsed.length === activeSimple.pallaUnits ? parsed : undefined;
  }, [customPallaInput, activeSimple]);

  const simplePreview = useMemo(() => {
    if (!activeSimple) return null;
    return buildTihaiGridCells(taal, activeSimple, customPallaTokens);
  }, [taal, activeSimple, customPallaTokens]);

  const chakraPreviewCells = useMemo(() => {
    if (!activeChakra) return null;
    return buildChakradarGridCells(activeChakra);
  }, [activeChakra]);

  const reverseResult = useMemo(
    () =>
      findStartMatraForPhrase(
        taal.matras,
        Math.max(1, revPhraseUnits),
        Math.max(0, revDamUnits),
        subdivision,
        targetMatra
      ),
    [taal.matras, revPhraseUnits, revDamUnits, subdivision, targetMatra]
  );

  return (
    <div className="space-y-6 pb-28">
      <div
        className="rounded-2xl p-6 space-y-4"
        style={{
          backgroundColor: 'var(--bg-surface)',
          border: '1px solid var(--border-subtle)',
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Calculator className="w-4 h-4" style={{ color: 'var(--accent-sam)' }} />
            <h3
              className={`font-classic text-2xl font-bold ${scriptClass}`}
              style={{ color: 'var(--text-primary)' }}
            >
              {t.tihaiCalculatorTab}
            </h3>
          </div>

          {/* Standard Tihai vs 3x3 Chakradar Mode Switch */}
          <div
            className="inline-flex rounded-xl p-1 gap-1"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <button
              type="button"
              onClick={() => {
                setCalcKind('simple');
                setSelectedSolutionIdx(0);
              }}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold ${scriptClass}`}
              style={{
                backgroundColor: calcKind === 'simple' ? 'var(--bg-surface)' : 'transparent',
                color: calcKind === 'simple' ? 'var(--accent-sam)' : 'var(--text-secondary)',
              }}
            >
              {t.simpleTihaiCalcMode}
            </button>
            <button
              type="button"
              onClick={() => {
                setCalcKind('chakradar');
                if (avartans < 2) setAvartans(2);
                setSelectedSolutionIdx(0);
              }}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold ${scriptClass}`}
              style={{
                backgroundColor:
                  calcKind === 'chakradar' ? 'var(--bg-surface)' : 'transparent',
                color:
                  calcKind === 'chakradar' ? 'var(--accent-sam)' : 'var(--text-secondary)',
              }}
            >
              {t.chakradarCalcMode}
            </button>
            <button
              type="button"
              onClick={() => {
                setCalcKind('kamaali');
                if (avartans < 2) setAvartans(2);
                setSelectedSolutionIdx(0);
              }}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold ${scriptClass}`}
              style={{
                backgroundColor:
                  calcKind === 'kamaali' ? 'var(--bg-surface)' : 'transparent',
                color:
                  calcKind === 'kamaali' ? 'var(--accent-sam)' : 'var(--text-secondary)',
              }}
            >
              {t.kamaaliCalcMode}
            </button>
          </div>
        </div>

        {/* Parameters */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 pt-2">
          <div>
            <label className={`block text-[11px] font-bold mb-1 ${scriptClass}`} style={{ color: 'var(--text-muted)' }}>
              {t.chooseTaalHeading}
            </label>
            <select
              value={taalId}
              onChange={(e) => {
                setTaalId(e.target.value);
                setStartMatra(1);
                setTargetMatra(1);
                setSelectedSolutionIdx(0);
              }}
              className={`w-full rounded-lg px-2.5 py-2 text-xs font-semibold outline-none ${scriptClass}`}
              style={{
                backgroundColor: 'var(--bg-elevated)',
                color: 'var(--text-primary)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              {TAALS.map((x) => (
                <option key={x.id} value={x.id}>
                  {getTaalNameInScript(x, script)} ({formatNumberInScript(x.matras, script)})
                </option>
              ))}
            </select>
          </div>

          {calcKind === 'simple' && (
            <div>
              <label className={`block text-[11px] font-bold mb-1 ${scriptClass}`} style={{ color: 'var(--text-muted)' }}>
                {t.calcStartMatra}
              </label>
              <select
                value={Math.min(startMatra, taal.matras)}
                onChange={(e) => {
                  setStartMatra(Number(e.target.value));
                  setSelectedSolutionIdx(0);
                }}
                className={`w-full rounded-lg px-2.5 py-2 text-xs font-semibold outline-none ${scriptClass}`}
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  color: 'var(--text-primary)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                {Array.from({ length: taal.matras }, (_, i) => i + 1).map((m) => (
                  <option key={m} value={m}>
                    {t.singleBeat(m)} {m === 1 ? `(${t.sam} ×)` : ''}
                  </option>
                ))}
              </select>
            </div>
          )}

          {calcKind === 'simple' && (
            <div>
              <label className={`block text-[11px] font-bold mb-1 ${scriptClass}`} style={{ color: 'var(--text-muted)' }}>
                {t.calcLandingMatra}
              </label>
              <select
                value={Math.min(targetMatra, taal.matras)}
                onChange={(e) => {
                  setTargetMatra(Number(e.target.value));
                  setSelectedSolutionIdx(0);
                }}
                className={`w-full rounded-lg px-2.5 py-2 text-xs font-semibold outline-none ${scriptClass}`}
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  color: 'var(--text-primary)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                {Array.from({ length: taal.matras }, (_, i) => i + 1).map((m) => (
                  <option key={m} value={m}>
                    {t.singleBeat(m)} {m === 1 ? `(${t.sam} ×)` : ''}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div>
            <label className={`block text-[11px] font-bold mb-1 ${scriptClass}`} style={{ color: 'var(--text-muted)' }}>
              {t.calcAvartans}
            </label>
            <select
              value={avartans}
              onChange={(e) => {
                setAvartans(Number(e.target.value));
                setSelectedSolutionIdx(0);
              }}
              className={`w-full rounded-lg px-2.5 py-2 text-xs font-semibold outline-none ${scriptClass}`}
              style={{
                backgroundColor: 'var(--bg-elevated)',
                color: 'var(--text-primary)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              {calcKind === 'simple' && (
                <option value={1}>
                  {formatNumberInScript(1, script)} {t.avartan}
                </option>
              )}
              <option value={2}>
                {formatNumberInScript(2, script)} {t.avartan}
              </option>
              <option value={3}>
                {formatNumberInScript(3, script)} {t.avartan}
              </option>
            </select>
          </div>

          <div>
            <label className={`block text-[11px] font-bold mb-1 ${scriptClass}`} style={{ color: 'var(--text-muted)' }}>
              {t.calcLayaSpeed}
            </label>
            <select
              value={subdivision}
              onChange={(e) => {
                setSubdivision(Number(e.target.value) as LayaSubdivision);
                setSelectedSolutionIdx(0);
              }}
              className={`w-full rounded-lg px-2.5 py-2 text-xs font-semibold outline-none ${scriptClass}`}
              style={{
                backgroundColor: 'var(--bg-elevated)',
                color: 'var(--text-primary)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              {LAYA_OPTIONS.map((opt) => {
                const lSpec = LAYAKARI_SPECS.find(
                  (s) => s.category === 'standard' && s.numerator === opt.value
                );
                return (
                  <option key={opt.value} value={opt.value}>
                    {lSpec ? lSpec.labels[script] : opt.name}
                  </option>
                );
              })}
            </select>
          </div>
        </div>
      </div>

      {/* Results Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div
          className="rounded-2xl p-5 space-y-3"
          style={{
            backgroundColor: 'var(--bg-surface)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          {calcKind === 'simple' ? (
            <>
              <h4 className={`font-classic text-xl font-bold ${scriptClass}`}>
                {t.calcSolutionsHeading} ({formatNumberInScript(simpleSolutions.length, script)})
              </h4>
              <div className="space-y-2 max-h-[340px] overflow-y-auto pr-1">
                {simpleSolutions.map((sol, idx) => {
                  const isSel = idx === selectedSolutionIdx;
                  return (
                    <button
                      key={`${sol.pallaUnits}-${sol.damUnits}`}
                      type="button"
                      onClick={() => {
                        setSelectedSolutionIdx(idx);
                        setCustomPallaInput(
                          buildDefaultPallaBols(sol.pallaUnits)
                            .map((b) => renderBol(b, script))
                            .join(' ')
                        );
                      }}
                      className="w-full text-left rounded-xl p-3 transition-all"
                      style={{
                        backgroundColor: isSel
                          ? 'var(--accent-sam-soft)'
                          : 'var(--bg-elevated)',
                        border: `1.5px solid ${
                          isSel ? 'var(--accent-sam)' : 'var(--border-subtle)'
                        }`,
                      }}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-bold">
                          Palla = {sol.pallaUnits} ({sol.pallaMatras}m)
                        </span>
                        <span
                          className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full"
                          style={{
                            backgroundColor: sol.isBedam
                              ? 'var(--accent-sam)'
                              : 'var(--accent-tali-soft)',
                            color: sol.isBedam ? '#fff' : 'var(--accent-tali)',
                          }}
                        >
                          {sol.isBedam ? 'Bedam' : `Dam = ${sol.damUnits}`}
                        </span>
                      </div>
                      <div className="text-[11px] font-mono-beat" style={{ color: 'var(--text-secondary)' }}>
                        3×{sol.pallaUnits} + 2×{sol.damUnits} = {sol.totalUnits} → Sam
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Reverse Finder */}
              <div className="pt-4 mt-4 space-y-2" style={{ borderTop: '1px solid var(--border-subtle)' }}>
                <div className={`text-xs font-bold ${scriptClass}`} style={{ color: 'var(--text-secondary)' }}>
                  {t.calcReverseFinder}
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="number"
                    min={2}
                    max={64}
                    value={revPhraseUnits}
                    onChange={(e) => setRevPhraseUnits(Number(e.target.value))}
                    className="rounded-lg px-2.5 py-1.5 text-xs font-mono-beat outline-none"
                    style={{
                      backgroundColor: 'var(--bg-elevated)',
                      color: 'var(--text-primary)',
                    }}
                  />
                  <input
                    type="number"
                    min={0}
                    max={32}
                    value={revDamUnits}
                    onChange={(e) => setRevDamUnits(Number(e.target.value))}
                    className="rounded-lg px-2.5 py-1.5 text-xs font-mono-beat outline-none"
                    style={{
                      backgroundColor: 'var(--bg-elevated)',
                      color: 'var(--text-primary)',
                    }}
                  />
                </div>
                <div className={`rounded-xl p-2.5 text-xs ${scriptClass}`} style={{ backgroundColor: 'var(--bg-elevated)' }}>
                  {t.calcStartOnMatra}{' '}
                  <strong style={{ color: 'var(--accent-sam)' }}>
                    {reverseResult.exactMatra !== null
                      ? `${t.matra} ${formatNumberInScript(reverseResult.exactMatra, script)}`
                      : '—'}
                  </strong>
                </div>
              </div>
            </>
          ) : (
            <>
              <h4 className="font-classic text-xl font-bold">
                3×3 Chakradars ({chakradarSolutions.length})
              </h4>
              <div className="space-y-2 max-h-[380px] overflow-y-auto pr-1">
                {chakradarSolutions.map((csol, idx) => {
                  const isSel = idx === selectedSolutionIdx;
                  return (
                    <button
                      key={`${csol.chakraTotalUnits}-${csol.macroDamUnits}-${csol.innerPallaUnits}-${csol.innerDamUnits}-${idx}`}
                      type="button"
                      onClick={() => setSelectedSolutionIdx(idx)}
                      className="w-full text-left rounded-xl p-3 transition-all"
                      style={{
                        backgroundColor: isSel
                          ? 'var(--accent-sam-soft)'
                          : 'var(--bg-elevated)',
                        border: `1.5px solid ${
                          isSel ? 'var(--accent-sam)' : 'var(--border-subtle)'
                        }`,
                      }}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-bold">
                          Chakra = {csol.chakraTotalUnits} units × 3
                        </span>
                        <span
                          className="text-[10px] font-bold px-2 py-0.5 rounded-full"
                          style={{
                            backgroundColor: 'var(--accent-tali-soft)',
                            color: 'var(--accent-tali)',
                          }}
                        >
                          {csol.macroDamUnits === 0 ? 'Bedam' : `Dam ${csol.macroDamUnits}`}
                        </span>
                      </div>
                      <div className="text-[11px] font-mono-beat" style={{ color: 'var(--text-secondary)' }}>
                        Body {csol.mukhraUnits} + (3×{csol.innerPallaUnits} + 2×{csol.innerDamUnits})
                      </div>
                    </button>
                  );
                })}
              </div>
            </>
          )}
        </div>

        {/* Preview Grid */}
        <div
          className="lg:col-span-2 rounded-2xl p-5 space-y-4"
          style={{
            backgroundColor: 'var(--bg-surface)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          {calcKind === 'simple' && activeSimple && simplePreview && (
            <>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h4 className="font-classic text-2xl font-bold">
                  {activeSimple.isBedam ? 'Bedam Tihai' : 'Damdar Tihai'} ({activeSimple.pallaUnits}×3)
                </h4>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onAuditionCells(simplePreview.cells, taal)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold"
                    style={{
                      backgroundColor: 'var(--bg-elevated)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>{t.playTihai}</span>
                  </button>

                  {hasActiveComposition && (
                    <button
                      type="button"
                      disabled={Boolean(
                        activeCompositionTaalId && activeCompositionTaalId !== taal.id
                      )}
                      title={
                        activeCompositionTaalId && activeCompositionTaalId !== taal.id
                          ? `Switch Taal to ${activeCompositionTaalId} to attach this Tihai`
                          : undefined
                      }
                      onClick={() =>
                        onInsertIntoComposition({
                          id: `sec-tihai-${Date.now()}`,
                          role: 'tihai',
                          title: `${activeSimple.isBedam ? 'Bedam' : 'Damdar'} Tihai (${activeSimple.pallaUnits}×3 → Sam)`,
                          layaMultiplier: 1,
                          cells: simplePreview.cells,
                        })
                      }
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white disabled:opacity-45 disabled:cursor-not-allowed"
                      style={{ backgroundColor: 'var(--accent-sam)' }}
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>
                        {activeCompositionTaalId && activeCompositionTaalId !== taal.id
                          ? `Taal mismatch (${taal.matras}m)`
                          : t.attachToCurrentKayda}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              <div className="rounded-xl p-3" style={{ backgroundColor: 'var(--bg-elevated)' }}>
                <div className="flex items-center justify-between mb-1">
                  <span className={`text-xs font-semibold ${scriptClass}`}>
                    {t.calcPallaBolsLabel} ({formatNumberInScript(activeSimple.pallaUnits, script)}):
                  </span>
                  {customPallaTokens && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold" style={{ color: 'var(--accent-tali)' }}>
                      <CheckCircle2 className="w-3.5 h-3.5" />✓
                    </span>
                  )}
                </div>
                <input
                  type="text"
                  value={customPallaInput}
                  onChange={(e) =>
                    setCustomPallaInput(livePhoneticTransformOnSpace(e.target.value, script))
                  }
                  placeholder={buildDefaultPallaBols(activeSimple.pallaUnits)
                    .map((b) => renderBol(b, script))
                    .join(' ')}
                  className={`w-full rounded-lg px-3 py-1.5 text-sm font-semibold outline-none ${scriptClass}`}
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    color: 'var(--text-primary)',
                  }}
                />
              </div>

              <TaalMatraGrid taal={taal} cells={simplePreview.cells} script={script} editable={false} />
            </>
          )}

          {calcKind !== 'simple' && activeChakra && chakraPreviewCells && (
            <>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h4 className="font-classic text-2xl font-bold">
                  {activeChakra.isKamaali ? 'Kamaali Chakradar' : '3×3 Chakradar'} ({activeChakra.chakraTotalUnits} units × 3 → Sam)
                </h4>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onAuditionCells(chakraPreviewCells, taal)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold"
                    style={{
                      backgroundColor: 'var(--bg-elevated)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>{t.playTihai}</span>
                  </button>

                  {hasActiveComposition && (
                    <button
                      type="button"
                      disabled={Boolean(
                        activeCompositionTaalId && activeCompositionTaalId !== taal.id
                      )}
                      title={
                        activeCompositionTaalId && activeCompositionTaalId !== taal.id
                          ? `Switch Taal to ${activeCompositionTaalId} to attach this Chakradar`
                          : undefined
                      }
                      onClick={() =>
                        onInsertIntoComposition({
                          id: `sec-chakra-${Date.now()}`,
                          role: 'tihai',
                          title: `Chakradar Tihai (${activeChakra.chakraTotalUnits}×3 → Sam)`,
                          layaMultiplier: 1,
                          cells: chakraPreviewCells,
                        })
                      }
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white disabled:opacity-45 disabled:cursor-not-allowed"
                      style={{ backgroundColor: 'var(--accent-sam)' }}
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>
                        {activeCompositionTaalId && activeCompositionTaalId !== taal.id
                          ? `Taal mismatch (${taal.matras}m)`
                          : t.attachToCurrentKayda}
                      </span>
                    </button>
                  )}
                </div>
              </div>

              <TaalMatraGrid
                taal={taal}
                cells={chakraPreviewCells}
                script={script}
                editable={false}
                compact={true}
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
};
