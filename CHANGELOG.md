# Changelog

What changed in each version of react-futuristic-retro-ui, newest first. The
[releases on GitHub](https://github.com/edwardbryant/react-futuristic-retro-ui/releases) have more
detail and examples.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/). Until version 1.0, a
new minor version, such as 0.7.0, can include changes that affect your app. Those are under
**Upgrading**.

## [Unreleased]

## [0.11.0] - 2027-01-01

### Added

- `Loader`, for a page or panel that's loading for an unknown time. It can be a row of blocks with a moving
  light, a grid of blinking squares or a bar of moving stripes, with or without a title.
- `Table`, for rows of data in columns. Columns can be sortable, and rows can open to show more about
  them. With no rows, it shows a message or your own component. `onSort` and `onExpandRow` run when people
  sort it, or open or close a row.
- `TimeSelect`, a field for choosing a time from a menu, like `SingleSelect`. It shows the time in
  digits like `DigitalReadout`'s, or as plain text with `variant="standard"`. Set the minutes between times,
  when they start and end, and any to leave out.
- Support for server components, such as pages in Next.js. The files are marked `'use client'`, so you don't
  need a wrapper of your own.

### Changed

- In `SingleSelect`, typing the same character twice goes to an option that starts with both, if there is one,
  such as 11. Typing right after choosing an option starts a new search.
- `Dialog` no longer has a line above its footer. Below it, a small line of text says that Escape closes it.
- Each `<section>` inside `Content` has space around it, and components in one are spaced like those
  directly inside `Content`.

## [0.10.0] - 2027-01-01

### Added

- `Toast`, a short message with a blinking dot, which can be clicked, and closed by hand or by a timer.
- `ToastStack`, which shows toasts in a corner of the window, and a `useToasts` hook to keep the list.
- `Radar`, a round radar screen with a sweeping line that lights up blips from your data.
  Inside a `SoundProvider`, it makes a `ping` each time it sweeps around.
- `Dialog`, a window over the page for a question or a short form.
- `PanelSwitcher`, which shows one `Panel` at a time, with a sidebar or tabs to switch between
  them.
- `SingleSelect`, a field for choosing one option from a menu, to match `TextInput`.
- `DigitalReadout`, which shows a number in a bordered box with seven-segment digits, like an old digital
  clock.
- `FaderHorizontal`, `FaderVertical` and `Knob` make a sound as they move, inside a `SoundProvider`. In the
  provider's `sounds`, it's `slide` for the faders and `turn` for `Knob`. Set `sound` to `false` on one to
  turn it off.

### Changed

- The progress bars have new sounds for when they're complete: two clacks of a relay for `ProgressBasic`, an
  airlock for `ProgressModules` and a motor stopping for `ProgressTravel`.
- The focus ring is closer to `Button`, `IconButton`, `SlideSwitch` and the faders.

### Fixed

- Pressing Escape to close a `Tooltip` no longer closes a dialog around it too.

## [0.9.0] - 2026-12-31

### Added

- `SlideSwitch`, an on/off switch with a sliding tab and an indicator light.
- `Content`, which styles plain HTML such as headings, paragraphs and lists to match the library,
  including HTML from Markdown.
- `--fr-font-readable` variable, the plain font that `Content` can use for long text.
- `useSound` and `useReducedMotion` hooks, for building your own components.
- `titleWidth` prop for `Meter` and `ProgressBasic`, to line up the bars in a stack.

### Changed

- `title` is now always visible text, and `accessibleLabel` is always text only for screen readers. See
  **Upgrading** for what to rename.
- Controls and readings with neither a `title` nor an `accessibleLabel` show a warning in the console
  during development, and most are an error in TypeScript.

### Fixed

- `FaderHorizontal`, `FaderVertical` and `Knob` go back to their `defaultValue` when their form is reset.
- TypeScript no longer rejects an `onCommand`, `onClose` or other handler that returns a value.

### Upgrading

- Rename `label` to `title` on `FaderHorizontal`, `FaderVertical`, `Knob`, `Meter`, `ProgressBasic`,
  `ProgressModules`, `Rating` and `TextInput`. `title` was a native tooltip on these before.
- Rename `label` to `accessibleLabel` on `IconButton`, `Planet`, `Scope`, `Terminal`, `Terrain` and
  `Tooltip`. Rename `Terminal`'s `commandLabel` to `accessibleCommandLabel`.
- Leave `label` as it is inside `SpecList`'s `items`, `Scope`'s `thresholds` and `Terrain`'s `reading`.
- `Meter`, `ProgressBasic`, `ProgressModules` and `Rating` no longer have a default title, such as
  "Progress". Give each one a `title` or an `accessibleLabel`.
- In TypeScript, an `interface` can't extend the props of a component that needs a name, such as
  `MeterProps`. Use `type MyProps = MeterProps & { … }` instead.

## [0.8.0] - 2026-12-30

### Added

- `FaderVertical` and `FaderHorizontal`, sliders like the ones on a mixing desk.
- `Knob`, a round dial that turns by scrolling, dragging or the arrow keys.
- `Planet`, a bordered box with a spinning wireframe planet.
- `Terrain`, a bordered box with an endless flight over wireframe hills.
- `border`, `grayscale` and `flicker` props for `Scope`.

### Changed

- `Scope` is in a dark box with a border, and its title is inside the upper-left corner with no line
  under it.

### Upgrading

