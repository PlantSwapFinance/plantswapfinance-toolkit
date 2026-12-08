# PlantSwap Toolkit

Yarn workspaces + Lerna monorepo of the shared PlantSwap frontend packages.

## Setup

- Node >=24 (`.nvmrc`), Yarn 4 pinned via `packageManager`. Use Yarn, not npm/bun.
- `corepack enable && nvm use && yarn install`

## Commands (run from the repo root)

- `yarn build`: build all packages (`lerna run build`)
- `yarn test`: Jest tests
- `yarn lint`: ESLint
- `yarn format:check`: Prettier check (`yarn workspace @plantswap/uikit format:write` to fix)
- `yarn storybook:build`: build Storybook
- Single package: `yarn workspace @plantswap/uikit <script>` (also `storybook` for dev on :6006)

CI (`.github/workflows/ci.yml`) runs install with `--immutable`, then lint, format check, test, build and Storybook build. Run these before pushing.

## Layout

- `packages/plantswap-uikit`: `@plantswap/uikit`, the React component library. Source in `src/` (`components`, `hooks`, `theme`, `widgets`, `util`, `types`), tests in `src/__tests__`, exported from `src/index.ts`.
- `packages/eslint-config-plantswap`: shared ESLint config.

## Conventions

- Commits follow Conventional Commits, enforced by commitlint (Husky hook). Types: build, ci, chore, docs, feat, fix, perf, refactor, revert, style, test. The subject must be sentence-case.
- Releases go through `yarn release` (Lerna); don't hand-edit versions.
- The uikit package targets consumers on Node 18+ while the contributor toolchain needs Node 24+. Don't tighten the package's `engines`.
