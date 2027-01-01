import { useEffect, useMemo, useRef, useState } from 'react';
import { expect, userEvent, waitFor } from 'storybook/test';
import Button from '../Button/Button';
import Scope from './Scope';

/* The text at the top of the Docs page, in place of the component's own comment */
const DESCRIPTION = `
Draws a glowing trace, like an oscilloscope. On its own it moves like a voice, for
decoration, but it can also show real data:

~~~jsx
import { Scope } from 'react-futuristic-retro-ui';

<Scope />
<Scope level={0.6} accessibleLabel="Engine load: 60%" />
<Scope values={[96, 97, 95, 98]} min={0} max={100} accessibleLabel="Oxygen: 98%" />
<Scope analyser={analyserNode} accessibleLabel="Microphone" />
~~~

- \`level\` sets the height of the voice, from \`0\` (flat) to \`1\`.
- \`values\` draws your own numbers as a line. Pass a new array to update it.
- \`thresholds\` adds dashed lines, such as \`[30, 70]\`. Without \`values\`, the scale is from \`-1\` (the
  bottom) to \`1\` (the top). Use \`{ value: 80, warn: 'above' }\` (or \`'below'\`) to brighten the trace
  while the latest value, or the \`level\`, is past that line. Add a \`label\`, such as
  \`{ value: 80, label: 'Max' }\`, to show what a line means.
- \`grid\` adds faint measuring lines that split the scale into quarters.
- \`grayscale\` shows everything inside the box in gray, while the border keeps the theme color.
- \`flicker\` adds a brightness flicker, like an old monitor.
- \`analyser\` draws live sound from a Web Audio
  [\`AnalyserNode\`](https://developer.mozilla.org/en-US/docs/Web/API/AnalyserNode). Your app sets up
  the audio, and asks for permission if it uses the microphone.

Add a \`title\` to show a heading in the upper-left corner. It's in a bordered box, unless you set
\`border={false}\`. Screen readers skip the trace unless it has a \`title\` or an \`accessibleLabel\`, which can
say more, such as the latest reading. The made-up voice holds still for people who prefer reduced
motion, but \`values\` and \`analyser\` still update.

If you pass more than one of \`analyser\`, \`values\` and \`level\`, it uses the first of those. The trace fills the
width it's given, and is 120 pixels tall unless you set a height. Also accepts all native \`<div>\` attributes.
`;

