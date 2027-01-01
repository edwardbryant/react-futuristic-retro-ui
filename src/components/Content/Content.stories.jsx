import { expect } from 'storybook/test';
import { Button } from '../Button';
import { CrtScreen } from '../CrtScreen';
import { List } from '../List';
import { Meter } from '../Meter';
import { Panel } from '../Panel';
import Content from './Content';

/* The text at the top of the Docs page, in place of the component's own comment */
const DESCRIPTION = `
Text in a \`Panel\` or \`CrtScreen\` already has the library's font and color. To style headings, links,
lists and other plain HTML too, or text that's somewhere else, put it in \`Content\`:

~~~jsx
<Content>
  <h2>Mission log</h2>
  <p>We lost contact with <strong>Kepler Dock</strong>. See the <a href="/log">full log</a>.</p>
</Content>
~~~

For long text, \`font="readable"\` uses a plain font that's easier to read. Headings keep the display
font. To use a font of your own, set \`--fr-font-readable\`.

It works with HTML from Markdown or a CMS as well. Only use HTML that you trust, or clean it first, as it
can run scripts:

~~~jsx
<Content font="readable" dangerouslySetInnerHTML={{ __html: html }} />
~~~

To split it into parts, put each in a \`<section>\`, which adds space between them.

Components inside it keep their own look, and any style of your own beats it. Paragraphs and lists are at
most 75 characters wide, so lines stay easy to read. To change that, set \`max-width\` on them.

Also accepts all native \`<div>\` attributes.
`;

const meta = {
  title: 'Components/Content',
  component: Content,
  parameters: {
    docs: { description: { component: DESCRIPTION } },
  },
  args: {
    children: (
      <>
        <h1>Mission log</h1>
        <p>We lost contact with <strong>Kepler Dock</strong> at 04:12. The last message is in the <a href="#log">full log</a>.</p>
        <h2>Next steps</h2>
        <ol>
          <li>Realign the antenna</li>
          <li>
            Check the relay
            <ul>
              <li>Power</li>
              <li>Signal</li>
            </ul>
          </li>
        </ol>
        <h3>From the captain</h3>
        <blockquote>
          <p>Hold your course until we hear from them.</p>
        </blockquote>
        <p>Press <kbd>F2</kbd> or enter <code>realign --slow</code> to begin.</p>
      </>
    ),
  },
  argTypes: {
    children: {
      description: 'The text and other elements to style',
      control: false,
    },
    font: {
      description: "Font of the text. 'readable' is a plain font that's easier to read at length. Headings always use the display font",
      control: 'select',
      options: ['display', 'readable'],
    },
    blur: {
      description: 'Adds a soft glow to the headings',
      control: 'boolean',
    },
    id: {
      description: 'Id of the content, for targeting it in tests, styles or scripts',
      control: 'text',
    },
  },
};

export default meta;

/** Put ordinary HTML inside it. The text is the same size as the text around it, and headings scale with it. */
export const Default = {};

/** For long text, such as an article. To use a font of your own, set `--fr-font-readable`. */
export const Readable = {
  args: {
    font: 'readable'
  }
};

export const NoBlur = {
  args: {
    blur: false
  }
};

/** Components keep their own look, and get the same space after them as a paragraph. */
export const WithComponents = {
  args: {
    font: 'readable',
    children: (
      <>
        <h2>Life support</h2>
        <p>Oxygen is holding steady on all decks.</p>
        <Meter title="Oxygen" value={82} unit="%" />
        <p>These still need checking:</p>
        <List items={['Air filters', 'Water recycler']} />
        <p>Run the checks before the next shift.</p>
        <Button>Run checks</Button>
      </>
    ),
  }
};

