import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

// ⚠️ Cambia esto por el nombre EXACTO de tu repositorio de GitHub.
// Ejemplo: si tu repo es https://usuario.github.io/T1_React/  ->  '/T1_React/'
// En local déjalo como '/'.
const BASE = '/'

// https://vite.dev/config/
export default defineConfig({
  base: BASE,
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'pwa-192.png', 'pwa-512.png'],
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg,jpg,webp}'],
        // Para que el router de React funcione sin conexión
        navigateFallback: `${BASE}index.html`,
      },
      manifest: {
        name: 'Phone Zone',
        short_name: 'PhoneZone',
        description: 'Landing de celulares - Taller 1 de React',
        lang: 'es-CO',
        scope: BASE,
        start_url: BASE,
        display: 'standalone',
        background_color: '#212529',
        theme_color: '#000000',
        icons: [
          { src: 'pwa-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'pwa-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'pwa-512-maskable.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
    }),
  ],
})
