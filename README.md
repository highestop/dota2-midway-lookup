# Dota 2: Midway of Madness Lookup

Hero-first visual lookup tool for **Dota 2 Dark Carnival: Midway of Madness** (Patch `7.42a`). Pick any hero portrait to switch between craftable Antiques (with icon-based recipes, component gold prices, and totals) and eligible Souvenirs.

**Live site:** https://highestop.github.io/dota2-midway-lookup/

![Preview](./docs/preview.png)

## Highlights

- **Single Hero-First Entry**: All `31` playable heroes displayed as a compact portrait roster with instant search.
- **Per-Hero Antiques & Souvenirs Tabs**: Selecting a hero switches cleanly between their craftable Antiques and eligible Souvenirs.
- **Visual Recipe Equations**: Every Antique displays component icons, individual gold prices, scroll cost, and total gold cost (`component + ... + scroll = total`), plus visual upgrade targets for intermediate Antiques.
- **Bundled Static Assets**: All `31` hero portraits, `52` recipe component/scroll icons, and `217` Antique/Souvenir icons are bundled locally for fast loading on GitHub Pages.

## Data sources

Cross-verified from Valve's Dota 2 client data tracked in `SteamDatabase/GameTracking-Dota2` (Patch `7.42a`) and community compendium data.

## Local preview

```bash
python3 -m http.server 8080
```
