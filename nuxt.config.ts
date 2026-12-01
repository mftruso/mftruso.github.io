export default defineNuxtConfig({
  // Client-only SPA, deployed as static files to GitHub Pages via `nuxt generate`
  ssr: false,

  compatibilityDate: '2026-12-01',

  modules: [
    '@nuxt/content',
    '@nuxt/eslint',
    '@nuxt/fonts',
    'nuxt-gtag',
  ],

  css: [
    'vuetify/styles',
    '@mdi/font/css/materialdesignicons.min.css',
    '~/assets/app.scss',
  ],

  build: {
    transpile: ['vuetify'],
  },

  content: {
    experimental: { sqliteConnector: 'native' },
  },

  eslint: {
    config: { stylistic: false },
  },

  fonts: {
    families: [
      { name: 'Nunito', provider: 'google' },
      { name: 'Roboto', provider: 'google' },
    ],
  },

  gtag: {
    // Netlify only builds PR previews; keep their traffic out of production analytics
    enabled: process.env.NETLIFY !== 'true',
    id: 'G-2WDHE48GVM',
  },
})
