import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

/**
 * Vite config:
 * - Proxy para evitar CORS y tener URLs limpias en dev.
 * - Todo lo que llame a /api/* se redirige al backend.
 */
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:3001',
        changeOrigin: true
      }
    }
  }
})
