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
| Gold / Amber | `--gold`, `--gold-bright`, `#ffe399` | Brand mark, active selection, Antique focus, `Legendary` (`t3`), and **Dark Carnival mode differences** (mode-changed cards, inline `<mark class="dc-change">` highlights, `Reg ...` diff highlights, `New` tags) |
| Emerald | `--emerald` (`#62d3a4`) | `Augments` tab accent, `Uncommon` (`t1`), `Innate` badges, positive simulator deltas, `Flex` Souvenirs |
| Sky Blue | `--sky` (`#74bff5`) | `Rare` (`t2`), Aghanim's Scepter upgrades, mana cost vitals, magical damage, active simulator picker state |
| Purple | `--purple` (`#b79cf7`) | Aghanim's Shard upgrades, `Hybrid` Souvenirs |
| Neutral Slate | `#bcc4d2`, `--text-muted` | `Common` (`t0`), secondary labels, regular-mode strikethrough baselines |

### Typography & Language Purity

- Use the system font stack (`--font`) and `font-variant-numeric: tabular-nums` on all prices, cooldowns, mana costs, cast ranges, stat scales, counts, and tier pills.
- Maintain strict single-language display per toggle (`中文` / `EN`) — avoid repeating secondary-language subtitles on cards or headings (only the hero stage bar retains the alternate hero name for quick cross-reference).

## Layout & Interaction Guidelines

- **Hero-first architecture**: Keep the compact `31`-hero portrait roster at the top and a sticky stage bar (`#stage-bar`) pinned cleanly below the sticky top navigation bar (`#main-tabs`).
- **Top navigation order & default**: Keep the `4` tabs ordered as `Augments (default) → Souvenirs → Antiques → Build Sim`.
- **In-game Dota 2 HUD fidelity**:
    - Both **Skills & Augments** and **Build Simulator** must order each hero's abilities strictly by the in-game Dota 2 HUD skill bar (`[Innate] → Q → W → E → [D / F] → R → extra stance/invoked/song skills`) with authentic hotkey badges.
    - **Build Simulator** mirrors the in-game HUD horizontally: Live Skill Stats on the left, Aghanim's Scepter / Shard between skills and items, and the 6-slot inventory + socket workbench on the right.
- **Deterministic ordered cards without dead whitespace**:
    - Use full-width horizontal two-column split cards for **Skills & Augments** (skill description, base stats, mode diffs, and Scepter/Shard upgrades on the left; 4-tier skill augments on the right) and **Antiques** (header + recipe flow on the left; effects on the right).
    - Keep **Souvenirs** in a uniform responsive card grid with inline Souvenir Augments anchored to the bottom.
- **Subtle, cursor-free interactivity**:
    - Keep `cursor: default` across interactive controls; signal affordance through subtle elevation (`translateY(-1px/-2px)`), brightness/saturation lift, and border/text glow (`--ease`).
    - Item popovers support hover preview and click-to-pin cascading traversal across crafting trees; clicking an on-page Antique jumps smoothly to its card with `.is-flash`, while clicking an off-hero Antique opens an eligible-heroes popover that jumps across heroes.
    - Quick-jump actions (`jumpToSkill`, `jumpToAntique`) must always account for the combined height of the sticky topbar and sticky stage bar.
- **Responsive & verification bar**:
    - Maintain zero horizontal overflow across desktop (`1440px`), tablet (`900px–1100px`), and mobile (`390px`) in both `中文` and `EN`, respecting `prefers-reduced-motion: reduce`.
    - Before merging, verify in headless Chromium across desktop and mobile viewports (both languages) that there are zero console errors, zero failed requests, zero broken images, and zero unresolved `%token%` placeholders or raw HTML leaks.
