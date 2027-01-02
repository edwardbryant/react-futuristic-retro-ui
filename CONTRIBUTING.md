# Contributing

Thanks for your interest in improving the library. Bug reports, ideas and pull requests are all
welcome. This guide is for changing the library itself. To use it in your own project, see the
[README](README.md).

## Reporting bugs and suggesting ideas

[Open an issue](https://github.com/edwardbryant/react-futuristic-retro-ui/issues). For a bug,
include the component and props you used, what you expected, what happened instead, and your
browser. A screenshot helps with anything visual.

Before starting on a new component or a large change, open an issue first, so we can agree on
the approach before you put time into it. Small fixes can go straight to a pull request.

## Setting up

You need Node.js and npm. The project's own builds use Node 24.

```sh
git clone https://github.com/edwardbryant/react-futuristic-retro-ui.git
cd react-futuristic-retro-ui
npm ci
npx playwright install chromium
npm run storybook
```

Storybook opens at http://localhost:6006 and updates as you edit. The tests run in Chromium,
which is what the Playwright command installs.

## Scripts

| Command                      | What it does                                      |
| ---------------------------- | ------------------------------------------------- |
| `npm run storybook`          | Start Storybook on http://localhost:6006          |
| `npm run build`              | Build the library and its types into `dist/`      |
| `npm run build-storybook`    | Build a static Storybook into `storybook-static/` |
| `npm run test`               | Test every story, and the logic behind them       |
| `npm run lint`               | Run ESLint and Stylelint                          |
| `npm run lint:eslint`        | Run ESLint only                                   |
| `npm run lint:stylelint`     | Run Stylelint only                                |
| `npm run lint:fix`           | Auto-fix ESLint and Stylelint issues              |
| `npm run lint:eslint:fix`    | Auto-fix ESLint issues only                       |
| `npm run lint:stylelint:fix` | Auto-fix Stylelint issues only                    |

## Making changes

### Adding a component

Create `src/components/MyThing/` with `MyThing.jsx`, `MyThing.module.css`,
`MyThing.stories.jsx` and `index.js`, then export it from `src/index.js`.

### Adding a theme

1. In `src/styles/tokens.css`, add a color scale with the same steps as the others, then a
   `[data-fr-theme="mytheme"]` block that uses it. The comments give each step's role and
   contrast. Colors used for text need a contrast of 4.5 or more.
2. Add it to `.storybook/themes.js`, so it's in Storybook's theme menu and on the Themes page.
3. Describe it in `DESCRIPTIONS`, in `src/demos/Themes.stories.jsx`.

### Code style

- Use plain JavaScript (`.js` and `.jsx`), not TypeScript. The only exception is
  `scripts/types-test.tsx`, which tests the types.
- Write components as arrow functions, with a default export at the bottom of the file.
- Re-export each component by name from its `index.js`:
  `export { default as Button } from './Button';`
- Accept `className` and any other native attributes, and pass them to the component's element.
- Accept a `ref` as the second argument, and put it on the same element as the `id`. Then export the
  component as `export default /* @__PURE__ */ forwardRef(Button);`, as React 18 needs `forwardRef`.
  The comment lets apps leave out components they don't use. Don't set `displayName`, which stops
  that working.
- Document every prop with JSDoc, and add a matching entry to `argTypes` in the stories.
- Call visible text `title`, and text only for screen readers `accessibleLabel`. If a component needs
  one or the other, call `useNameWarning`, and end `accessibleLabel`'s description with "Needed if
  there's no `title`", which makes the types ask for it too.
- The build makes the TypeScript types from the JSDoc, so give every prop a type, and put `[]` around
  the optional ones. Say which attributes a component accepts in the same words as the others, such
  as "Also accepts all native `<div>` attributes". The build also checks the types against
  `scripts/types-test.tsx`. Add to it if a prop has an unusual type.
- If your change affects people using the library, update the README too, and add it to `Unreleased` in
  the [changelog](CHANGELOG.md).
- Add a new component to the list in `src/demos/WhatsIncluded.stories.jsx`.

### Styles

Class names start with the component's name. Parts and modifiers are in camelCase:

| Class                | Use                               |
| -------------------- | --------------------------------- |
| `.Panel`             | The component's outermost element |
| `.Panel__footer`     | A part of it                      |
| `.Panel--accent`     | A variant or state of it          |
| `.Rating__box--full` | A variant or state of a part      |

- Leave out the `fr-` prefix and the `fr` cascade layer. The build adds both.
- Class names are public, so renaming or removing one is a breaking change. Mention it in your
  pull request.
- Animation names are shared by the whole library, so give each `@keyframes` a unique name.
- Use the `--fr-theme-*` colors, so the component works in every theme, and the `--fr-space-*`
  sizes for spacing. They're all in `src/styles/tokens.css`, with notes on which colors are
  readable as text.
- Turn off or tone down movement for people who prefer reduced motion.

### Stories

Every story is also a test: it has to render without errors and pass the accessibility checks, in
every theme.
Add one for each new variant or state. Spread `args` over multiple lines, with a blank line
between stories.

To test what a component does, such as when it's clicked, add a `play` function to a story. If the
story is only useful as a test, hide it from Storybook with `tags: ['!dev', '!autodocs']`. Hide any
that click something with a sound too, as it would play each time someone opened the story.

The `title` in the stories file sets its group in Storybook, such as
`Components/Button`. Components go in `Components`, which Storybook sorts by name. The other
group is `Demos`.

Each story on a Docs page has a "Show code" button. If a story uses a demo component or
other story-only code, write the example yourself in `parameters.docs.source.code`, or hide
the button with `parameters.docs.canvas.sourceState: 'none'`.

### Other tests

Test logic that a story can't easily show, such as a hook or a calculation, in a `.test.js` or
`.test.jsx` file next to it. `src/helpers/renderForTest.js` puts a component on the page for these.

`src/movement.test.jsx` checks that everything that keeps moving stops for people who prefer reduced
motion. Add to it if your component moves by itself.

## Checking your changes

Run all four before you open a pull request. Each one catches problems the others miss:

```sh
npm run build
npm run lint
npm run build-storybook
npm run test
```

GitHub also runs them on every pull request, and on every push to `main`.

`npm run lint:fix` fixes many lint problems for you. For visual changes, also look at the
component in each theme, using the theme menu in Storybook's toolbar.

## Opening a pull request

- Keep each pull request to one topic, and make a separate commit for each logical change.
- Start commit messages with a verb, such as "Add footer to Panel".
- Say what changed and why, with before and after screenshots if it looks different.

By contributing, you agree that your work is released under the project's [MIT license](LICENSE).
If you add a font, icon, sound or other file made by someone else, include its license and say
where it came from.

## Releasing a new version

For maintainers. Publishing a release on GitHub also publishes that version to npm, with the
[Publish to npm](.github/workflows/publish.yml) workflow.

1. In `CHANGELOG.md`, move the `Unreleased` notes under the new version and today's date, and update the
   links at the bottom.
2. Run `npm version 1.2.3 --no-git-tag-version` with the new version, then commit and push to `main`.
3. When the checks pass, publish a GitHub release with a new tag, such as `v1.2.3`. The tag has to match the
   version in `package.json`.

The workflow lints, tests and builds once more before it publishes, and stops if anything fails. For a
temporary problem, such as npm being down, run it again from the Actions tab. For anything that needs a
fix, delete the release and its tag, fix it on `main`, and publish the release again.

npm only accepts it if the package's settings on npmjs.com list `publish.yml` as a trusted publisher that's
allowed to run `npm publish`. A new one expires unless it's used within 2 days.
