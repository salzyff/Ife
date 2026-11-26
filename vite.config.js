import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base: './' keeps the built site portable (it works from a subfolder or file://)
export default defineConfig({
  plugins: [react()],
  base: './',
  server: { port: 5173, open: true },
  build: { outDir: 'dist', assetsDir: 'assets' },
})
