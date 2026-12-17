import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  base: process.env.VITE_BASE_PATH || './',
  plugins: [react()],
  server: {
    allowedHosts: true,
    cors: true,
  },
  preview: {
    allowedHosts: true,
    cors: true,
  },
})
