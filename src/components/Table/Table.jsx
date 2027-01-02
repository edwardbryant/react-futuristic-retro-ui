import { forwardRef, Fragment, useEffect, useId, useRef, useState } from 'react';
import { useNameWarning } from '../../helpers/useNameWarning';
import { ChevronDownIcon, ChevronRightIcon, ChevronUpIcon } from '../../icons';
import { useSound } from '../../sounds/useSound';
import Button from '../Button/Button';
import { getNextSort, sortRows } from './sortRows';
import styles from './Table.module.css';

/* Things in a row that do something themselves, so clicking them doesn't open the row too */
const CONTROLS = 'a, button, input, select, textarea, label, summary, [role="button"]';

/**
 * Rows of data in columns. Columns can be sortable, and rows can open to show more about them.
 * In a narrow space, the text wraps, then the table scrolls sideways.
 * Also accepts all native `<div>` attributes.
 *
 * @param {object} props
 * @param {{ key: string, title: import('react').ReactNode, align?: 'start' | 'center' | 'end', width?: number | string, sortable?: boolean, compare?: (a: any, b: any) => number, render?: (row: any) => import('react').ReactNode }[]} props.columns The columns, in order. `key` is the name of the value to show from each row, and `title` is the heading. The first column names each row
 * @param {Record<string, any>[]} props.rows The rows, each an object with a value for each column's `key`. Give each one a unique `id` too if they can change
 * @param {import('react').ReactNode} [props.title] Heading shown above the table, which also names it for screen readers
 * @param {string} [props.accessibleLabel] Names it for screen readers, instead of the `title`. Isn't shown on screen. Needed if there's no `title`
 * @param {1 | 2 | 3 | 4 | 5 | 6} [props.headingLevel] Level of the title's heading, to fit the page's outline. Doesn't change its size
 * @param {{ key: string, direction: 'ascending' | 'descending' | null }} [props.defaultSort] The column to sort by at the start. The order of `rows` by default. Can be what `onSort` last gave you
 * @param {(sort: { key: string, direction: 'ascending' | 'descending' | null, ids: (string | number)[] }) => void} [props.onSort] Runs when people sort the table. `key` is the column they clicked, `direction` is null if it's back to the order of `rows`, and `ids` are the rows' `id`s in their new order
 * @param {(row: any) => import('react').ReactNode} [props.renderDetails] Makes the rows open, and returns what to show inside one. Return null for a row that doesn't open
 * @param {(string | number)[]} [props.defaultExpanded] The `id`s of rows that are open at the start
 * @param {(change: { id: string | number, row: any, expanded: boolean, expandedIds: (string | number)[] }) => void} [props.onExpandRow] Runs when a row opens or closes. `expanded` says which, `row` is its data, and `expandedIds` are all the rows open now. Opening or closing every row runs it once for each that changed
 * @param {boolean} [props.expandAll] Shows a button that opens or closes every row, if rows can open
 * @param {import('react').ReactNode} [props.empty] Shown in place of the rows when there are none. Can be text or any component. 'Nothing to show' by default. Use null for nothing
 * @param {boolean} [props.blur] Adds a soft glow to the text
 * @param {boolean} [props.sound] Plays sounds, when inside a `SoundProvider`. Set to false to turn them off
 * @param {string} [props.id] Id of the outermost element, for targeting it in tests, styles or scripts
 */
