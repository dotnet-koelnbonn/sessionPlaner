import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue2'
import { fileURLToPath, URL } from 'node:url'

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: [
      { find: '@', replacement: fileURLToPath(new URL('./src', import.meta.url)) },
      // one Vue instance for app code and CJS dependencies (vue-class-component, vue-property-decorator)
      { find: /^vue$/, replacement: 'vue/dist/vue.runtime.common.js' }
    ]
  },
  server: {
    port: 8080
  }
})
