import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// VITE_BASE is only set for preview builds that are served from a sub-path.
export default defineConfig({
  base: process.env.VITE_BASE || '/',
  plugins: [react()],
})
