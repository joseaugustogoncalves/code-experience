import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  base: '/code-experience/',

  plugins: [
    vue(),

    vueDevTools(),

    VitePWA({
      registerType: 'autoUpdate',

      includeAssets: ['icons/apple-touch-icon.png'],

      manifest: {
        id: '/code-experience/',

        name: 'Code Experience — Dia do Patrono',

        short_name: 'Code Experience',

        description: 'A app não oficial de um evento muito oficial.',

        lang: 'pt-PT',

        theme_color: '#10233b',

        background_color: '#ffffff',

        display: 'standalone',

        orientation: 'portrait-primary',

        start_url: '/code-experience/',

        scope: '/code-experience/',

        icons: [
          {
            src: 'icons/pwa-192x192.png',
            sizes: '192x192',
            type: 'image/png',
            purpose: 'any',
          },

          {
            src: 'icons/pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any',
          },

          {
            src: 'icons/maskable-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
        ],
      },

      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,jpg,jpeg,svg,woff2}'],

        cleanupOutdatedCaches: true,

        navigateFallback: '/code-experience/index.html',
      },
    }),
  ],

  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
