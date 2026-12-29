import { Background } from '../components/Background';
import { Divider } from '../components/Divider';
import GetInvolved from './GetInvolved';
import styles from './TextPage.module.css';

const meta = {
  title: 'Design Foundations',
  // A whole page rather than a component, so it has no Docs page or controls
  tags: ['!autodocs'],
  parameters: {
    layout: 'fullscreen',
    controls: { disable: true },
  },
};

export default meta;

const DesignFoundationsPage = () => (
  <main>
    <Background variant="stars">
      <header className={styles.TextPage__content}>
        <h1>Design Foundations</h1>
        <p>The colors, type and spacing that the components are built on.</p>
      </header>
    </Background>
    <Divider variant="accent" />
    <p className={styles.TextPage__comingSoon}>Coming soon</p>
    <GetInvolved />
  </main>
);

/* Has the same name as its group, so Storybook shows one item in the sidebar instead of two */
export const DesignFoundations = {
  render: () => <DesignFoundationsPage />,
};