/** Each `<section>` has space around it, whether it starts with a heading, text or a component. */
export const WithSections = {
  args: {
    font: 'readable',
    children: (
      <>
        <section>
          <h2>Life support</h2>
          <p>Oxygen is holding steady on all decks.</p>
          <Button>Run checks</Button>
        </section>
        <section>
          <h2>Cargo</h2>
          <p>The hold is sealed until we dock.</p>
        </section>
        <section>
          <Meter title="Fuel" value={64} unit="%" />
          <p>Enough to reach Kepler Dock.</p>
        </section>
      </>
    ),
  },
  play: async ({ canvasElement }) => {
    const sections = [...canvasElement.querySelectorAll('.fr-Content > section')];
    const boxes = sections.map((section) => section.getBoundingClientRect());
    const content = sections[0].parentElement.getBoundingClientRect();
    await expect(boxes[1].top - boxes[0].bottom).toBeCloseTo(36);
    await expect(boxes[2].top - boxes[1].bottom).toBeCloseTo(36);
    // No extra space at the start or end
    await expect(boxes[0].top).toBeCloseTo(content.top);
    await expect(boxes[2].bottom).toBeCloseTo(content.bottom);
    await expect(getComputedStyle(sections[0].firstElementChild).marginTop).toBe('0px');
    await expect(getComputedStyle(sections[2].lastElementChild).marginBottom).toBe('0px');
  },
};

const html = `<h2>Release notes</h2>
<p>Made from <em>Markdown</em>, so none of it has class names.</p>
<ul><li>Faster <code>align</code> command</li><li>Quieter alarms</li></ul>
<table>
  <thead><tr><th>Deck</th><th>Status</th></tr></thead>
  <tbody><tr><td>Bridge</td><td>Ready</td></tr><tr><td>Cryo bay</td><td>Sealed</td></tr></tbody>
</table>
<pre><code>align --deck 4
> Antenna aligned</code></pre>
<hr>
<dl><dt>Relay 9</dt><dd>The station closest to Earth</dd></dl>
<p><small>Last updated yesterday</small></p>`;

/**
 * For HTML from Markdown or a CMS, which can't have components in it. Only use HTML that you trust, or
 * clean it first, as it can run scripts.
 */
export const FromHtml = {
  args: {
    children: undefined,
    dangerouslySetInnerHTML: { __html: html }
  }
};

/** In a `CrtScreen`, it takes on the screen's larger text and glow. `Panel` works the same way. */
export const InCrtScreen = {
  parameters: {
    layout: 'fullscreen',
    docs: { story: { inline: false, iframeHeight: 600 } }
  },
  render: (args) => (
    <CrtScreen>
      <Content {...args} />
    </CrtScreen>
  ),
};

/* Only a test, so it isn't shown in Storybook */
export const LeavesComponentsAlone = {
  tags: ['!dev', '!autodocs'],
  // Shows the same sections twice on purpose
  parameters: {
    a11y: { config: { rules: [{ id: 'landmark-unique', enabled: false }] } }
  },
  render: () => {
    const components = (
      <>
        <Button href="#checks" hotkey="F2">Run checks</Button>
        <List title="Cargo" items={['Ore']} />
        <Panel title="Hold" footer="Sealed">Full</Panel>
      </>
    );
    return (
      <>
        <div data-testid="outside" style={{ fontFamily: 'var(--fr-font-display)', color: 'var(--fr-theme-300)' }}>
          {components}
        </div>
        <Content data-testid="inside">{components}</Content>
      </>
    );
  },
  play: async ({ canvas }) => {
    const getLooks = (id) => [...canvas.getByTestId(id).querySelectorAll('[class*="fr-"]')].map((element) => {
      const { color, backgroundColor, fontSize, padding, textDecorationLine, maxWidth } = getComputedStyle(element);
      return { name: element.className, color, backgroundColor, fontSize, padding, textDecorationLine, maxWidth };
    });
    await expect(getLooks('inside').length).toBeGreaterThan(8);
    await expect(getLooks('inside')).toEqual(getLooks('outside'));
  },
};
