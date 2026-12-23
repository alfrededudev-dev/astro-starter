# Astro Starter

Infrastructure-only Astro starter for CMS-managed websites.

## Stack

- Astro
- React
- TypeScript
- StyleX
- Zustand
- React Hook Form
- Yup
- Astro SEO
- Astro ClientRouter

## Project Structure

| Directory | Purpose |
|---|---|
| `src/core` | Starter-managed infrastructure |
| `src/config` | Project configuration |
| `src/components` | Project components |
| `src/layouts` | Project layouts |
| `src/pages` | Project routes |
| `src/assets` | Project assets |
| `src/stores` | Project state |
| `src/styles` | Global styles and theme tokens |
| `src/lib` | Project-specific utilities |
| `public` | Public static files |

## Commands

```sh
pnpm install
pnpm dev
pnpm check
pnpm build
pnpm preview
```

## Environment

Copy `.env.example` to `.env` and configure the required environment variables.

## Rendering Modes

Rendering mode is configured in `src/config/project.json`.

- `static` — static site generation.
- `hybrid` — static generation with on-demand routes.
- `server` — server-side rendering.

## Starter Development

The starter repository must not contain project-specific components, layouts, pages or assets.

Local playground files can be excluded using `.git/info/exclude`:

```gitignore
/src/components/*
!/src/components/.gitkeep
/src/pages/*
!/src/pages/.gitkeep
/src/layouts/*
!/src/layouts/.gitkeep
/src/assets/*
!/src/assets/.gitkeep
```

These exclusions are local to the starter repository and must not be added to the shared `.gitignore`.

## Starter Updates

The `src/core` directory contains infrastructure maintained by the starter.

Project-specific files outside `src/core` may be modified by the CMS or developers.

Derived projects use separate Git remotes for the starter and the project repository.

Starter updates must preserve project-specific changes and resolve merge conflicts before deployment.