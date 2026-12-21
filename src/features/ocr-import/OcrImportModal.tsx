import React, { useEffect, useState } from 'react';
import { Camera, Check, Eye, EyeOff, KeyRound, Loader2, Sparkles, Upload } from 'lucide-react';
import { UI_STRINGS } from '../../core/i18n/i18n';
import { ScriptCode } from '../../core/scripts/bolDictionary';
import { TAAL_BY_ID, TAALS } from '../../core/taals/taals';
import { TablaComposition } from '../../db/schema';
import {
  getSavedGeminiKey,
  OcrParsedComposition,
  parseHandwrittenKannadaDiary,
  saveGeminiKey,
} from '../../services/geminiOcr';
import { TaalMatraGrid } from '../composition/TaalMatraGrid';

interface OcrImportViewProps {
  script: ScriptCode;
  onSaveComposition: (comp: TablaComposition) => void;
}

export const OcrImportView: React.FC<OcrImportViewProps> = ({
  script,
  onSaveComposition,
}) => {
  const t = UI_STRINGS[script];
  const scriptClass =
    script === 'kn' ? 'script-kn' : script === 'hi' ? 'script-hi' : 'script-en';
  const [apiKey, setApiKey] = useState<string>(() => getSavedGeminiKey());
  const [showKey, setShowKey] = useState<boolean>(false);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreviewUrl, setImagePreviewUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [parsedResult, setParsedResult] = useState<OcrParsedComposition | null>(null);

  useEffect(() => {
    return () => {
      if (imagePreviewUrl) {
        URL.revokeObjectURL(imagePreviewUrl);
      }
    };
  }, [imagePreviewUrl]);

  const handleFileSelect = (file: File | undefined) => {
    if (!file) return;
    if (file.size > 15 * 1024 * 1024) {
      setErrorMsg('Please select an image smaller than 15 MB.');
      return;
    }
    setImageFile(file);
    setParsedResult(null);
    setErrorMsg(null);
    const url = URL.createObjectURL(file);
    setImagePreviewUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return url;
    });
  };

  const handleRunOcr = async () => {
    if (!imageFile) {
      setErrorMsg('Please select a photo of your handwritten diary page first.');
      return;
    }
    if (!apiKey.trim()) {
      setErrorMsg('Please enter your Gemini API key above to run handwritten Kannada OCR.');
      return;
    }

    setErrorMsg(null);
    setIsLoading(true);
    saveGeminiKey(apiKey);

    try {
      const result = await parseHandwrittenKannadaDiary(imageFile, apiKey);
      setParsedResult(result);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to parse image.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleConfirmSave = () => {
    if (!parsedResult) return;
    const now = Date.now();
    const newComp: TablaComposition = {
      id: `comp-ocr-${now}`,
      instrument: 'tabla',
      title: parsedResult.title,
      type: parsedResult.type,
      taalId: parsedResult.taalId,
      gharana: 'Traditional',
      defaultBpm: 96,
      tags: ['diary-ocr', 'kannada-notes'],
      notes: [
        parsedResult.notes,
        parsedResult.rawTranscriptKn
          ? `Original Kannada Diary Transcript:\n${parsedResult.rawTranscriptKn}`
          : '',
      ]
        .filter(Boolean)
        .join('\n\n'),
      isFavorite: false,
      sections: parsedResult.sections,
      createdAt: now,
      updatedAt: now,
    };
    onSaveComposition(newComp);
  };

  const previewTaal = parsedResult
    ? TAAL_BY_ID[parsedResult.taalId] ?? TAALS[0]
    : TAALS[0];

  return (
    <div className="space-y-6 pb-28">
      {/* Header + API Key Card */}
      <div
        className="rounded-2xl p-6 space-y-4"
        style={{
          backgroundColor: 'var(--bg-surface)',
          border: '1px solid var(--border-subtle)',
        }}
      >
        <div>
          <div
            className={`inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider mb-1 ${scriptClass}`}
            style={{ color: 'var(--accent-sam)' }}
          >
            <Camera className="w-3.5 h-3.5" />
            <span>{t.ocrBadge}</span>
          </div>
          <h2 className={`font-classic text-3xl font-bold ${scriptClass}`} style={{ color: 'var(--text-primary)' }}>
            {t.ocrHeading}
          </h2>
          <p className={`text-sm mt-1 ${scriptClass}`} style={{ color: 'var(--text-secondary)' }}>
            {t.ocrSubtitle}
          </p>
        </div>

        {/* BYO Gemini API Key Row */}
        <div
          className="rounded-xl p-3 sm:p-3.5 flex items-center gap-2 sm:gap-3"
          style={{
            backgroundColor: 'var(--bg-elevated)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          <KeyRound className="w-4 h-4 shrink-0" style={{ color: 'var(--accent-tali)' }} />
          <div className="flex-1 min-w-0">
            <input
              type={showKey ? 'text' : 'password'}
              value={apiKey}
              onChange={(e) => {
                setApiKey(e.target.value);
                saveGeminiKey(e.target.value);
              }}
              placeholder={t.ocrApiKeyPlaceholder}
              className={`w-full bg-transparent text-xs outline-none ${scriptClass}`}
              style={{ color: 'var(--text-primary)' }}
            />
          </div>
          <button
            type="button"
            onClick={() => setShowKey((s) => !s)}
            className="p-1.5 rounded-lg text-xs shrink-0"
            style={{ color: 'var(--text-muted)' }}
            title={showKey ? 'Hide API Key' : 'Show API Key'}
          >
            {showKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Upload & Side-by-Side Staging Area */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Diary Photo Upload & Preview */}
        <div
          className="rounded-2xl p-5 space-y-4"
          style={{
            backgroundColor: 'var(--bg-surface)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          <h3 className={`font-classic text-xl font-bold ${scriptClass}`} style={{ color: 'var(--text-primary)' }}>
            {t.ocrPhotoStep}
          </h3>

          <label
            className="flex flex-col items-center justify-center rounded-xl p-6 cursor-pointer transition-colors text-center"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              border: '1.5px dashed var(--border-strong)',
            }}
          >
            <Upload className="w-7 h-7 mb-2" style={{ color: 'var(--accent-sam)' }} />
            <span className={`text-xs font-semibold ${scriptClass}`} style={{ color: 'var(--text-primary)' }}>
              {imageFile ? imageFile.name : t.ocrChoosePhoto}
            </span>
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => handleFileSelect(e.target.files?.[0])}
            />
          </label>

          {imagePreviewUrl && (
            <div className="rounded-xl overflow-hidden border" style={{ borderColor: 'var(--border-subtle)' }}>
              <img
                src={imagePreviewUrl}
                alt="Handwritten Tabla Diary Preview"
                className="w-full max-h-[380px] object-contain bg-black/5"
              />
            </div>
          )}

          {errorMsg && (
            <div
              className="rounded-xl p-3 text-xs font-medium"
              style={{
                backgroundColor: 'var(--accent-sam-soft)',
                color: 'var(--accent-sam)',
              }}
            >
              {errorMsg}
            </div>
          )}

          <button
            type="button"
            disabled={isLoading || !imageFile}
            onClick={handleRunOcr}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-white disabled:opacity-50 transition-opacity"
            style={{ backgroundColor: 'var(--accent-sam)' }}
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Reading Kannada Bols with Gemini Vision...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span className={scriptClass}>{t.ocrExtractBtn}</span>
              </>
            )}
          </button>
        </div>

        {/* Right: Parsed 3-Script Grid Review */}
        <div
          className="rounded-2xl p-5 space-y-4"
          style={{
            backgroundColor: 'var(--bg-surface)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          <div className="flex items-center justify-between">
            <h3 className={`font-classic text-xl font-bold ${scriptClass}`} style={{ color: 'var(--text-primary)' }}>
              {t.ocrReviewStep}
            </h3>
            {parsedResult && (
              <button
                type="button"
                onClick={handleConfirmSave}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-white ${scriptClass}`}
                style={{ backgroundColor: 'var(--accent-sam)' }}
              >
                <Check className="w-4 h-4" />
                <span>{t.ocrSaveBtn}</span>
              </button>
            )}
          </div>

          {parsedResult ? (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={parsedResult.title}
                  onChange={(e) =>
                    setParsedResult({ ...parsedResult, title: e.target.value })
                  }
                  className="rounded-lg px-3 py-1.5 text-sm font-semibold outline-none"
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    color: 'var(--text-primary)',
                    border: '1px solid var(--border-subtle)',
                  }}
                />
                <select
                  value={parsedResult.taalId}
                  onChange={(e) =>
                    setParsedResult({ ...parsedResult, taalId: e.target.value })
                  }
                  className="rounded-lg px-3 py-1.5 text-xs font-semibold outline-none"
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    color: 'var(--text-primary)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  {TAALS.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.name} ({t.matras}m)
                    </option>
                  ))}
                </select>
              </div>

              {parsedResult.rawTranscriptKn && (
                <div
                  className="rounded-xl p-3 text-xs script-kn whitespace-pre-wrap"
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  <strong className="block mb-1 text-[10px] uppercase tracking-wider">
                    Raw Kannada Reading:
                  </strong>
                  {parsedResult.rawTranscriptKn}
                </div>
              )}

              <div className="space-y-4 max-h-[420px] overflow-y-auto pr-1">
                {parsedResult.sections.map((sec, sIdx) => (
                  <div key={sec.id} className="space-y-2">
                    <div className="text-xs font-bold" style={{ color: 'var(--text-primary)' }}>
                      {sec.title}
                    </div>
                    <TaalMatraGrid
                      taal={previewTaal}
                      cells={sec.cells}
                      script={script}
                      editable={true}
                      onUpdateCell={(cellIdx, newTokens) => {
                        const nextSections = parsedResult.sections.map((s, idx) =>
                          idx === sIdx
                            ? {
                                ...s,
                                cells: s.cells.map((c, cI) =>
                                  cI === cellIdx ? newTokens : c
                                ),
                              }
                            : s
                        );
                        setParsedResult({ ...parsedResult, sections: nextSections });
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div
              className={`rounded-xl p-10 text-center text-xs space-y-2 ${scriptClass}`}
              style={{
                backgroundColor: 'var(--bg-elevated)',
                color: 'var(--text-muted)',
              }}
            >
              <p className="font-medium" style={{ color: 'var(--text-secondary)' }}>
                {t.ocrEmptyHint}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
