import { Children, forwardRef, isValidElement, useEffect, useId, useRef, useState } from 'react';
import { useNameWarning } from '../../helpers/useNameWarning';
import { useSound } from '../../sounds/useSound';
import styles from './PanelSwitcher.module.css';

/* Which item each key goes to. Past either end, it goes around to the other. */
const goForward = (index, count) => (index + 1) % count;
const goBack = (index, count) => (index - 1 + count) % count;
const goToEnds = { Home: () => 0, End: (index, count) => count - 1 };
const KEYS = {
  sidebar: { ArrowDown: goForward, ArrowUp: goBack, ...goToEnds },
  tabs: { ArrowRight: goForward, ArrowLeft: goBack, ...goToEnds },
};

/* How much of the next tab to show beside the chosen one when the row scrolls, in pixels */
const EDGE = 24;

/* From the bottom of the chosen tab straight down to the line above the panel, in pixels */
const LINE_HEIGHT = 24;
const LINE_PATH = `M.5 0 V${LINE_HEIGHT}`;

/**
 * Shows one `Panel` at a time, with a sidebar or a row of tabs that lists them all by their titles. Put
 * the `Panel`s directly inside it. The others stay loaded while they're hidden, so nothing typed in them
 * is lost. In a narrow space, the sidebar goes above the panel, and the tabs scroll sideways. Also
 * accepts all native `<div>` attributes.
 *
 * @param {object} props
 * @param {import('react').ReactNode} [props.children] The `Panel`s. Each one's `title` is its name in the list
 * @param {'sidebar' | 'tabs'} [props.variant] Where the list is: 'sidebar' is on the left, and 'tabs' is a single row above the panel, with a line from the chosen one
 * @param {string} [props.selected] The `id` of the panel to show, if your app keeps track of it. Update it in `onChange`
 * @param {string} [props.defaultSelected] The `id` of the panel to start with, if this keeps track of it. The first one by default
 * @param {(id: string | undefined) => void} [props.onChange] Runs when another panel is chosen, with the `id` you gave it
 * @param {import('react').ReactNode} [props.title] Shown above the list
 * @param {string} [props.accessibleLabel] Names the list for screen readers, instead of the `title`. Isn't shown on screen. Needed if there's no `title`
 * @param {number | string} [props.sidebarWidth] Width of the sidebar, in pixels or as a CSS length. 200 pixels by default. Does nothing for tabs
 * @param {boolean} [props.pulse] Runs a bright pulse along the line from the chosen tab every 2 seconds. Only for tabs
 * @param {boolean} [props.blur] Adds a soft glow to the sidebar or tabs. Each panel has its own `blur`
 * @param {boolean} [props.sound] Plays sounds, when inside a `SoundProvider`. Set to false to turn them off
 * @param {string} [props.id] Id of the outermost element, for targeting it in tests, styles or scripts
 */
const PanelSwitcher = ({
  children,
  variant = 'sidebar',
  selected,
  defaultSelected,
  onChange,
  title,
  accessibleLabel,
  sidebarWidth = 200,
  pulse = true,
  blur = true,
  sound = true,
  className,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledBy,
  ...rest
}, ref) => {
  const ownId = useId();
  const titleId = `${ownId}-title`;
  const listRef = useRef(null);
  const isTabs = variant === 'tabs';
  const playSound = useSound(sound);
  const [ownSelected, setOwnSelected] = useState(defaultSelected);

  // Panels without an id are told apart by their React key instead
  const panels = Children.toArray(children)
    .filter(isValidElement)
    .map((panel) => ({ panel, key: panel.key, name: panel.props.id ?? panel.key }));
  const foundIndex = panels.findIndex(({ name }) => name === (selected ?? ownSelected));
  // Goes back to the first if the one it was showing has been removed
  const selectedIndex = Math.max(foundIndex, 0);

  const label = accessibleLabel ?? ariaLabel;
  useNameWarning('PanelSwitcher', { title, accessibleLabel: label }, { 'aria-labelledby': ariaLabelledBy });

  // Keeps the chosen tab in view. Scrolls only the row, as scrollIntoView could move the page too.
  useEffect(() => {
    const list = listRef.current;
    const tab = list.children[selectedIndex];
    if (!isTabs || !tab) return;
    const start = tab.offsetLeft - EDGE;
    const end = tab.offsetLeft + tab.offsetWidth + EDGE;
    if (start < list.scrollLeft) list.scrollLeft = start;
    else if (end > list.scrollLeft + list.clientWidth) list.scrollLeft = end - list.clientWidth;
  }, [isTabs, selectedIndex]);

  const select = (index) => {
    if (index === selectedIndex) return;
    const { panel, name } = panels[index];
    playSound('click');
    setOwnSelected(name);
    onChange?.(panel.props.id);
  };

  const handleKeyDown = (event, index) => {
    const getNext = KEYS[variant][event.key];
    if (!getNext || event.ctrlKey || event.metaKey || event.altKey) return;
    event.preventDefault();
    const next = getNext(index, panels.length);
    event.currentTarget.parentElement.children[next].focus();
    select(next);
  };

  const classes = [
    styles.PanelSwitcher,
    isTabs && styles['PanelSwitcher--tabs'],
    blur && styles['PanelSwitcher--blur'],
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div {...rest} ref={ref} className={classes}>
      <div
        className={isTabs ? styles.PanelSwitcher__tabs : styles.PanelSwitcher__sidebar}
        style={isTabs ? undefined : { flexBasis: sidebarWidth }}
      >
        {title && <div id={titleId} className={styles.PanelSwitcher__title}>{title}</div>}
        <div
          ref={listRef}
          role="tablist"
          aria-orientation={isTabs ? 'horizontal' : 'vertical'}
          aria-label={label}
          aria-labelledby={ariaLabelledBy ?? (title && !label ? titleId : undefined)}
          className={styles.PanelSwitcher__list}
        >
          {panels.map(({ panel, key }, index) => (
            <button
              key={key}
              type="button"
              role="tab"
              id={`${ownId}-tab-${index}`}
              aria-controls={`${ownId}-panel-${index}`}
              aria-selected={index === selectedIndex}
              // The Tab key goes to the chosen one, and the arrow keys to the others
              tabIndex={index === selectedIndex ? 0 : -1}
              className={styles.PanelSwitcher__item}
              onClick={() => select(index)}
              onKeyDown={(event) => handleKeyDown(event, index)}
              onPointerEnter={(event) => {
                // Touch screens report a tap as a hover, so only a mouse makes the hover sound
                if (event.pointerType === 'mouse') playSound('hover');
              }}
            >
              {panel.props.title || panel.props['aria-label'] || `Panel ${index + 1}`}
              {isTabs && index === selectedIndex && (
                <svg className={styles.PanelSwitcher__line} width={1} height={LINE_HEIGHT} aria-hidden="true">
                  <path d={LINE_PATH} />
                  {pulse && <path d={LINE_PATH} className={styles.PanelSwitcher__pulse} />}
                </svg>
              )}
            </button>
          ))}
        </div>
      </div>
      <div className={styles.PanelSwitcher__panels}>
        {panels.map(({ panel, key }, index) => (
          <div
            key={key}
            role="tabpanel"
            id={`${ownId}-panel-${index}`}
            aria-labelledby={`${ownId}-tab-${index}`}
            hidden={index !== selectedIndex}
            tabIndex={0}
            className={styles.PanelSwitcher__panel}
          >
            {panel}
          </div>
        ))}
      </div>
    </div>
  );
};

export default /* @__PURE__ */ forwardRef(PanelSwitcher);
