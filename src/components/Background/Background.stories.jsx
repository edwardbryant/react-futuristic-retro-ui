import CrtScreen from '../CrtScreen/CrtScreen';
import Panel from '../Panel/Panel';
import Background from './Background';

const content = (
  <div style={{ color: 'var(--fr-theme-300)', fontFamily: 'var(--fr-font-display)' }}>
    <p>Sector 7 is clear. No vessels within range.</p>
    <p style={{ color: 'var(--fr-theme-400)' }}>Last scanned 2 minutes ago</p>
  </div>
);

/* The text at the top of the Docs page, in place of the component's own comment */
const DESCRIPTION = `
Draws a faint pattern behind its content: \`grid\` (the default), \`dots\`,
\`stars\` or \`3d-grid\`, a floor along the bottom that stretches away to a horizon.
Use it for a section, or for the whole page with \`fullPage\`:

~~~jsx
import { Background } from 'react-futuristic-retro-ui';

<Background variant="stars" fullPage>
  <App />
</Background>
~~~

The pattern is see-through, so it goes on top of any background color you set. To make it
fainter or brighter, set \`shade\` to one of the theme's colors, from \`600\` (the darkest) to \`100\`
(the brightest). The default is \`500\`.

\`Panel\` has its own \`background\` prop, which takes the same patterns and draws them behind the
panel's body, but not its header or footer:

~~~jsx
<Panel title="Scanner" background="grid" backgroundShade={400}>…</Panel>
~~~

Inside a \`CrtScreen\`, turn off the screen's own padding so the pattern reaches its edges, and
use \`minHeight\` instead of \`fullPage\`:

~~~jsx
<CrtScreen padded={false}>
  <Background variant="grid" style={{ minHeight: '100%', padding: 24 }}>
    <App />
  </Background>
</CrtScreen>
~~~

Also accepts all native \`<div>\` attributes.
`;

const meta = {
  title: 'Components/Background',
  component: Background,
  parameters: {
    docs: { description: { component: DESCRIPTION } },
  },
  args: {
    children: content,
    style: { minHeight: 300, padding: 24 },
  },
  argTypes: {
    children: {
      description: 'Shown on top of the pattern',
      control: false,
    },
    variant: {
      description: 'The pattern to draw. `3d-grid` is a floor along the bottom, and the others fill the whole area',
      control: 'select',
      options: ['grid', 'dots', 'stars', '3d-grid'],
    },
    shade: {
      description: 'Which of the theme\'s colors to draw the pattern in, from 100 (brightest) to 600 (darkest). Text is harder to read over the brighter ones',
      control: 'select',
      options: [100, 200, 300, 400, 500, 600],
      table: { defaultValue: { summary: '500' } },
    },
    fullPage: {
      description: 'Makes it at least as tall as the window, for a page\'s background. Leave off inside a CrtScreen',
      control: 'boolean',
    },
    id: {
      description: 'Id of the background, for targeting it in tests, styles or scripts',
      control: 'text',
    },
    style: { control: false },
  },
};

export default meta;

export const Grid = {
  args: {
    variant: 'grid'
  }
};

export const Dots = {
  args: {
    variant: 'dots'
  }
};

export const Stars = {
  args: {
    variant: 'stars'
  }
};

/** A floor that stretches away to a horizon. It stays at the bottom, however tall the area is. */
export const Grid3d = {
  name: '3D Grid',
  args: {
    variant: '3d-grid',
    style: { minHeight: 400, padding: 24 }
  }
};

/** `shade` sets how bright the pattern is. Every pattern is shown in every shade, brightest first. */
export const Shades = {
  parameters: {
    controls: { disable: true },
    docs: { canvas: { sourceState: 'none' } }
  },
  render: () => (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${meta.argTypes.shade.options.length}, 1fr)`,
        gap: 16,
        color: 'var(--fr-theme-300)',
        fontFamily: 'var(--fr-font-display)',
      }}
    >
      {meta.argTypes.variant.options.flatMap((variant) =>
        meta.argTypes.shade.options.map((shade) => (
          <div key={`${variant}-${shade}`}>
            {variant} / {shade}
            <Background variant={variant} shade={shade} style={{ height: 160, marginTop: 8 }} />
          </div>
        ))
      )}
    </div>
  ),
};

/** For a Panel, use its own `background` prop. The pattern is only behind the body. */
export const InsidePanel = {
  parameters: {
    docs: {
      source: {
        code: `import { Panel } from 'react-futuristic-retro-ui';

<Panel title="Scanner" background="3d-grid">
  <p>Sector 7 is clear. No vessels within range.</p>
</Panel>`,
      },
    },
  },
  args: {
    variant: '3d-grid'
  },
  render: ({ variant }) => (
    <Panel title="Scanner" footer="Range: 40 km" background={variant} style={{ minHeight: 320 }}>
      {content}
    </Panel>
  ),
};

/** Set `fullPage` to fill the window, even when there isn't much content. */
export const FullPage = {
  parameters: {
    layout: 'fullscreen',
    docs: { story: { inline: false, height: '420px' } }
  },
  args: {
    variant: 'stars',
    fullPage: true,
    style: { padding: 24 }
  }
};

/** Turn off the screen's own padding, so the pattern reaches its edges. */
export const InsideCrtScreen = {
  parameters: {
    layout: 'fullscreen',
    docs: { story: { inline: false, height: '420px' } }
  },
  args: {
    variant: 'grid',
    style: { minHeight: '100%', padding: 24 }
  },
  render: (args) => (
    <CrtScreen padded={false}>
      <Background {...args} />
    </CrtScreen>
  ),
};
