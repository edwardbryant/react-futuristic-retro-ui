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
  return lineA.text === lineB.text && lineA.type === lineB.type;
};

/* The user has already typed their commands, so those are shown without waiting */
const skipCommands = (progress) => {
  let { line } = progress;
  while (line < progress.lines.length && getLine(progress.lines[line]).type === 'command') line += 1;
  return line === progress.line ? progress : { ...progress, line, char: 0 };
};

/* Carries on after the lines change, from the first one that's different */
export const changeLines = (progress, lines) => {
  let line = 0;
  while (line < progress.line && isSame(progress.lines[line], lines[line])) line += 1;
  const isStillTyping = line === progress.line && isSame(progress.lines[line], lines[line]);
  return skipCommands({ lines, line, char: isStillTyping ? progress.char : 0 });
};

export const typeTo = (progress, char) => ({ ...progress, char });

export const finishLine = (progress) =>
  skipCommands({ ...progress, line: progress.line + 1, char: 0 });

export const finishAll = (lines) => ({ lines, line: lines.length, char: 0 });
