# Taal Lipi — Hindustani Classical Tabla & Vocal Riyaaz Studio

An offline-ready, installable Progressive Web App (PWA) for **Hindustani Classical Tabla players and Vocalists**, supporting live 3-script notation in **English**, **ಕನ್ನಡ (Kannada)**, and **देवनागरी (Devanagari)**.

---

## Core Features

### Dual-Role Practice Modes (`Tabla` | `Vocal`)
- **Tabla Player Mode**: Full 3-workspace studio (`1. Taal & Riyaaz` · `2. Bandish Studio` · `3. Tihai, Nikas & Coach`).
- **Vocalist / Singer Mode**: Distraction-free **Vocal Riyaaz Stage** with centered Taal Chakra, Auto-Prakar fills, Dual Acoustic Tanpura, Raga Swarmandal, Bronze Manjeera, and a **Live Vocal Swara Pitch Monitor** (`Sa · re · Re · ga · Ga · Ma · Ma# · Pa · dha · Dha · ni · Ni`, Saptak indicator, and `±50¢` intonation needle).

### Studio-Quality Sound Engine (100% Offline)
- **Real Acoustic Tabla**: Multi-zone pitch-matched Dayan (`Na`, `Ta`, `Tin`, `Tun`), onset-aligned closed Syahi strokes (`Ti`, `Te`, `Ra`, `Ṭa`), expressive Bayan (`Ge`, `Ga`) with phrase-aware *meend*, and crisp dry `Ke`/`Ki`/`Ka` & `Kat`.
- **Dual Acoustic Tanpura**: Real studio Tanpura recordings (`Pa–Sa`, `Ma–Sa`, `Ni–Sa`, `Sa–Sa`), `Slow / Med / Fast` pluck speed, Dual Stereo Tanpura mode, and global `±50¢` fine-pitch tuning.
- **20 Hindustani Ragas & Legato Lehra**: Harmonium, Bansuri Flute, and Violin/Sarangi Lehras across all 14 Taals with tempo-adaptive phrasing and a Custom Nagma Editor.
- **5-Layer Independent Isolation**: Independently toggle and mix **Tabla**, **Lehra**, **Tanpura**, **Claps**, and **Padhant** (spoken bols + 4-beat count-in).

### 14 Taals, 45+ Prakars & 6-Gharana Bandish Syllabus
- **14 Built-in Taals** (Teentaal, Jhaptaal, Rupak, Ektaal, Dadra, Keherwa, Deepchandi, Dhamar, Ada Chautaal, Chautaal, Sultaal, Tilwada, Jhumra, Matta Taal) + Custom Taal Builder.
- **26 Canonical Presets** across all **6 Gharanas** (**Delhi, Ajrada, Farrukhabad, Lucknow, Benares, Punjab**), organized into:
  - *Level 1 · Foundation Kaydas* (including 6 Foundational Teentaal Kaydas + Jhaptal & Rupak Foundation Kaydas)
  - *Level 2 · Gharana Kaydas, Relas & Laggis* (including Keherwa & Dadra Laggi Suites)
  - *Level 3 · Concert Solo* (Peshkar, Uthan, Paran, Chakradar)
- **Focused Practice Bandish Studio**: Step through `Theme → Palta 1..N → Tihai` one card at a time with a pinned 1-line **Theme Ref** strip, `0.5× Thah · 1× Normal · 2× Dugun` speed toggle, hands-free `Auto-Next (2× / 4×)` on Sam, `.WAV` export, shareable URLs, and print-ready sheets.
- **Practice & Tuning Tools**: Visual **Gajra (Fine) vs. Gatta (Major) Dayan Pitch Tuner** with 1-click *"Match App to My Tabla"*, latency-calibrated **Mic Laya Coach & Session Recorder**, **Damdar/Bedam/Chakradar Tihai Calculator**, and **Handwritten Kannada Diary OCR**.

---

## Install on Android & iPhone (Offline App)

Once hosted on any HTTPS URL (see **Deploy Free on HTTPS** below), Taal Lipi installs like a native app and caches all Tabla, Tanpura, Claps, and Lehra audio samples locally so it works **100% offline (even in Airplane Mode)**.

