import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateFloatingPanelGap, formatFractionInches } from '../src/panel-allowance.mjs';

test('calculates positive Black Walnut floating-panel allowance', () => {
  const res = calculateFloatingPanelGap({
    species: 'Black Walnut',
    panelWidthMm: 450,
    mcLowPct: 6,
    mcHighPct: 12,
    grainCut: 'tangential',
  });
  assert.equal(res.species, 'Black Walnut');
  assert.ok(res.recommendedTotalGapMm > res.estimatedMovementMm);
  assert.ok(res.recommendedPerSideMm > 0);
});

test('radial cut produces smaller movement than tangential cut', () => {
  const t = calculateFloatingPanelGap({ species: 'Black Cherry', panelWidthMm: 400, grainCut: 'tangential' });
  const r = calculateFloatingPanelGap({ species: 'Black Cherry', panelWidthMm: 400, grainCut: 'radial' });
  assert.ok(r.estimatedMovementMm < t.estimatedMovementMm);
});

test('formats imperial fractions cleanly', () => {
  assert.equal(formatFractionInches(0.125, 32), '1/8"');
  assert.equal(formatFractionInches(1.5, 32), '1-1/2"');
});
