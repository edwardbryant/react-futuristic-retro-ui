import { expect, test, vi } from 'vitest';
import { renderForTest } from '../../helpers/renderForTest';
import { SoundContext } from '../../sounds/SoundContext';
import Toast from './Toast';

const wait = (ms) => new Promise((resolve) => { setTimeout(resolve, ms); });
const getToast = () => document.querySelector('[role="status"]');
const getClose = () => document.querySelector('[aria-label="Close"]');

/* React makes its enter and leave events from these */
const movePointer = (type) => getToast().dispatchEvent(new PointerEvent(type, { bubbles: true, pointerType: 'mouse' }));

test('the message and close button work separately, with sounds', () => {
  const onClick = vi.fn();
  const onClose = vi.fn();
  const play = vi.fn();
  renderForTest(
    <SoundContext.Provider value={play}>
      <Toast onClick={onClick} onClose={onClose}>Hello</Toast>
    </SoundContext.Provider>,
  );
  getToast().querySelector('button').click();
  expect(onClick).toHaveBeenCalledOnce();
  expect(onClose).not.toHaveBeenCalled();

  getClose().click();
  expect(onClick).toHaveBeenCalledOnce();
  expect(onClose).toHaveBeenCalledOnce();
  expect(play.mock.calls).toEqual([['click'], ['click']]);
});

test('has no buttons without onClick or onClose', () => {
  renderForTest(<Toast>Hello</Toast>);
  expect(getToast().querySelector('button')).toBeNull();
});

test('closes once when its time is up, with the newest onClose', async () => {
  const first = vi.fn();
  const second = vi.fn();
  const render = renderForTest(<Toast duration={200} onClose={first}>Hello</Toast>);
  expect(getClose()).toBeNull();
  await wait(50);
  render(<Toast duration={200} onClose={second}>Hello</Toast>);
  expect(second).not.toHaveBeenCalled();
  await expect.poll(() => second.mock.calls.length).toBe(1);
  await wait(300);
  expect(second).toHaveBeenCalledOnce();
  expect(first).not.toHaveBeenCalled();
});

test('the time stops while the mouse is over it', async () => {
  const onClose = vi.fn();
  renderForTest(<Toast duration={300} onClose={onClose}>Hello</Toast>);
  movePointer('pointerover');
  await wait(600);
  expect(onClose).not.toHaveBeenCalled();
  movePointer('pointerout');
  await expect.poll(() => onClose.mock.calls.length).toBe(1);
});

test('the time stops while the keyboard focus is on it', async () => {
  const onClose = vi.fn();
  renderForTest(<Toast duration={300} onClick={() => {}} onClose={onClose}>Hello</Toast>);
  const message = getToast().querySelector('button');
  message.focus({ focusVisible: true });
  await wait(600);
  expect(onClose).not.toHaveBeenCalled();
  message.blur();
  await expect.poll(() => onClose.mock.calls.length).toBe(1);
});

test("doesn't close after it's removed", async () => {
  const onClose = vi.fn();
  const render = renderForTest(<Toast duration={150} onClose={onClose}>Hello</Toast>);
  render(null);
  await wait(300);
  expect(onClose).not.toHaveBeenCalled();
});
