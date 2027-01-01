import { useRef, useState } from 'react';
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

const meta = {
  title: 'Components/Toast',
  component: Toast,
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

const MESSAGES = ['1 new message', 'Course saved', 'Airlock sealed', 'Signal found'];

const StackDemo = () => {
  const [toasts, setToasts] = useState([]);
  const nextId = useRef(0);

  const add = () => {
    const id = nextId.current;
    nextId.current += 1;
    setToasts((current) => [...current, { id, text: MESSAGES[id % MESSAGES.length] }]);
  };
  const remove = (id) => setToasts((current) => current.filter((toast) => toast.id !== id));

  return (
    <div style={{ position: 'relative', minHeight: 260 }}>
      <Button onClick={add}>Add a toast</Button>
      <div style={{ position: 'absolute', top: 0, right: 0, display: 'grid', justifyItems: 'end', gap: 8 }}>
        {toasts.map(({ id, text }) => (
          <Toast key={id} duration={5000} onClose={() => remove(id)}>{text}</Toast>
        ))}
      </div>
    </div>
  );
};

/** Your app decides where they go. Here, new ones are added to a list in the corner. */
export const InACorner = {
  args: {
    onClose: undefined,
  },
  parameters: {
    controls: { disable: true },
    docs: {
      source: {
        code: `import { Toast } from 'react-futuristic-retro-ui';

<div style={{ position: 'fixed', top: 16, right: 16, display: 'grid', justifyItems: 'end', gap: 8 }}>
  {toasts.map(({ id, text }) => (
    <Toast key={id} duration={5000} onClose={() => remove(id)}>{text}</Toast>
  ))}
</div>`,
      },
    },
  },
  render: () => <StackDemo />,
};

export const WithoutBlur = {
  args: {
    blur: false,
  },
};

/**
 * Inside a `SoundProvider`, its buttons play the same sounds as `Button`. See
 * [SoundProvider](?path=/docs/sounds-soundprovider--docs) for all of the options.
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
