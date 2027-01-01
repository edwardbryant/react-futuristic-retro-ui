import { Button } from '../components/Button';
import { IconButton } from '../components/IconButton';
import { CloseIcon } from '../icons';
import SoundProvider from './SoundProvider';
import blipSound from './files/blip.wav';
import tickSound from './files/tick.wav';

/* The text at the top of the Docs page, in place of the component's own comment */
const DESCRIPTION = `
Turns on sounds for the components inside it. It has its own import, and every prop is optional:

~~~jsx
import { SoundProvider } from 'react-futuristic-retro-ui/sounds';

<SoundProvider volume={0.3} muted={false} sounds={{ hover: null }}>
  <App />
</SoundProvider>
~~~

- \`volume\` goes from \`0\` to \`1\`.
- \`muted\` turns every sound off.
- \`sounds\` replaces built-in sounds with your own audio files, or turns them off with \`null\`.

See [Sounds](?path=/story/sounds--sounds) to hear each one, and for how to use your own.
`;

const meta = {
  title: 'Components/SoundProvider',
  component: SoundProvider,
  parameters: {
    docs: { description: { component: DESCRIPTION } },
  },
  args: { volume: 0.3, muted: false },
  argTypes: {
    volume: {
      description: 'From 0 (silent) to 1 (loudest)',
      control: { type: 'range', min: 0, max: 1, step: 0.1 },
    },
    muted: {
      description: 'Turns all sounds off',
      control: 'boolean',
    },
    sounds: {
      description: 'URLs of audio files to play instead of the built-in sounds, as `click`, `hover`, `slide`, `turn`, `ping`, `progress`, `complete` and `line`. `null` turns that sound off',
      control: false,
    },
    children: {
      description: 'The part of the page with sounds, usually the whole app',
      control: false,
    },
  },
};

export default meta;

const rowStyle = { display: 'flex', alignItems: 'center', gap: 16 };

/** Click a button to hear it. Hovering is silent until the first click or key press on the page. */
export const Default = {
  parameters: {
    docs: {
      source: {
        code: `import { SoundProvider } from 'react-futuristic-retro-ui/sounds';

<SoundProvider volume={0.3} muted={false}>
  <App />
</SoundProvider>`,
      },
    },
  },
  render: (args) => (
    <SoundProvider {...args}>
      <div style={rowStyle}>
        <Button>Launch</Button>
        <IconButton accessibleLabel="Close">
          <CloseIcon />
        </IconButton>
      </div>
    </SoundProvider>
  ),
};

/** Pass the URLs of your audio files in `sounds`. Any you leave out keep the built-in sound. */
export const CustomSounds = {
  parameters: {
    docs: {
      source: {
        code: `import { SoundProvider } from 'react-futuristic-retro-ui/sounds';
import clickSound from './click.wav';
import hoverSound from './hover.wav';

<SoundProvider sounds={{ click: clickSound, hover: hoverSound }}>
  <App />
</SoundProvider>`,
      },
    },
  },
  args: {
    sounds: { click: blipSound, hover: tickSound }
  },
  render: Default.render,
};
