import { Fragment } from 'react';
import { Background } from '../components/Background';
import { Content } from '../components/Content';
import { Divider } from '../components/Divider';
import { List } from '../components/List';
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
      <header>
        <Content font="readable" className={styles.TextPage__content}>
          <h1>Design Foundations</h1>
          <p>The colors, type and spacing that the components are built on.</p>
        </Content>
      </header>
    </Background>
    <Divider variant="accent" />
    <Content font="readable" className={`${styles.TextPage__content} ${styles.TextPage__invertedStrong}`}>
      <h2>Inspiration</h2>
      <p>The design of this component library is a mash-up of sorts but it does start to make sense a bit when you consider its origin. The style is a particular flavor of retrofuturism, which is an aesthetic which imagines the future through the lens of a past era's technology. When you imagine the future based on 1970's and 1980's technology you get what is sometimes referred to as "Cassette Futurism".</p>
      <p>Although there are more recent examples of this design style, some of the best examples are science fiction movies and television made during that time period. A primary example is the 1979 movie <a href="https://en.wikipedia.org/wiki/Alien_(film)">Alien</a> which includes computer interfaces in a future spaceship that are not too dissimilar from the type of command line terminal interfaces in use in 1979. The current (as of 2026) TV show <a href="https://en.wikipedia.org/wiki/Alien:_Earth">Alien: Earth</a> of the same franchise continues for continuity to use a similar design aesthetic despite the "modern" UI used today. If you're interested in reading more about the UI design used in Alien, check out <a href="https://www.pushing-pixels.org/2025/11/01/the-screens-of-alien-earth-interview-with-dave-henri-and-stefan-grimm.html">The screens of “Alien: Earth” – interview with Dave Henri and Stefan Grimm</a>.</p>
      <p>Below are a few of the sources that have provided inspiration for this UI library, as well as a description of some of the design viewpoints relied on here.</p>
      <List
        items={[
          <Fragment key="alien"><a href="https://en.wikipedia.org/wiki/Alien_(film)">Alien (1979)</a>, <a href="https://en.wikipedia.org/wiki/Aliens_(film)">Aliens (1986)</a>, <a href="https://en.wikipedia.org/wiki/Alien:_Romulus">Alien: Romulus (2024)</a>, and <a href="https://en.wikipedia.org/wiki/Alien:_Earth">Alien: Earth (2025 | TV Series)</a></Fragment>,
          <Fragment key="blade-runner"><a href="https://en.wikipedia.org/wiki/Blade_Runner">Blade Runner (1982)</a>, <a href="https://en.wikipedia.org/wiki/Blade_Runner_2049">Blade Runner 2049 (2017)</a>, and <a href="https://en.wikipedia.org/wiki/Blade_Runner_2099">Blade Runner 2099 (2026 | TV Series)</a></Fragment>,
          <Fragment key="battlestar-galactica"><a href="https://en.wikipedia.org/wiki/Battlestar_Galactica_(2004_TV_series)">Battlestar Galactica (2004 | TV Series)</a></Fragment>,
        ]}
      />
      <h2>Design Values (The M's)</h2>
      <p><strong>MONOCHROME</strong>. Although this library includes multiple themes, each theme is monochrome using different shades of a single color. This is an obvious throwback to a time when computer monitors only supported a single color and thus required monochrome interfaces. A monochrome UI is a good fit for the library's retro aesthetic but it also creates design challenges that will hopefully lead to some creativity. For an example, see how errors are made to visually stand out when relying on red text isn't an option. We have allowed some exceptions to being monochrome where we use grayscale to sometimes highlight images and video-like feeds.</p>
      <p><strong>MINIMALIST</strong>. There is a spectrum between pure minimalism and something adorned in decorative elements. Although this library often has decorative elements (blur, scanlines, etc.), and even some components that can be used decoratively, the general design leans toward the minimalist side. Designs are mostly flat and it has very limited styling to indicate layers (transparent glass, shadows for depth, etc.).</p>
      <p><strong>MESSY & MARRED</strong>. In keeping with the preference for tactile and clunky physical controls of cassette futurism, many elements in this library convey the imperfections that come with that. Some examples include intentional blurs, flickers, scanlines, etc. -- these design elements establish an environment in which technology has significant limitations. These self-imposed imperfections, however, should never come at the cost of accessibility. Wherever possible, these elements should include an option for the developer to disable them, and components should properly respect reduced motion settings. If there is a conflict between an imposed imperfection and accessibility -- accessibility should still win.</p>
      <p><strong>MECHANICAL-ISH</strong>. Cassette futurism's tactile aesthetic is also the source for our preference for the mechanical. This library takes at least some of its inspiration from industrial controls and user interfaces used for industrial control software. This is especially true when it comes to the sound design related to the components, preferring sounds with a more mechanical feel over those with a more electronic sound.</p>
    </Content>
    <GetInvolved />
  </main>
);

/* Has the same name as its group, so Storybook shows one item in the sidebar instead of two */
export const DesignFoundations = {
  render: () => <DesignFoundationsPage />,
};
