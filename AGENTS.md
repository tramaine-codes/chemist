# AGENTS.md

This file provides guidance to coding agents when working with code in this
repository.

## Project Overview

Chemist is a packager that bundles source code within a standard Node.js project
into a compressed file. It clones a fresh copy of the project from Git, builds
it, installs production dependencies, and creates a compressed archive.

## Prerequisites

- **Development:** Node.js 26.15.1 and npm 12.2.3, pinned in `package.json`
  (`volta`) and in `.nvmrc` / `.node-version` for other version managers (for
  example, `nvm use`). `.npmrc` sets `engine-strict=true`.
- **Supported by the package:** `engines.node` in `package.json`, currently
  `^22.24.0 || ^24.24.0 || >=26.15.0`. This is the oldest supported Node LTS at
  the patch versions the runtime dependencies require. Recompute it with
  `npm run engines:node` after updating dependencies. CI tests every supported
  LTS line.

## Development Commands

### Build & Test

```bash
npm run build          # Full build: clean → lint → typecheck → test → compile (also used by CI and prepack)
npm test              # Run all tests
npm run test:watch    # Run tests in watch mode
npm run test:cov      # Run tests with coverage report
npm run typecheck     # Type check without emitting files
```

### Code Quality

```bash
npm run lint          # Lint, format check, and import order check with Biome
npm run lint:fix      # Lint and auto-fix issues (incl. formatting and import sorting)
npm run format        # Format code and organize imports with Biome (no lint fixes)
```

### Other Commands

```bash
npm run clean         # Remove lib/ and coverage/ directories
npm run engines:node  # Compute engines.node from the runtime dependencies
npm run release       # Create a release (CI mode)
```

## Architecture

The codebase uses a **layered architecture** with clear separation of concerns:

### 1. Core Layer (`src/core/`)

Application orchestration and domain logic.

- **`Application`** (`src/core/application.ts`): Main entry point. Coordinates
  configuration loading, workflow selection, and task execution.
