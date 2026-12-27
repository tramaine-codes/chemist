import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    coverage: {
      exclude: [
        'src/index.ts',
        'src/cli/cli.ts',
        'src/vendor/**',
        '!src/vendor/file-system.ts',
      ],
      include: ['src/**/*.ts'],
    },
  },
});
