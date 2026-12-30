import { defineConfig } from 'vite';

export default defineConfig({
  // relativní cesty, hru lze nahrát i do podsložky
  base: './',
  // port používá .vscode/launch.json a Phaser Editor
  server: { port: 1234 },
  build: {
    target: 'es2020',
    // Phaser je sám o sobě větší než výchozí limit 500 kB
    chunkSizeWarningLimit: 1500,
  },
});
