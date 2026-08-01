import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // Increase limit to 1000 kB (1 MB) or whatever target you prefer
    chunkSizeWarningLimit: 5000, 
  },
})
