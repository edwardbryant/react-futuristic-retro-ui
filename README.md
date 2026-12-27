# react-futuristic-retro-ui

## [▶ View the live Storybook](https://edwardbryant.github.io/react-futuristic-retro-ui/)

Try every component in your browser, with live controls, themes and code examples.

[![A spaceship control screen in the amber theme, built with the library: a journey tracker, panels, progress bars and buttons on a glowing CRT monitor](docs/screenshot.jpg)](https://edwardbryant.github.io/react-futuristic-retro-ui/?path=/story/demos-spaceship--spaceship&globals=theme:amber)

**react-futuristic-retro-ui** is a React component library that brings the glowing screens and
chunky controls of retro sci-fi computers to modern web apps. It includes buttons, panels,
dividers, icons, animated progress indicators and a full CRT monitor effect with scanlines,
flicker and glare, along with five color themes, keyboard shortcuts and optional sound effects.
Every component is documented in Storybook with live examples and automated accessibility
checks, and the collection is still growing.

## Scripts

| Command                      | What it does                                      |
| ---------------------------- | ------------------------------------------------- |
| `npm run storybook`          | Start Storybook on http://localhost:6006          |
| `npm run build`              | Build the library into `dist/`                    |
| `npm run build-storybook`    | Build a static Storybook into `storybook-static/` |
| `npm run test`               | Test that every story renders and is accessible   |
| `npm run lint`               | Run ESLint and Stylelint                          |
| `npm run lint:eslint`        | Run ESLint only                                   |
| `npm run lint:stylelint`     | Run Stylelint only                                |
| `npm run lint:fix`           | Auto-fix ESLint and Stylelint issues              |
| `npm run lint:eslint:fix`    | Auto-fix ESLint issues only                       |
| `npm run lint:stylelint:fix` | Auto-fix Stylelint issues only                    |

## Adding a component

Create `src/components/MyThing/` with `MyThing.jsx`, `MyThing.module.css`,
`MyThing.stories.jsx` and `index.js`, then export it from `src/index.js`.

The `title` in the stories file sets its group in Storybook, such as `Actions/Button`.
The groups are `Actions`, `Data Display`, `Demos`, `Forms`, `Icons`, `Layout`,
`Progress Indicators`, `Sounds` and `Themes`.

Each story on a Docs page has a "Show code" button. If a story uses a demo component or
other story-only code, write the example yourself in `parameters.docs.source.code`, or hide
the button with `parameters.docs.canvas.sourceState: 'none'`.

## Usage

```jsx
import { Button, IconButton, CloseIcon } from 'react-futuristic-retro-ui';
import 'react-futuristic-retro-ui/style.css';
```

## Themes

Steel is the default. To use another theme, set `data-fr-theme` on `<html>`, or
on any element to theme just that part of the page:

```html
<html data-fr-theme="amber">
```

Available themes: `steel`, `amber`, `matrix`, `nostromo`, `nixie`. See them side by side in
[Storybook](https://edwardbryant.github.io/react-futuristic-retro-ui/?path=/story/themes-all-themes--all-themes).
They are defined in `src/styles/tokens.css`. If you add one, also add it to `.storybook/themes.js`.
Only `Button`, `IconButton`, `Divider`, `Panel`, `ProgressBasic`, `ProgressModules`,
`ProgressTravel`, `Rating`, `TextInput` and `CrtScreen`'s screen follow the theme so far.

## Customizing styles

Start with the smallest tool that does the job:

| To change                               | Use                                                        |
| --------------------------------------- | ---------------------------------------------------------- |
| Colors, spacing or the font everywhere  | The `--fr-*` variables in `src/styles/tokens.css`          |
| One component                           | Its `className`, `style` or [`id`](#ids)                   |
| Every instance, or part of a component  | The library's own `fr-` class names                        |

```css
/* Everywhere */
:root { --fr-radius: 6px; }

/* One button, with className="launch" */
.launch { letter-spacing: 0.1em; }

/* Every accent button */
.fr-Button--accent { border-style: dashed; }

/* The footer of one panel, with className="life-support" */
.life-support .fr-Panel__footer { font-size: 12px; }
```

Class names start with `fr-` and the component's name, so they won't clash with your own. A part
of a component comes after `__`, and a variant or state after `--`:

- `fr-Panel` is the outermost element
- `fr-Panel__footer` is a part of it
- `fr-Panel--accent` is a variant of it
- `fr-Rating__box--full` is a state of one part

### Cascade layer

The library's CSS is in a cascade layer called `fr`. Your own CSS always beats it, whatever the
selector, so you don't need `!important`. This also applies to global styles such as a CSS
reset: `button { border: 0; }` would remove the borders from the library's buttons. To stop
that, put the reset in a layer before `fr`, in CSS that loads before the library's:

```css
@layer reset, fr;

@import url("./reset.css") layer(reset);
```

## Ids

Every component and icon accepts an `id`, to target it in tests, styles or scripts:

```jsx
<Panel id="life-support" title="Life support">…</Panel>
```

It goes on the component's outermost element, except in `TextInput`, where it goes on the
`<input>` so a `<label htmlFor>` works.

## CRT screen

`CrtScreen` fills the window with a CRT monitor: a frame around a glowing
screen. Put the whole page inside it:

```jsx
import { CrtScreen } from 'react-futuristic-retro-ui';

<CrtScreen frameVariant="black" sweep glare={false}>
  <App />
</CrtScreen>
```

`frameVariant` sets what the frame is made of: `metal` (the default), `white` (slightly
dirty, yellowed plastic) or `black` (textured plastic). `outerFrameWidth` sets its width in
pixels (30 by default, and narrower on small windows). With `0`, only the corners show.

To use the screen and its effects with no frame or borders, set `hasFrame={false}`.

Each effect has its own prop. `scanlines`, `flicker`, `vignette`, `glare` and
`blur` are on by default, and `sweep` is off. The moving effects stop for people who prefer
reduced motion.

## Icons

Icons match the size and color of the text around them, and accept any `<svg>` attribute:

```jsx
import { CloseIcon, SoundOffIcon } from 'react-futuristic-retro-ui';

<CloseIcon />
<SoundOffIcon width={32} height={32} aria-label="Muted" />
```

Screen readers skip an icon unless it has an `aria-label`.

## Sounds

Sounds are optional and off by default. To turn them on, wrap your app in
`SoundProvider`, which is a separate import so other apps never load it:

```jsx
import { SoundProvider } from 'react-futuristic-retro-ui/sounds';

<SoundProvider volume={0.3} muted={false}>
  <App />
</SoundProvider>
```

Buttons, including `TextInput`'s clear button, then play a sound on hover (mouse only) and on click. `ProgressBasic`,
`ProgressModules` and `ProgressTravel` play one as they progress, and another when they're
complete. Browsers block audio until the user first clicks or presses a key, so earlier
sounds are silent. `ProgressModules` has its own built-in progress sounds, but your own
files replace them for all three.
Progress sounds play 25% quieter than the `volume` you set, including your own files.

To use your own audio files, pass their URLs in `sounds`, as `click`, `hover`,
`progress` or `complete`. Leave one out to keep the built-in sound, or set it to
`null` to turn it off:

```jsx
import clickSound from './click.wav';

<SoundProvider sounds={{ click: clickSound, hover: null }}>
  <App />
</SoundProvider>
```

To turn sounds off for just one component, set `sound={false}` on it:

```jsx
<Button sound={false}>Launch</Button>
```

To change the sound of just one button, wrap it in a `SoundProvider` of its own.

## Hotkeys

Button's `hotkey` prop only shows a label. To make the key work, use the
`useHotkey` hook with the same key:

```jsx
import { Button, useHotkey } from 'react-futuristic-retro-ui';

useHotkey('F2', handleSave, { enabled: !saving });

<Button hotkey="F2" loading={saving} onClick={handleSave}>Save</Button>
```

It works anywhere on the page. If two parts of the page use the same key, such as
a dialog over a form, set `enabled: false` on the one that shouldn't respond.
While someone is typing in a field, only `ESC`, F keys, and `CTRL` or `CMD`
combinations work.

## Credits

The icons are from [Pixelarticons](https://pixelarticons.com), made by
[Halfmage](https://x.com/halfmage).

The font is [VT323](https://fonts.google.com/specimen/VT323).

## License

[MIT](LICENSE). The font and icons have their own licenses, in
[`src/styles/fonts`](src/styles/fonts/VT323-LICENSE.txt) and
[`src/icons`](src/icons/PIXELARTICONS-LICENSE.txt).
