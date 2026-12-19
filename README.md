# Dota 2: Midway of Madness

Interactive achievement wall and hero-first visual reference for **Dota 2 Dark Carnival: Midway of Madness** (Patch `7.42a`). Track your cleared difficulty, 8×8 upgrade tree points, and full hero/souvenir/antique collection with one-click shareable PNG export, or pick any playable hero to inspect full skills with Dark Carnival mode differences, 4-tier Skill Augments, eligible Souvenirs, and craftable Antique recipes — in both English and Chinese (`中文 / EN`).

**Live site:** https://highestop.github.io/dota2-midway-of-madness/

![Dota 2 Midway of Madness Preview](./docs/preview.png)

## Why This Tool

Midway of Madness introduces mode-specific ability reworks, tuned skill numbers, 4-tier Skill Augments, Souvenirs, and custom Antique crafting trees on top of regular Dota 2. This site keeps all hero-relevant details one click away in a fast, zero-flicker static web app tailored to Dota 2's in-game layout.

## User Guide

### 1. Navigation & Language

- **Switch tabs**: Navigate across `Trophies` (`成就墙`, default), `Skills` (`技能`), `Souvenirs`, and `Antiques` from the single-row top bar. Hero badge counts update per hero on hero-scoped tabs.
- **Select any hero**: On `Skills`, `Souvenirs`, and `Antiques`, pick from all `31` playable heroes in the top portrait roster.
- **Switch language (`中文 / EN`)**: Toggle instantly between official Chinese and English localization; your choice is saved locally.
- **Share direct links & browser history**: URL hashes preserve the active tab and hero (for example, `#tab=achievements` or `#hero=timbersaw&tab=skills`), and browser Back/Forward remembers each tab's exact scroll position.

### 2. Achievement Wall (`Trophies` / `成就墙` — Default)

- **Official Dark Carnival poster & live summary**: Features Valve's official Midway of Madness key art and localized `Dark Carnival` / `暗黑狂欢` emblem alongside live summary pills for Cleared Difficulty, Upgrade Points, Heroes, Souvenirs, and Antiques.
- **Cleared Difficulty (`1–6+`)**: Interactive crimson pentagon shields mirroring the in-game difficulty panel (`Clown`, `Joker`, `Jester`, `Harlequin`, `Puppet King`, and endless `Insanity 6+` with `− / +` stepper).
- **Upgrade Points (`8×8` Meta-Upgrade Tree)**: All `64` official nodes (`146` max points) across `8` sequential tracks (`Power`, `Resources`, `Attack`, `Spells`, `Survival`, `Shop`, `Discounts`, `Fortune`) with live point totals, per-node effect tooltips, and one-click reset.
- **Fixed-order circular showcase walls**: All `31` Heroes, `184` Souvenirs, and `31` Antiques start dimmed in pre-baked grayscale. Click any circular badge to light it up in full color (or click again to dim it) without changing order; all progress persists automatically in `localStorage`.
- **Icon-only hover popovers & jump-to-card navigation**: Hovering a hero opens a compact icon-only popover of its usable Souvenirs and Antiques; hovering a Souvenir or Antique shows all eligible hero icons. Each icon reflects its current lit/unlit state with per-list `n / m` progress counts, and clicking any icon jumps straight to the `Skills`, `Souvenirs`, or `Antiques` tab and highlights the target.
- **Export whole-page share image**: Click `Share Image` (`生成分享图`) to render the poster, Cleared Difficulty, 8×8 Upgrade Points, and all three circular walls onto a high-resolution PNG card, preview it in a modal, and download or copy it to the clipboard.

### 3. Skills & Skill Augments (`Skills` / `技能`)

- **In-game skill bar & horizontal HUD grid**: All `191` playable hero skills appear in exact Dota 2 HUD order (`Innate → Q → W → E → D / F → R → extra stance/invoked/song skills`) across both the top quick-jump skill bar and the horizontal card grid below. Click any skill in the top bar to jump straight to its card; amber dots mark skills changed in Dark Carnival.
- **Visual distinction by skill origin**: Both the top skill bar and skill cards visually distinguish **Innate** (emerald), **Basic** (obsidian), **Ultimate** (warm gold), **Aghanim's Shard-granted** (purple), and **Aghanim's Scepter-granted** (sky blue) abilities at a glance.
- **Spot Dark Carnival mode differences at a glance**:
    - Mode-changed abilities carry warm amber badges (`Mode Rework`, `Mode Changed`, or `Mode Tuned`).
    - Replaced abilities display a top banner naming the regular Dota 2 skill they replace, and heroes with removed skills (such as Oracle and Spirit Breaker) show a top notice banner.
    - Modified mechanics inside skill and Scepter/Shard descriptions are highlighted inline, while changed cooldowns, mana costs, cast ranges, and stat values show strikethrough regular-mode baselines (`Reg ...`) or `New` tags.
- **Vertical card flow with hover rarity tooltips**: Each card stacks the skill description, base attributes/vitals, Aghanim's Scepter/Shard upgrades, and all `555` color-coded 4-tier Skill Augments vertically; hover or focus any tier pill to see its exact rarity (`Common`, `Uncommon`, `Rare`, `Legendary`).

### 4. Souvenirs (`Souvenirs`)

- Browse all `184` active Souvenirs eligible for the selected hero; each card's top-right icon distinguishes its pool (`Hero`, `Shared`, `Flex`).
- Each card shows structured stats, full passive/active effects, and inline **Souvenir Augments** with hover rarity tooltips at the bottom.

### 5. Antiques (`Antiques`)

- View every craftable Antique for the selected hero in a flat list with component icons, individual gold prices, recipe cost, and total cost (`component + ... + recipe = total`).
- **Interactive crafting tree popovers**:
    - Hover any non-scroll item to inspect its attributes, sub-recipe, and `Also builds into` upgrades.
    - Click regular items inside a card or popover to pin the popover and step deeper through multi-level crafting trees.
    - Click an Antique belonging to the current hero to jump directly to its card; click an off-hero Antique under `Also builds into` to view all eligible heroes and jump straight to that hero's Antique card.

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
