# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Monorepo structure

This is a pnpm monorepo (`pnpm-workspace.yaml`) with two apps under `apps/`:

- `apps/nextjs` — Next.js 16 + React 19 + Tailwind CSS v4, App Router
- `apps/web` — Vite 8 + React 19 + TypeScript 6

Package manager: pnpm 10. Always use `pnpm`, never `npm` or `yarn`.

## Commands

Run from the root unless noted.

```bash
# Dev servers (all apps in parallel)
pnpm dev

# Individual apps
pnpm next:dev      # Next.js on default port
pnpm web:dev       # Vite on default port

# Build
pnpm build         # builds both apps sequentially
pnpm next:build
pnpm web:build

# Lint
pnpm lint          # lints all apps in parallel
pnpm next:lint
pnpm web:lint

# Preview built Vite app
pnpm web:preview
```

To run a command scoped to one workspace directly:
```bash
pnpm --filter nextjs <script>
pnpm --filter web <script>
```

## Next.js app notes

`apps/nextjs` runs **Next.js 16**, which has breaking changes from earlier versions. Before modifying Next.js code, read the relevant guide in `apps/nextjs/node_modules/next/dist/docs/`. The `apps/nextjs/AGENTS.md` file (included via `CLAUDE.md`) carries this same warning.

- Uses App Router (`src/app/`)
- Tailwind CSS v4 (configured via `@tailwindcss/postcss`, not `tailwind.config.js`)
- Fonts via `next/font/google`

## Vite app notes

`apps/web` uses Vite 8 with `@rolldown/binding-linux-x64-gnu` as the bundler backend (Rolldown). TypeScript 6 is in use — some older TS patterns may not apply.

## Front-end conventions

### Atomic Design

Organize components under `src/components/` following atomic design layers:

```
src/components/
  atoms/        # Base elements: Button, Input, Label, Icon, Badge
  molecules/    # Composed from atoms: SearchField, FormField, Card
  organisms/    # Complex sections: Header, Sidebar, PostList
  templates/    # Page-level layout shells (no real data)
```

Pages live in the framework routing folder (`src/app/` for Next.js, `src/pages/` for Vite), not inside `components/`.

### Styling

Use Tailwind utility classes exclusively. Do not write custom CSS unless targeting something Tailwind cannot express (e.g., a keyframe animation). Never mix Tailwind with CSS Modules on the same element.

### Component tests

Every component must have a test file collocated alongside it (`ComponentName.test.tsx`). Tests use **Vitest** + **@testing-library/react**. Each test must cover the component's essential usage — the primary render path and its key interactive or conditional behavior.

```bash
# Run tests (per app)
pnpm --filter nextjs test
pnpm --filter web test
```

## Back-end conventions (Next.js API routes)

API routes live under `src/app/api/` and must follow REST principles:

- **URLs identify resources**, not actions — use nouns (`/api/posts`, `/api/posts/[id]`) not verbs (`/api/getPost`).
- **HTTP methods express intent**: `GET` read, `POST` create, `PUT`/`PATCH` update, `DELETE` remove.
- **Status codes must be semantically correct**: `200` OK, `201` Created, `204` No Content, `400` Bad Request, `401` Unauthorized, `403` Forbidden, `404` Not Found, `422` Unprocessable Entity, `500` Internal Server Error.
- **Collections are plural** (`/api/users`, not `/api/user`).
- **Nested resources** express ownership: `/api/posts/[postId]/comments`.
- **Error responses** always return a JSON body with a `message` field.
- Avoid leaking server internals (stack traces, DB errors) in responses.

## Git — Conventional Commits

All commits in both apps must follow [Conventional Commits](https://www.conventionalcommits.org/):

```
<type>(<scope>): <short description>

# Examples
feat(atoms): add Button component with loading state
fix(api/posts): return 404 when post not found
test(molecules): add SearchField interaction tests
refactor(organisms): extract Header nav into molecule
chore(deps): update tailwindcss to v4.1
```

Allowed types: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`, `perf`, `ci`.  
Scope is optional but recommended — use the component name, route, or layer (`atoms`, `api/users`, etc.).
