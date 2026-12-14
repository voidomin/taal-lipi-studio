import React, { useState } from 'react';
import { BookOpen, Clock, HelpCircle, Keyboard, Play, Sparkles, X } from 'lucide-react';
import { UI_STRINGS } from '../../core/i18n/i18n';
import { DAILY_RIYAAZ_ROUTINES, DailyRiyaazRoutine } from '../../core/riyaaz/dailyRoutines';
import { ScriptCode } from '../../core/scripts/bolDictionary';

export type GuideModalTab = 'routines' | 'workflows' | 'legend' | 'shortcuts';

interface StudioGuideModalProps {
  script: ScriptCode;
  initialTab?: GuideModalTab;
  onStartRoutine: (routine: DailyRiyaazRoutine) => void;
  onClose: () => void;
}

export const StudioGuideModal: React.FC<StudioGuideModalProps> = ({
  script,
  initialTab = 'routines',
  onStartRoutine,
  onClose,
}) => {
  const t = UI_STRINGS[script];
  const scriptClass =
    script === 'kn' ? 'script-kn' : script === 'hi' ? 'script-hi' : 'script-en';

  const [tab, setTab] = useState<GuideModalTab>(initialTab);

  const tabs: Array<{ id: GuideModalTab; label: string; icon: React.ReactNode }> = [
    { id: 'routines', label: t.dailyRoutinesHeading, icon: <Clock className="w-3.5 h-3.5" /> },
    { id: 'workflows', label: 'How to Practice', icon: <BookOpen className="w-3.5 h-3.5" /> },
    { id: 'legend', label: 'Colors & Nikas', icon: <Sparkles className="w-3.5 h-3.5" /> },
    { id: 'shortcuts', label: 'Shortcuts', icon: <Keyboard className="w-3.5 h-3.5" /> },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/55 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[88vh] rounded-2xl overflow-hidden flex flex-col shadow-2xl"
        style={{
          backgroundColor: 'var(--bg-surface)',
          border: '1.5px solid var(--border-strong)',
          color: 'var(--text-primary)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          className="px-4 sm:px-5 py-3 flex items-center justify-between gap-3"
          style={{
            backgroundColor: 'var(--bg-elevated)',
            borderBottom: '1px solid var(--border-subtle)',
          }}
        >
          <div className="flex items-center gap-2">
            <HelpCircle className="w-5 h-5" style={{ color: 'var(--accent-sam)' }} />
            <h2 className={`font-classic text-lg sm:text-xl font-bold ${scriptClass}`}>
              {t.appTitle} — {t.quickGuideBtn}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg"
            style={{
              backgroundColor: 'var(--bg-surface)',
              color: 'var(--text-secondary)',
              border: '1px solid var(--border-subtle)',
            }}
            aria-label={t.closeBtn}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div
          className="px-4 py-2 flex flex-wrap gap-1.5"
          style={{ borderBottom: '1px solid var(--border-subtle)' }}
        >
          {tabs.map((item) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${scriptClass}`}
                style={{
                  backgroundColor: active ? 'var(--accent-sam)' : 'var(--bg-elevated)',
                  color: active ? '#fff' : 'var(--text-secondary)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Body */}
        <div className="p-4 sm:p-5 overflow-y-auto space-y-4 text-xs sm:text-[13px]">
          {tab === 'routines' && (
            <div className="space-y-3">
              <p className={scriptClass} style={{ color: 'var(--text-secondary)' }}>
                Pick a structured daily practice session. Each step automatically configures the Taal, BPM, and Tabla/Lehra/Tanpura layers with a live timer and logs into your Diary.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {DAILY_RIYAAZ_ROUTINES.map((routine) => (
                  <div
                    key={routine.id}
                    className="rounded-xl p-3.5 flex flex-col justify-between gap-3"
                    style={{
                      backgroundColor: 'var(--bg-elevated)',
                      border: '1px solid var(--border-subtle)',
                    }}
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className="px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase"
                          style={{
                            backgroundColor:
                              routine.targetRole === 'vocal'
                                ? 'var(--accent-bayan)'
                                : 'var(--accent-tali)',
                            color: '#fff',
                          }}
                        >
                          {routine.targetRole === 'vocal'
                            ? 'Vocal'
                            : routine.targetRole === 'tabla'
                              ? 'Tabla'
                              : 'Both'} · {routine.totalMinutes}m
                        </span>
                        <span className="text-[10.5px] font-semibold" style={{ color: 'var(--text-muted)' }}>
                          {routine.steps.length} steps
                        </span>
                      </div>

                      <h3 className={`text-sm font-bold ${scriptClass}`} style={{ color: 'var(--text-primary)' }}>
                        {routine.names[script]}
                      </h3>
                      <p className={`text-[11px] leading-relaxed ${scriptClass}`} style={{ color: 'var(--text-secondary)' }}>
                        {routine.descriptions[script]}
                      </p>
                      <ul className="space-y-0.5 pt-1 text-[10.5px]" style={{ color: 'var(--text-muted)' }}>
                        {routine.steps.map((st) => (
                          <li key={st.id} className={`truncate ${scriptClass}`}>
                            • {st.titles[script]}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        onStartRoutine(routine);
                        onClose();
                      }}
                      className={`w-full inline-flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-extrabold text-white ${scriptClass}`}
                      style={{ backgroundColor: 'var(--accent-sam)' }}
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>{t.startRoutineBtn}</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'workflows' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div
                className="rounded-xl p-3.5 space-y-2"
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <h3 className="font-bold text-sm" style={{ color: 'var(--accent-sam)' }}>
                  Tabla Riyaaz Flow
                </h3>
                <ol className="space-y-1.5 list-decimal pl-4" style={{ color: 'var(--text-secondary)' }}>
                  <li><strong>1. Taal &amp; Riyaaz:</strong> Select any Taal (e.g. Teentaal, Rupak) and a Vilambit/Madhya/Drut Prakar. Toggle <em>Next Sam</em> to switch seamlessly at Sam.</li>
                  <li><strong>2. Bandish Studio:</strong> Filter by <em>Beginner</em> &amp; <em>Slow (≤75 BPM)</em> to learn 1× Barabar Kaydas, practice Paltas, and trigger <em>Auto-Generate Paltas</em>.</li>
                  <li><strong>3. Resolve cleanly:</strong> Tap <em>End w/ Tihai → Sam</em> to finish any cycle right on Beat 1 (Sam).</li>
                  <li><strong>4. Baithak Stage Mode:</strong> Press <strong>F</strong> (or expand icon) for 5-foot floor-level reading.</li>
                </ol>
              </div>

              <div
                className="rounded-xl p-3.5 space-y-2"
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <h3 className="font-bold text-sm" style={{ color: 'var(--accent-bayan)' }}>
                  Vocalist / Singer Flow
                </h3>
                <ol className="space-y-1.5 list-decimal pl-4" style={{ color: 'var(--text-secondary)' }}>
                  <li>Switch top-left mode toggle to <strong>Vocal</strong>.</li>
                  <li>Use <strong>Shruti Box Only</strong> for quiet Kharaj practice with Dual Tanpura, or <strong>440 Hz | 432 Hz</strong> concert pitch.</li>
                  <li>Tap any Swara key (<em>Mandra / Madhya / Taar</em>) or start a <strong>Guided Raga Alankar Loop</strong> in your selected Raga.</li>
                  <li>Enable <strong>Start Pitch Mic</strong> to watch real-time ±50¢ Swara stability.</li>
                </ol>
              </div>
            </div>
          )}

          {tab === 'legend' && (
            <div className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {[
                  {
                    color: 'var(--accent-sam)',
                    title: t.legendBothHands,
                    desc: 'Combined Bayan + Dayan resonance (Dha, Dhin, Dhi, Dhum). Anchors Sam & Tali grooves.',
                  },
                  {
                    color: 'var(--accent-tali)',
                    title: t.legendDayan,
                    desc: 'Open right-hand tonal ring on Kinar/Maidan/Syahi (Na, Ta, Tin, Tun, Din).',
                  },
                  {
                    color: 'var(--accent-bayan)',
                    title: t.legendBayan,
                    desc: 'Open left-hand bass gumak & modulated sweep (Ge, Ga, Gi).',
                  },
                  {
                    color: 'var(--text-secondary)',
                    title: t.legendClosed,
                    desc: 'Crisp dry non-resonant strokes on Syahi or flat-palm Bayan (Ti, Te, Ra, Tta, Ke, Ka, Kat).',
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl p-3 flex items-start gap-2.5"
                    style={{
                      backgroundColor: 'var(--bg-elevated)',
                      border: '1px solid var(--border-subtle)',
                    }}
                  >
                    <span
                      className="w-3 h-3 rounded-full mt-1 shrink-0"
                      style={{ backgroundColor: item.color }}
                    />
                    <div>
                      <div className={`font-bold ${scriptClass}`}>{item.title}</div>
                      <p className="text-[11px] mt-0.5" style={{ color: 'var(--text-secondary)' }}>
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div
                className="rounded-xl p-3 space-y-1.5"
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <div className="font-bold">Fingering / Nikas Code Key</div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px]" style={{ color: 'var(--text-secondary)' }}>
                  <div><strong>G+1</strong>: Bayan Ge + Index</div>
                  <div><strong>1(K)</strong>: Index on Kinar rim</div>
                  <div><strong>1(M)</strong>: Index on Maidan</div>
                  <div><strong>1(O)</strong>: Open Syahi ring (Tun)</div>
                  <div><strong>2 / 1</strong>: Closed Middle / Index</div>
                  <div><strong>B</strong>: Bayan wrist slide</div>
                  <div><strong>K / Flat</strong>: Damped palm slap</div>
                  <div><strong>S / —</strong>: Avagraha breath rest</div>
                </div>
              </div>
            </div>
          )}

          {tab === 'shortcuts' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {[
                { key: 'Space', desc: 'Play / Stop Tabla & Accompaniment' },
                { key: 'F', desc: 'Open / Close Full-Screen Baithak Stage Mode' },
                { key: 'E', desc: 'Arm / Cancel End w/ Tihai → Sam (Stage Mode)' },
                { key: 'S', desc: 'Strum Raga Swarmandal Harp (Stage Mode)' },
                { key: 'T', desc: 'Tap Tempo directly in Stage Mode' },
                { key: '↑ / ↓', desc: 'Adjust ±5 BPM in Stage Mode' },
                { key: 'Alt + 1 / 2 / 3', desc: 'Switch Script: English / ಕನ್ನಡ / देवनागरी' },
                { key: 'Cmd/Ctrl + Z', desc: 'Undo / Redo Bandish Composition Edits' },
              ].map((sc) => (
                <div
                  key={sc.key}
                  className="rounded-xl px-3 py-2 flex items-center justify-between gap-2"
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <span style={{ color: 'var(--text-secondary)' }}>{sc.desc}</span>
                  <kbd
                    className="px-2 py-0.5 rounded text-[11px] font-mono font-bold shrink-0"
                    style={{
                      backgroundColor: 'var(--bg-surface)',
                      border: '1px solid var(--border-strong)',
                    }}
                  >
                    {sc.key}
                  </kbd>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
