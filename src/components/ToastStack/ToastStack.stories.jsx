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

/* The text at the top of the Docs page, in place of the component's own comment */
const DESCRIPTION = `
Shows a list of [\`Toast\`](?path=/docs/components-toast--docs)s in a corner of the window, over the page. \`useToasts\` keeps the list
for you:

~~~jsx
import { Button, ToastStack, useToasts } from 'react-futuristic-retro-ui';

const App = () => {
  const { toasts, addToast, removeToast } = useToasts();
  const save = () => addToast('Course saved', { duration: 5000 });

  return (
    <>
      <Button onClick={save}>Save course</Button>
      <ToastStack toasts={toasts} onClose={removeToast} />
    </>
  );
};
~~~

- \`addToast\` takes the message and any of \`Toast\`'s props, and returns an \`id\` you can give to \`removeToast\`.
- \`position\` is \`top-right\`, \`top-left\`, \`bottom-right\` or \`bottom-left\`.
- \`limit\` is how many show at once, which is 3 unless you change it. Newer ones wait for room, and their time
  doesn't start until they're shown.
- Leave the stack on the page while it's empty, as screen readers only announce what's added to something
  already there.
- To keep it inside something else, such as a \`CrtScreen\`, put both in an element with \`position: relative\`,
  and set \`style={{ position: 'absolute' }}\` on the stack.

To keep the list yourself, leave out \`useToasts\`, and pass \`toasts\` as an array like
\`[{ id: 1, message: 'Course saved', duration: 5000 }]\`. An open \`Dialog\` covers the toasts.

Some people need longer to read, so don't use \`duration\` for anything they can't find again later.

Also accepts all native \`<div>\` attributes.
`;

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
      description: { component: DESCRIPTION },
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
