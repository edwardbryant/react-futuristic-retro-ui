import { useState } from 'react';
import { expect, fn, userEvent, waitFor } from 'storybook/test';
import { withSounds } from '../../sounds/examples/withSounds';
import { Button } from '../Button';
import { SingleSelect } from '../SingleSelect';
import { TextInput } from '../TextInput';
import { Tooltip } from '../Tooltip';
import Dialog from './Dialog';

/* Each story starts closed, so it doesn't cover the Docs page. The footer can be a function that gets close. */
const DialogDemo = ({ buttonText = 'Open', footer, onClose, startsOpen = false, ...args }) => {
  const [isOpen, setIsOpen] = useState(startsOpen);
  const close = () => setIsOpen(false);

  return (
    <>
      <Button onClick={() => setIsOpen(true)}>{buttonText}</Button>
      <Dialog
        {...args}
        open={isOpen}
        onClose={onClose === null ? undefined : () => {
          onClose?.();
          close();
        }}
        footer={typeof footer === 'function' ? footer(close) : footer}
      />
    </>
  );
};

/* The text at the top of the Docs page, in place of the component's own comment */
const DESCRIPTION = `
A window over the page, for a question or a short form. It looks like a \`Panel\`, and nothing
behind it can be used until it's closed.

~~~jsx
import { useState } from 'react';
import { Button, Dialog } from 'react-futuristic-retro-ui';

const Cargo = () => {
  const [isOpen, setIsOpen] = useState(false);
  const close = () => setIsOpen(false);

  return (
    <>
      <Button onClick={() => setIsOpen(true)}>Jettison cargo</Button>
      <Dialog
        open={isOpen}
        onClose={close}
        title="Jettison the cargo?"
        footer={<Button autoFocus onClick={close}>Keep it</Button>}
      >
        <p>All 40 containers will be lost.</p>
      </Dialog>
    </>
  );
};
~~~

- \`onClose\` runs when people press the close button or Escape. Clicking outside doesn't close it, so a
  stray click can't lose what they've typed. A small line at the bottom reminds people of the Escape key.
- Without \`onClose\`, there's no close button or reminder, and people have to use a button you provide.
- \`autoFocus\` picks the field or button to start on. For a risky question, use the safe answer.
- \`variant\` is \`default\` or \`accent\`, which look the same as \`Panel\`'s.
- Whatever is in the \`footer\` is on the right. Set \`footerAlign="left"\` to move it.
- The content is removed when it closes, so a form in it starts fresh each time.

Your [hotkeys](?path=/docs/components-button--docs) keep working behind it, so turn off any that shouldn't with \`enabled: !isOpen\`.

The content scrolls if it's too tall. Also accepts all native \`<dialog>\` attributes.
`;

const meta = {
  title: 'Components/Dialog',
  component: Dialog,
  args: {
    title: 'Dock with station',
    children: <p>The station is ready for you at bay 4. Docking takes about 10 minutes.</p>,
  },
  argTypes: {
    open: {
      description: "Whether it's showing. Your app keeps track of this",
      control: false,
    },
    onClose: {
      description: "Runs when people press the close button or Escape. Set `open` to false in it. Without it, there's no close button and Escape does nothing, so they have to use a button you provide",
      control: false,
    },
    children: {
      description: 'The content',
      control: false,
    },
    title: {
      description: 'Heading shown at the top, which also names it for screen readers',
      control: 'text',
    },
    accessibleLabel: {
      description: "Names it for screen readers, instead of the `title`. Isn't shown on screen. Needed if there's no `title`",
      control: 'text',
    },
    headingLevel: {
      description: "Level of the title's heading, to fit the page's outline. Doesn't change its size",
      control: 'select',
      options: [1, 2, 3, 4, 5, 6],
    },
    footer: {
      description: 'Shown at the bottom, such as buttons. Stays in view while the content scrolls',
      control: false,
    },
    footerAlign: {
      description: "Which side the footer's content is on",
      control: 'inline-radio',
      options: ['left', 'right'],
    },
    variant: {
      description: "Visual style, the same as Panel's",
      control: 'select',
      options: ['default', 'accent'],
    },
    width: {
      description: 'Width in pixels, or as a CSS length. 480 pixels by default, and never wider than the window',
      control: 'number',
    },
    blur: {
      description: 'Adds a soft glow to the border and title',
      control: 'boolean',
    },
    sound: {
      description: "Plays the close button's sounds, when inside a `SoundProvider`. Turn off to silence just this one",
      control: 'boolean',
    },
    id: {
      description: 'Id of the dialog, for targeting it in tests, styles or scripts',
      control: 'text',
    },
  },
  parameters: {
    docs: {
      description: { component: DESCRIPTION },
      canvas: { sourceState: 'none' },
    },
  },
  render: (args) => <DialogDemo {...args} />,
};

