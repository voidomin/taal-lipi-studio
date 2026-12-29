const CACHE_VERSION = 'taal-lipi-v17-offline';
const SHELL_CACHE = `${CACHE_VERSION}-shell`;
const AUDIO_CACHE = 'taal-lipi-audio-v11';
const FONT_CACHE = 'taal-lipi-fonts-v1';

// Automatically populated at build time by vite.config.ts with hashed /assets/*.js & *.css bundles
const BUILD_ASSET_URLS = /* __VITE_PRECACHE_ASSETS__ */ [];

const APP_SHELL_URLS = [
  '/',
  '/index.html',
  '/manifest.webmanifest',
  '/favicon.svg',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
  '/icons/icon-maskable-512.png',
  '/icons/apple-touch-icon.png',
];

const CORE_AUDIO_URLS = [
  '/samples/claps/khali_wave.wav',
  '/samples/claps/sam_clap_1.wav',
  '/samples/claps/sam_clap_2.wav',
  '/samples/claps/tali_clap_1.wav',
  '/samples/claps/tali_clap_2.wav',
  '/samples/lehra/bansuri/AS3.mp3',
  '/samples/lehra/bansuri/AS4.mp3',
  '/samples/lehra/bansuri/C4.mp3',
  '/samples/lehra/bansuri/C5.mp3',
  '/samples/lehra/bansuri/CS3.mp3',
  '/samples/lehra/bansuri/D4.mp3',
  '/samples/lehra/bansuri/D5.mp3',
  '/samples/lehra/bansuri/E4.mp3',
  '/samples/lehra/bansuri/E5.mp3',
  '/samples/lehra/bansuri/FS3.mp3',
  '/samples/lehra/bansuri/FS4.mp3',
  '/samples/lehra/bansuri/FS5.mp3',
  '/samples/lehra/bansuri/GS3.mp3',
  '/samples/lehra/bansuri/GS4.mp3',
  '/samples/lehra/harmonium/A3.mp3',
  '/samples/lehra/harmonium/A4.mp3',
  '/samples/lehra/harmonium/C3.mp3',
  '/samples/lehra/harmonium/C4.mp3',
  '/samples/lehra/harmonium/C5.mp3',
  '/samples/lehra/harmonium/E3.mp3',
  '/samples/lehra/harmonium/E4.mp3',
  '/samples/lehra/harmonium/G3.mp3',
  '/samples/lehra/harmonium/G4.mp3',
  '/samples/lehra/harp/A4.mp3',
  '/samples/lehra/harp/B3.mp3',
  '/samples/lehra/harp/C3.mp3',
  '/samples/lehra/harp/C5.mp3',
  '/samples/lehra/harp/D4.mp3',
  '/samples/lehra/harp/E3.mp3',
  '/samples/lehra/harp/E5.mp3',
  '/samples/lehra/harp/F4.mp3',
  '/samples/lehra/harp/G3.mp3',
  '/samples/lehra/harp/G5.mp3',
  '/samples/lehra/santoor/B3.mp3',
  '/samples/lehra/santoor/B4.mp3',
  '/samples/lehra/santoor/CS3.mp3',
  '/samples/lehra/santoor/CS4.mp3',
  '/samples/lehra/santoor/CS5.mp3',
  '/samples/lehra/santoor/DS3.mp3',
  '/samples/lehra/santoor/DS4.mp3',
  '/samples/lehra/santoor/DS5.mp3',
  '/samples/lehra/santoor/FS3.mp3',
  '/samples/lehra/santoor/FS4.mp3',
  '/samples/lehra/santoor/FS5.mp3',
  '/samples/lehra/santoor/GS3.mp3',
  '/samples/lehra/santoor/GS4.mp3',
  '/samples/lehra/sarangi/A3.mp3',
  '/samples/lehra/sarangi/A4.mp3',
  '/samples/lehra/sarangi/C3.mp3',
  '/samples/lehra/sarangi/C4.mp3',
  '/samples/lehra/sarangi/C5.mp3',
  '/samples/lehra/sarangi/E3.mp3',
  '/samples/lehra/sarangi/E4.mp3',
  '/samples/lehra/sarangi/E5.mp3',
  '/samples/lehra/sarangi/G3.mp3',
  '/samples/lehra/sarangi/G4.mp3',
  '/samples/lehra/sarangi_tarab/AS4.mp3',
  '/samples/lehra/sarangi_tarab/C5.mp3',
  '/samples/lehra/sarangi_tarab/D5.mp3',
  '/samples/lehra/sarangi_tarab/E5.mp3',
  '/samples/lehra/sarangi_tarab/FS5.mp3',
  '/samples/lehra/sarangi_tarab/GS5.mp3',
  '/samples/lehra/sitar/A3.mp3',
  '/samples/lehra/sitar/A4.mp3',
  '/samples/lehra/sitar/C3.mp3',
  '/samples/lehra/sitar/C4.mp3',
  '/samples/lehra/sitar/C5.mp3',
  '/samples/lehra/sitar/D3.mp3',
  '/samples/lehra/sitar/D4.mp3',
  '/samples/lehra/sitar/D5.mp3',
  '/samples/lehra/sitar/E3.mp3',
  '/samples/lehra/sitar/E4.mp3',
  '/samples/lehra/sitar/E5.mp3',
  '/samples/lehra/sitar/F3.mp3',
  '/samples/lehra/sitar/F4.mp3',
  '/samples/lehra/sitar/F5.mp3',
  '/samples/lehra/sitar/G3.mp3',
  '/samples/lehra/sitar/G4.mp3',
  '/samples/lehra/sitar_slide/A3.mp3',
  '/samples/lehra/sitar_slide/A4.mp3',
  '/samples/lehra/sitar_slide/C3.mp3',
  '/samples/lehra/sitar_slide/C4.mp3',
  '/samples/lehra/sitar_slide/C5.mp3',
  '/samples/lehra/sitar_slide/D5.mp3',
  '/samples/lehra/sitar_slide/E3.mp3',
  '/samples/lehra/sitar_slide/E4.mp3',
  '/samples/lehra/sitar_slide/E5.mp3',
  '/samples/lehra/sitar_slide/G3.mp3',
  '/samples/lehra/sitar_slide/G4.mp3',
  '/samples/lehra/sitar_slide/G5.mp3',
  '/samples/padhant/count_1.wav',
  '/samples/padhant/count_2.wav',
  '/samples/padhant/count_3.wav',
  '/samples/padhant/count_4.wav',
  '/samples/padhant/dha.wav',
  '/samples/padhant/dhet.wav',
  '/samples/padhant/dhi.wav',
  '/samples/padhant/dhin.wav',
  '/samples/padhant/dhum.wav',
  '/samples/padhant/di.wav',
  '/samples/padhant/din.wav',
  '/samples/padhant/ga.wav',
  '/samples/padhant/ge.wav',
  '/samples/padhant/ka.wav',
  '/samples/padhant/kat.wav',
  '/samples/padhant/kda.wav',
  '/samples/padhant/ke.wav',
  '/samples/padhant/ki.wav',
  '/samples/padhant/m_dha.wav',
  '/samples/padhant/m_dhet.wav',
  '/samples/padhant/m_dhi.wav',
  '/samples/padhant/m_dhin.wav',
  '/samples/padhant/m_dhum.wav',
  '/samples/padhant/m_di.wav',
  '/samples/padhant/m_din.wav',
  '/samples/padhant/m_ga.wav',
  '/samples/padhant/m_ge.wav',
  '/samples/padhant/m_ka.wav',
  '/samples/padhant/m_kat.wav',
  '/samples/padhant/m_kda.wav',
  '/samples/padhant/m_ke.wav',
  '/samples/padhant/m_ki.wav',
  '/samples/padhant/m_na.wav',
  '/samples/padhant/m_ra.wav',
  '/samples/padhant/m_ta.wav',
  '/samples/padhant/m_te.wav',
  '/samples/padhant/m_ti.wav',
  '/samples/padhant/m_tin.wav',
  '/samples/padhant/m_tta.wav',
  '/samples/padhant/m_tun.wav',
  '/samples/padhant/na.wav',
  '/samples/padhant/ra.wav',
  '/samples/padhant/ta.wav',
  '/samples/padhant/te.wav',
  '/samples/padhant/ti.wav',
  '/samples/padhant/tin.wav',
  '/samples/padhant/tta.wav',
  '/samples/padhant/tun.wav',
  '/samples/tabla/baithak_ir.wav',
  '/samples/tabla/darbar_ir.wav',
  '/samples/tabla/ga_1.wav',
  '/samples/tabla/ga_2.wav',
  '/samples/tabla/ge_1.wav',
  '/samples/tabla/ge_2.wav',
  '/samples/tabla/ge_3.wav',
  '/samples/tabla/ge_4.wav',
  '/samples/tabla/ghungroo.wav',
  '/samples/tabla/kat_1.wav',
  '/samples/tabla/kat_2.wav',
  '/samples/tabla/ke_1.wav',
  '/samples/tabla/ke_2.wav',
  '/samples/tabla/ke_3.wav',
  '/samples/tabla/manjeera_closed.mp3',
  '/samples/tabla/manjeera_open.mp3',
  '/samples/tabla/na_a_1.wav',
  '/samples/tabla/na_b_1.wav',
  '/samples/tabla/na_c_1.wav',
  '/samples/tabla/na_cs_1.wav',
  '/samples/tabla/na_d_1.wav',
  '/samples/tabla/na_ds_1.wav',
  '/samples/tabla/na_ds_2.wav',
  '/samples/tabla/na_ds_3.wav',
  '/samples/tabla/na_f_1.wav',
  '/samples/tabla/na_g_1.wav',
  '/samples/tabla/practice_ir.wav',
  '/samples/tabla/ra_1.wav',
  '/samples/tabla/ra_2.wav',
  '/samples/tabla/ta_a_1.wav',
  '/samples/tabla/ta_b_1.wav',
  '/samples/tabla/ta_c_1.wav',
  '/samples/tabla/ta_d_1.wav',
  '/samples/tabla/ta_f_1.wav',
  '/samples/tabla/ta_g_1.wav',
  '/samples/tabla/tanpura_g.mp3',
  '/samples/tabla/tanpura_ma.mp3',
  '/samples/tabla/tanpura_ni.mp3',
  '/samples/tabla/tanpura_sa.mp3',
  '/samples/tabla/ti_1.wav',
  '/samples/tabla/ti_2.wav',
  '/samples/tabla/ti_3.wav',
  '/samples/tabla/tin_a_1.wav',
  '/samples/tabla/tin_b_1.wav',
  '/samples/tabla/tin_c_1.wav',
  '/samples/tabla/tin_cs_1.wav',
  '/samples/tabla/tin_d_1.wav',
  '/samples/tabla/tin_ds_1.wav',
  '/samples/tabla/tin_ds_2.wav',
  '/samples/tabla/tin_f_1.wav',
  '/samples/tabla/tin_g_1.wav',
  '/samples/tabla/tta_1.wav',
  '/samples/tabla/tta_2.wav',
  '/samples/tabla/tta_3.wav',
  '/samples/tabla/tun_a_1.wav',
  '/samples/tabla/tun_b_1.wav',
  '/samples/tabla/tun_c_1.wav',
  '/samples/tabla/tun_cs_1.wav',
  '/samples/tabla/tun_ds_1.wav',
  '/samples/tabla/tun_ds_2.wav',
  '/samples/tabla/tun_f_1.wav',
  '/samples/tabla/tun_g_1.wav',
  '/samples/tanpura/a3_ma.mp3',
  '/samples/tanpura/a3_ni.mp3',
  '/samples/tanpura/a3_pa.mp3',
  '/samples/tanpura/a3_sa.mp3',
  '/samples/tanpura/ds3_ma.mp3',
  '/samples/tanpura/ds3_ni.mp3',
  '/samples/tanpura/ds3_pa.mp3',
  '/samples/tanpura/ds3_sa.mp3',
  '/samples/tanpura/fs3_ma.mp3',
  '/samples/tanpura/fs3_ni.mp3',
  '/samples/tanpura/fs3_pa.mp3',
  '/samples/tanpura/fs3_sa.mp3',
];

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    (async () => {
      const shellCache = await caches.open(SHELL_CACHE);
      await shellCache.addAll([...APP_SHELL_URLS, ...BUILD_ASSET_URLS]).catch(() => {});

      // Pre-cache all Tabla, Tanpura, Claps & Lehra samples for 100% offline playback!
      const audioCache = await caches.open(AUDIO_CACHE);
      await Promise.allSettled(
        CORE_AUDIO_URLS.map(async (url) => {
          const existing = await audioCache.match(url);
          if (!existing) {
            const res = await fetch(url);
            if (res && res.ok) {
              await audioCache.put(url, res);
            }
          }
        })
      );
    })()
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys
          .filter((k) => k !== SHELL_CACHE && k !== AUDIO_CACHE && k !== FONT_CACHE)
          .map((k) => caches.delete(k))
      );
      await self.clients.claim();
    })()
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);

  // 0. Google Fonts (Noto Sans Kannada & Devanagari stylesheets + .woff2 glyphs): Cache-First for 100% cold-offline script fidelity!
  if (
    url.hostname === 'fonts.googleapis.com' ||
    url.hostname === 'fonts.gstatic.com'
  ) {
    event.respondWith(
      caches.open(FONT_CACHE).then((cache) =>
        cache.match(req).then((cached) => {
          if (cached) return cached;
          return fetch(req).then((networkRes) => {
            if (networkRes && (networkRes.status === 200 || networkRes.type === 'opaque')) {
              void cache.put(req, networkRes.clone());
            }
            return networkRes;
          });
        })
      )
    );
    return;
  }

  if (url.origin !== self.location.origin) return;

  // 1. Audio samples & icons: Cache-First (instant 0ms offline audio on Android & iOS!)
  if (
    url.pathname.startsWith('/samples/') ||
    url.pathname.startsWith('/icons/') ||
    url.pathname === '/favicon.svg' ||
    url.pathname === '/manifest.webmanifest'
  ) {
    event.respondWith(
      caches.match(req).then((cached) => {
        if (cached) return cached;
        return fetch(req).then((networkRes) => {
          if (networkRes && networkRes.status === 200) {
            const targetCache = url.pathname.startsWith('/samples/')
              ? AUDIO_CACHE
              : SHELL_CACHE;
            const copy = networkRes.clone();
            void caches.open(targetCache).then((c) => c.put(req, copy));
          }
          return networkRes;
        });
      })
    );
    return;
  }

  // 2. Navigation requests: Network-First with Offline App-Shell Fallback
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then((networkRes) => {
          if (networkRes && networkRes.status === 200) {
            const copyA = networkRes.clone();
            const copyB = networkRes.clone();
            void caches.open(SHELL_CACHE).then((c) => {
              void c.put('/index.html', copyA);
              void c.put('/', copyB);
            });
          }
          return networkRes;
        })
        .catch(async () => {
          return (
            (await caches.match('/index.html')) ||
            (await caches.match('/')) ||
            Response.error()
          );
        })
    );
    return;
  }

  // 3. Built JS/CSS bundles: Stale-While-Revalidate
  event.respondWith(
    caches.match(req).then((cached) => {
      const networkPromise = fetch(req)
        .then((networkRes) => {
          if (networkRes && networkRes.status === 200) {
            const copy = networkRes.clone();
            void caches.open(SHELL_CACHE).then((c) => c.put(req, copy));
          }
          return networkRes;
        })
        .catch(() => cached);
      return cached || networkPromise;
    })
  );
});
