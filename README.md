# Taal Lipi — Hindustani Classical Tabla & Vocal Riyaaz Studio

An offline-ready, installable Progressive Web App (PWA) and Android APK for **Hindustani Classical Tabla players and Vocalists**, supporting live 3-script notation in **English**, **ಕನ್ನಡ (Kannada)**, and **देवनागरी (Devanagari)**.

---

## Core Features

### Dual-Role Practice Modes (`Tabla` | `Vocal`)
- **Tabla Player Mode**: Full 3-workspace studio (`1. Taal & Riyaaz` · `2. Bandish Studio` · `3. Tihai, Nikas & Coach`).
- **Vocalist / Singer Mode**: Distraction-free **Vocal Riyaaz Stage** with centered Taal Chakra, Auto-Prakar fills, Dual Acoustic Tanpura, Raga Swarmandal, Bronze Manjeera, **Guided Raga Alankar Practice** (5 classic Alankars across all 20 Ragas + Saptak switcher), and a **Live Vocal Swara Pitch Monitor** (`Sa · re · Re · ga · Ga · Ma · Ma# · Pa · dha · Dha · ni · Ni` with `±50¢` intonation needle).

### Mastered Studio Sound Engine (100% Offline, `< 18 MB` Mobile RAM)
- **Real Acoustic Tabla**: YIN pitch-calibrated Dayan (`Na`, `Ta`, `Tin`, `Tun`), onset-aligned closed Syahi strokes (`Ti`, `Te`, `Ra`, `Ṭa`) with micro-humanized fast rolls (`TiRaKiTa` / `Rela`) and Ati-Drut (`240–420 BPM`) anti-mud tail shaping, plus expressive Bayan (`Ge`, `Ga`) with phrase-aware *meend*.
- **Dual Acoustic Tanpura**: Mono-safe studio Miraj Tanpura drones (`Pa–Sa`, `Ma–Sa`, `Ni–Sa`, `Sa–Sa`) driven by a drift-free AudioContext lookahead scheduler, `Slow / Med / Fast` pluck speed, Dual Stereo Tanpura mode, and global `±50¢` micro-tuning.
- **20 Hindustani Ragas & Multi-Sampled Lehra**:
  - **16-Zone CC0 Concert Sitar** (Dr. Narayan Bhagawan Raikar) with sympathetic *Tarab* resonance & Vilambit sustain
  - **Harmonium** (YIN-calibrated coupled *Jodi* double-reed), **Bansuri** (warm bamboo EQ), **Sarangi** (vocal-formant bowed strings), and **Kashmiri Santoor** (double-course real Concert Harp strings + walnut *mezrab* mallet transient)
  - **Real Multi-Sampled Swarmandal**: Just-Intonation Raga harp sweeps sharing the Concert Harp bank with zero duplicate RAM
  - **Lazy Per-Timbre Loading**: Loads only the active Lehra timbre on demand so mobile RAM stays under `18 MB`.
- **Concert Pitch Reference (`440 Hz` / `432 Hz`)**: End-to-end synchronized across Tabla, Tanpura, Lehra, Swarmandal, Dayan Tuner, and Vocal Pitch Monitor.
- **Cross-Device Audio Profiles**: Distinct **Acoustic Room**, **Dry Earphones (IEM-optimized)**, and **Phone Speaker** (parallel missing-fundamental Bayan harmonic bass exciter) profiles with a transparent `-1.2 dB` true-peak master limiter.
- **5-Layer Independent Isolation**: Independently toggle and mix **Tabla**, **Lehra**, **Tanpura**, **Claps**, and **Padhant** (high-passed spoken bols + 4-beat count-in).

