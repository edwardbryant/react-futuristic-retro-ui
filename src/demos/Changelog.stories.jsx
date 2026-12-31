import { marked } from 'marked';
import changelog from '../../CHANGELOG.md?raw';
import { Background } from '../components/Background';
import { Content } from '../components/Content';
import { Divider } from '../components/Divider';
import GetInvolved from './GetInvolved';
import styles from './TextPage.module.css';

const meta = {
  title: 'Changelog',
  // A whole page rather than a component, so it has no Docs page or controls
  tags: ['!autodocs'],
  parameters: {
    layout: 'fullscreen',
    controls: { disable: true },
  },
};

export default meta;

/* Stories are inside a frame, which GitHub refuses to open in, so links open in a new tab */
const html = marked.parse(changelog).replaceAll('<a ', '<a target="_blank" rel="noreferrer" ');

/* The title and introduction go at the top, and the versions, which each start with an h2, below */
const versionsStart = html.indexOf('<h2>');
const intro = html.slice(0, versionsStart);
const versions = html.slice(versionsStart);

const ChangelogPage = () => (
  <main>
    <Background variant="stars">
      <header>
        <Content
          font="readable"
          className={styles.TextPage__content}
          dangerouslySetInnerHTML={{ __html: intro }}
        />
      </header>
    </Background>
    <Divider variant="accent" />
    <Content
      font="readable"
      className={`${styles.TextPage__content} ${styles.TextPage__versions}`}
      dangerouslySetInnerHTML={{ __html: versions }}
    />
    <GetInvolved />
  </main>
);

/* Has the same name as its group, so Storybook shows one item in the sidebar instead of two */
export const Changelog = {
  render: () => <ChangelogPage />,
};
