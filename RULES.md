# RULES.md
> Single source of truth for coding agents working in this repository.
> Read this file in full before making any changes.

## Development rules

This repo follows strict rules when developing components:
- Every component shouldn't be more than 200 lines long
- Every interface and type must be in `/src/types`
- Every component should have its own file
- Naming component files follows PascalCase/CamelCase except for files in `src/app`
- Components must be reusable
- Components shouldn't be tightly coupled
- SVG elements should live in `src/icons`
- Image tags should always use the `Image` component from `next/image`
- Use the `Link` component from `next/link` for internal navigation
- Component and symbol names in English
- User-facing UI text should be in neutral Spanish
- Forms and validations use TanStack Form (`@tanstack/react-form`)
- Use `react-toastify` for toasts
- Form labels always have to use `htmlFor`
- Do not use `window.confirm` or `window.alert`; use `react-toastify` or custom confirmation UI instead
- 3D/Canvas components (`@react-three/fiber` / `@react-three/drei`) must be `"use client"` and loaded with `next/dynamic(..., { ssr: false })`
- Auth and embedded Solana wallets use `@privy-io/react-auth`; animations use `motion/react`

---
## Code quality checks

Run in this exact order after every change. A failure in any step blocks the next.
1. `pnpm format`
2. `pnpm build`

## Code exploration (CodeGraph)

**Use CodeGraph FIRST** before grep, find, or manual file reading when locating or understanding code.

If a `.codegraph/` directory exists at repo root:
- **MCP tool** (preferred): `codegraph_explore` — returns verbatim source + call paths, including dynamic dispatch.
- **Shell fallback**: `codegraph explore "<symbol or question>"`

If no `.codegraph/` directory exists, skip CodeGraph or initialize it when needed.
