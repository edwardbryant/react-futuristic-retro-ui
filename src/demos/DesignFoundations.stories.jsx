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
    <div className={styles.TextPage__content}>
      <h2>Inspiration</h2>
      <p>The design of this component library is a mash-up of sorts but it does start to make sense a bit when you consider its origin. The style is a particular flavor of retrofuturism, which is an aesthetic which imagines the future through the lens of a past era's technology. When you imagine the future based on 1970's and 1980's technology you get what is sometimes referred to as "Cassette Futurism".</p>
      <p>Although there are more recent examples of this design style, some of the best examples are science fiction movies and television made during that time period. A primary example is the 1979 movie <a href="https://en.wikipedia.org/wiki/Alien_(film)">Alien</a> which includes computer interfaces in a future spaceship that are not too dissimilar from the type of command line terminal interfaces in use in 1979. The current (as of 2026) TV show "Alien: Earth" of the same franchise continues for continuity to use a similar design aesthetic despite the "modern" UI used today. If you're interested in reading more about the UI design used in Alien, check out <a href="https://www.pushing-pixels.org/2025/11/01/the-screens-of-alien-earth-interview-with-dave-henri-and-stefan-grimm.html">The screens of “Alien: Earth” – interview with Dave Henri and Stefan Grimm</a>.</p>
      <p>Below are a few of the sources that have provided inspiration for this UI library, as well as a description of some of the design viewpoints relied on here.</p>
    </div>
    <GetInvolved />
  </main>
);

/* Has the same name as its group, so Storybook shows one item in the sidebar instead of two */
export const DesignFoundations = {
  render: () => <DesignFoundationsPage />,
};