### Android Standalone `.apk` (Direct WhatsApp Share)
Every push to `main` automatically builds a fresh, offline-ready **`TaalLipi-Android.apk`** via GitHub Actions (`.github/workflows/build-android-apk.yml`):
1. Open the **Actions** tab on GitHub → click the latest **Build Android APK** run.
2. Scroll to **Artifacts** and download **`TaalLipi-Android-APK`** (unzip to get `TaalLipi-Android.apk`).
3. Share `TaalLipi-Android.apk` on WhatsApp → tap to install (enable *"Allow from this source"* once on Android). It runs 100% offline with zero internet!

### Android (Chrome / Edge / Brave — Offline PWA)
1. Open your Taal Lipi link in **Google Chrome**.
2. Tap the **Install** button in the top-right header (or tap Chrome's `⋮` menu → **Install app** / **Add to Home screen**).
3. Tap **Install** to confirm.
4. Open **Taal Lipi** from your Home Screen once while online so the offline audio cache finishes downloading — after that, it works completely offline.

### iPhone & iPad (iOS Safari)
1. Open your Taal Lipi link in **Safari** *(iOS requires Safari for Home Screen PWA installation)*.
2. Tap the **Share** button (square with upward arrow) at the bottom of Safari.
3. Scroll down and tap **Add to Home Screen**.
4. Confirm the name **Taal Lipi** and tap **Add**.
5. Launch **Taal Lipi** from your Home Screen once while online to cache all studio audio samples for offline practice.

### Desktop (macOS / Windows — Chrome or Edge)
1. Open the hosted URL in Chrome or Edge.
2. Click the **Install** button in the app header (or the install icon in the browser address bar).

---

## Local Setup & Development (Mac / Windows / Linux)

### Prerequisites
- **Node.js 18+** (includes `npm`) — download from https://nodejs.org

### 1. Clone & Install Dependencies
```bash
git clone https://github.com/<your-username>/taal-lipi-studio.git
cd taal-lipi-studio
npm install
```

### 2. Run Locally (Development Server)
```bash
npm run dev
```
Open `http://localhost:5173` in your browser.

### 3. Build & Preview Production Offline PWA Locally
> Note: The offline Service Worker (`public/sw.js`) registers automatically in production builds.
```bash
npm run build
npm run preview
```

### 4. Run Automated Unit Tests
```bash
npm test
```

---

## Deploy Free on HTTPS (For Sharing & Mobile Offline Install)

Because Android and iOS require **HTTPS** to install offline PWAs, deploy the repo to any free static host in ~1 minute:

- **Vercel**: Go to https://vercel.com/new → Import `taal-lipi-studio` → Framework: **Vite** → Build Command: `npm run build` → Output Directory: `dist` → **Deploy**.
- **Cloudflare Pages**: Go to Cloudflare Dashboard → **Workers & Pages** → Connect GitHub repo → Build command: `npm run build`, Output directory: `dist` → **Save and Deploy**.
- **Netlify**: Go to https://app.netlify.com → **Add new site** → Import from GitHub → Build command: `npm run build`, Publish directory: `dist` → **Deploy**.

Share the resulting `https://...` link with friends, students, or bandmates — they can install it straight onto Android or iPhone!

---

## Keyboard Shortcuts

| Shortcut | Action |
| --- | --- |
| `Space` | Play / Stop active Taal or Bandish section |
| `F` | Toggle Full-Screen **Baithak Stage Mode** (4–6 ft distance view) |
| `Alt + 1` / `Alt + 2` / `Alt + 3` | Instant switch: **English** / **ಕನ್ನಡ** / **देवनागरी** |
| `Cmd/Ctrl + Z` / `Cmd/Ctrl + Shift + Z` | Undo / Redo composition edits |

---

## Tech Stack
- **Frontend**: React 19, TypeScript (strict), Tailwind CSS v4, Vite 6, Lucide Icons
- **Audio Engine**: Web Audio API (multi-zone sample playback, lookahead scheduler, autocorrelation pitch detection, offline WAV renderer)
- **Persistence & Offline**: Dexie (IndexedDB), Web App Manifest, Cache-First Audio Service Worker (`public/sw.js`)
- **Testing**: Vitest
