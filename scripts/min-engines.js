// Prints the `engines.node` range implied by the runtime dependencies in
// package-lock.json: for each supported Node LTS line (starting at the given
// major), the earliest release that satisfies every runtime dependency.
//
// Usage: node scripts/min-engines.js <oldest-supported-lts-major>

import { readFileSync } from 'node:fs';
import semver from 'semver';

const oldest = Number(process.argv[2] ?? 22);
const lock = JSON.parse(readFileSync('package-lock.json', 'utf8'));

const ranges = Object.entries(lock.packages)
  .filter(
    ([path, pkg]) => path && !pkg.dev && !pkg.optional && pkg.engines?.node
  )
  .map(([path, pkg]) => ({
    name: `${path.replace(/.*node_modules\//, '')}@${pkg.version}`,
    range: pkg.engines.node,
  }));

const releases = await (
  await fetch('https://nodejs.org/dist/index.json')
).json();
const lts = releases.filter((r) => r.lts).map((r) => r.version.slice(1));
const majors = [...new Set(lts.map((v) => semver.major(v)))]
  .filter((major) => major >= oldest)
  .sort((a, b) => a - b);

const floors = majors.map((major) =>
  lts
    .filter(
      (v) =>
        semver.major(v) === major &&
        ranges.every(({ range }) => semver.satisfies(v, range))
    )
    .sort(semver.compare)
    .at(0)
);

const missing = majors.filter((_, i) => floors[i] === undefined);

if (missing.length > 0) {
  console.log(`No release satisfies every runtime dependency: ${missing}`);
  process.exit(1);
}

const constraining = ranges.filter(({ range }) =>
  majors.some((major) => !semver.satisfies(`${major}.0.0`, range))
);

console.log(
  floors
    .map((v, i) => (i === floors.length - 1 ? `>=${v}` : `^${v}`))
    .join(' || ')
);
console.log(
  `Constrained by: ${constraining.map(({ name, range }) => `${name} (${range})`).join(', ')}`
);
