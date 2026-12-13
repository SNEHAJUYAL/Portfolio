import path from "path"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"
import { inspectAttr } from 'kimi-plugin-inspect-react'

// https://vite.dev/config/
// inspectAttr stamps every element with its source path — useful in dev, but it must
// never reach production (it leaked ~670 'code-path' attributes into the bundle).
export default defineConfig(({ command }) => ({
  base: './',
  plugins: [command === 'serve' && inspectAttr(), react()],
  // Pre-bundle recharts with React so the lazy dashboards chunk never loads a second React copy in dev.
  optimizeDeps: {
    include: ['react', 'react-dom', 'recharts'],
  },
  resolve: {
    dedupe: ['react', 'react-dom'],
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
