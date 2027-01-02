import { Background } from '../components/Background';
import { Button } from '../components/Button';
import { Content } from '../components/Content';
import { Divider } from '../components/Divider';
import { IconButton } from '../components/IconButton';
import { CloseIcon } from '../icons';
import { SoundProvider } from '../sounds';
import blipSound from '../sounds/files/blip.wav';
import tickSound from '../sounds/files/tick.wav';
import { useSound } from '../sounds/useSound';
import GetInvolved from './GetInvolved';
import { getPageProps } from './getPageProps';
import styles from './TextPage.module.css';

const meta = {
  title: 'Sounds',
  // A whole page rather than a component, so it has no Docs page or controls
  tags: ['!autodocs'],
  parameters: {
    layout: 'fullscreen',
    controls: { disable: true },
  },
};

export default meta;

const BASIC = `import { SoundProvider } from 'react-futuristic-retro-ui/sounds';

<SoundProvider volume={0.3} muted={false}>
  <App />
</SoundProvider>`;

const ONE_OFF = '<Button sound={false}>Launch</Button>';

const CUSTOM = `import clickSound from './click.wav';

<SoundProvider sounds={{ click: clickSound, hover: null }}>
  <App />
</SoundProvider>`;

const ONE_BUTTON = `<SoundProvider>
  <Button>Built-in sounds</Button>
  <SoundProvider sounds={{ click: clickSound, hover: hoverSound }}>
    <Button variant="accent">Custom sounds</Button>
  </SoundProvider>
</SoundProvider>`;

const HOOK = `import { useSound } from 'react-futuristic-retro-ui';

const Hatch = ({ sound = true, onOpen }) => {
  const playSound = useSound(sound);

  const handleClick = () => {
    playSound('click');
    onOpen();
  };

  const handlePointerEnter = (event) => {
    if (event.pointerType === 'mouse') playSound('hover');
  };

  return <button onClick={handleClick} onPointerEnter={handlePointerEnter}>Open hatch</button>;
};`;

/*
 * Every name that SoundProvider's `sounds` accepts. `versions` is for the ones that depend on the
 * component, with the built-in sound that each component asks for.
 */
const SOUNDS = [
  {
    name: 'click',
    use: 'A button or switch is clicked, a Table is sorted or one of its rows opens, a PanelSwitcher panel is chosen, or a SingleSelect or TimeSelect menu opens or an option is chosen',
  },
  {
    name: 'hover',
    use: 'A mouse moves onto a button, a switch, the list in PanelSwitcher, or a Table heading or row that can be clicked',
  },
  {
    name: 'slide',
    use: 'FaderHorizontal or FaderVertical moves',
  },
  {
    name: 'turn',
    use: 'Knob turns past a notch',
  },
  {
    name: 'ping',
    use: 'Radar finishes a sweep',
  },
  {
    name: 'line',
    use: 'A line appears in Terminal',
  },
  {
    name: 'progress',
    use: 'A progress component moves forward',
    versions: [
      { label: 'ProgressBasic', builtIn: 'tick' },
      { label: 'ProgressModules', builtIn: 'progress' },
      { label: 'ProgressTravel', builtIn: 'tick' },
    ],
  },
  {
    name: 'complete',
    use: 'A progress component reaches the end',
    versions: [
      { label: 'ProgressBasic', builtIn: 'relay' },
      { label: 'ProgressModules', builtIn: 'airlock' },
      { label: 'ProgressTravel', builtIn: 'spinDown' },
    ],
  },
];

const rowStyle = { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 };

const PlayButton = ({ name, builtIn, label = 'Play' }) => {
  const playSound = useSound();

  // Its own sounds are off, so only the one it's for is heard
  return (
    <Button
      size="small"
      sound={false}
      aria-label={`${label} ${name} sound`}
      onClick={() => playSound(name, builtIn)}
    >
      {label}
    </Button>
  );
};

const SoundsTable = () => (
  <table>
    <thead>
      <tr>
        <th scope="col">Name</th>
        <th scope="col">Plays when</th>
        <th scope="col">Listen</th>
      </tr>
    </thead>
    <tbody>
      {SOUNDS.map(({ name, use, versions = [{}] }) => (
        <tr key={name}>
          <td><code>{name}</code></td>
          <td>{use}</td>
          <td>
            <div style={rowStyle}>
              {versions.map((version) => (
                <PlayButton key={version.label ?? name} name={name} {...version} />
              ))}
            </div>
          </td>
        </tr>
      ))}
    </tbody>
  </table>
);

