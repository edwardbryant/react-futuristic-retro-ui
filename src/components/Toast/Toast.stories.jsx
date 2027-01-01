import { useState } from 'react';
import { expect, fn } from 'storybook/test';
import { withSounds } from '../../sounds/examples/withSounds';
import { Button } from '../Button';
import Toast from './Toast';

/* Removes the toast when it closes, as an app would, with a button to bring it back */
const ToastDemo = ({ onClose, ...args }) => {
  const [isShown, setIsShown] = useState(true);

  if (!isShown) return <Button onClick={() => setIsShown(true)}>Show again</Button>;
  return (
    <Toast
      {...args}
      onClose={() => {
        onClose?.();
        setIsShown(false);
      }}
    />
  );
};

/* The text at the top of the Docs page, in place of the component's own comment */
const DESCRIPTION = `
A short message that something happened, with a blinking dot. Your app shows it, and removes it
in \`onClose\`:

~~~jsx
import { useState } from 'react';
import { Toast } from 'react-futuristic-retro-ui';

const Inbox = ({ openMessage }) => {
  const [isShown, setIsShown] = useState(true);

  return isShown && (
    <Toast onClick={openMessage} onClose={() => setIsShown(false)}>1 new message</Toast>
  );
};
~~~

- \`onClick\` makes the message a button, which inverts when the mouse is over it. It doesn't close the toast, so do that in it too if you want to.
- \`duration\` closes it by itself after that many milliseconds, such as \`duration={5000}\`. A small timer
  replaces the close button, and shows how long is left. Time stops while the mouse or keyboard focus is on
  it, or the browser tab is hidden.
- \`variant\` is \`default\`, or \`accent\` for diagonal stripes that stand out more.
- \`active={false}\` makes the dot dim and steady. It doesn't blink for people who prefer reduced motion either.

It appears wherever you put it. To show toasts in a corner of the window, use [\`ToastStack\`](?path=/docs/components-toaststack--docs).

Some people need longer to read, so don't use \`duration\` for anything they can't find again later.

Also accepts all native \`<div>\` attributes.
`;

const meta = {
  title: 'Components/Toast',
  component: Toast,
  parameters: {
    docs: { description: { component: DESCRIPTION } },
  },
  args: {
    children: '1 new message',
    onClose: fn(),
  },
  argTypes: {
    children: {
      description: 'The message. Keep it to a few words',
      control: 'text',
    },
    onClick: {
      description: "Runs when the message is clicked, and makes it a button. Doesn't close the toast",
      control: false,
    },
    onClose: {
      description: "Runs when the close button is clicked, or when the time is up. Remove the toast in it. Without it, there's no close button",
      control: false,
    },
    duration: {
      description: 'How long until it closes by itself, in milliseconds. Shows a timer instead of the close button. The time stops while the mouse or keyboard focus is on it, or the browser tab is hidden',
      control: 'number',
    },
    variant: {
      description: "Visual style. 'accent' has diagonal stripes, to stand out more",
      control: 'select',
      options: ['default', 'accent'],
    },
    active: {
      description: 'Blinks the dot. Set to false for a dim, steady one, such as once the message has been read',
      control: 'boolean',
    },
    blur: {
      description: 'Adds a soft glow to the border, dot and text',
      control: 'boolean',
    },
    sound: {
      description: 'Plays sounds for its buttons, when inside a `SoundProvider`. Turn off to silence just this one',
      control: 'boolean',
    },
    id: {
      description: 'Id of the toast, for targeting it in tests, styles or scripts',
      control: 'text',
    },
  },
  render: (args) => <ToastDemo {...args} />,
};

export default meta;

export const Default = {
  args: {
    children: 'I think you left the toaster on!',
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('status')).toHaveTextContent('I think you left the toaster on!');
    await expect(canvas.getByRole('button', { name: 'Close' })).toBeVisible();
  },
};

/** Stands out more, for something important. */
export const Accent = {
  args: {
    variant: 'accent',
  },
};

/** With a `duration`, a timer replaces the close button. Time stops while the mouse is over it. */
export const Timed = {
  args: {
    duration: 8000,
  },
};

const ClickableDemo = (args) => {
  const [isOpen, setIsOpen] = useState(false);
  return isOpen ? (
    <Button onClick={() => setIsOpen(false)}>Message opened. Go back</Button>
  ) : (
    <ToastDemo {...args} onClick={() => setIsOpen(true)} />
  );
};

/** With `onClick`, the message is a button. It and the close button each invert when the mouse is over them. */
export const Clickable = {
  parameters: {
    docs: {
      source: {
        code: `import { Toast } from 'react-futuristic-retro-ui';

<Toast onClick={openMessage} onClose={hideToast}>1 new message</Toast>`,
      },
    },
  },
  render: (args) => <ClickableDemo {...args} />,
};

/** With `active` set to false, the dot is dim and doesn't blink. */
export const Inactive = {
  args: {
    active: false,
  },
};

export const LongMessage = {
  args: {
    children: 'The cargo bay doors have been open for more than 10 minutes',
    style: { maxWidth: 360 },
  },
};

export const WithoutBlur = {
  args: {
    blur: false,
  },
};

/**
 * Inside a `SoundProvider`, its buttons play the same sounds as `Button`. See
 * [SoundProvider](?path=/docs/components-soundprovider--docs) for all of the options.
 */
export const WithSounds = {
  parameters: {
    docs: {
      source: {
        code: `import { Toast } from 'react-futuristic-retro-ui';
import { SoundProvider } from 'react-futuristic-retro-ui/sounds';

<SoundProvider volume={0.3}>
  <Toast onClick={openMessage} onClose={hideToast}>1 new message</Toast>
</SoundProvider>`,
      },
    },
  },
  decorators: [withSounds({ volume: 0.3 })],
  render: (args) => <ClickableDemo {...args} />,
};
