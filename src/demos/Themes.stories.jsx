import { useEffect } from 'react';
import { themes } from '../../.storybook/themes';
import { Background } from '../components/Background';
import { Button } from '../components/Button';
import { Content } from '../components/Content';
import { Divider } from '../components/Divider';
import { IconButton } from '../components/IconButton';
import { Panel } from '../components/Panel';
import { ProgressBasic } from '../components/ProgressBasic';
import { ProgressModules } from '../components/ProgressModules';
import { SoundOnIcon } from '../icons';
import GetInvolved from './GetInvolved';
import styles from './TextPage.module.css';

const meta = {
  title: 'Themes',
  // A whole page rather than a component, so it has no Docs page or controls
  tags: ['!autodocs'],
  parameters: {
    layout: 'fullscreen',
    controls: { disable: true },
  },
};

export default meta;

const WHOLE_PAGE = '<html data-fr-theme="amber">';

const ONE_PART = '<div data-fr-theme="matrix">...</div>';

const READ_COLOR = "const color = getComputedStyle(element).getPropertyValue('--fr-theme-300').trim();";

/* A sentence or two about each theme, shown between its name and its example. Empty ones aren't shown. */
const DESCRIPTIONS = {
  steel: 'Steel is inspired by the basic bluish-white digital displays used for numerous alarm clocks, as well as the super-cool car stereos of the 1980\'s and 1990\'s. This also provides a more color-neutral option that doesn\'t feel as strong as the other themes. It is also worth noting that the use of grayscale in certain components (e.g., ImageBox, Terrain) doesn\'t work as well in this theme given the color similarity.',
  amber: 'Amber is inspired by the terminals and early PCs of the 1980\'s. Amber monitors were much more common in Europe while their green cousin was more popular in North America.',
  matrix: 'Matrix is inspired by the classic green console color made famous by the Matrix (as well as every "Hacker" scene in any movie). This theme fits what most people expect to see when you mention a monochrome user interface.',
  nostromo: 'Nostromo is inspired by the blue interfaces seen in Alien and Alien: Earth. The theme gets its name from Alien, as it is the name of the spaceship in that movie.',
  nixie: 'Nixie is inspired by the orange-reddish colors of nixie tubes, which are those vintage cold-cathode neon readout tubes used to display numbers on electronic gear before the LED came along in the 1970\'s.',
};

/* From lightest to darkest */
const COLORS = [
  { name: '100', use: 'Brightest highlights, focused or active text' },
  { name: '200', use: 'Headings, hover text, glows' },
  { name: '300', use: 'Main text, borders, fills' },
  { name: '400', use: 'Secondary text, quieter borders' },
  { name: '500', use: 'Dividers and inactive parts (too dark for text)' },
  { name: '600', use: 'Panel and button backgrounds (too dark for text)' },
  { name: 'black', use: 'Page background' },
];

const Swatch = ({ color, ...style }) => (
  <div style={{ border: '1px solid var(--fr-theme-500)', background: `var(--fr-theme-${color})`, ...style }} />
);

/* The same components in each theme, whichever one is chosen in the toolbar */
const ThemeCard = ({ value, title }) => (
  <div
    className={styles.TextPage__example}
    data-fr-theme={value}
    style={{
      padding: 16,
      background: 'var(--fr-theme-black)',
      color: 'var(--fr-theme-300)',
      fontFamily: 'var(--fr-font-display)',
    }}
  >
    <Panel
      title={title}
      headingLevel={4}
      variant="accent"
      actions={
        <IconButton accessibleLabel={`${title} sound`}>
          <SoundOnIcon />
        </IconButton>
      }
    >
      <div style={{ display: 'grid', gap: 16 }}>
        <div style={{ display: 'flex', gap: 4 }}>
          {COLORS.toReversed().map(({ name }) => (
            <div key={name} style={{ flex: 1, display: 'grid', gap: 4, textAlign: 'center' }}>
              <Swatch color={name} height={32} />
              {name}
            </div>
          ))}
        </div>
        <ProgressModules title="Modules" value={60} rows={3} />
        <ProgressBasic title="Solid" value={75} />
        <ProgressBasic title="Accent" variant="accent" value={45} />
        <Divider>Controls</Divider>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          <Button size="small" hotkey="F1">Launch</Button>
          <Button size="small" variant="accent">Engage</Button>
          <Button size="small" variant="bracket">Scan</Button>
          <Button size="small" variant="ghost">Abort</Button>
        </div>
      </div>
    </Panel>
  </div>
);

