import { useState } from 'react';
import { expect, fn, userEvent } from 'storybook/test';
import * as icons from '../../icons';
import { AddIcon } from '../../icons';
import { useHotkey } from '../../hotkeys/useHotkey';
import blipSound from '../../sounds/files/blip.wav';
import { withSounds } from '../../sounds/examples/withSounds';
import Button from './Button';

/* The text at the top of the Docs page, in place of the component's own comment */
const DESCRIPTION = `
A text button for actions, with an optional icon, hotkey label and loading state. With an \`href\`, it's a link
that looks the same. Also accepts all native \`<button>\` attributes.

### Links

To go to another page, give it an \`href\`. It looks the same, but is a real link, so people can open it in a new
tab or copy its address:

~~~jsx
<Button href="/crew">View crew</Button>
~~~

It then accepts native \`<a>\` attributes too, such as \`target\`. For actions on the page, leave out the \`href\`
and use \`onClick\`.

### Hotkeys

The \`hotkey\` prop only shows a label. To make the key work, use the \`useHotkey\` hook with the same key:

~~~jsx
import { Button, useHotkey } from 'react-futuristic-retro-ui';

useHotkey('F2', handleSave, { enabled: !saving });

<Button hotkey="F2" loading={saving} onClick={handleSave}>Save</Button>
~~~

It works anywhere on the page. If two parts of the page use the same key, such as a dialog over a form, set
\`enabled: false\` on the one that shouldn't respond. While someone is typing in a field, only \`ESC\`, F keys,
and \`CTRL\` or \`CMD\` combinations work.
`;

const meta = {
  title: 'Components/Button',
  component: Button,
  parameters: {
    docs: { description: { component: DESCRIPTION } },
  },
  args: { children: 'Launch' },
  argTypes: {
    variant: {
      description: 'Visual style of the button',
      control: 'select',
      options: ['default', 'accent', 'ghost', 'bracket'],
    },
    size: {
      description: 'Size of the button',
      control: 'select',
      options: ['small', 'medium', 'large'],
    },
    blur: {
      description: 'Adds a soft glow to the text and border',
      control: 'boolean',
    },
    flicker: {
      description: 'Adds a subtle brightness flicker',
      control: 'boolean',
    },
    sound: {
      description: 'Plays sounds, when inside a `SoundProvider`. Turn off to silence just this one',
      control: 'boolean',
    },
    hotkey: {
      description: 'Key shown before the label. Label only: it does not listen for the key',
      control: 'text',
    },
    icon: {
      description: 'Icon shown before the text. For a button with only an icon, use IconButton',
      control: 'select',
      options: ['None', ...Object.keys(icons)],
      mapping: {
        None: undefined,
        ...Object.fromEntries(Object.entries(icons).map(([name, Icon]) => [name, <Icon key={name} />])),
      },
    },
    loading: {
      description: 'Shows a loader and ignores clicks, without changing size',
      control: 'boolean',
    },
    id: {
      description: 'Id of the button, for targeting it in tests, styles or scripts',
      control: 'text',
    },
    href: {
      description: 'Address to go to. Makes it a link, which also accepts native `<a>` attributes such as `target`. For actions on the page, leave it out and use `onClick`',
      control: 'text',
    },
    disabled: {
      description: 'Dims the button and stops it being used. Works on links too',
      control: 'boolean',
    },
    // Logs clicks in the Actions panel. As an arg, it would show up in the Docs code examples.
    onClick: { action: 'click' },
  },
};

export default meta;

export const Default = {};

export const Accent = {
  args: {
    variant: 'accent'
  }
};

export const Ghost = {
  args: {
    variant: 'ghost'
  }
};

export const Bracket = {
  args: {
    variant: 'bracket'
  }
};

export const WithIcon = {
  args: {
    icon: <AddIcon />,
    children: 'Add crew'
  }
};

/** Tab to the button to see its focus ring. Mouse clicks don't normally show it. */
export const Focused = {
  play: ({ canvas }) => {
    canvas.getByRole('button').focus();
  },
};

/* With an `href`, it's a real link, so people can open it in a new tab or copy its address */
export const Link = {
  args: {
    children: 'View the font',
    href: 'https://fonts.google.com/specimen/VT323',
    target: '_blank'
  }
};

const HotkeyDemo = ({ hotkey, onClick, ...args }) => {
  const [count, setCount] = useState(0);
  const handleClick = (event) => {
    setCount((current) => current + 1);
    onClick?.(event);
  };

  useHotkey(hotkey, handleClick, { enabled: !args.loading && !args.disabled });

  return (
    <div style={{ color: 'var(--fr-theme-300)', fontFamily: 'var(--fr-font-display)' }}>
      <Button {...args} hotkey={hotkey} onClick={handleClick} />
      <p>Click the button or press {hotkey}. Count: {count}</p>
    </div>
  );
};

/* Uses the useHotkey hook, so the key works as well as the click */
export const WorkingHotkey = {
  parameters: {
    docs: {
      source: {
        code: `import { useState } from 'react';
import { Button, useHotkey } from 'react-futuristic-retro-ui';

const LaunchButton = () => {
  const [count, setCount] = useState(0);
  const handleLaunch = () => setCount((current) => current + 1);

  // Runs when F2 is pressed. The hotkey prop below only shows the label.
  useHotkey('F2', handleLaunch);

  return (
    <>
      <Button hotkey="F2" onClick={handleLaunch}>Launch</Button>
      <p>Count: {count}</p>
    </>
  );
};`,
      },
    },
  },
  args: {
    hotkey: 'F2'
  },
  render: (args) => <HotkeyDemo {...args} />,
};

