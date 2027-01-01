import { Background } from '../components/Background';
import { Button } from '../components/Button';
import { Divider } from '../components/Divider';
import { Terminal } from '../components/Terminal';
import GetInvolved from './GetInvolved';
import LinkCards from './LinkCards';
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
    text: 'Optional clicks, ticks and clunks. Turn them on with the Sound menu in the toolbar.',
    link: 'Hear the sounds',
    page: '/docs/sounds-soundprovider--docs',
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

const WelcomePage = ({ globals }) => (
  <main className={styles.Welcome}>
    <Background variant="stars">
      <Background variant="3d-grid">
        <header className={styles.Welcome__hero}>
          <h1>React Futuristic Retro UI</h1>
          <p>The glowing screens and chunky controls of retro sci-fi computers, as React components.</p>
          <div className={styles.Welcome__links}>
            <Button size="large" variant="accent" {...getPageProps('/story/demos-spaceship--spaceship', globals)}>See the demos</Button>
            <Button size="large" href={REPO} target="_blank">GitHub</Button>
            <Button size="large" href="https://www.npmjs.com/package/react-futuristic-retro-ui" target="_blank">npm</Button>
          </div>
          <Terminal className={styles.Welcome__install} accessibleLabel="How to install" lines={INSTALL_LINES} />
        </header>
      </Background>
    </Background>
    <Divider variant="accent" />
    <LinkCards
      title="Explore"
      items={RESOURCES.map(({ page, ...item }) => ({ ...item, ...getPageProps(page, globals) }))}
    />
    <GetInvolved />
  </main>
);

/* Has the same name as its group, so Storybook shows one item in the sidebar instead of two */
export const Welcome = {
  render: (args, { globals }) => <WelcomePage globals={globals} />,
};
