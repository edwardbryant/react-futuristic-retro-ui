import { useState } from 'react';
import { expect, fn, userEvent } from 'storybook/test';
import exampleImage from '../../../docs/example-image.jpg';
import { AddIcon } from '../../icons';
import { withSounds } from '../../sounds/examples/withSounds';
import { Button } from '../Button';
import { ImageBox } from '../ImageBox';
import { Loader } from '../Loader';
import { Rating, RatingGroup } from '../Rating';
import Table from './Table';

/* The text at the top of the Docs page, in place of the component's own comment */
const DESCRIPTION = `
Rows of data in columns. Columns can be sortable, and rows can open to show more about them:

~~~jsx
import { Table } from 'react-futuristic-retro-ui';

<Table
  title="Crew"
  columns={[
    { key: 'name', title: 'Name', sortable: true },
    { key: 'role', title: 'Prior role' },
    { key: 'age', title: 'Age', align: 'end', sortable: true },
  ]}
  rows={[
    { id: 1, name: 'Emma Schulz', role: 'Field Biologist', age: 29 },
    { id: 2, name: 'Steven Wade', role: 'Heavy Machinery Mechanic', age: 30 },
  ]}
  renderDetails={(row) => <p>More about {row.name}</p>}
/>
~~~

### Columns

- \`key\` is the name of the value to show from each row, and \`title\` is the heading.
- \`align\` is \`start\`, \`center\` or \`end\`. Use \`end\` for numbers, so they line up.
- \`width\` is in pixels, or a CSS length such as \`40%\`.
- \`render\` returns something else to show, such as \`(row) => <Rating value={row.score} accessibleLabel="Score" />\`.

The first column names each row for screen readers, so use one that tells the rows apart.

### Sorting

Set \`sortable\` on a column to sort by it when its heading is clicked. The first click sorts up, the second
down, and the third goes back to the order of \`rows\`. To start with one sorted, use \`defaultSort\`.

Numbers, dates and text each sort as you'd expect, and empty values go last. It sorts by the row's value, not
what \`render\` shows. For any other order, give the column a \`compare\` function, which gets two rows and works
like the one for JavaScript's \`sort\`.

### Rows that open

Return what to show inside a row from \`renderDetails\`, or \`null\` if that row doesn't open. Any number can be
open at once, and they stay open when the table is sorted. To start with some open, pass their \`id\`s in
\`defaultExpanded\`. \`expandAll={false}\` hides the button that opens them all.

Give each row a unique \`id\` if you add, remove or reorder them, so the right ones stay open.

### Knowing when it changes

\`onSort\` runs when people sort the table, and \`onExpandRow\` when a row opens or closes. The table still does
both by itself, so use these to save the choices or load more data:

~~~jsx
<Table
  title="Crew"
  columns={columns}
  rows={crew}
  renderDetails={(row) => <p>More about {row.name}</p>}
  onSort={({ key, direction, ids }) => saveSort({ key, direction })}
  onExpandRow={({ id, row, expanded, expandedIds }) => expanded && loadDetails(id)}
/>
~~~

\`onSort\` gets:

- \`key\`: the column that was clicked.
- \`direction\`: \`'ascending'\`, \`'descending'\`, or \`null\` when it's back to the order of \`rows\`.
- \`ids\`: every row's \`id\`, in the new order.

\`onExpandRow\` gets:

- \`id\` and \`row\`: the row that changed, and its data.
- \`expanded\`: \`true\` if it opened, or \`false\` if it closed.
- \`expandedIds\`: the \`id\`s of all the rows that are open now.

"Expand all" and "Collapse all" run it once for each row that changed. Rows with no \`id\` give their position in
\`rows\` instead, starting from 0. To restore what you saved, pass it as \`defaultSort\` and \`defaultExpanded\`.

### With no rows

The table says "Nothing to show" under its headings. Pass your own text or component as \`empty\` to show that
instead, such as a button to add the first row, or a \`Loader\` while the rows are on their way:

~~~jsx
<Table
  title="Crew"
  columns={columns}
  rows={crew}
  empty={isLoading ? <Loader title="Loading" /> : 'No crew on board'}
/>
~~~
`;

