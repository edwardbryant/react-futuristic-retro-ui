import Divider from './Divider';

const meta = {
  title: 'Components/Divider',
  component: Divider,
  argTypes: {
    variant: {
      description: 'Visual style of the line',
      control: 'select',
      options: ['solid', 'dashed', 'accent'],
    },
    orientation: {
      description: 'Vertical fills the height of a flex or grid row',
      control: 'select',
      options: ['horizontal', 'vertical'],
    },
    blur: {
      description: 'Adds a soft glow to the line and label',
      control: 'boolean',
    },
    children: {
      description: 'Optional label, shown in the middle of the line',
      control: 'text',
    },
    id: {
      description: 'Id of the divider, for targeting it in tests, styles or scripts',
      control: 'text',
    },
  },
};

export default meta;

export const Solid = {
  args: {
    variant: 'solid'
  }
};

export const Dashed = {
  args: {
    variant: 'dashed'
  }
};

export const Accent = {
  args: {
    variant: 'accent'
  }
};

export const WithLabel = {
  args: {
    children: 'Systems'
  }
};

export const Vertical = {
  args: {
    orientation: 'vertical'
  },
  render: (args) => (
    <div
      style={{
        display: 'flex',
        gap: 16,
        height: 96,
        color: 'var(--fr-theme-300)',
        fontFamily: 'var(--fr-font-display)',
      }}
    >
      <span>Hull</span>
      <Divider {...args} />
      <span>Engines</span>
    </div>
  ),
};

/* Columns in AllVariations. Add an entry here for each new on/off prop. */
const states = [
  { label: 'Default', props: {} },
  { label: 'No blur', props: { blur: false } },
  { label: 'Label', props: { children: 'Systems' } },
  { label: 'Label, no blur', props: { children: 'Systems', blur: false } },
];

/* Rows come from the variant and orientation options in argTypes, so new ones appear automatically. */
export const AllVariations = {
  parameters: {
    controls: { disable: true },
    docs: { canvas: { sourceState: 'none' } }
  },
  render: () => (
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
          <th>Variant / orientation</th>
          {states.map(({ label }) => (
            <th key={label} scope="col">{label}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {meta.argTypes.variant.options.flatMap((variant) =>
          meta.argTypes.orientation.options.map((orientation) => (
            <tr key={`${variant}-${orientation}`}>
              <th scope="row">{variant} / {orientation}</th>
              {states.map(({ label, props }) => (
                <td key={label}>
                  <div style={{ display: 'flex', width: 160, height: orientation === 'vertical' ? 96 : 'auto' }}>
                    <Divider variant={variant} orientation={orientation} {...props} />
                  </div>
                </td>
              ))}
            </tr>
          ))
        )}
      </tbody>
    </table>
  ),
};
