# Chemist

Chemist is a packager that bundles source code within a standard Node.js project
into a compressed file.

![Build Status](https://github.com/tramaine-codes/chemist/actions/workflows/ci.yml/badge.svg)
[![GitHub version](https://img.shields.io/github/package-json/v/tramaine-codes/chemist)](https://github.com/tramaine-codes/chemist#readme)
[![NPM version](https://img.shields.io/npm/v/@triviumsoftware/chemist)](https://www.npmjs.com/package/@triviumsoftware/chemist)
[![License](https://img.shields.io/npm/l/@triviumsoftware/chemist)](https://github.com/tramaine-codes/chemist/blob/main/LICENSE)
[![code style: biome](https://img.shields.io/badge/code_style-biome-60a5fa.svg?style=flat-square)](https://biomejs.dev)

## Prerequisites

Ensure the following requirements are met prior to usage:

- Node.js 22.24.0+, 24.24.0+, or 26.15.0+
- npm (Chemist runs `npm install` and `npm run build` in the cloned project)
- Git

## Installation

Via NPM:

```bash
npm install --save-dev @triviumsoftware/chemist
```

## Usage

### Configuration File

Chemist loads its configuration with
[cosmiconfig](https://github.com/cosmiconfig/cosmiconfig) from the directory
where you run it (usually the project root). Any of cosmiconfig's standard
locations work, including `chemist.config.js`, `chemist.config.ts`,
`.chemistrc.json`, `.chemistrc.yaml`, or a `chemist` key in `package.json`.

The following `chemist.config.js` shows all of the configurable settings:

```javascript
export default {
  name: 'chemist',
  git: {
    url: 'git@github.com:tramaine-codes/chemist.git',
  },
  compression: {
    destination: 'dist',
    include: ['lib/**/*', 'node_modules/**/*', 'package.json'],
  },
  download: {
    destination: '.chemist',
  },
};
```

### Configuration Settings

| Setting                   | Required | Description                                                                                      |
| ------------------------- | -------- | ------------------------------------------------------------------------------------------------ |
| `name`                    | Yes      | Name of the project. Used in the compressed file name                                            |
| `git.url`                 | Yes      | Repo whose source code is cloned and compressed                                                  |
| `compression.destination` | Yes      | Directory where the compressed file is saved                                                     |
| `compression.include`     | Yes      | Glob patterns for the files included in the compressed file, relative to the cloned project root |
| `download.destination`    | No       | Directory the project is cloned into. Defaults to `.chemist`                                     |

### Commands

| Command            | Alias   | Description                                                                                         |
| ------------------ | ------- | --------------------------------------------------------------------------------------------------- |
| `chemist`          |         | Same as `chemist synth` (the default command)                                                       |
| `chemist synth`    | `build` | Bundle the project as a compressed file                                                             |
| `chemist download` |         | Clone the project from Git (does not create a compressed file)                                      |
| `chemist prepare`  | `prep`  | Delete the download and `compression.destination` directories, then recreate the download directory |
| `chemist dispose`  | `clean` | Delete the download and `compression.destination` directories                                       |

`synth` and `download` accept `-b, --branch <branch>` (default: `main`).

### Synthesis

Chemist expects an NPM script named `build` to be defined in `package.json`. In
other words, Chemist executes the following command to build the project:

```bash
npm run build
```

Chemist installs an executable named `chemist`. Run the following in the root of
the project to bundle it as a compressed file:

```bash
npx chemist
```

or

```bash
npx chemist synth
```

The compressed file is saved as
`<compression.destination>/<name>-<version>.zip`, where `<version>` comes from
the cloned project's `package.json`.

> NOTE: Chemist clones a fresh copy of the project's repository prior to
> building and bundling the project. It installs all of the project's
> dependencies after it's cloned in order to build the project. However, only
> production dependencies remain after the `synth` command completes.

### Download

Run the following in the root of the project to download the project from
`git.url`.

```bash
npx chemist download --branch main
```

The `--branch` flag (aliased as `-b`) selects the branch to clone. Chemist
clones only that branch (`git clone -b <branch> --single-branch`). If the flag
is omitted, Chemist uses `main`.

### Disposal

Run the following in the root of the project to remove the download (`.chemist`
by default) and `compression.destination` directories:

```bash
npx chemist dispose
```

## Contributing

Chemist is developed on the Node.js and npm versions pinned in `package.json`
(`volta`), `.nvmrc`, and `.node-version`. With [Volta](https://volta.sh) they're
selected automatically; with [NVM](https://github.com/nvm-sh/nvm), run
`nvm use`. `npm run build` runs the same checks as CI.

## Author

[Tramaine Codes](https://tramaine.dev)

## License

Chemist is distributed under the MIT License. See the LICENSE file for more
information.