const columns = [
  { key: 'name', title: 'Name' },
  { key: 'role', title: 'Prior role' },
  { key: 'age', title: 'Age', align: 'end' },
];

const sortableColumns = columns.map((column) => ({ ...column, sortable: true }));

const rows = [
  {
    id: 'garfield',
    name: 'James Garfield',
    role: 'Maintenance Supervisor',
    age: 32,
    photo: exampleImage,
    origin: 'Ceres Station',
    background: 'He grew up on the station, and knows every duct in it.',
    skills: { Leadership: 3, Mechanics: 3, 'Electrical systems': 4 },
  },
  {
    id: 'adebayo',
    name: 'Michelle Adebayo',
    role: 'Lunar Construction Supervisor',
    age: 31,
    origin: 'Earth, Liberia',
    background: 'She was a supervisor during the construction of a lunar dome, where she adapted quickly to design flaws that could have severely delayed the work.',
    skills: { Leadership: 2, 'Structural eng': 1, Construction: 4, 'Electrical systems': 2 },
  },
  {
    id: 'schulz',
    name: 'Emma Schulz',
    role: 'Field Biologist',
    age: 29,
    origin: 'Earth, Germany',
    background: 'She spent three years cataloging microbes under the ice of Europa.',
    skills: { Biology: 5, Medicine: 2, Piloting: 1 },
  },
  {
    id: 'wade',
    name: 'Steven Wade',
    role: 'Heavy Machinery Mechanic',
    age: 30,
    origin: 'Mars, Hellas Basin',
    background: 'He kept the mining rigs running through two dust storm seasons.',
    skills: { Mechanics: 5, 'Electrical systems': 3 },
  },
  {
    id: 'jackson',
    name: 'Kelsi Jackson',
    role: 'Water Recycling Specialist',
    age: 32,
    origin: 'Earth, Canada',
    background: 'She designed the filters used on most long-range ships.',
    skills: { Chemistry: 4, Mechanics: 2 },
  },
];

const termStyle = { color: 'var(--fr-theme-300)', letterSpacing: '0.1em', textTransform: 'uppercase' };
const valueStyle = { margin: 0, color: 'var(--fr-theme-200)' };

const CrewDetails = ({ row }) => (
  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 20 }}>
    {row.photo && <ImageBox src={row.photo} alt={`${row.name}'s crew photo`} flicker={false} sweep={false} />}
    <dl
      style={{
        display: 'grid',
        flex: '1 1 320px',
        gridTemplateColumns: 'auto 1fr',
        gap: '6px 16px',
        alignContent: 'start',
        margin: 0,
      }}
    >
      <dt style={termStyle}>Origin</dt>
      <dd style={valueStyle}>{row.origin}</dd>
      <dt style={termStyle}>Background</dt>
      <dd style={valueStyle}>{row.background}</dd>
      <dt style={termStyle}>Skills</dt>
      <dd style={valueStyle}>
        <RatingGroup>
          {Object.entries(row.skills).map(([skill, value]) => <Rating key={skill} title={skill} value={value} />)}
        </RatingGroup>
      </dd>
    </dl>
  </div>
);

const renderDetails = (row) => <CrewDetails row={row} />;

