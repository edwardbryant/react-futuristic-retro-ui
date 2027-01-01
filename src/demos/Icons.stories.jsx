import { Background } from '../components/Background';
import { Button } from '../components/Button';
import { Content } from '../components/Content';
import { Divider } from '../components/Divider';
import { IconButton } from '../components/IconButton';
import * as icons from '../icons';
import { AddIcon, CloseIcon, SoundOffIcon } from '../icons';
import GetInvolved from './GetInvolved';
import styles from './TextPage.module.css';

const meta = {
  title: 'Icons',
  // A whole page rather than a component, so it has no Docs page or controls
  tags: ['!autodocs'],
  parameters: {
    layout: 'fullscreen',
    controls: { disable: true },
  },
};

export default meta;

const BASIC = `import { CloseIcon, SoundOffIcon } from 'react-futuristic-retro-ui';

<CloseIcon />
<SoundOffIcon width={32} height={32} aria-label="Muted" />`;

const IN_BUTTON = '<Button icon={<AddIcon />}>Add crew</Button>';

const IN_ICON_BUTTON = '<IconButton accessibleLabel="Close"><CloseIcon /></IconButton>';

/* Comes from the icons directory's exports, so new ones appear automatically */
const Gallery = () => (
  <ul className={styles.TextPage__icons}>
    {Object.entries(icons).map(([name, Icon]) => (
      <li key={name}>
        <Icon width={48} height={48} />
        <span>{name}</span>
      </li>
    ))}
  </ul>
);

const IconsPage = () => (
  <main>
    <Background variant="stars">
      <header>
        <Content font="readable" className={styles.TextPage__content}>
          <h1>Icons</h1>
          <p>Pixel icons that match the size and color of the text around them.</p>
        </Content>
      </header>
    </Background>
    <Divider variant="accent" />
    <Content font="readable" className={styles.TextPage__content}>
      <section>
        <h2>Using the Icon Component</h2>
        <p>Icons match the size and color of the text around them, and accept any <code>&lt;svg&gt;</code> attribute:</p>
        <pre><code>{BASIC}</code></pre>
        <p>
          <CloseIcon />{' '}
          <SoundOffIcon width={32} height={32} aria-label="Muted" />
        </p>
        <p>Remember screen readers skip an icon unless it has an <code>aria-label</code>.</p>
      </section>
      <section>
        <h2>Adding Icons to Button Components</h2>
        <p>To put an icon before the text on a Button component, pass it as <code>icon</code>:</p>
        <pre><code>{IN_BUTTON}</code></pre>
        <Button icon={<AddIcon />}>Add crew</Button>
        <p>For a button with only an icon, put the icon inside an <code>IconButton</code>. Its <code>accessibleLabel</code> says what the button does, so the icon doesn&apos;t need an <code>aria-label</code>:</p>
        <pre><code>{IN_ICON_BUTTON}</code></pre>
        <IconButton accessibleLabel="Close"><CloseIcon /></IconButton>
      </section>
      <section>
        <Content font="readable">
          <h2>Currently Available Icons</h2>
          <p>Import each one by the name below it.</p>
        </Content>
        <Gallery />
      </section>
      <section>
        <h2>Credits</h2>
        <p>The icons are from <a href="https://pixelarticons.com">Pixelarticons</a>, made by <a href="https://x.com/halfmage">Halfmage</a>. They have <a href="https://github.com/edwardbryant/react-futuristic-retro-ui/blob/main/src/icons/PIXELARTICONS-LICENSE.txt">their own license</a>.</p>
      </section>
    </Content>
    <GetInvolved />
  </main>
);

/* Has the same name as its group, so Storybook shows one item in the sidebar instead of two */
export const Icons = {
  render: () => <IconsPage />,
};
