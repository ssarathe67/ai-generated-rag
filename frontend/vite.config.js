import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    host: '0.0.0.0',
    middlewareMode: false,
    hmr: {
      protocol: 'wss',
      host: process.env.CODESPACES ? `${process.env.CODESPACE_NAME}-5173.preview.app.github.dev` : 'localhost',
      port: 443,
    },
  },
  build: {
    outDir: 'dist',
    sourcemap: false
  }
})