const meta = {
  title: 'Components/Table',
  component: Table,
  parameters: {
    docs: { description: { component: DESCRIPTION } },
  },
  args: {
    accessibleLabel: 'Crew',
    columns,
    rows,
  },
  argTypes: {
    columns: {
      description: 'The columns, in order, as `{ key, title, align, width, sortable, compare, render }`. Only `key` and `title` are needed. The first column names each row',
      control: 'object',
    },
    rows: {
      description: "The rows, each an object with a value for each column's `key`. Give each one a unique `id` too if they can change",
      control: 'object',
    },
    title: {
      description: 'Heading shown above the table, which also names it for screen readers',
      control: 'text',
    },
    accessibleLabel: {
      description: "Names it for screen readers, instead of the `title`. Isn't shown on screen. Needed if there's no `title`",
      control: 'text',
    },
    headingLevel: {
      description: "Level of the title's heading, to fit the page's outline. Doesn't change its size",
      control: 'select',
      options: [1, 2, 3, 4, 5, 6],
    },
    defaultSort: {
      description: "The column to sort by at the start, as `{ key, direction }`. `direction` is `'ascending'` or `'descending'`. Can be what `onSort` last gave you",
      control: false,
    },
    onSort: {
      description: "Runs when people sort the table, with `{ key, direction, ids }`. `key` is the column they clicked, `direction` is `null` if it's back to the order of `rows`, and `ids` are the rows' `id`s in their new order",
      control: false,
    },
    renderDetails: {
      description: "Makes the rows open, and returns what to show inside one. Return `null` for a row that doesn't open",
      control: false,
    },
    defaultExpanded: {
      description: 'The `id`s of rows that are open at the start',
      control: false,
    },
    onExpandRow: {
      description: 'Runs when a row opens or closes, with `{ id, row, expanded, expandedIds }`. `expanded` says which, `row` is its data, and `expandedIds` are all the rows open now. Opening or closing every row runs it once for each that changed',
      control: false,
    },
    expandAll: {
      description: 'Shows a button that opens or closes every row, if rows can open',
      control: 'boolean',
    },
    empty: {
      description: "Shown in place of the rows when there are none. Can be text or any component. Use `null` for nothing",
      control: 'text',
    },
    blur: {
      description: 'Adds a soft glow to the text',
      control: 'boolean',
    },
    sound: {
      description: 'Plays sounds, when inside a `SoundProvider`. Turn off to silence just this one',
      control: 'boolean',
    },
    id: {
      description: 'Id of the outermost element, for targeting it in tests, styles or scripts',
      control: 'text',
    },
  },
};

export default meta;

const SHORT_ROWS = `const rows = [
  { id: 1, name: 'Michelle Adebayo', role: 'Lunar Construction Supervisor', age: 31 },
  { id: 2, name: 'Emma Schulz', role: 'Field Biologist', age: 29 },
  { id: 3, name: 'Steven Wade', role: 'Heavy Machinery Mechanic', age: 30 },
];`;

const getSource = (code) => ({ docs: { source: { code } } });

export const Default = {
  parameters: getSource(`${SHORT_ROWS}

const columns = [
  { key: 'name', title: 'Name' },
  { key: 'role', title: 'Prior role' },
  { key: 'age', title: 'Age', align: 'end' },
];

<Table accessibleLabel="Crew" columns={columns} rows={rows} />`),
};

export const WithTitle = {
  parameters: getSource('<Table title="Crew manifest" columns={columns} rows={rows} />'),
  args: {
    title: 'Crew manifest',
    accessibleLabel: undefined
  }
};

/** Click a heading to sort by it, again for the other direction, and once more for the original order. */
export const Sortable = {
  parameters: getSource(`const columns = [
  { key: 'name', title: 'Name', sortable: true },
  { key: 'role', title: 'Prior role', sortable: true },
  { key: 'age', title: 'Age', align: 'end', sortable: true },
];

<Table
  accessibleLabel="Crew"
  columns={columns}
  rows={rows}
  defaultSort={{ key: 'age', direction: 'ascending' }}
/>`),
  args: {
    columns: sortableColumns,
    defaultSort: { key: 'age', direction: 'ascending' }
  }
};

/** Click anywhere on a row to open it. What's inside can be anything. */
export const ExpandingRows = {
  parameters: getSource(`import { ImageBox, Rating, RatingGroup, Table } from 'react-futuristic-retro-ui';

const renderDetails = (row) => (
  <div className="crew-details">
    <ImageBox src={row.photo} alt={\`\${row.name}'s crew photo\`} />
    <p>{row.background}</p>
    <RatingGroup>
      {row.skills.map(({ name, score }) => <Rating key={name} title={name} value={score} />)}
    </RatingGroup>
  </div>
);

<Table
  accessibleLabel="Crew"
  columns={columns}
  rows={rows}
  renderDetails={renderDetails}
  defaultExpanded={['garfield']}
/>`),
  args: {
    renderDetails,
    defaultExpanded: ['garfield']
  }
};

export const SortableAndExpanding = {
  parameters: getSource(`<Table
  title="Crew manifest"
  columns={sortableColumns}
  rows={rows}
  renderDetails={(row) => <p>{row.background}</p>}
/>`),
  args: {
    title: 'Crew manifest',
    accessibleLabel: undefined,
    columns: sortableColumns,
    renderDetails: (row) => <p>{row.background}</p>
  }
};

