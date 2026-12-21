import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

/** Injects hashed Vite /assets/* filenames into dist/sw.js for 100% cold-offline PWA reliability. */
function injectSwPrecacheAssets(): Plugin {
  return {
    name: 'inject-sw-precache-assets',
    closeBundle() {
      const distDir = path.resolve(__dirname, 'dist');
      const swPath = path.join(distDir, 'sw.js');
      const assetsDir = path.join(distDir, 'assets');
      if (!fs.existsSync(swPath) || !fs.existsSync(assetsDir)) return;
      const assetUrls = fs
        .readdirSync(assetsDir)
        .filter((f) => /\.(js|css|woff2?|svg|png)$/i.test(f))
        .sort()
        .map((f) => `/assets/${f}`);
      const swSrc = fs.readFileSync(swPath, 'utf8');
      const updated = swSrc.replace(
        '/* __VITE_PRECACHE_ASSETS__ */ []',
        JSON.stringify(assetUrls)
      );
      fs.writeFileSync(swPath, updated, 'utf8');
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), injectSwPrecacheAssets()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            return 'vendor';
          }
          if (
            id.includes('/core/taals/') ||
            id.includes('/core/scripts/') ||
            id.includes('/core/lehras/') ||
            id.includes('/core/i18n/')
          ) {
            return 'classical-repertoire';
          }
        },
      },
    },
  },
});
