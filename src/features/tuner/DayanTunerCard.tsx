import React, { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  Mic,
  MicOff,
  Music2,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { dayanPitchTuner, DayanTunerReading } from '../../audio/dayanPitchTuner';
import { riyaazEngine } from '../../audio/riyaazEngine';
import {
  formatPitchShrutiSummary,
  getFineTunedPitchHz,
  PITCH_NAMES,
  PitchName,
  SHRUTI_REFERENCE_BY_PITCH,
} from '../../audio/tanpuraDrone';
import { formatNumberInScript, UI_STRINGS } from '../../core/i18n/i18n';
import { ScriptCode } from '../../core/scripts/bolDictionary';

interface DayanTunerCardProps {
  script: ScriptCode;
  pitch: PitchName;
  fineTuneCents?: number;
  concertRefHz?: 440 | 432;
  tanpuraOn: boolean;
  onSetPitch: (pitch: PitchName, fineTuneCents?: number) => void;
  onSetFineTuneCents?: (cents: number) => void;
  onToggleTanpura: () => void;
  onNotify?: (msg: string) => void;
}

const TUNER_GUIDE_COPY: Record<
  ScriptCode,
  {
    subtitle: string;
    refToneBtn: string;
    startMic: string;
    gajraLabel: string;
    gajraSub: string;
    gattaLabel: string;
    gattaSub: string;
    syahiLabel: string;
    idleHintTitle: string;
    idleHintBody: string;
    inTuneTitle: string;
    inTuneBody: string;
    fineFlatTitle: string;
    fineFlatBody: string;
    fineSharpTitle: string;
    fineSharpBody: string;
    majorFlatTitle: string;
    majorFlatBody: string;
    majorSharpTitle: string;
    majorSharpBody: string;
  }
> = {
  en: {
    subtitle:
      'Strike open Kinar (Na) or Maidan (Tin) on your Tabla. The guide below tells you whether to hit the Side Wooden Peg (Major) or Top Braided Rim (Fine).',
    refToneBtn: 'Hear Sa (Na)',
    startMic: 'Start Tuner Mic',
    gajraLabel: 'Gajra (Top Braided Rim)',
    gajraSub: 'Next to skin · FINE TUNE (±4c to ±25c)',
    gattaLabel: 'Gatta (Side Wooden Pegs)',
    gattaSub: 'Under straps · MAJOR TUNE (> ±25c)',
    syahiLabel: 'Syahi & Skin (Never hammer here)',
    idleHintTitle: 'Ready to Tune — Strike Open "Na" on the Outer Ring',
    idleHintBody:
      'Use Side Wooden Pegs (Gatta) only when far off (> 25 cents). Once close, tap ONLY the Top Braided Leather Rim (Gajra) next to the drumhead.',
    inTuneTitle: '✓ Locked to Sa! (Sam-Sur)',
    inTuneBody:
      'Pitch matches Sa within ±4 cents! Tap "Na" at 4 opposite points around the rim — if one side sounds lower, gently tap the Gajra (top braided rim) down on that side.',
    fineFlatTitle: 'FINE TUNE UP: Tap Top Braided Rim (Gajra) DOWN ↓',
    fineFlatBody:
      'You are close to Sa! Do NOT hit the wooden side peg (it will overshoot). Gently tap DOWN on top of the thick braided leather ring (Gajra) right next to the skin.',
    fineSharpTitle: 'FINE TUNE DOWN: Tap Under Top Braided Rim (Gajra) UP ↑',
    fineSharpBody:
      'Slightly sharp! Place the flat edge of your hammer under the outer lip of the braided leather rim (Gajra) next to the skin and tap gently UPWARD.',
    majorFlatTitle: 'MAJOR TUNE UP: Strike Side Wooden Peg (Gatta) DOWN ↓↓',
    majorFlatBody:
      'More than 25 cents flat. Strike DOWN on top of a cylindrical wooden peg (Gatta) under the vertical leather straps on the side of the Tabla.',
    majorSharpTitle: 'MAJOR TUNE DOWN: Strike Side Wooden Peg (Gatta) UP ↑↑',
    majorSharpBody:
      'More than 25 cents sharp. Tap UPWARD from underneath a cylindrical wooden peg (Gatta) on the side of the Tabla to loosen strap tension.',
  },
  kn: {
    subtitle:
      'ನಿಮ್ಮ ದಾಯನ್ ಮೇಲೆ ತೆರೆದ "ನಾ" ಅಥವಾ "ತಿನ್" ಬಾರಿಸಿ. ಕೆಳಗಿನ ಚಿತ್ರವು ಗಟ್ಟ (ಮರದ ಗೂಟ) ಅಥವಾ ಗಜ್ರಾ (ಮೇಲಿನ ಹೆಣೆದ ಅಂಚು) ಯಾವುದನ್ನು ತಟ್ಟಬೇಕೆಂದು ತೋರಿಸುತ್ತದೆ.',
    refToneBtn: 'ಸ (ನಾ) ಕೇಳಿ',
    startMic: 'ಟ್ಯೂನರ್ ಮೈಕ್ ಪ್ರಾರಂಭಿಸಿ',
    gajraLabel: 'ಗಜ್ರಾ (ಮೇಲಿನ ಹೆಣೆದ ಚರ್ಮದ ಅಂಚು)',
    gajraSub: 'ಚರ್ಮದ ಪಕ್ಕದ ಉಂಗುರ · ಸೂಕ್ಷ್ಮ ಶ್ರುತಿ (±4c–25c)',
    gattaLabel: 'ಗಟ್ಟ (ಬದಿಯ ಮರದ ಗೂಟಗಳು)',
    gattaSub: 'ಬಾರುಗಳ ಕೆಳಗೆ · ದೊಡ್ಡ ಶ್ರುತಿ (> ±25c)',
    syahiLabel: 'ಶಾಯಿ ಮತ್ತು ಚರ್ಮ (ಇಲ್ಲಿ ಸುತ್ತಿಗೆಯಿಂದ ಹೊಡೆಯಬೇಡಿ)',
    idleHintTitle: 'ಶ್ರುತಿಗೆ ಸಿದ್ಧ — ದಾಯನ್ ಅಂಚಿನಲ್ಲಿ ತೆರೆದ "ನಾ" ನುಡಿಸಿ',
    idleHintBody:
      'ಶ್ರುತಿ ಬಹಳ ದೂರವಿದ್ದರೆ (> 25c) ಬದಿಯ ಮರದ ಗೂಟ (ಗಟ್ಟ) ತಟ್ಟಿ. ಹತ್ತಿರ ಬಂದ ನಂತರ ಚರ್ಮದ ಪಕ್ಕದ ಹೆಣೆದ ಅಂಚನ್ನು (ಗಜ್ರಾ) ಮಾತ್ರ ಹಗುರವಾಗಿ ತಟ್ಟಿ.',
    inTuneTitle: '✓ ಸಮ್-ಸುರ್! ಶ್ರುತಿ ಸರಿಯಾಗಿದೆ',
    inTuneBody:
      'ನಿಮ್ಮ ದಾಯನ್ "ಸ" ಶ್ರುತಿಗೆ ನಿಖರವಾಗಿ ಹೊಂದಿದೆ! ಸುತ್ತಲೂ ೪ ಕಡೆ "ನಾ" ನುಡಿಸಿ ಸಮಾನ ಶ್ರುತಿ ಪರೀಕ್ಷಿಸಿ.',
    fineFlatTitle: 'ಸೂಕ್ಷ್ಮ ಶ್ರುತಿ (ಮೇಲಕ್ಕೆ): ಮೇಲಿನ ಹೆಣೆದ ಅಂಚು (ಗಜ್ರಾ) ಕೆಳಕ್ಕೆ ತಟ್ಟಿ ↓',
    fineFlatBody:
      'ಶ್ರುತಿ ಹತ್ತಿರದಲ್ಲಿದೆ! ಮರದ ಗೂಟ (ಗಟ್ಟ) ಹೊಡೆಯಬೇಡಿ. ಚರ್ಮದ ಪಕ್ಕದ ದಪ್ಪ ಹೆಣೆದ ಅಂಚಿನ (ಗಜ್ರಾ) ಮೇಲ್ಭಾಗವನ್ನು ಸುತ್ತಿಗೆಯಿಂದ ಹಗುರವಾಗಿ ಕೆಳಕ್ಕೆ ತಟ್ಟಿ.',
    fineSharpTitle: 'ಸೂಕ್ಷ್ಮ ಶ್ರುತಿ (ಇಳಿಸಲು): ಮೇಲಿನ ಹೆಣೆದ ಅಂಚು (ಗಜ್ರಾ) ಮೇಲಕ್ಕೆ ತಟ್ಟಿ ↑',
    fineSharpBody:
      'ಶ್ರುತಿ ಸ್ವಲ್ಪ ಹೆಚ್ಚಾಗಿದೆ! ಚರ್ಮದ ಪಕ್ಕದ ಹೆಣೆದ ಅಂಚಿನ (ಗಜ್ರಾ) ಕೆಳಭಾಗದಿಂದ ಹಗುರವಾಗಿ ಮೇಲಕ್ಕೆ ತಟ್ಟಿ.',
    majorFlatTitle: 'ದೊಡ್ಡ ಶ್ರುತಿ (ಮೇಲಕ್ಕೆ): ಬದಿಯ ಮರದ ಗೂಟ (ಗಟ್ಟ) ಕೆಳಕ್ಕೆ ಹೊಡೆಯಿರಿ ↓↓',
    majorFlatBody:
      'ಶ್ರುತಿ ಸಾಕಷ್ಟು ಕಡಿಮೆಯಿದೆ (> 25c). ತಬಲಾದ ಬದಿಯಲ್ಲಿರುವ ಮರದ ಗೂಟವನ್ನು (ಗಟ್ಟ) ಸುತ್ತಿಗೆಯಿಂದ ಕೆಳಕ್ಕೆ ತಟ್ಟಿ.',
    majorSharpTitle: 'ದೊಡ್ಡ ಶ್ರುತಿ (ಇಳಿಸಲು): ಬದಿಯ ಮರದ ಗೂಟ (ಗಟ್ಟ) ಮೇಲಕ್ಕೆ ತಟ್ಟಿ ↑↑',
    majorSharpBody:
      'ಶ್ರುತಿ ಸಾಕಷ್ಟು ಹೆಚ್ಚಾಗಿದೆ (> 25c). ತಬಲಾದ ಬದಿಯಲ್ಲಿರುವ ಮರದ ಗೂಟದ (ಗಟ್ಟ) ಕೆಳಭಾಗದಿಂದ ಮೇಲಕ್ಕೆ ತಟ್ಟಿ ಸಡಿಲಗೊಳಿಸಿ.',
  },
  hi: {
    subtitle:
      'अपने दाएँ तबले पर खुला "ना" या "तिन" बजाएँ। नीचे का चित्र स्पष्ट दिखाएगा कि गट्टा (लकड़ी की गिट्टी) मारना है या गजरा (ऊपरी गुँथा किनारा)।',
    refToneBtn: 'सा (ना) सुनें',
    startMic: 'ट्यूनर माइक चलाएँ',
    gajraLabel: 'गजरा (ऊपरी गुँथा चमड़े का घेरा)',
    gajraSub: 'चाँटी के पास · सूक्ष्म ट्यूनिंग (±4c से ±25c)',
    gattaLabel: 'गट्टा (बगल की लकड़ी की गिट्टियाँ)',
    gattaSub: 'तस्मों के नीचे · मुख्य ट्यूनिंग (> ±25c)',
    syahiLabel: 'स्याही व मैदान (यहाँ हथौड़ी कभी न मारें)',
    idleHintTitle: 'ट्यूनिंग के लिए तैयार — चाँटी पर खुला "ना" बजाएँ',
    idleHintBody:
      'जब सुर बहुत दूर हो (> 25c) तभी बगल के लकड़ी के गट्टे पर हथौड़ी चलाएँ। सुर करीब आने पर केवल ऊपरी गुँथे घेरे (गजरा) को हल्के से ठोकें।',
    inTuneTitle: '✓ सम-सुर! सा से मिल गया',
    inTuneBody:
      'आपका तबला सा से सटीक मिल चुका है! चारों दिशाओं में चाँटी पर "ना" बजाकर बराबर खिंचाव जाँच लें।',
    fineFlatTitle: 'सूक्ष्म चढ़ाव: ऊपरी गुँथे घेरे (गजरा) को ऊपर से नीचे ठोकें ↓',
    fineFlatBody:
      'सुर बहुत करीब है! लकड़ी के गट्टे को न छेड़ें। पुड़ी/चाँटी के ठीक बाहर गुँथे हुए घेरे (गजरा) पर हथौड़ी से हल्का नीचे की ओर मारें।',
    fineSharpTitle: 'सूक्ष्म उतार: ऊपरी गुँथे घेरे (गजरा) को नीचे से ऊपर ठोकें ↑',
    fineSharpBody:
      'सुर थोड़ा ऊँचा है! गुँथे हुए घेरे (गजरा) के निचले किनारे पर हथौड़ी लगाकर हल्के से ऊपर की ओर उठाएँ।',
    majorFlatTitle: 'मुख्य चढ़ाव: बगल के लकड़ी के गट्टे को नीचे ठोकें ↓↓',
    majorFlatBody:
      'सुर 25 cents से अधिक नीचा है। तबले के बगल में तस्मों के नीचे लगी लकड़ी की गिट्टी (गट्टा) को ऊपर से नीचे मारें।',
    majorSharpTitle: 'मुख्य उतार: बगल के लकड़ी के गट्टे को नीचे से ऊपर ठोकें ↑↑',
    majorSharpBody:
      'सुर 25 cents से अधिक ऊँचा है। बगल की लकड़ी की गिट्टी (गट्टा) को नीचे से ऊपर की ओर ठोककर ढीला करें।',
  },
};

export const DayanTunerCard: React.FC<DayanTunerCardProps> = ({
  script,
  pitch,
  fineTuneCents = 0,
  concertRefHz = 440,
  tanpuraOn,
  onSetPitch,
  onSetFineTuneCents,
  onToggleTanpura,
  onNotify,
}) => {
  const t = UI_STRINGS[script];
  const g = TUNER_GUIDE_COPY[script];
  const scriptClass =
    script === 'kn' ? 'script-kn' : script === 'hi' ? 'script-hi' : 'script-en';

  const effectiveCents = fineTuneCents + (concertRefHz === 432 ? -32 : 0);

  const [reading, setReading] = useState<DayanTunerReading>({
    isListening: false,
    isAutoMatchingApp: false,
    detectedHz: null,
    targetSaHz: Number((getFineTunedPitchHz(pitch, effectiveCents) * 2).toFixed(2)),
    centsOffset: null,
    inTune: false,
    clarity: 0,
    inputLevel: 0,
    error: null,
  });

  useEffect(() => {
    dayanPitchTuner.setTargetPitch(pitch, effectiveCents);
  }, [pitch, effectiveCents]);

  useEffect(() => {
    const unsub = dayanPitchTuner.subscribe(setReading);
    return () => {
      unsub();
      dayanPitchTuner.stop();
    };
  }, []);

  const playReferenceNa = () => {
    const ctx = riyaazEngine.getAudioContext();
    if (ctx.state === 'suspended') {
      void ctx.resume();
    }
    const { realBank } = riyaazEngine.getEngineModules();
    void realBank.preloadAll(ctx).then(() => {
      const picked = realBank.selectStrokeSample('na', pitch, effectiveCents);
      if (!picked) return;
      const src = ctx.createBufferSource();
      src.buffer = picked.buffer;
      src.detune.setValueAtTime(picked.detuneCents, ctx.currentTime);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.9, ctx.currentTime);
      src.connect(gain);
      gain.connect(ctx.destination);
      src.start();
    });
  };

  const cents = reading.centsOffset;
  const absCents = cents !== null ? Math.abs(cents) : null;

  // Determine exact tuning zone: 'idle' | 'in_tune' | 'fine_gajra' | 'major_gatta'
  const zone: 'idle' | 'in_tune' | 'fine_gajra' | 'major_gatta' =
    cents === null
      ? 'idle'
      : absCents! <= 4.0
        ? 'in_tune'
        : absCents! <= 25.0
          ? 'fine_gajra'
          : 'major_gatta';

  const hammerDir: 'down' | 'up' | null =
    cents === null || zone === 'in_tune' ? null : cents < 0 ? 'down' : 'up';

  const clampedCents = cents !== null ? Math.max(-50, Math.min(50, cents)) : 0;
  const needlePct = 50 + (clampedCents / 50) * 46;
  const targetHz = (getFineTunedPitchHz(pitch, effectiveCents) * 2).toFixed(1);
  const fineLabel =
    fineTuneCents === 0
      ? ''
      : fineTuneCents > 0
        ? ` +${fineTuneCents}c`
        : ` ${fineTuneCents}c`;

  let actionTitle = g.idleHintTitle;
  let actionBody = g.idleHintBody;
  let actionBorder = 'var(--border-strong)';
  let actionBg = 'var(--bg-surface)';
  let actionAccent = 'var(--text-primary)';

  if (zone === 'in_tune') {
    actionTitle = g.inTuneTitle;
    actionBody = g.inTuneBody;
    actionBorder = '#16A34A';
    actionBg = 'rgba(22, 163, 74, 0.10)';
    actionAccent = '#16A34A';
  } else if (zone === 'fine_gajra') {
    actionTitle = hammerDir === 'down' ? g.fineFlatTitle : g.fineSharpTitle;
    actionBody = hammerDir === 'down' ? g.fineFlatBody : g.fineSharpBody;
    actionBorder = 'var(--accent-tali)';
    actionBg = 'var(--accent-tali-soft)';
    actionAccent = 'var(--accent-tali)';
  } else if (zone === 'major_gatta') {
    actionTitle = hammerDir === 'down' ? g.majorFlatTitle : g.majorSharpTitle;
    actionBody = hammerDir === 'down' ? g.majorFlatBody : g.majorSharpBody;
    actionBorder = 'var(--accent-sam)';
    actionBg = 'var(--accent-sam-soft)';
    actionAccent = 'var(--accent-sam)';
  }

  return (
    <div
      className="rounded-2xl p-5 sm:p-6 space-y-5"
      style={{
        backgroundColor: 'var(--bg-surface)',
        border: '1px solid var(--border-subtle)',
      }}
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-2xl">
          <h3
            className={`font-classic text-2xl sm:text-3xl font-bold ${scriptClass}`}
            style={{ color: 'var(--text-primary)' }}
          >
            {t.toolTabTuner} ({t.tonicSa} = {pitch}
            {fineLabel} · {targetHz} Hz)
          </h3>
          <div
            className={`text-xs font-bold mt-1 ${scriptClass}`}
            style={{ color: 'var(--accent-tali)' }}
          >
            {formatPitchShrutiSummary(pitch, script)} —{' '}
            {SHRUTI_REFERENCE_BY_PITCH[pitch].recommendedFor[script]}
          </div>
          <p
            className={`text-xs sm:text-sm mt-1 ${scriptClass}`}
            style={{ color: 'var(--text-secondary)' }}
          >
            {g.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={pitch}
            onChange={(e) => onSetPitch(e.target.value as PitchName)}
            className={`rounded-xl px-3 py-2 text-xs font-bold outline-none ${scriptClass}`}
            style={{
              backgroundColor: 'var(--bg-elevated)',
              color: 'var(--text-primary)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            {PITCH_NAMES.map((p) => (
              <option key={p} value={p}>
                {t.tonicSa}: {p} (
                {(getFineTunedPitchHz(p, concertRefHz === 432 ? -32 : 0) * 2).toFixed(1)} Hz)
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() =>
              void dayanPitchTuner.startAutoMatchAppToTabla(
                pitch,
                fineTuneCents,
                (matched) => {
                  onSetPitch(matched.pitch, matched.fineTuneCents);
                  const sign = matched.fineTuneCents >= 0 ? '+' : '';
                  onNotify?.(
                    `✓ Matched App to Tabla: Sa = ${matched.pitch} (${sign}${matched.fineTuneCents}c · ${matched.detectedHz} Hz)`
                  );
                }
              )
            }
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold ${scriptClass}`}
            style={{
              backgroundColor: reading.isAutoMatchingApp
                ? 'var(--accent-sam)'
                : 'var(--accent-tali-soft)',
              color: reading.isAutoMatchingApp ? '#ffffff' : 'var(--accent-tali)',
              border: '1px solid var(--accent-tali)',
            }}
            title="Strike open Na once — tunes Lehra & Tanpura straight to your physical Tabla!"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>
              {reading.isAutoMatchingApp
                ? 'Strike Open "Na" Now...'
                : 'Match App to My Tabla'}
            </span>
          </button>

          <button
            type="button"
            onClick={playReferenceNa}
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold ${scriptClass}`}
            style={{
              backgroundColor: 'var(--bg-elevated)',
              color: 'var(--text-primary)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <Volume2 className="w-3.5 h-3.5" />
            <span>{g.refToneBtn}</span>
          </button>

          <button
            type="button"
            onClick={onToggleTanpura}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold ${scriptClass}`}
            style={{
              backgroundColor: tanpuraOn
                ? 'var(--accent-tali)'
                : 'var(--bg-elevated)',
              color: tanpuraOn ? '#ffffff' : 'var(--text-primary)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <Music2 className="w-3.5 h-3.5" />
            <span>{t.tanpuraLabel}</span>
          </button>

          {!reading.isListening ? (
            <button
              type="button"
              onClick={() => void dayanPitchTuner.start(pitch, effectiveCents)}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white ${scriptClass}`}
              style={{ backgroundColor: 'var(--accent-sam)' }}
            >
              <Mic className="w-4 h-4" />
              <span>{g.startMic}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => dayanPitchTuner.stop()}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold ${scriptClass}`}
              style={{
                backgroundColor: 'var(--bg-elevated)',
                color: 'var(--text-primary)',
                border: '1px solid var(--border-strong)',
              }}
            >
              <MicOff className="w-4 h-4" />
              <span>{t.coachStopMicBtn}</span>
            </button>
          )}
        </div>
      </div>

      {reading.error && (
        <div
          className="rounded-xl p-3 text-xs font-semibold"
          style={{
            backgroundColor: 'var(--accent-sam-soft)',
            color: 'var(--accent-sam)',
          }}
        >
          {reading.error}
        </div>
      )}

      {/* Main Grid: Left = Precision Strobe Gauge + Action Callout | Right = Visual Tabla Anatomy (Gajra vs Gatta) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <div
          className="lg:col-span-7 rounded-2xl p-5 space-y-4 flex flex-col justify-between"
          style={{
            backgroundColor: 'var(--bg-elevated)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          {/* Strobe Cents Gauge (-50c .. -25c .. 0c .. +25c .. +50c) */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-1 text-[10.5px] sm:text-[11px] font-bold">
              <span className="whitespace-nowrap" style={{ color: 'var(--accent-sam)' }}>
                ← Flat <span className="hidden sm:inline">(−50c · Raise Pitch ↓)</span>
                <span className="sm:hidden">−50c</span>
              </span>
              <span className="whitespace-nowrap" style={{ color: reading.inTune ? '#16A34A' : 'var(--text-primary)' }}>
                0c · {t.tonicSa} ({pitch})
              </span>
              <span className="whitespace-nowrap" style={{ color: 'var(--accent-khali)' }}>
                <span className="hidden sm:inline">Sharp (+50c · Lower Pitch ↑)</span>
                <span className="sm:hidden">+50c Sharp</span> →
              </span>
            </div>

            <div
              className="relative h-7 rounded-full overflow-hidden"
              style={{
                backgroundColor: 'var(--bg-surface)',
                border: '1px solid var(--border-strong)',
              }}
            >
              {/* Fine-tune Gajra Zone (±25c = central 50% of bar) */}
              <div
                className="absolute top-0 bottom-0 left-[27%] right-[27%]"
                style={{
                  backgroundColor: 'var(--accent-tali-soft)',
                  borderLeft: '1px dashed var(--accent-tali)',
                  borderRight: '1px dashed var(--accent-tali)',
                }}
                title="±25c Fine-Tune Zone (Tap Gajra Braided Rim)"
              />

              {/* Green In-Tune Sweet Spot (±4 cents) */}
              <div
                className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-8"
                style={{ backgroundColor: 'rgba(22, 163, 74, 0.22)' }}
              />
              <div
                className="absolute top-0 bottom-0 left-1/2 w-0.5 -translate-x-1/2"
                style={{ backgroundColor: '#16A34A' }}
              />

              {reading.centsOffset !== null && (
                <div
                  className="absolute top-1 bottom-1 w-4 rounded-full -translate-x-1/2 transition-all duration-100 shadow-md"
                  style={{
                    left: `${needlePct}%`,
                    backgroundColor:
                      zone === 'in_tune'
                        ? '#16A34A'
                        : zone === 'fine_gajra'
                          ? 'var(--accent-tali)'
                          : 'var(--accent-sam)',
                  }}
                />
              )}
            </div>

            <div className="flex items-center justify-between gap-1 text-[10px] font-semibold px-1" style={{ color: 'var(--text-muted)' }}>
              <span className="whitespace-nowrap">
                <span className="hidden sm:inline">Major (&lt; −25c): </span>Gatta Peg
              </span>
              <span className="whitespace-nowrap" style={{ color: 'var(--accent-tali)' }}>
                <span className="hidden sm:inline">Fine (−25c..+25c): </span>Gajra Rim
              </span>
              <span className="whitespace-nowrap">
                <span className="hidden sm:inline">Major (&gt; +25c): </span>Gatta Peg
              </span>
            </div>
          </div>

          {/* Dynamic Smart Hammer Action Box */}
          <div
            className={`rounded-xl p-4 space-y-1.5 transition-colors ${scriptClass}`}
            style={{
              backgroundColor: actionBg,
              border: `1.5px solid ${actionBorder}`,
            }}
          >
            <div
              className="text-sm font-extrabold flex items-center gap-1.5"
              style={{ color: actionAccent }}
            >
              {hammerDir === 'down' && <ArrowDown className="w-4 h-4 shrink-0" />}
              {hammerDir === 'up' && <ArrowUp className="w-4 h-4 shrink-0" />}
              <span>{actionTitle}</span>
            </div>
            <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {actionBody}
            </p>
          </div>

          {/* Global Fine-Pitch Shruti Slider (-50c .. +50c) */}
          {onSetFineTuneCents && (
            <div
              className="rounded-xl p-3 space-y-1.5"
              style={{
                backgroundColor: 'var(--bg-surface)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <div className="flex items-center justify-between text-xs font-bold">
                <span>
                  Global App Fine-Pitch (Shruti):{' '}
                  <strong style={{ color: 'var(--accent-sam)' }}>
                    {fineTuneCents > 0 ? `+${fineTuneCents}` : fineTuneCents} cents
                  </strong>
                </span>
                {fineTuneCents !== 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      onSetFineTuneCents(0);
                      onNotify?.(`Fine-Pitch offset disabled — returned to standard ${pitch} (0c)`);
                    }}
                    className="text-[11px] px-2 py-0.5 rounded font-bold"
                    style={{
                      backgroundColor: 'var(--accent-sam-soft)',
                      color: 'var(--accent-sam)',
                      border: '1px solid var(--accent-sam)',
                    }}
                  >
                    Disable Offset (Reset 0c)
                  </button>
                )}
              </div>
              <input
                type="range"
                min={-50}
                max={50}
                step={1}
                value={fineTuneCents}
                onChange={(e) => onSetFineTuneCents(Number(e.target.value))}
                className="w-full accent-[var(--accent-sam)] cursor-pointer"
              />
            </div>
          )}

          {/* Numeric Readouts */}
          <div className="grid grid-cols-3 gap-2.5 text-center">
            <div className="rounded-xl p-2.5" style={{ backgroundColor: 'var(--bg-surface)' }}>
              <div className="text-[10.5px]" style={{ color: 'var(--text-muted)' }}>
                Detected Pitch
              </div>
              <div className="text-lg font-mono-beat font-bold mt-0.5">
                {reading.detectedHz !== null ? `${reading.detectedHz} Hz` : '—'}
              </div>
            </div>

            <div className="rounded-xl p-2.5" style={{ backgroundColor: 'var(--bg-surface)' }}>
              <div className="text-[10.5px]" style={{ color: 'var(--text-muted)' }}>
                Offset ({pitch})
              </div>
              <div
                className="text-lg font-mono-beat font-bold mt-0.5 inline-flex items-center justify-center gap-1"
                style={{ color: reading.inTune ? '#16A34A' : actionAccent }}
              >
                {reading.centsOffset !== null ? (
                  <>
                    <span>
                      {reading.centsOffset > 0 ? '+' : ''}
                      {formatNumberInScript(reading.centsOffset, script)}c
                    </span>
                    {reading.inTune && <CheckCircle2 className="w-4 h-4" />}
                  </>
                ) : (
                  '—'
                )}
              </div>
            </div>

            <div className="rounded-xl p-2.5" style={{ backgroundColor: 'var(--bg-surface)' }}>
              <div className="text-[10.5px]" style={{ color: 'var(--text-muted)' }}>
                Target {t.tonicSa}
              </div>
              <div className="text-lg font-mono-beat font-bold mt-0.5">
                {targetHz} Hz
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Visual Tabla Dayan Diagram (Gajra Top Rim vs Gatta Side Pegs!) */}
        <div
          className="lg:col-span-5 rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-3"
          style={{
            backgroundColor: 'var(--bg-elevated)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          <div className="flex items-center justify-center">
            <svg
              viewBox="0 0 280 220"
              className="w-full max-w-[270px] h-auto select-none"
              role="img"
              aria-label="Tabla Dayan Tuning Anatomy: Gajra Top Rim vs Gatta Side Pegs"
            >
              {/* Wooden Shell Body */}
              <path
                d="M 68 64 L 56 176 Q 140 202 224 176 L 212 64 Z"
                fill="#8C5327"
                stroke="#5A3315"
                strokeWidth="2.5"
              />

              {/* Leather Straps (Baddhi / Tasma) */}
              {[82, 108, 140, 172, 198].map((x, idx) => (
                <line
                  key={idx}
                  x1={x}
                  y1={64}
                  x2={x + (x < 140 ? -6 : x > 140 ? 6 : 0)}
                  y2={182}
                  stroke="#D9B98E"
                  strokeWidth="2.2"
                />
              ))}

              {/* LEFT & RIGHT WOODEN PEGS (GATTA — Major Tuning > 25c!) */}
              {[
                { cx: 61, cy: 122 },
                { cx: 112, cy: 128 },
                { cx: 168, cy: 128 },
                { cx: 219, cy: 122 },
              ].map((peg, idx) => {
                const highlightGatta = zone === 'major_gatta';
                return (
                  <g key={idx}>
                    <rect
                      x={peg.cx - 9}
                      y={peg.cy - 18}
                      width={18}
                      height={36}
                      rx={6}
                      fill={highlightGatta ? '#E55A44' : '#4A2810'}
                      stroke={highlightGatta ? '#FFFFFF' : '#D9B98E'}
                      strokeWidth={highlightGatta ? 2.5 : 1.3}
                    />
                  </g>
                );
              })}

              {/* Animated Directional Hammer Arrow on GATTA when Major Tuning */}
              {zone === 'major_gatta' && hammerDir && (
                <g>
                  <circle cx="30" cy="122" r="15" fill="#B83B2A" />
                  <text
                    x="30"
                    y="127"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="16"
                    fontWeight="bold"
                  >
                    {hammerDir === 'down' ? '↓' : '↑'}
                  </text>
                </g>
              )}

              {/* TOP BRAIDED LEATHER RIM (GAJRA — Fine Tuning ±4..25c!) */}
              <ellipse
                cx="140"
                cy="56"
                rx="84"
                ry="26"
                fill={zone === 'fine_gajra' ? '#E89B3C' : '#D9C2A3'}
                stroke={zone === 'fine_gajra' ? '#B46212' : '#6E583F'}
                strokeWidth={zone === 'fine_gajra' ? 4 : 2.5}
                strokeDasharray="6 3"
              />

              {/* Animated Directional Hammer Arrow on GAJRA when Fine Tuning */}
              {zone === 'fine_gajra' && hammerDir && (
                <g>
                  <circle cx="246" cy="52" r="15" fill="#B46212" />
                  <text
                    x="246"
                    y="57"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="16"
                    fontWeight="bold"
                  >
                    {hammerDir === 'down' ? '↓' : '↑'}
                  </text>
                </g>
              )}

              {/* Outer Playing Skin (Chanti / Kinar & Maidan) */}
              <ellipse
                cx="140"
                cy="55"
                rx="69"
                ry="19"
                fill="#FAF3E6"
                stroke="#B8A58B"
                strokeWidth="1.5"
              />

              {/* Black Center Spot (Syahi) */}
              <ellipse cx="144" cy="55" rx="28" ry="8.5" fill="#1F1C1A" />

              {/* Bottom Ring Cushion (Guddri) */}
              <ellipse
                cx="140"
                cy="185"
                rx="78"
                ry="14"
                fill="none"
                stroke="#6E583F"
                strokeWidth="5"
              />
            </svg>
          </div>

          {/* Two-Part Anatomy Legend (Gajra vs Gatta) */}
          <div className={`space-y-2 text-xs ${scriptClass}`}>
            <div
              className="rounded-xl px-3 py-2 flex items-start gap-2.5 transition-all"
              style={{
                backgroundColor:
                  zone === 'fine_gajra' ? 'var(--accent-tali-soft)' : 'var(--bg-surface)',
                border: `1.5px solid ${
                  zone === 'fine_gajra' ? 'var(--accent-tali)' : 'var(--border-subtle)'
                }`,
              }}
            >
              <span
                className="w-3 h-3 rounded-full mt-0.5 shrink-0"
                style={{ backgroundColor: '#E89B3C' }}
              />
              <div>
                <div className="font-bold" style={{ color: 'var(--text-primary)' }}>
                  1. {g.gajraLabel}
                </div>
                <div className="text-[11px]" style={{ color: 'var(--text-secondary)' }}>
                  {g.gajraSub}
                </div>
              </div>
            </div>

            <div
              className="rounded-xl px-3 py-2 flex items-start gap-2.5 transition-all"
              style={{
                backgroundColor:
                  zone === 'major_gatta' ? 'var(--accent-sam-soft)' : 'var(--bg-surface)',
                border: `1.5px solid ${
                  zone === 'major_gatta' ? 'var(--accent-sam)' : 'var(--border-subtle)'
                }`,
              }}
            >
              <span
                className="w-3 h-3 rounded-sm mt-0.5 shrink-0"
                style={{ backgroundColor: '#B83B2A' }}
              />
              <div>
                <div className="font-bold" style={{ color: 'var(--text-primary)' }}>
                  2. {g.gattaLabel}
                </div>
                <div className="text-[11px]" style={{ color: 'var(--text-secondary)' }}>
                  {g.gattaSub}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
