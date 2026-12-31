import { expect, test, vi } from 'vitest';
import { useSound } from '../index';
import { renderForTest } from '../helpers/renderForTest';
import { SoundContext } from './SoundContext';

const Beep = ({ enabled }) => {
  const playSound = useSound(enabled);
  return <button id="beep" onClick={() => playSound('click')}>Beep</button>;
};

const click = () => document.querySelector('#beep').click();

test('plays through the closest provider, unless it\'s turned off', () => {
  const play = vi.fn();
  const withSound = (props) => (
    <SoundContext.Provider value={play}><Beep {...props} /></SoundContext.Provider>
  );
  const render = renderForTest(withSound());
  click();
  expect(play).toHaveBeenCalledExactlyOnceWith('click');

  render(withSound({ enabled: false }));
  click();
  expect(play).toHaveBeenCalledOnce();
});

test('does nothing without a provider', () => {
  const error = vi.fn();
  window.addEventListener('error', error);
  renderForTest(<Beep />);
  click();
  window.removeEventListener('error', error);
  expect(error).not.toHaveBeenCalled();
});
