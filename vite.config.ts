import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
devOptions: {
    enabled: true
  },

      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'currency-rupee.svg'],
      manifest: {
        name: 'Offline Sync App',
        short_name: 'OfflineSync',
        start_url: '/',
        display: 'standalone',
        background_color: '#ffffff',
        theme_color: '#0f172a',
        icons: [
          {
            src: '/money-192.png',
            sizes: '192x192',
            type: 'image/png',
          },{
            src: '/money-512.png',
            sizes: '512x512',
            type: 'image/png',
          }
        ],
        screenshots: [
          {
            src: '/money-512.png',
            sizes: '512x512',
            type: 'image/png',
            form_factor: 'wide',
          },
          {
            src: '/money-3840.png',
            sizes: '3840x3840',
            type: 'image/png',
            form_factor: 'wide',
          },
          {
            src: '/money-512.png',
            sizes: '512x512',
            type: 'image/png',
          },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg}'],
        maximumFileSizeToCacheInBytes: 5 * 1024 * 1024, // 5 MiB
      },
    }),
  ],
})
