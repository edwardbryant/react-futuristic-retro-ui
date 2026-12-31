import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { useReducedMotion } from '../../helpers/useReducedMotion';
import { useSound } from '../../sounds/useSound';
import { START, changeLines, finishAll, finishLine, getLine, typeTo } from './terminalProgress';
import { useCommandHistory } from './useCommandHistory';
import styles from './Terminal.module.css';

/* Always the same array, as a new one on each render would look like the lines had changed */
const NO_LINES = [];

/* How close to the bottom still counts as being there, in pixels */
const BOTTOM_SPACE = 8;

/**
 * Shows output one line at a time, like an old computer terminal, with an optional command line.
 * It has no border, so put it in a Panel for one. It grows to fit its lines, unless `style` or
 * `className` sets a height. Then it scrolls, and follows the newest line.
 * Also accepts all native `<div>` attributes.
 *
 * @param {object} props
 * @param {(string | { text: string, type?: 'message' | 'response' | 'command', pause?: number, id?: string | number })[]} props.lines The output. Add to the end to show more, or pass an empty array to clear it. A 'message', like a plain string, is typed out after a >. A 'response' is dimmer and appears whole. A 'command' is one the user entered, so it appears right away. `pause` replaces `lineDelay` for that line. Give each a unique `id` if you remove old lines from the start, so the rest aren't shown again
 * @param {(command: string) => void} [props.onCommand] Called with the text when the user enters a command. Without it, there's no command line. The up and down arrow keys bring back earlier commands. Commands aren't shown in the output unless you add them to `lines`
 * @param {() => void} [props.onDone] Called when every line has been shown, and again after any you add
 * @param {number} [props.lineDelay] Wait before each line, in milliseconds
 * @param {number} [props.typeDelay] Wait between the characters of a message, in milliseconds
 * @param {boolean} [props.instant] Shows every line at once, with no typing or sounds. Can be turned on partway, such as for a skip button
 * @param {string} [props.accessibleLabel] Names the output for screen readers
 * @param {string} [props.accessibleCommandLabel] Names the command line for screen readers
 * @param {boolean} [props.blur] Adds a soft glow to the text and cursor
 * @param {boolean} [props.sound] Plays a sound as each line appears, when inside a `SoundProvider`. Set to false to turn it off
 * @param {string} [props.id] Id of the terminal, for targeting it in tests, styles or scripts
 */
