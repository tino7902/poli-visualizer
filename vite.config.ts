/// <reference types="vitest/config" />
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { createServer, defineConfig, type Plugin } from 'vite'

/** Al compilar, mete la portada ya dibujada en index.html (ver src/shell.tsx). */
function portada(): Plugin {
  return {
    name: 'portada',
    apply: 'build',
    async transformIndexHtml(html) {
      const server = await createServer({
        configFile: false,
        appType: 'custom',
        logLevel: 'error',
        plugins: [react()],
        server: { middlewareMode: true, ws: false, watch: null },
        optimizeDeps: { noDiscovery: true },
      })
      try {
        const { withShell } = await server.ssrLoadModule('/src/shell.tsx')
        return withShell(html) as string
      } finally {
        await server.close()
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), portada()],
  test: {
    include: ['src/**/*.test.ts'],
  },
})
