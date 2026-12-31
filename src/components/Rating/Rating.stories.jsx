import { expect } from 'storybook/test';
import Rating from './Rating';
import RatingGroup from './RatingGroup';

const meta = {
  title: 'Components/Rating',
  component: Rating,
  subcomponents: { RatingGroup },
  // Number controls without a value here start at 0 instead of the component's default
  args: { value: 6, max: 10, title: 'Research' },
  argTypes: {
    value: {
      description: 'The score, from 0 to max, in halves such as 3.5. Rounds down to the nearest half',
      control: { type: 'number', min: 0, step: 0.5 },
    },
    max: {
      description: 'The highest score, which is also the number of boxes',
      control: { type: 'number', min: 1 },
    },
    title: {
      description: 'Shown on the left',
      control: 'text',
    },
    accessibleLabel: {
      description: "Names it for screen readers, instead of the `title`. Isn't shown on screen. Needed if there's no `title`",
      control: 'text',
    },
    blur: {
      description: 'Adds a soft glow to the title and full boxes',
      control: 'boolean',
    },
    id: {
      description: 'Id of the rating, for targeting it in tests, styles or scripts',
      control: 'text',
    },
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 360 }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;

export const Default = {};

/** With no visible title, name it for screen readers with an `accessibleLabel`. */
export const NoTitle = {
  args: {
    title: undefined,
    accessibleLabel: 'Research'
  }
};

export const Empty = {
  args: {
    value: 0
  }
};

export const Full = {
  args: {
    value: 10
  }
};

/* A half score fills half of its last box */
export const HalfScore = {
  args: {
    value: 3.5
  }
};

/* Set `max` to change the number of boxes */
export const FiveBoxes = {
  args: {
    value: 3,
    max: 5
  }
};

/**
 * Put ratings in a `RatingGroup` to line up their titles, boxes and scores in columns, even when
 * some have shorter titles or fewer boxes. Each column is just wide enough for its longest item.
 */
export const Stacked = {
  parameters: {
    controls: { disable: true },
    docs: {
      source: {
        code: `import { Rating, RatingGroup } from 'react-futuristic-retro-ui';

<RatingGroup>
  <Rating title="Xeno-Biology" value={4} />
  <Rating title="Field Biosurveys" value={3} />
  <Rating title="Chemistry" value={2} max={5} />
  <Rating title="Research" value={3} />
</RatingGroup>`,
      },
    },
  },
  render: () => (
    <RatingGroup>
      <Rating title="Xeno-Biology" value={4} />
      <Rating title="Field Biosurveys" value={3} />
      <Rating title="Chemistry" value={2} max={5} />
      <Rating title="Research" value={3} />
    </RatingGroup>
  ),
};

/* Add an entry here for each new on/off prop. The rest show a half score and custom numbers of boxes. */
const states = [
  { label: 'Default', props: {} },
  { label: 'No blur', props: { blur: false } },
  { label: 'Half score', props: { value: 3.5 } },
  { label: '5 boxes', props: { value: 3, max: 5 } },
  { label: '16 boxes', props: { value: 11, max: 16 } },
];

export const AllVariations = {
  parameters: {
    controls: { disable: true },
    docs: { canvas: { sourceState: 'none' } }
  },
  render: () => (
    <RatingGroup>
      {states.map(({ label, props }) => (
        <Rating key={label} title={label} value={6} {...props} />
      ))}
    </RatingGroup>
  ),
};

/* Only a test, so it isn't shown in Storybook */
export const Scores = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <>
      <Rating title="Between halves" value={3.9} />
      <Rating title="High" value={12} />
      <Rating title="Low" value={-2} />
      <Rating title="Five" value={2} max={5} />
      <Rating title="No boxes" value={2} max={0} />
    </>
  ),
  play: async ({ canvas }) => {
    const scores = [
      ['Between halves', '3.5 out of 10', '3.5/10'],
      ['High', '10 out of 10', '10/10'],
      ['Low', '0 out of 10', '0/10'],
      ['Five', '2 out of 5', '2/5'],
      ['No boxes', '1 out of 1', '1/1'],
    ];
    for (const [name, spoken, shown] of scores) {
      const rating = canvas.getByRole('meter', { name });
      await expect(rating).toHaveAttribute('aria-valuetext', spoken);
      await expect(rating).toHaveTextContent(shown);
    }
  },
};