const TableWithHandlers = (args) => {
  const [message, setMessage] = useState('Sort the table or open a row');
  return (
    <>
      <Table
        {...args}
        onSort={(sort) => setMessage(`onSort: ${JSON.stringify(sort)}`)}
        onExpandRow={({ id, expanded, expandedIds }) => (
          setMessage(`onExpandRow: ${JSON.stringify({ id, expanded, expandedIds })}`)
        )}
      />
      <p style={{ color: 'var(--fr-theme-300)', fontFamily: 'var(--fr-font-display)', overflowWrap: 'anywhere' }}>
        {message}
      </p>
    </>
  );
};

/** Shows what `onSort` and `onExpandRow` last got, without the `row`, which is all of that row's data. */
export const Handlers = {
  parameters: getSource(`<Table
  accessibleLabel="Crew"
  columns={sortableColumns}
  rows={rows}
  renderDetails={(row) => <p>{row.background}</p>}
  onSort={({ key, direction, ids }) => {}}
  onExpandRow={({ id, row, expanded, expandedIds }) => {}}
/>`),
  args: {
    columns: sortableColumns,
    renderDetails: (row) => <p>{row.background}</p>
  },
  render: (args) => <TableWithHandlers {...args} />,
};

const LEVELS = ['Low', 'Medium', 'High'];

/**
 * `render` shows something other than the plain value, and `compare` sorts in an order of your own. Here, the
 * last row has nothing to open.
 */
export const CustomColumns = {
  parameters: getSource(`const LEVELS = ['Low', 'Medium', 'High'];

const columns = [
  { key: 'system', title: 'System', sortable: true },
  {
    key: 'risk',
    title: 'Risk',
    sortable: true,
    compare: (a, b) => LEVELS.indexOf(a.risk) - LEVELS.indexOf(b.risk),
  },
  {
    key: 'id',
    title: 'Actions',
    align: 'end',
    render: (row) => <Button size="small" onClick={() => scan(row.id)}>Scan {row.system}</Button>,
  },
];

<Table
  accessibleLabel="Systems"
  columns={columns}
  rows={rows}
  renderDetails={(row) => row.note && <p>{row.note}</p>}
  expandAll={false}
/>`),
  args: {
    accessibleLabel: 'Systems',
    columns: [
      { key: 'system', title: 'System', sortable: true },
      {
        key: 'risk',
        title: 'Risk',
        sortable: true,
        compare: (a, b) => LEVELS.indexOf(a.risk) - LEVELS.indexOf(b.risk),
      },
      {
        key: 'id',
        title: 'Actions',
        align: 'end',
        render: (row) => <Button size="small">Scan {row.system}</Button>,
      },
    ],
    rows: [
      { id: 1, system: 'Oxygen', risk: 'High', note: 'The scrubbers on deck 4 need new filters.' },
      { id: 2, system: 'Hull', risk: 'Low', note: 'Last checked after the asteroid field.' },
      { id: 3, system: 'Navigation', risk: 'Medium', note: null },
    ],
    renderDetails: (row) => row.note && <p>{row.note}</p>,
    expandAll: false
  }
};

/** What it shows with no rows, unless you pass your own `empty`. */
export const Empty = {
  args: {
    rows: []
  }
};

/** `empty` can be any component. */
export const CustomEmpty = {
  parameters: getSource(`<Table
  accessibleLabel="Crew"
  columns={columns}
  rows={[]}
  empty={(
    <>
      <p>No one has signed on yet.</p>
      <Button icon={<AddIcon />} onClick={addCrew}>Add crew</Button>
    </>
  )}
/>`),
  args: {
    rows: [],
    empty: (
      <>
        <p>No one has signed on yet.</p>
        <Button icon={<AddIcon />}>Add crew</Button>
      </>
    )
  }
};

export const EmptyWhileLoading = {
  parameters: getSource(`<Table
  accessibleLabel="Crew"
  columns={columns}
  rows={crew}
  empty={isLoading ? <Loader title="Loading" /> : 'No crew on board'}
/>`),
  args: {
    rows: [],
    empty: <Loader title="Loading" />
  }
};

