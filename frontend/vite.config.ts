import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    // `npm run dev:api` runs the Worker (API + local D1/R2/Queue) on 8787.
    proxy: { '/api': 'http://localhost:8787' },
  },
})
