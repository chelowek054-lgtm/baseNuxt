// https://nuxt.com/docs/api/configuration/nuxt-config
import wasm from "vite-plugin-wasm";

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  debug: true,
  logLevel: 'verbose',

  pages: true,

  build: {
    transpile: ['ui-kit']
  },

  plugins: ['~/plugins/ui-kit.ts'],

  modules: [
    '@nuxt/eslint',
    '@nuxt/image',
    '@nuxt/test-utils',
    '@nuxt/scripts'
  ],

  vite: {
    plugins: [wasm()],
  },

  typescript: {
    typeCheck: true,
    tsConfig: {
      compilerOptions: {
        types: ['ui-kit', "node"],
        lib: ["ES2020", "DOM", "DOM.Iterable"]
      }
    }
  }
})
