import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  Clock,
  Headphones,
  HelpCircle,
  Keyboard,
  Play,
  Sparkles,
  X,
} from 'lucide-react';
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

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const tabs: Array<{ id: GuideModalTab; label: string; icon: React.ReactNode }> = [
    { id: 'routines', label: t.dailyRoutinesHeading, icon: <Clock className="w-3.5 h-3.5" /> },
    { id: 'workflows', label: t.completeStudioGuide, icon: <BookOpen className="w-3.5 h-3.5" /> },
    { id: 'legend', label: t.guideColorsAudioTab, icon: <Sparkles className="w-3.5 h-3.5" /> },
    { id: 'shortcuts', label: t.guideShortcutsTab, icon: <Keyboard className="w-3.5 h-3.5" /> },
  ];

  return (
    <div
      role="presentation"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/55 backdrop-blur-xs"
      onClick={onClose}
      onKeyDown={(e) => {
        if (e.key === 'Escape') onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        className="w-full max-w-3xl max-h-[88vh] rounded-2xl overflow-hidden flex flex-col shadow-2xl"
        style={{
          backgroundColor: 'var(--bg-surface)',
          border: '1.5px solid var(--border-strong)',
          color: 'var(--text-primary)',
        }}
        onClick={(e) => e.stopPropagation()}
        onKeyDown={(e) => e.stopPropagation()}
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
                Pick a structured daily practice session. Each step automatically configures the Taal, BPM, and Tabla/Lehra/Tanpura layers with a live timer, advances hands-free, and saves your total practice time into your Diary.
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
                              : 'Both'}{' '}
                          · {routine.totalMinutes}m
                        </span>
                        <span
                          className="text-[10.5px] font-semibold"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          {routine.steps.length} steps
                        </span>
                      </div>

                      <h3
                        className={`text-sm font-bold ${scriptClass}`}
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {routine.names[script]}
                      </h3>
                      <p
                        className={`text-[11px] leading-relaxed ${scriptClass}`}
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        {routine.descriptions[script]}
                      </p>
                      <ul
                        className="space-y-0.5 pt-1 text-[10.5px]"
                        style={{ color: 'var(--text-muted)' }}
                      >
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
            <div className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div
                  className="rounded-xl p-3.5 space-y-2"
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <h3 className="font-bold text-sm" style={{ color: 'var(--accent-sam)' }}>
                    1. Tabla &amp; Laya Practice (Taal Room)
                  </h3>
                  <ol className="space-y-1.5 list-decimal pl-4" style={{ color: 'var(--text-secondary)' }}>
                    <li>
                      <strong>Laya-Filtered Prakars:</strong> Pick any of 15 Taals and filter forms by <em>Vilambit</em>, <em>Madhya</em>, <em>Drut</em>, <em>Ati-Drut (300+)</em>, or <em>Bhajan/Laggi</em>.
                    </li>
                    <li>
                      <strong>Next Sam Transitions:</strong> Keep <em>Switch: Next Sam</em> active to queue another Theka variation smoothly so it swaps cleanly on Beat 1 (<code>Sam</code>).
                    </li>
                    <li>
                      <strong>End w/ Tihai → Sam:</strong> Pick any Tihai/Chakradar ending card and click <em>End w/ Tihai → Sam</em> to conclude automatically on Sam.
                    </li>
                    <li>
                      <strong>5-Layer Mixing:</strong> Independently toggle Tabla, Lehra, Tanpura, Claps, and Padhant — or hit <em>Play Lehra Only</em> when practicing solo on your physical Tabla.
                    </li>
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
                    2. Vocalist / Singer Stage
                  </h3>
                  <ol className="space-y-1.5 list-decimal pl-4" style={{ color: 'var(--text-secondary)' }}>
                    <li>Switch the top-left mode toggle to <strong>Vocal</strong>.</li>
                    <li>
                      <strong>Shruti Box Only:</strong> Mute Tabla completely while keeping Dual Acoustic Tanpura active for peaceful Kharaj practice. Switch <code>440 Hz | 432 Hz</code> anytime.
                    </li>
                    <li>
                      <strong>Playable Swara Pad &amp; Alankars:</strong> Choose <em>Mandra / Madhya / Taar</em>, tap any of the 12 Swara tiles (gold dot = in selected Raga), or run the 5 <strong>Guided Alankar Loops</strong> synced to BPM.
                    </li>
                    <li>
                      <strong>Live Pitch Mic:</strong> Start the Pitch Monitor to verify exact <code>±0¢</code> intonation stability in real time.
                    </li>
                  </ol>
                </div>

                <div
                  className="rounded-xl p-3.5 space-y-2"
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <h3 className="font-bold text-sm" style={{ color: 'var(--accent-tali)' }}>
                    3. Bandish Studio, Paltas &amp; Setlists
                  </h3>
                  <ol className="space-y-1.5 list-decimal pl-4" style={{ color: 'var(--text-secondary)' }}>
                    <li>
                      <strong>Beginner Starters:</strong> Filter by <em>Beginner</em> &amp; <em>Slow (≤75 BPM)</em> for pure <code>1× Barabar</code> step-by-step Kaydas (<code>48–60 BPM</code>) with <code>0.5× Thah</code> playback.
                    </li>
                    <li>
                      <strong>Guru Warm-Up Drills (Practice):</strong> Open the collapsible Warm-Up drawer to loop hand-speed drills with a <code>21× / 108× / 1000×</code> cycle counter.
                    </li>
                    <li>
                      <strong>Lesson / Concert Setlist Queue:</strong> Tap the list icon on sidebar cards (or <em>Load Beginner Trio</em>) to play consecutive pieces cleanly in one continuous solo.
                    </li>
                    <li>
                      <strong>Edit &amp; Auto-Paltas:</strong> Toggle <em>Edit Mode</em> to type phonetic English/Kannada/Hindi bols, mirror Bhari→Khali, or auto-generate grammatical Paltas &amp; Tihais.
                    </li>
                  </ol>
                </div>

                <div
                  className="rounded-xl p-3.5 space-y-2"
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <h3 className="font-bold text-sm" style={{ color: 'var(--text-primary)' }}>
                    4. Tools, Coach &amp; Notebook Archive
                  </h3>
                  <ul className="space-y-1.5 list-disc pl-4" style={{ color: 'var(--text-secondary)' }}>
                    <li>
                      <strong>Tihai Calculator:</strong> Compute exact Damdar, Bedam, 3×3 Chakradar, and Kamaali Chakradar math starting from any Matra.
                    </li>
                    <li>
                      <strong>Dayan Pitch Tuner &amp; Match-My-Tabla:</strong> Strike open <em>Na</em> on your Tabla to match the app pitch (or use Syahi/Gatta strike guidance to tune cleanly).
                    </li>
                    <li>
                      <strong>Mic Laya Coach &amp; Custom WAVs:</strong> Measure millisecond timing accuracy against Lehra, record takes, or swap individual studio strokes with your own drum recordings.
                    </li>
                    <li>
                      <strong>Notebook OCR &amp; Full Backups:</strong> Scan handwritten notes via photo/PDF, or export/restore all compositions, Custom Taals, Prakars, Endings &amp; Diary logs via <code>.json</code>.
                    </li>
                  </ul>
                </div>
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
                <div
                  className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px]"
                  style={{ color: 'var(--text-secondary)' }}
                >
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

              <div
                className="rounded-xl p-3.5 space-y-1.5"
                style={{
                  backgroundColor: 'var(--accent-tali-soft)',
                  border: '1px solid var(--accent-tali)',
                }}
              >
                <div className="flex items-center gap-1.5 font-bold" style={{ color: 'var(--accent-tali)' }}>
                  <Headphones className="w-4 h-4" />
                  <span>Audio Profiles &amp; Samsung / Android Speaker Tip</span>
                </div>
                <ul className="space-y-1 list-disc pl-4 text-[11px]" style={{ color: 'var(--text-primary)' }}>
                  <li>
                    <strong>Phone Speaker Profile</strong> (Studio Sound → <em>Phone Speaker</em>): Trims sub-68 Hz rumble, adds warm 215 Hz Bayan harmonic presence, levels consecutive <code>Ge</code> strokes, and centers bass evenly across small phone speakers.
                  </li>
                  <li>
                    <strong>Dry Earphones Profile</strong>: Ideal for studio headphones/IEMs — tight minimal reverb so fast <code>TiRaKiTa</code> &amp; closed strokes stay razor-sharp.
                  </li>
                  <li>
                    <strong>Samsung Galaxy Phones:</strong> If using built-in phone speakers, keep <strong>Dolby Atmos OFF</strong> in Android Quick Settings to avoid heavy system bass pumping.
                  </li>
                </ul>
              </div>
            </div>
          )}

          {tab === 'shortcuts' && (
            <div className="space-y-3">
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

              <div
                className="rounded-xl p-3 space-y-1 text-[11px]"
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  border: '1px solid var(--border-subtle)',
                  color: 'var(--text-secondary)',
                }}
              >
                <div className="font-bold" style={{ color: 'var(--text-primary)' }}>
                  Offline Use, Exports &amp; Sharing
                </div>
                <p>
                  • Works 100% offline in Android APK or installed PWA (with automatic <strong>Screen Wake Lock</strong> while playing).{' '}
                  • Export loop tracks or complete Tihai-resolved accompaniments as <strong>.WAV</strong>, print multi-script notation booklets as <strong>PDF</strong>, or copy compact shareable Bandish links.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
