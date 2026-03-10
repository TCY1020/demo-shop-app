import tailwindcss from "@tailwindcss/vite";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css: ['~/assets/css/main.css'],
  vite:{
    plugins: [
      tailwindcss(),
    ]
  },
  runtimeConfig: {
    apiBase: process.env.API_BASE_URL || 'http://127.0.0.1:7001',
    public: {
      googleClientId: process.env.NUXT_PUBLIC_GOOGLE_CLIENT_ID || '',
    }
  }
})
