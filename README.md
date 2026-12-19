# Dota 2: Midway of Madness

Hero-first visual reference, build simulator, and interactive achievement wall for **Dota 2 Dark Carnival: Midway of Madness** (Patch `7.42a`). Pick any playable hero to inspect full skills with Dark Carnival mode differences, 4-tier Skill Augments, eligible Souvenirs, craftable Antique recipes, live build calculations, and a shareable collection wall — in both English and Chinese (`中文 / EN`).

**Live site:** https://highestop.github.io/dota2-midway-of-madness/

![Dota 2 Midway of Madness Preview](./docs/preview.png)

## Why This Tool

Midway of Madness introduces mode-specific ability reworks, tuned skill numbers, 4-tier Skill Augments, Souvenirs, and custom Antique crafting trees on top of regular Dota 2. This site keeps all hero-relevant details one click away in a fast, zero-flicker static web app tailored to Dota 2's in-game layout.

## User Guide

### 1. Hero Roster & Navigation

- **Select any hero**: Pick from all `31` playable heroes in the top portrait roster.
- **Switch tabs**: Navigate across `Augments` (default), `Souvenirs`, `Antiques`, `Build Sim`, and `Trophies` (`成就墙`) from the top bar. Hero badge numbers update per hero.
- **Switch language (`中文 / EN`)**: Toggle instantly between official Chinese and English localization; your choice is saved locally.
- **Share direct links**: URL hashes preserve the active hero and tab (for example, `#hero=timbersaw&tab=augments`).

### 2. Skills & Augments (`Augments` — Default)

- **In-game skill bar & horizontal HUD grid**: All `191` playable hero skills appear in exact Dota 2 HUD order (`Innate → Q → W → E → D / F → R → extra stance/invoked/song skills`) across both the top quick-jump skill bar and the horizontal card grid below. Click any skill in the top bar to jump straight to its card; amber dots mark skills changed in Dark Carnival.
- **Visual distinction by skill origin**: Both the top skill bar and skill cards visually distinguish **Innate** (emerald), **Basic** (obsidian), **Ultimate** (warm gold), **Aghanim's Shard-granted** (purple), and **Aghanim's Scepter-granted** (sky blue) abilities at a glance.
- **Spot Dark Carnival mode differences at a glance**:
    - Mode-changed abilities carry warm amber badges (`Mode Rework`, `Mode Changed`, or `Mode Tuned`).
    - Replaced abilities display a top banner naming the regular Dota 2 skill they replace, and heroes with removed skills (such as Oracle and Spirit Breaker) show a top notice banner.
    - Modified mechanics inside skill and Scepter/Shard descriptions are highlighted inline, while changed cooldowns, mana costs, cast ranges, and stat values show strikethrough regular-mode baselines (`Reg ...`) or `New` tags.
- **Vertical card flow with hover rarity tooltips**: Each card stacks the skill description, base attributes/vitals, Aghanim's Scepter/Shard upgrades, and all `555` color-coded 4-tier Skill Augments vertically; hover or focus any tier pill to see its exact rarity (`Common`, `Uncommon`, `Rare`, `Legendary`).

### 3. Souvenirs (`Souvenirs`)

- Browse all `184` active Souvenirs eligible for the selected hero; each card's top-right icon distinguishes its pool (`Hero`, `Shared`, `Flex`).
- Each card shows structured stats, full passive/active effects, and inline **Souvenir Augments** with hover rarity tooltips at the bottom.

### 4. Antiques (`Antiques`)

- View every craftable Antique for the selected hero in a flat list with component icons, individual gold prices, recipe cost, and total cost (`component + ... + recipe = total`).
- **Interactive crafting tree popovers**:
    - Hover any non-scroll item to inspect its attributes, sub-recipe, and `Also builds into` upgrades.
    - Click regular items inside a card or popover to pin the popover and step deeper through multi-level crafting trees.
    - Click an Antique belonging to the current hero to jump directly to its card; click an off-hero Antique under `Also builds into` to view all eligible heroes and jump straight to that hero's Antique card.

### 5. Build Simulator (`Build Sim`)

- Mirrors Dota 2's in-game HUD: **Live Skill Stats** on the left, **Aghanim's Scepter / Shard** toggles in the middle, and the **Inventory & Socket Workbench** on the right.
- **Build & test live calculations**:
    - Click any inventory slot to equip an Antique or regular item, and toggle Scepter/Shard to preview their effects.
    - Click item sockets to inlay Skill Augments or Support/Item Augments, adjust rarity tiers (`C / U / R / L`), and reorder sockets (`↑ / ↓`) to optimize `Adjacent Amplifier` multipliers.
    - Watch live skill levels, cooldowns, mana costs, cast ranges, and augmented skill values update in real time on the left.

### 6. Achievement Wall (`Trophies` / `成就墙`)

- **Dark Carnival mode poster & live progress**: Displays a custom Dark Carnival poster banner with overall completion (`n / 246`), progress bar, and quick-jump counters for **Heroes** (`31`), **Souvenirs** (`184`), and **Antiques** (`31`).
- **Fixed-order circular showcase walls**: All circular badges start dimmed in grayscale. Click any badge to light it up in full color (or click again to dim it) without changing badge order; progress persists automatically in `localStorage` across page reloads.
- **Cross-link hover highlighting**: Hovering a hero highlights all usable Souvenirs and Antiques with a distinct sky-cyan outer halo and corner dot, while hovering a Souvenir or Antique highlights all eligible heroes — visually separate from your collected/lit state.
- **Export whole-page share image**: Click `Share Image` (`生成分享图`) to render the entire poster and all three walls onto a high-resolution PNG card, preview it in a modal, and download or copy it to the clipboard.

## Data Sources & Version

Game data is cross-verified strictly from public sources:

| Source | Coverage |
| --- | --- |
| [SteamDatabase/GameTracking-Dota2](https://github.com/SteamDatabase/GameTracking-Dota2) | Patch `7.42a` client scripts, Dark Carnival ability/item overrides, and English localization |
| [Official Dota 2 Datafeed](https://www.dota2.com/) | Official Chinese and English hero ability descriptions, base stats, and Scepter/Shard text |
| [Steam Static Image CDN](https://store.steampowered.com/app/570/Dota_2/) | Bundled static hero portraits, skill icons, and item icons |
| [Midway Community Guide](https://dota2-event-guide.momen.vip/) | Community compendium cross-reference |

- **Current game data version**: Patch `7.42a`, client build `7041`, updated `2026-12-18` ([GameTracking commit `6b7e8b1`](https://github.com/SteamDatabase/GameTracking-Dota2/commit/6b7e8b19cf7bc6bec917a9c9b6a3adef253d7edc)).
- The site header always displays this build tag next to the patch badge, because Valve gameplay updates do not always increment the patch version.

## Local Preview

No build step or dependencies are required — serve the repository root with any static HTTP server:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080/`.

## Feedback & Contributions

- Found a data mismatch, translation typo, or UI bug? Please open a [GitHub Issue](https://github.com/highestop/dota2-midway-of-madness/issues) with the hero/item name and public reference details (please share only public game info or sample screenshots).
- Pull requests are maintained by repository collaborators.

## License & Disclaimer

- Repository code and documentation are licensed under the [MIT License](./LICENSE).
- Unofficial non-commercial fan reference tool, not affiliated with or endorsed by Valve Corporation. Dota 2 and all related imagery, icons, and names are copyright Valve Corporation.
