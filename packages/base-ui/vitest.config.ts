import { defineProject } from 'vitest/config'

export default defineProject({
  test: {
    name: 'base-ui',
    environment: 'jsdom',
    include: ['src/**/*.test.{ts,tsx}'],
    setupFiles: ['./vitest.setup.ts'],
    css: true,
  },
})
