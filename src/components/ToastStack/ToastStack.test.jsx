import { useEffect } from 'react';
import { expect, test } from 'vitest';
import { renderForTest } from '../../helpers/renderForTest';
import '../../styles/tokens.css';
import ToastStack from './ToastStack';
import { useToasts } from './useToasts';

const getMessages = () => [...document.querySelectorAll('.fr-Toast__text')].map(({ textContent }) => textContent);
const getClose = (index) => document.querySelectorAll('[aria-label="Close"]')[index];

/* Starts with these toasts, as an app would add them */
const Demo = ({ start, ...props }) => {
  const { toasts, addToast, removeToast } = useToasts();
  useEffect(() => {
    start.forEach(([message, options]) => addToast(message, options));
  }, [start, addToast]);
  return (
    <>
      <button type="button" id="outside">Outside</button>
      <ToastStack toasts={toasts} onClose={removeToast} {...props} />
    </>
  );
};

test('stays on the page while empty, so that screen readers announce the first one', () => {
  renderForTest(<ToastStack toasts={[]} onClose={() => {}} />);
  expect(document.querySelector('[role="log"]').getAttribute('aria-label')).toBe('Notifications');
});

test('closes just one, and only the list announces it', async () => {
  const start = [['One'], ['Two']];
  renderForTest(<Demo start={start} />);
  await expect.poll(getMessages).toEqual(['One', 'Two']);
  expect(document.querySelector('[role="status"]')).toBeNull();
  getClose(0).click();
  await expect.poll(getMessages).toEqual(['Two']);
});

test('newer ones wait for room, and their time starts once they are shown', async () => {
  const start = [['One'], ['Two', { duration: 400 }]];
  renderForTest(<Demo start={start} limit={1} />);
  await expect.poll(getMessages).toEqual(['One']);
  await new Promise((resolve) => { setTimeout(resolve, 600); });
  getClose(0).click();
  await expect.poll(getMessages).toEqual(['Two']);
  await expect.poll(getMessages).toEqual([]);
});

test('keeps the focus when the focused toast closes', async () => {
  const start = [['One'], ['Two']];
  renderForTest(<Demo start={start} />);
  await expect.poll(getMessages).toEqual(['One', 'Two']);
  const outside = document.querySelector('#outside');
  outside.focus();
  getClose(0).focus();
  getClose(0).click();
  await expect.poll(getMessages).toEqual(['Two']);
  await expect.poll(() => document.activeElement === getClose(0)).toBe(true);
  getClose(0).click();
  await expect.poll(() => document.activeElement === outside).toBe(true);
});

test.each([
  ['top-right', 'right', 'top'],
  ['top-left', 'left', 'top'],
  ['bottom-right', 'right', 'bottom'],
  ['bottom-left', 'left', 'bottom'],
])('%s is in that corner', async (position, across, down) => {
  const start = [['One']];
  renderForTest(<Demo start={start} position={position} />);
  await expect.poll(getMessages).toEqual(['One']);
  const box = document.querySelector('.fr-Toast').getBoundingClientRect();
  const gaps = {
    left: box.left,
    top: box.top,
    right: document.documentElement.clientWidth - box.right,
    bottom: window.innerHeight - box.bottom,
  };
  expect(gaps[across]).toBeCloseTo(24, 0);
  expect(gaps[down]).toBeCloseTo(24, 0);
});