const Terminal = ({
  lines = NO_LINES,
  onCommand,
  onDone,
  lineDelay = 700,
  typeDelay = 38,
  instant = false,
  accessibleLabel = 'Terminal',
  accessibleCommandLabel = 'Command',
  blur = true,
  sound = true,
  className,
  onClick,
  ...rest
}, ref) => {
  const [storedProgress, setProgress] = useState(START);
  const [isScrollable, setIsScrollable] = useState(false);
  const screenRef = useRef(null);
  const contentRef = useRef(null);
  const inputRef = useRef(null);
  const isAtBottomRef = useRef(true);
  const onDoneRef = useRef(onDone);
  const reducedMotion = useReducedMotion();
  const playSound = useSound(sound);
  const { addCommand, handleKeyDown } = useCommandHistory();

  // Updates while rendering, so old lines never show for a moment after they're replaced
  let progress = storedProgress;
  if (progress.lines !== lines) progress = changeLines(progress, lines);
  if (instant && progress.line < lines.length) progress = finishAll(lines);
  if (progress !== storedProgress) setProgress(progress);

  // Gives the app the same element that's used here
  useImperativeHandle(ref, () => screenRef.current, []);

  const lineCount = lines.length;
  const isDone = progress.line >= lineCount;
  const { type, text, pause } = isDone ? {} : getLine(lines[progress.line]);
  const { line, char } = progress;
  const lastId = lineCount > 0 ? getLine(lines[lineCount - 1]).id : undefined;

  useEffect(() => {
    onDoneRef.current = onDone;
  }, [onDone]);

  // Takes the next step after its wait: types a character, or finishes the line
  useEffect(() => {
    if (isDone) return undefined;
    const length = type === 'message' ? Array.from(text).length : 0;

    let delay = typeDelay;
    if (char === 0) delay = pause ?? lineDelay;
    else if (char >= length) delay = lineDelay / 2;

    const timer = setTimeout(() => {
      if (char === 0 && text) playSound('line');
      setProgress((current) => {
        if (char >= length) return finishLine(current);
        return typeTo(current, reducedMotion ? length : char + 1);
      });
    }, delay);
    return () => clearTimeout(timer);
  }, [isDone, type, text, pause, line, char, lineDelay, typeDelay, reducedMotion, playSound]);

  useEffect(() => {
    if (isDone && lineCount > 0) onDoneRef.current?.();
    // The id also changes when a line is added as an old one is removed, which leaves the same number
  }, [isDone, lineCount, lastId]);

  // Follows the newest line, unless the user has scrolled up to read
  useEffect(() => {
    const screen = screenRef.current;
    const observer = new ResizeObserver(() => {
      setIsScrollable(screen.scrollHeight > screen.clientHeight);
      if (isAtBottomRef.current) screen.scrollTop = screen.scrollHeight;
    });
    observer.observe(screen);
    observer.observe(contentRef.current);

    const handleScroll = () => {
      isAtBottomRef.current =
        screen.scrollHeight - screen.scrollTop - screen.clientHeight < BOTTOM_SPACE;
    };
    screen.addEventListener('scroll', handleScroll);
    return () => {
      observer.disconnect();
      screen.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleSubmit = (event) => {
    event.preventDefault();
    // React would also run the onSubmit of any form that this is shown inside of
    event.stopPropagation();
    const input = event.currentTarget.elements.command;
    const command = input.value.trim();
    if (!command) return;
    input.value = '';
    addCommand(command);
    isAtBottomRef.current = true;
    onCommand(command);
  };

  // Clicking anywhere goes to the command line, unless the click was the end of selecting text
  const handleClick = (event) => {
    onClick?.(event);
    if (event.defaultPrevented || !window.getSelection().isCollapsed) return;
    // Doesn't scroll, as the user may be reading earlier lines
    inputRef.current?.focus({ preventScroll: true });
  };

  const classes = [styles.Terminal, blur && styles['Terminal--blur'], className]
    .filter(Boolean)
    .join(' ');
  const prompt = <span className={styles.Terminal__prompt}>&gt; </span>;

  // The command line has a prompt and cursor of its own, so there's only one of each while waiting
  const hasCurrentLine = char > 0 || !onCommand;

  return (
    // Scrolling with the keyboard needs something to focus, which can be the command line
    <div tabIndex={isScrollable && !onCommand ? 0 : undefined} {...rest} ref={screenRef} className={classes} onClick={handleClick}>
      <div ref={contentRef}>
        <div className={styles.Terminal__output} role="log" aria-label={accessibleLabel}>
          {lines.slice(0, line).map((item, index) => {
            const shown = getLine(item);
            return (
              <p key={shown.id === undefined ? index : `id-${shown.id}`} className={`${styles.Terminal__line} ${styles[`Terminal__line--${shown.type}`]}`}>
                {shown.type !== 'response' && prompt}
                {shown.text}
              </p>
            );
          })}
          {/* Hidden from screen readers, which read each line once it's finished */}
          {hasCurrentLine && (
            <p className={`${styles.Terminal__line} ${styles['Terminal__line--message']}`} aria-hidden="true">
              {type !== 'response' && prompt}
              {char > 0 && Array.from(text).slice(0, char).join('')}
              <span className={styles.Terminal__cursor} />
            </p>
          )}
        </div>
        {onCommand && (
          <form className={styles.Terminal__form} onSubmit={handleSubmit}>
            <span className={styles.Terminal__prompt} aria-hidden="true">&gt;</span>
            <input
              ref={inputRef}
              name="command"
              className={styles.Terminal__input}
              aria-label={accessibleCommandLabel}
              onKeyDown={handleKeyDown}
              // The CSS uses the placeholder to tell when it's empty
              placeholder=" "
              autoComplete="off"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              enterKeyHint="send"
            />
          </form>
        )}
      </div>
    </div>
  );
};

export default /* @__PURE__ */ forwardRef(Terminal);
