import * as icons from './index';

const meta = {
  title: 'Icons/All Icons',
  args: { size: 32, color: 'var(--fr-theme-300)' },
  argTypes: {
    size: {
      description: 'Width and height in pixels. Without them, icons match the text size',
      control: { type: 'range', min: 12, max: 96, step: 4 },
    },
    color: {
      description: 'Icons use the text color around them',
      control: 'select',
      options: [
        'var(--fr-theme-100)',
        'var(--fr-theme-200)',
        'var(--fr-theme-300)',
        'var(--fr-theme-400)',
      ],
    },
  },
};

export default meta;

/* Comes from the icons directory's exports, so new ones appear automatically. */
export const Gallery = {
  render: ({ size, color }) => (
    <ul
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
        gap: 16,
        margin: 0,
        padding: 0,
        color: 'var(--fr-theme-300)',
        fontFamily: 'var(--fr-font-display)',
        listStyle: 'none',
      }}
    >
      {Object.entries(icons).map(([name, Icon]) => (
        <li
          key={name}
          style={{
            display: 'grid',
            justifyItems: 'center',
            gap: 16,
            padding: 16,
            border: '2px solid var(--fr-theme-500)',
          }}
        >
          <Icon width={size} height={size} style={{ color }} />
          <span>{name}</span>
        </li>
      ))}
    </ul>
  ),
};
