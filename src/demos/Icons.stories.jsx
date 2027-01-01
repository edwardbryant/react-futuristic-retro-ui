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

const CUSTOM_ICON = `const DownloadIcon = (props) => (
  <svg
    viewBox="0 0 24 24"
    width="1em"
    height="1em"
    fill="currentColor"
    aria-hidden="true"
    {...props}
  >
    <path d="M11 2h2v12h-2V2ZM7 10h2v2H7v-2ZM9 12h2v2H9v-2ZM13 12h2v2h-2v-2ZM15 10h2v2h-2v-2ZM11 14h2v2h-2v-2ZM4 18h16v2H4v-2Z" />
  </svg>
);`;

const CUSTOM_IN_BUTTONS = `<Button icon={<DownloadIcon />}>Download</Button>
<IconButton accessibleLabel="Download"><DownloadIcon /></IconButton>`;

/* The same as CUSTOM_ICON, so the page can show it working */
const DownloadIcon = (props) => (
  <svg
    viewBox="0 0 24 24"
    width="1em"
    height="1em"
    fill="currentColor"
    aria-hidden="true"
    {...props}
  >
    <path d="M11 2h2v12h-2V2ZM7 10h2v2H7v-2ZM9 12h2v2H9v-2ZM13 12h2v2h-2v-2ZM15 10h2v2h-2v-2ZM11 14h2v2h-2v-2ZM4 18h16v2H4v-2Z" />
  </svg>
);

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
        <h2 id="using-custom-icons">Using Custom Icons</h2>
        <p>You can use your own icons in <code>Button</code> and <code>IconButton</code>, or ones from another icon library. Make each one a component that returns an <code>&lt;svg&gt;</code>:</p>
        <pre><code>{CUSTOM_ICON}</code></pre>
        <p>Then use it in the same way as the library&apos;s icons:</p>
        <pre><code>{CUSTOM_IN_BUTTONS}</code></pre>
        <p style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Button icon={<DownloadIcon />}>Download</Button>
          <IconButton accessibleLabel="Download"><DownloadIcon /></IconButton>
        </p>
        <h3>What Makes an Icon Compatible</h3>
        <ul>
          <li><strong>An inline SVG.</strong> An <code>&lt;img&gt;</code> can&apos;t follow the theme&apos;s color, and <code>IconButton</code> only sizes an <code>&lt;svg&gt;</code>. That has to be directly inside the button, so don&apos;t wrap it in another element.</li>
          <li><strong>The color of the text.</strong> Use <code>currentColor</code> for the <code>fill</code>, or for the <code>stroke</code> if the icon is made of lines. The icon then follows the theme, and stays visible when the button fills with color on hover. Remove any fixed colors from the shapes inside it.</li>
          <li><strong>A width and height of 1em.</strong> <code>Button</code> then shows it at the right size for its text. <code>IconButton</code> sets the size itself.</li>
          <li><strong>A square viewBox.</strong> Without a <code>viewBox</code>, the icon is cropped instead of scaled. The library&apos;s icons use <code>0 0 24 24</code>, with about 2 units of empty space around the shape. Match that so yours look the same size.</li>
          <li><strong>Hidden from screen readers.</strong> Add <code>aria-hidden=&quot;true&quot;</code>, as the button&apos;s text or <code>accessibleLabel</code> already says what it does.</li>
        </ul>
        <p>To match the pixel style as well, draw the icon from squares of 2 by 2 units on the 24 by 24 grid, without curves or diagonal lines. Both buttons show icons at 24 pixels by default, which keeps those squares sharp.</p>
        <p>If you don&apos;t want to draw your own, we recommend <a href="https://pixelarticons.com/">Pixelarticons</a>, where the library&apos;s icons came from, as it has <strong>more than 1,000 free 24 x 24 icons</strong> to pick from.</p>
      </section>
      <section>
        <Content font="readable">
          <h2>Currently Available Icons</h2>
          {/* Storybook opens links in the whole window, so this one needs _self to stay on the page */}
          <p>Import each one by the name below it. The library only exports a small set, mostly the icons used in its own components, so if the one you need isn&apos;t here, see <a href="#using-custom-icons" target="_self">Using Custom Icons</a>.</p>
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
