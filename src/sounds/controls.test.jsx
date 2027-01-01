import { expect, test, vi } from 'vitest';
import { FaderHorizontal, FaderVertical, Knob, Radar } from '../index';
import { renderForTest } from '../helpers/renderForTest';
import { SoundContext } from './SoundContext';

/* Changes the value as a user would, which React only notices through the browser's own setter */
const moveTo = (value) => {
  const input = document.querySelector('input');
  const { set } = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value');
  set.call(input, value);
  input.dispatchEvent(new Event('input', { bubbles: true }));
};

test.each([
  ['FaderHorizontal', FaderHorizontal, 'slide'],
  ['FaderVertical', FaderVertical, 'slide'],
  ['Knob', Knob, 'turn'],
])('%s plays a sound when the user moves it, but not when the app does', (_, Control, sound) => {
  const play = vi.fn();
  const onChange = vi.fn();
  const withSound = (props) => (
    <SoundContext.Provider value={play}>
      <Control title="Volume" value={20} onChange={onChange} {...props} />
    </SoundContext.Provider>
  );
  const render = renderForTest(withSound());
  render(withSound({ value: 50 }));
  expect(play).not.toHaveBeenCalled();

  moveTo(60);
  expect(play).toHaveBeenCalledExactlyOnceWith(sound);
  expect(onChange).toHaveBeenCalledOnce();

  render(withSound({ value: 50, sound: false }));
  moveTo(70);
  expect(play).toHaveBeenCalledOnce();
  expect(onChange).toHaveBeenCalledTimes(2);
});

test.each([
  ['0 to 100', { min: 0, max: 100 }, [[52, 0], [55, 1], [57, 1], [60, 2], [9, 3]]],
  ['-60 to 12', { min: -60, max: 12 }, [[-22, 0], [-20, 1], [-19, 1], [-17, 2]]],
])('Knob clicks only when it reaches another notch, on a scale of %s', (_, scale, moves) => {
  const play = vi.fn();
  renderForTest(
    <SoundContext.Provider value={play}>
      <Knob title="Volume" defaultValue={(scale.min + scale.max) / 2 + 1} step={0.5} {...scale} />
    </SoundContext.Provider>,
  );
  moves.forEach(([value, times]) => {
    moveTo(value);
    expect(play, `at ${value}`).toHaveBeenCalledTimes(times);
  });
});

test.each([
  ['forward', { speed: 8 }, true],
  ['backward', { speed: -8 }, true],
  ['not when still', { speed: 0 }, false],
  ['not with sound off', { speed: 8, sound: false }, false],
])('Radar pings after each full turn: %s', async (_, props, pings) => {
  const play = vi.fn();
  renderForTest(
    <SoundContext.Provider value={play}>
      <Radar {...props} />
    </SoundContext.Provider>,
  );
  // At this speed, a turn takes half a second
  await new Promise((resolve) => { setTimeout(resolve, 250); });
  expect(play).not.toHaveBeenCalled();
  if (pings) {
    await expect.poll(() => play.mock.calls.length, { timeout: 4000 }).toBeGreaterThanOrEqual(2);
    expect(play).toHaveBeenCalledWith('ping');
  } else {
    await new Promise((resolve) => { setTimeout(resolve, 700); });
    expect(play).not.toHaveBeenCalled();
  }
});