/* The examples have their own SoundProvider, so they work even when the toolbar's Sound menu is off */
const SoundsPage = ({ globals }) => (
  <main>
    <Background variant="stars">
      <header>
        <Content font="readable" className={styles.TextPage__content}>
          <h1>Sounds</h1>
          <p>Optional clicks, ticks and clunks for the components, which you can swap for your own.</p>
        </Content>
      </header>
    </Background>
    <Divider variant="accent" />
    <Content font="readable" className={styles.TextPage__content}>
      <section>
        <h2>Turning Sounds On</h2>
        <p>Sounds are off by default. To turn them on, wrap your app in <code>SoundProvider</code>, which is a separate import so other apps never load it:</p>
        <pre><code>{BASIC}</code></pre>
        <SoundProvider>
          <p style={rowStyle}>
            <Button>Launch</Button>
            <IconButton accessibleLabel="Close"><CloseIcon /></IconButton>
          </p>
        </SoundProvider>
        <p>Browsers block audio until someone first clicks or presses a key on the page, so any sound before that is silent.</p>
        <p>The <a {...getPageProps('/docs/components-soundprovider--docs', globals)}>SoundProvider</a> page lists its props. To hear sounds on the other pages of this Storybook, use the Sound menu in the toolbar.</p>
      </section>
      <section>
        <h2>Turning Sounds Off</h2>
        <p>To silence everything, such as from a setting in your app, set <code>muted</code> on <code>SoundProvider</code>. To silence just one component, set <code>sound</code> to <code>false</code> on it:</p>
        <pre><code>{ONE_OFF}</code></pre>
      </section>
      <section>
        <h2 id="built-in-sounds">Built-in Sounds</h2>
        <SoundProvider>
          <SoundsTable />
        </SoundProvider>
        <p>The <code>slide</code>, <code>turn</code>, <code>ping</code>, <code>progress</code> and <code>complete</code> sounds play 25% quieter than the <code>volume</code> you set, as they can repeat a lot. That includes your own files.</p>
      </section>
      <section>
        <h2>Using Custom Sounds</h2>
        <p>To use your own audio files, pass their URLs in <code>sounds</code>, using the names in <a href="#built-in-sounds" target="_self">Built-in Sounds</a>. Leave one out to keep the built-in sound, or set it to <code>null</code> to turn it off:</p>
        <pre><code>{CUSTOM}</code></pre>
        <SoundProvider sounds={{ click: blipSound, hover: null }}>
          <p style={rowStyle}><Button>Launch</Button></p>
        </SoundProvider>
        <ul>
          <li><strong>Use short files.</strong> A file starts again from the beginning each time it plays, so a long one is cut off when it repeats.</li>
          <li><strong>Use a format that browsers can play,</strong> such as WAV or MP3.</li>
          <li><strong>Progress files are shared.</strong> Your <code>progress</code> or <code>complete</code> file replaces the built-in ones for all three progress components.</li>
        </ul>
        <h3>Changing One Component</h3>
        <p>Components use the closest <code>SoundProvider</code> around them, so give one its own to change just that one:</p>
        <pre><code>{ONE_BUTTON}</code></pre>
        <SoundProvider>
          <p style={rowStyle}>
            <Button>Built-in sounds</Button>
            <SoundProvider sounds={{ click: tickSound, hover: blipSound }}>
              <Button variant="accent">Custom sounds</Button>
            </SoundProvider>
          </p>
        </SoundProvider>
        <p>The inner one doesn&apos;t inherit <code>volume</code>, <code>muted</code> or <code>sounds</code> from the one outside it, so set those on both.</p>
      </section>
      <section>
        <h2>Adding Sounds to Your Own Components</h2>
        <p>The <code>useSound</code> hook returns a function that plays any of the <a href="#built-in-sounds" target="_self">built-in sounds</a> by name. It follows the closest <code>SoundProvider</code>, including your custom sounds, and is silent without one:</p>
        <pre><code>{HOOK}</code></pre>
        <p>Pass <code>false</code> to <code>useSound</code> to turn it off, such as from your component&apos;s own <code>sound</code> prop. Only play <code>hover</code> for a mouse, as touch screens report a tap as a hover too.</p>
      </section>
    </Content>
    <GetInvolved />
  </main>
);

/* Has the same name as its group, so Storybook shows one item in the sidebar instead of two */
export const Sounds = {
  render: (args, { globals }) => <SoundsPage globals={globals} />,
};
