# AGENTS.md

This file documents the architecture, conventions, and gotchas of **Dandy's World Character Hub** so you can work on it immediately without hunting through the codebase.

## 1. Project Overview & Constraints

- **Type**: Static, single-page web app (vanilla HTML5, CSS3, ES6+ JavaScript).
- **Build system**: **None.** No bundler, no transpiler, no `package.json`, no third-party JS dependencies. External assets are limited to Google Fonts (`Fredoka` and `Plus Jakarta Sans`) in `index.html`.
- **State**: Purely in-memory inside `app.js` (no backend API, no `localStorage`, no URL hash routing).
- **Entry point**: `index.html` (`index-full.html` is a legacy redirect stub to `index.html`).

## 2. Running & Verifying Locally

The project ships with a zero-dependency Node.js static server (`server.js`) and a `Makefile`:

| Command | Binding | Default Port | Notes |
| --- | --- | --- | --- |
| `make dev` | `127.0.0.1` | `8000` | Localhost only; prints `http://localhost:8000` |
| `make serve` | `0.0.0.0` | `8000` | All interfaces; prints local + LAN IPv4 URLs |
| `make open` | — | `8000` | Opens `http://localhost:$(PORT)` in default browser |
| `node server.js [port] [host]` | `127.0.0.1` | `8000` | Direct invocation without `make` |

- `server.js` sets `Cache-Control: no-cache`, prevents path traversal outside `__dirname`, and reads `port` from `process.argv[2] || process.env.PORT || 8000` and `host` from `process.argv[3] || process.env.HOST || '127.0.0.1'`.
- Keep `Makefile` compatible with both Windows (`cmd.exe`/PowerShell) and POSIX shells — pass `$(PORT)` as a CLI argument rather than `PORT=$(PORT) node ...`.
- **Syntax check**: Validate any JS edits with `node --check <file>.js`.

## 3. Script Load Order & Global Data Contracts

Scripts are loaded via plain `<script>` tags at the bottom of `index.html` (no ES modules). Order matters because `app.js` reads all globals immediately inside an IIFE:

1. `characters.js` → `window.TOON_DATA` (`Array<Toon>`, 44 entries: 40 playable + 4 `category: 'Lethal'`)
2. `twisteds.js` → `window.TWISTED_DATA` (`Array<Twisted>`, 44 entries)
3. `trinkets.js` → `window.TRINKET_DATA` (`Array<Trinket>`, 60 entries)
4. `mastery.js` → `window.MASTERY_DATA` (`Record<toonId, { quests: string[], skins: string[], skinImages?: Record<string, string> }>`, 40 playable Toons)
5. `reference.js` → `window.REFERENCE_DATA` (`{ items: Array, cards: Array, statusEffects: Array }`)
6. `machines.js` → `window.MACHINE_DATA` (`Array<Machine>`, 7 entries)
7. `app.js` → Main application IIFE (`(() => { 'use strict'; ... })()`)

### Entity Cross-References (IDs)

All datasets join on lowercase kebab/slug IDs:
- `TOON_DATA[].id` (e.g. `'astro'`, `'dandy'`) is the primary key for characters.
- `TWISTED_DATA[].toonId` links each Twisted back to its Toon (`TWISTED_BY_TOON_ID` map in `app.js`).
- `TWISTED_DATA[].trinketId` links a Twisted to its 100%-research signature Trinket (`TRINKET_BY_ID`).
- `TRINKET_DATA[].toonId` links research Trinkets back to their Toon (`null` for Store/Group trinkets).
- `MASTERY_DATA[toonId]` keys directly by playable `TOON_DATA[].id` (Lethal/NPC Toons have no mastery entry).

## 4. `app.js` Section Map

`app.js` (~2,884 lines) is organized into numbered sections separated by `// ====` banners:

- **Top (~L1–381)**: Data bindings (`TOON_BY_ID`, `TWISTED_BY_TOON_ID`, `TRINKET_BY_ID`), wiki stat-to-number tables (`EXT_BY_STAR`, `BENCHMARK_TWISTEDS`), filter/sort definitions, and shared helpers.
- **Section 1 (~L383)**: Toons Directory (filtering, sorting, card rendering).
- **Section 2 (~L535)**: Twisted Counterparts Directory.
- **Section 3 (~L663)**: Trinkets Directory & 2-Slot Loadout Tester.
- **Section 4 (~L881)**: Side-by-Side Comparison & Real Stat Calculator.
- **Section 5 (~L1065)**: 8-Toon Elevator Squad Builder.
- **Section 6 (~L1181)**: Items, Floor Cards & Status Effects Reference Hub.
- **Section 7 (~L1257)**: Character / Twisted / Mastery Dossier (`<dialog id="toonDialog">`).
- **Section 7.5 (~L1524)**: Machines Visual Guide & Live Simulator.
- **Section 8 (~L2511)**: Event Wiring & initial render bootstrap.

## 5. Assets & Known Quirks

- **Image directories**:
  - `images/<toonId>.png` or `.webp` — 44 Toon renders.
  - `images/twisteds/<toonId>.webp` — 44 Twisted renders.
  - `images/trinkets/<trinketId>.webp` — 60 Trinket icons.
  - `images/items/<itemId>.webp` or `.png` — 28 Item icons.
  - `images/skins/<toonId>/<skin-slug>.png|webp|jpg` — Toon skin renders mapped in `MASTERY_DATA[toonId].skinImages` (`Default` uses `TOON_DATA[].image`).
  - `images/machhines/` *(note the double `h`)* — contains 2 reference screenshots (`normal_done.jpe`, `normal_empty.jpe`) that are **not** referenced by `machines.js` or `app.js`. Do not assume `images/machines/` exists.
- **Static counts in `index.html`**: Hero copy, buttons, metrics (`40 Playable Toons`, `44 Twisted Forms`, `60 Trinkets`, `240 Mastery Quests`), and `<meta name="description">` contain hardcoded counts. Update them if you add or remove database entries.
- **Native `<dialog>`**: The character dossier uses `<dialog id="toonDialog" closedby="any">` in `index.html`.

## 6. Checklist When Adding Content

- **New Toon**:
  1. Add entry to `characters.js` (`window.TOON_DATA`) and image in `images/`.
  2. Add Twisted counterpart in `twisteds.js` (`window.TWISTED_DATA`) and image in `images/twisteds/`.
  3. If playable (`category !== 'Lethal'`), add mastery quests & skins in `mastery.js` (`window.MASTERY_DATA[id]`).
  4. If it unlocks a signature Trinket, add it in `trinkets.js` (`window.TRINKET_DATA`) and `images/trinkets/`, and link `trinketId` / `toonId`.
  5. Update hardcoded totals in `index.html` and run `node --check` on all edited JS files.
