import { Children, forwardRef, isValidElement, useId, useState } from 'react';
import { useNameWarning } from '../../helpers/useNameWarning';
import { useSound } from '../../sounds/useSound';
import styles from './PanelSwitcher.module.css';

/* Which item each key goes to. Past either end, it goes around to the other. */
const KEYS = {
  ArrowDown: (index, count) => (index + 1) % count,
  ArrowUp: (index, count) => (index - 1 + count) % count,
  Home: () => 0,
  End: (index, count) => count - 1,
};

/**
 * Shows one `Panel` at a time, with a sidebar that lists them all by their titles. Put the `Panel`s
 * directly inside it. The others stay loaded while they're hidden, so nothing typed in them is lost.
 * In a narrow space, the sidebar goes above the panel. Also accepts all native `<div>` attributes.
 *
 * @param {object} props
 * @param {import('react').ReactNode} [props.children] The `Panel`s. Each one's `title` is its name in the sidebar
 * @param {string} [props.selected] The `id` of the panel to show, if your app keeps track of it. Update it in `onChange`
 * @param {string} [props.defaultSelected] The `id` of the panel to start with, if this keeps track of it. The first one by default
 * @param {(id: string | undefined) => void} [props.onChange] Runs when another panel is chosen, with the `id` you gave it
 * @param {import('react').ReactNode} [props.title] Shown at the top of the sidebar
 * @param {string} [props.accessibleLabel] Names the sidebar for screen readers, instead of the `title`. Isn't shown on screen. Needed if there's no `title`
 * @param {number | string} [props.sidebarWidth] Width of the sidebar, in pixels or as a CSS length. 200 pixels by default
 * @param {boolean} [props.blur] Adds a soft glow to the sidebar. Each panel has its own `blur`
 * @param {boolean} [props.sound] Plays sounds, when inside a `SoundProvider`. Set to false to turn them off
 * @param {string} [props.id] Id of the outermost element, for targeting it in tests, styles or scripts
 */
const PanelSwitcher = ({
  children,
  selected,
  defaultSelected,
  onChange,
  title,
  accessibleLabel,
  sidebarWidth = 200,
  blur = true,
  sound = true,
  className,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledBy,
  ...rest
}, ref) => {
  const ownId = useId();
  const titleId = `${ownId}-title`;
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

  const select = (index) => {
    if (index === selectedIndex) return;
    const { panel, name } = panels[index];
    playSound('click');
    setOwnSelected(name);
    onChange?.(panel.props.id);
  };

  const handleKeyDown = (event, index) => {
    if (!KEYS[event.key] || event.ctrlKey || event.metaKey || event.altKey) return;
    event.preventDefault();
    const next = KEYS[event.key](index, panels.length);
    event.currentTarget.parentElement.children[next].focus();
    select(next);
  };

  const classes = [styles.PanelSwitcher, blur && styles['PanelSwitcher--blur'], className]
    .filter(Boolean)
    .join(' ');

  return (
    <div {...rest} ref={ref} className={classes}>
      <div className={styles.PanelSwitcher__sidebar} style={{ flexBasis: sidebarWidth }}>
        {title && <div id={titleId} className={styles.PanelSwitcher__title}>{title}</div>}
        <div
          role="tablist"
          aria-orientation="vertical"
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