export default meta;

/** Your app keeps track of whether it's open. The close button and Escape both run `onClose`. */
export const Default = {
  parameters: {
    docs: {
      canvas: { sourceState: 'hidden' },
      source: {
        code: `import { useState } from 'react';
import { Button, Dialog } from 'react-futuristic-retro-ui';

const Docking = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setIsOpen(true)}>Open</Button>
      <Dialog open={isOpen} onClose={() => setIsOpen(false)} title="Dock with station">
        <p>The station is ready for you at bay 4. Docking takes about 10 minutes.</p>
      </Dialog>
    </>
  );
};`,
      },
    },
  },
};

export const Accent = {
  args: {
    variant: 'accent',
  },
};

/** For a question, put the answers in the `footer`. `autoFocus` starts on the safe one. */
export const Confirmation = {
  args: {
    buttonText: 'Jettison cargo',
    title: 'Jettison the cargo?',
    children: <p>All 40 containers will be lost. You can't undo this.</p>,
    footer: (close) => (
      <>
        <Button autoFocus onClick={close}>Keep it</Button>
        <Button variant="accent" onClick={close}>Jettison</Button>
      </>
    ),
  },
  parameters: {
    docs: {
      canvas: { sourceState: 'hidden' },
      source: {
        code: `<Dialog
  open={isOpen}
  onClose={close}
  title="Jettison the cargo?"
  footer={
    <>
      <Button autoFocus onClick={close}>Keep it</Button>
      <Button variant="accent" onClick={jettison}>Jettison</Button>
    </>
  }
>
  <p>All 40 containers will be lost. You can't undo this.</p>
</Dialog>`,
      },
    },
  },
};

export const FooterOnLeft = {
  args: {
    footerAlign: 'left',
    footer: (close) => <Button onClick={close}>Dock</Button>,
  },
};

/** Without `onClose`, there's no close button and Escape does nothing. Always give people a button. */
export const MustChoose = {
  args: {
    onClose: null,
    title: 'Who has the bridge?',
    children: <p>Someone has to be in command before the ship can leave.</p>,
    footer: (close) => (
      <>
        <Button onClick={close}>Ripley</Button>
        <Button onClick={close}>Dallas</Button>
      </>
    ),
  },
};

/** It starts fresh each time, as the content is removed when it closes. */
export const WithForm = {
  args: {
    buttonText: 'New log entry',
    title: 'New log entry',
    children: (
      <div style={{ display: 'grid', gap: 16 }}>
        <TextInput title="Summary" autoFocus />
        <SingleSelect title="Deck" options={['Bridge', 'Cargo bay', 'Engine room', 'Medical']} />
      </div>
    ),
    footer: (close) => <Button onClick={close}>Save</Button>,
  },
};

const paragraphs = Array.from({ length: 20 }, (_, index) => (
  <p key={index}>{index + 1}. Check that every seal on deck {index + 1} is closed before leaving.</p>
));

/** The title and footer stay in view while the content scrolls. */
export const LongContent = {
  args: {
    title: 'Departure checklist',
    children: paragraphs,
    footer: (close) => <Button onClick={close}>Done</Button>,
  },
};

export const Wide = {
  args: {
    width: 800,
  },
};

export const WithoutBlur = {
  args: {
    blur: false,
  },
};

/**
 * Inside a `SoundProvider`, the close button sounds like any other button. See
 * [SoundProvider](?path=/docs/components-soundprovider--docs) for all of the options.
 */
export const WithSounds = {
  decorators: [withSounds({ volume: 0.3 })],
};

const isOpen = (dialog) => dialog.matches(':modal');

