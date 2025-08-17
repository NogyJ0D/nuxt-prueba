// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxt/icon'],
  runtimeConfig: {
    public: {
      hospital: process.env.HOSPITAL || '',
      version: process.env.VERSION || '0.0.0',
      urlBackend: process.env.URL_BACKEND || '',
    },
  },
});