- **`ConfigurationService`** (`src/core/config/configuration-service.ts`): Loads
  the project configuration (see [Configuration](#configuration)) and merges it
  with runtime options.
- **Models** (`src/core/models/`):
  - `ProjectContext`: Domain model representing the project's configuration and
    computed paths
  - `ProjectConfig`: Configuration loaded from file
  - `RuntimeOptions`: CLI-provided options (branch selection)
  - `MergedConfig`: Combined configuration and runtime options
- **Workflows** (`src/core/workflows/`):
  - `SynthesisWorkflow`: Full build workflow (cleanup → prepare → clone →
    install → build → install prod → compress)
  - `DownloadWorkflow`: Cleanup + prepare, then clone the repository into the
    download destination (`.chemist` by default)
  - `CleanupWorkflow`: Remove `.chemist` and destination directories
  - `PrepareWorkflow`: Cleanup + recreate `.chemist` directory

### 2. Services Layer (`src/services/`)

Business logic services that encapsulate operations.

- **`GitService`**: Git operations (clone)
- **`NpmService`**: NPM operations (install all/production deps, build)
- **`BundlerService`**: Compression/archiving operations
- **`CleanupService`**: File system cleanup and directory creation

### 3. Tasks Layer (`src/tasks/`)

Concrete task implementations representing atomic operations.

- **`Task`** (`src/tasks/base.ts`): Interface for executable tasks with
  description
- **`ListrTaskRunner`** (`src/tasks/task-runner.ts`): Executes tasks using
  Listr2 for progress display
- **Git Tasks** (`src/tasks/git/`): `CloneTask`
- **NPM Tasks** (`src/tasks/npm/`): `BuildTask`, `InstallDepsTask`,
  `InstallProdDepsTask`
- **Compression Tasks** (`src/tasks/compression/`): `CompressTask`
- **Cleanup Tasks** (`src/tasks/cleanup/`): `CleanupTask`, `PrepareTask`

### 4. Infrastructure Layer (`src/infrastructure/`)

External system integrations and gateways.

- **`GitGateway`** (`src/infrastructure/git/git-gateway.ts`): Git clone
  operations via execa
- **`NpmGateway`** (`src/infrastructure/npm/npm-gateway.ts`): NPM install and
  build operations via execa

### 5. Provider Layer (`src/provider/`)

Abstractions over third-party libraries. Provides clean interfaces for:

- Configuration loading (cosmiconfig)
- File system operations (del, make-dir, archiver)
- Process execution (execa)
- Type utilities (@sindresorhus/is)
- Text formatting (chalk, boxen)
- Package utilities (read-package-up, package-directory)

`commander` (CLI parsing in `src/cli/program.ts`) and `listr2` (task display in
`src/tasks/task-runner.ts`) are used directly, not through this layer.

### Architecture Flow

```
CLI (src/cli/cli.ts → src/cli/program.ts)
  ↓
Application (src/core/application.ts)
  ↓
ConfigurationService → ProjectContext
  ↓
Workflow Selection (Synthesis/Download/Cleanup/Prepare)
  ↓
Task List Generation
  ↓
ListrTaskRunner → Execute Tasks
  ↓
Tasks → Services → Infrastructure/Provider
```

## Configuration

Chemist loads its configuration with
[cosmiconfig](https://github.com/cosmiconfig/cosmiconfig) using the module name
`chemist`, so any cosmiconfig location works (for example `chemist.config.js`,
`.chemistrc.json`, or a `chemist` key in `package.json`). This repository uses
`chemist.config.js` (ES module syntax).

**Required Fields:**

- `name`: Project name (used in compressed filename)
- `git.url`: Git repository URL to clone
- `compression.destination`: Output directory for compressed file
- `compression.include`: Array of glob patterns for files to include

**Optional Fields:**

- `download.destination`: Clone destination (defaults to `.chemist`)

**Example:**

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
};
```

## TypeScript Configuration

The project uses a modular TypeScript configuration with three files:

### `tsconfig.base.json`

Shared compiler options used by all other configs:

- **Module System:** ES Modules (`"type": "module"` in package.json)
- **Module Resolution:** NodeNext (requires `.js` extensions in imports)
- **`verbatimModuleSyntax`:** Type-only imports must use `import type`
- **Types:** Only `@types/node` is loaded (`"types": ["node"]`). It's pinned to
  the oldest supported LTS major (22.x), so typecheck rejects Node APIs that
  don't exist on every supported version. `.ncurc.js` keeps it on 22.x.
- **Target / lib:** ES2024 (the newest ES version the oldest supported Node LTS,
  Node 22, fully supports)
- **Strict Mode:** Enabled with additional checks (`noImplicitOverride`,
  `noImplicitReturns`, `noUncheckedIndexedAccess`)
- **Declarations and source maps:** Emitted alongside the JavaScript
- **Output:** `lib/` directory (excluded from git)

### `tsconfig.json`

Main build configuration:

- Extends `tsconfig.base.json`
- **Source:** `src/` directory only
- Used by `npm run build`

### `tsconfig.typecheck.json`

Type checking configuration:

- Extends `tsconfig.base.json`
- Adds `"noEmit": true` to skip file generation and `"rootDir": "."` so tests
  outside `src/` are included
- **Source:** Both `src/` and `test/` directories
- Used by `npm run typecheck` for comprehensive type checking without emitting
  files

## Package Entry Point

`src/index.ts` is the package's public entry point (`main`/`types`). It is
maintained by hand: add an `export * from './path/to/module.js';` line for any
module that should be part of the public API. Import paths must include the
`.js` extension (required for NodeNext module resolution).

## Testing

- **Framework:** Vitest, configured in `vitest.config.ts`
- **Test Files:** Located in `test/`, named `*.test.ts`, and largely mirroring
  the `src/` structure (for example, `test/provider/file-system.test.ts` covers
  `src/provider/file-system/file-system.ts`)
- **Mocking:** Uses testdouble library
- **Coverage:**
  - Includes: `src/**/*.ts`
  - Excludes: `src/index.ts`, `src/cli/cli.ts`, most `src/provider/**` files
    (except `src/provider/file-system/file-system.ts`)

**Running a Single Test:**

```bash
npx vitest run test/path/to/file.test.ts
```

## CLI Commands

The `chemist` CLI (defined in `src/cli/program.ts`) provides:

```bash
chemist [synth]              # Default command: bundle the project
chemist synth -b develop     # Synthesize from a specific branch
chemist download -b develop  # Clone the project from git
chemist prepare              # Clean and recreate the .chemist directory
chemist dispose              # Remove .chemist and destination directories
```

`-b, --branch` defaults to `main` for both `synth` and `download`. Aliases:
`synth` → `build`, `dispose` → `clean`, `prepare` → `prep`.

## Testing the Project

### Manual Testing with the CLI

After building the project, you can test the CLI and config loading:

```bash
# Run directly using Node
node lib/cli/cli.js --help

# Test config loading with prepare command
node lib/cli/cli.js prepare

# Test cleanup command
node lib/cli/cli.js dispose

# Install globally for testing
npm link
chemist --help
chemist prepare
```

**Note:** The `prepare` and `dispose` commands are useful for testing config
loading without requiring git credentials or performing a full build.

## Key Patterns

1. **Dependency Injection:** Classes use constructor injection with static
   factory methods (`.build()` or `.from()`)
2. **Layered Architecture:** Clear separation between core, services, tasks,
   infrastructure, and provider layers
3. **Workflow Pattern:** Workflows compose tasks; tasks execute via services
4. **Immutability:** Configuration objects are readonly; use `ReadonlyArray<T>`
   for array types
5. **Single Responsibility:** Each task represents one atomic operation;
   services encapsulate related operations
