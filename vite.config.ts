import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/zafer-ayan-website/',
  server: {
    port: 4000,
  },
})
