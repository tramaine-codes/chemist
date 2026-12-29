import { defineConfig } from 'npm-check-updates';

export default defineConfig({
  target: (packageName) => {
    if (packageName === '@types/node') {
      return 'minor';
    }

    return 'latest';
  },
});
