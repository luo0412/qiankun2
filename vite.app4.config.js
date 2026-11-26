import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: './',
  define: {
    'process.env.NODE_ENV': '"production"',
  },
  publicDir: 'apps/app4/public',
  plugins: [react()],
  build: {
    outDir: 'dist/apps/app4',
    emptyOutDir: false,
    cssCodeSplit: false,
    lib: {
      entry: 'apps/app4/main.jsx',
      name: 'app4',
      formats: ['umd'],
      fileName: () => 'app4.umd.js',
    },
    rollupOptions: { output: { assetFileNames: 'app4.[ext]' } },
  },
})
