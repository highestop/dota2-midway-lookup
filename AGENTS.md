# AGENTS

Project-level guidance for developing, designing, and deploying **Dota 2: Midway of Madness** (`highestop/dota2-midway-of-madness`). These rules apply on top of global workspace rules and take precedence for this repository.

## Delivery & Deployment

- **Automatic GitHub Pages deployment**: Every merge or push to `main` automatically triggers the `pages-build-deployment` workflow and publishes the static site to https://highestop.github.io/dota2-midway-of-madness/. After merging, always confirm the deployment workflow succeeds and verify the live URL serves the updated assets.
- **Direct PR merge without manual confirmation**: When working on this repository, Agents are authorized to rebase-merge their own verified PRs directly into `main` and delete the feature branch without waiting for user confirmation. The user reviews results directly on the deployed GitHub Pages site.
- **Cache-busted static assets**: This is a zero-build static site served directly from `index.html` and `assets/`. Whenever a stylesheet, script, data JSON, or icon is modified, rename it with its updated `SHA-256` content hash prefix (`10` hex chars for CSS/JS/JSON, `8` hex chars for icons) and update references in `index.html` (and `lookup-data` when icons change). Preserve `window.__loadDataJson`'s `404` retry mechanism so already-open tabs recover gracefully across deploys.

## Public Data Provenance & Version Attribution

- **Clear source attribution in both docs and UI**: Every public source referenced by the site (`SteamDatabase/GameTracking-Dota2`, official `dota2.com` public datafeed, Steam static CDN, and `dota2-event-guide.momen.vip`) must remain explicitly listed in both `README.md` and the visible page footer (`#site-footer`).
- **Explicit patch, build, and date metadata**: Because Valve gameplay updates do not always increment the patch number, every game-data refresh must record the exact Dota 2 **patch version**, **client build number**, **update date**, and **upstream commit link** in both:
    - `README.md` under the Data Sources section.
    - `lookup-data-*.json` (`meta.patch`, `meta.build`, `meta.buildDate`, `meta.buildUrl`), which renders the clickable build pill (`#build-pill`) next to the patch pill in the site header.
- **Open-source safety**: Keep the repository strictly non-commercial and public-safe — never commit secrets, private endpoints, real personal information, or local machine paths.

## Visual Design System

Preserve the existing **Dark Carnival obsidian-and-gold** aesthetic whenever adding or refining UI so new features feel native to the site.

### Surfaces & Depth

- Use the shared CSS custom properties in `assets/styles-*.css` rather than inventing ad-hoc colors:
    - Surfaces: `--bg` (`#09080d`), `--bg-elev` (`#121019`), `--bg-card` (`#16131e`), `--bg-slot` (`#0e0c13`), and `--card-bg` subtle top sheen.
    - Outlines: crisp inset rings (`box-shadow: inset 0 0 0 var(--bw) ...`) with `--bw: 2px`, `--line`, and `--line-strong` instead of blurry outer borders.
    - Round icons (`.item-icon`, `.sv-icon`, `.skill-icon`, `.recipe-icon-wrap`, `.pop-icon`): paint circular rings via `::after` inset shadows so borders stay uniform over clipped artwork.

### Semantic Accents

Each color family carries a fixed meaning across tabs — do not swap or dilute these roles:

| Accent | Token / Palette | Reserved Role |
| --- | --- | --- |
| Gold / Amber | `--gold`, `--gold-bright`, `#ffe399` | Brand mark, active selection, Antique focus, `Ultimate` (`R`) skill origin accent, `Legendary` (`t3`), and **Dark Carnival mode differences** (mode-changed badges, left-bordered callout banners, inline `<mark class="dc-change">` highlights, `Reg ...` diff highlights, `New` tags) |
| Emerald | `--emerald` (`#62d3a4`) | `Augments` tab accent, `Uncommon` (`t1`), `Innate` skill origin accent & badges, positive simulator deltas, `Flex` Souvenirs |
| Sky Blue | `--sky` (`#74bff5`) | `Rare` (`t2`), Aghanim's Scepter-granted skill origin accent & upgrades, mana cost vitals, magical damage, active simulator picker state |
| Purple | `--purple` (`#b79cf7`) | Aghanim's Shard-granted skill origin accent & upgrades, `Hybrid` Souvenirs |
| Neutral Slate | `#bcc4d2`, `--text-muted` | `Common` (`t0`), basic (`Q/W/E`) skill cards, secondary labels, regular-mode strikethrough baselines |

