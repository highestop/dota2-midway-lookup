# Dota 2: Midway of Madness Codex

Interactive web compendium for **Dota 2 Dark Carnival: Midway of Madness** (Patch `7.42a`), listing every craftable Antique and Souvenir with bundled game icons, full descriptions, crafting recipes, and eligible hero pools.

**Live site:** https://highestop.github.io/dota2-midway-codex/

![Preview](./docs/preview.png)

## What is included

- **31 Craftable Antiques** (`25` achievement-eligible final Antiques + `6` upgradable intermediate Antiques) with icons, Chinese/English names, active & passive effects, full component & recipe costs, and eligible hero lists.
- **186 Souvenirs** (`125` hero-specific + `52` multi-hero shared + `7` flex pool + `2` currently disabled items present in game files) with icons, Chinese/English names, effects, and eligible hero lists.
- **31-Hero Reverse Lookup** allowing instant filtering of all Antiques and Souvenirs available to any hero.
- **Self-contained Static Assets** with all `217` item icons bundled locally under `assets/icons/` for fast loading on GitHub Pages.

## Data sources

Cross-verified from Valve's Dota 2 client data tracked in `SteamDatabase/GameTracking-Dota2` (Patch `7.42a`) and community compendium data.

## Local preview

Serve the repository root with any static HTTP server:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080` in a browser.
