(function () {
  'use strict';

  const DATA_URL = window.__CODEX_DATA_URL__;

  const I18N = {
    zh: {
      htmlLang: 'zh-CN',
      docTitle: '迷乱奇境速查 · 英雄古董、纪念品与技能强化',
      brandTitle: '迷乱奇境速查',
      patchBadge: '7.42a 版本',
      searchPlaceholder: '筛选英雄…',
      searchClearAria: '清除',
      rosterAria: '选择英雄',
      noHero: '没有匹配的英雄',
      loading: '正在加载英雄与物品图标…',
      loadError: '数据加载失败：',
      tabAntiques: '🏺 古董',
      tabSouvenirs: '🎭 纪念品',
      tabAugments: '✨ 技能强化',
      tabSimulator: '🧪 构筑模拟',
      rarities: ['普通', '罕见', '稀有', '传说'],
      augCountFmt: (n) => `${n} 条`,
      emptyAugments: '暂无技能强化词条',
      svAugTitle: '✨ 专属强化',
      footerSourceTitle: '公开数据来源：',
      footerSrcSteamDb: 'Valve 客户端解包追踪（SteamDB / Patch 7.42a）',
      footerSrcDotaApi: 'Dota 2 官网公开接口',
      footerSrcSteamCdn: 'Steam 公开静态图源',
      footerSrcMomen: '迷乱奇境中文社区图鉴',
      footerDisclaimer: '免责声明：本站为非营利社区参考工具，与 Valve Corporation 无关。Dota 2 及所有相关游戏图像、英雄与物品名称版权均归 Valve Corporation 所有。',
      all: '全部',
      antHasPrecursor: '↳ 含低级古董',
      antDirect: '⚡ 直接合成',
      precursorRel: '↳ 包含低级古董',
      sharedAlsoBuilds: (names) => `⚡ 亦可合成：${names}`,
      svSpecific: '⭐ 专属',
      svHybrid: '👥 共享',
      svFlex: '🌐 通用',
      svKindLabel: { specific: '专属', hybrid: '共享', flex: '通用' },
      backHeroes: '↑ 换英雄',
      badgeAch: '🏆 成就古董',
      badgeInter: '⬆ 进阶前置',
      choicePickOne: '三选一',
      scroll: '卷轴',
      total: '总价',
      emptyAntiques: '该分类下暂无古董',
      emptySouvenirs: '该分类下暂无纪念品',
      goldUnit: '金',
      unitPriceFmt: (name, qty, unit, total) => `${name} ×${qty}（单价 ${unit}，共 ${total} 金）`,
      itemPriceFmt: (name, cost) => `${name}（${cost} 金）`,
      scrollTitleFmt: (cost) => `卷轴（${cost} 金）`,
      totalTitleFmt: (cost) => `合成总价 ${cost} 金`,
      heroTitleFmt: (h) => `${h.name} · 古董 ${h.antiqueCount} / 纪念品 ${h.souvenirCount} / 技能强化 ${h.augmentCount}`,
    },
    en: {
      htmlLang: 'en',
      docTitle: 'DOTA 2 Midway of Madness · Antiques & Souvenirs',
      brandTitle: 'DOTA 2 Midway of Madness',
      patchBadge: 'Patch 7.42a',
      searchPlaceholder: 'Filter hero…',
      searchClearAria: 'Clear',
      rosterAria: 'Select hero',
      noHero: 'No matching heroes',
      loading: 'Loading hero portraits and item icons…',
      loadError: 'Failed to load data: ',
      tabAntiques: '🏺 Antiques',
      tabSouvenirs: '🎭 Souvenirs',
      tabAugments: '✨ Augments',
      tabSimulator: '🧪 Build Sim',
      rarities: ['Common', 'Uncommon', 'Rare', 'Legendary'],
      augCountFmt: (n) => `${n}`,
      emptyAugments: 'No skill augments found',
      svAugTitle: '✨ Souvenir Augments',
      footerSourceTitle: 'Public Data Sources:',
      footerSrcSteamDb: 'Valve Client Tracking (SteamDB / Patch 7.42a)',
      footerSrcDotaApi: 'Official Dota 2 Datafeed',
      footerSrcSteamCdn: 'Steam Static Image CDN',
      footerSrcMomen: 'Midway Community Guide',
      footerDisclaimer: 'Disclaimer: Unofficial non-commercial fan reference tool, not affiliated with Valve Corporation. Dota 2 and all related imagery and names are copyright Valve Corporation.',
      all: 'All',
      antHasPrecursor: '↳ With Precursor',
      antDirect: '⚡ Direct Craft',
      precursorRel: '↳ Precursor Antique',
      sharedAlsoBuilds: (names) => `⚡ Also builds: ${names}`,
      svSpecific: '⭐ Hero',
      svHybrid: '👥 Shared',
      svFlex: '🌐 Flex',
      svKindLabel: { specific: 'Hero', hybrid: 'Shared', flex: 'Flex' },
      backHeroes: '↑ Heroes',
      badgeAch: '🏆 Achievement',
      badgeInter: '⬆ Precursor',
      choicePickOne: 'Pick 1',
      scroll: 'Recipe',
      total: 'Total',
      emptyAntiques: 'No Antiques in this filter',
      emptySouvenirs: 'No Souvenirs in this filter',
      goldUnit: 'g',
      unitPriceFmt: (name, qty, unit, total) => `${name} ×${qty} (${unit}g each, ${total}g total)`,
      itemPriceFmt: (name, cost) => `${name} (${cost}g)`,
      scrollTitleFmt: (cost) => `Recipe (${cost}g)`,
      totalTitleFmt: (cost) => `Total Cost: ${cost}g`,
      heroTitleFmt: (h) => `${h.nameEn} · ${h.antiqueCount} Antiques / ${h.souvenirCount} Souvenirs / ${h.augmentCount} Augments`,
    },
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
    heroQuery: '',
    selectedHeroId: 'legion-commander',
    subtab: 'antiques',
    antFilter: 'all',
    svFilter: 'all',
  };

  const dom = {
    heroTiles: new Map(),   // heroId -> { btn, nameEl, imgEl, hero }
    heroEmpty: null,
    stageBuilt: false,
    stagePortrait: null,
    stageName: null,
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
    antChipGroup: null,
    simHost: null,
    augLegend: null,
    svChipGroup: null,
    antChips: new Map(),    // filterKey -> { btn, labelEl, countEl }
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

  function formatEffect(text) {
    const safe = esc(text || '');
    return state.lang === 'zh'
      ? safe.replace(/(【[^】]+】)/g, '<span class="effect-tag">$1</span>')
      : safe.replace(/(\[[^\]]+\])/g, '<span class="effect-tag">$1</span>');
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

  function renderCompNode(item) {
    const tr = t();
    const label = primaryName(item);
    const qtyTag = item.qty > 1 ? `<span class="qty-badge">×${item.qty}</span>` : '';
    const cls = item.isAntique ? 'recipe-icon-wrap is-ant' : 'recipe-icon-wrap';
    const title = item.qty > 1
      ? tr.unitPriceFmt(label, item.qty, fmtGold(item.unitCost), fmtGold(item.cost))
      : tr.itemPriceFmt(label, fmtGold(item.cost));
    return `
      <div class="recipe-node" title="${esc(title)}">
        <div class="${cls}">
          <img src="${esc(item.icon)}" alt="${esc(label)}" decoding="async">
          ${item.isAntique ? '<span class="precursor-dot">↓</span>' : ''}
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
        <div class="recipe-node" title="${esc(tr.scrollTitleFmt(fmtGold(rec.recipeCost)))}">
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
          <div class="recipe-total-box" title="${esc(tr.totalTitleFmt(fmtGold(rec.totalCost)))}">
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
    el('hero-search-input').placeholder = tr.searchPlaceholder;
    el('hero-search-clear').setAttribute('aria-label', tr.searchClearAria);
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

    const empty = document.createElement('div');
    empty.className = 'empty-box is-hidden';
    empty.style.gridColumn = '1 / -1';
    empty.style.margin = '0';
    dom.heroEmpty = empty;
    frag.appendChild(empty);

    roster.replaceChildren(frag);
  }

  function updateHeroRosterState() {
    const tr = t();
    const q = state.heroQuery.trim().toLowerCase();
    el('hero-search-clear').classList.toggle('show', Boolean(state.heroQuery));

    let visibleCount = 0;
    dom.heroTiles.forEach(({ btn, nameEl, imgEl, hero }, hid) => {
      const label = primaryName(hero);
      if (nameEl.textContent !== label) nameEl.textContent = label;
      imgEl.alt = label;
      btn.title = tr.heroTitleFmt(hero);

      const matches = !q || btn.dataset.search.includes(q);
      btn.classList.toggle('is-hidden', !matches);
      btn.classList.toggle('active', hid === state.selectedHeroId);
      if (matches) visibleCount += 1;
    });
    if (dom.heroEmpty) {
      dom.heroEmpty.textContent = tr.noHero;
      dom.heroEmpty.classList.toggle('is-hidden', visibleCount > 0);
    }
  }

  function buildStageBarOnce() {
    if (dom.stageBuilt) return;
    const bar = el('stage-bar');
    bar.innerHTML = `
      <div class="stage-hero">
        <div class="stage-portrait"><img id="stage-hero-img" alt="" decoding="async"></div>
        <div>
          <div class="stage-hero-name" id="stage-hero-name"></div>
        </div>
      </div>
      <div class="stage-controls">
        <div class="subtab-group" role="tablist">
          <button type="button" class="subtab-btn" data-subtab="antiques" id="tab-ant-btn">
            <span id="tab-ant-label"></span> <span class="subtab-num" id="tab-ant-count">0</span>
          </button>
          <button type="button" class="subtab-btn" data-subtab="souvenirs" id="tab-sv-btn">
            <span id="tab-sv-label"></span> <span class="subtab-num" id="tab-sv-count">0</span>
          </button>
          <button type="button" class="subtab-btn" data-subtab="augments" id="tab-aug-btn">
            <span id="tab-aug-label"></span> <span class="subtab-num" id="tab-aug-count">0</span>
          </button>
          <button type="button" class="subtab-btn" data-subtab="simulator" id="tab-sim-btn">
            <span id="tab-sim-label"></span>
          </button>
        </div>
        <div class="mini-chips" id="ant-chip-group">
          <button type="button" class="mini-chip" data-ant-filter="all"><span data-chip-label></span> <span data-chip-count>0</span></button>
          <button type="button" class="mini-chip" data-ant-filter="nested"><span data-chip-label></span> <span data-chip-count>0</span></button>
          <button type="button" class="mini-chip" data-ant-filter="direct"><span data-chip-label></span> <span data-chip-count>0</span></button>
        </div>
        <div class="mini-chips is-hidden" id="sv-chip-group">
          <button type="button" class="mini-chip" data-sv-filter="all"><span data-chip-label></span> <span data-chip-count>0</span></button>
          <button type="button" class="mini-chip" data-sv-filter="specific"><span data-chip-label></span> <span data-chip-count>0</span></button>
          <button type="button" class="mini-chip" data-sv-filter="hybrid"><span data-chip-label></span> <span data-chip-count>0</span></button>
          <button type="button" class="mini-chip" data-sv-filter="flex"><span data-chip-label></span> <span data-chip-count>0</span></button>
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
    dom.antChipGroup = el('ant-chip-group');
    dom.augLegend = el('aug-legend');
    dom.svChipGroup = el('sv-chip-group');
    dom.backTopBtn = el('back-top-btn');

    dom.antChipGroup.querySelectorAll('[data-ant-filter]').forEach((btn) => {
      dom.antChips.set(btn.dataset.antFilter, {
        btn,
        labelEl: btn.querySelector('[data-chip-label]'),
        countEl: btn.querySelector('[data-chip-count]'),
      });
    });
    dom.svChipGroup.querySelectorAll('[data-sv-filter]').forEach((btn) => {
      dom.svChips.set(btn.dataset.svFilter, {
        btn,
        labelEl: btn.querySelector('[data-chip-label]'),
        countEl: btn.querySelector('[data-chip-count]'),
      });
    });
    dom.stageBuilt = true;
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
      const byId = new Map(state.data.antiques.map((x) => [x.id, x]));
      const heroFinals = state.data.antiques.filter((a) => a.tier === 'final' && a.heroes.includes(hero.name));

      heroFinals.forEach((a) => {
        // Find any low-tier precursor antiques referenced in this antique's recipe
        const precursorIds = [];
        a.recipe.slots.forEach((sl) => {
          if (sl.type === 'item' && sl.item.isAntique && byId.has(sl.item.id)) {
            precursorIds.push(sl.item.id);
          } else if (sl.type === 'choice') {
            sl.options.forEach((opt) => {
              if (opt.isAntique && byId.has(opt.id)) precursorIds.push(opt.id);
            });
          }
        });
        const precursors = precursorIds.map((pid) => byId.get(pid));
        const hasChildren = precursors.length > 0;

        const group = document.createElement('div');
        group.className = hasChildren ? 'ant-group has-children' : 'ant-group';
        group.dataset.filterKey = hasChildren ? 'nested' : 'direct';

        const effectText = state.lang === 'en' ? a.effectEn : a.effect;
        const childrenHtml = hasChildren
          ? `<div class="ant-children">${precursors
              .map((child) => {
                const cEffect = state.lang === 'en' ? child.effectEn : child.effect;
                const otherTargets = (child.upgradesInto || []).filter((u) => u.id !== a.id);
                const sharedHtml = otherTargets.length
                  ? `<div class="shared-precursor-note">${esc(tr.sharedAlsoBuilds(otherTargets.map((u) => primaryName(u)).join(' / ')))}</div>`
                  : '';
                return `
                  <div class="ant-child-wrap">
                    <article class="ant-child-card">
                      <div>
                        <div class="child-rel-tag">${esc(tr.precursorRel)}</div>
                        <div class="ant-head">
                          <div class="item-icon"><img src="${esc(child.icon)}" alt="${esc(primaryName(child))}" decoding="async"></div>
                          <div>
                            <div class="item-title">${esc(primaryName(child))}</div>
                          </div>
                        </div>
                        ${sharedHtml}
                      </div>
                      <div>${renderRecipeFlow(child.recipe)}</div>
                      <div class="effect-box">${formatEffect(cEffect)}</div>
                    </article>
                  </div>`;
              })
              .join('')}</div>`
          : '';

        group.innerHTML = `
          <article class="ant-card final">
            <div>
              <div class="ant-head">
                <div class="item-icon"><img src="${esc(a.icon)}" alt="${esc(primaryName(a))}" decoding="async"></div>
                <div>
                  <div class="item-title">${esc(primaryName(a))}</div>
                  <div class="tag-line"><span class="pill ach">${esc(tr.badgeAch)}</span></div>
                </div>
              </div>
            </div>
            <div>${renderRecipeFlow(a.recipe)}</div>
            <div class="effect-box">${formatEffect(effectText)}</div>
          </article>
          ${childrenHtml}`;

        cards.push(group);
        root.appendChild(group);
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
            <span class="skill-count-pill">${esc(tr.augCountFmt(sk.augments.length))}</span>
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
                <span class="pill ${sv.kind}">${esc(kindBadge)}</span>
              </div>
            </div>
          </div>
          ${vals}
          <div class="effect-box">${formatEffect(effectText)}</div>
          ${(sv.augments && sv.augments.length) ? `
            <div class="sv-aug-section">
              <div class="sv-aug-head">
                <span>${esc(tr.svAugTitle)}</span>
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
    const activeFilter = state.subtab === 'antiques' ? state.antFilter : (state.subtab === 'souvenirs' ? state.svFilter : 'all');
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
    }
    dom.stagePortrait.alt = primaryName(hero);
    dom.stageName.textContent = primaryName(hero);

    dom.tabAntLabel.textContent = tr.tabAntiques;
    dom.tabSvLabel.textContent = tr.tabSouvenirs;
    dom.tabAugLabel.textContent = tr.tabAugments;
    dom.tabSimLabel.textContent = tr.tabSimulator;
    dom.backTopBtn.textContent = tr.backHeroes;

    const heroFinals = state.data.antiques.filter((a) => a.tier === 'final' && a.heroes.includes(hero.name));
    const heroSvs = state.data.souvenirs.filter((sv) => sv.heroes.includes(hero.name));

    const hasPrecursor = (a) => a.recipe.slots.some((sl) =>
      (sl.type === 'item' && sl.item.isAntique) ||
      (sl.type === 'choice' && sl.options.some((opt) => opt.isAntique))
    );
    const antNested = heroFinals.filter(hasPrecursor).length;
    const antDirect = heroFinals.length - antNested;
    const svSpec = heroSvs.filter((s) => s.kind === 'specific').length;
    const svHyb = heroSvs.filter((s) => s.kind === 'hybrid').length;
    const svFlex = heroSvs.filter((s) => s.kind === 'flex').length;

    const heroSkills = (state.data.skillAugments && state.data.skillAugments[hero.id]) || [];
    const augTotal = heroSkills.reduce((acc, sk) => acc + sk.augments.length, 0);

    dom.tabAntCount.textContent = String(heroFinals.length);
    dom.tabSvCount.textContent = String(heroSvs.length);
    dom.tabAugCount.textContent = String(augTotal);
    dom.tabAntBtn.classList.toggle('active', state.subtab === 'antiques');
    dom.tabSvBtn.classList.toggle('active', state.subtab === 'souvenirs');
    dom.tabAugBtn.classList.toggle('active', state.subtab === 'augments');
    dom.tabSimBtn.classList.toggle('active', state.subtab === 'simulator');
    document.body.classList.toggle('sv-tab-active', state.subtab === 'souvenirs');

    dom.antChipGroup.classList.toggle('is-hidden', state.subtab !== 'antiques');
    dom.svChipGroup.classList.toggle('is-hidden', state.subtab !== 'souvenirs');
    dom.augLegend.classList.toggle('is-hidden', state.subtab !== 'augments');
    dom.augLegend.querySelectorAll('[data-r-idx]').forEach((pill) => {
      const idx = Number(pill.dataset.rIdx);
      pill.textContent = tr.rarities[idx] || '';
    });
    preloadUrls(heroSkills.map((sk) => sk.icon));

    const antLabels = { all: tr.all, nested: tr.antHasPrecursor, direct: tr.antDirect };
    const antCounts = { all: heroFinals.length, nested: antNested, direct: antDirect };
    dom.antChips.forEach(({ btn, labelEl, countEl }, k) => {
      labelEl.textContent = antLabels[k];
      countEl.textContent = String(antCounts[k] || 0);
      btn.classList.toggle('active', state.antFilter === k);
    });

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
        state.antFilter = 'all';
        state.svFilter = 'all';
        history.replaceState(null, '', `#hero=${state.selectedHeroId}`);
        updateHeroRosterState();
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
        if (sentinel && sentinel.getBoundingClientRect().top < 0) {
          sentinel.scrollIntoView({ behavior: 'instant', block: 'start' });
        }
        return;
      }
      const af = ev.target.closest('[data-ant-filter]');
      if (af) {
        const nextFilter = af.dataset.antFilter;
        if (nextFilter === state.antFilter) return;
        state.antFilter = nextFilter;
        renderStage();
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

    el('hero-search-input').addEventListener('input', (ev) => {
      state.heroQuery = ev.target.value;
      updateHeroRosterState();
    });
    el('hero-search-clear').addEventListener('click', () => {
      state.heroQuery = '';
      el('hero-search-input').value = '';
      updateHeroRosterState();
    });
  }

  function setupStickyObserver() {
    const sentinel = el('stage-sentinel');
    const bar = el('stage-bar');
    if (!sentinel || !bar) return;
    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          const stuck = !entry.isIntersecting && entry.boundingClientRect.top < 0;
          bar.classList.toggle('is-stuck', stuck);
        },
        { threshold: 0 }
      );
      obs.observe(sentinel);
    } else {
      window.addEventListener('scroll', () => {
        bar.classList.toggle('is-stuck', sentinel.getBoundingClientRect().top < 0);
      }, { passive: true });
    }
  }

  async function init() {
    applyStaticChromeLanguage();
    bindEvents();
    try {
      const res = await fetch(DATA_URL);
      state.data = await res.json();
      readHash();
      buildHeroRosterOnce();
      updateHeroRosterState();
      const sp = new URLSearchParams(window.location.search);
      if (sp.get('demo') === '1' && state.subtab === 'simulator' && window.MidwaySim) {
        const hero = state.data.heroes.find((h) => h.id === state.selectedHeroId) || state.data.heroes[0];
        await window.MidwaySim.loadDemoForHero(hero, state.data);
      }
      renderStage();
      setupStickyObserver();

      const warm = () => preloadUrls(collectAntiqueUrls(state.data.antiques));
      if ('requestIdleCallback' in window) window.requestIdleCallback(warm, { timeout: 1500 });
      else setTimeout(warm, 200);
    } catch (err) {
      el('stage-content').innerHTML = `<div class="empty-box">${esc(t().loadError + err.message)}</div>`;
    }
  }

  init();
})();
