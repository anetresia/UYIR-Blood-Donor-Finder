import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
export default defineConfig({
  base: '/UYIR-Blood-Donor-Finder/',
  plugins: [react()],
  build: {
    rollupOptions: {
      output: { manualChunks: { 'scroll-motion': ['gsap', 'gsap/ScrollTrigger'] } }
    }
  }
})
