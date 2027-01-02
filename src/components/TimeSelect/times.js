/* Times here are in minutes since midnight */
const DAY = 24 * 60;

/* Reads a time such as '07:00', '7:00' or '24:00'. Anything else is undefined. */
export const readTime = (text) => {
  const [, hours, minutes] = /^(\d{1,2}):([0-5]\d)/.exec(text ?? '') ?? [];
  const time = Number(hours) * 60 + Number(minutes);
  return time <= DAY ? time % DAY : undefined;
};

/* As '07:00', the same as the browser's own time fields */
const toValue = (time) =>
  `${String(Math.floor(time / 60)).padStart(2, '0')}:${String(time % 60).padStart(2, '0')}`;

const toLabel = (time, hourFormat) => {
  const value = toValue(time);
  if (Number(hourFormat) === 24) return value;
  const hours = Math.floor(time / 60);
  return `${hours % 12 || 12}${value.slice(2)} ${hours < 12 ? 'am' : 'pm'}`;
};

/* Writes a time the way the options do, so '7:00' matches '07:00' */
export const toOptionValue = (text) => {
  const time = readTime(text);
  return time === undefined ? text : toValue(time);
};

const isExcluded = (time, exclude) =>
  exclude.some((item) => {
    if (typeof item === 'string') return readTime(item) === time;
    const from = readTime(item.from);
    const to = readTime(item.to);
    if (from === undefined || to === undefined) return false;
    // One that ends earlier than it starts goes past midnight
    return from <= to ? time >= from && time < to : time >= from || time < to;
  });

/*
 * Makes the options for SingleSelect. They go from the start time, past midnight if they need to, to the
 * end time, or for a whole day without one.
 */
export const getTimeOptions = ({ step, start, end, exclude, showExcluded, hourFormat }) => {
  const first = readTime(start) ?? 0;
  const last = readTime(end);
  const length = last === undefined ? DAY - 1 : (last - first + DAY) % DAY;
  // Always at least a minute, as it would never reach the end otherwise
  const gap = Math.max(Math.round(step) || 1, 1);

  return Array.from({ length: Math.floor(length / gap) + 1 }, (_, index) => (first + index * gap) % DAY)
    .map((time) => ({
      value: toValue(time),
      label: toLabel(time, hourFormat),
      disabled: isExcluded(time, exclude),
    }))
    .filter(({ disabled }) => showExcluded || !disabled);
};
