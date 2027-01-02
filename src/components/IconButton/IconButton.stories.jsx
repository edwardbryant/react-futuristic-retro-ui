import { expect, fn, userEvent } from 'storybook/test';
import IconButton from './IconButton';
import * as icons from '../../icons';
import { CloseIcon, InfoIcon } from '../../icons';
import blipSound from '../../sounds/files/blip.wav';
import { withSounds } from '../../sounds/examples/withSounds';

/* The text at the top of the Docs page, in place of the component's own comment */
const DESCRIPTION = `
A compact button that shows only an icon, for actions such as closing a panel. With an \`href\`, it's a link that
looks the same. Also accepts all native \`<button>\` attributes.

### Links

To go to another page, give it an \`href\`. It looks the same, but is a real link, so people can open it in a new
tab or copy its address:

~~~jsx
<IconButton href="https://example.com" target="_blank" accessibleLabel="Help"><InfoIcon /></IconButton>
~~~

It then accepts native \`<a>\` attributes too, such as \`target\`. For actions on the page, leave out the \`href\`
and use \`onClick\`.
`;

const meta = {
  title: 'Components/IconButton',
  component: IconButton,
  parameters: {
    docs: { description: { component: DESCRIPTION } },
  },
  args: { accessibleLabel: 'Close', children: <CloseIcon /> },
  argTypes: {
    accessibleLabel: {
      description: "Describes the button to screen readers, such as 'Close'. Not shown on screen",
      control: 'text',
    },
    variant: {
      description: 'Visual style of the button',
      control: 'select',
      options: ['square', 'round', 'bracket'],
    },
    size: {
      description: 'Inline scales with the text around it, to sit within a line of text',
      control: 'select',
      options: ['normal', 'inline'],
    },
    blur: {
      description: 'Adds a soft glow to the icon and border',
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
    href: {
      description: 'Address to go to. Makes it a link, which also accepts native `<a>` attributes such as `target`. For actions on the page, leave it out and use `onClick`',
      control: 'text',
    },
    disabled: {
      description: 'Dims the button and stops it being used. Works on links too',
      control: 'boolean',
    },
    id: {
      description: 'Id of the button, for targeting it in tests, styles or scripts',
      control: 'text',
    },
  },
};

export default meta;

export const Square = {
  args: {
    variant: 'square'
  }
};

export const Round = {
  args: {
    variant: 'round'
  }
};

export const Bracket = {
  args: {
    variant: 'bracket'
  }
};

/* With an `href`, it's a real link, so people can open it in a new tab or copy its address */
export const Link = {
  args: {
    accessibleLabel: 'About the font',
    children: <InfoIcon />,
    href: 'https://fonts.google.com/specimen/VT323',
    target: '_blank'
  }
};

/** Tab to the button to see its focus ring. Mouse clicks don't normally show it. */
export const Focused = {
  play: ({ canvas }) => {
    canvas.getByRole('button').focus();
  },
};

/* Each line has a different text size, to show that the button scales with it */
export const Inline = {
  parameters: {
    docs: {
      source: {
        code: `import { IconButton, CloseIcon } from 'react-futuristic-retro-ui';

<p style={{ fontSize: '1.5rem' }}>
  Press{' '}
  <IconButton size="inline" accessibleLabel="Close">
    <CloseIcon />
  </IconButton>{' '}
  to close the panel.
</p>`,
      },
    },
  },
  args: {
    size: 'inline'
  },
  render: (args) => (
    <div style={{ color: 'var(--fr-theme-300)', fontFamily: 'var(--fr-font-display)' }}>
      {['1rem', '1.5rem', '2rem'].map((fontSize) => (
        <p key={fontSize} style={{ fontSize }}>
          Square <IconButton {...args} variant="square" />, round{' '}
          <IconButton {...args} variant="round" /> and bracket{' '}
          <IconButton {...args} variant="bracket" /> in a line of text.
        </p>
      ))}
    </div>
  ),
};

/**
 * Sounds are off until you wrap your app in `SoundProvider`. See [SoundProvider](?path=/docs/components-soundprovider--docs)
 * for all of its options.
 */
export const WithSounds = {
  parameters: {
    docs: {
      source: {
        code: `import { IconButton, CloseIcon } from 'react-futuristic-retro-ui';
import { SoundProvider } from 'react-futuristic-retro-ui/sounds';

<SoundProvider volume={0.3}>
  <IconButton accessibleLabel="Close" onClick={handleClose}>
    <CloseIcon />
  </IconButton>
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
        code: `import { IconButton, CloseIcon } from 'react-futuristic-retro-ui';
import { SoundProvider } from 'react-futuristic-retro-ui/sounds';
import clickSound from './click.wav';

<SoundProvider sounds={{ click: clickSound, hover: null }}>
  <IconButton accessibleLabel="Close" onClick={handleClose}>
    <CloseIcon />
  </IconButton>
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
  { label: 'Disabled', props: { disabled: true } },
  { label: 'Link', props: { href: '#link' } },
  { label: 'Disabled link', props: { href: '#link', disabled: true } },
];

/* 'ChevronDownIcon' becomes 'Chevron Down' */
const getIconLabel = (name) => name.replace(/Icon$/, '').replace(/(?!^)([A-Z])/g, ' $1');

/*
 * Rows come from the variant and size options in argTypes, and the last row from the icons
 * directory's exports, so new ones appear automatically.
 */
export const AllVariations = {
  parameters: {
    controls: { disable: true },
    docs: { canvas: { sourceState: 'none' } }
  },
  render: ({ accessibleLabel: buttonLabel, children }) => (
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
                  <IconButton variant={variant} size={size} accessibleLabel={buttonLabel} {...props}>
                    {children}
                  </IconButton>
                </td>
              ))}
            </tr>
          ))
        )}
        <tr>
          <th scope="row">Icons</th>
          <td colSpan={states.length}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
              {Object.entries(icons).map(([name, Icon]) => (
                <IconButton key={name} accessibleLabel={getIconLabel(name)} title={getIconLabel(name)}>
                  <Icon />
                </IconButton>
              ))}
            </div>
          </td>
        </tr>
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
      <IconButton accessibleLabel="Launch" onClick={onClick}><CloseIcon /></IconButton>
      <IconButton accessibleLabel="Launch" onClick={onClick} href="#launch"><CloseIcon /></IconButton>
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
export const NoClicksWhileDisabled = {
  tags: ['!dev', '!autodocs'],
  args: {
    onClick: fn(),
    onSubmit: fn((event) => event.preventDefault())
  },
  render: ({ onClick, onSubmit }) => (
    <form onSubmit={onSubmit}>
      <IconButton accessibleLabel="Launch" type="submit" onClick={onClick} disabled><CloseIcon /></IconButton>
      <IconButton accessibleLabel="Launch" href="#launch" onClick={onClick} disabled><CloseIcon /></IconButton>
    </form>
  ),
  play: async ({ args, canvas }) => {
    // Clicks them directly, as the CSS can also stop the mouse
    canvas.getByRole('button').click();
    canvas.getByRole('link').click();
    await expect(args.onClick).not.toHaveBeenCalled();
    await expect(args.onSubmit).not.toHaveBeenCalled();
    await expect(canvas.getByRole('link')).not.toHaveAttribute('href');
  },
};
