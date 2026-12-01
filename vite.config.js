import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { DevTools } from '@vitejs/devtools'

export default defineConfig({
  plugins: [react(), DevTools()],
})