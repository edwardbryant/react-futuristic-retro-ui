import IconButton from './IconButton';
import * as icons from '../../icons';

const meta = {
  title: 'Components/IconButton',
  component: IconButton,
  args: { label: 'Close', children: <icons.CloseIcon /> },
  argTypes: {
    label: {
      description: 'Describes the button to screen readers. Not shown on screen',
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

/* Each line has a different text size, to show that the button scales with it */
export const Inline = {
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

/* Columns in AllVariations. Add an entry here for each new on/off prop. */
const states = [
  { label: 'Default', props: {} },
  { label: 'No blur', props: { blur: false } },
  { label: 'Flicker', props: { flicker: true } },
  { label: 'Disabled', props: { disabled: true } },
];

/* 'ChevronDownIcon' becomes 'Chevron Down' */
const getIconLabel = (name) => name.replace(/Icon$/, '').replace(/(?!^)([A-Z])/g, ' $1');

/*
 * Rows come from the variant and size options in argTypes, and the last row from the icons
 * directory's exports, so new ones appear automatically.
 */
export const AllVariations = {
  parameters: {
    controls: { disable: true }
  },
  render: ({ label: buttonLabel, children }) => (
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
                  <IconButton variant={variant} size={size} label={buttonLabel} {...props}>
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
                <IconButton key={name} label={getIconLabel(name)} title={getIconLabel(name)}>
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
