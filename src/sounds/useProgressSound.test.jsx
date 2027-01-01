import { expect, test, vi } from 'vitest';
import { renderForTest } from '../helpers/renderForTest';
import { SoundContext } from './SoundContext';
import { useProgressSound } from './useProgressSound';

const Progress = ({ filled, count = 10, enabled = true }) => {
  useProgressSound(filled, count, { enabled, progress: 'tick', complete: 'relay' });
  return null;
};

const setUp = (props) => {
  const play = vi.fn();
  const withSound = (next) => <SoundContext.Provider value={play}><Progress {...next} /></SoundContext.Provider>;
  const render = renderForTest(withSound(props));
  return { play, change: (next) => render(withSound(next)) };
};

test('plays as it moves forward, and a different sound when it\'s complete', () => {
  const { play, change } = setUp({ filled: 3 });
  expect(play).not.toHaveBeenCalled();
  change({ filled: 4 });
  change({ filled: 10 });
  expect(play.mock.calls).toEqual([['progress', 'tick'], ['complete', 'relay']]);
});

test('is silent when it stays still, moves back or changes its number of steps', () => {
  const { play, change } = setUp({ filled: 3 });
  change({ filled: 3 });
  change({ filled: 2 });
  change({ filled: 8, count: 20 });
  expect(play).not.toHaveBeenCalled();
});

test('is silent when turned off', () => {
  const { play, change } = setUp({ filled: 3, enabled: false });
  change({ filled: 4, enabled: false });
  expect(play).not.toHaveBeenCalled();
});
