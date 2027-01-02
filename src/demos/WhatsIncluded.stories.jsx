import { themes } from '../../.storybook/themes';
import { Background } from '../components/Background';
import { Content } from '../components/Content';
import { Divider } from '../components/Divider';
import * as icons from '../icons';
import GetInvolved from './GetInvolved';
import { getPageProps } from './getPageProps';
import styles from './TextPage.module.css';

const meta = {
  title: "What's Included",
  // A whole page rather than a component, so it has no Docs page or controls
  tags: ['!autodocs'],
  parameters: {
    layout: 'fullscreen',
    controls: { disable: true },
  },
};

export default meta;

const OWN_COMPONENTS = 'https://github.com/edwardbryant/react-futuristic-retro-ui#building-your-own-components';

/* `docs` is for one that's on another component's Docs page */
const COMPONENTS = [
  { name: 'AlertBanner', text: 'A full-width message with an icon, from success to urgent' },
  { name: 'Background', text: 'A faint grid, dots, stars or 3D floor behind a section or page' },
  { name: 'Button', text: 'A text button with an optional icon, hotkey label and loader' },
  { name: 'Content', text: 'Styles plain HTML, such as headings, paragraphs and lists' },
  { name: 'CrtScreen', text: 'A full-window CRT monitor with a frame and screen effects' },
  { name: 'Dialog', text: 'A window over the page, for a question or a short form' },
  { name: 'DigitalReadout', text: 'A number in a box, in the seven-segment digits of an old digital clock' },
  { name: 'Divider', text: 'A line between sections, with an optional label' },
  { name: 'FaderHorizontal', text: 'A slider that moves left and right, such as for panning sound' },
  { name: 'FaderVertical', text: 'A slider that moves up and down, such as for volume' },
  { name: 'IconButton', text: 'A compact button that shows only an icon' },
  { name: 'ImageBox', text: 'A framed image with an optional caption and screen effects' },
  { name: 'Knob', text: 'A round dial that turns by scrolling or dragging, such as for gain' },
  { name: 'List', text: 'A list with square bullets and an optional heading' },
  { name: 'Loader', text: 'Shows that a page or panel is loading, in one of three styles' },
  { name: 'Meter', text: 'A reading such as fuel, with marks and warnings at set levels' },
  { name: 'Panel', text: 'A bordered box with an optional header, actions and footer' },
  { name: 'PanelSwitcher', text: <>Shows one <code>Panel</code> at a time, with a sidebar or tabs to switch</> },
  { name: 'Planet', text: 'A box with a spinning wireframe planet, for decoration' },
  { name: 'ProgressBasic', text: 'A progress bar in a single row, with a title and percentage' },
  { name: 'ProgressModules', text: 'Progress as a grid of squares that fill in a scattered order' },
  { name: 'ProgressTravel', text: 'Progress as a ship traveling between two planets' },
  { name: 'PulsatingText', text: 'Text that slowly pulses, for highly important messages' },
  { name: 'Radar', text: 'A round radar screen with a sweeping line that lights up blips' },
  { name: 'Rating', text: 'A score as a row of boxes, such as 6/10' },
  { name: 'RatingGroup', docs: 'Rating', text: <>Stacks several <code>Rating</code>s so they line up</> },
  { name: 'Scope', text: 'A glowing oscilloscope trace, for decoration, data or live sound' },
  { name: 'SingleSelect', text: <>A field for choosing one option from a menu, to match <code>TextInput</code></> },
  { name: 'SlideSwitch', text: 'An on/off switch with a sliding tab and an indicator light' },
  { name: 'SpecList', text: "A list of labels and their values, such as a ship's specifications" },
  { name: 'Table', text: 'Rows of data, with optional sortable columns and rows that open' },
  { name: 'Terminal', text: 'Output that appears line by line, with an optional command line' },
  { name: 'Terrain', text: 'A box with an endless flight over wireframe hills, for decoration' },
  { name: 'TextInput', text: 'A single-line text field with an optional title and error message' },
  { name: 'TimeSelect', text: 'A field for choosing a time from a menu, such as every 15 minutes' },
  { name: 'Toast', text: 'A short message with a blinking dot, which can close by itself' },
  { name: 'ToastStack', text: 'A corner of the window for toasts, with a limit on how many show' },
  { name: 'Tooltip', text: 'An info icon that opens a box of text when clicked' },
];

const getDocsPage = (component) => `/docs/components-${component.toLowerCase()}--docs`;

const getThemeProps = (theme, globals) => {
  const { href, ...props } = getPageProps('/story/themes--themes', globals);
  return { ...props, href: `${href}#${theme}` };
};

const WhatsIncludedPage = ({ globals }) => (
  <main>
    <Background variant="stars">
      <header>
        <Content font="readable" className={styles.TextPage__content}>
          <h1>What&apos;s Included</h1>
          <p>Everything in the library, with links to how each part works.</p>
        </Content>
      </header>
    </Background>
    <Divider variant="accent" />
    <Content font="readable" className={styles.TextPage__content}>
      <section>
        <h2>Themes</h2>
        <p>{themes.length} monochrome themes:</p>
        <ul>
          {themes.map(({ value, title }) => (
            <li key={value}><a {...getThemeProps(value, globals)}>{title}</a></li>
          ))}
        </ul>
      </section>
      <section>
        <h2>Components</h2>
        <table>
          <thead>
            <tr>
              <th scope="col">Component</th>
              <th scope="col">What it is</th>
            </tr>
          </thead>
          <tbody>
            {COMPONENTS.map(({ name, docs = name, text }) => (
              <tr key={name}>
                <td><a {...getPageProps(getDocsPage(docs), globals)}><code>{name}</code></a></td>
                <td>{text}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
      <section>
        <h2>Icons</h2>
        <p>{Object.keys(icons).length} pixel <a {...getPageProps('/story/icons--icons', globals)}>icons</a> that match the size and color of the text around them.</p>
      </section>
      <section>
        <h2>Hooks</h2>
        <ul>
          <li><a {...getPageProps(getDocsPage('Button'), globals)}><code>useHotkey</code></a> runs a function when a key is pressed.</li>
          <li><a href={OWN_COMPONENTS}><code>useReducedMotion</code></a> says whether someone prefers less movement.</li>
          <li><a {...getPageProps('/story/sounds--sounds', globals)}><code>useSound</code></a> plays the library&apos;s sounds from your own components.</li>
          <li><a {...getPageProps(getDocsPage('ToastStack'), globals)}><code>useToasts</code></a> keeps the list of toasts for a <code>ToastStack</code>.</li>
        </ul>
      </section>
      <section>
        <h2>Sounds</h2>
        <p>Optional <a {...getPageProps('/story/sounds--sounds', globals)}>sounds</a>, which are off until you add a <a {...getPageProps(getDocsPage('SoundProvider'), globals)}><code>SoundProvider</code></a>. Import it from <code>react-futuristic-retro-ui/sounds</code>.</p>
      </section>
    </Content>
    <GetInvolved />
  </main>
);

/* Has the same name as its group, so Storybook shows one item in the sidebar instead of two */
export const WhatsIncluded = {
  name: "What's Included",
  render: (args, { globals }) => <WhatsIncludedPage globals={globals} />,
};