/** In a narrow space, the text wraps. If there still isn't enough room, it scrolls sideways. */
export const Narrow = {
  parameters: { docs: { canvas: { sourceState: 'none' } } },
  decorators: [
    (Story) => <div style={{ width: 200 }}><Story /></div>,
  ],
  // Once it's been measured, the keyboard can scroll it
  play: async ({ canvas }) => {
    await expect(await canvas.findByRole('region', { name: 'Crew' })).toHaveAttribute('tabindex', '0');
  },
};

export const NoBlur = {
  args: {
    blur: false,
    columns: sortableColumns,
    renderDetails: (row) => row.background
  }
};

/**
 * Inside a `SoundProvider`, the headings and the rows that open sound like a `Button`. See
 * [SoundProvider](?path=/docs/components-soundprovider--docs) for all of the options.
 */
export const WithSounds = {
  parameters: getSource(`import { Table } from 'react-futuristic-retro-ui';
import { SoundProvider } from 'react-futuristic-retro-ui/sounds';

<SoundProvider volume={0.3}>
  <Table accessibleLabel="Crew" columns={columns} rows={rows} renderDetails={renderDetails} />
</SoundProvider>`),
  args: {
    columns: sortableColumns,
    renderDetails: (row) => <p>{row.background}</p>
  },
  decorators: [withSounds({ volume: 0.3 })],
};

const getNames = (canvas) => canvas.getAllByRole('rowheader').map(({ textContent }) => textContent);

/* Only a test, so it isn't shown in Storybook */
export const Sorting = {
  tags: ['!dev', '!autodocs'],
  args: {
    columns: sortableColumns,
    renderDetails: (row) => <p>{row.background}</p>
  },
  play: async ({ canvas }) => {
    const given = rows.map(({ name }) => name);
    const heading = canvas.getByRole('columnheader', { name: 'Name' });
    const button = canvas.getByRole('button', { name: 'Name' });
    await expect(getNames(canvas)).toEqual(given);

    // An open row goes with its row
    await userEvent.click(canvas.getByRole('button', { name: 'Steven Wade' }));
    await userEvent.click(button);
    await expect(heading).toHaveAttribute('aria-sort', 'ascending');
    await expect(getNames(canvas)).toEqual([...given].sort());
    await expect(canvas.getByText(/mining rigs/).closest('tr').previousElementSibling).toHaveTextContent('Steven Wade');

    await userEvent.click(button);
    await expect(heading).toHaveAttribute('aria-sort', 'descending');
    await expect(getNames(canvas)).toEqual([...given].sort().reverse());

    await userEvent.click(button);
    await expect(heading).not.toHaveAttribute('aria-sort');
    await expect(getNames(canvas)).toEqual(given);
  },
};

/* Only a test, so it isn't shown in Storybook */
export const Expanding = {
  tags: ['!dev', '!autodocs'],
  args: {
    columns: [...columns, { key: 'id', title: 'Call', render: () => <Button size="small">Call</Button> }],
    renderDetails: (row) => (row.id === 'wade' ? null : <p>{row.background}</p>)
  },
  play: async ({ canvas }) => {
    const toggle = canvas.getByRole('button', { name: 'Emma Schulz' });
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');

    // With the keyboard, then by clicking elsewhere on the row
    toggle.focus();
    await userEvent.keyboard('{Enter}');
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await expect(canvas.getByText(/microbes/)).toBeVisible();
    await userEvent.click(canvas.getByText('Field Biologist'));
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await expect(canvas.queryByText(/microbes/)).toBeNull();

    // A button in the row does only its own job
    await userEvent.click(canvas.getAllByRole('button', { name: 'Call' })[1]);
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');

    // Steven has nothing to open
    await expect(canvas.queryByRole('button', { name: 'Steven Wade' })).toBeNull();
    await userEvent.click(canvas.getByRole('button', { name: 'Expand all' }));
    await expect(canvas.getAllByRole('button', { expanded: true })).toHaveLength(rows.length - 1);
    await userEvent.click(canvas.getByRole('button', { name: 'Collapse all' }));
    await expect(canvas.queryAllByRole('button', { expanded: true })).toHaveLength(0);
  },
};

