# react-futuristic-retro-ui

[![npm version](https://img.shields.io/npm/v/react-futuristic-retro-ui?color=ffb000)](https://www.npmjs.com/package/react-futuristic-retro-ui)
[![Checks](https://github.com/edwardbryant/react-futuristic-retro-ui/actions/workflows/checks.yml/badge.svg?branch=main)](https://github.com/edwardbryant/react-futuristic-retro-ui/actions/workflows/checks.yml)
[![Types included](https://img.shields.io/npm/types/react-futuristic-retro-ui?color=ffb000)](https://www.npmjs.com/package/react-futuristic-retro-ui)
[![License: MIT](https://img.shields.io/npm/l/react-futuristic-retro-ui?color=ffb000)](LICENSE)

## Intro

**react-futuristic-retro-ui** is a React component library that brings the glowing screens and chunky controls of retro sci-fi computers to modern web apps. It includes an expanding list of components as well as full-page monitor effects and sounds. Every component strives to be accessible and is documented in Storybook with live examples.

See [the live Storybook](https://edwardbryant.github.io/react-futuristic-retro-ui/). Remember to try the `theme` and `sound` controls near the top of the page.

[![A spaceship control screen in the amber theme, built with the library: a journey tracker, panels, progress bars and buttons on a glowing CRT monitor](docs/screenshot.jpg)](https://edwardbryant.github.io/react-futuristic-retro-ui/?path=/story/demos-spaceship--spaceship&globals=theme:amber)

## Documentation

<p align="center">
  <a href="https://edwardbryant.github.io/react-futuristic-retro-ui/?path=/story/welcome--welcome">Welcome</a><br>
  <a href="https://edwardbryant.github.io/react-futuristic-retro-ui/?path=/story/what-s-included--whats-included">What's Included</a><br>
  <a href="https://edwardbryant.github.io/react-futuristic-retro-ui/?path=/story/design-foundations--design-foundations">Design Foundations</a><br>
  <a href="https://edwardbryant.github.io/react-futuristic-retro-ui/?path=/story/themes--themes">Themes</a><br>
  <a href="https://edwardbryant.github.io/react-futuristic-retro-ui/?path=/story/icons--icons">Icons</a><br>
  <a href="https://edwardbryant.github.io/react-futuristic-retro-ui/?path=/story/sounds--sounds">Sounds</a><br>
  <a href="https://edwardbryant.github.io/react-futuristic-retro-ui/?path=/story/changelog--changelog">Changelog</a>
</p>

## Installation

```sh
npm install react-futuristic-retro-ui
```

The library needs React 18 or later.

## Usage

Import the stylesheet once, then use the components anywhere in your app:

```jsx
import { Button, Panel } from 'react-futuristic-retro-ui';
import 'react-futuristic-retro-ui/style.css';

const App = () => (
  <Panel title="Life support" footer="Last checked 2 minutes ago">
    <p>Oxygen at 98%. All decks pressurized.</p>
    <Button>Run check</Button>
  </Panel>
);
```

The stylesheet includes the font. The colors are made for dark backgrounds, so set one on your
page, such as `background: var(--fr-theme-black)`, or put the page inside a
[`CrtScreen`](https://edwardbryant.github.io/react-futuristic-retro-ui/?path=/docs/components-crtscreen--docs).

Import only the components you need. Bundlers that remove unused code, such as Vite, leave the rest
out of your app's production build. The stylesheet is a single file, so it always includes every
component's styles.

Types for TypeScript are included. Each component's props have a type too, such as `ButtonProps`.

Every component and its props are in the
[Storybook](https://edwardbryant.github.io/react-futuristic-retro-ui/).

## Customizing styles

Start with the smallest tool that does the job:

| To change                              | Use                                      |
| -------------------------------------- | ---------------------------------------- |
| Colors, spacing or the font everywhere | The [`--fr-*` variables](#variables)     |
| One component                          | Its `className`, `style` or [`id`](#ids) |
| Every instance, or part of a component | The library's own `fr-` class names      |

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

### Variables

Set these on `:root` to change the whole page, or on any element to change just that part:

| Variable                             | What it sets                                  |
| ------------------------------------ | --------------------------------------------- |
| `--fr-theme-100` to `--fr-theme-600` | The theme's colors, from brightest to darkest |
| `--fr-theme-black`                   | The background color                          |
| `--fr-space-1` to `--fr-space-4`     | Spacing, from smallest to largest             |
| `--fr-font-display`                  | The font                                      |
| `--fr-font-readable`                 | The plain font for long text, in `Content`    |
| `--fr-radius`                        | How rounded the corners are                   |

Most text uses `--fr-theme-300`, and quieter text uses `--fr-theme-400`. The
[full list](src/styles/tokens.css) has every value.

### Building your own components

Use the same variables in your own components, and they'll match the library's and follow the
theme:

```css
.gauge {
  padding: var(--fr-space-3);
  color: var(--fr-theme-300);
  background: var(--fr-theme-600);
  border: 1px solid var(--fr-theme-400);
  border-radius: var(--fr-radius);
  font-family: var(--fr-font-display);
}
```

The [Themes page](https://edwardbryant.github.io/react-futuristic-retro-ui/?path=/story/themes--themes) says what each
color is for, and how to use one in JavaScript.

Two hooks help your components sound and move like the library's:

- `useSound()` returns a function that plays a sound: `click`, `hover`, `slide`, `turn`, `ping`,
  `progress`, `complete` or `line`. It follows the app's [`SoundProvider`](https://edwardbryant.github.io/react-futuristic-retro-ui/?path=/docs/components-soundprovider--docs), and is silent without one. Pass `false` to
  turn it off, such as from your component's own `sound` prop.
- `useReducedMotion()` returns `true` for people who prefer reduced motion. Use it for movement made
  with JavaScript. For CSS animations, use `@media (prefers-reduced-motion: reduce)` instead.

This one makes a new access code, rolling the digits before it stops on one:

```jsx
import { useEffect, useState } from 'react';
import { Button, useReducedMotion, useSound } from 'react-futuristic-retro-ui';
import './access-code.css';

const createCode = () => String(Math.floor(Math.random() * 10000)).padStart(4, '0');

const AccessCode = ({ accessibleLabel = 'Access code', sound = true }) => {
  const [code, setCode] = useState('4071');
  const [rollsLeft, setRollsLeft] = useState(0);
  const playSound = useSound(sound);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (rollsLeft === 0) return undefined;
    const timer = setTimeout(() => {
      setCode(createCode());
      setRollsLeft(rollsLeft - 1);
      playSound(rollsLeft === 1 ? 'complete' : 'progress');
    }, 80);
    return () => clearTimeout(timer);
  }, [rollsLeft, playSound]);

  // Goes straight to the new code for people who prefer reduced motion
  const handleClick = () => setRollsLeft(reducedMotion ? 1 : 12);

  return (
    <div className="access-code" role="group" aria-label={accessibleLabel}>
      {/* Screen readers wait until it isn't busy, then read the new code */}
      <output className="access-code-digits" aria-busy={rollsLeft > 0}>{code}</output>
      <Button sound={sound} onClick={handleClick}>New code</Button>
    </div>
  );
};
```

```css
/* access-code.css */
.access-code {
  display: inline-flex;
  align-items: center;
  gap: var(--fr-space-3);
  padding: var(--fr-space-3);
  border: 1px solid var(--fr-theme-400);
  border-radius: var(--fr-radius);
  background: var(--fr-theme-600);
  font-family: var(--fr-font-display);
}

.access-code-digits {
  color: var(--fr-theme-200);
  font-size: 2rem;
  letter-spacing: 0.1em;
}
```

Try it in Storybook, under Demos / Custom Component. `Button` already has its own click and hover
sounds. In a button of your own, play `click` from `onClick`, and `hover` from `onPointerEnter` when
`event.pointerType` is `'mouse'`, as touch screens report a tap as a hover too.

### Cascade layer

The library's CSS is in a cascade layer called `fr`. Your own CSS always beats it, whatever the
selector, so you don't need `!important`. This also applies to global styles such as a CSS
reset: `button { border: 0; }` would remove the borders from the library's buttons. To stop
that, put the reset in a layer before `fr`, in CSS that loads before the library's:

```css
@layer reset, fr;

@import url("./reset.css") layer(reset);
```

## Titles and accessible labels

These two props mean the same thing on every component that has them:

- `title` is text that people see. Screen readers use it as the component's name too.
- `accessibleLabel` is only for screen readers, and isn't shown on screen. Use it when there's no title,
  or to say more than the title does.

```jsx
<Knob title="Volume" />
<Knob accessibleLabel="Volume" />
```

Controls and readings, such as `Knob` and `Meter`, need one or the other. If both are missing, there's a
warning in the console during development. TypeScript catches it too, except for `TextInput` and
`SingleSelect`, which can have their own `<label htmlFor>` instead.

## Ids

Every component and icon accepts an `id`, to target it in tests, styles or scripts:

```jsx
<Panel id="life-support" title="Life support">…</Panel>
```

It goes on the component's outermost element, except in `TextInput`, where it goes on the
`<input>` so a `<label htmlFor>` works.

## Refs

Every component and icon also accepts a `ref`, to focus or measure its element. It goes on the same
element as the `id`:

```jsx
import { useRef } from 'react';
import { Button, TextInput } from 'react-futuristic-retro-ui';

const Search = () => {
  const inputRef = useRef(null);

  return (
    <>
      <TextInput ref={inputRef} accessibleLabel="Search" />
      <Button onClick={() => inputRef.current.focus()}>Search again</Button>
    </>
  );
};
```

## Links

To make a `Button` or `IconButton` go to another page, give it an `href`. It looks the same, but is a
real link, so people can open it in a new tab or copy its address:

```jsx
<Button href="/crew">View crew</Button>
<IconButton href="https://example.com" target="_blank" accessibleLabel="Help"><InfoIcon /></IconButton>
```

## Contributing

Found a bug, have an idea or want to help build the library? See
[CONTRIBUTING.md](CONTRIBUTING.md).

## Credits

The icons are from [Pixelarticons](https://pixelarticons.com), made by
[Halfmage](https://x.com/halfmage).

The font is [VT323](https://fonts.google.com/specimen/VT323).

The portrait in the `ImageBox` examples was generated with Google Gemini. It isn't a real person.

## License

[MIT](LICENSE). The font and icons have their own licenses, in
[`src/styles/fonts`](src/styles/fonts/VT323-LICENSE.txt) and
[`src/icons`](src/icons/PIXELARTICONS-LICENSE.txt).