const Table = ({
  columns,
  rows,
  title,
  accessibleLabel,
  headingLevel = 3,
  defaultSort,
  onSort,
  renderDetails,
  defaultExpanded = [],
  onExpandRow,
  expandAll = true,
  empty = 'Nothing to show',
  blur = true,
  sound = true,
  className,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledBy,
  ...rest
}, ref) => {
  const ownId = useId();
  const titleId = `${ownId}-title`;
  const scrollerRef = useRef(null);
  const tableRef = useRef(null);
  const playSound = useSound(sound);
  const [sort, setSort] = useState(defaultSort?.direction ? defaultSort : undefined);
  const [expanded, setExpanded] = useState(defaultExpanded);
  const [isScrollable, setIsScrollable] = useState(false);
  const Heading = `h${headingLevel}`;

  const label = accessibleLabel ?? ariaLabel;
  const names = {
    'aria-label': label,
    'aria-labelledby': ariaLabelledBy ?? (title && !label ? titleId : undefined),
  };
  useNameWarning('Table', { title, accessibleLabel: label }, { 'aria-labelledby': ariaLabelledBy });

  // Lets people scroll it with the keyboard, but only adds a stop for the Tab key when it's needed
  useEffect(() => {
    const scroller = scrollerRef.current;
    const observer = new ResizeObserver(() => setIsScrollable(scroller.scrollWidth > scroller.clientWidth));
    observer.observe(scroller);
    observer.observe(tableRef.current);
    return () => observer.disconnect();
  }, []);

  const entries = rows.map((row, index) => {
    const details = renderDetails?.(row) ?? false;
    return { row, index, rowKey: row.id ?? index, details, canOpen: details !== false };
  });
  const findColumn = (wanted) => wanted && columns.find(({ key }) => key === wanted.key);
  const sortColumn = findColumn(sort);
  const shown = sortColumn ? sortRows(entries, sortColumn, sort.direction) : entries;

  const openable = entries.filter(({ canOpen }) => canOpen).map(({ rowKey }) => rowKey);
  const allOpen = openable.every((rowKey) => expanded.includes(rowKey));

  const toggleSort = (key) => {
    playSound('click');
    const next = getNextSort(sort, key);
    setSort(next);
    if (!onSort) return;
    const sorted = next ? sortRows(entries, findColumn(next), next.direction) : entries;
    onSort({ key, direction: next?.direction ?? null, ids: sorted.map(({ rowKey }) => rowKey) });
  };

  const changeExpanded = (next) => {
    setExpanded(next);
    if (!onExpandRow) return;
    // Leaves out rows that are gone, or no longer open
    const expandedIds = openable.filter((rowKey) => next.includes(rowKey));
    entries.forEach(({ row, rowKey, canOpen }) => {
      const isOpen = next.includes(rowKey);
      if (!canOpen || isOpen === expanded.includes(rowKey)) return;
      onExpandRow({ id: rowKey, row, expanded: isOpen, expandedIds });
    });
  };

  const toggleRow = (rowKey) => {
    playSound('click');
    changeExpanded(expanded.includes(rowKey)
      ? expanded.filter((other) => other !== rowKey)
      : [...expanded, rowKey]);
  };

  // A larger target for a mouse or finger. The button in the row is for everyone else.
  const handleRowClick = (event, rowKey) => {
    const { target, currentTarget } = event;
    // React also sends clicks from a Dialog opened in the row, which is somewhere else on the page
    if (!currentTarget.contains(target) || target.closest(CONTROLS)) return;
    // Selecting text to copy it ends with a click
    if (window.getSelection()?.toString()) return;
    toggleRow(rowKey);
  };

  // Touch screens report a tap as a hover, so only a mouse makes the hover sound
  const handlePointerEnter = (event) => {
    if (event.pointerType === 'mouse') playSound('hover');
  };

  const classes = [styles.Table, blur && styles['Table--blur'], className].filter(Boolean).join(' ');

  const showExpandAll = expandAll && openable.length > 0;

  return (
    <div {...rest} ref={ref} className={classes}>
      {(title || showExpandAll) && (
        <div className={styles.Table__header}>
          {title && <Heading id={titleId} className={styles.Table__title}>{title}</Heading>}
          {showExpandAll && (
            <Button
              size="small"
              blur={blur}
              sound={sound}
              icon={allOpen ? <ChevronDownIcon /> : <ChevronRightIcon />}
              className={styles.Table__expandAll}
              onClick={() => changeExpanded(allOpen ? [] : openable)}
            >
              {allOpen ? 'Collapse all' : 'Expand all'}
            </Button>
          )}
        </div>
      )}
      <div
        ref={scrollerRef}
        className={styles.Table__scroller}
        {...(isScrollable && { role: 'region', tabIndex: 0, ...names })}
      >
        <table ref={tableRef} className={styles.Table__table} {...names}>
          <thead className={styles.Table__head}>
            <tr className={styles.Table__headings}>
              {columns.map(({ key, title: heading, align, width, sortable }) => {
                const direction = sortColumn?.key === key ? sort.direction : undefined;
                return (
                  <th
                    key={key}
                    scope="col"
                    aria-sort={direction}
                    className={styles.Table__heading}
                    style={{ textAlign: align, width }}
                  >
                    {sortable
                      ? (
                        <button
                          type="button"
                          className={direction ? `${styles.Table__sort} ${styles['Table__sort--active']}` : styles.Table__sort}
                          onClick={() => toggleSort(key)}
                          onPointerEnter={handlePointerEnter}
                        >
                          {heading}
                          <span className={styles.Table__arrows}>
                            <ChevronUpIcon className={direction === 'ascending' ? styles['Table__arrow--active'] : undefined} />
                            <ChevronDownIcon className={direction === 'descending' ? styles['Table__arrow--active'] : undefined} />
                          </span>
                        </button>
                      )
                      : heading}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody className={styles.Table__body}>
            {rows.length === 0 && empty && (
              <tr>
                <td colSpan={columns.length} className={styles.Table__empty}>{empty}</td>
              </tr>
            )}
            {shown.map(({ row, index, rowKey, details, canOpen }) => {
              const isOpen = canOpen && expanded.includes(rowKey);
              const nameId = `${ownId}-name-${index}`;
              const detailsId = `${ownId}-details-${index}`;
              const rowClasses = [
                styles.Table__row,
                canOpen && styles['Table__row--expandable'],
                isOpen && styles['Table__row--open'],
              ]
                .filter(Boolean)
                .join(' ');

              return (
                <Fragment key={rowKey}>
                  <tr
                    className={rowClasses}
                    onClick={canOpen ? (event) => handleRowClick(event, rowKey) : undefined}
                    onPointerEnter={canOpen ? handlePointerEnter : undefined}
                  >
                    {columns.map(({ key, align, render }, columnIndex) => {
                      const value = render ? render(row) : row[key];
                      if (columnIndex > 0) {
                        return <td key={key} className={styles.Table__cell} style={{ textAlign: align }}>{value}</td>;
                      }
                      return (
                        <th
                          key={key}
                          scope="row"
                          className={`${styles.Table__cell} ${styles['Table__cell--name']}`}
                          style={{ textAlign: align }}
                        >
                          {openable.length > 0
                            ? (
                              <div className={styles.Table__name}>
                                {canOpen
                                  ? (
                                    <button
                                      type="button"
                                      aria-expanded={isOpen}
                                      aria-controls={isOpen ? detailsId : undefined}
                                      aria-labelledby={nameId}
                                      className={styles.Table__toggle}
                                      onClick={() => toggleRow(rowKey)}
                                    >
                                      <ChevronRightIcon className={styles.Table__chevron} />
                                    </button>
                                  )
                                  // Keeps its text level with the rows that open
                                  : <span className={styles.Table__toggle} />}
                                <span id={nameId}>{value}</span>
                              </div>
                            )
                            : value}
                        </th>
                      );
                    })}
                  </tr>
                  {isOpen && (
                    <tr id={detailsId} className={styles.Table__detailsRow}>
                      <td colSpan={columns.length} className={styles.Table__details}>{details}</td>
                    </tr>
                  )}
                </Fragment>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default /* @__PURE__ */ forwardRef(Table);
