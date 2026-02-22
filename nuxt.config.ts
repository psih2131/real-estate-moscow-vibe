// https://nuxt.com/docs/api/configuration/nuxt-config
/// <reference types="node" />
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@pinia/nuxt'],
  css: ['~/assets/styles/main.scss'],
  runtimeConfig: {
    devMod: process.env.NUXT_DEV_MOD || 'true',
    backUrlDev: process.env.NUXT_BACK_URL_DEV || 'http://localhost:1337/',
    backUrlProd: process.env.NUXT_BACK_URL_PROD || 'https://test/',
    public: {
      devMod: process.env.NUXT_DEV_MOD === 'true',
      backUrlDev: process.env.NUXT_BACK_URL_DEV || 'http://localhost:1337/',
      backUrlProd: process.env.NUXT_BACK_URL_PROD || 'https://test/',
    },
  },
})
