import { ScriptCode } from '../scripts/bolDictionary';

export interface StudioTranslations {
  appTitle: string;
  tablaStudioBadge: string;

  sam: string;
  tali: string;
  khali: string;
  samResolution: string;
  matra: string;
  matras: string;
  vibhag: string;
  avartan: string;
  beatRange: (start: number, end: number) => string;
  singleBeat: (num: number) => string;

  chooseTaalHeading: string;
  newCustomTaalBtn: string;
  baseTheka: string;
  thekaPrakarsHeading: string;
  subdivisionExplorerHeading: string;
  playTaalTheka: string;
  stopPlayback: string;
  taalChakraLabel: string;

  catStandardLaya: string;
  catJatiLaya: string;
  catFractionalLaya: string;

  newCustomKayda: string;
  precomposedKaydas: string;
  kaydaThemeTitle: string;
  playThisKayda: string;
  playFullSoloBtn: string;
  mirrorBhariToKhali: string;
  lineEdit: string;
  quickBolPalette: string;
  replaceAndAdvance: string;
  subdivideMatra: string;
  phoneticHint: string;

  paltasListHeading: string;
  addPaltaFromKayda: string;
  smartGeneratePaltasBtn: string;
  playThisPalta: string;
  noPaltasYet: string;

  composedTihaisTab: string;
  tihaiCalculatorTab: string;
  playTihai: string;
  attachToCurrentKayda: string;
  attachedTihaiHeading: string;
  bedamBadge: string;
  damdarBadge: string;
  chakradarBadge: string;
  simpleTihaiCalcMode: string;
  chakradarCalcMode: string;
  kamaaliCalcMode: string;

  printSheetBtn: string;

  playTaalBtn: string;
  lehraOff: string;
  lehraHarmonium: string;
  lehraSarangi: string;
  lehraBansuri: string;
  lehraSantoor: string;
  lehraSitar: string;
  tanpuraLabel: string;
  tapTempo: string;
  tonicSa: string;

  mixerBtn: string;
  mixerTitle: string;
  dayanChannel: string;
  bayanChannel: string;
  lehraChannel: string;
  tanpuraChannel: string;
  roomAcousticLabel: string;

  speedTrainerBtn: string;
  speedTrainerTitle: string;
  speedTrainerEnable: string;
  speedStepLabel: string;
  speedEveryAvartanLabel: string;
  speedTargetBpmLabel: string;

  // V3 Additions
  countInLabel: string;
  handColorsToggle: string;
  nikasOverlayToggle: string;
  loopRangeHint: string;
  clearLoopBtn: string;
  baithakStageBtn: string;
  micCoachBtn: string;
  undoBtn: string;
  redoBtn: string;

  // V4 Unified 3-Workspace Strings
  ws1Nav: string;
  ws2Nav: string;
  ws3Nav: string;
  lehraStripHeading: string;
  repertoireSidebarTitle: string;
  allTaalsFilter: string;
  allFormsFilter: string;
  editModeToggle: string;
  doneEditingBtn: string;
  jumpTheme: string;
  jumpPaltas: string;
  jumpTihai: string;
  changeTihaiBtn: string;
  openBandishStudioCta: string;
  toolTabTihai: string;
  toolTabOcr: string;
  toolTabCoach: string;
  toolTabBooklet: string;
  toolTabBackup: string;

  // V4.1 Complete Localization & Interactive Controls
  taalCountSuffix: string;
  saveTaalBtn: string;
  cancelBtn: string;
  closeBtn: string;
  applyBolsBtn: string;
  hideSwarasBtn: string;
  showSwarasBtn: string;
  searchRepertoirePlaceholder: string;
  bpmUnit: string;
  customStrokesLink: string;

  // Tihai Calculator Labels
  calcStartMatra: string;
  calcLandingMatra: string;
  calcAvartans: string;
  calcLayaSpeed: string;
  calcSolutionsHeading: string;
  calcReverseFinder: string;
  calcStartOnMatra: string;
  calcPallaBolsLabel: string;

  // Diary OCR Labels
  ocrBadge: string;
  ocrHeading: string;
  ocrSubtitle: string;
  ocrApiKeyPlaceholder: string;
  ocrPhotoStep: string;
  ocrChoosePhoto: string;
  ocrExtractBtn: string;
  ocrReviewStep: string;
  ocrSaveBtn: string;
  ocrEmptyHint: string;

  // Mic Coach, Diary & Custom Tabla Labels
  coachSubMic: string;
  coachSubDiary: string;
  coachSubStrokes: string;
  coachMeterTitle: string;
  coachMeterSub: string;
  coachStartMicBtn: string;
  coachStopMicBtn: string;
  coachRecordTakeBtn: string;
  coachSaveTakeBtn: string;
  coachSavedTakesTitle: string;
  coachNoTakesHint: string;
  diaryStreakLabel: string;
  diaryMinutesLabel: string;
  diaryAvartansLabel: string;
  diaryPeakBpmLabel: string;
  diaryRecentSessionsTitle: string;
  strokesIntro: string;
  strokesUploadBtn: string;

  // Score & Booklet + Backup Labels
  scoreSingleTab: string;
  scoreBookletTab: string;
  scoreDualEnglishLabel: string;
  scoreSelectPrompt: string;
  backupDesc: string;
  backupDownloadBtn: string;
  backupRestoreBtn: string;
  backupDownloadedToast: string;

  // V5 Layer Isolation, Responsive Mixer, Gap Trainer, Tuner & Share
  layerTabla: string;
  layerLehra: string;
  layerTanpura: string;
  layerClaps: string;
  layerPadhant: string;
  presetLehraOnly: string;
  presetFullEnsemble: string;
  presetTablaSolo: string;
  presetPadhantClaps: string;
  playLehraOnlyBtn: string;
  voiceFemale: string;
  voiceMale: string;
  gapTrainerTitle: string;
  gapTrainerEnable: string;
  gapActiveBanner: string;
  toolTabTuner: string;
  exportLehraWavBtn: string;
  exportSoloWavBtn: string;
  shareBandishBtn: string;
  shareLinkCopiedToast: string;
  legendBothHands: string;
  legendDayan: string;
  legendBayan: string;
  legendClosed: string;

  // V7 Taal Forms, Laya Guardrails, Endings & Custom Builders
  layaAll: string;
  layaVilambit: string;
  layaMadhya: string;
  layaDrut: string;
  layaAtiDrut: string;
  layaBhajanLaggi: string;
  tabEndings: string;
  endWithTihaiBtn: string;
  cancelEndingBtn: string;
  endingCueCountdown: (beats: number) => string;
  endingPlayingBanner: string;
  keepTanpuraOnEnd: string;
  layaLockedBadge: string;
  unlockLayaBtn: string;
  addCustomFormBtn: string;
  addCustomEndingBtn: string;
  auditionEndingBtn: string;
  switchInstantLabel: string;
  switchNextSamLabel: string;
  switchingToNextSam: (label: string, beats: number) => string;
  shrutiBoxOnlyBtn: string;
  shrutiBoxActiveLabel: string;
  concertRefLabel: string;
  audioProfileRoom: string;
  audioProfileDry: string;
  exportWithEndingWavBtn: string;
  warmupDrillsHeading: string;
  stageCurrentBeat: string;
  stageNextBeat: string;
  stageCycleTrack: string;
  stageTapTempo: string;
  filterAllLevels: string;
  filterBeginner: string;
  filterIntermediate: string;
  filterConcert: string;
  filterFavoritesOnly: string;
  filterAllSpeeds: string;
  filterSlowBpm: string;
  filterMediumBpm: string;
  filterFastBpm: string;
  filterAllLineages: string;
  filterBeginnerSource: string;
  filterGuruSource: string;
  filterCustomSource: string;
  resetFiltersBtn: string;
  noMatchingCompsHint: string;
  slowRiyazGuideHint: string;
  swaraTapHint: string;
  alankarHeading: string;
  playAlankarBtn: string;
  stopAlankarBtn: string;
  saptakMandra: string;
  saptakMadhya: string;
  saptakTaar: string;
  ragaScaleBadge: string;
  quickGuideBtn: string;
  completeStudioGuide: string;
  guideColorsAudioTab: string;
  guideShortcutsTab: string;
  vocalStageTitle: string;
  vocalModeBadge: string;
  vocalStageSubtitle: string;
  playAccompanimentBtn: string;
  stopAccompanimentBtn: string;
  dailyRoutinesHeading: string;
  startRoutineBtn: string;
  nextStepBtn: string;
  stopRoutineBtn: string;
  finishRoutineToast: string;
  hapticSamLabel: string;
  setlistHeading: string;
  playSetlistBtn: string;
  loadStarterSetBtn: string;
  addToSetlistTitle: string;
  audioProfilePhone: string;
  ws1NavShort: string;
  ws2NavShort: string;
  ws3NavShort: string;
  vocalNav1: string;
  vocalNav1Short: string;
  vocalNav2: string;
  vocalNav2Short: string;
  roleTabla: string;
  roleVocal: string;
  playShortBtn: string;
  customTaalNameLabel: string;
  customTaalNamePlaceholder: string;
  customTaalPatternLabel: string;
  customTaalKhaliLabel: string;
  surpetiChannel: string;
  surpetiToggleLabel: string;
  swarmandalChannel: string;
  strumBtn: string;
  dualTanpuraLabel: string;
  finePitchLabel: string;
  matchMyTablaBtn: string;
  strikeNaPrompt: string;
  manjeeraLabel: string;
  samBellLabel: string;
  spacePracticeRoom: string;
  spaceBaithakHall: string;
  spaceDarbarHall: string;
  iemCrossfeedLabel: string;
  livingFeelLabel: string;
  livingStrictLabel: string;
  livingUstadLabel: string;
  hdOfflinePackLabel: string;
  cacheOfflineBtn: string;
}

