import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist',
    rollupOptions: {
      output: {
        // Produce rubiks-listener.js instead of index-[hash].js
        entryFileNames: 'rubiks-listener.js',
        chunkFileNames: 'rubiks-listener-[name].js',
        assetFileNames: (assetInfo) => {
          // Rename index.css to rubiks-listener.css
          if (assetInfo.name === 'index.css') {
            return 'rubiks-listener.css';
          }
          return 'assets/[name].[ext]';
        }
      }
    }
  }
})