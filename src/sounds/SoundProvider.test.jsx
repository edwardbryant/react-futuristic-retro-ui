import { useContext } from 'react';
import { beforeEach, expect, test, vi } from 'vitest';
import { renderForTest } from '../helpers/renderForTest';
import { SoundContext } from './SoundContext';
import SoundProvider from './SoundProvider';
import { playTone } from './tones';

vi.mock('./tones', () => ({ playTone: vi.fn() }));

/* Files that were played, as [url, volume] */
let played;
let hasBeenActive;

class FakeAudio {
  constructor(url) {
    this.url = url;
  }

  play() {
    played.push([this.url, this.volume]);
    return Promise.resolve();
  }

  pause() {}
}

beforeEach(() => {
  played = [];
  hasBeenActive = true;
  playTone.mockClear();
  vi.stubGlobal('Audio', FakeAudio);
  const activation = vi.spyOn(navigator, 'userActivation', 'get')
    .mockImplementation(() => ({ hasBeenActive }));
  return () => {
    vi.unstubAllGlobals();
    activation.mockRestore();
  };
});

/* Returns the function that components use to play sounds */
const setUp = (props) => {
  let play;
  const Player = () => {
    const playSound = useContext(SoundContext);
    return <button ref={() => { play = playSound; }} />;
  };
  renderForTest(<SoundProvider {...props}><Player /></SoundProvider>);
  return play;
};

const getTones = () => playTone.mock.calls.map(([, name, level]) => [name, level]);

test('plays the built-in sound at the volume set', () => {
  setUp({ volume: 0.5 })('click');
  expect(getTones()).toEqual([['click', 0.5]]);
});

test('never plays louder than full volume', () => {
  setUp({ volume: 5 })('click');
  expect(getTones()).toEqual([['click', 1]]);
});

test.each([
  ['muted', { muted: true }],
  ['at no volume', { volume: 0 }],
  ['with that sound turned off', { sounds: { click: null } }],
])('is silent %s', (_, props) => {
  setUp(props)('click');
  expect(getTones()).toEqual([]);
  expect(played).toEqual([]);
});

test('is silent until the user has clicked or pressed a key', () => {
  hasBeenActive = false;
  const play = setUp();
  play('click');
  expect(getTones()).toEqual([]);

  hasBeenActive = true;
  play('click');
  expect(getTones()).toHaveLength(1);
});

test('plays the app\'s own file instead, and leaves the other sounds alone', () => {
  const play = setUp({ volume: 0.5, sounds: { click: 'beep.wav' } });
  play('click');
  play('hover');
  expect(played).toEqual([['beep.wav', 0.5]]);
  expect(getTones()).toEqual([['hover', 0.5]]);
});

test('progress is quieter, and can use another built-in sound', () => {
  setUp({ volume: 0.4 })('progress', 'tick');
  expect(played).toEqual([[expect.stringContaining('tick'), expect.closeTo(0.3)]]);
});

test('skips a repeat that comes too soon, except for clicks', () => {
  const now = vi.spyOn(performance, 'now').mockReturnValue(1000);
  const play = setUp();
  ['hover', 'hover', 'click', 'click'].forEach((name) => play(name));
  expect(getTones().map(([name]) => name)).toEqual(['hover', 'click', 'click']);

  now.mockReturnValue(1100);
  play('hover');
  expect(getTones()).toHaveLength(4);
  now.mockRestore();
});
