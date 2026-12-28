# ming-panel-allowance

[![License: MIT](https://img.shields.io/badge/Code%20License-MIT-blue.svg)](LICENSE)
[![Docs License: CC BY-NC 4.0](https://img.shields.io/badge/Docs%20License-CC%20BY--NC%204.0-lightgrey.svg)](https://creativecommons.org/licenses/by-nc/4.0/)
[![MingCodex Archive](https://img.shields.io/badge/Published%20by-MingCodex.com-7c2d12.svg)](https://mingcodex.com)

Zero-dependency Node.js ESM library and CLI for estimating seasonal cross-grain **floating-panel expansion gaps** (*Zanbian zhuangban* 攒边装板) in Ming-style furniture built from legal North American and temperate hardwoods (American Black Walnut, Black Cherry, White Oak, Hard Maple, etc.).

Published by **[MingCodex — Classical Chinese Furniture Research Archive](https://mingcodex.com)** for permanent open-science archiving via **GitHub → Zenodo Software DOI → Software Heritage**.

---

## Quick Start

```bash
# List supported USDA FPL hardwood species
node bin/cli.mjs --list

# Estimate expansion gap for a 450 mm American Black Walnut floating panel (6% → 12% MC)
node bin/cli.mjs --species "Black Walnut" --width-mm 450 --mc-low 6 --mc-high 12

# Run unit tests
npm test
```

## Included Free Blueprint Sample (`bp00_free_stool/`)

- **BP00 Ming Square Stool (*Fangdeng* 方凳)** — open-access 1:1 CAD/DWG and dual-unit (Metric + True-Imperial) cutlist sample demonstrating classic *gejiao sun* (mitred corner tenon) and waisted frame construction.
- Interactive web preview & companion notes: [mingcodex.com/blueprints](https://mingcodex.com/blueprints)

---

## MingCodex Open Research Hubs & Free Interactive Tools

This repository covers the **open-source wood movement engine** and **BP00 free stool sample** only. For the full interactive web calculators, encyclopedias, and cross-indexed databases, visit **MingCodex**:

### Free Interactive Tools
- **[Floating-Panel Wood Movement Calculator](https://mingcodex.com/tools/floating-panel-calculator)** — Browser-based dual-unit (Imperial/Metric) clearance calculator with species comparisons
- **[3D Form Blind Identifier](https://mingcodex.com/tools/blind-identifier)** — Identify 40 classical Chinese furniture forms from English silhouettes and structural markers
- **[5-Country CITES & US Lacey Act Checker](https://mingcodex.com/tools/cites-lacey-checker)** — Screen 42 Hongmu & substitute timbers against US, UK, EU, Canada & Australia import rules
- **[15-Point Fake & Origin Screener](https://mingcodex.com/tools/fake-origin-screener)** — Separate antique Chinese hardwood pieces from modern reproductions and export furniture
- **[Auction Price Reality Check](https://mingcodex.com/tools/price-reality-check)** — Compare online asking prices against 225 auction benchmarks across 4 market tiers
- **[Dealer Listing Shield](https://mingcodex.com/tools/listing-shield)** — Bilingual terminology & condition-report disclosure builder

### Open Encyclopedias & Reference Archives
- **[36 Ming-Qing Joinery Structures](https://mingcodex.com/joinery)** — Structural anatomy, Gustav Ecke errata notes & workshop tolerances
- **[42 Chinese Hardwoods & Substitutes](https://mingcodex.com/woods)** — GB/T 18107 Hongmu classes, density, shrinkage & CITES CoP20 status
- **[40 Classical Furniture Forms](https://mingcodex.com/forms)** — Dimensions, ergonomics & Ming vs. Qing dating cues
- **[173-Term Bilingual Furniture Glossary](https://mingcodex.com/glossary)** — Standardized English, Pinyin & Simplified Chinese cataloging terms
- **[325 Museum Specimen Atlas](https://mingcodex.com/specimens)** — Cross-indexed public museum holdings & dimensions

---

## Full Commercial Blueprints & Illustrated Field Manuals (Buy-Once Editions)

The complete **6-Piece True-Imperial Ming Workshop Blueprints (F10, with Gustav Ecke door-pivot errata)**, the **120-Piece Lightweight (<5 MB) SketchUp/DWG Designer Vault (F12)**, and all **12 Illustrated Collector & Dealer Field Manuals (F01–F12)** are intentionally kept outside this repository:

- Browse all Blueprints & CAD Packs: **[https://mingcodex.com/blueprints](https://mingcodex.com/blueprints)**
- Browse all 12 Illustrated Manuals & 4 Buy-Once Bundles: **[https://mingcodex.com/guides](https://mingcodex.com/guides)**

---

## Data Attribution & Citation

Shrinkage coefficients are derived from the public-domain **USDA Forest Service Forest Products Laboratory *Wood Handbook*** (FPL-GTR-282, 2021), Chapter 4, Table 4-3.

If you use this software or reference sample in research, workshop documentation, or CAD tooling, please cite `CITATION.cff` or link to **[https://mingcodex.com](https://mingcodex.com)**.

## License

- Source code (`src/`, `bin/`, `test/`): **MIT License**
- Reference notes & BP00 sample documentation: **CC BY-NC 4.0**