const meta = {
  title: 'Components/Scope',
  component: Scope,
  parameters: {
    docs: { description: { component: DESCRIPTION } },
  },
  argTypes: {
    title: {
      description: "Heading shown in the upper-left corner, above the trace. Also names the trace for screen readers, if there's no `accessibleLabel`",
      control: 'text',
    },
    headingLevel: {
      description: 'Level of the title\'s heading, to fit the page\'s outline. Doesn\'t change its size',
      control: 'select',
      options: [1, 2, 3, 4, 5, 6],
    },
    level: {
      description: 'Height of the made-up voice, from 0 (flat) to 1. Without it, the voice rises and falls like speech',
      control: { type: 'range', min: 0, max: 1, step: 0.05 },
    },
    values: {
      description: 'Numbers to draw as a line, oldest first. `null` leaves a gap',
      control: 'object',
    },
    min: {
      description: 'Value at the bottom, for `values`. The lowest value or threshold by default',
      control: 'number',
    },
    max: {
      description: 'Value at the top, for `values`. The highest value or threshold by default',
      control: 'number',
    },
    thresholds: {
      description: 'Dashed lines at these values. Without `values`, the scale is from -1 (bottom) to 1 (top). Each is a number, or `{ value, label, warn }`. `label` is shown beside the line, and `warn` is `above` or `below`: the line and trace brighten while the latest value, or the `level`, is on that side',
      control: 'object',
    },
    analyser: {
      description: 'Web Audio `AnalyserNode` to draw live sound from',
      control: false,
    },
    grid: {
      description: 'Adds faint measuring lines, which split the scale into quarters',
      control: 'boolean',
    },
    grayscale: {
      description: 'Shows everything inside the box in grayscale. The border keeps the theme color',
      control: 'boolean',
    },
    flicker: {
      description: 'Adds a brightness flicker, like an old monitor',
      control: 'boolean',
    },
    accessibleLabel: {
      description: 'Describes the trace to screen readers, which otherwise skip it',
      control: 'text',
    },
    border: {
      description: 'Puts it in a dark box with a border. Set to false to show whatever is behind it',
      control: 'boolean',
    },
    blur: {
      description: 'Adds a soft glow to the trace and border',
      control: 'boolean',
    },
    id: {
      description: 'Id of the scope, for targeting it in tests, styles or scripts',
      control: 'text',
    },
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 500 }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;

const getTrace = (canvasElement) =>
  canvasElement.querySelector('.fr-Scope__trace').getAttribute('d');

/** With no data, it moves like a voice. This is only for decoration. */
export const Default = {};

export const WithTitle = {
  args: {
    title: 'Incoming signal'
  }
};

/** Everything inside is gray, but the border keeps the theme color. */
export const Grayscale = {
  args: {
    title: 'Incoming signal',
    grid: true,
    grayscale: true
  }
};

/** Doesn't flicker for people who prefer reduced motion. */
export const Flicker = {
  args: {
    flicker: true
  }
};

/** Without the border, whatever is behind it shows through. */
export const NoBorder = {
  args: {
    title: 'Incoming signal',
    border: false
  }
};

/** `level` sets the height, such as for engine load or signal strength. Try the slider in the controls. */
export const Level = {
  args: {
    level: 0.6,
    accessibleLabel: 'Engine load: 60%'
  }
};

/** At 0, the trace is flat. */
export const Flat = {
  args: {
    level: 0,
    accessibleLabel: 'No signal'
  },
  play: async ({ canvasElement }) => {
    await waitFor(() => expect(getTrace(canvasElement)).toBe('M0 50H100'));
  },
};

/** The line fits the lowest and highest values, and any thresholds, unless you set `min` and `max`. */
export const Values = {
  args: {
    values: [12, 14, 13, 17, 22, 19, 24, 31, 28, 33, 30, 36],
    accessibleLabel: 'Hull temperature rising from 12 to 36 degrees'
  }
};

/** Set `min` and `max` so that small changes look small. */
export const FixedRange = {
  args: {
    values: [97, 98, 97, 98, 98, 97, 96, 97, 98, 98],
    min: 0,
    max: 100,
    accessibleLabel: 'Oxygen steady at about 98%'
  }
};

/** Dashed lines mark the limits, with an optional `label` for each. */
export const Thresholds = {
  args: {
    title: 'Cabin pressure',
    values: [51, 54, 50, 47, 52, 58, 55, 49, 46, 50, 53, 51],
    thresholds: [{ value: 30, label: 'Min' }, { value: 70, label: 'Max' }],
    min: 0,
    max: 100,
    accessibleLabel: 'Cabin pressure steady at about 50, between its limits of 30 and 70'
  }
};

/** `grid` splits the scale into quarters, so here the rows are at 0, 25, 50, 75 and 100. */
export const Grid = {
  args: {
    title: 'Cabin pressure',
    values: [51, 54, 50, 47, 52, 58, 55, 49, 46, 50, 53, 51],
    min: 0,
    max: 100,
    grid: true,
    accessibleLabel: 'Cabin pressure steady at about 50'
  }
};

/** Without `values`, the scale is from -1 to 1, so these lines are halfway up and halfway down. */
export const ThresholdsOnWave = {
  args: {
    title: 'Incoming signal',
    thresholds: [-0.5, 0.5]
  }
};

/** With `warn`, the line and trace brighten while the latest value is past the threshold. */
export const Warning = {
  args: {
    title: 'Reactor temperature',
    values: [42, 45, 44, 51, 56, 55, 63, 68, 74, 79, 86, 91],
    thresholds: [{ value: 80, label: 'Limit 80', warn: 'above' }],
    min: 0,
    max: 100,
    accessibleLabel: 'Reactor temperature at 91, above its limit of 80'
  }
};

/** Use `null` for a missing reading. A reading on its own shows as a dot. */
export const MissingValues = {
  args: {
    values: [3, 5, 4, 6, null, 5, null, 7, 6, 8],
    accessibleLabel: 'Sensor readings, with two missing'
  }
};

/* One heartbeat, as 20 readings */
const HEARTBEAT = [0, 0, 1, 2, 1, 0, 0, -2, 14, -5, 0, 0, 1, 3, 3, 1, 0, 0, 0, 0];
const SHOWN = 80;

const LiveDemo = (args) => {
  const [count, setCount] = useState(SHOWN);

  useEffect(() => {
    const timer = setInterval(() => setCount((current) => current + 1), 50);
    return () => clearInterval(timer);
  }, []);

  const values = Array.from({ length: SHOWN }, (_, index) => HEARTBEAT[(count + index) % HEARTBEAT.length]);
  return <Scope {...args} values={values} />;
};

/** Pass a new array to update the line. To make it scroll, add to the end and drop the first value. */
export const LiveValues = {
  parameters: {
    docs: {
      source: {
        code: `import { useEffect, useState } from 'react';
import { Scope } from 'react-futuristic-retro-ui';

const HeartMonitor = () => {
  const [values, setValues] = useState([]);

  // Keeps the last 80 readings
  useEffect(
    () => subscribeToHeartRate((value) => setValues((current) => [...current, value].slice(-80))),
    [],
  );

  return <Scope values={values} min={-10} max={15} accessibleLabel="Heart rate" />;
};`,
      },
    },
  },
  args: {
    min: -10,
    max: 15,
    accessibleLabel: 'Heart rate'
  },
  render: (args) => <LiveDemo {...args} />,
  play: async ({ canvasElement }) => {
    const start = getTrace(canvasElement);
    await waitFor(() => expect(getTrace(canvasElement)).not.toBe(start));
  },
};

const SoundDemo = (args) => {
  const contextRef = useRef(null);
  const [analyser, setAnalyser] = useState();

  const stop = () => {
    contextRef.current?.close();
    contextRef.current = null;
  };

  useEffect(() => stop, []);

  const handleClick = () => {
    if (analyser) {
      stop();
      setAnalyser(undefined);
      return;
    }
    const context = new AudioContext();
    const node = context.createAnalyser();
    const volume = context.createGain();
    volume.gain.value = 0.3;
    [[220, 0.5], [440, 0.25], [660, 0.15]].forEach(([frequency, height]) => {
      const tone = context.createOscillator();
      const gain = context.createGain();
      tone.frequency.value = frequency;
      gain.gain.value = height;
      tone.connect(gain).connect(node);
      tone.start();
    });
    node.connect(volume).connect(context.destination);
    contextRef.current = context;
    setAnalyser(node);
  };

  return (
    <>
      <Scope {...args} analyser={analyser} level={0} />
      <Button onClick={handleClick} sound={false}>{analyser ? 'Stop' : 'Play a tone'}</Button>
    </>
  );
};

/** Draws live sound from a Web Audio `AnalyserNode`, such as a microphone. This one plays a tone. */
export const LiveSound = {
  parameters: {
    docs: {
      source: {
        code: `import { useState } from 'react';
import { Button, Scope } from 'react-futuristic-retro-ui';

const Microphone = () => {
  const [analyser, setAnalyser] = useState();

  const handleListen = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const context = new AudioContext();
    const node = context.createAnalyser();
    context.createMediaStreamSource(stream).connect(node);
    setAnalyser(node);
  };

  // The level keeps it flat until there's something to listen to
  return (
    <>
      <Scope analyser={analyser} level={0} accessibleLabel="Microphone" />
      <Button onClick={handleListen}>Listen</Button>
    </>
  );
};`,
      },
    },
  },
  args: {
    accessibleLabel: 'Sound'
  },
  render: (args) => <SoundDemo {...args} />,
};

/* Only a test, so it isn't shown in Storybook */
export const DrawsSound = {
  tags: ['!dev', '!autodocs'],
  args: {
    accessibleLabel: 'Sound'
  },
  render: function Render(args) {
    const [height, setHeight] = useState(0);
    const analyser = useMemo(() => ({
      fftSize: 512,
      getFloatTimeDomainData: (samples) => samples.forEach((_, index) => {
        samples[index] = height * Math.sin(index / 8);
      }),
    }), [height]);

    return (
      <>
        <Scope {...args} analyser={analyser} />
        <button type="button" onClick={() => setHeight(0.25)}>Quiet</button>
        <button type="button" onClick={() => setHeight(0.5)}>Loud</button>
      </>
    );
  },
  play: async ({ canvas, canvasElement }) => {
    // How far the trace goes from top to bottom
    const getHeight = () => {
      const heights = getTrace(canvasElement).slice(1).split(/[L ]/).filter((_, index) => index % 2);
      return Math.max(...heights) - Math.min(...heights);
    };
    await waitFor(() => expect(getTrace(canvasElement).length).toBeGreaterThan(100));
    await expect(getHeight()).toBe(0);
    await userEvent.click(canvas.getByRole('button', { name: 'Quiet' }));
    await waitFor(() => expect(getHeight()).toBeGreaterThan(0));
    const quiet = getHeight();
    await userEvent.click(canvas.getByRole('button', { name: 'Loud' }));
    await waitFor(() => expect(getHeight()).toBeGreaterThan(quiet * 1.5));
  },
};
