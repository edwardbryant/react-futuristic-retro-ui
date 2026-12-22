# react-futuristic-retro-ui

A futuristic retro React component library.

## Scripts

| Command                   | What it does                                      |
| ------------------------- | ------------------------------------------------- |
| `npm run dev`             | Start Storybook on http://localhost:6006          |
| `npm run build`           | Type-check and build the library into `dist/`     |
| `npm run build-storybook` | Build a static Storybook into `storybook-static/` |
| `npm run lint`            | Run ESLint and Stylelint                          |
| `npm run lint:fix`        | Auto-fix lint issues                              |
| `npm run typecheck`       | Run TypeScript without emitting                   |

## Adding a component

Create `src/components/MyThing/` with `MyThing.tsx`, `MyThing.module.css`,
`MyThing.stories.tsx` and `index.ts`, then export it from `src/index.ts`.

## Usage

```tsx
import { Button, Card, Badge } from 'react-futuristic-retro-ui';
import 'react-futuristic-retro-ui/style.css';
```
