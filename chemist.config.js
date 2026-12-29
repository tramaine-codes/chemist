export default {
  compression: {
    destination: 'dist',
    include: [
      'lib/**/*',
      'LICENSE',
      'node_modules/**/*',
      'package.json',
      'package-lock.json',
    ],
  },
  git: {
    url: 'git@github.com:tramaine-codes/chemist.git',
  },
  name: 'chemist',
};
