import CrtScreen from './CrtScreen';
import { Button } from '../Button';

/* The text at the top of the Docs page, in place of the component's own comment */
const DESCRIPTION = `
Fills the window with a CRT monitor: a frame around a glowing
screen. Put the whole page inside it:

~~~jsx
import { CrtScreen } from 'react-futuristic-retro-ui';

<CrtScreen frameVariant="black" sweep glare={false}>
  <App />
</CrtScreen>
~~~

\`frameVariant\` sets what the frame is made of: \`metal\` (the default), \`white\` (slightly
dirty, yellowed plastic) or \`black\` (textured plastic). \`outerFrameWidth\` sets its width in
pixels (30 by default, and narrower on small windows). With \`0\`, only the corners show.

To use the screen and its effects with no frame or borders, set \`hasFrame={false}\`.

To put a title bar or buttons on the frame, pass them as \`frameContent\` and position them
yourself. \`CrtScreen\` sets two variables to help, which follow the frame as it narrows:
\`--fr-crt-frame-width\`, and \`--fr-crt-frame-gap\` for the dark gap between the frame and the
screen:

~~~jsx
<CrtScreen outerFrameWidth={60} frameContent={<header className="title-bar">Bridge</header>}>
  <App />
</CrtScreen>
~~~

~~~css
.title-bar {
  position: absolute;
  top: calc(var(--fr-crt-frame-width) * 0.2);
  left: var(--fr-crt-frame-width);
  right: var(--fr-crt-frame-width);
  height: calc(var(--fr-crt-frame-width) * 0.6);
}
~~~

The screen has padding, and scrolls when its content is too tall. For a layout that reaches the
screen's edges and scrolls its own parts, set \`padded={false}\` and \`scroll={false}\`, and give the
layout \`height: 100%\`.

Each effect has its own prop. \`scanlines\`, \`flicker\`, \`vignette\`, \`glare\` and
\`blur\` are on by default, and \`sweep\` is off. The moving effects stop for people who prefer
reduced motion.

Also accepts all native \`<div>\` attributes.
`;

const meta = {
  title: 'Components/CrtScreen',
  component: CrtScreen,
  // The component fills the whole window, so on the Docs page each story gets a window of its own
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: { component: DESCRIPTION },
      story: { inline: false, height: '420px' },
    },
  },
  args: {
    scroll: true,
    padded: true,
    hasFrame: true,
    frameVariant: 'metal',
    outerFrameWidth: 30,
    scanlines: true,
    flicker: true,
    sweep: false,
    vignette: true,
    glare: true,
    blur: true,
    children: (
      <>
        <h1>System online</h1>
        <p>All stations reporting. Awaiting input.</p>
        <Button>Continue</Button>
      </>
    ),
  },
  argTypes: {
    children: {
      description: "The page's content, shown on the screen",
      control: false,
    },
    scroll: {
      description: "Scrolls the content when it's too tall. Turn off for a layout that fills the screen and scrolls its own parts",
      control: 'boolean',
    },
    padded: {
      description: "Adds space between the content and the screen's edge",
      control: 'boolean',
    },
    frameContent: {
      description: 'Shown on top of the frame, such as a title bar or buttons. Position it with `--fr-crt-frame-width`. Needs `hasFrame`',
      control: false,
    },
    hasFrame: {
      description: 'Adds the outer frame and the dark border inside it. When false, the screen fills the whole window',
      control: 'boolean',
    },
    frameVariant: {
      description: 'What the frame is made of: scratched metal, yellowed white plastic or textured black plastic',
      control: 'select',
      options: ['metal', 'white', 'black'],
    },
    outerFrameWidth: {
      description: 'Width of the outer frame in pixels. It gets narrower on small windows. 0 leaves only the corners',
      control: { type: 'range', min: 0, max: 120, step: 1 },
    },
    scanlines: {
      description: 'Adds fine dark lines across the screen',
      control: 'boolean',
    },
    flicker: {
      description: 'Adds a brightness flicker to the whole screen',
      control: 'boolean',
    },
    sweep: {
      description: 'Adds a faint band of light that rolls down the screen',
      control: 'boolean',
    },
    vignette: {
      description: 'Darkens the screen toward its edges, like a curved tube',
      control: 'boolean',
    },
    glare: {
      description: 'Adds a faint reflection on the glass',
      control: 'boolean',
    },
    blur: {
      description: "Adds a soft glow to the screen's text and edge",
      control: 'boolean',
    },
    id: {
      description: 'Id of the outermost element, for targeting it in tests, styles or scripts',
      control: 'text',
    },
  },
};

export default meta;

export const Default = {};

export const White = {
  args: {
    frameVariant: 'white',
  },
};

export const Black = {
  args: {
    frameVariant: 'black',
  },
};

export const AllEffects = {
  args: {
    sweep: true,
  },
};

export const NoEffects = {
  args: {
    scanlines: false,
    flicker: false,
    vignette: false,
    glare: false,
    blur: false,
  },
};

/* The frame shows only in the corners, outside the curve of the screen */
export const CornersOnly = {
  args: {
    outerFrameWidth: 0,
  },
};

/* Just the screen and its effects, with no borders */
export const NoFrame = {
  args: {
    hasFrame: false,
  },
};

/* The content scrolls, while the border and effects stay in place */
export const LongContent = {
  args: {
    children: Array.from({ length: 40 }, (_, index) => (
      <p key={index}>Log entry {index + 1}: no anomalies detected.</p>
    )),
  },
};

/* A title and a button set into the frame, sized to fit its width */
export const FrameContent = {
  args: {
    outerFrameWidth: 60,
    frameContent: (
      <header
        style={{
          position: 'absolute',
          top: 'calc(var(--fr-crt-frame-width) * 0.2)',
          left: 'var(--fr-crt-frame-width)',
          right: 'var(--fr-crt-frame-width)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          boxSizing: 'border-box',
          height: 'calc(var(--fr-crt-frame-width) * 0.6)',
          padding: '0 12px',
          borderRadius: 4,
          color: 'var(--fr-theme-300)',
          background: 'var(--fr-theme-black)',
          fontSize: 'calc(var(--fr-crt-frame-width) * 0.4)',
        }}
      >
        <span>Bridge terminal</span>
        <Button variant="ghost" size="small">Exit</Button>
      </header>
    ),
  },
};

const paneStyle = { overflow: 'auto', padding: 24 };

/* The content reaches the screen's edges, and each side scrolls on its own */
export const SplitScreen = {
  args: {
    scroll: false,
    padded: false,
    children: (
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', height: '100%' }}>
        <section style={paneStyle} tabIndex={0} aria-label="Log">
          {Array.from({ length: 40 }, (_, index) => (
            <p key={index}>Log entry {index + 1}: no anomalies detected.</p>
          ))}
        </section>
        <section
          style={{ ...paneStyle, borderLeft: '2px solid var(--fr-theme-300)' }}
          tabIndex={0}
          aria-label="Crew"
        >
          {Array.from({ length: 20 }, (_, index) => (
            <p key={index}>Crew member {index + 1}</p>
          ))}
        </section>
      </div>
    ),
  },
};
