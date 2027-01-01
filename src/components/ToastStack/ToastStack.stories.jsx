import { useEffect, useRef } from 'react';
import { expect } from 'storybook/test';
import { Button } from '../Button';
import ToastStack from './ToastStack';
import { useToasts } from './useToasts';

const MESSAGES = ['1 new message', 'Course saved', 'Airlock sealed', 'Signal found'];

/* Starts with some toasts already there, and adds more with a button. Keeps to its own box, not the window. */
const ToastStackDemo = ({ start = 2, duration, ...args }) => {
  const { toasts, addToast, removeToast } = useToasts();
  const countRef = useRef(0);

  const add = () => {
    addToast(MESSAGES[countRef.current % MESSAGES.length], { duration });
    countRef.current += 1;
  };

  useEffect(() => {
    while (countRef.current < start) add();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- Only for the first time it's shown
  }, []);

  return (
    <div style={{ position: 'relative', display: 'grid', placeItems: 'center', height: 320 }}>
      <Button onClick={add}>Add a toast</Button>
      <ToastStack {...args} toasts={toasts} onClose={removeToast} style={{ position: 'absolute' }} />
    </div>
  );
};

const meta = {
  title: 'Components/ToastStack',
  component: ToastStack,
  argTypes: {
    toasts: {
      description: "The toasts, oldest first. Each has its own `id` and a `message`, and can have any of `Toast`'s other props, such as `duration`, `variant` and `onClick`",
      control: false,
    },
    onClose: {
      description: 'Runs when a toast is closed or its time is up, with its `id`. Remove it from `toasts` in it',
      control: false,
    },
    position: {
      description: "Which corner it's in",
      control: 'select',
      options: ['top-right', 'top-left', 'bottom-right', 'bottom-left'],
    },
    limit: {
      description: 'The most to show at once',
      control: { type: 'number', min: 1 },
    },
    accessibleLabel: {
      description: "Names the list for screen readers. Isn't shown on screen",
      control: 'text',
    },
    id: {
      description: 'Id of the list, for targeting it in tests, styles or scripts',
      control: 'text',
    },
  },
  parameters: {
    docs: {
      source: {
        code: `import { Button, ToastStack, useToasts } from 'react-futuristic-retro-ui';

const App = () => {
  const { toasts, addToast, removeToast } = useToasts();

  return (
    <>
      <Button onClick={() => addToast('Course saved')}>Add a toast</Button>
      <ToastStack toasts={toasts} onClose={removeToast} />
    </>
  );
};`,
      },
    },
  },
  render: (args) => <ToastStackDemo {...args} />,
};

export default meta;

/** In your app, it's in the corner of the window. These examples keep it in their own box. */
export const Default = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('log', { name: 'Notifications' })).toHaveTextContent('1 new message');
  },
};

/** With a `duration`, each one closes by itself. */
export const Timed = {
  args: {
    duration: 8000,
  },
};

export const BottomLeft = {
  args: {
    position: 'bottom-left',
  },
};

/** Once it's full, newer ones wait. There are four here, so close one to see the next. */
export const Limit = {
  args: {
    start: 4,
    limit: 2,
  },
};
