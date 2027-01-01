import { expect, test } from 'vitest';
import { playTone } from './tones';

/* Plays a sound into memory instead of the speakers, and returns its loudest point */
const getPeak = async (name, volume) => {
  const context = new OfflineAudioContext(1, 44100 * 2, 44100);
  playTone(context, name, volume);
  const samples = (await context.startRendering()).getChannelData(0);
  return samples.reduce((peak, sample) => Math.max(peak, Math.abs(sample)), 0);
};

test.each(['hover', 'click', 'slide', 'turn', 'ping', 'progress', 'relay', 'spinDown', 'airlock', 'line', 'complete'])('%s makes a sound', async (name) => {
  expect(await getPeak(name, 1)).toBeGreaterThan(0.01);
});

test('volume changes how loud it is', async () => {
  // Hover has no random noise in it, so it's the same every time
  expect(await getPeak('hover', 0.5)).toBeCloseTo(await getPeak('hover', 1) / 2, 2);
});

test('an unknown sound is silent', async () => {
  expect(await getPeak('missing', 1)).toBe(0);
});
