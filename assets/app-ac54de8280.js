(function () {
  'use strict';

  const DATA_URL = window.__CODEX_DATA_URL__;

  const I18N = {
    zh: {
      htmlLang: 'zh-CN',
      docTitle: '迷乱奇境速查 · 英雄古董、纪念品与技能强化',
      brandTitle: '迷乱奇境速查',
      patchBadge: '7.42a 版本',
      rosterAria: '选择英雄',
      noHero: '没有匹配的英雄',
      loading: '正在加载英雄与物品图标…',
      loadError: '数据加载失败：',
      tabAntiques: '古董',
      tabSouvenirs: '纪念品',
      tabAugments: '技能强化',
      tabSimulator: '构筑模拟',
      rarities: ['普通', '罕见', '稀有', '传说'],
      augCountFmt: (n) => `${n} 条`,
      emptyAugments: '暂无技能强化词条',
      svAugTitle: '专属强化',
      footerSourceTitle: '公开数据来源：',
      footerSrcSteamDb: 'Valve 客户端解包追踪（SteamDB / Patch 7.42a）',
      footerSrcDotaApi: 'Dota 2 官网公开接口',
      footerSrcSteamCdn: 'Steam 公开静态图源',
      footerSrcMomen: '迷乱奇境中文社区图鉴',
      footerDisclaimer: '免责声明：本站为非营利社区参考工具，与 Valve Corporation 无关。Dota 2 及所有相关游戏图像、英雄与物品名称版权均归 Valve Corporation 所有。',
      all: '全部',
      popRecipe: '合成配方',
      popBuildsInto: '可合成',
      popBasic: '基础物品，无需合成',
      popNoUpgrade: '本模式中无可合成的物品',
      precursorBuilds: '可合成',
      svSpecific: '专属',
      svHybrid: '共享',
      svFlex: '通用',
      svKindLabel: { specific: '专属纪念品', hybrid: '共享纪念品', flex: '通用纪念品' },
      backHeroes: '↑ 换英雄',
      badgeAch: '成就古董',
      badgePrecursor: '低级古董',
      choicePickOne: '三选一',
      scroll: '卷轴',
      total: '总价',
      emptyAntiques: '该分类下暂无古董',
      emptySouvenirs: '该分类下暂无纪念品',
      goldUnit: '金',
      heroTitleFmt: (h) => `${h.name} · 古董 ${h.antiqueCount} / 纪念品 ${h.souvenirCount} / 技能强化 ${h.augmentCount}`,
    },
    en: {
      htmlLang: 'en',
      docTitle: 'DOTA 2 Midway of Madness · Antiques & Souvenirs',
      brandTitle: 'DOTA 2 Midway of Madness',
      patchBadge: 'Patch 7.42a',
      rosterAria: 'Select hero',
      noHero: 'No matching heroes',
      loading: 'Loading hero portraits and item icons…',
      loadError: 'Failed to load data: ',
      tabAntiques: 'Antiques',
      tabSouvenirs: 'Souvenirs',
      tabAugments: 'Augments',
      tabSimulator: 'Build Sim',
      rarities: ['Common', 'Uncommon', 'Rare', 'Legendary'],
      augCountFmt: (n) => `${n}`,
      emptyAugments: 'No skill augments found',
      svAugTitle: 'Souvenir Augments',
      footerSourceTitle: 'Public Data Sources:',
      footerSrcSteamDb: 'Valve Client Tracking (SteamDB / Patch 7.42a)',
      footerSrcDotaApi: 'Official Dota 2 Datafeed',
      footerSrcSteamCdn: 'Steam Static Image CDN',
      footerSrcMomen: 'Midway Community Guide',
      footerDisclaimer: 'Disclaimer: Unofficial non-commercial fan reference tool, not affiliated with Valve Corporation. Dota 2 and all related imagery and names are copyright Valve Corporation.',
      all: 'All',
      popRecipe: 'Recipe',
      popBuildsInto: 'Builds into',
      popBasic: 'Basic item, no recipe',
      popNoUpgrade: 'Builds into nothing in this mode',
      precursorBuilds: 'Builds into',
      svSpecific: 'Hero',
      svHybrid: 'Shared',
      svFlex: 'Flex',
      svKindLabel: { specific: 'Hero-Specific', hybrid: 'Shared', flex: 'Flex Pool' },
      backHeroes: '↑ Heroes',
      badgeAch: 'Achievement',
      badgePrecursor: 'Precursor',
      choicePickOne: 'Pick 1',
      scroll: 'Recipe',
      total: 'Total',
      emptyAntiques: 'No Antiques in this filter',
      emptySouvenirs: 'No Souvenirs in this filter',
      goldUnit: 'g',
      heroTitleFmt: (h) => `${h.nameEn} · ${h.antiqueCount} Antiques / ${h.souvenirCount} Souvenirs / ${h.augmentCount} Augments`,
    },
  };

  const SV_KIND_SVGS = {
    specific: '<svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M8 1.4l1.95 3.95 4.36.63-3.15 3.07.74 4.34L8 11.34l-3.9 2.05.74-4.34-3.15-3.07 4.36-.63L8 1.4z"/></svg>',
    hybrid: '<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="6" cy="5.3" r="2.2"/><path d="M1.8 13.2c.4-2.2 2-3.4 4.2-3.4s3.8 1.2 4.2 3.4"/><circle cx="11.2" cy="5.8" r="1.7"/><path d="M11.6 9.8c1.4.2 2.4 1.2 2.7 3.1"/></svg>',
    flex: '<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="8" cy="8" r="6"/><path d="M2.2 8h11.6M8 2a9.2 9.2 0 0 1 2.4 6A9.2 9.2 0 0 1 8 14a9.2 9.2 0 0 1-2.4-6A9.2 9.2 0 0 1 8 2z"/></svg>',
  };

  const UI_SVGS = {
    chevron: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3.5 10.5 8 6 12.5"/></svg>',
    tier: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 13V4M4.5 7.5 8 4l3.5 3.5"/></svg>',
    trophy: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 2.5h6v3.2a3 3 0 0 1-6 0V2.5z"/><path d="M5 3.8H3.2v.9A2 2 0 0 0 5.1 6.7M11 3.8h1.8v.9a2 2 0 0 1-1.9 2"/><path d="M8 8.7v2.6M5.6 13.5h4.8M6.4 13.5l.4-2.2h2.4l.4 2.2"/></svg>',
    sparkle: '<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 1.5l1.5 4 4 1.5-4 1.5L8 12.5l-1.5-4-4-1.5 4-1.5L8 1.5z"/><path d="M13 10.5l.6 1.4 1.4.6-1.4.6-.6 1.4-.6-1.4-1.4-.6 1.4-.6.6-1.4z" opacity=".7"/></svg>',
  };

  function detectInitialLang() {
    try {
      const sp = new URLSearchParams(window.location.search);
      const q = (sp.get('lang') || '').toLowerCase();
      if (q === 'en' || q === 'zh') return q;
      const saved = window.localStorage.getItem('midway_lang');
      if (saved === 'en' || saved === 'zh') return saved;
    } catch (_) {}
    return 'zh';
  }

  const state = {
    data: null,
    lang: detectInitialLang(),
    selectedHeroId: 'legion-commander',
    subtab: 'antiques',
    svFilter: 'all',
  };

  const dom = {
    heroTiles: new Map(),   // heroId -> { btn, nameEl, imgEl, hero }
    stageBuilt: false,
    stagePortrait: null,
    stageName: null,
    stageAlt: null,
    tabAntBtn: null,
    tabAntLabel: null,
    tabAntCount: null,
    tabSvBtn: null,
    tabSvLabel: null,
    tabSvCount: null,
    tabAugBtn: null,
    tabAugLabel: null,
    tabAugCount: null,
    tabSimBtn: null,
    tabSimLabel: null,
    simHost: null,
    augLegend: null,
    svChipGroup: null,
    svChips: new Map(),     // filterKey -> { btn, labelEl, countEl }
    backTopBtn: null,
    panelCache: new Map(),  // `${lang}:${heroId}:${subtab}` -> { root, cards, emptyEl }
  };

  const preloadedUrls = new Set();
  const el = (id) => document.getElementById(id);
  const t = () => I18N[state.lang] || I18N.zh;

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function fmtGold(n) {
    return Number(n || 0).toLocaleString();
  }

  // Render blank-line separated blocks as paragraphs; blocks led by an ability tag start a new group.
  function formatEffect(text) {
    const tagRe = state.lang === 'zh' ? /(【[^】]+】)/g : /(\[[^\]]+\])/g;
    const leadRe = state.lang === 'zh' ? /^【/ : /^\[/;
    return String(text || '')
      .split(/\n\s*\n/)
      .map((block) => block.trim())
      .filter(Boolean)
      .map((block) => {
        const cls = leadRe.test(block) ? 'effect-p lead' : 'effect-p';
        return `<p class="${cls}">${esc(block).replace(tagRe, '<span class="effect-tag">$1</span>')}</p>`;
      })
      .join('');
  }

  function primaryName(item) {
    return state.lang === 'en' ? item.nameEn : item.name;
  }


  function preloadUrls(urls) {
    urls.forEach((u) => {
      if (!u || preloadedUrls.has(u)) return;
      preloadedUrls.add(u);
      const img = new Image();
      img.decoding = 'async';
      img.src = u;
    });
  }

  function collectAntiqueUrls(antiques) {
    const urls = [];
    antiques.forEach((a) => {
      urls.push(a.icon, a.recipe.recipeIcon);
      a.recipe.slots.forEach((sl) => {
        if (sl.type === 'item') urls.push(sl.item.icon);
        else sl.options.forEach((opt) => urls.push(opt.icon));
      });
      (a.upgradesInto || []).forEach((u) => urls.push(u.icon));
    });
    return urls;
  }

  // Recipe component inside a card: hover shows the item's recipe tree; antiques also jump to their card.
  function renderCompNode(item) {
    const label = primaryName(item);
    const qtyTag = item.qty > 1 ? `<span class="qty-badge">×${item.qty}</span>` : '';
    const cls = item.isAntique ? 'recipe-icon-wrap is-ant' : 'recipe-icon-wrap';
    const jump = item.isAntique ? ` data-jump-antique="${esc(item.id)}" role="link" tabindex="0"` : '';
    return `
      <div class="recipe-node${item.isAntique ? ' is-link' : ''}" data-pop-item="${esc(item.id)}"${jump}>
        <div class="${cls}">
          <img src="${esc(item.icon)}" alt="${esc(label)}" decoding="async">
          ${qtyTag}
        </div>
        <div class="recipe-node-name">${esc(label)}</div>
        <div class="gold-tag"><span class="gold-dot"></span>${fmtGold(item.cost)}</div>
      </div>`;
  }

  function renderRecipeFlow(rec) {
    const tr = t();
    const parts = [];
    rec.slots.forEach((slot) => {
      if (slot.type === 'item') {
        parts.push(renderCompNode(slot.item));
      } else {
        const optsHtml = slot.options
          .map((opt) => renderCompNode(opt))
          .join('<span class="choice-slash">/</span>');
        parts.push(`
          <div class="choice-group">
            <div class="choice-label">${esc(tr.choicePickOne)}</div>
            <div class="choice-row">${optsHtml}</div>
          </div>`);
      }
    });

    if (rec.recipeCost > 0) {
      parts.push(`
        <div class="recipe-node">
          <div class="recipe-icon-wrap is-scroll">
            <img src="${esc(rec.recipeIcon)}" alt="${esc(tr.scroll)}" decoding="async">
          </div>
          <div class="recipe-node-name">${esc(tr.scroll)}</div>
          <div class="gold-tag"><span class="gold-dot"></span>${fmtGold(rec.recipeCost)}</div>
        </div>`);
    }

    const chain = parts.join('<span class="op-sym">+</span>');
    return `
      <div class="recipe-flow">
        ${chain}
        <div class="recipe-result-group">
          <span class="op-sym">=</span>
          <div class="recipe-total-box">
            <span class="recipe-total-label">${esc(tr.total)}</span>
            <span class="recipe-total-val"><span class="gold-dot"></span>${fmtGold(rec.totalCost)}</span>
          </div>
        </div>
      </div>`;
  }

  function applyStaticChromeLanguage() {
    const tr = t();
    document.documentElement.lang = tr.htmlLang;
    document.title = tr.docTitle;
    el('brand-title').textContent = tr.brandTitle;
    el('patch-pill').textContent = tr.patchBadge;
    el('hero-roster').setAttribute('aria-label', tr.rosterAria);
    const ft = el('site-footer');
    if (ft) {
      ft.innerHTML = `
        <div class="footer-sources">
          <strong>${esc(tr.footerSourceTitle)}</strong>
          <a href="https://github.com/SteamDatabase/GameTracking-Dota2" target="_blank" rel="noopener noreferrer">${esc(tr.footerSrcSteamDb)}</a>
          <span>·</span>
          <a href="https://www.dota2.com/" target="_blank" rel="noopener noreferrer">${esc(tr.footerSrcDotaApi)}</a>
          <span>·</span>
          <a href="https://store.steampowered.com/app/570/Dota_2/" target="_blank" rel="noopener noreferrer">${esc(tr.footerSrcSteamCdn)}</a>
          <span>·</span>
          <a href="https://dota2-event-guide.momen.vip/" target="_blank" rel="noopener noreferrer">${esc(tr.footerSrcMomen)}</a>
        </div>
        <div class="footer-disclaimer">${esc(tr.footerDisclaimer)}</div>`;
    }
    document.querySelectorAll('[data-lang]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lang === state.lang);
    });
  }

  function buildHeroRosterOnce() {
    const roster = el('hero-roster');
    const frag = document.createDocumentFragment();

    state.data.heroes.forEach((h) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'hero-tile';
      btn.dataset.heroId = h.id;
      btn.dataset.search = `${h.name} ${h.nameEn}`.toLowerCase();
      btn.innerHTML = `
        <div class="hero-tile-img">
          <img src="${esc(h.portrait)}" alt="${esc(h.name)}" decoding="async">
        </div>
        <div class="hero-tile-meta">
          <span class="hero-tile-name"></span>
          <span class="hero-tile-counts">${h.antiqueCount}/${h.souvenirCount}</span>
        </div>`;
      const nameEl = btn.querySelector('.hero-tile-name');
      const imgEl = btn.querySelector('img');
      dom.heroTiles.set(h.id, { btn, nameEl, imgEl, hero: h });
      frag.appendChild(btn);
    });

    roster.replaceChildren(frag);
  }

  function updateHeroRosterState() {
    const tr = t();
    dom.heroTiles.forEach(({ btn, nameEl, imgEl, hero }, hid) => {
      const label = primaryName(hero);
      if (nameEl.textContent !== label) nameEl.textContent = label;
      imgEl.alt = label;
      btn.title = tr.heroTitleFmt(hero);
      btn.classList.toggle('active', hid === state.selectedHeroId);
    });
  }

  function revealActiveHero() {
    const roster = el('hero-roster');
    const tile = dom.heroTiles.get(state.selectedHeroId);
    if (!roster || !tile || roster.scrollWidth <= roster.clientWidth) return;
    const r = roster.getBoundingClientRect();
    const b = tile.btn.getBoundingClientRect();
    if (b.left >= r.left && b.right <= r.right) return;
    roster.scrollTo({ left: roster.scrollLeft + (b.left - r.left) - (r.width - b.width) / 2, behavior: 'smooth' });
  }

  function buildStageBarOnce() {
    if (dom.stageBuilt) return;
    const bar = el('stage-bar');
    bar.innerHTML = `
      <div class="stage-hero">
        <div class="stage-portrait"><img id="stage-hero-img" alt="" decoding="async"></div>
        <div class="stage-hero-text">
          <div class="stage-hero-name" id="stage-hero-name"></div>
          <div class="stage-hero-en" id="stage-hero-alt"></div>
        </div>
      </div>
      <div class="stage-controls">
        <div class="mini-chips is-hidden" id="sv-chip-group">
          <button type="button" class="mini-chip sv-chip-all" data-sv-filter="all"><span data-chip-label></span> <span data-chip-count>0</span></button>
          <button type="button" class="mini-chip sv-chip-specific" data-sv-filter="specific"><span class="sv-chip-ico">${SV_KIND_SVGS.specific}</span><span data-chip-label></span> <span data-chip-count>0</span></button>
          <button type="button" class="mini-chip sv-chip-hybrid" data-sv-filter="hybrid"><span class="sv-chip-ico">${SV_KIND_SVGS.hybrid}</span><span data-chip-label></span> <span data-chip-count>0</span></button>
          <button type="button" class="mini-chip sv-chip-flex" data-sv-filter="flex"><span class="sv-chip-ico">${SV_KIND_SVGS.flex}</span><span data-chip-label></span> <span data-chip-count>0</span></button>
        </div>
        <div class="rarity-legend is-hidden" id="aug-legend">
          <span class="rarity-dot-pill t0" data-r-idx="0"></span>
          <span class="rarity-dot-pill t1" data-r-idx="1"></span>
          <span class="rarity-dot-pill t2" data-r-idx="2"></span>
          <span class="rarity-dot-pill t3" data-r-idx="3"></span>
        </div>
        <button type="button" class="back-top-btn" id="back-top-btn" data-back-heroes="1"></button>
      </div>`;

    dom.stagePortrait = el('stage-hero-img');
    dom.stageName = el('stage-hero-name');
    dom.stageAlt = el('stage-hero-alt');
    dom.tabAntBtn = el('tab-ant-btn');
    dom.tabAntLabel = el('tab-ant-label');
    dom.tabAntCount = el('tab-ant-count');
    dom.tabSvBtn = el('tab-sv-btn');
    dom.tabSvLabel = el('tab-sv-label');
    dom.tabSvCount = el('tab-sv-count');
    dom.tabAugBtn = el('tab-aug-btn');
    dom.tabAugLabel = el('tab-aug-label');
    dom.tabAugCount = el('tab-aug-count');
    dom.tabSimBtn = el('tab-sim-btn');
    dom.tabSimLabel = el('tab-sim-label');
    dom.augLegend = el('aug-legend');
    dom.svChipGroup = el('sv-chip-group');
    dom.backTopBtn = el('back-top-btn');

    dom.svChipGroup.querySelectorAll('[data-sv-filter]').forEach((btn) => {
      dom.svChips.set(btn.dataset.svFilter, {
        btn,
        labelEl: btn.querySelector('[data-chip-label]'),
        countEl: btn.querySelector('[data-chip-count]'),
      });
    });
    dom.stageBuilt = true;
  }

  // ---------------------------------------------------------------------------
  // Recipe popover: hovering a recipe component shows its own recipe and what it builds into.
  // Icons inside the popover are static (no nested hover); Antique icons there jump to their card.
  // ---------------------------------------------------------------------------
  const pop = { el: null, anchor: null, showTimer: 0, hideTimer: 0 };

  function antiqueById(id) {
    if (!state.antById) state.antById = new Map(state.data.antiques.map((a) => [a.id, a]));
    return state.antById.get(id);
  }

  function popItemNode(id, qty) {
    const a = antiqueById(id);
    const it = a || (state.data.items || {})[id];
    if (!it) return '';
    const label = primaryName(it);
    const unit = a ? a.cost : it.cost;
    const onPage = a && document.getElementById(`ant-${id}`);
    const attrs = onPage ? ` data-jump-antique="${esc(id)}" role="link" tabindex="0"` : '';
    return `
      <div class="pop-node${a ? ' is-ant' : ''}${onPage ? ' is-link' : ''}"${attrs}>
        <div class="pop-icon"><img src="${esc(it.icon)}" alt="" decoding="async">${qty > 1 ? `<span class="qty-badge">×${qty}</span>` : ''}</div>
        <div class="pop-node-name">${esc(label)}</div>
        <div class="gold-tag"><span class="gold-dot"></span>${fmtGold(unit * (qty || 1))}</div>
      </div>`;
  }

  // "Builds into" entry: a full-width row; linked Antiques read as menu items.
  function popRow(id) {
    const a = antiqueById(id);
    const it = a || (state.data.items || {})[id];
    if (!it) return '';
    const onPage = a && document.getElementById(`ant-${id}`);
    const tag = onPage ? 'button' : 'div';
    const attrs = onPage ? ` type="button" data-jump-antique="${esc(id)}"` : '';
    return `
      <${tag} class="pop-row${a ? ' is-ant' : ''}${onPage ? ' is-link' : ''}"${attrs}>
        <span class="pop-row-icon"><img src="${esc(it.icon)}" alt="" decoding="async"></span>
        <span class="pop-row-name">${esc(primaryName(it))}</span>
        <span class="gold-tag"><span class="gold-dot"></span>${fmtGold(it.cost)}</span>
        <span class="pop-row-go" aria-hidden="true">${onPage ? UI_SVGS.chevron : ''}</span>
      </${tag}>`;
  }

  function popScrollNode(cost) {
    const tr = t();
    const icon = state.data.antiques[0].recipe.recipeIcon;
    return `
      <div class="pop-node">
        <div class="pop-icon is-scroll"><img src="${esc(icon)}" alt="" decoding="async"></div>
        <div class="pop-node-name">${esc(tr.scroll)}</div>
        <div class="gold-tag"><span class="gold-dot"></span>${fmtGold(cost)}</div>
      </div>`;
  }

  function buildPopHtml(id) {
    const tr = t();
    const a = antiqueById(id);
    const it = a || (state.data.items || {})[id];
    if (!it) return '';
    const plus = '<span class="pop-op">+</span>';

    let recipeHtml = '';
    if (a) {
      const parts = a.recipe.slots.map((sl) => (sl.type === 'item'
        ? popItemNode(sl.item.id, sl.item.qty)
        : `<div class="pop-choice"><div class="choice-label">${esc(tr.choicePickOne)}</div><div class="pop-choice-row">${sl.options
            .map((o) => popItemNode(o.id, o.qty))
            .join('<span class="pop-op">/</span>')}</div></div>`));
      if (a.recipe.recipeCost > 0) parts.push(popScrollNode(a.recipe.recipeCost));
      recipeHtml = `<div class="pop-flow">${parts.join(plus)}</div>`;
    } else if (it.recipe) {
      const parts = it.recipe.parts.map((pt) => popItemNode(pt.id, pt.qty));
      if (it.recipe.recipeCost > 0) parts.push(popScrollNode(it.recipe.recipeCost));
      recipeHtml = `<div class="pop-flow">${parts.join(plus)}</div>`;
    } else {
      recipeHtml = `<div class="pop-empty">${esc(tr.popBasic)}</div>`;
    }

    const targets = [];
    if (a) {
      (a.upgradesInto || []).forEach((u) => targets.push(u.id));
    } else {
      state.data.antiques.forEach((x) => {
        const uses = x.recipe.slots.some((sl) => (sl.type === 'item' ? [sl.item] : sl.options).some((o) => o.id === id));
        if (uses) targets.push(x.id);
      });
      (it.upgrades || []).forEach((u) => targets.push(u));
    }
    const buildsHtml = targets.length
      ? `<div class="pop-list">${targets.map((u) => popRow(u)).join('')}</div>`
      : `<div class="pop-empty">${esc(tr.popNoUpgrade)}</div>`;

    return `
      <div class="pop-head">
        <div class="pop-head-icon${a ? ' is-ant' : ''}"><img src="${esc(it.icon)}" alt="" decoding="async"></div>
        <div class="pop-head-text">
          <div class="pop-title">${esc(primaryName(it))}</div>
          <div class="gold-tag"><span class="gold-dot"></span>${fmtGold(it.cost)}</div>
        </div>
      </div>
      <div class="pop-section">
        <div class="pop-label">${esc(tr.popRecipe)}</div>
        ${recipeHtml}
      </div>
      <div class="pop-section">
        <div class="pop-label">${esc(tr.popBuildsInto)}</div>
        ${buildsHtml}
      </div>`;
  }

  function positionPop(anchor) {
    const box = (anchor.querySelector('.recipe-icon-wrap') || anchor).getBoundingClientRect();
    const p = pop.el;
    const w = p.offsetWidth;
    const h = p.offsetHeight;
    const gap = 8;
    let top = box.bottom + gap;
    let placement = 'below';
    if (top + h > window.innerHeight - gap && box.top - gap - h >= gap) {
      top = box.top - gap - h;
      placement = 'above';
    }
    top = Math.max(gap, Math.min(top, window.innerHeight - h - gap));
    const left = Math.max(gap, Math.min(box.left + box.width / 2 - w / 2, window.innerWidth - w - gap));
    p.style.left = `${Math.round(left)}px`;
    p.style.top = `${Math.round(top)}px`;
    p.dataset.placement = placement;
  }

  function showPop(anchor) {
    const html = buildPopHtml(anchor.dataset.popItem);
    if (!html) return;
    if (!pop.el) {
      pop.el = document.createElement('div');
      pop.el.id = 'item-pop';
      pop.el.className = 'item-pop';
      pop.el.setAttribute('role', 'tooltip');
      document.body.appendChild(pop.el);
    }
    pop.anchor = anchor;
    pop.el.innerHTML = html;
    pop.el.classList.add('is-open');
    positionPop(anchor);
  }

  function hidePop() {
    clearTimeout(pop.showTimer);
    clearTimeout(pop.hideTimer);
    pop.anchor = null;
    if (pop.el) pop.el.classList.remove('is-open');
  }

  function jumpToAntique(id) {
    const card = document.getElementById(`ant-${id}`);
    if (!card || !el('stage-content').contains(card)) return;
    hidePop();
    const bar = el('stage-bar');
    const offset = stickyMetrics.stageTop + (bar ? bar.offsetHeight : 0) + 12;
    window.scrollTo({ top: card.getBoundingClientRect().top + window.scrollY - offset, behavior: 'smooth' });
    card.classList.remove('is-flash');
    void card.offsetWidth;
    card.classList.add('is-flash');
    clearTimeout(card._flashTimer);
    card._flashTimer = setTimeout(() => card.classList.remove('is-flash'), 1600);
  }

  function bindPopEvents() {
    const isInPop = (node) => pop.el && pop.el.contains(node);
    document.addEventListener('pointerover', (ev) => {
      const anchor = ev.target.closest('[data-pop-item]');
      if (anchor && !isInPop(anchor)) {
        clearTimeout(pop.hideTimer);
        if (pop.anchor === anchor) return;
        clearTimeout(pop.showTimer);
        if (ev.pointerType === 'touch') showPop(anchor);
        else pop.showTimer = setTimeout(() => showPop(anchor), 90);
      } else if (isInPop(ev.target)) {
        clearTimeout(pop.hideTimer);
      }
    });
    document.addEventListener('pointerout', (ev) => {
      // Touch fires pointerout on lift; touch popovers close on an outside tap instead.
      if (ev.pointerType === 'touch') return;
      const from = ev.target.closest('[data-pop-item]') || (isInPop(ev.target) ? pop.el : null);
      if (!from) return;
      const to = ev.relatedTarget;
      if (to && (from.contains(to) || isInPop(to) || (pop.anchor && pop.anchor.contains(to)))) return;
      clearTimeout(pop.showTimer);
      pop.hideTimer = setTimeout(hidePop, 140);
    });
    document.addEventListener('pointerdown', (ev) => {
      if (!pop.anchor) return;
      if (isInPop(ev.target) || ev.target.closest('[data-pop-item]')) return;
      hidePop();
    });
    document.addEventListener('focusin', (ev) => {
      const anchor = ev.target.closest && ev.target.closest('[data-pop-item]');
      if (anchor && !isInPop(anchor)) showPop(anchor);
    });
    document.addEventListener('focusout', (ev) => {
      if (ev.target.closest && ev.target.closest('[data-pop-item]') && !isInPop(ev.relatedTarget)) hidePop();
    });
    document.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape') { hidePop(); return; }
      if (ev.key !== 'Enter' && ev.key !== ' ') return;
      const j = ev.target.closest && ev.target.closest('[data-jump-antique][role="link"]');
      if (j) { ev.preventDefault(); jumpToAntique(j.dataset.jumpAntique); }
    });
    window.addEventListener('scroll', () => { if (pop.anchor) hidePop(); }, { passive: true });
    window.addEventListener('resize', () => { if (pop.anchor) hidePop(); });
  }

  // All Antiques shown for a hero: its final Antiques plus every precursor Antique their recipes use, by cost.
  function heroAntiques(hero) {
    const byId = new Map(state.data.antiques.map((x) => [x.id, x]));
    const out = new Map();
    state.data.antiques
      .filter((a) => a.tier === 'final' && a.heroes.includes(hero.name))
      .forEach((a) => {
        out.set(a.id, a);
        a.recipe.slots.forEach((sl) => {
          (sl.type === 'item' ? [sl.item] : sl.options).forEach((it) => {
            if (it.isAntique && byId.has(it.id)) out.set(it.id, byId.get(it.id));
          });
        });
      });
    return [...out.values()].sort((x, y) => y.cost - x.cost);
  }

  function getOrBuildPanel(hero, subtab) {
    const key = `${state.lang}:${hero.id}:${subtab}`;
    if (dom.panelCache.has(key)) return dom.panelCache.get(key);

    const tr = t();
    const root = document.createElement('div');
    const cards = [];
    const emptyEl = document.createElement('div');
    emptyEl.className = 'empty-box is-hidden';

    if (subtab === 'antiques') {
      root.className = 'antiques-list';
      emptyEl.textContent = tr.emptyAntiques;
      const list = heroAntiques(hero);
      const onPage = new Set(list.map((x) => x.id));
      list.forEach((a) => {
        const isPrecursor = a.tier !== 'final';
        const effectText = state.lang === 'en' ? a.effectEn : a.effect;
        const badge = isPrecursor
          ? `<span class="pill inter">${UI_SVGS.tier}${esc(tr.badgePrecursor)}</span>`
          : `<span class="pill ach">${UI_SVGS.trophy}${esc(tr.badgeAch)}</span>`;
        const buildsHtml = isPrecursor && (a.upgradesInto || []).length
          ? `<div class="ant-builds"><span class="ant-builds-label">${esc(tr.precursorBuilds)}</span>${a.upgradesInto
              .map((u) => (onPage.has(u.id)
                ? `<button type="button" class="ant-builds-chip" data-jump-antique="${esc(u.id)}"><img src="${esc(u.icon)}" alt="" decoding="async">${esc(primaryName(u))}</button>`
                : `<span class="ant-builds-chip is-static"><img src="${esc(u.icon)}" alt="" decoding="async">${esc(primaryName(u))}</span>`))
              .join('')}</div>`
          : '';
        const card = document.createElement('article');
        card.className = isPrecursor ? 'ant-card precursor' : 'ant-card final';
        card.id = `ant-${a.id}`;
        card.dataset.filterKey = 'all';
        card.innerHTML = `
          <div>
            <div class="ant-head">
              <div class="item-icon"><img src="${esc(a.icon)}" alt="${esc(primaryName(a))}" decoding="async"></div>
              <div>
                <div class="item-title">${esc(primaryName(a))}</div>
                <div class="tag-line">${badge}</div>
              </div>
            </div>
            ${buildsHtml}
          </div>
          <div>${renderRecipeFlow(a.recipe)}</div>
          <div class="effect-box">${formatEffect(effectText)}</div>`;
        cards.push(card);
        root.appendChild(card);
      });
      root.appendChild(emptyEl);
    } else if (subtab === 'augments') {
      root.className = 'augments-grid';
      emptyEl.style.gridColumn = '1 / -1';
      emptyEl.textContent = tr.emptyAugments;
      const skills = (state.data.skillAugments && state.data.skillAugments[hero.id]) || [];
      skills.forEach((sk) => {
        const card = document.createElement('article');
        card.className = 'skill-card';
        card.dataset.filterKey = 'all';

        const augRowsHtml = sk.augments
          .map((aug) => {
            const statRows = aug.stats
              .map((st) => {
                const lbl = state.lang === 'en' ? st.labelEn : st.label;
                const pills = st.tiers
                  .map((val, idx) => {
                    if (!val) return '';
                    const rName = tr.rarities[idx] || '';
                    return `<span class="tier-pill t${idx}" title="${esc(rName)}">${esc(val)}</span>`;
                  })
                  .join('');
                return `<div class="aug-stat-row"><span class="aug-stat-label">${esc(lbl)}</span><div class="tier-pills">${pills}</div></div>`;
              })
              .join('');
            return `<div class="aug-item">${statRows}</div>`;
          })
          .join('');

        card.innerHTML = `
          <div class="skill-head">
            <div class="skill-icon"><img src="${esc(sk.icon)}" alt="${esc(primaryName(sk))}" decoding="async"></div>
            <div class="skill-head-text">
              <div class="item-title">${esc(primaryName(sk))}</div>
            </div>
            <span class="skill-count-pill card-corner">${esc(tr.augCountFmt(sk.augments.length))}</span>
          </div>
          <div class="aug-list">${augRowsHtml}</div>`;
        cards.push(card);
        root.appendChild(card);
      });
      root.appendChild(emptyEl);
    } else {
      root.className = 'souvenirs-grid';
      emptyEl.style.gridColumn = '1 / -1';
      emptyEl.textContent = tr.emptySouvenirs;
      const heroSvs = state.data.souvenirs.filter((sv) => sv.heroes.includes(hero.name));
      heroSvs.forEach((sv) => {
        const art = document.createElement('article');
        art.className = `sv-card ${sv.kind}`;
        art.dataset.filterKey = sv.kind;

        // Show structured stat chips in ZH (in EN, Valve's official description embeds exact values inline)
        const vals = state.lang === 'zh' && (sv.values || []).length
          ? `<div class="stat-chips">${sv.values
              .map((v) => `<span class="stat-chip">${esc(v.label)} <strong>${esc(v.value)}</strong></span>`)
              .join('')}</div>`
          : '';
        const kindBadge = tr.svKindLabel[sv.kind] || sv.kindLabel;
        const effectText = state.lang === 'en' ? sv.effectEn : sv.effect;

        art.innerHTML = `
          <div class="sv-head">
            <div class="sv-icon"><img src="${esc(sv.icon)}" alt="${esc(primaryName(sv))}" decoding="async"></div>
            <div class="sv-head-text">
              <div class="sv-head-top">
                <div class="item-title">${esc(primaryName(sv))}</div>
                <span class="sv-type-ico ${sv.kind} card-corner" tabindex="0" role="note" aria-label="${esc(kindBadge)}">
                  ${SV_KIND_SVGS[sv.kind] || ''}
                  <span class="sv-type-tip" role="tooltip">${esc(kindBadge)}</span>
                </span>
              </div>
            </div>
          </div>
          ${vals}
          <div class="effect-box">${formatEffect(effectText)}</div>
          ${(sv.augments && sv.augments.length) ? `
            <div class="sv-aug-section">
              <div class="sv-aug-head">
                <span class="sv-aug-title">${UI_SVGS.sparkle}${esc(tr.svAugTitle)}</span>
                <span class="sv-aug-legend"><span class="t2">${esc(tr.rarities[2])}</span> / <span class="t3">${esc(tr.rarities[3])}</span></span>
              </div>
              ${sv.augments.map((aug) => `
                <div class="sv-aug-item">
                  ${aug.stats.map((st) => {
                    const lbl = state.lang === 'en' ? st.labelEn : st.label;
                    const pills = st.tiers.map((val, idx) => val ? `<span class="tier-pill t${idx}" title="${esc(tr.rarities[idx] || '')}">${esc(val)}</span>` : '').join('');
                    return `<div class="aug-stat-row"><span class="aug-stat-label">${esc(lbl)}</span><div class="tier-pills">${pills}</div></div>`;
                  }).join('')}
                </div>`).join('')}
            </div>` : ''}`;
        cards.push(art);
        root.appendChild(art);
      });
      root.appendChild(emptyEl);
    }

    const entry = { root, cards, emptyEl };
    dom.panelCache.set(key, entry);
    return entry;
  }

  function applyPanelFilter(entry) {
    const activeFilter = state.subtab === 'souvenirs' ? state.svFilter : 'all';
    let visible = 0;
    entry.cards.forEach((card) => {
      const show = activeFilter === 'all' || card.dataset.filterKey === activeFilter;
      card.classList.toggle('is-hidden', !show);
      if (show) visible += 1;
    });
    entry.emptyEl.classList.toggle('is-hidden', visible > 0);
  }

  function updateStageBar(hero) {
    buildStageBarOnce();
    const tr = t();

    if (dom.stagePortrait.getAttribute('src') !== hero.portrait) {
      dom.stagePortrait.setAttribute('src', hero.portrait);
      // Resolve against the page: url() inside a custom property resolves relative to the stylesheet.
      el('stage-bar').style.setProperty('--hero-art', `url("${new URL(hero.portrait, document.baseURI).href}")`);
    }
    dom.stagePortrait.alt = primaryName(hero);
    dom.stageName.textContent = primaryName(hero);
    dom.stageAlt.textContent = state.lang === 'en' ? hero.name : hero.nameEn;

    dom.tabAntLabel.textContent = tr.tabAntiques;
    dom.tabSvLabel.textContent = tr.tabSouvenirs;
    dom.tabAugLabel.textContent = tr.tabAugments;
    dom.tabSimLabel.textContent = tr.tabSimulator;
    dom.backTopBtn.textContent = tr.backHeroes;

    const heroAnts = heroAntiques(hero);
    const heroSvs = state.data.souvenirs.filter((sv) => sv.heroes.includes(hero.name));

    const svSpec = heroSvs.filter((s) => s.kind === 'specific').length;
    const svHyb = heroSvs.filter((s) => s.kind === 'hybrid').length;
    const svFlex = heroSvs.filter((s) => s.kind === 'flex').length;

    const heroSkills = (state.data.skillAugments && state.data.skillAugments[hero.id]) || [];
    const augTotal = heroSkills.reduce((acc, sk) => acc + sk.augments.length, 0);

    dom.tabAntCount.textContent = String(heroAnts.length);
    dom.tabSvCount.textContent = String(heroSvs.length);
    dom.tabAugCount.textContent = String(augTotal);
    dom.tabAntBtn.classList.toggle('active', state.subtab === 'antiques');
    dom.tabSvBtn.classList.toggle('active', state.subtab === 'souvenirs');
    dom.tabAugBtn.classList.toggle('active', state.subtab === 'augments');
    dom.tabSimBtn.classList.toggle('active', state.subtab === 'simulator');
    document.body.classList.toggle('sv-tab-active', state.subtab === 'souvenirs');

    dom.svChipGroup.classList.toggle('is-hidden', state.subtab !== 'souvenirs');
    dom.augLegend.classList.toggle('is-hidden', state.subtab !== 'augments');
    dom.augLegend.querySelectorAll('[data-r-idx]').forEach((pill) => {
      const idx = Number(pill.dataset.rIdx);
      pill.textContent = tr.rarities[idx] || '';
    });
    preloadUrls(heroSkills.map((sk) => sk.icon));

    const svLabels = { all: tr.all, specific: tr.svSpecific, hybrid: tr.svHybrid, flex: tr.svFlex };
    const svCounts = { all: heroSvs.length, specific: svSpec, hybrid: svHyb, flex: svFlex };
    dom.svChips.forEach(({ btn, labelEl, countEl }, k) => {
      labelEl.textContent = svLabels[k];
      countEl.textContent = String(svCounts[k] || 0);
      btn.classList.toggle('active', state.svFilter === k);
    });

    preloadUrls(heroSvs.map((sv) => sv.icon));
  }

  function renderStage() {
    hidePop();
    const hero = state.data.heroes.find((h) => h.id === state.selectedHeroId) || state.data.heroes[0];
    if (!hero) return;

    updateStageBar(hero);
    const host = el('stage-content');
    if (state.subtab === 'simulator') {
      if (!dom.simHost) {
        dom.simHost = document.createElement('div');
      }
      if (host.firstElementChild !== dom.simHost) {
        host.replaceChildren(dom.simHost);
      }
      if (window.MidwaySim) {
        window.MidwaySim.render(dom.simHost, { hero, data: state.data, lang: state.lang });
      }
      return;
    }
    const entry = getOrBuildPanel(hero, state.subtab);
    applyPanelFilter(entry);

    if (host.firstElementChild !== entry.root) {
      host.replaceChildren(entry.root);
    }
  }

  function readHash() {
    const h = window.location.hash || '';
    const m = /hero=([a-z0-9-]+)/i.exec(h);
    if (m && state.data.heroes.some((x) => x.id === m[1])) {
      state.selectedHeroId = m[1];
    }
    const tm = /tab=(antiques|souvenirs|augments|simulator)/i.exec(h);
    if (tm) state.subtab = tm[1].toLowerCase();
  }

  function setLang(nextLang) {
    if (nextLang !== 'zh' && nextLang !== 'en') return;
    if (nextLang === state.lang) return;
    state.lang = nextLang;
    try { window.localStorage.setItem('midway_lang', nextLang); } catch (_) {}
    applyStaticChromeLanguage();
    updateHeroRosterState();
    renderStage();
  }

  function bindEvents() {
    document.addEventListener('click', (ev) => {
      const jump = ev.target.closest('[data-jump-antique]');
      if (jump) {
        jumpToAntique(jump.dataset.jumpAntique);
        return;
      }
      const langBtn = ev.target.closest('[data-lang]');
      if (langBtn) {
        setLang(langBtn.dataset.lang);
        return;
      }
      const hBtn = ev.target.closest('[data-hero-id]');
      if (hBtn) {
        const nextId = hBtn.dataset.heroId;
        if (nextId === state.selectedHeroId) return;
        state.selectedHeroId = nextId;
        state.svFilter = 'all';
        history.replaceState(null, '', `#hero=${state.selectedHeroId}`);
        updateHeroRosterState();
        revealActiveHero();
        renderStage();
        return;
      }
      const backBtn = ev.target.closest('[data-back-heroes]');
      if (backBtn) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const tabBtn = ev.target.closest('[data-subtab]');
      if (tabBtn) {
        const nextTab = tabBtn.dataset.subtab;
        if (nextTab === state.subtab) return;
        state.subtab = nextTab;
        renderStage();
        const sentinel = el('stage-sentinel');
        if (sentinel && sentinel.getBoundingClientRect().top < stickyMetrics.stageTop) {
          sentinel.scrollIntoView({ behavior: 'instant', block: 'start' });
        }
        return;
      }
      const sf = ev.target.closest('[data-sv-filter]');
      if (sf) {
        const nextFilter = sf.dataset.svFilter;
        if (nextFilter === state.svFilter) return;
        state.svFilter = nextFilter;
        renderStage();
        return;
      }
    });


  }

  // Top bar and stage bar are both sticky; the stage bar pins right below the visible part of the top bar.
  const stickyMetrics = { stageTop: 0 };

  function measureStickyTopbar() {
    const topbar = document.querySelector('.topbar');
    const tabs = el('main-tabs');
    const brand = document.querySelector('.brand');
    if (!topbar || !tabs || !brand) return;
    // When tabs wrap below the brand row (phones), let the brand row scroll away and keep only the tabs.
    const wrapped = tabs.offsetTop >= brand.offsetTop + brand.offsetHeight;
    const hidden = wrapped ? Math.max(0, tabs.offsetTop - 8) : 0;
    stickyMetrics.stageTop = topbar.offsetHeight - hidden;
    const root = document.documentElement.style;
    root.setProperty('--topbar-top', `${-hidden}px`);
    root.setProperty('--stage-top', `${stickyMetrics.stageTop}px`);
  }

  function setupStickyObserver() {
    const topbar = document.querySelector('.topbar');
    const sentinel = el('stage-sentinel');
    const bar = el('stage-bar');
    if (!topbar || !sentinel || !bar) return;
    let queued = false;
    const update = () => {
      queued = false;
      topbar.classList.toggle('is-stuck', window.scrollY > 2);
      bar.classList.toggle('is-stuck', sentinel.getBoundingClientRect().top < stickyMetrics.stageTop);
    };
    const schedule = () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(update);
    };
    measureStickyTopbar();
    if ('ResizeObserver' in window) {
      new ResizeObserver(() => { measureStickyTopbar(); schedule(); }).observe(topbar);
    } else {
      window.addEventListener('resize', () => { measureStickyTopbar(); schedule(); });
    }
    window.addEventListener('scroll', schedule, { passive: true });
    update();
  }

  async function init() {
    applyStaticChromeLanguage();
    bindEvents();
    bindPopEvents();
    try {
      const res = await fetch(DATA_URL);
      state.data = await res.json();
      readHash();
      buildHeroRosterOnce();
      updateHeroRosterState();
      renderStage();
      setupStickyObserver();
      requestAnimationFrame(revealActiveHero);

      const warm = () => preloadUrls(collectAntiqueUrls(state.data.antiques));
      if ('requestIdleCallback' in window) window.requestIdleCallback(warm, { timeout: 1500 });
      else setTimeout(warm, 200);
    } catch (err) {
      el('stage-content').innerHTML = `<div class="empty-box">${esc(t().loadError + err.message)}</div>`;
    }
  }

  init();
})();