### Typography & Language Purity

- Use the system font stack (`--font`) and `font-variant-numeric: tabular-nums` on all prices, cooldowns, mana costs, cast ranges, stat scales, counts, and tier pills.
- Maintain strict single-language display per toggle (`中文` / `EN`) — avoid repeating secondary-language subtitles on cards or headings.

## Layout & Interaction Guidelines

- **Hero-first architecture**: Keep the compact `31`-hero portrait roster directly below the sticky top navigation bar (`#main-tabs`) on hero-scoped tabs (`Heroes`, `Souvenirs`, `Antiques`), and hide it on the default mode-wide `Trophies` (`成就墙`) tab so the official Dark Carnival poster leads the page at the exact same vertical offset across all tabs (`scrollbar-gutter: stable` + `margin-top: 0`).
- **Top navigation order & default**: Keep the `4` tabs ordered on a single desktop row in both `中文` and `EN`: `Trophies / 成就墙 (default) → Heroes / 英雄 → Souvenirs → Antiques`.
- **In-game Dota 2 HUD fidelity**:
    - Order each hero's abilities on **Skills & Augments** strictly by the in-game Dota 2 HUD skill bar (`[Innate] → Q → W → E → [D / F] → R → extra stance/invoked/song skills`) with authentic hotkey badges.
    - Visually distinguish skill origins across both the top skill quick-jump bar and skill cards: **Innate** (emerald), **Basic** (neutral obsidian), **Ultimate** (warm gold), **Shard-granted** (purple), and **Scepter-granted** (sky blue).
    - Match the in-game **Cleared Difficulty** (`1–6+` crimson pentagon shields) and **8×8 Upgrade Points** (`64` nodes / `146` pts) panels on the Achievement Wall.
- **Deterministic ordered cards**:
    - Lay out **Skills & Augments** horizontally left-to-right in exact HUD order (`3` columns on desktop, `2` on tablet, `1` on mobile), with vertical stacking inside each card (skill header → mode-diff callout → description → base stats/vitals → Scepter/Shard upgrades → Skill Augments).
    - Keep **Antiques** in full-width two-column cards (header + recipe flow on the left; effects on the right) and **Souvenirs** in a uniform responsive card grid with each pool type indicated by its top-right corner icon and Souvenir Augments anchored at the bottom.
    - Keep **Achievement Wall** (`成就墙`) circular badges in fixed deterministic order (never re-sort on toggle) with pre-baked grayscale bitmaps for unlit icons (`0` live CSS filters). Hovering a hero, souvenir, or antique opens a lightweight icon-only floating popover showing usable souvenirs/antiques or eligible heroes; clicking any popover icon jumps directly to the corresponding tab (`Heroes`, `Souvenirs`, or `Antiques`), scrolls to the item/hero, and highlights it with `.is-flash`.
- **Subtle, cursor-free interactivity**:
    - Keep `cursor: default` across interactive controls; signal affordance through subtle elevation (`translateY(-1px/-2px)`), brightness/saturation lift, and border/text glow (`--ease`).
    - Every rarity tier pill (`.tier-pill`) reveals its tier label (`Common / Uncommon / Rare / Legendary` or `普通 / 罕见 / 稀有 / 传说`) via an inline hover/focus tooltip (`.tier-tip`), eliminating separate rarity legend rows.
    - Item popovers support hover preview and click-to-pin cascading traversal across crafting trees; clicking an on-page Antique jumps smoothly to its card with `.is-flash`, while clicking an off-hero Antique opens an eligible-heroes popover that jumps across heroes.
    - Quick-jump actions (`jumpToSkill`, `jumpToAntique`) must always account for the height of the sticky topbar.
- **Responsive & verification bar**:
    - Maintain zero horizontal overflow across desktop (`1440px`), tablet (`900px–1100px`), and mobile (`390px`) in both `中文` and `EN`, respecting `prefers-reduced-motion: reduce`.
    - Before merging, verify in headless Chromium across desktop and mobile viewports (both languages) that there are zero console errors, zero failed requests, zero broken images, and zero unresolved `%token%` placeholders or raw HTML leaks.
