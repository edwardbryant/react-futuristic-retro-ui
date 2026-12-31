import { beforeEach, expect, test, vi } from 'vitest';
import { IconButton } from '../components/IconButton';
import { Knob } from '../components/Knob';
import { TextInput } from '../components/TextInput';
import { renderForTest } from './renderForTest';

let warn;

beforeEach(() => {
  warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
  return () => warn.mockRestore();
});

test('warns about a component with no name', () => {
  renderForTest(<Knob />);
  expect(warn).toHaveBeenCalledOnce();
  expect(warn.mock.calls[0][0]).toContain('Knob needs a `title`');
});

test('only suggests an accessibleLabel for a component that has no title', () => {
  renderForTest(<IconButton>x</IconButton>);
  expect(warn).toHaveBeenCalledOnce();
  expect(warn.mock.calls[0][0]).toContain('IconButton needs an `accessibleLabel`');
});

test.each([
  ['title', { title: 'Volume' }],
  ['accessibleLabel', { accessibleLabel: 'Volume' }],
  ['aria-label', { 'aria-label': 'Volume' }],
  ['aria-labelledby', { 'aria-labelledby': 'heading' }],
])('accepts a name from %s', (_, props) => {
  renderForTest(<Knob {...props} />);
  expect(warn).not.toHaveBeenCalled();
});

test('accepts a name from a label elsewhere on the page', () => {
  renderForTest(
    <>
      <label htmlFor="ship">Ship name</label>
      <TextInput id="ship" />
    </>,
  );
  expect(warn).not.toHaveBeenCalled();
});

test('warns again only if the name is taken away', () => {
  const render = renderForTest(<Knob title="Volume" />);
  render(<Knob title="Gain" />);
  expect(warn).not.toHaveBeenCalled();
  render(<Knob />);
  expect(warn).toHaveBeenCalledOnce();
});
