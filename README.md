# Dota 2: Midway of Madness

Hero-first visual lookup for **Dota 2 Dark Carnival: Midway of Madness** (Patch `7.42a`). Pick any hero portrait to switch between craftable Antiques, eligible Souvenirs (with dedicated Souvenir Augments), and Hero Skill Augments — available in both Chinese and English.

**Live site:** https://highestop.github.io/dota2-midway-of-madness/

![Preview](./docs/preview.png)

## Highlights

- **Single Hero-First Entry**: All `31` playable heroes displayed as a compact portrait roster with instant Chinese/English filtering and a pinned hero & filter bar while scrolling.
- **Visual Antique Recipes**: Every Antique, including those used to build other Antiques, is listed flat with component icons, individual gold prices, scroll cost, and total cost (`component + ... + scroll = total`). Hover any non-scroll item (on cards or in the Build Simulator) to preview its attributes, recipe, and upgrade tree; click any regular item inside the popover (or on a card) to pin and step through the full crafting tree, or click an Antique icon to jump to its card.
- **Souvenirs & Dedicated Souvenir Augments**: All `184` active Souvenirs paired with their Rare/Legendary Souvenir Augments inline.
- **Hero Skills & Augments**: All `191` playable hero skills across `31` heroes ordered by the in-game skill bar, with quick-jump skill bar navigation, full bilingual descriptions, base stats, Aghanim's Scepter and Shard upgrades, highlighted Dark Carnival mode differences (mechanic reworks, inline change callouts, regular-vs-mode value diffs, and removed skills), paired side by side with all `555` color-coded 4-tier skill Augments (`Common`, `Uncommon`, `Rare`, `Legendary`).
- **Full Bilingual (`中文 / EN`) Support**: Instant switcher backed by official Valve Patch `7.42a` localization and bundled static icons for zero-flicker browsing on GitHub Pages.

## Data sources

Cross-verified from Valve's Dota 2 client data tracked in `SteamDatabase/GameTracking-Dota2` (Patch `7.42a`), official Dota 2 localization datafeed, and community compendium data.

Current game data matches client build `7041` (2026-12-18, [GameTracking commit](https://github.com/SteamDatabase/GameTracking-Dota2/commit/6b7e8b19cf7bc6bec917a9c9b6a3adef253d7edc)). The header shows this build tag next to the patch number, since gameplay updates do not always bump the patch version.

## Local preview

```bash
python3 -m http.server 8080
```

## Disclaimer

Unofficial non-commercial fan reference tool, not affiliated with or endorsed by Valve Corporation. Dota 2 and all related imagery, icons, and names are copyright Valve Corporation. Data is compiled strictly from public sources (`SteamDatabase/GameTracking-Dota2`, official `dota2.com` public datafeed, Steam static CDN, and `dota2-event-guide.momen.vip`).
