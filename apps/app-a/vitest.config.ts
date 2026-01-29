import { defineProject } from 'vitest/config'
import tsConfigPaths from 'vite-tsconfig-paths'

export default defineProject({
  plugins: [tsConfigPaths()],
  test: {
    name: 'app-a',
    environment: 'jsdom',
    include: ['src/**/*.test.{ts,tsx}'],
    setupFiles: ['./vitest.setup.ts'],
    css: true,
  },
})
