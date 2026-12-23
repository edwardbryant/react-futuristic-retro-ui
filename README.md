# react-futuristic-retro-ui

A futuristic retro React component library.

## Scripts

| Command                   | What it does                                      |
| ------------------------- | ------------------------------------------------- |
| `npm run dev`             | Start Storybook on http://localhost:6006          |
| `npm run build`           | Build the library into `dist/`                    |
| `npm run build-storybook` | Build a static Storybook into `storybook-static/` |
| `npm run lint`            | Run ESLint and Stylelint                          |
| `npm run lint:fix`        | Auto-fix lint issues                              |

## Adding a component

Create `src/components/MyThing/` with `MyThing.jsx`, `MyThing.module.css`,
`MyThing.stories.jsx` and `index.js`, then export it from `src/index.js`.

## Usage

```jsx
import { Button, Card, Badge } from 'react-futuristic-retro-ui';
import 'react-futuristic-retro-ui/style.css';
```

## Themes

Steel is the default. To use another theme, set `data-fr-theme` on `<html>`, or
on any element to theme just that part of the page:

```html
<html data-fr-theme="amber">
```

Available themes: `steel`, `amber`, `matrix`, `nostromo`, `nixie`. They are
defined in `src/styles/tokens.css`.
Only `Button` follows the theme so far.
