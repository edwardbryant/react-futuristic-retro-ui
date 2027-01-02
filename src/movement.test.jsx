import { expect, test } from 'vitest';
import {
  Button,
  CrtScreen,
  IconButton,
  ImageBox,
  Loader,
  Panel,
  PanelSwitcher,
  Planet,
  ProgressModules,
  ProgressTravel,
  PulsatingText,
  Radar,
  Scope,
  Terminal,
  Terrain,
  TextInput,
  Toast,
  Tooltip,
  useReducedMotion,
} from './index';
import { renderForTest } from './helpers/renderForTest';
import './styles/tokens.css';

/*
 * These run twice: once in a browser set to prefer reduced motion, where nothing should move, and
 * once in a normal one, where everything should. That shows each example really does move.
 */
const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const wait = (ms) => new Promise((resolve) => { setTimeout(resolve, ms); });

const image = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg"/>';

/* CSS animations that never stop */
const getEndless = () => document.getAnimations()
  .filter((animation) => animation.effect.getTiming().iterations === Infinity);

test.each([
  ['Button loading', <Button loading>Launch</Button>],
  ['Button flicker', <Button flicker>Launch</Button>],
  ['CrtScreen flicker', <CrtScreen>Hello</CrtScreen>],
  ['CrtScreen sweep', <CrtScreen flicker={false} sweep>Hello</CrtScreen>],
  ['IconButton flicker', <IconButton accessibleLabel="Close" flicker>x</IconButton>],
  ['ImageBox flicker', <ImageBox src={image} alt="" sweep={false} />],
  ['ImageBox sweep', <ImageBox src={image} alt="" flicker={false} />],
  ['Loader scanner', <Loader />],
  ['Loader memory', <Loader variant="memory" />],
  ['Loader hazard', <Loader variant="hazard" />],
  ['PanelSwitcher pulse', <PanelSwitcher variant="tabs" title="Decks"><Panel title="Deck 1" /></PanelSwitcher>],
  ['Planet flicker', <Planet speed={0} flicker />],
  ['ProgressModules', <ProgressModules title="Modules" value={50} />],
  ['ProgressTravel stars', <ProgressTravel value={50} />],
  ['PulsatingText', <PulsatingText>Alert</PulsatingText>],
  ['Radar flicker', <Radar speed={0} flicker />],
  ['Scope flicker', <Scope level={0} flicker />],
  ['Terminal cursor', <Terminal lines={['Ready.']} instant />],
  ['Terrain flicker', <Terrain speed={0} flicker />],
  ['TextInput error', <TextInput title="Name" error />],
  ['Toast dot', <Toast>1 new message</Toast>],
])('%s', (_, element) => {
  renderForTest(element);
  expect(getEndless().length > 0).toBe(!isReduced);
});

test('Tooltip pulse', async () => {
  renderForTest(<Tooltip>Oxygen left</Tooltip>);
  document.querySelector('.fr-Tooltip__button').click();
  await expect.poll(() => document.querySelector('.fr-Tooltip__box').checkVisibility()).toBe(true);
  expect(getEndless().length > 0).toBe(!isReduced);
});

test('useReducedMotion', () => {
  const Setting = () => <p id="setting">{String(useReducedMotion())}</p>;
  renderForTest(<Setting />);
  expect(document.querySelector('#setting').textContent).toBe(String(isReduced));
});

const getCanvas = () => document.querySelector('canvas').toDataURL();
const getTrace = () => document.querySelector('.fr-Scope__trace').getAttribute('d');

test.each([
  ['Planet', <Planet />, getCanvas],
  ['Radar', <Radar />, getCanvas],
  ['Terrain', <Terrain />, getCanvas],
  ['Scope voice', <Scope />, getTrace],
])('%s drawing', async (_, element, getDrawing) => {
  renderForTest(<div style={{ width: 300 }}>{element}</div>);
  // Time to be drawn at its full size
  await wait(200);
  const start = getDrawing();
  await wait(300);
  expect(getDrawing() !== start).toBe(!isReduced);
});

test('Terminal types each character, or shows whole lines for reduced motion', async () => {
  const text = 'All systems are stable.';
  const seen = new Set();
  renderForTest(<Terminal lines={[text]} lineDelay={20} typeDelay={10} />);
  const log = document.querySelector('[role="log"]');
  const observer = new MutationObserver(() => seen.add(log.textContent.replace('> ', '').trim()));
  observer.observe(log, { childList: true, characterData: true, subtree: true });

  await expect.poll(() => log.querySelector('p:not([aria-hidden])')?.textContent).toContain(text);
  observer.disconnect();
  const partial = [...seen].filter((shown) => shown && shown !== text && text.startsWith(shown));
  expect(partial.length > 0).toBe(!isReduced);
});
