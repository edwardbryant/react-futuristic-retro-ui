import { Button } from '../components/Button';
import { IconButton } from '../components/IconButton';
import { CloseIcon } from '../icons';
import SoundProvider from './SoundProvider';
import blipSound from './files/blip.wav';
import tickSound from './files/tick.wav';

const meta = {
  title: 'Sounds/SoundProvider',
  component: SoundProvider,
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

/**
 * Plays a sound when a button is clicked, and when a mouse moves onto it. `ProgressBasic`,
 * `ProgressModules` and `ProgressTravel` also have sounds, for `progress` as they go and
 * `complete` when they're done, the faders have `slide` and `Knob` has `turn` as they move, `Radar` has `ping` each time it sweeps around, and `Terminal` has one for each `line`. Browsers block sound until the first click or key press on the page, so hovering is
 * silent before that.
 *
 * It's a separate import, so apps that don't use sounds never load it.
 */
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

/**
 * Pass the URLs of your own audio files in `sounds`. The names are `click`, `hover`,
 * `slide`, `turn`, `ping`, `progress`, `complete` and `line`. Leave one out to keep the built-in sound, or set it to `null` to
 * turn it off.
 */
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

/**
 * Components use the closest `SoundProvider` around them, so give a button its own to change just
 * that one. Here the second button has its own hover and click sounds. Any sound you leave out
 * is the built-in one, and `volume` and `muted` aren't inherited from the provider outside it.
 */
export const DifferentSoundForOneButton = {
  parameters: {
    docs: {
      source: {
        code: `import { Button } from 'react-futuristic-retro-ui';
import { SoundProvider } from 'react-futuristic-retro-ui/sounds';
import clickSound from './click.wav';
import hoverSound from './hover.wav';

<SoundProvider>
  <Button>Built-in sounds</Button>
  <SoundProvider sounds={{ click: clickSound, hover: hoverSound }}>
    <Button variant="accent">Custom sounds</Button>
  </SoundProvider>
</SoundProvider>`,
      },
    },
  },
  render: (args) => (
    <SoundProvider {...args}>
      <div style={rowStyle}>
        <Button>Built-in sounds</Button>
        <SoundProvider {...args} sounds={{ click: tickSound, hover: blipSound }}>
          <Button variant="accent">Custom sounds</Button>
        </SoundProvider>
      </div>
    </SoundProvider>
  ),
};
