# Dandy's World Character Hub

A static, zero-dependency database and build toolkit for Roblox **Dandy's World** (verified against the community Wiki as of December 2026).

## Features

- **Toons Directory** — 44 Toons (40 playable: 5 Permanent Mains, 3 Holiday Mains, 2 Starters, 21 Regular, 9 Holiday Event + 4 Lethal/NPC Toons) with star ratings, abilities, unlock requirements, and filtering.
- **Twisted Counterparts** — All 44 Twisteds with rarity, walk/chase speeds, detection stats, mechanics, and counterplay tips.
- **Trinkets & 2-Slot Loadout Tester** — All 60 Trinkets with stat categories, unlock sources, and interactive 2-slot loadout testing.
- **Machines Visual Guide & Live Simulator** — 7 Machine types with spawn rates, spotter cues, controls, and an interactive skill-check/extraction simulator.
- **Side-by-Side Stat Calculator** — Compare Toons with real wiki star-to-number formulas and Twisted speed benchmarks.
- **8-Toon Elevator Squad Builder** — Compose and evaluate up to 8-Toon teams.
- **Items, Floor Cards & Status Effects Reference** — Complete reference for items (28), voting cards, and status effects/debuffs.
- **Character Dossier Modal** — Native `<dialog>` inspector switching between Normal Toon, Twisted Counterpart, and Mastery Quests & Skins (240 mastery quests across 40 playable Toons).

## Quick Start

Requires **Node.js** (no `npm install` or build step needed).

### Using `make`

```bash
# Start dev server bound to localhost only (http://localhost:8000)
make dev

# Start server bound to all interfaces (0.0.0.0:8000, prints local + LAN URLs)
make serve

# Open http://localhost:8000 in the default browser
make open

# Override the default port (8000)
make dev PORT=3000
make serve PORT=3000
```

### Without `make`

```bash
node server.js 8000 127.0.0.1   # localhost only
node server.js 8000 0.0.0.0     # all interfaces
```

## Project Structure

```text
.
├── index.html          # Main SPA entry point (loads data scripts + app.js)
├── index-full.html     # Legacy meta-refresh redirect to index.html
├── styles.css          # All styles (Fredoka & Plus Jakarta Sans via Google Fonts)
├── app.js              # All UI rendering, calculators, simulator, and event wiring
├── characters.js       # window.TOON_DATA (44 Toons)
├── twisteds.js         # window.TWISTED_DATA (44 Twisteds)
├── trinkets.js         # window.TRINKET_DATA (60 Trinkets)
├── mastery.js          # window.MASTERY_DATA (40 playable Toons' quests & skins)
├── machines.js         # window.MACHINE_DATA (7 Machine types)
├── reference.js        # window.REFERENCE_DATA (items, floor cards, status effects)
├── server.js           # Zero-dependency Node.js static HTTP server
├── Makefile            # dev, serve, open, help targets
├── AGENTS.md           # Architecture & conventions guide for contributors/AI agents
└── images/
    ├── *.png / *.webp  # 44 Toon renders
    ├── twisteds/       # 44 Twisted renders
    ├── trinkets/       # 60 Trinket icons
    ├── items/          # 28 Item icons
    └── machhines/      # Reference screenshots (unused by app.js)
```

## Disclaimer

Fan-made educational reference; not affiliated with BlushCrunch Studio.
