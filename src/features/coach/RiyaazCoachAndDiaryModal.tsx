import React, { useEffect, useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import {
  Activity,
  Award,
  CircleDot,
  Download,
  Flame,
  Mic,
  MicOff,
  Play,
  RotateCcw,
  Sliders,
  Square,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { MicCoachStats, riyaazMicCoach } from '../../audio/riyaazCoachMic';
import { riyaazEngine } from '../../audio/riyaazEngine';
import { formatNumberInScript, UI_STRINGS } from '../../core/i18n/i18n';
import { ScriptCode } from '../../core/scripts/bolDictionary';
import { compositionRepo, computeStreakDays, db } from '../../db/repository';

interface RiyaazCoachAndDiaryModalProps {
  script: ScriptCode;
  activeTitle: string;
  activeTaalId: string;
  bpm: number;
  initialTab?: 'mic' | 'diary' | 'strokes';
  onClose?: () => void;
}

const CUSTOMIZABLE_STROKES = [
  { id: 'na', label: 'Na / Ta (Dayan Kinar)' },
  { id: 'tin', label: 'Tin (Dayan Maidan)' },
  { id: 'tun', label: 'Tun (Dayan Open)' },
  { id: 'ti', label: 'Ti (Closed Syahi)' },
  { id: 'ge', label: 'Ge (Bayan Bass Gumak)' },
  { id: 'ke', label: 'Ke / Ka (Bayan Closed)' },
  { id: 'kat', label: 'Kat (Bayan Sharp Slap)' },
];

export const RiyaazCoachAndDiaryModal: React.FC<RiyaazCoachAndDiaryModalProps> = ({
  script,
  activeTitle,
  activeTaalId,
  bpm,
  initialTab = 'mic',
  onClose,
}) => {
  const t = UI_STRINGS[script];
  const scriptClass =
    script === 'kn' ? 'script-kn' : script === 'hi' ? 'script-hi' : 'script-en';
  const [tab, setTab] = useState<'mic' | 'diary' | 'strokes'>(initialTab);
  const [strokeUploadMsg, setStrokeUploadMsg] = useState<string | null>(null);
  const [micStats, setMicStats] = useState<MicCoachStats>({
    isListening: false,
    isRecordingTake: false,
    isCalibrating: false,
    calibrationSamplesCollected: 0,
    latencyCompensationMs: 64,
    recordWithAccompaniment: true,
    accompanimentMixLevel: 0.72,
    lastOffsetMs: null,
    stabilityPct: 100,
    detectedHits: 0,
    inputLevel: 0,
    error: null,
  });

  useEffect(() => {
    return riyaazMicCoach.subscribe(setMicStats);
  }, []);

  useEffect(() => {
    if (tab !== 'mic') {
      riyaazMicCoach.stopAll();
    }
    return () => {
      riyaazMicCoach.stopAll();
    };
  }, [tab]);

  const allLogs = useLiveQuery(
    () => db.riyaazLogs.orderBy('createdAt').reverse().toArray(),
    []
  );
  const logs = allLogs?.slice(0, 50);
  const takes = useLiveQuery(
    () => db.practiceTakes.orderBy('createdAt').reverse().toArray(),
    []
  );
  const customStrokes = useLiveQuery(() => db.customStrokes.toArray(), []);

  const totalMinutes = Math.round(
    (allLogs?.reduce((acc, l) => acc + l.durationSec, 0) ?? 0) / 60
  );
  const totalAvartans = allLogs?.reduce((acc, l) => acc + l.avartansPlayed, 0) ?? 0;
  const streakDays = computeStreakDays(allLogs ?? []);
  const peakBpm = allLogs?.reduce((mx, l) => Math.max(mx, l.maxBpm), 0) ?? 0;

  const playSavedTake = (blob: Blob) => {
    const url = URL.createObjectURL(blob);
    const audio = new Audio(url);
    void audio.play();
    audio.onended = () => URL.revokeObjectURL(url);
  };

  // Visual gauge needle position (-60ms .. +60ms -> 0% .. 100%)
  const clampedOffset =
    micStats.lastOffsetMs !== null
      ? Math.max(-60, Math.min(60, micStats.lastOffsetMs))
      : 0;
  const needleLeftPct = 50 + (clampedOffset / 60) * 46;

  return (
    <div
      className="rounded-2xl p-5 sm:p-6 space-y-5 pb-28"
      style={{
        backgroundColor: 'var(--bg-surface)',
        border: '1px solid var(--border-subtle)',
      }}
    >
      {/* Header & Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          className="grid grid-cols-3 sm:inline-flex items-center rounded-xl p-1 gap-1 w-full sm:w-auto"
          style={{
            backgroundColor: 'var(--bg-elevated)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          <button
            type="button"
            onClick={() => setTab('mic')}
            className={`inline-flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-1.5 rounded-lg text-[10.5px] sm:text-xs font-bold leading-tight text-center ${scriptClass}`}
            style={{
              backgroundColor: tab === 'mic' ? 'var(--bg-surface)' : 'transparent',
              color: tab === 'mic' ? 'var(--accent-sam)' : 'var(--text-secondary)',
            }}
          >
            <Mic className="w-3.5 h-3.5 shrink-0" />
            <span>{t.coachSubMic}</span>
          </button>

          <button
            type="button"
            onClick={() => setTab('diary')}
            className={`inline-flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-1.5 rounded-lg text-[10.5px] sm:text-xs font-bold leading-tight text-center ${scriptClass}`}
            style={{
              backgroundColor: tab === 'diary' ? 'var(--bg-surface)' : 'transparent',
              color: tab === 'diary' ? 'var(--accent-sam)' : 'var(--text-secondary)',
            }}
          >
            <Flame className="w-3.5 h-3.5 shrink-0" />
            <span>{t.coachSubDiary}</span>
          </button>

          <button
            type="button"
            onClick={() => setTab('strokes')}
            className={`inline-flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-1.5 rounded-lg text-[10.5px] sm:text-xs font-bold leading-tight text-center ${scriptClass}`}
            style={{
              backgroundColor: tab === 'strokes' ? 'var(--bg-surface)' : 'transparent',
              color: tab === 'strokes' ? 'var(--accent-sam)' : 'var(--text-secondary)',
            }}
          >
            <Upload className="w-3.5 h-3.5 shrink-0" />
            <span>{t.coachSubStrokes}</span>
          </button>
        </div>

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

      {/* TAB 1: Real-Time Microphone Laya Timing Coach & Take Recorder */}
      {tab === 'mic' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div
            className="rounded-xl p-5 space-y-4"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className={`font-classic text-2xl font-bold ${scriptClass}`}>
                  {t.coachMeterTitle}
                </h3>
                <p className={`text-xs ${scriptClass}`} style={{ color: 'var(--text-secondary)' }}>
                  {t.coachMeterSub}
                </p>
              </div>
            </div>

            {micStats.error && (
              <div
                className="rounded-lg p-2.5 text-xs font-semibold"
                style={{
                  backgroundColor: 'var(--accent-sam-soft)',
                  color: 'var(--accent-sam)',
                }}
              >
                {micStats.error}
              </div>
            )}

            {/* Laya Timing Gauge */}
            <div
              className="rounded-xl p-4 space-y-3"
              style={{
                backgroundColor: 'var(--bg-surface)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <div className="flex items-center justify-between gap-2 text-[10.5px] sm:text-[11px] font-bold">
                <span className="whitespace-nowrap" style={{ color: 'var(--accent-tali)' }}>
                  ← Early <span className="hidden sm:inline">(Rushing)</span>
                </span>
                <span className="whitespace-nowrap" style={{ color: 'var(--accent-sam)' }}>
                  0ms · Sam
                </span>
                <span className="whitespace-nowrap" style={{ color: 'var(--accent-khali)' }}>
                  Late <span className="hidden sm:inline">(Dragging)</span> →
                </span>
              </div>

              <div
                className="relative h-4 rounded-full overflow-hidden"
                style={{ backgroundColor: 'var(--bg-elevated)' }}
              >
                <div
                  className="absolute top-0 bottom-0 left-1/2 w-0.5 -translate-x-1/2"
                  style={{ backgroundColor: 'var(--accent-sam)' }}
                />
                {micStats.isListening && (
                  <div
                    className="absolute top-0.5 bottom-0.5 w-3 rounded-full -translate-x-1/2 transition-all duration-75"
                    style={{
                      left: `${needleLeftPct}%`,
                      backgroundColor:
                        Math.abs(clampedOffset) <= 18
                          ? '#16A34A'
                          : 'var(--accent-sam)',
                    }}
                  />
                )}
              </div>

              <div className="grid grid-cols-3 gap-2 text-center pt-1">
                <div>
                  <div className="text-[10.5px]" style={{ color: 'var(--text-muted)' }}>
                    Last Hit Offset
                  </div>
                  <div className="text-base font-mono-beat font-bold">
                    {micStats.lastOffsetMs !== null
                      ? `${micStats.lastOffsetMs > 0 ? '+' : ''}${micStats.lastOffsetMs} ms`
                      : '—'}
                  </div>
                </div>
                <div>
                  <div className="text-[10.5px]" style={{ color: 'var(--text-muted)' }}>
                    Laya Stability
                  </div>
                  <div
                    className="text-base font-mono-beat font-bold"
                    style={{ color: 'var(--accent-sam)' }}
                  >
                    {micStats.stabilityPct}%
                  </div>
                </div>
                <div>
                  <div className="text-[10.5px]" style={{ color: 'var(--text-muted)' }}>
                    Strokes Detected
                  </div>
                  <div className="text-base font-mono-beat font-bold">
                    {micStats.detectedHits}
                  </div>
                </div>
              </div>
            </div>

            {/* Acoustic Speaker-to-Mic Latency Compensation & 1-Click Auto-Calibrate */}
            <div
              className="rounded-xl p-3 space-y-2"
              style={{
                backgroundColor: 'var(--bg-surface)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold">
                  <Sliders className="w-3.5 h-3.5" style={{ color: 'var(--accent-sam)' }} />
                  <span>
                    Speaker→Mic Latency Offset: {micStats.latencyCompensationMs} ms
                  </span>
                </span>

                <button
                  type="button"
                  onClick={() => {
                    riyaazEngine.setTablaEnabled(true);
                    riyaazEngine.ensurePlaying();
                    void riyaazMicCoach.startAutoCalibration();
                  }}
                  className="px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors"
                  style={{
                    backgroundColor: micStats.isCalibrating
                      ? 'var(--accent-sam)'
                      : 'var(--bg-elevated)',
                    color: micStats.isCalibrating ? '#ffffff' : 'var(--accent-sam)',
                    border: '1px solid var(--accent-sam)',
                  }}
                >
                  {micStats.isCalibrating
                    ? `Calibrating (${micStats.calibrationSamplesCollected}/6 beats)...`
                    : 'Auto-Calibrate (0ms Lock)'}
                </button>
              </div>

              <div className="flex items-center gap-2.5">
                <input
                  type="range"
                  min={0}
                  max={220}
                  step={1}
                  value={micStats.latencyCompensationMs}
                  onChange={(e) =>
                    riyaazMicCoach.setLatencyCompensationMs(Number(e.target.value))
                  }
                  className="w-full accent-[var(--accent-sam)]"
                />
              </div>
              <p className="text-[10.5px]" style={{ color: 'var(--text-muted)' }}>
                Play the Taal on speaker and click <strong>Auto-Calibrate</strong> — measures exact speaker-to-mic round-trip delay so on-beat strokes read 0 ms.
              </p>
            </div>

            {/* iShala-Style Mixed Session Recording Controls (Physical Tabla Mic + App Lehra/Tanpura!) */}
            <div
              className="rounded-xl p-3 space-y-2"
              style={{
                backgroundColor: 'var(--bg-surface)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <label className="flex items-center justify-between gap-2 text-xs font-bold cursor-pointer">
                <span>Mix App Lehra &amp; Tanpura into Recorded Take</span>
                <input
                  type="checkbox"
                  checked={micStats.recordWithAccompaniment}
                  onChange={(e) =>
                    riyaazMicCoach.setRecordWithAccompaniment(e.target.checked)
                  }
                  className="accent-[var(--accent-sam)] w-4 h-4"
                />
              </label>
              {micStats.recordWithAccompaniment && (
                <div className="flex items-center justify-between gap-2.5 text-[11px]">
                  <span style={{ color: 'var(--text-secondary)' }}>
                    Accompaniment Balance:
                  </span>
                  <input
                    type="range"
                    min={0.1}
                    max={1.1}
                    step={0.05}
                    value={micStats.accompanimentMixLevel}
                    onChange={(e) =>
                      riyaazMicCoach.setAccompanimentMixLevel(
                        Number(e.target.value)
                      )
                    }
                    className="flex-1 accent-[var(--accent-tali)]"
                  />
                  <span className="font-mono-beat w-10 text-right">
                    {Math.round(micStats.accompanimentMixLevel * 100)}%
                  </span>
                </div>
              )}
            </div>

            {/* Mic Action Buttons */}
            <div className="flex flex-wrap items-center gap-2.5">
              {!micStats.isListening ? (
                <button
                  type="button"
                  onClick={() => void riyaazMicCoach.startListening(false)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold text-white ${scriptClass}`}
                  style={{ backgroundColor: 'var(--accent-sam)' }}
                >
                  <Activity className="w-4 h-4" />
                  <span>{t.coachStartMicBtn}</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => riyaazMicCoach.stopAll()}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold ${scriptClass}`}
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    color: 'var(--text-primary)',
                    border: '1px solid var(--border-strong)',
                  }}
                >
                  <MicOff className="w-4 h-4" />
                  <span>{t.coachStopMicBtn}</span>
                </button>
              )}

              {!micStats.isRecordingTake ? (
                <button
                  type="button"
                  onClick={async () => {
                    if (!micStats.isListening) {
                      await riyaazMicCoach.startListening(true);
                    } else {
                      riyaazMicCoach.startTakeRecordingInternal();
                    }
                  }}
                  className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold ${scriptClass}`}
                  style={{
                    backgroundColor: 'var(--accent-tali-soft)',
                    color: 'var(--accent-tali)',
                    border: '1px solid var(--accent-tali)',
                  }}
                >
                  <CircleDot className="w-4 h-4" />
                  <span>{t.coachRecordTakeBtn}</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() =>
                    void riyaazMicCoach.stopTakeRecording(
                      activeTitle,
                      activeTaalId,
                      bpm
                    )
                  }
                  className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold text-white ${scriptClass}`}
                  style={{ backgroundColor: '#DC2626' }}
                >
                  <Square className="w-3.5 h-3.5 fill-current" />
                  <span>{t.coachSaveTakeBtn}</span>
                </button>
              )}
            </div>
          </div>

          {/* Saved Practice Takes List */}
          <div
            className="rounded-xl p-5 space-y-3"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <h3 className={`font-classic text-2xl font-bold ${scriptClass}`}>
              {t.coachSavedTakesTitle} ({formatNumberInScript(takes?.length ?? 0, script)})
            </h3>
            {!takes || takes.length === 0 ? (
              <p className={`text-xs py-8 text-center ${scriptClass}`} style={{ color: 'var(--text-muted)' }}>
                {t.coachNoTakesHint}
              </p>
            ) : (
              <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                {takes.map((tk) => (
                  <div
                    key={tk.id}
                    className="flex items-center justify-between rounded-xl p-3"
                    style={{
                      backgroundColor: 'var(--bg-surface)',
                      border: '1px solid var(--border-subtle)',
                    }}
                  >
                    <div>
                      <div className="text-xs font-bold">{tk.title}</div>
                      <div className="text-[11px] font-mono-beat" style={{ color: 'var(--text-muted)' }}>
                        {tk.bpm} BPM · {tk.durationSec}s · Laya {tk.layaStabilityPct ?? 100}%
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => playSavedTake(tk.audioBlob)}
                        className="px-3 py-1.5 rounded-lg text-xs font-bold text-white inline-flex items-center gap-1"
                        style={{ backgroundColor: 'var(--accent-sam)' }}
                      >
                        <Play className="w-3 h-3 fill-current" />
                        <span>Play</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          const url = URL.createObjectURL(tk.audioBlob);
                          const ext = tk.audioBlob.type.includes('mp4')
                            ? 'm4a'
                            : tk.audioBlob.type.includes('ogg')
                              ? 'ogg'
                              : 'webm';
                          const safeTitle = tk.title
                            .trim()
                            .replace(/[\\/:*?"<>|]+/g, '-')
                            .replace(/\s+/g, '-');
                          const a = document.createElement('a');
                          a.href = url;
                          a.download = `${safeTitle || 'riyaaz-take'}-${tk.bpm}bpm.${ext}`;
                          a.click();
                          window.setTimeout(() => URL.revokeObjectURL(url), 1500);
                        }}
                        className="p-1.5 rounded-lg"
                        style={{
                          backgroundColor: 'var(--bg-elevated)',
                          color: 'var(--text-primary)',
                        }}
                        title="Download Recorded Take"
                      >
                        <Download className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => void compositionRepo.deletePracticeTake(tk.id)}
                        className="p-1.5 rounded-lg"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: Riyaaz Diary, Daily Streak & Max BPM Progress */}
      {tab === 'diary' && (
        <div className="space-y-5">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { label: t.diaryStreakLabel, value: `${formatNumberInScript(streakDays, script)}`, icon: Flame },
              { label: t.diaryMinutesLabel, value: `${formatNumberInScript(totalMinutes, script)}m`, icon: Activity },
              { label: t.diaryAvartansLabel, value: formatNumberInScript(totalAvartans, script), icon: RotateCcw },
              { label: t.diaryPeakBpmLabel, value: peakBpm ? `${formatNumberInScript(peakBpm, script)}` : '—', icon: Award },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl p-4"
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <div className={`text-[11px] font-semibold ${scriptClass}`} style={{ color: 'var(--text-muted)' }}>
                  {stat.label}
                </div>
                <div className={`font-classic text-2xl font-bold mt-1 ${scriptClass}`} style={{ color: 'var(--accent-sam)' }}>
                  {stat.value}
                </div>
              </div>
            ))}
          </div>

          <div
            className="rounded-xl p-4 space-y-2"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <div className={`text-xs font-bold ${scriptClass}`}>
              {t.diaryRecentSessionsTitle}
            </div>
            {!logs || logs.length === 0 ? (
              <p className="text-xs py-6 text-center" style={{ color: 'var(--text-muted)' }}>
                Practice any Taal, Kayda, or Rela for at least 6 seconds and stop—your session & max BPM will automatically log here!
              </p>
            ) : (
              <div className="space-y-1.5 max-h-60 overflow-y-auto">
                {logs.map((l) => (
                  <div
                    key={l.id}
                    className="flex items-center justify-between rounded-lg px-3 py-2 text-xs"
                    style={{ backgroundColor: 'var(--bg-surface)' }}
                  >
                    <div>
                      <span className="font-bold">{l.compositionTitle}</span>
                      <span className="ml-2 text-[11px]" style={{ color: 'var(--text-muted)' }}>
                        {l.dateKey}
                      </span>
                    </div>
                    <div className="font-mono-beat text-[11px]" style={{ color: 'var(--text-secondary)' }}>
                      {l.avartansPlayed} cycles · {l.durationSec}s · Max {l.maxBpm} BPM
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 3: Custom Personal Tabla .WAV Stroke Importer */}
      {tab === 'strokes' && (
        <div className="space-y-3">
          <p className={`text-xs ${scriptClass}`} style={{ color: 'var(--text-secondary)' }}>
            {t.strokesIntro}
          </p>
          {strokeUploadMsg && (
            <div
              className="rounded-xl px-3 py-2 text-xs font-semibold"
              style={{
                backgroundColor: 'var(--accent-sam-soft)',
                color: 'var(--accent-sam)',
                border: '1px solid var(--accent-sam)',
              }}
            >
              {strokeUploadMsg}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {CUSTOMIZABLE_STROKES.map((st) => {
              const customRec = customStrokes?.find((c) => c.category === st.id);
              return (
                <div
                  key={st.id}
                  className="rounded-xl p-3.5 flex items-center justify-between gap-2"
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <div>
                    <div className="text-xs font-bold">{st.label}</div>
                    <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                      {customRec ? `Custom: ${customRec.fileName}` : 'WAV'}
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <label
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${scriptClass}`}
                      style={{
                        backgroundColor: 'var(--bg-surface)',
                        color: 'var(--accent-sam)',
                        border: '1px solid var(--border-subtle)',
                      }}
                    >
                      {t.strokesUploadBtn}
                      <input
                        type="file"
                        accept="audio/*"
                        className="hidden"
                        onChange={async (e) => {
                          const input = e.target;
                          const f = input.files?.[0];
                          if (!f) return;
                          try {
                            setStrokeUploadMsg(null);
                            await riyaazEngine.applyCustomStrokeBlob(st.id, f.name, f);
                            setStrokeUploadMsg(`✓ Loaded custom ${st.id}: ${f.name}`);
                          } catch {
                            setStrokeUploadMsg(
                              `Could not decode "${f.name}". Please upload a valid .wav or audio file.`
                            );
                          } finally {
                            input.value = '';
                          }
                        }}
                      />
                    </label>
                    {customRec && (
                      <button
                        type="button"
                        onClick={() => void riyaazEngine.resetCustomStroke(st.id)}
                        className="p-1.5 rounded-lg text-xs"
                        style={{ color: 'var(--text-muted)' }}
                        title="Restore default studio sample"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
