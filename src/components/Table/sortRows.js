/* Ignores capitals and accents, and puts "Deck 2" before "Deck 10" */
const collator = new Intl.Collator(undefined, { numeric: true, sensitivity: 'base' });

const isEmpty = (value) => value === undefined || value === null || value === '' || Number.isNaN(value);

const compareValues = (a, b) => {
  if (typeof a === 'string' || typeof b === 'string') return collator.compare(String(a), String(b));
  // Numbers, dates, and true or false
  return Number(a) - Number(b);
};

/*
 * Returns the entries in a new order, by one column. Each entry has a `row`. Empty values go last in
 * both directions, and rows that match stay in the order they were given.
 */
export const sortRows = (entries, { key, compare }, direction) => {
  const sign = direction === 'descending' ? -1 : 1;
  return [...entries].sort(({ row: a }, { row: b }) => {
    if (compare) return sign * compare(a, b);
    const emptyA = isEmpty(a[key]);
    const emptyB = isEmpty(b[key]);
    if (emptyA || emptyB) return emptyA - emptyB;
    return sign * compareValues(a[key], b[key]);
  });
};

/* Each click on a heading goes up, then down, then back to the order the rows were given in */
export const getNextSort = (sort, key) => {
  if (sort?.key !== key) return { key, direction: 'ascending' };
  return sort.direction === 'descending' ? undefined : { key, direction: 'descending' };
};