/**
 * Sounds are off until you wrap your app in `SoundProvider`. See [SoundProvider](?path=/docs/components-soundprovider--docs)
 * for all of its options.
 */
export const WithSounds = {
  parameters: {
    docs: {
      source: {
        code: `import { Button } from 'react-futuristic-retro-ui';
import { SoundProvider } from 'react-futuristic-retro-ui/sounds';

<SoundProvider volume={0.3}>
  <Button onClick={handleLaunch}>Launch</Button>
</SoundProvider>`,
      },
    },
  },
  decorators: [withSounds({ volume: 0.3 })],
};

/**
 * Pass the URL of your own audio file in `sounds`. Here `null` turns the hover sound off. See
 * [Sounds](?path=/story/sounds--sounds) for more examples.
 */
export const WithCustomSound = {
  parameters: {
    docs: {
      source: {
        code: `import { Button } from 'react-futuristic-retro-ui';
import { SoundProvider } from 'react-futuristic-retro-ui/sounds';
import clickSound from './click.wav';

<SoundProvider sounds={{ click: clickSound, hover: null }}>
  <Button onClick={handleLaunch}>Launch</Button>
</SoundProvider>`,
      },
    },
  },
  decorators: [withSounds({ sounds: { click: blipSound, hover: null } })],
};

/* Columns in AllVariations. Add an entry here for each new on/off prop. */
const states = [
  { label: 'Default', props: {} },
  { label: 'No blur', props: { blur: false } },
  { label: 'Flicker', props: { flicker: true } },
  { label: 'Loading', props: { loading: true } },
  { label: 'Hotkey', props: { hotkey: 'F2' } },
  { label: 'Icon', props: { icon: <AddIcon /> } },
  { label: 'Icon, hotkey', props: { icon: <AddIcon />, hotkey: 'F2' } },
  { label: 'Icon, loading', props: { icon: <AddIcon />, loading: true } },
  { label: 'Hotkey, loading', props: { hotkey: 'F2', loading: true } },
  { label: 'Disabled', props: { disabled: true } },
  { label: 'Link', props: { href: '#link' } },
  { label: 'Disabled link', props: { href: '#link', disabled: true } },
];

/* Rows come from the variant and size options in argTypes, so new ones appear automatically. */
export const AllVariations = {
  parameters: {
    controls: { disable: true },
    docs: { canvas: { sourceState: 'none' } }
  },
  render: ({ children, onClick }) => (
    <table
      style={{
        color: 'var(--fr-theme-300)',
        fontFamily: 'var(--fr-font-display)',
        borderSpacing: 16,
        textAlign: 'left',
      }}
    >
      <thead>
        <tr>
          <th>Variant / size</th>
          {states.map(({ label }) => (
            <th key={label} scope="col">{label}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {meta.argTypes.variant.options.flatMap((variant) =>
          meta.argTypes.size.options.map((size) => (
            <tr key={`${variant}-${size}`}>
              <th scope="row">{variant} / {size}</th>
              {states.map(({ label, props }) => (
                <td key={label}>
                  <Button variant={variant} size={size} onClick={onClick} {...props}>
                    {children}
                  </Button>
                </td>
              ))}
            </tr>
          ))
        )}
      </tbody>
    </table>
  ),
};

/* Only a test, so it isn't shown in Storybook */
export const Clicks = {
  tags: ['!dev', '!autodocs'],
  args: {
    onClick: fn((event) => event.preventDefault())
  },
  render: ({ onClick }) => (
    <>
      <Button onClick={onClick}>Launch</Button>
      <Button onClick={onClick} href="#launch">Launch</Button>
    </>
  ),
  play: async ({ args, canvas }) => {
    await userEvent.click(canvas.getByRole('button'));
    await expect(args.onClick).toHaveBeenCalledTimes(1);
    await userEvent.click(canvas.getByRole('link'));
    await expect(args.onClick).toHaveBeenCalledTimes(2);
    canvas.getByRole('button').focus();
    await userEvent.keyboard('{Enter}');
    await expect(args.onClick).toHaveBeenCalledTimes(3);
  },
};

/* Only a test, so it isn't shown in Storybook */
export const NoClicksWhileOff = {
  tags: ['!dev', '!autodocs'],
  args: {
    onClick: fn(),
    onSubmit: fn((event) => event.preventDefault())
  },
  render: ({ onClick, onSubmit }) => (
    <form onSubmit={onSubmit}>
      <Button type="submit" onClick={onClick} loading>Launch</Button>
      <Button type="submit" onClick={onClick} disabled>Launch</Button>
      <Button href="#launch" onClick={onClick} loading>Launch</Button>
      <Button href="#launch" onClick={onClick} disabled>Launch</Button>
    </form>
  ),
  play: async ({ args, canvas }) => {
    const controls = [...canvas.getAllByRole('button'), ...canvas.getAllByRole('link')];
    await expect(controls).toHaveLength(4);
    // Clicks them directly, as the CSS can also stop the mouse
    controls.forEach((control) => control.click());
    await expect(args.onClick).not.toHaveBeenCalled();
    await expect(args.onSubmit).not.toHaveBeenCalled();
    canvas.getAllByRole('link').forEach((link) => expect(link).not.toHaveAttribute('href'));
    // Stays focusable while loading, so keyboard users don't lose their place
    controls[0].focus();
    await expect(controls[0]).toHaveFocus();
  },
};
