# Project Euler

[![CI](https://github.com/MauricioLudwig/project-euler/actions/workflows/ci.yml/badge.svg)](https://github.com/MauricioLudwig/project-euler/actions/workflows/ci.yml)
[![code style: prettier](https://img.shields.io/badge/code_style-prettier-ff69b4.svg?style=flat-square)](https://github.com/prettier/prettier)

My solutions for the [Project Euler](https://projecteuler.net/) challenges written in TypeScript.

## About

### Project Euler

> "Project Euler exists to encourage, challenge, and develop the skills and enjoyment of anyone with an interest in the fascinating world of mathematics."

### 100 Problems Policy

I will only post my solutions for the first 100 problems as per Project Euler's policy of not sharing solutions past the 100th problem.

## Tech Stack

- **Runtime:** Node.js 26+ (see `.node-version`, ESM, zero runtime dependencies)
- **Language:** TypeScript (strict type-checking)
- **Execution:** `tsx`
- **Testing:** Vitest + V8 coverage
- **Linting & Formatting:** ESLint (flat config + type-aware `typescript-eslint`) & Prettier
- **Package Manager:** `pnpm`
- **CI/CD:** GitHub Actions + Dependabot

## Getting Started

```bash
# Install dependencies
pnpm install

# Run the active problem configured in src/app.ts
pnpm start

# Run in watch mode while working on a problem
pnpm dev
```

## Scripts

| Command              | Description                                          |
| -------------------- | ---------------------------------------------------- |
| `pnpm start`         | Execute `src/app.ts` using `tsx`                     |
| `pnpm dev`           | Run `src/app.ts` in watch mode                       |
| `pnpm test`          | Run the Vitest test suite once                       |
| `pnpm test:watch`    | Run Vitest in interactive watch mode                 |
| `pnpm test:coverage` | Run tests with V8 coverage report                    |
| `pnpm typecheck`     | Run strict TypeScript type-checking (`tsc --noEmit`) |
| `pnpm lint`          | Run type-aware ESLint checks                         |
| `pnpm lint:fix`      | Auto-fix ESLint issues where possible                |
| `pnpm format`        | Format all files with Prettier                       |
| `pnpm format:check`  | Verify Prettier formatting                           |
| `pnpm check`         | Run `typecheck`, `lint`, `format:check`, and `test`  |

## Project Structure

```text
src/
├── app.ts            # Entry point to run the active problem
├── input/
│   ├── index.ts      # Helpers for reading puzzle input files
│   └── files/        # Raw Project Euler text inputs
├── problems/         # Problem solutions (0001.ts, ...) & unit tests
└── utils/            # Shared math and logging helpers
```
