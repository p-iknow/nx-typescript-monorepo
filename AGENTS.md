# PROJECT KNOWLEDGE BASE

**Generated:** 2026-01-29
**Branch:** main

## OVERVIEW

Nx 22.4 monorepo with pnpm workspaces for TanStack Start multi-app architecture. No Nx plugins — Nx is a pure task runner. Each app owns its own dependencies independently (no single version policy). Linting/formatting via oxlint + oxfmt.

## STRUCTURE

```
./
├── apps/
│   ├── app-a/            # TanStack Start app (port 3001)
│   └── app-b/            # TanStack Start app (port 3002)
├── packages/
│   └── shared/           # Shared library (@repo/shared), source-level sharing
├── .github/workflows/    # CI: lint, format, typecheck, build
├── nx.json               # Minimal — targetDefaults only, NO plugins
├── tsconfig.base.json    # Strict TS, ESNext module, Bundler resolution
├── tsconfig.json         # Root solution-style with project references
├── .oxlintrc.json        # oxlint config (react, typescript, unicorn, import)
├── .oxfmtrc.json         # oxfmt config (no semi, single quotes, trailing commas)
├── pnpm-workspace.yaml   # pnpm workspaces: apps/*, packages/*
└── package.json          # Root: nx, oxlint, oxfmt, typescript as devDeps
```

## WHERE TO LOOK

| Task             | Location                        | Notes                                                      |
| ---------------- | ------------------------------- | ---------------------------------------------------------- |
| Add an app       | `apps/`                         | Copy app-a, update name/port in package.json + vite.config |
| Add a library    | `packages/`                     | Create manually — no generators needed                     |
| Nx task config   | `nx.json`                       | `targetDefaults` only — build, dev, typecheck, lint, test  |
| TS settings      | `tsconfig.base.json`            | Strict, ES2022, Bundler moduleResolution, react-jsx        |
| App TS settings  | `apps/*/tsconfig.json`          | Extends base, `~/*` path alias to `./src/*`                |
| Shared TS config | `packages/shared/tsconfig.json` | `composite: true`, `tsc -b` for declarations               |
| Vite config      | `apps/*/vite.config.ts`         | TanStack Start + React + Tailwind v4 + tsconfig-paths      |
| CI pipeline      | `.github/workflows/ci.yml`      | Node 22, pnpm v10, lint/format/typecheck/build             |
| Lint config      | `.oxlintrc.json`                | Plugins: typescript, react, unicorn, import                |
| Format config    | `.oxfmtrc.json`                 | printWidth:100, no semi, single quotes                     |

## CONVENTIONS

- **Package manager**: pnpm with `hoist=false` — each app gets its own `node_modules`
- **Module system**: `ESNext` module, `Bundler` moduleResolution
- **Nx usage**: Pure task runner — NO plugins, NO generators, NO inferred targets
- **Build**: Vite via `vite build` (TanStack Start produces client + SSR bundles)
- **Dev**: Vite dev server via `vite dev`
- **Typecheck**: `tsc --noEmit` for apps, `tsc -b` for shared (emits declarations)
- **Source sharing**: `packages/shared` exports from `src/index.ts` directly — Vite resolves at build time
- **Strict TS**: `strict`, `noUnusedLocals`, `noImplicitReturns`, `noImplicitOverride`, `noFallthroughCasesInSwitch`
- **Project references**: Apps reference shared via `tsconfig.json` references + pnpm `workspace:*`
- **Styling**: Tailwind CSS v4 via `@tailwindcss/vite` plugin
- **Independent deps**: Each app owns ALL its dependencies in its own `package.json`

## ANTI-PATTERNS (THIS PROJECT)

- Do NOT add Nx plugins — Nx is a pure task runner here
- Do NOT use `npx nx g` generators — scaffold manually
- Do NOT use npm/yarn — this is a pnpm workspace
- Do NOT hoist dependencies — each app must own its deps (`hoist=false`)
- Do NOT put app dependencies in root `package.json` — only tooling goes there
- Do NOT use ESLint/Prettier/Biome — use oxlint + oxfmt
- Do NOT use `tsc --noEmit` for shared package — use `tsc -b` (composite project must emit)
- Do NOT use `app.config.ts` for TanStack Start — use `vite.config.ts` + `tanstackStart()` plugin

## COMMANDS

```bash
# Install dependencies
pnpm install

# Dev server (single app)
pnpm --filter @repo/app-a dev        # port 3001
pnpm --filter @repo/app-b dev        # port 3002

# Dev server (all apps via Nx)
pnpm dev                             # nx run-many -t dev

# Build
pnpm build                           # nx run-many -t build
npx nx build @repo/app-a              # single app

# Typecheck
pnpm typecheck                       # nx run-many -t typecheck

# Lint
pnpm lint                            # oxlint across workspace
pnpm lint:fix                        # oxlint --fix

# Format
pnpm format                          # oxfmt (fix)
pnpm format:check                    # oxfmt --check

# All checks
pnpm check                           # lint + format:check + typecheck

# Nx utilities
npx nx show projects                 # list all projects
npx nx graph                         # visualize dependency graph
npx nx run-many -t build typecheck   # run multiple targets
```

## DEPENDENCY GRAPH

```
@repo/app-a  ──→  @repo/shared
@repo/app-b  ──→  @repo/shared
```

Nx `typecheck` target has `dependsOn: ["^typecheck"]` — shared builds declarations before apps typecheck.

## NOTES

- Node 22+ required (TanStack Start engine requirement)
- `routeTree.gen.ts` is auto-generated by TanStack Start on first `vite dev` — gitignored
- `*.tsbuildinfo` files are gitignored (generated by `tsc -b`)
- `pnpm.onlyBuiltDependencies` in root package.json allows esbuild/nx postinstall scripts
- VSCode: Nx Console (`nrwl.angular-console`) + OXC (`oxc.oxc-vscode`) extensions recommended
- No Nx Cloud configured


<!-- nx configuration start-->
<!-- Leave the start & end comments to automatically receive updates. -->

# General Guidelines for working with Nx

- When running tasks (for example build, lint, test, e2e, etc.), always prefer running the task through `nx` (i.e. `nx run`, `nx run-many`, `nx affected`) instead of using the underlying tooling directly
- You have access to the Nx MCP server and its tools, use them to help the user
- When answering questions about the repository, use the `nx_workspace` tool first to gain an understanding of the workspace architecture where applicable.
- When working in individual projects, use the `nx_project_details` mcp tool to analyze and understand the specific project structure and dependencies
- For questions around nx configuration, best practices or if you're unsure, use the `nx_docs` tool to get relevant, up-to-date docs. Always use this instead of assuming things about nx configuration
- If the user needs help with an Nx configuration or project graph error, use the `nx_workspace` tool to get any errors
- For Nx plugin best practices, check `node_modules/@nx/<plugin>/PLUGIN.md`. Not all plugins have this file - proceed without it if unavailable.

<!-- nx configuration end-->