export const UI_STRINGS: Record<ScriptCode, StudioTranslations> = {
  en: {
    appTitle: 'Taal Lipi',
    tablaStudioBadge: 'Tabla Studio',

    sam: 'Sam',
    tali: 'Tali',
    khali: 'Khali',
    samResolution: 'Sam Resolution',
    matra: 'Matra',
    matras: 'Matras',
    vibhag: 'Vibhag',
    avartan: 'Avartan',
    beatRange: (s, e) => `Matras ${s}–${e}`,
    singleBeat: (n) => `Matra ${n}`,

    chooseTaalHeading: 'Taal Cycle',
    newCustomTaalBtn: 'Custom Taal',
    baseTheka: 'Shuddha Theka',
    thekaPrakarsHeading: 'Theka & Prakars',
    subdivisionExplorerHeading: '12 Layakari & Jati Divisions',
    playTaalTheka: 'Play Taal Theka',
    stopPlayback: 'Stop',
    taalChakraLabel: 'Taal Chakra',

    catStandardLaya: 'Standard Layakari (1×–4×)',
    catJatiLaya: 'Pancha-Jati (3, 4, 5, 7, 9)',
    catFractionalLaya: 'Aad / Kuad / Biad',

    newCustomKayda: '+ New Composition',
    precomposedKaydas: 'Traditional Kaydas, Peshkar, Rela, Paran & Laggi',
    kaydaThemeTitle: 'Theme (Bhari & Khali)',
    playThisKayda: 'Play Theme',
    playFullSoloBtn: 'Play Full Solo',
    mirrorBhariToKhali: 'Bhari → Khali',
    lineEdit: 'Line Edit',
    quickBolPalette: 'Quick Bol Palette',
    replaceAndAdvance: 'Replace & Next',
    subdivideMatra: '+ Subdivide',
    phoneticHint:
      'Click to select, Shift+Click two beats to Loop a range, or double-click to type.',

    paltasListHeading: 'Paltas (Variations)',
    addPaltaFromKayda: '+ Copy Theme',
    smartGeneratePaltasBtn: 'Auto-Generate 6 Paltas (Prastar)',
    playThisPalta: 'Play Palta',
    noPaltasYet: 'No Paltas yet. Click "Auto-Generate 6 Paltas" or "+ Copy Theme" to begin.',

    composedTihaisTab: 'Composed Tihais & Chakradars',
    tihaiCalculatorTab: 'Tihai, Chakradar & Kamaali Calculator',
    playTihai: 'Play Tihai',
    attachToCurrentKayda: 'Attach to Piece',
    attachedTihaiHeading: 'Attached Closing Tihai',
    bedamBadge: 'Bedam',
    damdarBadge: 'Damdar',
    chakradarBadge: 'Chakradar (3×3)',
    simpleTihaiCalcMode: 'Standard (3×)',
    chakradarCalcMode: 'Chakradar (3×3)',
    kamaaliCalcMode: 'Kamaali (9 Dhas)',

    printSheetBtn: 'Print',

    playTaalBtn: 'Play Taal',
    lehraOff: 'Lehra: Off',
    lehraHarmonium: 'Harmonium',
    lehraSarangi: 'Sarangi',
    lehraBansuri: 'Bansuri',
    lehraSantoor: 'Santoor',
    lehraSitar: 'Sitar',
    tanpuraLabel: 'Tanpura',
    tapTempo: 'Tap',
    tonicSa: 'Sa',

    mixerBtn: 'Studio Sound',
    mixerTitle: 'Accompaniment, 8-Ch Mixer & Custom Strokes',
    dayanChannel: 'Dayan (Treble)',
    bayanChannel: 'Bayan (Bass)',
    lehraChannel: 'Lehra (Nagma)',
    tanpuraChannel: 'Tanpura Drone',
    roomAcousticLabel: 'Wooden Baithak Room Reverb',

    speedTrainerBtn: 'Auto-Speed',
    speedTrainerTitle: 'Hands-Free Riyaaz Speed Trainer',
    speedTrainerEnable: 'Auto-Accelerate on Sam',
    speedStepLabel: '+BPM Step',
    speedEveryAvartanLabel: 'Every N Cycles',
    speedTargetBpmLabel: 'Target BPM',

    countInLabel: '4-Beat Count-In',
    handColorsToggle: 'Bayan/Dayan Colors',
    nikasOverlayToggle: 'Nikas Fingering',
    loopRangeHint: 'Shift+Click two beats to loop',
    clearLoopBtn: 'Clear Loop',
    baithakStageBtn: 'Stage Mode',
    micCoachBtn: 'Mic Coach',
    undoBtn: 'Undo',
    redoBtn: 'Redo',

    ws1Nav: '1. Taal & Riyaaz',
    ws2Nav: '2. Bandish Studio',
    ws3Nav: '3. Tools & Diary',
    lehraStripHeading: 'Sampled Lehra (Nagma)',
    repertoireSidebarTitle: 'Bandish Repertoire',
    allTaalsFilter: 'All Taals',
    allFormsFilter: 'All Forms',
    editModeToggle: 'Edit Notation',
    doneEditingBtn: 'Done Editing',
    jumpTheme: 'Bol (Theme)',
    jumpPaltas: 'Paltas',
    jumpTihai: 'Tihai',
    changeTihaiBtn: 'Preset / Calculate Tihai',
    openBandishStudioCta: 'Bandish Studio',
    toolTabTihai: 'Tihai & Chakradar Calc',
    toolTabOcr: 'Kannada Diary OCR',
    toolTabCoach: 'Mic Coach, Log & Custom Tabla',
    toolTabBooklet: 'Score & PDF Booklet',
    toolTabBackup: 'Studio Backup',

    taalCountSuffix: 'Taals',
    saveTaalBtn: 'Save Taal',
    cancelBtn: 'Cancel',
    closeBtn: 'Close',
    applyBolsBtn: 'Apply Bols',
    hideSwarasBtn: 'Hide Swaras',
    showSwarasBtn: 'Show Lehra Swara Strip',
    searchRepertoirePlaceholder: 'Search Dha Ti Dha, Rela, Ajrada...',
    bpmUnit: 'BPM',
    customStrokesLink: 'Upload Custom Tabla Strokes (.wav) →',

    calcStartMatra: 'Start Matra',
    calcLandingMatra: 'Landing Matra',
    calcAvartans: 'Avartans',
    calcLayaSpeed: 'Laya Speed',
    calcSolutionsHeading: 'Solutions',
    calcReverseFinder: 'Reverse Start-Matra Finder',
    calcStartOnMatra: 'Start on',
    calcPallaBolsLabel: 'Palla Bols',

    ocrBadge: 'Handwritten Kannada Diary OCR',
    ocrHeading: 'Digitize Handwritten Tabla Notes',
    ocrSubtitle:
      'Upload a photo of your handwritten Kannada (ಕನ್ನಡ) tabla notebook to extract Taal, Kayda, Paltas, and Tihai directly into your interactive 3-script grid.',
    ocrApiKeyPlaceholder: 'Paste your Gemini API Key (stored locally in this browser)...',
    ocrPhotoStep: '1. Notebook Page Photo',
    ocrChoosePhoto: 'Click to choose a diary photo (JPG, PNG, WEBP)',
    ocrExtractBtn: 'Extract Bols into Grid',
    ocrReviewStep: '2. Review & Save to Library',
    ocrSaveBtn: 'Save to Studio Library',
    ocrEmptyHint:
      'No diary page parsed yet. Upload a clear notebook photo on the left to extract bols.',

    coachSubMic: 'Live Mic Laya Coach & Recorder',
    coachSubDiary: 'Riyaaz Log & BPM Progress',
    coachSubStrokes: 'My Custom Tabla (.wav)',
    coachMeterTitle: 'Real-Time Laya Accuracy Meter',
    coachMeterSub:
      'Play your physical Tabla alongside Lehra/Theka — measures millisecond rushing or dragging on every stroke.',
    coachStartMicBtn: 'Start Live Laya Meter',
    coachStopMicBtn: 'Stop Mic',
    coachRecordTakeBtn: 'Record My Take',
    coachSaveTakeBtn: 'Save Recorded Take',
    coachSavedTakesTitle: 'Recorded Riyaaz Takes',
    coachNoTakesHint:
      'No takes recorded yet. Click "Record My Take" while playing along with Lehra & Tanpura.',
    diaryStreakLabel: 'Daily Streak',
    diaryMinutesLabel: 'Practice Time',
    diaryAvartansLabel: 'Total Avartans',
    diaryPeakBpmLabel: 'Peak Clean BPM',
    diaryRecentSessionsTitle: 'Recent Practice Sessions',
    strokesIntro:
      'Upload your personal recorded Tabla single strokes (.wav / .mp3) or reset anytime to the studio master samples.',
    strokesUploadBtn: 'Upload .wav',

    scoreSingleTab: 'Full Bandish Score',
    scoreBookletTab: 'Multi-Bandish PDF Booklet',
    scoreDualEnglishLabel: '+ English Transliteration Line',
    scoreSelectPrompt: 'Select compositions to include in your printable booklet:',
    backupDesc:
      'Export all your Kaydas, Paltas, Tihais, Custom Taals, and Riyaaz logs as a portable JSON file, or restore from an earlier backup.',
    backupDownloadBtn: 'Download Studio Backup (.json)',
    backupRestoreBtn: 'Restore from Backup (.json)',
    backupDownloadedToast: '✓ Studio backup downloaded',

    layerTabla: 'Tabla',
    layerLehra: 'Lehra',
    layerTanpura: 'Tanpura',
    layerClaps: 'Claps',
    layerPadhant: 'Padhant',
    presetLehraOnly: 'Lehra Only (Physical Riyaaz)',
    presetFullEnsemble: 'Full Ensemble',
    presetTablaSolo: 'Tabla Solo',
    presetPadhantClaps: 'Padhant + Claps',
    playLehraOnlyBtn: 'Play Lehra Only',
    voiceFemale: 'Voice: Vidushi (Hi)',
    voiceMale: 'Voice: Guru (En)',
    gapTrainerTitle: 'Sawaal–Jawaab Gap Trainer',
    gapTrainerEnable: 'Mute Tabla Every N Cycles (Keep Laya!)',
    gapActiveBanner: 'Silent Gap Cycle — Play Your Tabla to Sam!',
    toolTabTuner: 'Dayan Pitch Tuner',
    exportLehraWavBtn: 'Export Lehra .WAV',
    exportSoloWavBtn: 'Export Solo .WAV',
    shareBandishBtn: 'Share Link',
    shareLinkCopiedToast: '✓ Shareable Bandish link copied!',
    legendBothHands: 'Both (Dha/Dhin)',
    legendDayan: 'Dayan (Na/Tin)',
    legendBayan: 'Bayan (Ge/Ga)',
    legendClosed: 'Closed (Ti/Te/Ke)',

    layaAll: 'All Forms',
    layaVilambit: 'Vilambit',
    layaMadhya: 'Madhya',
    layaDrut: 'Drut',
    layaAtiDrut: 'Ati-Drut (300+)',
    layaBhajanLaggi: 'Bhajan / Laggi',
    tabEndings: 'Endings (Tihai → Sam)',
    endWithTihaiBtn: 'End w/ Tihai → Sam',
    cancelEndingBtn: 'Cancel End',
    endingCueCountdown: (beats) => `Tihai in ${beats}…`,
    endingPlayingBanner: 'Resolving to Sam…',
    keepTanpuraOnEnd: 'Keep Tanpura after Sam',
    layaLockedBadge: 'Laya Lock',
    unlockLayaBtn: 'Unlock BPM',
    addCustomFormBtn: '+ Custom Form',
    addCustomEndingBtn: '+ Custom Ending',
    auditionEndingBtn: 'Preview Ending',
    switchInstantLabel: 'Instant',
    switchNextSamLabel: 'Next Sam',
    switchingToNextSam: (label, beats) => `Switching to ${label} on Sam (${beats}m)…`,
    shrutiBoxOnlyBtn: 'Shruti Box Only',
    shrutiBoxActiveLabel: 'Shruti Drone Active',
    concertRefLabel: 'Concert Pitch',
    audioProfileRoom: 'Acoustic Room',
    audioProfileDry: 'Dry Earphones',
    exportWithEndingWavBtn: 'Export .WAV w/ Tihai Ending',
    warmupDrillsHeading: 'Guru Warm-Up Bol Drills (Practice)',
    stageCurrentBeat: 'Now',
    stageNextBeat: 'Next Beat',
    stageCycleTrack: 'Cycle Progress',
    stageTapTempo: 'Tap',
    filterAllLevels: 'All Levels',
    filterBeginner: 'Beginner',
    filterIntermediate: 'Intermediate',
    filterConcert: 'Concert',
    filterFavoritesOnly: '★ Favorites',
    filterAllSpeeds: 'All BPM',
    filterSlowBpm: 'Slow (≤75)',
    filterMediumBpm: 'Med (76–130)',
    filterFastBpm: 'Fast (130+)',
    filterAllLineages: 'All Lineages',
    filterBeginnerSource: 'Prarambhik (Simple)',
    filterGuruSource: 'Guru Notebook',
    filterCustomSource: 'My Custom',
    resetFiltersBtn: 'Reset All Filters',
    noMatchingCompsHint: 'No compositions match these filters.',
    slowRiyazGuideHint: 'Slow Prarambhik Guide: Recite Padhant clearly aloud at 48–60 BPM (or 0.5× speed) before raising tempo.',
    swaraTapHint: 'Tap any Swara to hear pure intonation (gold dot = in selected Raga)',
    alankarHeading: 'Raga Aroha & Guided Alankar Practice',
    playAlankarBtn: 'Play Alankar Loop',
    stopAlankarBtn: 'Stop Alankar',
    saptakMandra: 'Mandra',
    saptakMadhya: 'Madhya',
    saptakTaar: 'Taar',
    ragaScaleBadge: 'Raga Scale',
    quickGuideBtn: 'Quick Guide',
    completeStudioGuide: 'Complete Studio Guide',
    guideColorsAudioTab: 'Colors, Nikas & Audio',
    guideShortcutsTab: 'Shortcuts & Export',
    vocalStageTitle: 'Vocal Riyaaz Stage',
    vocalModeBadge: 'Vocalist & Singer Mode',
    vocalStageSubtitle:
      'Distraction-free Tabla Theka, Dual Acoustic Tanpura, Swarmandal & Live Swara Pitch Monitor.',
    playAccompanimentBtn: 'Play Tabla & Tanpura',
    stopAccompanimentBtn: 'Stop Accompaniment',
    dailyRoutinesHeading: 'Guided Daily Riyaaz',
    startRoutineBtn: 'Start',
    nextStepBtn: 'Next Step',
    stopRoutineBtn: 'End Routine',
    finishRoutineToast: '✓ Daily Riyaaz routine complete & saved to Diary!',
    hapticSamLabel: 'Haptic Sam',
    setlistHeading: 'Lesson / Concert Setlist Queue',
    playSetlistBtn: 'Play Setlist',
    loadStarterSetBtn: 'Load Beginner Trio (#1→#3)',
    addToSetlistTitle: 'Add / Remove from Setlist',
    audioProfilePhone: 'Phone Speaker',
    ws1NavShort: '1. Taal',
    ws2NavShort: '2. Bandish',
    ws3NavShort: '3. Tools',
    vocalNav1: '1. Vocal Riyaaz Stage',
    vocalNav1Short: '1. Vocal',
    vocalNav2: '2. Recorder & Diary',
    vocalNav2Short: '2. Diary',
    roleTabla: 'Tabla',
    roleVocal: 'Vocal',
    playShortBtn: 'Play',
    customTaalNameLabel: 'Taal Name',
    customTaalNamePlaceholder: 'e.g. Pancham Sawari',
    customTaalPatternLabel: 'Vibhag Pattern (e.g. 3+4+4+4)',
    customTaalKhaliLabel: 'Khali on Vibhag #',
    surpetiChannel: 'Sur-Peti',
    surpetiToggleLabel: 'Sur-Peti (Shruti Box)',
    swarmandalChannel: 'Swarmandal',
    strumBtn: '♫ Strum',
    dualTanpuraLabel: 'Dual Tanpura',
    finePitchLabel: 'Fine-Pitch (Shruti):',
    matchMyTablaBtn: 'Match My Tabla',
    strikeNaPrompt: 'Strike "Na"...',
    manjeeraLabel: 'Manjeera',
    samBellLabel: 'Sam Bell',
    spacePracticeRoom: 'Practice Room',
    spaceBaithakHall: 'Baithak Hall',
    spaceDarbarHall: 'Darbar Hall',
    iemCrossfeedLabel: 'IEM Crossfeed',
    livingFeelLabel: 'Living Feel:',
    livingStrictLabel: 'Strict',
    livingUstadLabel: 'Ustad',
    hdOfflinePackLabel: 'HD Offline Pack:',
    cacheOfflineBtn: 'Cache Offline',
  },

  kn: {
    appTitle: 'ತಾಳ ಲಿಪಿ',
    tablaStudioBadge: 'ತಬಲಾ ಸ್ಟುಡಿಯೋ',

    sam: 'ಸಮ್',
    tali: 'ತಾಳಿ',
    khali: 'ಖಾಲಿ',
    samResolution: 'ಸಮ್ ಮುಕ್ತಾಯ',
    matra: 'ಮಾತ್ರೆ',
    matras: 'ಮಾತ್ರೆಗಳು',
    vibhag: 'ವಿಭಾಗ',
    avartan: 'ಆವರ್ತನ',
    beatRange: (s, e) => `ಮಾತ್ರೆ ${s}–${e}`,
    singleBeat: (n) => `ಮಾತ್ರೆ ${n}`,

    chooseTaalHeading: 'ತಾಳ ಆಯ್ಕೆ',
    newCustomTaalBtn: 'ಹೊಸ ತಾಳ',
    baseTheka: 'ಶುದ್ಧ ಥೇಕಾ',
    thekaPrakarsHeading: 'ಥೇಕಾ ಮತ್ತು ಪ್ರಕಾರಗಳು',
    subdivisionExplorerHeading: '೧೨ ಲಯಕಾರಿ ವಿಭಾಗಗಳು',
    playTaalTheka: 'ತಾಳ ನುಡಿಸಿ',
    stopPlayback: 'ನಿಲ್ಲಿಸಿ',
    taalChakraLabel: 'ತಾಳ ಚಕ್ರ',

    catStandardLaya: 'ಮೂಲ ಲಯಕಾರಿ (1×–4×)',
    catJatiLaya: 'ಪಂಚ-ಜಾತಿ (3, 4, 5, 7, 9)',
    catFractionalLaya: 'ಆಡ್ / ಕುವಾಡ್ / ಬಿಯಾಡ್',

    newCustomKayda: '+ ಹೊಸ ರಚನೆ',
    precomposedKaydas: 'ಸಾಂಪ್ರದಾಯಿಕ ಕಾಯ್ದಾ, ಪೇಶ್ಕಾರ್, ರೇಲಾ, ಪರನ್ ಮತ್ತು ಲಗ್ಗಿ',
    kaydaThemeTitle: 'ಮೂಲ ರಚನೆ (ಭರಿ ಮತ್ತು ಖಾಲಿ)',
    playThisKayda: 'ರಚನೆ ನುಡಿಸಿ',
    playFullSoloBtn: 'ಪೂರ್ಣ ಸೋಲೋ ನುಡಿಸಿ',
    mirrorBhariToKhali: 'ಭರಿ → ಖಾಲಿ',
    lineEdit: 'ಸಾಲಿನಲ್ಲಿ ಬರೆಯಿರಿ',
    quickBolPalette: 'ಬೋಲ್ ಆಯ್ಕೆ ಫಲಕ',
    replaceAndAdvance: 'ಬದಲಿಸಿ & ಮುಂದೆ',
    subdivideMatra: '+ ಉಪ-ವಿಭಾಗ',
    phoneticHint:
      'ಲೂಪ್ ಮಾಡಲು ಎರಡು ಮಾತ್ರೆಗಳ ಮೇಲೆ Shift+ಒತ್ತಿ, ಅಥವಾ ಡಬಲ್-ಕ್ಲಿಕ್ ಮಾಡಿ ಟೈಪ್ ಮಾಡಿ ("dha " → "ಧಾ ").',

    paltasListHeading: 'ಪಲ್ಟಾಗಳು',
    addPaltaFromKayda: '+ ಕಾಯ್ದಾದಿಂದ ಪಲ್ಟಾ',
    smartGeneratePaltasBtn: '೬ ಪಲ್ಟಾಗಳನ್ನು ಸ್ವಯಂ ರಚಿಸಿ (ಪ್ರಸ್ತಾರ)',
    playThisPalta: 'ಪಲ್ಟಾ ನುಡಿಸಿ',
    noPaltasYet: 'ಇನ್ನೂ ಯಾವುದೇ ಪಲ್ಟಾ ಇಲ್ಲ. "೬ ಪಲ್ಟಾಗಳನ್ನು ಸ್ವಯಂ ರಚಿಸಿ" ಒತ್ತಿ.',

    composedTihaisTab: 'ಸಿದ್ಧ ತಿಹಾಯಿ ಮತ್ತು ಚಕ್ರದಾರ್',
    tihaiCalculatorTab: 'ತಿಹಾಯಿ, ಚಕ್ರದಾರ್ ಮತ್ತು ಕಮಾಲಿ ಗಣಕ',
    playTihai: 'ತಿಹಾಯಿ ನುಡಿಸಿ',
    attachToCurrentKayda: 'ರಚನೆಗೆ ಸೇರಿಸಿ',
    attachedTihaiHeading: 'ಮುಕ್ತಾಯದ ತಿಹಾಯಿ',
    bedamBadge: 'ಬೇದಮ್',
    damdarBadge: 'ದಮ್ದಾರ್',
    chakradarBadge: 'ಚಕ್ರದಾರ್ (3×3)',
    simpleTihaiCalcMode: 'ಸಾಮಾನ್ಯ (3×)',
    chakradarCalcMode: 'ಚಕ್ರದಾರ್ (3×3)',
    kamaaliCalcMode: 'ಕಮಾಲಿ (9 ಧಾ)',

    printSheetBtn: 'ಮುದ್ರಿಸಿ',

    playTaalBtn: 'ತಾಳ ನುಡಿಸಿ',
    lehraOff: 'ಲೆಹ್ರಾ: ಆಫ್',
    lehraHarmonium: 'ಹಾರ್ಮೋನಿಯಂ',
    lehraSarangi: 'ಸಾರಂಗಿ',
    lehraBansuri: 'ಬಾನ್ಸುರಿ (ಕೊಳಲು)',
    lehraSantoor: 'ಸಂತೂರ್',
    lehraSitar: 'ಸಿತಾರ್',
    tanpuraLabel: 'ತಾನ್ಪುರ',
    tapTempo: 'ಟ್ಯಾಪ್',
    tonicSa: 'ಸ',

    mixerBtn: 'ಧ್ವನಿ ಮಿಕ್ಸರ್',
    mixerTitle: 'ಲೆಹ್ರಾ ರಾಗ, ತಾನ್ಪುರ ಮತ್ತು ೮-ಚಾನೆಲ್ ಮಿಕ್ಸರ್',
    dayanChannel: 'ದಾಯನ್ (ತಬಲಾ)',
    bayanChannel: 'ಬಾಯನ್ (ಡಗ್ಗಾ)',
    lehraChannel: 'ಲೆಹ್ರಾ (ನಗ್ಮಾ)',
    tanpuraChannel: 'ತಾನ್ಪುರ ಶ್ರುತಿ',
    roomAcousticLabel: 'ಬೈಠಕ್ ಕೋಣೆಯ ಗುಂಜನೆ (Reverb)',

    speedTrainerBtn: 'ವೇಗ ವರ್ಧಕ',
    speedTrainerTitle: 'ಸ್ವಯಂಚಾಲಿತ ರಿಯಾಜ್ ವೇಗ ವರ್ಧಕ',
    speedTrainerEnable: 'ಸಮ್ ಮೇಲೆ ಸ್ವಯಂ ವೇಗ ಹೆಚ್ಚಿಸಿ',
    speedStepLabel: '+BPM ಏರಿಕೆ',
    speedEveryAvartanLabel: 'ಎಷ್ಟು ಆವರ್ತನಕ್ಕೊಮ್ಮೆ',
    speedTargetBpmLabel: 'ಗರಿಷ್ಠ BPM',

    countInLabel: '೪-ಮಾತ್ರೆ ಕೌಂಟ್-ಇನ್',
    handColorsToggle: 'ಬಾಯನ್/ದಾಯನ್ ಬಣ್ಣ',
    nikasOverlayToggle: 'ನಿಕಾಸ್ ಬೆರಳು ಸಂಕೇತ',
    loopRangeHint: 'ಮಾತ್ರೆ ಲೂಪ್ ಮಾಡಲು Shift+ಒತ್ತಿ',
    clearLoopBtn: 'ಲೂಪ್ ತೆಗೆಯಿರಿ',
    baithakStageBtn: 'ಬೈಠಕ್ ಪರದೆ',
    micCoachBtn: 'ಮೈಕ್ ಕೋಚ್',
    undoBtn: 'ಹಿಂದೆ',
    redoBtn: 'ಮುಂದೆ',

    ws1Nav: '೧. ತಾಳ ಮತ್ತು ರಿಯಾಜ್',
    ws2Nav: '೨. ಬಂದಿಶ್ ಸ್ಟುಡಿಯೋ',
    ws3Nav: '೩. ಪರಿಕರಗಳು & ಡೈರಿ',
    lehraStripHeading: 'ಲೆಹ್ರಾ (ನಗ್ಮಾ) ಸಾಥ್',
    repertoireSidebarTitle: 'ರಚನೆಗಳ ಸಂಗ್ರಹ',
    allTaalsFilter: 'ಎಲ್ಲಾ ತಾಳಗಳು',
    allFormsFilter: 'ಎಲ್ಲಾ ಪ್ರಕಾರಗಳು',
    editModeToggle: 'ಬೋಲ್ ತಿದ್ದುಪಡಿ',
    doneEditingBtn: 'ತಿದ್ದುಪಡಿ ಮುಗಿಸಿ',
    jumpTheme: 'ಬೋಲ್ (ಮೂಲ)',
    jumpPaltas: 'ಪಲ್ಟಾಗಳು',
    jumpTihai: 'ತಿಹಾಯಿ',
    changeTihaiBtn: 'ತಿಹಾಯಿ ಆರಿಸಿ / ಗಣಿಸಿ',
    openBandishStudioCta: 'ಬಂದಿಶ್ ಸ್ಟುಡಿಯೋ',
    toolTabTihai: 'ತಿಹಾಯಿ & ಚಕ್ರದಾರ್ ಗಣಕ',
    toolTabOcr: 'ಕನ್ನಡ ಡೈರಿ OCR',
    toolTabCoach: 'ಮೈಕ್ ಕೋಚ್, ದಾಖಲೆ & ನನ್ನ ತಬಲಾ',
    toolTabBooklet: 'ಪೂರ್ಣ ಪುಟ & PDF ಪುಸ್ತಕ',
    toolTabBackup: 'ಬ್ಯಾಕಪ್ / ರಿಸ್ಟೋರ್',

    taalCountSuffix: 'ತಾಳಗಳು',
    saveTaalBtn: 'ತಾಳ ಉಳಿಸಿ',
    cancelBtn: 'ರದ್ದುಮಾಡಿ',
    closeBtn: 'ಮುಚ್ಚಿ',
    applyBolsBtn: 'ಬೋಲ್ ಅನ್ವಯಿಸಿ',
    hideSwarasBtn: 'ಸ್ವರ ಮರೆಮಾಡಿ',
    showSwarasBtn: 'ಲೆಹ್ರಾ ಸ್ವರ ಸಾಲು ತೋರಿಸಿ',
    searchRepertoirePlaceholder: 'ಧಾ ತಿ ಧಾ, ರೇಲಾ, ಅಜ್ರಾಡಾ ಹುಡುಕಿ...',
    bpmUnit: 'ಗತಿ (BPM)',
    customStrokesLink: 'ನನ್ನ ತಬಲಾ ಧ್ವನಿ (.wav) ಸೇರಿಸಿ →',

    calcStartMatra: 'ಪ್ರಾರಂಭದ ಮಾತ್ರೆ',
    calcLandingMatra: 'ಮುಕ್ತಾಯ ಮಾತ್ರೆ (ಸಮ್)',
    calcAvartans: 'ಆವರ್ತನಗಳು',
    calcLayaSpeed: 'ಲಯ ಗತಿ',
    calcSolutionsHeading: 'ಪರಿಹಾರಗಳು',
    calcReverseFinder: 'ಪ್ರಾರಂಭದ ಮಾತ್ರೆ ಹುಡುಕಿ',
    calcStartOnMatra: 'ಪ್ರಾರಂಭಿಸಿ:',
    calcPallaBolsLabel: 'ಪಲ್ಲಾ ಬೋಲ್‌ಗಳು',

    ocrBadge: 'ಕೈಬರಹದ ಕನ್ನಡ ಡೈರಿ OCR',
    ocrHeading: 'ಕೈಬರಹದ ತಬಲಾ ನೋಟ್ಸ್ ಡಿಜಿಟೈಸ್ ಮಾಡಿ',
    ocrSubtitle:
      'ನಿಮ್ಮ ಕೈಬರಹದ ಕನ್ನಡ ತಬಲಾ ಡೈರಿಯ ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ — ತಾಳ, ಕಾಯ್ದಾ, ಪಲ್ಟಾ ಮತ್ತು ತಿಹಾಯಿಗಳನ್ನು ನೇರವಾಗಿ ಗ್ರಿಡ್‌ಗೆ ಪಡೆಯಿರಿ.',
    ocrApiKeyPlaceholder: 'Gemini API ಕೀಲಿ (ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಸುರಕ್ಷಿತ)...',
    ocrPhotoStep: '೧. ಡೈರಿ ಪುಟದ ಫೋಟೋ',
    ocrChoosePhoto: 'ಡೈರಿ ಫೋಟೋ ಆಯ್ಕೆ ಮಾಡಲು ಇಲ್ಲಿ ಒತ್ತಿ (JPG, PNG, WEBP)',
    ocrExtractBtn: 'ಬೋಲ್‌ಗಳನ್ನು ಗ್ರಿಡ್‌ಗೆ ತೆಗೆಯಿರಿ',
    ocrReviewStep: '೨. ಪರಿಶೀಲಿಸಿ ಮತ್ತು ಸಂಗ್ರಹಕ್ಕೆ ಉಳಿಸಿ',
    ocrSaveBtn: 'ಸ್ಟುಡಿಯೋ ಸಂಗ್ರಹಕ್ಕೆ ಉಳಿಸಿ',
    ocrEmptyHint:
      'ಇನ್ನೂ ಯಾವುದೇ ಡೈರಿ ಪುಟವನ್ನು ಓದಿಲ್ಲ. ಎಡಭಾಗದಲ್ಲಿ ಫೋಟೋ ಆಯ್ಕೆ ಮಾಡಿ.',

    coachSubMic: 'ಮೈಕ್ ಲಯ ಮೀಟರ್ & ರೆಕಾರ್ಡರ್',
    coachSubDiary: 'ರಿಯಾಜ್ ದಾಖಲೆ & ಗತಿ ಪ್ರಗತಿ',
    coachSubStrokes: 'ನನ್ನ ತಬಲಾ ಧ್ವನಿ (.wav)',
    coachMeterTitle: 'ನೇರ ಲಯ ನಿಖರತೆ ಮೀಟರ್',
    coachMeterSub:
      'ಲೆಹ್ರಾ/ಥೇಕಾ ಜೊತೆಗೆ ನಿಮ್ಮ ನಿಜವಾದ ತಬಲಾ ನುಡಿಸಿ — ಪ್ರತಿ ಏಟು ಮುಂಚಿತವಾಗಿದೆಯೇ ಅಥವಾ ತಡವಾಗಿದೆಯೇ ಎಂದು ನೋಡಿ.',
    coachStartMicBtn: 'ಲಯ ಮೀಟರ್ ಪ್ರಾರಂಭಿಸಿ',
    coachStopMicBtn: 'ಮೈಕ್ ನಿಲ್ಲಿಸಿ',
    coachRecordTakeBtn: 'ರಿಯಾಜ್ ರೆಕಾರ್ಡ್ ಮಾಡಿ',
    coachSaveTakeBtn: 'ರೆಕಾರ್ಡಿಂಗ್ ಉಳಿಸಿ',
    coachSavedTakesTitle: 'ಉಳಿಸಿದ ರಿಯಾಜ್ ಧ್ವನಿಮುದ್ರಣಗಳು',
    coachNoTakesHint:
      'ಯಾವುದೇ ರೆಕಾರ್ಡಿಂಗ್ ಇಲ್ಲ. ಲೆಹ್ರಾ ಜೊತೆ ನುಡಿಸುವಾಗ "ರಿಯಾಜ್ ರೆಕಾರ್ಡ್ ಮಾಡಿ" ಒತ್ತಿ.',
    diaryStreakLabel: 'ದೈನಂದಿನ ಸರಣಿ',
    diaryMinutesLabel: 'ಒಟ್ಟು ಅಭ್ಯಾಸ ಸಮಯ',
    diaryAvartansLabel: 'ಒಟ್ಟು ಆವರ್ತನಗಳು',
    diaryPeakBpmLabel: 'ಗರಿಷ್ಠ ವೇಗ',
    diaryRecentSessionsTitle: 'ಇತ್ತೀಚಿನ ಅಭ್ಯಾಸ ಅವಧಿಗಳು',
    strokesIntro:
      'ನಿಮ್ಮ ಸ್ವಂತ ತಬಲಾದ ಏಟುಗಳನ್ನು (.wav / .mp3) ಅಪ್‌ಲೋಡ್ ಮಾಡಿ ಅಥವಾ ಸ್ಟುಡಿಯೋ ಧ್ವನಿಗೆ ಮರಳಿ.',
    strokesUploadBtn: '.wav ಸೇರಿಸಿ',

    scoreSingleTab: 'ಪೂರ್ಣ ಬಂದಿಶ್ ಪುಟ',
    scoreBookletTab: 'ಬಹು-ಬಂದಿಶ್ PDF ಪುಸ್ತಕ',
    scoreDualEnglishLabel: '+ ಇಂಗ್ಲಿಷ್ ಅಕ್ಷರ ಸಾಲು ಸೇರಿಸಿ',
    scoreSelectPrompt: 'ಮುದ್ರಣ ಪುಸ್ತಕದಲ್ಲಿ ಸೇರಿಸಲು ರಚನೆಗಳನ್ನು ಆರಿಸಿ:',
    backupDesc:
      'ನಿಮ್ಮ ಎಲ್ಲಾ ಕಾಯ್ದಾ, ಪಲ್ಟಾ, ತಿಹಾಯಿ, ಹೊಸ ತಾಳ ಮತ್ತು ರಿಯಾಜ್ ದಾಖಲೆಗಳನ್ನು JSON ಕಡತವಾಗಿ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ ಅಥವಾ ಮರುಸ್ಥಾಪಿಸಿ.',
    backupDownloadBtn: 'ಸ್ಟುಡಿಯೋ ಬ್ಯಾಕಪ್ ಡೌನ್‌ಲೋಡ್ (.json)',
    backupRestoreBtn: 'ಬ್ಯಾಕಪ್ ಕಡತದಿಂದ ಮರುಸ್ಥಾಪಿಸಿ (.json)',
    backupDownloadedToast: '✓ ಸ್ಟುಡಿಯೋ ಬ್ಯಾಕಪ್ ಡೌನ್‌ಲೋಡ್ ಆಗಿದೆ',

    layerTabla: 'ತಬಲಾ',
    layerLehra: 'ಲೆಹ್ರಾ',
    layerTanpura: 'ತಾನ್ಪುರ',
    layerClaps: 'ತಾಳಿ',
    layerPadhant: 'ಪಢಂತ್',
    presetLehraOnly: 'ಕೇವಲ ಲೆಹ್ರಾ (ತಬಲಾ ಅಭ್ಯಾಸಕ್ಕೆ)',
    presetFullEnsemble: 'ಪೂರ್ಣ ಮೇಳ',
    presetTablaSolo: 'ಕೇವಲ ತಬಲಾ',
    presetPadhantClaps: 'ಪಢಂತ್ + ತಾಳಿ',
    playLehraOnlyBtn: 'ಕೇವಲ ಲೆಹ್ರಾ ನುಡಿಸಿ',
    voiceFemale: 'ಧ್ವನಿ: ವಿದುಷಿ',
    voiceMale: 'ಧ್ವನಿ: ಗುರು',
    gapTrainerTitle: 'ಮೌನ-ಆವರ್ತನ ಲಯ ಪರೀಕ್ಷಕ (Gap Trainer)',
    gapTrainerEnable: 'ಕೆಲವು ಆವರ್ತನ ತಬಲಾ ಮೌನಗೊಳಿಸಿ (ಲಯ ಹಿಡಿಯಿರಿ!)',
    gapActiveBanner: 'ಮೌನ ಆವರ್ತನ — ಸಮ್ ವರೆಗೆ ನೀವೇ ತಬಲಾ ನುಡಿಸಿ!',
    toolTabTuner: 'ದಾಯನ್ ಶ್ರುತಿ ಟ್ಯೂನರ್',
    exportLehraWavBtn: 'ಲೆಹ್ರಾ .WAV ಡೌನ್‌ಲೋಡ್',
    exportSoloWavBtn: 'ಸೋಲೋ .WAV ಡೌನ್‌ಲೋಡ್',
    shareBandishBtn: 'ಲಿಂಕ್ ಹಂಚಿಕೊಳ್ಳಿ',
    shareLinkCopiedToast: '✓ ರಚನೆಯ ಹಂಚಿಕೆ ಲಿಂಕ್ ಕಾಪಿ ಆಗಿದೆ!',
    legendBothHands: 'ಎರಡೂ ಕೈ (ಧಾ/ಧಿನ್)',
    legendDayan: 'ದಾಯನ್ (ನಾ/ತಿನ್)',
    legendBayan: 'ಬಾಯನ್ (ಗೆ/ಗ)',
    legendClosed: 'ಮುಚ್ಚಿದ ಏಟು (ತಿ/ತೆ/ಕೆ)',

    layaAll: 'ಎಲ್ಲಾ ಪ್ರಕಾರಗಳು',
    layaVilambit: 'ವಿಲಂಬಿತ್',
    layaMadhya: 'ಮಧ್ಯ',
    layaDrut: 'ದ್ರುತ್',
    layaAtiDrut: 'ಅತಿ-ದ್ರುತ್ (300+)',
    layaBhajanLaggi: 'ಭಜನ್ / ಲಗ್ಗಿ',
    tabEndings: 'ಮುಕ್ತಾಯ (ತಿಹಾಯಿ → ಸಮ್)',
    endWithTihaiBtn: 'ತಿಹಾಯಿ ಮುಕ್ತಾಯ → ಸಮ್',
    cancelEndingBtn: 'ರದ್ದುಗೊಳಿಸಿ',
    endingCueCountdown: (beats) => `${beats} ಮಾತ್ರೆಯಲ್ಲಿ ತಿಹಾಯಿ…`,
    endingPlayingBanner: 'ಸಮ್ ಮೇಲೆ ಮುಕ್ತಾಯ…',
    keepTanpuraOnEnd: 'ಸಮ್ ನಂತರ ತಾನ್‌ಪುರ ಉಳಿಸಿ',
    layaLockedBadge: 'ಲಯ ಮಿತಿ',
    unlockLayaBtn: 'BPM ಅನ್‌ಲಾಕ್',
    addCustomFormBtn: '+ ಹೊಸ ಪ್ರಕಾರ',
    addCustomEndingBtn: '+ ಹೊಸ ಮುಕ್ತಾಯ',
    auditionEndingBtn: 'ಮುಕ್ತಾಯ ಕೇಳಿ',
    switchInstantLabel: 'ತಕ್ಷಣ',
    switchNextSamLabel: 'ಮುಂದಿನ ಸಮ್',
    switchingToNextSam: (label, beats) => `ಸಮ್‌ನಲ್ಲಿ "${label}" ಬದಲಾವಣೆ (${beats})…`,
    shrutiBoxOnlyBtn: 'ಶ್ರುತಿ ಬಾಕ್ಸ್ ಮಾತ್ರ',
    shrutiBoxActiveLabel: 'ಶ್ರುತಿ ನಾದ ಚಾಲನೆಯಲ್ಲಿದೆ',
    concertRefLabel: 'ಸಂಗೀತ ಶ್ರುತಿ',
    audioProfileRoom: 'ಹಾಲ್ ಅಕೌಸ್ಟಿಕ್',
    audioProfileDry: 'ಇಯರ್‌ಫೋನ್ (ಡ್ರೈ)',
    exportWithEndingWavBtn: 'ತಿಹಾಯಿ ಮುಕ್ತಾಯ .WAV',
    warmupDrillsHeading: 'ಗುರು ಕೈ-ಸಾಧನೆ ಬೋಲ್ ವ್ಯಾಯಾಮ',
    stageCurrentBeat: 'ಈಗ',
    stageNextBeat: 'ಮುಂದಿನ ಮಾತ್ರೆ',
    stageCycleTrack: 'ಆವರ್ತನ ಗತಿ',
    stageTapTempo: 'ಟ್ಯಾಪ್',
    filterAllLevels: 'ಎಲ್ಲಾ ಹಂತಗಳು',
    filterBeginner: 'ಪ್ರಾರಂಭಿಕ (ಸರಳ)',
    filterIntermediate: 'ಮಧ್ಯಮ',
    filterConcert: 'ಕನ್ಸರ್ಟ್',
    filterFavoritesOnly: '★ ಮೆಚ್ಚಿನವು',
    filterAllSpeeds: 'ಎಲ್ಲಾ ಗತಿ',
    filterSlowBpm: 'ನಿಧಾನ (≤೭೫)',
    filterMediumBpm: 'ಮಧ್ಯ (೭೬–೧೩೦)',
    filterFastBpm: 'ವೇಗ (೧೩೦+)',
    filterAllLineages: 'ಎಲ್ಲಾ ಘರಾನಾ',
    filterBeginnerSource: 'ಸರಳ ಪ್ರಾರಂಭಿಕ',
    filterGuruSource: 'ಗುರು ನೋಟ್‌ಬುಕ್',
    filterCustomSource: 'ಸ್ವಂತ ರಚನೆಗಳು',
    resetFiltersBtn: 'ಫಿಲ್ಟರ್ ತೆರವುಗೊಳಿಸಿ',
    noMatchingCompsHint: 'ಈ ಫಿಲ್ಟರ್‌ಗೆ ಹೊಂದುವ ರಚನೆಗಳು ಕಂಡುಬಂದಿಲ್ಲ.',
    slowRiyazGuideHint: 'ಸರಳ ಪ್ರಾರಂಭಿಕ ಸಲಹೆ: ಮೊದಲು ೪೮–೬೦ BPM (ಅಥವಾ 0.5× ವೇಗ) ದಲ್ಲಿ ಸ್ಪಷ್ಟವಾಗಿ ಪಢಂತ್ ಹೇಳಿ ಅಭ್ಯಾಸ ಮಾಡಿ.',
    swaraTapHint: 'ಶುದ್ಧ ಸ್ವರ ಕೇಳಲು ಯಾವುದೇ ಸ್ವರದ ಮೇಲೆ ಒತ್ತಿ (ಚಿನ್ನದ ಚುಕ್ಕೆ = ಆಯ್ದ ರಾಗದ ಸ್ವರ)',
    alankarHeading: 'ರಾಗ ಆರೋಹ ಮತ್ತು ಅಲಂಕಾರ ಅಭ್ಯಾಸ',
    playAlankarBtn: 'ಅಲಂಕಾರ ನುಡಿಸಿ',
    stopAlankarBtn: 'ನಿಲ್ಲಿಸಿ',
    saptakMandra: 'ಮಂದ್ರ',
    saptakMadhya: 'ಮಧ್ಯ',
    saptakTaar: 'ತಾರ',
    ragaScaleBadge: 'ರಾಗದ ಸ್ವರಗಳು',
    quickGuideBtn: 'ಮಾರ್ಗದರ್ಶಿ',
    completeStudioGuide: 'ಸಂಪೂರ್ಣ ಸ್ಟುಡಿಯೋ ಮಾರ್ಗದರ್ಶಿ',
    guideColorsAudioTab: 'ಬಣ್ಣಗಳು, ನಿಕಾಸ್ & ಧ್ವನಿ',
    guideShortcutsTab: 'ಶಾರ್ಟ್‌ಕಟ್ & ಎಕ್ಸ್‌ಪೋರ್ಟ್',
    vocalStageTitle: 'ಗಾಯನ ರಿಯಾಜ್ ವೇದಿಕೆ',
    vocalModeBadge: 'ಗಾಯಕ / ಶಾಸ್ತ್ರೀಯ ಗಾಯನ ಮೋಡ್',
    vocalStageSubtitle:
      'ಶುದ್ಧ ತಬಲಾ ಠೇಕಾ, ಜೋಡಿ ತಂಬೂರಿ, ಸ್ವರಮಂಡಲ ಮತ್ತು ಲೈವ್ ಸ್ವರ ಶ್ರುತಿ ಮೀಟರ್.',
    playAccompanimentBtn: 'ತಬಲಾ & ತಂಬೂರಿ ನುಡಿಸಿ',
    stopAccompanimentBtn: 'ಸಾಥ್ ನಿಲ್ಲಿಸಿ',
    dailyRoutinesHeading: 'ದೈನಂದಿನ ರಿಯಾಜ್ ವೇಳಾಪಟ್ಟಿ',
    startRoutineBtn: 'ಪ್ರಾರಂಭಿಸಿ',
    nextStepBtn: 'ಮುಂದಿನ ಹಂತ',
    stopRoutineBtn: 'ಮುಗಿಸಿ',
    finishRoutineToast: '✓ ದೈನಂದಿನ ರಿಯಾಜ್ ಪೂರ್ಣಗೊಂಡು ಡೈರಿಯಲ್ಲಿ ಉಳಿಸಲಾಗಿದೆ!',
    hapticSamLabel: 'ಸಮ್ ಕಂಪನ',
    setlistHeading: 'ಪಾಠ / ಕನ್ಸರ್ಟ್ ಸೆಟ್‌ಲಿಸ್ಟ್',
    playSetlistBtn: 'ಸೆಟ್‌ಲಿಸ್ಟ್ ನುಡಿಸಿ',
    loadStarterSetBtn: 'ಪ್ರಾರಂಭಿಕ ತ್ರಯ (#೧→#೩) ಲೋಡ್ ಮಾಡಿ',
    addToSetlistTitle: 'ಸೆಟ್‌ಲಿಸ್ಟ್‌ಗೆ ಸೇರಿಸಿ / ತೆಗೆಯಿರಿ',
    audioProfilePhone: 'ಫೋನ್ ಸ್ಪೀಕರ್',
    ws1NavShort: '೧. ತಾಳ',
    ws2NavShort: '೨. ಬಂದಿಶ್',
    ws3NavShort: '೩. ಸಾಧನ',
    vocalNav1: '೧. ಗಾಯನ ವೇದಿಕೆ',
    vocalNav1Short: '೧. ಗಾಯನ',
    vocalNav2: '೨. ರೆಕಾರ್ಡರ್ & ಡೈರಿ',
    vocalNav2Short: '೨. ಡೈರಿ',
    roleTabla: 'ತಬಲಾ',
    roleVocal: 'ಗಾಯನ',
    playShortBtn: 'ನುಡಿಸಿ',
    customTaalNameLabel: 'ತಾಳದ ಹೆಸರು',
    customTaalNamePlaceholder: 'ಉದಾ: ಪಂಚಮ ಸವಾರಿ',
    customTaalPatternLabel: 'ವಿಭಾಗ ವಿನ್ಯಾಸ (3+4+4+4)',
    customTaalKhaliLabel: 'ಖಾಲಿ ವಿಭಾಗ #',
    surpetiChannel: 'ಸುರ್-ಪೇಟಿ',
    surpetiToggleLabel: 'ಸುರ್-ಪೇಟಿ (ಶ್ರುತಿ ಪೆಟ್ಟಿಗೆ)',
    swarmandalChannel: 'ಸ್ವರಮಂಡಲ',
    strumBtn: '♫ ಮೀಟಿರಿ',
    dualTanpuraLabel: 'ಜೋಡಿ ತಾನ್ಪುರ',
    finePitchLabel: 'ಸೂಕ್ಷ್ಮ ಶ್ರುತಿ:',
    matchMyTablaBtn: 'ನನ್ನ ತಬಲಾ ಶ್ರುತಿ ಹಿಡಿ',
    strikeNaPrompt: '"ನಾ" ಬಾರಿಸಿ...',
    manjeeraLabel: 'ಮಂಜೀರಾ',
    samBellLabel: 'ಸಮ್ ಗೆಜ್ಜೆ',
    spacePracticeRoom: 'ಅಭ್ಯಾಸ ಕೋಣೆ',
    spaceBaithakHall: 'ಬೈಠಕ್ ಹಾಲ್',
    spaceDarbarHall: 'ದರ್ಬಾರ್ ಸಭಾಂಗಣ',
    iemCrossfeedLabel: 'IEM ಕ್ರಾಸ್‌ಫೀಡ್',
    livingFeelLabel: 'ನೈಜ ಸಾಥ್:',
    livingStrictLabel: 'ನಿಖರ',
    livingUstadLabel: 'ಉಸ್ತಾದ್',
    hdOfflinePackLabel: 'ಆಫ್‌ಲೈನ್ ಧ್ವನಿ ಪ್ಯಾಕ್:',
    cacheOfflineBtn: 'ಆಫ್‌ಲೈನ್ ಉಳಿಸಿ',
  },

  hi: {
    appTitle: 'ताल लिपि',
    tablaStudioBadge: 'तबला स्टूडियो',

    sam: 'सम',
    tali: 'ताली',
    khali: 'खाली',
    samResolution: 'सम समाप्ति',
    matra: 'मात्रा',
    matras: 'मात्राएँ',
    vibhag: 'विभाग',
    avartan: 'आवर्तन',
    beatRange: (s, e) => `मात्रा ${s}–${e}`,
    singleBeat: (n) => `मात्रा ${n}`,

    chooseTaalHeading: 'ताल चयन',
    newCustomTaalBtn: 'नया ताल',
    baseTheka: 'शुद्ध ठेका',
    thekaPrakarsHeading: 'ठेका एवं प्रकार',
    subdivisionExplorerHeading: '१२ लयकारी व पंच-जाति विभाग',
    playTaalTheka: 'ताल बजाएँ',
    stopPlayback: 'रोकें',
    taalChakraLabel: 'ताल चक्र',

    catStandardLaya: 'प्रमुख लयकारी (1×–4×)',
    catJatiLaya: 'पंच-जाति (3, 4, 5, 7, 9)',
    catFractionalLaya: 'आड़ / कुआड़ / बियाड़',

    newCustomKayda: '+ नई बंदिश',
    precomposedKaydas: 'पारंपरिक कायदे, पेशकार, रेला, परन व लग्गी',
    kaydaThemeTitle: 'मूल बंदिश (भरी व खाली)',
    playThisKayda: 'थीम बजाएँ',
    playFullSoloBtn: 'पूर्ण सोलो बजाएँ',
    mirrorBhariToKhali: 'भरी → खाली',
    lineEdit: 'पंक्ति संपादन',
    quickBolPalette: 'बोल पटल',
    replaceAndAdvance: 'बदलें व आगे',
    subdivideMatra: '+ उप-विभाग',
    phoneticHint:
      'लूप के लिए दो मात्राओं पर Shift+Click करें, या डबल-क्लिक करके टाइप करें ("dha " → "धा ")।',

    paltasListHeading: 'पलटे',
    addPaltaFromKayda: '+ कायदे से पलटा',
    smartGeneratePaltasBtn: '६ पलटे स्वतः बनाएँ (प्रस्तार)',
    playThisPalta: 'पलटा बजाएँ',
    noPaltasYet: 'कोई पलटा नहीं है। "६ पलटे स्वतः बनाएँ" दबाएँ।',

    composedTihaisTab: 'रचित तिहाई व चक्रदार',
    tihaiCalculatorTab: 'तिहाई, चक्रदार व कमाली गणक',
    playTihai: 'तिहाई बजाएँ',
    attachToCurrentKayda: 'बंदिश में जोड़ें',
    attachedTihaiHeading: 'समापन तिहाई',
    bedamBadge: 'बेदम',
    damdarBadge: 'दमदार',
    chakradarBadge: 'चक्रदार (3×3)',
    simpleTihaiCalcMode: 'साधारण (3×)',
    chakradarCalcMode: 'चक्रदार (3×3)',
    kamaaliCalcMode: 'कमाली (9 धा)',

    printSheetBtn: 'प्रिंट',

    playTaalBtn: 'ताल बजाएँ',
    lehraOff: 'लहरा: बंद',
    lehraHarmonium: 'हारमोनियम',
    lehraSarangi: 'सारंगी',
    lehraBansuri: 'बाँसुरी',
    lehraSantoor: 'संतूर',
    lehraSitar: 'सितार',
    tanpuraLabel: 'तानपूरा',
    tapTempo: 'टैप',
    tonicSa: 'सा',

    mixerBtn: 'ध्वनि मिक्सर',
    mixerTitle: 'लहरा राग, तानपूरा व ८-चैनल मिक्सर',
    dayanChannel: 'दायाँ (तबला)',
    bayanChannel: 'बायाँ (डग्गा)',
    lehraChannel: 'लहरा (नग़मा)',
    tanpuraChannel: 'तानपूरा श्रुति',
    roomAcousticLabel: 'बैठक कक्ष गूँज (Reverb)',

    speedTrainerBtn: 'गति अभ्यास',
    speedTrainerTitle: 'स्वचालित रियाज़ गति वर्धक',
    speedTrainerEnable: 'सम पर गति बढ़ाएँ',
    speedStepLabel: '+BPM वृद्धि',
    speedEveryAvartanLabel: 'आवर्तन अंतराल',
    speedTargetBpmLabel: 'लक्ष्य BPM',

    countInLabel: '४-मात्रा काउंट-इन',
    handColorsToggle: 'बायाँ/दायाँ रंग',
    nikasOverlayToggle: 'निकास उँगली संकेत',
    loopRangeHint: 'मात्रा लूप हेतु Shift+दबाएँ',
    clearLoopBtn: 'लूप हटाएँ',
    baithakStageBtn: 'बैठक मंच मोड',
    micCoachBtn: 'माइक कोच',
    undoBtn: 'पूर्ववत',
    redoBtn: 'पुनः',

    ws1Nav: '१. ताल व रियाज़',
    ws2Nav: '२. बंदिश स्टूडियो',
    ws3Nav: '३. उपकरण व डायरी',
    lehraStripHeading: 'सजीव लहरा (नग़मा) संगति',
    repertoireSidebarTitle: 'बंदिश संग्रह',
    allTaalsFilter: 'सभी ताल',
    allFormsFilter: 'सभी विधाएँ',
    editModeToggle: 'बोल संपादन',
    doneEditingBtn: 'संपादन पूर्ण',
    jumpTheme: 'बोल (थीम)',
    jumpPaltas: 'पलटे',
    jumpTihai: 'तिहाई',
    changeTihaiBtn: 'तिहाई चुनें / गणना करें',
    openBandishStudioCta: 'बंदिश स्टूडियो',
    toolTabTihai: 'तिहाई व चक्रदार गणक',
    toolTabOcr: 'कन्नड़ डायरी OCR',
    toolTabCoach: 'माइक कोच, डायरी व कस्टम तबला',
    toolTabBooklet: 'पूर्ण बंदिश व PDF पुस्तिका',
    toolTabBackup: 'बैकअप / रिस्टोर',

    taalCountSuffix: 'ताल',
    saveTaalBtn: 'ताल सहेजें',
    cancelBtn: 'रद्द करें',
    closeBtn: 'बंद करें',
    applyBolsBtn: 'बोल लागू करें',
    hideSwarasBtn: 'स्वर छिपाएँ',
    showSwarasBtn: 'लहरा स्वर पट्टी दिखाएँ',
    searchRepertoirePlaceholder: 'धा ति धा, रेला, अजराड़ा खोजें...',
    bpmUnit: 'गति (BPM)',
    customStrokesLink: 'अपने तबले के बोल (.wav) जोड़ें →',

    calcStartMatra: 'प्रारंभ मात्रा',
    calcLandingMatra: 'समापन मात्रा (सम)',
    calcAvartans: 'आवर्तन',
    calcLayaSpeed: 'लय गति',
    calcSolutionsHeading: 'समाधान',
    calcReverseFinder: 'प्रारंभ मात्रा खोजक',
    calcStartOnMatra: 'यहाँ से उठाएँ:',
    calcPallaBolsLabel: 'पल्ला बोल',

    ocrBadge: 'हस्तलिखित डायरी OCR',
    ocrHeading: 'हस्तलिखित तबला नोट्स डिजिटाइज़ करें',
    ocrSubtitle:
      'अपनी हस्तलिखित तबला डायरी का फ़ोटो अपलोड करें और ताल, कायदा, पलटे व तिहाई सीधे ग्रिड में प्राप्त करें।',
    ocrApiKeyPlaceholder: 'Gemini API Key...',
    ocrPhotoStep: '१. डायरी पृष्ठ का फ़ोटो',
    ocrChoosePhoto: 'डायरी फ़ोटो चुनने के लिए क्लिक करें (JPG, PNG, WEBP)',
    ocrExtractBtn: 'बोल ग्रिड में निकालें',
    ocrReviewStep: '२. समीक्षा करें व संग्रह में सहेजें',
    ocrSaveBtn: 'स्टूडियो संग्रह में सहेजें',
    ocrEmptyHint:
      'अभी कोई डायरी पृष्ठ नहीं पढ़ा गया है। बाईं ओर स्पष्ट फ़ोटो चुनें।',

    coachSubMic: 'लाइव माइक लय कोच व रिकॉर्डर',
    coachSubDiary: 'रियाज़ डायरी व गति प्रगति',
    coachSubStrokes: 'मेरा कस्टम तबला (.wav)',
    coachMeterTitle: 'सजीव लय सटीकता मीटर',
    coachMeterSub:
      'लहरा व ठेके के साथ अपना तबला बजाएँ — प्रत्येक आघात की सूक्ष्म गति जाँचें।',
    coachStartMicBtn: 'लय मीटर प्रारंभ करें',
    coachStopMicBtn: 'माइक रोकें',
    coachRecordTakeBtn: 'रियाज़ रिकॉर्ड करें',
    coachSaveTakeBtn: 'रिकॉर्डिंग सहेजें',
    coachSavedTakesTitle: 'सहेजी गई रियाज़ रिकॉर्डिंग',
    coachNoTakesHint:
      'कोई रिकॉर्डिंग नहीं है। लहरा के साथ बजाते समय "रियाज़ रिकॉर्ड करें" दबाएँ।',
    diaryStreakLabel: 'दैनिक शृंखला',
    diaryMinutesLabel: 'अभ्यास समय',
    diaryAvartansLabel: 'कुल आवर्तन',
    diaryPeakBpmLabel: 'शिखर गति',
    diaryRecentSessionsTitle: 'हाल के अभ्यास सत्र',
    strokesIntro:
      'अपने व्यक्तिगत तबले के रिकॉर्ड किए गए बोल (.wav / .mp3) अपलोड करें या मूल स्टूडियो ध्वनि पर लौटें।',
    strokesUploadBtn: '.wav अपलोड करें',

    scoreSingleTab: 'पूर्ण बंदिश पृष्ठ',
    scoreBookletTab: 'बहु-बंदिश PDF पुस्तिका',
    scoreDualEnglishLabel: '+ अंग्रेज़ी लिप्यंतरण पंक्ति',
    scoreSelectPrompt: 'प्रिंट पुस्तिका में शामिल करने हेतु बंदिशें चुनें:',
    backupDesc:
      'अपने सभी कायदे, पलटे, तिहाई, कस्टम ताल और रियाज़ डायरी को JSON फ़ाइल में डाउनलोड या पुनर्स्थापित करें।',
    backupDownloadBtn: 'स्टूडियो बैकअप डाउनलोड (.json)',
    backupRestoreBtn: 'बैकअप से पुनर्स्थापित करें (.json)',
    backupDownloadedToast: '✓ स्टूडियो बैकअप डाउनलोड हो गया',

    layerTabla: 'तबला',
    layerLehra: 'लहरा',
    layerTanpura: 'तानपूरा',
    layerClaps: 'ताली',
    layerPadhant: 'पढ़ंत',
    presetLehraOnly: 'केवल लहरा (तबला रियाज़ हेतु)',
    presetFullEnsemble: 'पूर्ण संगति',
    presetTablaSolo: 'केवल तबला',
    presetPadhantClaps: 'पढ़ंत + ताली',
    playLehraOnlyBtn: 'केवल लहरा बजाएँ',
    voiceFemale: 'स्वर: विदुषी',
    voiceMale: 'स्वर: गुरु',
    gapTrainerTitle: 'मौन-आवर्तन लय परीक्षक (Gap Trainer)',
    gapTrainerEnable: 'कुछ आवर्तन तबला मौन रखें (लय साधें!)',
    gapActiveBanner: 'मौन आवर्तन — सम तक स्वयं लय रखें!',
    toolTabTuner: 'दायाँ श्रुति ट्यूनर',
    exportLehraWavBtn: 'लहरा .WAV डाउनलोड',
    exportSoloWavBtn: 'सोलो .WAV डाउनलोड',
    shareBandishBtn: 'लिंक साझा करें',
    shareLinkCopiedToast: '✓ बंदिश साझा लिंक कॉपी हो गया!',
    legendBothHands: 'दोनों हाथ (धा/धिन)',
    legendDayan: 'दायाँ (ना/तिन)',
    legendBayan: 'बायाँ (गे/ग)',
    legendClosed: 'बंद बोल (ति/ते/के)',

    layaAll: 'सभी प्रकार',
    layaVilambit: 'विलंबित',
    layaMadhya: 'मध्य',
    layaDrut: 'द्रुत',
    layaAtiDrut: 'अति-द्रुत (300+)',
    layaBhajanLaggi: 'भजन / लग्गी',
    tabEndings: 'समापन (तिहाई → सम)',
    endWithTihaiBtn: 'तिहाई समापन → सम',
    cancelEndingBtn: 'रद्द करें',
    endingCueCountdown: (beats) => `${beats} मात्रा में तिहाई…`,
    endingPlayingBanner: 'सम पर समाप्ति…',
    keepTanpuraOnEnd: 'सम के बाद तानपुरा चालू रखें',
    layaLockedBadge: 'लय सीमा',
    unlockLayaBtn: 'BPM अनलॉक',
    addCustomFormBtn: '+ नया प्रकार',
    addCustomEndingBtn: '+ नया समापन',
    auditionEndingBtn: 'समापन सुनें',
    switchInstantLabel: 'तुरंत',
    switchNextSamLabel: 'अगले सम पर',
    switchingToNextSam: (label, beats) => `सम पर "${label}" में बदलाव (${beats})…`,
    shrutiBoxOnlyBtn: 'केवल श्रुति बॉक्स',
    shrutiBoxActiveLabel: 'तानपूरा नाद चालू',
    concertRefLabel: 'कॉन्सर्ट पिच',
    audioProfileRoom: 'हॉल ध्वनि',
    audioProfileDry: 'ईयरफ़ोन (ड्राई)',
    exportWithEndingWavBtn: 'तिहाई समापन .WAV',
    warmupDrillsHeading: 'गुरु हस्त-साधना बोल अभ्यास',
    stageCurrentBeat: 'वर्तमान',
    stageNextBeat: 'अगली मात्रा',
    stageCycleTrack: 'आवर्तन प्रगति',
    stageTapTempo: 'टैप',
    filterAllLevels: 'सभी स्तर',
    filterBeginner: 'प्रारंभिक (सरल)',
    filterIntermediate: 'मध्यम',
    filterConcert: 'कंसर्ट',
    filterFavoritesOnly: '★ पसंदीदा',
    filterAllSpeeds: 'सभी गति',
    filterSlowBpm: 'विलंबित (≤७५)',
    filterMediumBpm: 'मध्य (७६–१३०)',
    filterFastBpm: 'द्रुत (१३०+)',
    filterAllLineages: 'सभी घराने / स्रोत',
    filterBeginnerSource: 'सरल प्रारंभिक',
    filterGuruSource: 'गुरु नोटबुक',
    filterCustomSource: 'मेरी रचनाएँ',
    resetFiltersBtn: 'फ़िल्टर रीसेट करें',
    noMatchingCompsHint: 'इन फ़िल्टर से कोई रचना नहीं मिली।',
    slowRiyazGuideHint: 'सरल प्रारंभिक सुझाव: गति बढ़ाने से पहले ४८–६० BPM (या 0.5× गति) में बोल पढ़ंत स्पष्ट बोलें।',
    swaraTapHint: 'शुद्ध स्वर सुनने के लिए किसी भी स्वर पर टैप करें (सुनहरा बिंदु = चयनित राग का स्वर)',
    alankarHeading: 'राग आरोह एवं अलंकार अभ्यास',
    playAlankarBtn: 'अलंकार चलाएँ',
    stopAlankarBtn: 'अलंकार रोकें',
    saptakMandra: 'मंद्र',
    saptakMadhya: 'मध्य',
    saptakTaar: 'तार',
    ragaScaleBadge: 'राग स्वर',
    quickGuideBtn: 'त्वरित गाइड',
    completeStudioGuide: 'संपूर्ण स्टूडियो गाइड',
    guideColorsAudioTab: 'रंग, निकास व ऑडियो',
    guideShortcutsTab: 'शॉर्टकट व एक्सपोर्ट',
    vocalStageTitle: 'गायन रियाज़ मंच',
    vocalModeBadge: 'गायक / शास्त्रीय गायन मोड',
    vocalStageSubtitle:
      'तबला ठेका, युगल तानपुरा, स्वरमंडल और लाइव स्वर श्रुति पिच मॉनिटर।',
    playAccompanimentBtn: 'तबला व तानपुरा चलाएँ',
    stopAccompanimentBtn: 'संगत रोकें',
    dailyRoutinesHeading: 'दैनिक रियाज़ रूटीन',
    startRoutineBtn: 'शुरू करें',
    nextStepBtn: 'अगला चरण',
    stopRoutineBtn: 'समाप्त करें',
    finishRoutineToast: '✓ दैनिक रियाज़ पूर्ण हुआ और डायरी में सहेजा गया!',
    hapticSamLabel: 'सम कम्पन',
    setlistHeading: 'पाठ / कंसर्ट सेटलिस्ट क्रम',
    playSetlistBtn: 'सेटलिस्ट चलाएँ',
    loadStarterSetBtn: 'प्रारंभिक त्रयी (#१→#३) लोड करें',
    addToSetlistTitle: 'सेटलिस्ट में जोड़ें / हटाएँ',
    audioProfilePhone: 'फ़ोन स्पीकर',
    ws1NavShort: '१. ताल',
    ws2NavShort: '२. बंदिश',
    ws3NavShort: '३. उपकरण',
    vocalNav1: '१. गायन मंच',
    vocalNav1Short: '१. गायन',
    vocalNav2: '२. रिकॉर्डर व डायरी',
    vocalNav2Short: '२. डायरी',
    roleTabla: 'तबला',
    roleVocal: 'गायन',
    playShortBtn: 'बजाएँ',
    customTaalNameLabel: 'ताल का नाम',
    customTaalNamePlaceholder: 'जैसे पंचम सवारी',
    customTaalPatternLabel: 'विभाग क्रम (जैसे 3+4+4+4)',
    customTaalKhaliLabel: 'खाली विभाग #',
    surpetiChannel: 'सुर-पेटी',
    surpetiToggleLabel: 'सुर-पेटी (श्रुति बॉक्स)',
    swarmandalChannel: 'स्वरमंडल',
    strumBtn: '♫ झंकार',
    dualTanpuraLabel: 'युगल तानपूरा',
    finePitchLabel: 'सूक्ष्म श्रुति:',
    matchMyTablaBtn: 'मेरे तबले से मिलाएँ',
    strikeNaPrompt: '"ना" बजाएँ...',
    manjeeraLabel: 'मंजीरा',
    samBellLabel: 'सम घंटी',
    spacePracticeRoom: 'अभ्यास कक्ष',
    spaceBaithakHall: 'बैठक हॉल',
    spaceDarbarHall: 'दरबार सभागार',
    iemCrossfeedLabel: 'IEM क्रॉसफ़ीड',
    livingFeelLabel: 'सजीव संगत:',
    livingStrictLabel: 'सटीक',
    livingUstadLabel: 'उस्ताद',
    hdOfflinePackLabel: 'ऑफ़लाइन ऑडियो पैक:',
    cacheOfflineBtn: 'ऑफ़लाइन सहेजें',
  },
};

