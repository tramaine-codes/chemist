import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    coverage: {
      exclude: [
        'src/index.ts',
        'src/cli/cli.ts',
        'src/provider/!(file-system)/**',
        'src/provider/file-system/!(file-system).ts',
      ],
      include: ['src/**/*.ts'],
    },
  },
});
