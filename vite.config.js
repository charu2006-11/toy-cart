import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// IMPORTANT: 'base' must match your GitHub repository name exactly.
// If your repo is named 'toy-cart', keep it as '/toy-cart/'
// If you name it differently on GitHub, change this to '/your-repo-name/'
export default defineConfig({
  plugins: [react()],
  base: '/toy-cart/',
})