- `Scope` is up to 4 pixels taller with its new border. To remove the border and the dark background, set
  `border={false}`.

## [0.7.0] - 2026-12-29

### Added

- `Meter`, which shows a reading such as fuel or temperature, with marks and warnings at set levels.
- `Tooltip`, an info icon that opens a box of text, joined to it by a line.
- TypeScript types, with a description of every prop.

### Changed

- `ProgressBasic` has a chevron before its label and brackets around its value, and lines up with
  `Meter` in a stack.
- The values in `ProgressBasic` and `ProgressModules` are brighter.
- `AlertBanner` titles are larger.

### Fixed

- `ProgressTravel` hides waypoint names that would overlap a planet's name or each other.

### Upgrading

- `ProgressBasic` is 36 pixels tall instead of about 14, so a stack of them takes up more room.
- If you wrote your own type declarations for this library, delete them. TypeScript may also show new
  errors where a prop was wrong before.
- With its larger title, an `AlertBanner` message may move below the title a little sooner on narrow
  screens.

## [0.6.0] - 2026-12-28

### Added

- `Terminal`, which shows output line by line and can take commands.
- `label`, `instructions` and `error` props for `TextInput`.
- `href` for `Button` and `IconButton`, which makes them links.
- `ref` support for every component and icon in React 18, as well as React 19.
- A `line` sound in `SoundProvider`, which `Terminal` plays.

### Fixed

- Dim text in `List`, `SpecList`, `Rating`, `Divider` and the progress components is no longer blurred
  by the glow of a `CrtScreen` around it.
- The headings of `List`, `SpecList` and `Scope` have enough contrast in the `nostromo` and `nixie`
  themes.

### Upgrading

- In React 19, a `ref` on `ImageBox` gives you the box, not the `<img>` inside it.
- The `<input>` in `TextInput` has a new element around it. Change custom CSS such as
  `.fr-TextInput > input` to `.fr-TextInput input`.

## [0.5.0] - 2026-12-28

### Added

- `AlertBanner`, for telling people that something happened.
- `PulsatingText`, for highly important text.
- `List`, for bulleted lists.
- A `caption` prop for `ImageBox`.
- `CheckIcon`, `InfoIcon` and `WarningIcon`.

### Changed

- The brackets on the `bracket` `IconButton` are thinner and slightly taller.

## [0.4.0] - 2026-12-27

### Added

- `Scope`, an oscilloscope for live data and sound.
- `Background`, for themed patterns behind a section or page.
- `SpecList`, for label and value pairs.
- An `icon` prop for `Button`.
- `background` and `backgroundShade` props for `Panel`.

### Changed

- The text in large `Button` and `TextInput` components is bigger, which makes them about 3 pixels
  taller.

## [0.3.0] - 2026-12-27

### Added

- `ImageBox`, a themed frame for images with retro monitor effects.

### Changed

- `Button` and `IconButton` show a bright ring in the theme's color when focused with the keyboard.
- The focus color of `TextInput` is slightly brighter, to match.

## [0.2.0] - 2026-12-27

### Added

- `frameContent`, `scroll` and `padded` props for `CrtScreen`.
- `--fr-crt-frame-width` and `--fr-crt-frame-gap`, for sizing and positioning content on the frame of a
  `CrtScreen`.

### Upgrading

- Those two CSS variables replace `--frame-width` and `--frame-gap`, which weren't documented.

## [0.1.0] - 2026-12-27

The first release.

### Added

- Controls: `Button`, `IconButton` and `TextInput`.
- Layout: `Panel`, `Divider` and `CrtScreen`.
- Progress and scores: `ProgressBasic`, `ProgressModules`, `ProgressTravel`, `Rating` and `RatingGroup`.
- Eight icons.
- Five themes: `steel`, `amber`, `matrix`, `nostromo` and `nixie`.
- Optional sounds, with `SoundProvider`.
- The `useHotkey` hook.

[Unreleased]: https://github.com/edwardbryant/react-futuristic-retro-ui/compare/v0.11.0...HEAD
[0.11.0]: https://github.com/edwardbryant/react-futuristic-retro-ui/compare/v0.10.0...v0.11.0
[0.10.0]: https://github.com/edwardbryant/react-futuristic-retro-ui/compare/v0.9.0...v0.10.0
[0.9.0]: https://github.com/edwardbryant/react-futuristic-retro-ui/compare/v0.8.0...v0.9.0
[0.8.0]: https://github.com/edwardbryant/react-futuristic-retro-ui/compare/v0.7.0...v0.8.0
[0.7.0]: https://github.com/edwardbryant/react-futuristic-retro-ui/compare/v0.6.0...v0.7.0
[0.6.0]: https://github.com/edwardbryant/react-futuristic-retro-ui/compare/v0.5.0...v0.6.0
[0.5.0]: https://github.com/edwardbryant/react-futuristic-retro-ui/compare/v0.4.0...v0.5.0
[0.4.0]: https://github.com/edwardbryant/react-futuristic-retro-ui/compare/v0.3.0...v0.4.0
[0.3.0]: https://github.com/edwardbryant/react-futuristic-retro-ui/compare/v0.2.0...v0.3.0
[0.2.0]: https://github.com/edwardbryant/react-futuristic-retro-ui/compare/v0.1.0...v0.2.0
[0.1.0]: https://github.com/edwardbryant/react-futuristic-retro-ui/releases/tag/v0.1.0
