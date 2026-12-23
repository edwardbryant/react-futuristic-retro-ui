/* Short key names used on labels, and the full names aria-keyshortcuts expects */
const keyNames = {
  ALT: 'Alt',
  BKSP: 'Backspace',
  CMD: 'Meta',
  CTRL: 'Control',
  DEL: 'Delete',
  ENTER: 'Enter',
  ESC: 'Escape',
  INS: 'Insert',
  OPT: 'Alt',
  PGDN: 'PageDown',
  PGUP: 'PageUp',
  RET: 'Enter',
  SHIFT: 'Shift',
  SPACE: 'Space',
  TAB: 'Tab',
  '↑': 'ArrowUp',
  '↓': 'ArrowDown',
  '←': 'ArrowLeft',
  '→': 'ArrowRight',
  '+': 'Plus',
};

/* 'CTRL+DEL' becomes 'Control+Delete'. Unknown keys, such as F2 or S, are left as they are. */
export const toKeyShortcuts = (hotkey) =>
  hotkey
    .split(/\+(?=.)/)
    .map((key) => keyNames[key.trim().toUpperCase()] ?? key.trim())
    .join('+');
