import { defineConfig } from 'vite'

export default defineConfig({
  base: './',
  define: {
    'process.env.NODE_ENV': '"production"',
  },
  publicDir: 'apps/app3/public',
  build: {
    outDir: 'dist/apps/app3',
    emptyOutDir: false,
    cssCodeSplit: false,
    lib: {
      entry: 'apps/app3/main.js',
      name: 'app3',
      formats: ['umd'],
      fileName: () => 'app3.umd.js',
    },
    rollupOptions: { output: { assetFileNames: 'app3.[ext]' } },
  },
})
