import PulsatingText from './PulsatingText';

const textStyle = { color: 'var(--fr-theme-300)', fontFamily: 'var(--fr-font-display)' };

const meta = {
  title: 'Components/PulsatingText',
  component: PulsatingText,
  args: { children: 'Hull breach detected' },
  argTypes: {
    children: {
      description: 'The text',
      control: 'text',
    },
    blur: {
      description: 'Adds a soft glow that pulses with the text',
      control: 'boolean',
    },
    id: {
      description: 'Id of the text, for targeting it in tests, styles or scripts',
      control: 'text',
    },
  },
  decorators: [
    (Story) => (
      <div style={textStyle}>
        <Story />
      </div>
    ),
  ],
};

export default meta;

export const Default = {};

export const WithoutBlur = {
  args: {
    blur: false
  }
};

/** It pulses from the color of the text around it. */
export const InsideText = {
  parameters: {
    docs: {
      source: {
        code: `import { PulsatingText } from 'react-futuristic-retro-ui';

<p>
  Reactor at 94%. <PulsatingText>Evacuate deck 7</PulsatingText> before the next cycle.
</p>`,
      },
    },
  },
  args: {
    children: 'Evacuate deck 7'
  },
  render: (args) => (
    <p>
      Reactor at 94%. <PulsatingText {...args} /> before the next cycle.
    </p>
  ),
};

/** Use it for just the lines that matter, so they stand out from the rest. */
export const LogError = {
  parameters: {
    docs: {
      source: {
        code: `import { PulsatingText } from 'react-futuristic-retro-ui';

<div>08:41:02 Airlock 3 sealed</div>
<div>08:41:09 <PulsatingText>ERROR: Coolant pump offline</PulsatingText></div>
<div>08:41:10 Switching to backup pump</div>`,
      },
    },
  },
  args: {
    children: 'ERROR: Coolant pump offline'
  },
  render: (args) => (
    <div style={{ color: 'var(--fr-theme-400)' }}>
      <div>08:41:02 Airlock 3 sealed</div>
      <div>08:41:09 <PulsatingText {...args} /></div>
      <div>08:41:10 Switching to backup pump</div>
    </div>
  ),
};
