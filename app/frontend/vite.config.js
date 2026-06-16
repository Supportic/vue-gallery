import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite';
import Vue from '@vitejs/plugin-vue';
import Fonts from 'unplugin-fonts/vite'
import Vuetify, { transformAssetUrls } from 'vite-plugin-vuetify'

import { resolve } from 'node:path';

export default defineConfig(({ command, mode }) => {
  /** @type {import('vite').UserConfig} */
  const base = {
    define: { 'process.env': {} },
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('src', import.meta.url)),
        '@assets': fileURLToPath(new URL('src/assets', import.meta.url)),
        '@styles': fileURLToPath(new URL('src/styles', import.meta.url)),
        '@components': fileURLToPath(new URL('src/components', import.meta.url)),
        '@hooks': fileURLToPath(new URL('src/hooks', import.meta.url)),
      },
      extensions: [
        '.js',
        '.json',
        '.jsx',
        '.mjs',
        '.vue',
      ],
    },
    plugins: [
      Vue({
        template: { transformAssetUrls },
      }),
      Vuetify({
        autoImport: true,
        styles: { configFile: 'src/styles/vuetify-settings.scss' },
      }),
      Fonts({})
    ],
  };

  if ('development' !== mode) return base;

  return {
    ...base,
    server: {
      host: '0.0.0.0',
      port: 3000,
      strictPort: true,
      watch: true,
    },
    preview: {
      port: 3001,
      strictPort: true,
    },
  };
});