### 15 Taals, 65+ Prakars, Endings & 6-Gharana Bandish Syllabus
- **15 Built-in Taals** (Teentaal, Jhaptaal, Rupak, Ektaal, Dadra, Keherwa, Deepchandi, Dhamar, Ada Chautaal, Chautaal, Sultaal, Tilwada, Jhumra, Matta Taal, Tivra) + Custom Taal Builder & Laya-gated Prakar/Ending repertoire (up to `420 BPM` Ati-Drut).
- **30+ Canonical Presets** across all **6 Gharanas** (**Delhi, Ajrada, Farrukhabad, Lucknow, Benares, Punjab**) plus Guru Notebook Kaydas & Beginner Warm-Up Drills.
- **Focused Practice Bandish Studio**: Step through `Theme → Palta 1..N → Tihai` with a pinned **Theme Ref** strip, `0.5× Thah · 1× Normal · 2× Dugun`, hands-free `Auto-Next` on Sam, **Lesson / Concert Setlist Queue**, full-parity `.WAV` export (Dual Tanpura + Padhant + Reverb + Loop Range), shareable URLs, and print-ready dual-script booklets.
- **Practice, Tuning & Backup Tools**: Visual **Gajra (Fine) vs. Gatta (Major) Dayan Pitch Tuner**, latency-calibrated **Mic Laya Coach & Session Recorder**, **Riyaaz Diary & Daily Routines**, **Damdar/Bedam/Chakradar Tihai Calculator**, **Handwritten Kannada Diary OCR**, and **Backup v4 JSON Export/Restore** (compositions, custom taals, custom strokes, and Riyaaz Diary logs & streaks).

---

## Install on Android & iPhone (100% Cold-Offline App)

All hashed Vite JS/CSS bundles and all `139` studio audio samples are automatically pre-cached in the Service Worker (`public/sw.js`) at build time, so Taal Lipi launches and plays **100% offline — even in Airplane Mode**.

### Android Standalone `.apk` (Direct WhatsApp Share)
Every push to `main` automatically builds a fresh, offline-ready **`TaalLipi-Android.apk`** via GitHub Actions (`.github/workflows/build-android-apk.yml`):
1. Open the **Actions** tab on GitHub → click the latest **Build Android APK** run.
2. Scroll to **Artifacts** and download **`TaalLipi-Android-APK`** (unzip to get `TaalLipi-Android.apk`).
3. Share `TaalLipi-Android.apk` on WhatsApp → tap to install (enable *"Allow from this source"* once on Android). Includes native Android Back-button handling for Stage Mode, modals, and tabs.

### Android (Chrome / Edge / Brave — Offline PWA)
1. Open your Taal Lipi HTTPS link in **Google Chrome**.
2. Tap **Install** in the header (or Chrome's `⋮` menu → **Install app**).
3. Launch once while online to finish caching audio samples — works completely offline afterward.

### iPhone & iPad (iOS Safari)
1. Open your Taal Lipi link in **Safari** → tap **Share** → **Add to Home Screen**.
2. Supports iOS 17+ `navigator.audioSession.type = 'playback'` (plays even with the physical silent switch ON) and notch/home-bar safe areas.

---

## Local Setup & Development (Mac / Windows / Linux)

```bash
git clone https://github.com/<your-username>/taal-lipi-studio.git
cd taal-lipi-studio
npm install
npm run dev      # Local dev server at http://localhost:5173
npm test         # Run Vitest unit test suite (15 tests)
npm run build    # Production build + automatic SW asset pre-cache injection
npm run cap:sync # Build & sync web bundle into Capacitor Android project
```

---

## Keyboard Shortcuts

| Shortcut | Action |
| --- | --- |
| `Space` | Play / Stop active Taal or Bandish section |
| `F` | Toggle Full-Screen **Baithak Stage Mode** |
| `E` / `S` / `T` (Stage Mode) | Cue Sam Ending / Strum Swarmandal / Tap Tempo |
| `Arrow Keys` / `Tab` / `Enter` | Navigate & edit Bandish Matra cells |
| `Alt + 1` / `Alt + 2` / `Alt + 3` | Instant switch: **English** / **ಕನ್ನಡ** / **देवनागरी** |
| `Cmd/Ctrl + Z` / `Cmd/Ctrl + Shift + Z` | Undo / Redo composition edits |

---

## Tech Stack
- **Frontend**: React 19, TypeScript (strict), Tailwind CSS v4, Vite 6, Lucide Icons
- **Audio Engine**: Web Audio API (multi-zone YIN-calibrated sample engine, lookahead schedulers, harmonic bass exciter, autocorrelation pitch tuner, offline stereo WAV exporter)
- **Native & Offline**: Capacitor Android, Dexie (IndexedDB), Cache-First Audio & Build-Asset Service Worker (`public/sw.js`)
- **Testing**: Vitest
