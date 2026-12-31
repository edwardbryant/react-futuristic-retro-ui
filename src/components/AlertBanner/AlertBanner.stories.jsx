import { useState } from 'react';
import { expect } from 'storybook/test';
import Button from '../Button/Button';
import AlertBanner from './AlertBanner';

const meta = {
  title: 'Components/AlertBanner',
  component: AlertBanner,
  argTypes: {
    type: {
      description: 'How important it is, which sets the icon and style. `urgent` has exclamation marks instead of an icon. Screen readers announce `warning` and `urgent` right away',
      control: 'select',
      options: ['success', 'info', 'warning', 'urgent'],
    },
    title: {
      description: 'Short summary, shown before the message. It pulses between exclamation marks when the type is `urgent`',
      control: 'text',
    },
    children: {
      description: 'The message. It pulses with the title when the type is `urgent`',
      control: 'text',
    },
    onClose: {
      description: 'Called when the close button is clicked. Without it, there\'s no button. The banner doesn\'t hide itself',
      control: false,
    },
    blur: {
      description: 'Adds a soft glow to the border, icon and title',
      control: 'boolean',
    },
    sound: {
      description: 'Plays the close button\'s sounds, when inside a `SoundProvider`. Turn off to silence just this one',
      control: 'boolean',
    },
    id: {
      description: 'Id of the banner, for targeting it in tests, styles or scripts',
      control: 'text',
    },
  },
};

export default meta;

export const Success = {
  args: {
    type: 'success',
    title: 'Docking complete',
    children: 'All clamps are locked.'
  }
};

export const Info = {
  args: {
    type: 'info',
    title: 'Course updated',
    children: 'Arrival is now 6 days earlier.'
  }
};

export const Warning = {
  args: {
    type: 'warning',
    title: 'Low fuel',
    children: '12% left. Refuel at the next station.'
  }
};

export const Urgent = {
  args: {
    type: 'urgent',
    title: 'Hull breach',
    children: 'Deck 7 is losing pressure. Seal all airlocks.'
  }
};

/** The title and message wrap when there isn't room for one row. */
export const LongText = {
  args: {
    ...Urgent.args,
    children: 'Deck 7 is losing pressure. Seal all airlocks, put on a pressure suit and make your way to the nearest escape pod.',
    onClose: () => {}
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 360 }}>
        <Story />
      </div>
    ),
  ],
};

const ALERTS = [Success, Info, Warning, Urgent].map(({ args }) => args);

const ClosableDemo = (args) => {
  const [closed, setClosed] = useState([]);

  return (
    <div style={{ display: 'grid', justifyItems: 'start', gap: 16 }}>
      {ALERTS.filter(({ type }) => !closed.includes(type)).map((alert) => (
        <AlertBanner
          key={alert.type}
          {...args}
          {...alert}
          onClose={() => setClosed((current) => [...current, alert.type])}
        />
      ))}
      {closed.length > 0 && <Button size="small" onClick={() => setClosed([])}>Show again</Button>}
    </div>
  );
};

/** Pass `onClose` to add a close button, and stop showing the banner when it's called. */
export const Closable = {
  parameters: {
    docs: {
      source: {
        code: `import { useState } from 'react';
import { AlertBanner } from 'react-futuristic-retro-ui';

const FuelWarning = () => {
  const [isOpen, setIsOpen] = useState(true);
  if (!isOpen) return null;

  return (
    <AlertBanner type="warning" title="Low fuel" onClose={() => setIsOpen(false)}>
      12% left. Refuel at the next station.
    </AlertBanner>
  );
};`,
      },
    },
  },
  render: (args) => <ClosableDemo {...args} />,
};

/* Only a test, so it isn't shown in Storybook. Its clicks would make sounds each time the story opened. */
export const ClosingAndReopening = {
  tags: ['!dev', '!autodocs'],
  render: Closable.render,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getAllByRole('button', { name: 'Close' })[0]);
    await expect(canvas.queryByText('Docking complete')).not.toBeInTheDocument();
    await expect(canvas.getByText('Course updated')).toBeInTheDocument();
    await userEvent.click(canvas.getByRole('button', { name: 'Show again' }));
    await expect(canvas.getByText('Docking complete')).toBeInTheDocument();
  },
};
