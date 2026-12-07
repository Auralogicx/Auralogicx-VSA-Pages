import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/Auralogicx-VSA-Pages/' : '/',
  plugins: [react()],
  server: {
    port: 5173,
    open: true
  }
}))
