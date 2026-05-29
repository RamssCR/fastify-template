import { defineConfig, coverageConfigDefaults } from 'vitest/config'

export default defineConfig({
  resolve: {
    tsconfigPaths: true,
  },
  test: {
    globals: true,
    environment: 'node',
    setupFiles: ['./test/setupTest.ts'],
    include: ['test/**/*.spec.{js,ts}'],
    reporters: process.env.GITHUB_ACTIONS ? ['github-actions'] : ['dot'],
    coverage: {
      provider: 'v8',
      reportsDirectory: 'coverage',
      reporter: ['text', 'lcov'],
      include: ['src/**/*.{js,ts}'],
      exclude: [
        '*.config.*',
        '**/index.ts',
        'src/app.ts',
        'src/config/**',
        'src/models/**',
        '**/*.d.ts',
        'src/plugins/typeorm.ts',
        ...coverageConfigDefaults.exclude,
      ],
    },
  },
})
