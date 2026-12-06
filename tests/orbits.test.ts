import { test } from 'node:test';
import assert from 'node:assert/strict';
import { destinations } from '../src/data/portfolio.ts';
import { orbitalPosition, focusDistance } from '../src/utils/orbits.ts';
import { qualityPresets } from '../src/data/quality.ts';

test('inclined orbital motion preserves distance and remains finite after long simulation', () => {
  for (const body of destinations) {
    for (const time of [0, 1, 3600, 86400]) {
      const position = orbitalPosition(body, time);
      assert.ok(position.every(Number.isFinite));
      assert.ok(Math.abs(Math.hypot(...position) - body.orbit) < 1e-8);
    }
  }
});

test('each navigation destination has a unique id and portfolio content', () => {
  assert.equal(destinations.length, 9);
  assert.equal(new Set(destinations.map(body => body.id)).size, 9);
  for (const body of destinations) assert.ok(body.content.length > 0);
  assert.equal(destinations.find(body => body.id === 'mars')?.content.length, 5);
});

test('portrait framing leaves more space around a focused body', () => {
  for (const body of destinations) {
    assert.ok(focusDistance(body.radius, 0.5) >= focusDistance(body.radius, 1.7));
    assert.ok(focusDistance(body.radius, 1.7) > body.radius * 2);
  }
});

test('quality presets cap resolution and monotonically reduce geometry and particles', () => {
  const { high, medium, low } = qualityPresets;
  assert.ok(high.dpr <= 2);
  assert.ok(high.stars > medium.stars && medium.stars > low.stars);
  assert.ok(high.segments > medium.segments && medium.segments > low.segments);
  assert.equal(low.dpr, 1);
});
