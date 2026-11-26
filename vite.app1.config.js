import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  base: './',
  define: {
    'process.env.NODE_ENV': '"production"',
  },
  publicDir: 'apps/app1/public',
  plugins: [vue()],
  build: {
    outDir: 'dist/apps/app1',
    emptyOutDir: false,
    cssCodeSplit: false,
    lib: {
      entry: 'apps/app1/main.js',
      name: 'app1',
      formats: ['umd'],
      fileName: () => 'app1.umd.js',
    },
    rollupOptions: { output: { assetFileNames: 'app1.[ext]' } },
  },
})
