import { Background } from '../components/Background';
import { Button } from '../components/Button';
import { Divider } from '../components/Divider';
import { Panel } from '../components/Panel';
import { Terminal } from '../components/Terminal';
import styles from './Welcome.module.css';

const meta = {
  title: 'Welcome',
  // A whole page rather than a component, so it has no Docs page or controls
  tags: ['!autodocs'],
  parameters: {
    layout: 'fullscreen',
    controls: { disable: true }
  },
};

export default meta;

const REPO = 'https://github.com/edwardbryant/react-futuristic-retro-ui';

const INSTALL_LINES = ['npm install react-futuristic-retro-ui'];

const RESOURCES = [
  {
    title: 'Components',
    text: 'Buttons, panels, meters, a terminal and more. Each has live examples and a list of its props.',
    link: 'Browse components',
    page: '/docs/components-alertbanner--docs',
  },
  {
    title: 'Themes',
    text: 'Five color themes, from amber to nixie. Switch between them with the Theme menu in the toolbar.',
    link: 'See the themes',
    page: '/docs/themes-all-themes--docs',
  },
  {
    title: 'Icons',
    text: 'Pixel icons that match the size and color of the text around them.',
    link: 'See the icons',
    page: '/docs/icons-all-icons--docs',
  },
  {
    title: 'Sounds',
    text: 'Optional clicks, ticks and blips. Turn them on with the Sound menu in the toolbar.',
    link: 'Hear the sounds',
    page: '/docs/sounds-soundprovider--docs',
  },
];

const FEEDBACK = [
  {
    title: 'Found a bug?',
    text: 'Say what you expected and what happened instead. A screenshot helps.',
    link: 'Report a bug',
    href: `${REPO}/issues/new`,
  },
  {
    title: 'Want to help?',
    text: 'Ideas and pull requests are welcome. The guide explains how to set up the project.',
    link: 'Read the guide',
    href: `${REPO}/blob/main/CONTRIBUTING.md`,
  },
];

/*
 * Stories are inside a frame, so links to other pages in Storybook have to open in the whole window.
 * That reloads the toolbar, so the link passes on what's selected in its Theme and Sound menus.
 */
const getPageProps = (page, { theme, sound }) => ({
  href: `./?path=${page}&globals=theme:${theme};sound:${sound}`,
  target: '_top',
});

const Cards = ({ items, variant, globals }) => (
  <div className={styles.Welcome__cards}>
    {items.map(({ title, text, link, page, href }) => (
      <Panel key={title} title={title} headingLevel={3} variant={variant}>
        <div className={styles.Welcome__card}>
          <p>{text}</p>
          <Button size="small" {...(page ? getPageProps(page, globals) : { href, target: '_blank' })}>{link}</Button>
        </div>
      </Panel>
    ))}
  </div>
);

const WelcomePage = ({ globals }) => (
  <main className={styles.Welcome}>
    <Background variant="stars">
      <Background variant="3d-grid">
        <header className={styles.Welcome__hero}>
          <h1>React Futuristic Retro UI</h1>
          <p>The glowing screens and chunky controls of retro sci-fi computers, as React components.</p>
          <div className={styles.Welcome__links}>
            <Button size="large" variant="accent" {...getPageProps('/story/demos-spaceship--spaceship', globals)}>See the demo</Button>
            <Button size="large" href={REPO} target="_blank">GitHub</Button>
            <Button size="large" href="https://www.npmjs.com/package/react-futuristic-retro-ui" target="_blank">npm</Button>
          </div>
          <Terminal className={styles.Welcome__install} label="How to install" lines={INSTALL_LINES} />
        </header>
      </Background>
    </Background>
    <Divider variant="accent" />
    <section className={styles.Welcome__section}>
      <h2>Explore</h2>
      <Cards items={RESOURCES} globals={globals} />
    </section>
    <section className={styles.Welcome__section}>
      <h2>Get involved</h2>
      <Cards items={FEEDBACK} variant="bracket" />
    </section>
  </main>
);

/* Has the same name as its group, so Storybook shows one item in the sidebar instead of two */
export const Welcome = {
  render: (args, { globals }) => <WelcomePage globals={globals} />,
};
