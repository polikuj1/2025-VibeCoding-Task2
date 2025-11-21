import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src')
    }
  },
  base: '/2025-VibeCoding-Task2/',
  build: {
    outDir: 'dist',
    assetsDir: 'assets'
  }
})