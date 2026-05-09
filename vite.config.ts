import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Build to /projects/SpendWise/ when deployed under the portfolio.
// Override at build time with VITE_BASE=/ for a standalone deploy.
const base = process.env.VITE_BASE ?? '/projects/SpendWise/'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base,
})
