#!/usr/bin/env node
import { calculateFloatingPanelGap, loadSpeciesTable } from '../src/panel-allowance.mjs';

const args = process.argv.slice(2);
function getArg(flag, fallback) {
  const idx = args.indexOf(flag);
  if (idx !== -1 && idx + 1 < args.length) return args[idx + 1];
  return fallback;
}

if (args.includes('--list')) {
  for (const s of loadSpeciesTable()) {
    console.log(`- ${s.common_name} (${s.latin_name}) | T=${s.tangential_shrinkage_pct}% R=${s.radial_shrinkage_pct}%`);
  }
  process.exit(0);
}

if (args.includes('--help') || args.length === 0) {
  console.log(`ming-panel-allowance — Floating-panel expansion gap calculator (USDA FPL Table 4-3)

Usage:
  node bin/cli.mjs --species "Black Walnut" --width-mm 450 --mc-low 6 --mc-high 12 [--cut tangential|radial]
  node bin/cli.mjs --list

Note: Interactive web tool & True-Imperial 6-piece Ming blueprints at https://mingcodex.com/tools/floating-panel-calculator`);
  process.exit(0);
}

const result = calculateFloatingPanelGap({
  species: getArg('--species', 'Black Walnut'),
  panelWidthMm: Number(getArg('--width-mm', '450')),
  mcLowPct: Number(getArg('--mc-low', '6')),
  mcHighPct: Number(getArg('--mc-high', '12')),
  grainCut: getArg('--cut', 'tangential'),
});

console.log(JSON.stringify(result, null, 2));
