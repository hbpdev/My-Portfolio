import { defineConfig } from 'vite'
import { resolve } from 'path'
import react from '@vitejs/plugin-react'

// Two pages: the portfolio (plain HTML, no framework) and the
// Machine Investigator demo (React + Tailwind).
export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        machineInvestigator: resolve(__dirname, 'machine-investigator.html'),
      },
    },
  },
  publicDir: 'public',
  plugins: [react()],
})