/* Only a test, so it isn't shown in Storybook */
export const Closing = {
  tags: ['!dev', '!autodocs'],
  args: {
    onClose: fn(),
  },
  play: async ({ args, canvas, canvasElement }) => {
    const button = canvas.getByRole('button', { name: 'Open' });
    const dialog = canvasElement.querySelector('dialog');
    await expect(dialog).toBeEmptyDOMElement();

    await userEvent.click(button);
    await expect(isOpen(dialog)).toBe(true);
    await expect(canvas.getByRole('dialog', { name: 'Dock with station' })).toBeVisible();
    await expect(dialog).toHaveTextContent(/\[ESC\] to Close$/);
    await expect(dialog).toHaveFocus();
    await userEvent.click(canvas.getByRole('button', { name: 'Close' }));
    await expect(isOpen(dialog)).toBe(false);
    await expect(args.onClose).toHaveBeenCalledOnce();
    // The focus goes back to where it was
    await expect(button).toHaveFocus();
    await expect(dialog).toBeEmptyDOMElement();

    // What the browser sends for Escape. A test can't press the real key.
    await userEvent.click(button);
    dialog.dispatchEvent(new Event('cancel', { cancelable: true }));
    await waitFor(() => expect(isOpen(dialog)).toBe(false));
    await expect(args.onClose).toHaveBeenCalledTimes(2);

    // As a form with method="dialog" does
    await userEvent.click(button);
    dialog.close();
    await waitFor(() => expect(args.onClose).toHaveBeenCalledTimes(3));
    await userEvent.click(button);
    await expect(isOpen(dialog)).toBe(true);
  },
};

/* Only a test, so it isn't shown in Storybook */
export const Confirming = {
  tags: ['!dev', '!autodocs'],
  args: {
    ...Confirmation.args,
    onClose: null,
  },
  play: async ({ canvas, canvasElement }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Jettison cargo' }));
    const dialog = canvas.getByRole('dialog', { name: 'Jettison the cargo?' });
    await expect(canvas.getByRole('button', { name: 'Keep it' })).toHaveFocus();
    await expect(canvas.queryByRole('button', { name: 'Close' })).not.toBeInTheDocument();

    // It has no onClose, so the browser can't close it either
    dialog.dispatchEvent(new Event('cancel', { cancelable: true }));
    await expect(isOpen(dialog)).toBe(true);
    dialog.close();
    await waitFor(() => expect(isOpen(dialog)).toBe(true));
    await userEvent.click(canvas.getByRole('button', { name: 'Keep it' }));
    await expect(isOpen(canvasElement.querySelector('dialog'))).toBe(false);
  },
};

/* Only a test, so it isn't shown in Storybook */
export const Form = {
  tags: ['!dev', '!autodocs'],
  args: WithForm.args,
  play: async ({ canvas }) => {
    const button = canvas.getByRole('button', { name: 'New log entry' });
    await userEvent.click(button);
    await expect(canvas.getByRole('textbox')).toHaveFocus();
    await userEvent.type(canvas.getByRole('textbox'), 'Leak');
    await userEvent.click(canvas.getByRole('combobox'));
    await userEvent.click(canvas.getByRole('option', { name: 'Medical' }));
    await expect(canvas.getByRole('combobox')).toHaveTextContent('Medical');
    await userEvent.click(canvas.getByRole('button', { name: 'Save' }));
    await userEvent.click(button);
    await expect(canvas.getByRole('textbox')).toHaveValue('');
  },
};

/* Only a test, so it isn't shown in Storybook */
export const Scrolling = {
  tags: ['!dev', '!autodocs'],
  args: {
    ...LongContent.args,
    startsOpen: true,
    style: { maxHeight: 300 },
  },
  play: async ({ canvas }) => {
    const dialog = await canvas.findByRole('dialog');
    const content = dialog.querySelector('[class*="Dialog__content"]');
    await waitFor(() => expect(content).toHaveAttribute('tabindex', '0'));
    const { bottom, height, right } = dialog.getBoundingClientRect();
    await expect(height).toBeLessThanOrEqual(300);
    const footer = canvas.getByRole('button', { name: 'Done' }).getBoundingClientRect();
    await expect(footer.bottom).toBeLessThanOrEqual(bottom);
    // On the right by default
    await expect(right - footer.right).toBeLessThan(30);
  },
};

/* Only for trying the real Escape key with a menu and a tooltip open, so it isn't shown in Storybook */
export const Nested = {
  tags: ['!dev', '!autodocs'],
  args: {
    startsOpen: true,
    children: (
      <>
        <SingleSelect title="Deck" options={['Bridge', 'Medical']} />
        <Tooltip>Decks are numbered from the top.</Tooltip>
      </>
    ),
  },
};