/*
 * Scrolls to the theme at the end of the address, such as #amber, for links from the README. The page is
 * in a frame, and Storybook doesn't pass that part of the address on to it.
 */
const useScrollToTheme = () => {
  useEffect(() => {
    const name = window.parent.location.hash.slice(1);
    if (!themes.some(({ value }) => value === name)) return undefined;
    let cancelled = false;
    // Waits for the fonts, as the page moves when they load
    document.fonts.ready.then(() => {
      if (!cancelled) document.getElementById(name)?.scrollIntoView();
    });
    return () => {
      cancelled = true;
    };
  }, []);
};

const ThemesPage = () => {
  useScrollToTheme();

  return (
    <main>
      <Background variant="stars">
        <header>
          <Content font="readable" className={styles.TextPage__content}>
            <h1>Themes</h1>
            <p>Five color themes, each made from shades of a single color.</p>
          </Content>
        </header>
      </Background>
      <Divider variant="accent" />
      <Content font="readable" className={styles.TextPage__content}>
        <h2>Choosing a Theme</h2>
        <p>Steel is the default. To use another theme, set <code>data-fr-theme</code> on <code>&lt;html&gt;</code>:</p>
        <pre><code>{WHOLE_PAGE}</code></pre>
        <p>Or set it on any element, to theme just that part of the page:</p>
        <pre><code>{ONE_PART}</code></pre>
        <p>
          {'The available themes are '}
          {themes.map(({ value }, index) => (
            <span key={value}>
              {index > 0 && (index === themes.length - 1 ? ' and ' : ', ')}
              <code>{value}</code>
            </span>
          ))}
          .
        </p>
        <p>Every component follows the theme, except <code>CrtScreen</code>&apos;s frame, which looks the same in all of them.</p>
      </Content>
      <section className={styles.TextPage__wide}>
        <Content font="readable">
          <h2>Currently Available Themes</h2>
          <p>The same components in every theme, with each theme&apos;s colors from darkest to lightest. The Theme menu in the toolbar doesn&apos;t change these, but it does change every other page.</p>
        </Content>
        {themes.map(({ value, title }) => (
          <div key={value} className={styles.TextPage__theme}>
            <Content font="readable">
              <h3 id={value}>{title}</h3>
              {DESCRIPTIONS[value] && <p>{DESCRIPTIONS[value]}</p>}
            </Content>
            <ThemeCard value={value} title={title} />
          </div>
        ))}
      </section>
      <Content font="readable" className={styles.TextPage__content}>
        <h2>Making Your Own Custom Components to Match a Theme</h2>
        <p>Each color has a role. Use these variables in your own components, and they&apos;ll follow the theme too. The colors here are from the theme that&apos;s chosen in the toolbar.</p>
        <table>
          <thead>
            <tr>
              <th scope="col">Color</th>
              <th scope="col">Variable</th>
              <th scope="col">Used for</th>
            </tr>
          </thead>
          <tbody>
            {COLORS.map(({ name, use }) => (
              <tr key={name}>
                <td><Swatch color={name} width={40} height={24} /></td>
                <td><code>--fr-theme-{name}</code></td>
                <td>{use}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p>For a see-through color, use <code>rgb(from var(--fr-theme-300) r g b / 25%)</code>.</p>
        <p>To use a color in JavaScript, such as for a canvas or chart, read it from an element inside the themed part of the page. Read it again if the theme changes:</p>
        <pre><code>{READ_COLOR}</code></pre>
      </Content>
      <GetInvolved />
    </main>
  );
};

/* Has the same name as its group, so Storybook shows one item in the sidebar instead of two */
export const Themes = {
  render: () => <ThemesPage />,
};
