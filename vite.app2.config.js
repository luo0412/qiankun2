import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  base: './',
  define: {
    'process.env.NODE_ENV': '"production"',
  },
  publicDir: 'apps/app2/public',
  plugins: [vue()],
  build: {
    outDir: 'dist/apps/app2',
    emptyOutDir: false,
    cssCodeSplit: false,
    lib: {
      entry: 'apps/app2/main.js',
      name: 'app2',
      formats: ['umd'],
      fileName: () => 'app2.umd.js',
    },
    rollupOptions: { output: { assetFileNames: 'app2.[ext]' } },
  },
})
