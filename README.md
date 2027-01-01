# react-futuristic-retro-ui

[![npm version](https://img.shields.io/npm/v/react-futuristic-retro-ui?color=ffb000)](https://www.npmjs.com/package/react-futuristic-retro-ui)
[![Checks](https://github.com/edwardbryant/react-futuristic-retro-ui/actions/workflows/checks.yml/badge.svg?branch=main)](https://github.com/edwardbryant/react-futuristic-retro-ui/actions/workflows/checks.yml)
[![Types included](https://img.shields.io/npm/types/react-futuristic-retro-ui?color=ffb000)](https://www.npmjs.com/package/react-futuristic-retro-ui)
[![License: MIT](https://img.shields.io/npm/l/react-futuristic-retro-ui?color=ffb000)](LICENSE)

## Intro

**react-futuristic-retro-ui** is a React component library that brings the glowing screens and chunky controls of retro sci-fi computers to modern web apps. It includes an expanding list of components as well as full-page monitor effects and sounds. Every component strives to be accessible and is documented in Storybook with live examples.

See [the live Storybook](https://edwardbryant.github.io/react-futuristic-retro-ui/). Remember to try the `theme` and `sound` controls near the top of the page.

[![A spaceship control screen in the amber theme, built with the library: a journey tracker, panels, progress bars and buttons on a glowing CRT monitor](docs/screenshot.jpg)](https://edwardbryant.github.io/react-futuristic-retro-ui/?path=/story/demos-spaceship--spaceship&globals=theme:amber)

## What's included

**Components**

| Component                            | What it is                                                             |
| ------------------------------------ | ---------------------------------------------------------------------- |
| `AlertBanner`                        | A full-width message with an icon, from success to urgent              |
| [`Background`](#backgrounds)         | A faint grid, dots, stars or 3D floor behind a section or page         |
| `Button`                             | A text button with an optional icon, hotkey label and loader           |
| [`Content`](#text)                   | Styles plain HTML, such as headings, paragraphs and lists              |
| [`CrtScreen`](#crt-screen)           | A full-window CRT monitor with a frame and screen effects              |
| [`Dialog`](#dialog)                  | A window over the page, for a question or a short form                 |
| [`DigitalReadout`](#digital-readout) | A number in a box, in the seven-segment digits of an old digital clock |
| `Divider`                            | A line between sections, with an optional label                        |
| [`FaderHorizontal`](#faders)         | A slider that moves left and right, such as for panning sound          |
| [`FaderVertical`](#faders)           | A slider that moves up and down, such as for volume                    |
| `IconButton`                         | A compact button that shows only an icon                               |
| `ImageBox`                           | A framed image with an optional caption and screen effects             |
| [`Knob`](#knob)                      | A round dial that turns by scrolling or dragging, such as for gain     |
| `List`                               | A list with square bullets and an optional heading                     |
| [`Meter`](#meter)                    | A reading such as fuel, with marks and warnings at set levels          |
| `Panel`                              | A bordered box with an optional header, actions and footer             |
| [`PanelSwitcher`](#panel-switcher)   | Shows one `Panel` at a time, with a sidebar or tabs to switch          |
| [`Planet`](#planet)                  | A box with a spinning wireframe planet, for decoration                 |
| `ProgressBasic`                      | A progress bar in a single row, with a title and percentage            |
| `ProgressModules`                    | Progress as a grid of squares that fill in a scattered order           |
| `ProgressTravel`                     | Progress as a ship traveling between two planets                       |
| `PulsatingText`                      | Text that slowly pulses, for highly important messages                 |
| [`Radar`](#radar)                    | A round radar screen with a sweeping line that lights up blips         |
| `Rating`                             | A score as a row of boxes, such as 6/10                                |
| `RatingGroup`                        | Stacks several `Rating`s so they line up                               |
| [`Scope`](#scope)                    | A glowing oscilloscope trace, for decoration, data or live sound       |
| [`SingleSelect`](#single-select)     | A field for choosing one option from a menu, to match `TextInput`      |
| `SlideSwitch`                        | An on/off switch with a sliding tab and an indicator light             |
| `SpecList`                           | A list of labels and their values, such as a ship's specifications     |
| [`Terminal`](#terminal)              | Output that appears line by line, with an optional command line        |
| [`Terrain`](#terrain)                | A box with an endless flight over wireframe hills, for decoration      |
| `TextInput`                          | A single-line text field with an optional title and error message      |
| [`Toast`](#toast)                    | A short message with a blinking dot, which can close by itself         |
| [`ToastStack`](#toast)               | A corner of the window for toasts, with a limit on how many show       |
| [`Tooltip`](#tooltip)                | An info icon that opens a box of text when clicked                     |

**Icons**

`AddIcon`, `CheckIcon`, `ChevronDownIcon`, `ChevronLeftIcon`, `ChevronRightIcon`,
`ChevronUpIcon`, `CloseIcon`, `InfoIcon`, `SoundOffIcon`, `SoundOnIcon` and `WarningIcon`. See
[Icons](#icons) for how to use them.

**Hooks**

- [`useHotkey`](#hotkeys) runs a function when a key is pressed.
- [`useReducedMotion`](#building-your-own-components) says whether someone prefers less movement.
- [`useSound`](#building-your-own-components) plays the library's sounds from your own components.
- [`useToasts`](#toast) keeps the list of toasts for a `ToastStack`.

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
[`CrtScreen`](#crt-screen).

Import only the components you need. Bundlers that remove unused code, such as Vite, leave the rest
out of your app's production build. The stylesheet is a single file, so it always includes every
component's styles.

Types for TypeScript are included. Each component's props have a type too, such as `ButtonProps`.

Every component and its props are in the
[Storybook](https://edwardbryant.github.io/react-futuristic-retro-ui/).

## Themes

Steel is the default. To use another theme, set `data-fr-theme` on `<html>`, or
on any element to theme just that part of the page:

```html
<html data-fr-theme="amber">
```

Available themes: `steel`, `amber`, `matrix`, `nostromo`, `nixie`. Click the image to see them
in the live Storybook:

[![The same panel of colors, progress bars and buttons in each of the five themes: gray-blue steel, yellow amber, green matrix, cyan nostromo and orange nixie](docs/themes.png)](https://edwardbryant.github.io/react-futuristic-retro-ui/?path=/story/themes-all-themes--all-themes)

Every component follows the theme, except `CrtScreen`'s frame, which looks the same in all of
them.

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

Each color has a role:

| Variable           | Used for                                         |
| ------------------ | ------------------------------------------------ |
| `--fr-theme-100`   | Brightest highlights, focused or active text     |
| `--fr-theme-200`   | Headings, hover text, glows                      |
| `--fr-theme-300`   | Main text, borders, fills                        |
| `--fr-theme-400`   | Secondary text, quieter borders                  |
| `--fr-theme-500`   | Dividers and inactive parts (too dark for text)  |
| `--fr-theme-600`   | Panel and button backgrounds (too dark for text) |
| `--fr-theme-black` | Page background                                  |

For a see-through color, use `rgb(from var(--fr-theme-300) r g b / 25%)`.

To use a color in JavaScript, such as for a canvas or chart, read it from an element inside the
themed part of the page. Read it again if the theme changes:

```js
const color = getComputedStyle(element).getPropertyValue('--fr-theme-300').trim();
```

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

## Text

Text in a `Panel` or `CrtScreen` already has the library's font and color. To style headings, links,
lists and other plain HTML too, or text that's somewhere else, put it in `Content`:

```jsx
<Content>
  <h2>Mission log</h2>
  <p>We lost contact with <strong>Kepler Dock</strong>. See the <a href="/log">full log</a>.</p>
</Content>
```

For long text, `font="readable"` uses a plain font that's easier to read. Headings keep the display
font. To use a font of your own, set `--fr-font-readable`.

It works with HTML from Markdown or a CMS as well. Only use HTML that you trust, or clean it first, as it
can run scripts:

```jsx
<Content font="readable" dangerouslySetInnerHTML={{ __html: html }} />
```

Components inside it keep their own look, and any style of your own beats it. Paragraphs and lists are at
most 75 characters wide, so lines stay easy to read. To change that, set `max-width` on them.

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

To put a title bar or buttons on the frame, pass them as `frameContent` and position them
yourself. `CrtScreen` sets two variables to help, which follow the frame as it narrows:
`--fr-crt-frame-width`, and `--fr-crt-frame-gap` for the dark gap between the frame and the
screen:

```jsx
<CrtScreen outerFrameWidth={60} frameContent={<header className="title-bar">Bridge</header>}>
  <App />
</CrtScreen>
```

```css
.title-bar {
  position: absolute;
  top: calc(var(--fr-crt-frame-width) * 0.2);
  left: var(--fr-crt-frame-width);
  right: var(--fr-crt-frame-width);
  height: calc(var(--fr-crt-frame-width) * 0.6);
}
```

The screen has padding, and scrolls when its content is too tall. For a layout that reaches the
screen's edges and scrolls its own parts, set `padded={false}` and `scroll={false}`, and give the
layout `height: 100%`.

Each effect has its own prop. `scanlines`, `flicker`, `vignette`, `glare` and
`blur` are on by default, and `sweep` is off. The moving effects stop for people who prefer
reduced motion.

## Backgrounds

`Background` draws a faint pattern behind its content: `grid` (the default), `dots`,
`stars` or `3d-grid`, a floor along the bottom that stretches away to a horizon.
Use it for a section, or for the whole page with `fullPage`:

```jsx
import { Background } from 'react-futuristic-retro-ui';

<Background variant="stars" fullPage>
  <App />
</Background>
```

The pattern is see-through, so it goes on top of any background color you set. To make it
fainter or brighter, set `shade` to one of the theme's colors, from `600` (the darkest) to `100`
(the brightest). The default is `500`.

`Panel` has its own `background` prop, which takes the same patterns and draws them behind the
panel's body, but not its header or footer:

```jsx
<Panel title="Scanner" background="grid" backgroundShade={400}>…</Panel>
```

Inside a `CrtScreen`, turn off the screen's own padding so the pattern reaches its edges, and
use `minHeight` instead of `fullPage`:

```jsx
<CrtScreen padded={false}>
  <Background variant="grid" style={{ minHeight: '100%', padding: 24 }}>
    <App />
  </Background>
</CrtScreen>
```

## Panel switcher

`PanelSwitcher` shows one `Panel` at a time, with a sidebar or a row of tabs that lists them all. Put the
`Panel`s directly inside it, and each one's `title` becomes its name in the list.

```jsx
import { Panel, PanelSwitcher } from 'react-futuristic-retro-ui';

<PanelSwitcher title="Systems" defaultSelected="navigation">
  <Panel id="life-support" title="Life support">…</Panel>
  <Panel id="navigation" title="Navigation">…</Panel>
</PanelSwitcher>
```

- `variant="tabs"` lists them in a single row above the panel instead, with a line from the chosen tab to
  the panel. The row scrolls if it's too long. To stop the pulse along the line, set `pulse={false}`.
- It starts with the first panel. To choose another, give the panels an `id` and set `defaultSelected`.
- To change the panel from elsewhere, such as a button, keep track of it yourself with `selected` and
  `onChange`, which gets the chosen panel's `id`.
- `sidebarWidth` is `200` pixels unless you change it. In a narrow space, the sidebar goes above the panel.

Hidden panels stay loaded, so nothing typed in them is lost. The up and down arrow keys, or left
and right for tabs, move between panels, and so do Home and End.

## Meter

`Meter` shows a reading that goes up and down, such as fuel or temperature. For a task that finishes,
use `ProgressBasic` instead.

```jsx
import { Meter } from 'react-futuristic-retro-ui';

<Meter
  title="Oxygen"
  value={18}
  unit="%"
  thresholds={[
    { value: 25, warn: 'below' },
    { value: 10, warn: 'below', type: 'urgent' },
  ]}
/>
```

- `thresholds` marks each value on the bar. With `warn: 'below'` (or `'above'`), the meter gets
  brighter and shows a warning icon while the value is past it. `type: 'urgent'` adds a striped frame
  and a pulsing title. A plain number, such as `50`, only adds a mark.
- `min` and `max` set the scale, which is from `0` to `100` unless you change it.
- `unit` is shown right after the value. Start it with a space to leave a gap, such as `" kPa"`.
- `titleWidth` lines up the bars in a stack. Set the same width on each one, such as `150`, with room for
  the longest title. `ProgressBasic` has it too.

Screen readers can read the value and its level, but don't announce when it changes. If people need to
act right away, show an `AlertBanner` too.

## Dialog

`Dialog` is a window over the page, for a question or a short form. It looks like a `Panel`, and nothing
behind it can be used until it's closed.

```jsx
import { useState } from 'react';
import { Button, Dialog } from 'react-futuristic-retro-ui';

const Cargo = () => {
  const [isOpen, setIsOpen] = useState(false);
  const close = () => setIsOpen(false);

  return (
    <>
      <Button onClick={() => setIsOpen(true)}>Jettison cargo</Button>
      <Dialog
        open={isOpen}
        onClose={close}
        title="Jettison the cargo?"
        footer={<Button autoFocus onClick={close}>Keep it</Button>}
      >
        <p>All 40 containers will be lost.</p>
      </Dialog>
    </>
  );
};
```

- `onClose` runs when people press the close button or Escape. Clicking outside doesn't close it, so a
  stray click can't lose what they've typed. Without `onClose`, they have to use a button you provide.
- `autoFocus` picks the field or button to start on. For a risky question, use the safe answer.
- `variant` is `default` or `accent`, which look the same as `Panel`'s.
- Whatever is in the `footer` is on the right. Set `footerAlign="left"` to move it.
- The content is removed when it closes, so a form in it starts fresh each time.

Your [hotkeys](#hotkeys) keep working behind it, so turn off any that shouldn't with `enabled: !isOpen`.

## Toast

`Toast` is a short message that something happened, with a blinking dot. Your app shows it, and removes it
in `onClose`:

```jsx
import { useState } from 'react';
import { Toast } from 'react-futuristic-retro-ui';

const Inbox = ({ openMessage }) => {
  const [isShown, setIsShown] = useState(true);

  return isShown && (
    <Toast onClick={openMessage} onClose={() => setIsShown(false)}>1 new message</Toast>
  );
};
```

- `onClick` makes the message a button, which inverts when the mouse is over it. It doesn't close the toast, so do that in it too if you want to.
- `duration` closes it by itself after that many milliseconds, such as `duration={5000}`. A small timer
  replaces the close button, and shows how long is left. Time stops while the mouse or keyboard focus is on
  it, or the browser tab is hidden.
- `variant` is `default`, or `accent` for diagonal stripes that stand out more.
- `active={false}` makes the dot dim and steady. It doesn't blink for people who prefer reduced motion either.

It appears wherever you put it. To show toasts in a corner of the window, use `ToastStack`, with `useToasts`
to keep the list:

```jsx
import { Button, ToastStack, useToasts } from 'react-futuristic-retro-ui';

const App = () => {
  const { toasts, addToast, removeToast } = useToasts();
  const save = () => addToast('Course saved', { duration: 5000 });

  return (
    <>
      <Button onClick={save}>Save course</Button>
      <ToastStack toasts={toasts} onClose={removeToast} />
    </>
  );
};
```

- `addToast` takes the message and any of `Toast`'s props, and returns an `id` you can give to `removeToast`.
- `position` is `top-right`, `top-left`, `bottom-right` or `bottom-left`.
- `limit` is how many show at once, which is 3 unless you change it. Newer ones wait for room, and their time
  doesn't start until they're shown.
- Leave the stack on the page while it's empty, as screen readers only announce what's added to something
  already there.
- To keep it inside something else, such as a `CrtScreen`, put both in an element with `position: relative`,
  and set `style={{ position: 'absolute' }}` on the stack.

To keep the list yourself, leave out `useToasts`, and pass `toasts` as an array like
`[{ id: 1, message: 'Course saved', duration: 5000 }]`. An open `Dialog` covers the toasts.

Some people need longer to read, so don't use `duration` for anything they can't find again later.

## Digital readout

`DigitalReadout` shows a number in a bordered box, with digits made of seven segments like an old digital
clock.

```jsx
import { DigitalReadout } from 'react-futuristic-retro-ui';

<DigitalReadout title="Altitude" value={1984} digits={6} />
<DigitalReadout title="Ship time" value="12:45" size="large" />
```

- `digits` is the fewest digits to have room for. Set it to the longest number you expect, so the box stays
  the same size. A minus sign takes up one, but dots and colons don't.
- `leadingZeros` fills the empty digits with zeros, such as `001984`.
- `value` can also be text, such as `"3.50"` or `"12:45"`. It can have digits, spaces and `-`, `.`, `,` or
  `:`. Anything else is left blank.
- `size` is `small`, `medium` or `large`. `small` is as tall as a medium `Button`.

Screen readers can read the number, but don't announce when it changes.

## Scope

`Scope` draws a glowing trace, like an oscilloscope. On its own it moves like a voice, for
decoration, but it can also show real data:

```jsx
import { Scope } from 'react-futuristic-retro-ui';

<Scope />
<Scope level={0.6} accessibleLabel="Engine load: 60%" />
<Scope values={[96, 97, 95, 98]} min={0} max={100} accessibleLabel="Oxygen: 98%" />
<Scope analyser={analyserNode} accessibleLabel="Microphone" />
```

- `level` sets the height of the voice, from `0` (flat) to `1`.
- `values` draws your own numbers as a line. Pass a new array to update it.
- `thresholds` adds dashed lines, such as `[30, 70]`. Without `values`, the scale is from `-1` (the
  bottom) to `1` (the top). Use `{ value: 80, warn: 'above' }` (or `'below'`) to brighten the trace
  while the latest value, or the `level`, is past that line. Add a `label`, such as
  `{ value: 80, label: 'Max' }`, to show what a line means.
- `grid` adds faint measuring lines that split the scale into quarters.
- `grayscale` shows everything inside the box in gray, while the border keeps the theme color.
- `flicker` adds a brightness flicker, like an old monitor.
- `analyser` draws live sound from a Web Audio
  [`AnalyserNode`](https://developer.mozilla.org/en-US/docs/Web/API/AnalyserNode). Your app sets up
  the audio, and asks for permission if it uses the microphone.

Add a `title` to show a heading in the upper-left corner. It's in a bordered box, unless you set
`border={false}`. Screen readers skip the trace unless it has a `title` or an `accessibleLabel`, which can
say more, such as the latest reading. The made-up voice holds still for people who prefer reduced
motion, but `values` and `analyser` still update.

## Faders

`FaderVertical` and `FaderHorizontal` are sliders, like the ones on a mixing desk. People can drag
them, click the track or use the arrow keys:

```jsx
import { FaderHorizontal, FaderVertical } from 'react-futuristic-retro-ui';

<FaderVertical title="Volume" defaultValue={72} unit="%" />
<FaderHorizontal
  title="Crossfade"
  value={mix}
  onChange={(event) => setMix(event.target.valueAsNumber)}
/>
```

- `min` and `max` set the scale, which is from `0` to `100` unless you change it. `step` is the smallest
  change, which is `1` by default.
- `unit` is shown right after the value. For anything else, `formatValue` returns the text to show, such
  as `(value) => (value === 0 ? 'Off' : `${value} dB`)`.
- `FaderVertical`'s track is 130 pixels long unless you set a height. `FaderHorizontal` fills the width
  it's given.

They're `<input type="range">` elements underneath, so they also accept attributes such as `name` and
`disabled`, and work in forms.

## Knob

`Knob` is a round dial, like the volume knob on an amplifier. People can scroll over it, drag it up or
down, or use the arrow keys:

```jsx
import { Knob } from 'react-futuristic-retro-ui';

<Knob title="Drive" defaultValue={62} unit="%" />
<Knob title="Gain" min={-60} max={6} value={gain} onChange={(event) => setGain(event.target.valueAsNumber)} />
```

It takes the same `min`, `max`, `step`, `unit` and `formatValue` as the [faders](#faders), and a `size`
of `small`, `medium` or `large`. The page doesn't scroll while someone turns the knob that way. If
people might do that by mistake, set `scroll={false}`.

## Single select

`SingleSelect` is a field that opens a menu of options. It matches `TextInput`, with the same sizes, `title`,
`instructions` and `error`.

```jsx
import { SingleSelect } from 'react-futuristic-retro-ui';

<SingleSelect
  title="Airlock"
  options={[
    { value: 'cargo', label: 'Cargo airlock' },
    { value: 'medical', label: 'Medical airlock', disabled: true },
  ]}
  onChange={(event) => setAirlock(event.target.value)}
/>
```

- `options` can also be a list of text, such as `['Earth', 'Mars']`, if the values are the same as the labels.
- `defaultValue` is the option it starts with. To keep track of the value yourself, use `value` and `onChange`.
- In a form, give it a `name`. `required` stops the form being sent until an option is chosen.

The arrow keys, Home and End move through the menu, and typing the start of an option goes to it. Enter,
Space or Tab chooses it, and Escape closes the menu.

## Terrain

`Terrain` is a bordered box with an endless flight over wireframe hills:

```jsx
import { Terrain } from 'react-futuristic-retro-ui';

<Terrain />
<Terrain speed={2} hills={0.8} style={{ height: 300 }} />
```

- `speed` is `1` by default. `2` is twice as fast, and `0` holds still. It eases to a new speed when you
  change it.
- `hills` sets their height, from `0` (flat) to `1`.
- `stars` adds a starry sky behind the hills.
- `crosshair` adds a targeting mark in the center.
- `rangeFinder` adds a scale of short lines down the right side, like a cockpit display.
- `reading` points to a value on that scale, from `0` (the bottom) to `1` (the top). To show text beside
  it, use `{ value: 0.62, label: '1,240 m' }`.
- `grayscale` shows everything inside the box in gray, while the border keeps the theme color.
- `flicker` adds a brightness flicker, like an old monitor.

Add a `title` to show a heading in the upper-left corner. Screen readers skip the terrain unless it
has a `title` or an `accessibleLabel`. It fills the width it's given, and is 200 pixels tall unless you
set a height. To remove the border, set `border={false}`. It holds still for
people who prefer reduced motion.

## Planet

`Planet` is a bordered box with a spinning wireframe planet:

```jsx
import { Planet } from 'react-futuristic-retro-ui';

<Planet />
<Planet title="Destination" stars scale={0.5} speed={2} />
```

- `speed` is `1` by default, which takes 16 seconds to turn once. `0` holds still, and a negative speed
  spins the other way. It eases to a new speed when you change it.
- `scale` compares the planet to the box. `1` reaches the edges, and more goes past them.
- `stars` adds stars behind it.
- `crosshair` adds a targeting mark in the center.
- `grayscale` shows everything inside the box in gray, while the border keeps the theme color.
- `flicker` adds a brightness flicker, like an old monitor.

`title`, `accessibleLabel` and `border`, its height, and how it treats reduced motion are the same as for
[`Terrain`](#terrain).

## Radar

`Radar` is a round radar screen in a patterned border. A line sweeps around it, and lights up each blip as it
passes:

```jsx
import { Radar } from 'react-futuristic-retro-ui';

<Radar
  title="Sector 7"
  accessibleLabel="Radar: 2 ships nearby"
  blips={[
    { angle: 40, distance: 0.7, label: 'Sulaco' },
    { angle: 250, distance: 0.85 },
  ]}
/>
```

- `angle` is in degrees clockwise from the top, and `distance` is from `0` (the center) to `1` (the edge).
- To move the blips, pass new ones. The sweep carries on as they change.
- `width` sets how wide and tall it is, which is `240` pixels unless you change it.
- `speed` is `1` by default, which takes 4 seconds to sweep around once. `0` holds still, and a negative
  speed goes the other way.
- Inside a [`SoundProvider`](#sounds), it pings each time it sweeps around. Set `sound={false}` to stop that.

Screen readers can't see the blips or their labels, so say what it has found in the `accessibleLabel`.

`flicker` adds a brightness flicker, and `grayscale` shows everything inside the border in gray. For people
who prefer reduced motion, the line holds still and every blip stays lit.

## Links

To make a `Button` or `IconButton` go to another page, give it an `href`. It looks the same, but is a
real link, so people can open it in a new tab or copy its address:

```jsx
<Button href="/crew">View crew</Button>
<IconButton href="https://example.com" target="_blank" accessibleLabel="Help"><InfoIcon /></IconButton>
```

## Terminal

`Terminal` shows output one line at a time, and plays a [sound](#sounds) for each. Add to the end of
`lines` to show more. For a command line, pass `onCommand`, and add the command and your app's
response to `lines`:

```jsx
import { useState } from 'react';
import { Terminal } from 'react-futuristic-retro-ui';

const ShipComputer = () => {
  const [lines, setLines] = useState(['Welcome aboard.', 'All systems are stable.']);

  const handleCommand = (command) => {
    setLines([
      ...lines,
      { type: 'command', text: command },
      { type: 'response', text: `Unknown command: ${command}` },
    ]);
  };

  return <Terminal lines={lines} onCommand={handleCommand} style={{ height: 240 }} />;
};
```

- A plain string is typed out after a `>`, a character at a time.
- `response` lines are dimmer, and each appears whole.
- `command` lines appear right away, as the user has already typed them.

In the command line, the up and down arrow keys bring back earlier commands. Clicking
anywhere in the terminal puts the cursor there.

To keep only the latest lines of a long log, give each line a unique `id`. Without them, removing old
lines makes `Terminal` show the rest again:

```jsx
setLines((current) => [...current, { id: nextId, text }].slice(-200));
```

It grows to fit its lines unless you set a height, as here. Then it scrolls to follow the newest one.
`lineDelay` and `typeDelay` set the speed in milliseconds, and `instant` shows everything at once.
For people who prefer reduced motion, lines still appear one at a time, but aren't typed out.

## Tooltip

`Tooltip` is an info icon that explains something in a box, joined to it by a line. Put it next to the
text it explains:

```jsx
import { Tooltip } from 'react-futuristic-retro-ui';

<p>
  Oxygen: 82%{' '}
  <Tooltip accessibleLabel="About oxygen">The share of breathable air left in the tanks.</Tooltip>
</p>
```

- Clicking or tapping the icon opens and closes it, so it works the same on phones. It also closes with
  Escape, or when people click or tab elsewhere.
- `placement` is the corner of the icon that the box opens at: `top-left`, `top-right`, `bottom-left` or
  `bottom-right`. If there's no room there, it uses another corner.
- A bright pulse runs along the line while the box is open. Set `pulse` to `false` to turn it off. It's
  always off for people who prefer reduced motion.
- `accessibleLabel` names the icon for screen readers, which then read the text in the box.

## Icons

Icons match the size and color of the text around them, and accept any `<svg>` attribute:

```jsx
import { CloseIcon, SoundOffIcon } from 'react-futuristic-retro-ui';

<CloseIcon />
<SoundOffIcon width={32} height={32} aria-label="Muted" />
```

Screen readers skip an icon unless it has an `aria-label`.

To put an icon before a button's text, pass it as `icon`:

```jsx
<Button icon={<AddIcon />}>Add crew</Button>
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
