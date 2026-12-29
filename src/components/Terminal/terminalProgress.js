/*
 * How far a Terminal has got with its lines: `line` is how many are finished, and `char` is how
 * many characters of the next one are typed. `lines` is the array they were counted in.
 */
export const START = { lines: [], line: 0, char: 0 };

/* Lines can be plain strings, which are messages */
export const getLine = (line) =>
  typeof line === 'string' ? { type: 'message', text: line } : { type: 'message', ...line };

const isSame = (a, b) => {
  if (a === undefined || b === undefined) return false;
  const [lineA, lineB] = [getLine(a), getLine(b)];
  return lineA.id === lineB.id && lineA.text === lineB.text && lineA.type === lineB.type;
};

/* The user has already typed their commands, so those are shown without waiting */
const skipCommands = (progress) => {
  let { line } = progress;
  while (line < progress.lines.length && getLine(progress.lines[line]).type === 'command') line += 1;
  return line === progress.line ? progress : { ...progress, line, char: 0 };
};

/*
 * Finds the latest line shown so far, or being typed, that has an id and is still in the new
 * lines. Returns where it was and where it is now, or undefined if there isn't one.
 */
const findAnchor = (progress, lines) => {
  const places = new Map(lines.map((line, index) => [getLine(line).id, index]));
  for (let from = Math.min(progress.line, progress.lines.length - 1); from >= 0; from -= 1) {
    const { id } = getLine(progress.lines[from]);
    if (id !== undefined && places.has(id)) return { from, to: places.get(id) };
  }
  return undefined;
};

/*
 * Carries on after the lines change, from the first one that's different. With ids, it can tell
 * where it was even if earlier lines have been removed.
 */
export const changeLines = (progress, lines) => {
  const anchor = findAnchor(progress, lines);
  const moved = anchor ? anchor.to - anchor.from : 0;
  let old = anchor ? Math.min(anchor.from + 1, progress.line) : 0;
  while (old < progress.line && isSame(progress.lines[old], lines[old + moved])) old += 1;

  const line = old + moved;
  const isStillTyping = old === progress.line && isSame(progress.lines[old], lines[line]);
  return skipCommands({ lines, line, char: isStillTyping ? progress.char : 0 });
};

export const typeTo = (progress, char) => ({ ...progress, char });

export const finishLine = (progress) =>
  skipCommands({ ...progress, line: progress.line + 1, char: 0 });

export const finishAll = (lines) => ({ lines, line: lines.length, char: 0 });