/* Only a test, so it isn't shown in Storybook */
export const HandlersTest = {
  tags: ['!dev', '!autodocs'],
  args: {
    columns: sortableColumns,
    // What onSort gives for the original order, which works as a starting point too
    defaultSort: { key: 'name', direction: null },
    // The second one isn't in the table
    defaultExpanded: ['schulz', 'gone'],
    renderDetails: (row) => (row.id === 'wade' ? null : <p>{row.background}</p>),
    onSort: fn(),
    onExpandRow: fn()
  },
  play: async ({ canvas, args: { onSort, onExpandRow } }) => {
    const ids = rows.map(({ id }) => id);
    const byName = ['schulz', 'garfield', 'jackson', 'adebayo', 'wade'];
    await expect(getNames(canvas)).toEqual(rows.map(({ name }) => name));
    await expect(onSort).not.toHaveBeenCalled();
    await expect(onExpandRow).not.toHaveBeenCalled();

    const sortButton = canvas.getByRole('button', { name: 'Name' });
    await userEvent.click(sortButton);
    await expect(onSort).toHaveBeenLastCalledWith({ key: 'name', direction: 'ascending', ids: byName });
    await userEvent.click(sortButton);
    await expect(onSort).toHaveBeenLastCalledWith({ key: 'name', direction: 'descending', ids: byName.toReversed() });
    await userEvent.click(sortButton);
    await expect(onSort).toHaveBeenLastCalledWith({ key: 'name', direction: null, ids });
    await expect(onSort).toHaveBeenCalledTimes(3);
    await expect(onExpandRow).not.toHaveBeenCalled();

    // With its button, then by clicking elsewhere on the row
    const change = { id: 'garfield', row: rows[0] };
    await userEvent.click(canvas.getByRole('button', { name: 'James Garfield' }));
    await expect(onExpandRow).toHaveBeenLastCalledWith({ ...change, expanded: true, expandedIds: ['garfield', 'schulz'] });
    await userEvent.click(canvas.getByText('Maintenance Supervisor'));
    await expect(onExpandRow).toHaveBeenLastCalledWith({ ...change, expanded: false, expandedIds: ['schulz'] });
    await expect(onExpandRow).toHaveBeenCalledTimes(2);

    // Only for the rows that changed: not Emma, who was open, or Steven, who has nothing to open
    onExpandRow.mockClear();
    const openable = ids.filter((id) => id !== 'wade');
    await userEvent.click(canvas.getByRole('button', { name: 'Expand all' }));
    await expect(onExpandRow.mock.calls.map(([{ id }]) => id)).toEqual(['garfield', 'adebayo', 'jackson']);
    await expect(onExpandRow).toHaveBeenLastCalledWith({ id: 'jackson', row: rows[4], expanded: true, expandedIds: openable });
    onExpandRow.mockClear();
    await userEvent.click(canvas.getByRole('button', { name: 'Collapse all' }));
    await expect(onExpandRow.mock.calls.map(([{ id }]) => id)).toEqual(openable);
    await expect(onExpandRow).toHaveBeenLastCalledWith({ id: 'jackson', row: rows[4], expanded: false, expandedIds: [] });
  },
};

/* Only a test, so it isn't shown in Storybook */
export const EmptyTest = {
  tags: ['!dev', '!autodocs'],
  render: (args) => (
    <>
      <Table {...args} accessibleLabel="Default" rows={[]} renderDetails={renderDetails} />
      <Table {...args} accessibleLabel="Custom" rows={[]} empty={<Button>Add crew</Button>} />
      <Table {...args} accessibleLabel="Nothing" rows={[]} empty={null} />
      <Table {...args} accessibleLabel="Full" />
    </>
  ),
  play: async ({ canvas }) => {
    const getTable = (name) => canvas.getByRole('table', { name });
    await expect(getTable('Default').tBodies[0]).toHaveTextContent(/^Nothing to show$/);
    await expect(canvas.queryByRole('button', { name: 'Expand all' })).not.toBeInTheDocument();
    await expect(getTable('Custom').tBodies[0]).toHaveTextContent(/^Add crew$/);
    await expect(getTable('Nothing').tBodies[0]).toBeEmptyDOMElement();
    await expect(getTable('Full').tBodies[0]).not.toHaveTextContent('Nothing to show');
  },
};
