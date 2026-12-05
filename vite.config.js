/* Configura Vite con el plugin de React (@vitejs/plugin-react) para compilar archivos .jsx. */

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    outDir: 'dist'
  }
})