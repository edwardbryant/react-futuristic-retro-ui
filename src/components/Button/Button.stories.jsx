import { useState } from 'react';
import { fn } from 'storybook/test';
import { useHotkey } from '../../hotkeys/useHotkey';
import Button from './Button';

const meta = {
  title: 'Components/Button',
  component: Button,
  args: { children: 'Launch', onClick: fn() },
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
    hotkey: {
      description: 'Key shown before the label. Label only: it does not listen for the key',
      control: 'text',
    },
    loading: {
      description: 'Shows a loader and ignores clicks, without changing size',
      control: 'boolean',
    },
    disabled: { control: 'boolean' },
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
  args: {
    hotkey: 'F2'
  },
  render: (args) => <HotkeyDemo {...args} />,
};

/* Columns in AllVariations. Add an entry here for each new on/off prop. */
const states = [
  { label: 'Default', props: {} },
  { label: 'No blur', props: { blur: false } },
  { label: 'No flicker', props: { flicker: false } },
  { label: 'Loading', props: { loading: true } },
  { label: 'Hotkey', props: { hotkey: 'F2' } },
  { label: 'Hotkey, loading', props: { hotkey: 'F2', loading: true } },
  { label: 'Disabled', props: { disabled: true } },
];

/* Rows come from the variant and size options in argTypes, so new ones appear automatically. */
export const AllVariations = {
  parameters: {
    controls: { disable: true }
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
