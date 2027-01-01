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
  <a href="https://edwardbryant.github.io/react-futuristic-retro-ui/?path=/story/design-foundations--design-foundations">Design Foundations</a><br>
  <a href="https://edwardbryant.github.io/react-futuristic-retro-ui/?path=/story/themes--themes">Themes</a><br>
  <a href="https://edwardbryant.github.io/react-futuristic-retro-ui/?path=/story/icons--icons">Icons</a><br>
  <a href="https://edwardbryant.github.io/react-futuristic-retro-ui/?path=/story/changelog--changelog">Changelog</a>
</p>

## What's included

**Themes**

* 5 Monochrome Themes: [Steel](https://edwardbryant.github.io/react-futuristic-retro-ui/?path=/story/themes--themes#steel), [Amber](https://edwardbryant.github.io/react-futuristic-retro-ui/?path=/story/themes--themes#amber), [Matrix](https://edwardbryant.github.io/react-futuristic-retro-ui/?path=/story/themes--themes#matrix), [Nostromo](https://edwardbryant.github.io/react-futuristic-retro-ui/?path=/story/themes--themes#nostromo), and [Nixie](https://edwardbryant.github.io/react-futuristic-retro-ui/?path=/story/themes--themes#nixie).

**Components**

| Component                            | What it is                                                             |
| ------------------------------------ | ---------------------------------------------------------------------- |
| `AlertBanner`                        | A full-width message with an icon, from success to urgent              |
| [`Background`](https://edwardbryant.github.io/react-futuristic-retro-ui/?path=/docs/components-background--docs) | A faint grid, dots, stars or 3D floor behind a section or page         |
| `Button`                             | A text button with an optional icon, hotkey label and loader           |
| [`Content`](https://edwardbryant.github.io/react-futuristic-retro-ui/?path=/docs/components-content--docs) | Styles plain HTML, such as headings, paragraphs and lists              |
| [`CrtScreen`](https://edwardbryant.github.io/react-futuristic-retro-ui/?path=/docs/components-crtscreen--docs) | A full-window CRT monitor with a frame and screen effects              |
| [`Dialog`](https://edwardbryant.github.io/react-futuristic-retro-ui/?path=/docs/components-dialog--docs) | A window over the page, for a question or a short form                 |
| [`DigitalReadout`](https://edwardbryant.github.io/react-futuristic-retro-ui/?path=/docs/components-digitalreadout--docs) | A number in a box, in the seven-segment digits of an old digital clock |
| `Divider`                            | A line between sections, with an optional label                        |
| [`FaderHorizontal`](https://edwardbryant.github.io/react-futuristic-retro-ui/?path=/docs/components-faderhorizontal--docs) | A slider that moves left and right, such as for panning sound          |
| [`FaderVertical`](https://edwardbryant.github.io/react-futuristic-retro-ui/?path=/docs/components-fadervertical--docs) | A slider that moves up and down, such as for volume                    |
| `IconButton`                         | A compact button that shows only an icon                               |
| `ImageBox`                           | A framed image with an optional caption and screen effects             |
| [`Knob`](https://edwardbryant.github.io/react-futuristic-retro-ui/?path=/docs/components-knob--docs) | A round dial that turns by scrolling or dragging, such as for gain     |
| `List`                               | A list with square bullets and an optional heading                     |
| [`Meter`](https://edwardbryant.github.io/react-futuristic-retro-ui/?path=/docs/components-meter--docs) | A reading such as fuel, with marks and warnings at set levels          |
| `Panel`                              | A bordered box with an optional header, actions and footer             |
| [`PanelSwitcher`](https://edwardbryant.github.io/react-futuristic-retro-ui/?path=/docs/components-panelswitcher--docs) | Shows one `Panel` at a time, with a sidebar or tabs to switch          |
| [`Planet`](https://edwardbryant.github.io/react-futuristic-retro-ui/?path=/docs/components-planet--docs) | A box with a spinning wireframe planet, for decoration                 |
| `ProgressBasic`                      | A progress bar in a single row, with a title and percentage            |
| `ProgressModules`                    | Progress as a grid of squares that fill in a scattered order           |
| `ProgressTravel`                     | Progress as a ship traveling between two planets                       |
| `PulsatingText`                      | Text that slowly pulses, for highly important messages                 |
| [`Radar`](https://edwardbryant.github.io/react-futuristic-retro-ui/?path=/docs/components-radar--docs) | A round radar screen with a sweeping line that lights up blips         |
| `Rating`                             | A score as a row of boxes, such as 6/10                                |
| `RatingGroup`                        | Stacks several `Rating`s so they line up                               |
| [`Scope`](https://edwardbryant.github.io/react-futuristic-retro-ui/?path=/docs/components-scope--docs) | A glowing oscilloscope trace, for decoration, data or live sound       |
| [`SingleSelect`](https://edwardbryant.github.io/react-futuristic-retro-ui/?path=/docs/components-singleselect--docs) | A field for choosing one option from a menu, to match `TextInput`      |
| `SlideSwitch`                        | An on/off switch with a sliding tab and an indicator light             |
| `SpecList`                           | A list of labels and their values, such as a ship's specifications     |
| [`Terminal`](https://edwardbryant.github.io/react-futuristic-retro-ui/?path=/docs/components-terminal--docs) | Output that appears line by line, with an optional command line        |
| [`Terrain`](https://edwardbryant.github.io/react-futuristic-retro-ui/?path=/docs/components-terrain--docs) | A box with an endless flight over wireframe hills, for decoration      |
| `TextInput`                          | A single-line text field with an optional title and error message      |
| [`Toast`](https://edwardbryant.github.io/react-futuristic-retro-ui/?path=/docs/components-toast--docs) | A short message with a blinking dot, which can close by itself         |
| [`ToastStack`](https://edwardbryant.github.io/react-futuristic-retro-ui/?path=/docs/components-toaststack--docs) | A corner of the window for toasts, with a limit on how many show       |
| [`Tooltip`](https://edwardbryant.github.io/react-futuristic-retro-ui/?path=/docs/components-tooltip--docs) | An info icon that opens a box of text when clicked                     |

**Icons**

* 11 pixel [icons](https://edwardbryant.github.io/react-futuristic-retro-ui/?path=/story/icons--icons) that match the size and color of the text around them.

**Hooks**

- [`useHotkey`](#hotkeys) runs a function when a key is pressed.
- [`useReducedMotion`](#building-your-own-components) says whether someone prefers less movement.
- [`useSound`](#building-your-own-components) plays the library's sounds from your own components.
- [`useToasts`](https://edwardbryant.github.io/react-futuristic-retro-ui/?path=/docs/components-toaststack--docs) keeps the list of toasts for a `ToastStack`.

**Sounds**

- [`SoundProvider`](#sounds) turns on sounds for the components inside it. Import it from
  `react-futuristic-retro-ui/sounds`.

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
  `progress`, `complete` or `line`. It follows the app's [`SoundProvider`](#sounds), and is silent without one. Pass `false` to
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

## Sounds

Sounds are optional and off by default. To turn them on, wrap your app in
`SoundProvider`, which is a separate import so other apps never load it:

```jsx
import { SoundProvider } from 'react-futuristic-retro-ui/sounds';

<SoundProvider volume={0.3} muted={false}>
  <App />
</SoundProvider>
```

Buttons, including `TextInput`'s clear button and the ones in `Toast`, then play a sound on hover (mouse only) and on
click, and so does `PanelSwitcher`'s list. `SingleSelect` clicks as its menu opens and when an option is chosen. `ProgressBasic`, `ProgressModules` and `ProgressTravel` play one as they progress, and
another when they're complete. `Terminal` plays one as each line appears, and the faders and `Knob` click
as they move. `Radar` pings each time it sweeps around. Browsers block audio until the user first clicks or presses a key, so earlier
sounds are silent. Each of the three progress components has its own built-in sound for when it's
complete, and `ProgressModules` has its own for progress too, but your own files replace them for all three.
Progress, fader, knob and radar sounds play 25% quieter than the `volume` you set, including your own files.

To use your own audio files, pass their URLs in `sounds`, as `click`, `hover`,
`slide`, `turn`, `ping`, `progress`, `complete` or `line`. Leave one out to keep the built-in sound, or set it to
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
