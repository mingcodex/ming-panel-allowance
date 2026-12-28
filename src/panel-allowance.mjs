import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_PATH = path.resolve(__dirname, '../data/usda_fpl_table_4_3_subset.json');

export function loadSpeciesTable() {
  const raw = JSON.parse(fs.readFileSync(DATA_PATH, 'utf8'));
  return raw.species;
}

export function findSpecies(query) {
  const q = String(query || '').trim().toLowerCase();
  const list = loadSpeciesTable();
  return (
    list.find(
      (s) =>
        s.common_name.toLowerCase() === q ||
        s.latin_name.toLowerCase() === q ||
        s.common_name.toLowerCase().includes(q)
    ) || null
  );
}

/**
 * Format decimal inches to nearest fraction (default 1/32").
 */
export function formatFractionInches(valueIn, denominator = 32) {
  const rounded = Math.round(valueIn * denominator);
  let num = Math.abs(rounded);
  let den = denominator;
  const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
  const g = gcd(num, den);
  num /= g;
  den /= g;
  const whole = Math.floor(num / den);
  const rem = num % den;
  const sign = rounded < 0 ? '-' : '';
  if (rem === 0) return `${sign}${whole}"`;
  if (whole === 0) return `${sign}${rem}/${den}"`;
  return `${sign}${whole}-${rem}/${den}"`;
}

/**
 * Estimate seasonal cross-grain floating-panel expansion gap (mm and inches)
 * using USDA Forest Products Laboratory Wood Handbook (FPL-GTR-282, Table 4-3)
 * green-to-oven-dry shrinkage percentages divided by ~28% fiber saturation point.
 */
export function calculateFloatingPanelGap({
  species,
  panelWidthMm,
  mcLowPct = 6,
  mcHighPct = 12,
  grainCut = 'tangential',
  safetyFactor = 1.15,
  fiberSaturationPct = 28,
}) {
  if (!Number.isFinite(panelWidthMm) || panelWidthMm <= 0) {
    throw new Error('panelWidthMm must be a positive number');
  }
  if (!Number.isFinite(mcLowPct) || !Number.isFinite(mcHighPct) || mcHighPct <= mcLowPct) {
    throw new Error('mcHighPct must be greater than mcLowPct');
  }
  const spec = typeof species === 'string' ? findSpecies(species) : species;
  if (!spec) {
    throw new Error(`Unknown species: ${species}`);
  }

  const shrinkPct =
    grainCut === 'radial' ? spec.radial_shrinkage_pct : spec.tangential_shrinkage_pct;
  const pctPerMc = shrinkPct / fiberSaturationPct / 100;
  const deltaMc = mcHighPct - mcLowPct;
  const rawMovementMm = panelWidthMm * pctPerMc * deltaMc;
  const recommendedTotalGapMm = rawMovementMm * safetyFactor;
  const recommendedPerSideMm = recommendedTotalGapMm / 2;
  const totalIn = recommendedTotalGapMm / 25.4;
  const perSideIn = recommendedPerSideMm / 25.4;

  return {
    species: spec.common_name,
    latinName: spec.latin_name,
    grainCut,
    panelWidthMm: Number(panelWidthMm.toFixed(2)),
    panelWidthIn: Number((panelWidthMm / 25.4).toFixed(3)),
    deltaMcPct: Number(deltaMc.toFixed(2)),
    estimatedMovementMm: Number(rawMovementMm.toFixed(2)),
    recommendedTotalGapMm: Number(recommendedTotalGapMm.toFixed(2)),
    recommendedPerSideMm: Number(recommendedPerSideMm.toFixed(2)),
    recommendedTotalGapIn: formatFractionInches(totalIn, 32),
    recommendedPerSideIn: formatFractionInches(perSideIn, 32),
    citesStatus: spec.cites_status,
  };
}
