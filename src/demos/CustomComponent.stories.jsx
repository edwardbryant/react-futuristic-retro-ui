import { useEffect, useState } from 'react';
import { expect, waitFor } from 'storybook/test';
import { Button } from '../components/Button';
import { useReducedMotion } from '../helpers/useReducedMotion';
import { useSound } from '../sounds/useSound';
import styles from './CustomComponent.module.css';

/* The same as the code example below, except for the class names */
const createCode = () => String(Math.floor(Math.random() * 10000)).padStart(4, '0');

const AccessCode = ({ accessibleLabel = 'Access code', sound = true }) => {
  const [code, setCode] = useState('4071');
  const [rollsLeft, setRollsLeft] = useState(0);
  const playSound = useSound(sound);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (rollsLeft === 0) return undefined;
    const timer = setTimeout(() => {
      setCode(createCode());
      setRollsLeft(rollsLeft - 1);
      playSound(rollsLeft === 1 ? 'complete' : 'progress');
    }, 80);
    return () => clearTimeout(timer);
  }, [rollsLeft, playSound]);

  // Goes straight to the new code for people who prefer reduced motion
  const handleClick = () => setRollsLeft(reducedMotion ? 1 : 12);

  return (
    <div className={styles.AccessCode} role="group" aria-label={accessibleLabel}>
      {/* Screen readers wait until it isn't busy, then read the new code */}
      <output className={styles.AccessCode__digits} aria-busy={rollsLeft > 0}>{code}</output>
      <Button sound={sound} onClick={handleClick}>New code</Button>
    </div>
  );
};

const meta = {
  title: 'Demos/Custom Component',
  component: AccessCode,
  args: { accessibleLabel: 'Access code', sound: true },
  argTypes: {
    accessibleLabel: {
      description: 'Names it for screen readers',
      control: 'text',
    },
    sound: {
      description: 'Plays sounds, when inside a `SoundProvider`. Turn off to silence just this one',
      control: 'boolean',
    },
  },
};

export default meta;

/**
 * An example of a component you could make yourself, which isn't part of the library. It matches by using
 * the theme's colors, `useSound` and `useReducedMotion`. Try it with the theme and sound menus in the toolbar.
 */
export const Default = {
  parameters: {
    docs: {
      source: {
        code: `import { useEffect, useState } from 'react';
import { Button, useReducedMotion, useSound } from 'react-futuristic-retro-ui';
import './access-code.css';

const createCode = () => String(Math.floor(Math.random() * 10000)).padStart(4, '0');

const AccessCode = ({ accessibleLabel = 'Access code', sound = true }) => {
  const [code, setCode] = useState('4071');
  const [rollsLeft, setRollsLeft] = useState(0);
  const playSound = useSound(sound);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (rollsLeft === 0) return undefined;
    const timer = setTimeout(() => {
      setCode(createCode());
      setRollsLeft(rollsLeft - 1);
      playSound(rollsLeft === 1 ? 'complete' : 'progress');
    }, 80);
    return () => clearTimeout(timer);
  }, [rollsLeft, playSound]);

  // Goes straight to the new code for people who prefer reduced motion
  const handleClick = () => setRollsLeft(reducedMotion ? 1 : 12);

  return (
    <div className="access-code" role="group" aria-label={accessibleLabel}>
      {/* Screen readers wait until it isn't busy, then read the new code */}
      <output className="access-code-digits" aria-busy={rollsLeft > 0}>{code}</output>
      <Button sound={sound} onClick={handleClick}>New code</Button>
    </div>
  );
};

/* access-code.css */
.access-code {
  display: inline-flex;
  align-items: center;
  gap: var(--fr-space-3);
  padding: var(--fr-space-3);
  border: 1px solid var(--fr-theme-400);
  border-radius: var(--fr-radius);
  background: var(--fr-theme-600);
  font-family: var(--fr-font-display);
}

.access-code-digits {
  color: var(--fr-theme-200);
  font-size: 2rem;
  letter-spacing: 0.1em;
}
`,
      },
    },
  },
};

/* Only a test, so it isn't shown in Storybook. Its clicks would make sounds each time the story opened. */
export const RollingCode = {
  tags: ['!dev', '!autodocs'],
  play: async ({ canvas, userEvent }) => {
    const code = canvas.getByRole('status');
    await userEvent.click(canvas.getByRole('button', { name: 'New code' }));
    await expect(code).toHaveAttribute('aria-busy', 'true');
    await waitFor(() => expect(code).toHaveAttribute('aria-busy', 'false'), { timeout: 3000 });
    await expect(code).toHaveTextContent(/^\d{4}$/);
  },
};