export const GHARANA_LABELS: Record<string, Record<ScriptCode, string>> = {
  Delhi: { en: 'Delhi', kn: 'ದೆಹಲಿ ಘರಾನಾ', hi: 'दिल्ली घराना' },
  Ajrada: { en: 'Ajrada', kn: 'ಅಜ್ರಾಡಾ ಘರಾನಾ', hi: 'अजराड़ा घराना' },
  Farrukhabad: { en: 'Farrukhabad', kn: 'ಫರೂಖಾಬಾದ್ ಘರಾನಾ', hi: 'फ़र्रुख़ाबाद घराना' },
  Lucknow: { en: 'Lucknow', kn: 'ಲಕ್ನೋ ಘರಾನಾ', hi: 'लखनऊ घराना' },
  Benares: { en: 'Benares', kn: 'ಬನಾರಸ್ ಘರಾನಾ', hi: 'बनारस घराना' },
  Punjab: { en: 'Punjab', kn: 'ಪಂಜಾಬ್ ಘರಾನಾ', hi: 'पंजाब घराना' },
  Traditional: { en: 'Traditional', kn: 'ಸಾಂಪ್ರದಾಯಿಕ', hi: 'पारंपरिक' },
};

export const FORM_TYPE_LABELS: Record<string, Record<ScriptCode, string>> = {
  kayda: { en: 'Kayda', kn: 'ಕಾಯ್ದಾ', hi: 'कायदा' },
  peshkar: { en: 'Peshkar', kn: 'ಪೇಶ್ಕಾರ್', hi: 'पेशकार' },
  rela: { en: 'Rela', kn: 'ರೇಲಾ', hi: 'रेला' },
  tukda: { en: 'Tukda', kn: 'ತುಕ್ಡಾ', hi: 'टुकड़ा' },
  chakradar: { en: 'Chakradar', kn: 'ಚಕ್ರದಾರ್', hi: 'चक्रदार' },
  paran: { en: 'Paran', kn: 'ಪರನ್', hi: 'परन' },
  gat: { en: 'Solo Gat', kn: 'ಸೋಲೋ ಗತ್', hi: 'सोलो गत' },
  uthan: { en: 'Uthan', kn: 'ಉಠಾನ್', hi: 'उठान' },
  laggi: { en: 'Laggi / Ladi', kn: 'ಲಗ್ಗಿ / ಲಡಿ', hi: 'लग्गी / लड़ी' },
  tihai: { en: 'Tihai', kn: 'ತಿಹಾಯಿ', hi: 'तिहाई' },
  theka: { en: 'Theka', kn: 'ಥೇಕಾ', hi: 'ठेका' },
};

export function formatNumberInScript(num: number | string, script: ScriptCode): string {
  const s = String(num);
  if (script === 'en') return s;
  const knDigits = ['೦', '೧', '೨', '೩', '೪', '೫', '೬', '೭', '೮', '೯'];
  const hiDigits = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'];
  const map = script === 'kn' ? knDigits : hiDigits;
  return s.replace(/[0-9]/g, (d) => map[Number(d)]);
}
