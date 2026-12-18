import { defineConfig, type Plugin } from 'vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import tailwindcss from "@tailwindcss/vite";

// Numero di versione di questa build: cambia a ogni deploy.
// Il sito lo conosce (__APP_VERSION__) e lo pubblica in /version.json, così una
// pagina aperta da tempo può accorgersi che è uscita una versione nuova.
const appVersion = Date.now().toString(36);

function versionFile(): Plugin {
  return {
    name: 'version-file',
    apply: 'build',
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'version.json',
        source: JSON.stringify({ version: appVersion }),
      });
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] }),
    tailwindcss(),
    versionFile(),
  ],
  define: {
    __APP_VERSION__: JSON.stringify(appVersion),
  },
})
