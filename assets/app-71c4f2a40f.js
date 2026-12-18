(function () {
  'use strict';

  const DATA_URL = window.__CODEX_DATA_URL__;
  const state = {
    data: null,
    heroQuery: '',
    selectedHeroId: 'legion-commander',
    subtab: 'antiques', // antiques | souvenirs
    antFilter: 'all',   // all | final | intermediate
    svFilter: 'all',    // all | specific | hybrid | flex
  };

  // Persistent DOM references to avoid tearing down and re-decoding images
  const dom = {
    heroTiles: new Map(),   // heroId -> HTMLButtonElement
    heroEmpty: null,
    stageBuilt: false,
    stagePortrait: null,
    stageName: null,
    stageNameEn: null,
    tabAntBtn: null,
    tabAntCount: null,
    tabSvBtn: null,
    tabSvCount: null,
    antChipGroup: null,
    svChipGroup: null,
    antChips: new Map(),    // filterKey -> { btn, countEl }
    svChips: new Map(),     // filterKey -> { btn, countEl }
    panelCache: new Map(),  // `${heroId}:${subtab}` -> { root, cards, emptyEl }
  };

  const preloadedUrls = new Set();
  const el = (id) => document.getElementById(id);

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
    return esc(text || '').replace(/(【[^】]+】)/g, '<span class="effect-tag">$1</span>');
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
      (a.upgradesInto || []).forEach((t) => urls.push(t.icon));
    });
    return urls;
  }

  function renderCompNode(item) {
    const qtyTag = item.qty > 1 ? `<span class="qty-badge">×${item.qty}</span>` : '';
    const cls = item.isAntique ? 'recipe-icon-wrap is-ant' : 'recipe-icon-wrap';
    const title = item.qty > 1
      ? `${item.name} ×${item.qty}（单价 ${fmtGold(item.unitCost)}，共 ${fmtGold(item.cost)} 金）`
      : `${item.name}（${fmtGold(item.cost)} 金）`;
    return `
      <div class="recipe-node" title="${esc(title)}">
        <div class="${cls}">
          <img src="${esc(item.icon)}" alt="${esc(item.name)}" decoding="async">
          ${qtyTag}
        </div>
        <div class="recipe-node-name">${esc(item.name)}</div>
        <div class="gold-tag"><span class="gold-dot"></span>${fmtGold(item.cost)}</div>
      </div>`;
  }

  function renderRecipeFlow(rec) {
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
            <div class="choice-label">三选一</div>
            <div class="choice-row">${optsHtml}</div>
          </div>`);
      }
    });

    if (rec.recipeCost > 0) {
      parts.push(`
        <div class="recipe-node" title="卷轴（${fmtGold(rec.recipeCost)} 金）">
          <div class="recipe-icon-wrap is-scroll">
            <img src="${esc(rec.recipeIcon)}" alt="卷轴" decoding="async">
          </div>
          <div class="recipe-node-name">卷轴</div>
          <div class="gold-tag"><span class="gold-dot"></span>${fmtGold(rec.recipeCost)}</div>
        </div>`);
    }

    const chain = parts.join('<span class="op-sym">+</span>');
    return `
      <div class="recipe-flow">
        ${chain}
        <div class="recipe-result-group">
          <span class="op-sym">=</span>
          <div class="recipe-total-box" title="合成总价 ${fmtGold(rec.totalCost)} 金">
            <span class="recipe-total-label">总价</span>
            <span class="recipe-total-val"><span class="gold-dot"></span>${fmtGold(rec.totalCost)}</span>
          </div>
        </div>
      </div>`;
  }

  // Build hero portrait roster ONCE so selecting or filtering heroes never recreates portrait <img> nodes
  function buildHeroRosterOnce() {
    const roster = el('hero-roster');
    const frag = document.createDocumentFragment();

    state.data.heroes.forEach((h) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'hero-tile';
      btn.dataset.heroId = h.id;
      btn.dataset.search = `${h.name} ${h.nameEn}`.toLowerCase();
      btn.title = `${h.name} (${h.nameEn}) · 古董 ${h.antiqueCount} / 纪念品 ${h.souvenirCount}`;
      btn.innerHTML = `
        <div class="hero-tile-img">
          <img src="${esc(h.portrait)}" alt="${esc(h.name)}" decoding="async">
        </div>
        <div class="hero-tile-meta">
          <span class="hero-tile-name">${esc(h.name)}</span>
          <span class="hero-tile-counts">${h.antiqueCount}/${h.souvenirCount}</span>
        </div>`;
      dom.heroTiles.set(h.id, btn);
      frag.appendChild(btn);
    });

    const empty = document.createElement('div');
    empty.className = 'empty-box is-hidden';
    empty.style.gridColumn = '1 / -1';
    empty.style.margin = '0';
    empty.textContent = '没有匹配的英雄';
    dom.heroEmpty = empty;
    frag.appendChild(empty);

    roster.replaceChildren(frag);
  }

  function updateHeroRosterState() {
    const q = state.heroQuery.trim().toLowerCase();
    el('hero-search-clear').classList.toggle('show', Boolean(state.heroQuery));

    let visibleCount = 0;
    dom.heroTiles.forEach((btn, hid) => {
      const matches = !q || btn.dataset.search.includes(q);
      btn.classList.toggle('is-hidden', !matches);
      btn.classList.toggle('active', hid === state.selectedHeroId);
      if (matches) visibleCount += 1;
    });
    if (dom.heroEmpty) {
      dom.heroEmpty.classList.toggle('is-hidden', visibleCount > 0);
    }
  }

  // Build stage bar DOM ONCE so switching heroes, tabs, or filters never flickers the portrait or controls
  function buildStageBarOnce() {
    if (dom.stageBuilt) return;
    const bar = el('stage-bar');
    bar.innerHTML = `
      <div class="stage-hero">
        <div class="stage-portrait"><img id="stage-hero-img" alt="" decoding="async"></div>
        <div>
          <div class="stage-hero-name" id="stage-hero-name"></div>
          <div class="stage-hero-en" id="stage-hero-en"></div>
        </div>
      </div>
      <div class="stage-controls">
        <div class="subtab-group" role="tablist">
          <button type="button" class="subtab-btn" data-subtab="antiques" id="tab-ant-btn">
            🏺 古董 <span class="subtab-num" id="tab-ant-count">0</span>
          </button>
          <button type="button" class="subtab-btn" data-subtab="souvenirs" id="tab-sv-btn">
            🎭 纪念品 <span class="subtab-num" id="tab-sv-count">0</span>
          </button>
        </div>
        <div class="mini-chips" id="ant-chip-group">
          <button type="button" class="mini-chip" data-ant-filter="all">全部 <span data-chip-count>0</span></button>
          <button type="button" class="mini-chip" data-ant-filter="final">🏆 终极 <span data-chip-count>0</span></button>
          <button type="button" class="mini-chip" data-ant-filter="intermediate">⬆ 前置 <span data-chip-count>0</span></button>
        </div>
        <div class="mini-chips is-hidden" id="sv-chip-group">
          <button type="button" class="mini-chip" data-sv-filter="all">全部 <span data-chip-count>0</span></button>
          <button type="button" class="mini-chip" data-sv-filter="specific">⭐ 专属 <span data-chip-count>0</span></button>
          <button type="button" class="mini-chip" data-sv-filter="hybrid">👥 共享 <span data-chip-count>0</span></button>
          <button type="button" class="mini-chip" data-sv-filter="flex">🌐 通用 <span data-chip-count>0</span></button>
        </div>
        <button type="button" class="back-top-btn" id="back-top-btn" data-back-heroes="1">↑ 换英雄</button>
      </div>`;

    dom.stagePortrait = el('stage-hero-img');
    dom.stageName = el('stage-hero-name');
    dom.stageNameEn = el('stage-hero-en');
    dom.tabAntBtn = el('tab-ant-btn');
    dom.tabAntCount = el('tab-ant-count');
    dom.tabSvBtn = el('tab-sv-btn');
    dom.tabSvCount = el('tab-sv-count');
    dom.antChipGroup = el('ant-chip-group');
    dom.svChipGroup = el('sv-chip-group');

    dom.antChipGroup.querySelectorAll('[data-ant-filter]').forEach((btn) => {
      dom.antChips.set(btn.dataset.antFilter, { btn, countEl: btn.querySelector('[data-chip-count]') });
    });
    dom.svChipGroup.querySelectorAll('[data-sv-filter]').forEach((btn) => {
      dom.svChips.set(btn.dataset.svFilter, { btn, countEl: btn.querySelector('[data-chip-count]') });
    });
    dom.stageBuilt = true;
  }

  // Create and cache a live DOM panel per (heroId, subtab) so icons stay decoded and filters toggle CSS only
  function getOrBuildPanel(hero, subtab) {
    const key = `${hero.id}:${subtab}`;
    if (dom.panelCache.has(key)) return dom.panelCache.get(key);

    const root = document.createElement('div');
    const cards = [];
    const emptyEl = document.createElement('div');
    emptyEl.className = 'empty-box is-hidden';

    if (subtab === 'antiques') {
      root.className = 'antiques-list';
      emptyEl.textContent = '该分类下暂无古董';
      const heroAnts = state.data.antiques.filter((a) => a.heroes.includes(hero.name));
      heroAnts.forEach((a) => {
        const art = document.createElement('article');
        art.className = `ant-card ${a.tier}`;
        art.dataset.filterKey = a.tier;

        const badges = a.tier === 'final'
          ? '<span class="pill ach">🏆 成就古董</span>'
          : '<span class="pill inter">⬆ 进阶前置</span>';
        const upStrip = a.upgradesInto && a.upgradesInto.length
          ? `<div class="upgrade-strip"><span>→</span>${a.upgradesInto
              .map((t) => `<span class="upgrade-chip"><img src="${esc(t.icon)}" alt="${esc(t.name)}" decoding="async">${esc(t.name)}</span>`)
              .join('')}</div>`
          : '';

        art.innerHTML = `
          <div>
            <div class="ant-head">
              <div class="item-icon"><img src="${esc(a.icon)}" alt="${esc(a.name)}" decoding="async"></div>
              <div>
                <div class="item-title">${esc(a.name)}</div>
                <div class="item-sub">${esc(a.nameEn)}</div>
                <div class="tag-line">${badges}</div>
              </div>
            </div>
            ${upStrip}
          </div>
          <div>${renderRecipeFlow(a.recipe)}</div>
          <div class="effect-box">${formatEffect(a.effect)}</div>`;
        cards.push(art);
        root.appendChild(art);
      });
      root.appendChild(emptyEl);
    } else {
      root.className = 'souvenirs-grid';
      emptyEl.style.gridColumn = '1 / -1';
      emptyEl.textContent = '该分类下暂无纪念品';
      const heroSvs = state.data.souvenirs.filter((sv) => sv.heroes.includes(hero.name));
      heroSvs.forEach((sv) => {
        const art = document.createElement('article');
        art.className = `sv-card ${sv.kind}`;
        art.dataset.filterKey = sv.kind;

        const vals = (sv.values || []).length
          ? `<div class="stat-chips">${sv.values
              .map((v) => `<span class="stat-chip">${esc(v.label)} <strong>${esc(v.value)}</strong></span>`)
              .join('')}</div>`
          : '';

        art.innerHTML = `
          <div class="sv-head">
            <div class="sv-icon"><img src="${esc(sv.icon)}" alt="${esc(sv.name)}" decoding="async"></div>
            <div class="sv-head-text">
              <div class="sv-head-top">
                <div class="item-title">${esc(sv.name)}</div>
                <span class="pill ${sv.kind}">${esc(sv.kindLabel)}</span>
              </div>
              <div class="item-sub">${esc(sv.nameEn)}</div>
            </div>
          </div>
          ${vals}
          <div class="effect-box">${formatEffect(sv.effect)}</div>`;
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
    const activeFilter = state.subtab === 'antiques' ? state.antFilter : state.svFilter;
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

    if (dom.stagePortrait.getAttribute('src') !== hero.portrait) {
      dom.stagePortrait.setAttribute('src', hero.portrait);
      dom.stagePortrait.alt = hero.name;
    }
    dom.stageName.textContent = hero.name;
    dom.stageNameEn.textContent = hero.nameEn;

    const heroAnts = state.data.antiques.filter((a) => a.heroes.includes(hero.name));
    const heroSvs = state.data.souvenirs.filter((sv) => sv.heroes.includes(hero.name));

    const antFinal = heroAnts.filter((a) => a.tier === 'final').length;
    const antInter = heroAnts.length - antFinal;
    const svSpec = heroSvs.filter((s) => s.kind === 'specific').length;
    const svHyb = heroSvs.filter((s) => s.kind === 'hybrid').length;
    const svFlex = heroSvs.filter((s) => s.kind === 'flex').length;

    dom.tabAntCount.textContent = String(heroAnts.length);
    dom.tabSvCount.textContent = String(heroSvs.length);
    dom.tabAntBtn.classList.toggle('active', state.subtab === 'antiques');
    dom.tabSvBtn.classList.toggle('active', state.subtab === 'souvenirs');
    document.body.classList.toggle('sv-tab-active', state.subtab === 'souvenirs');

    dom.antChipGroup.classList.toggle('is-hidden', state.subtab !== 'antiques');
    dom.svChipGroup.classList.toggle('is-hidden', state.subtab !== 'souvenirs');

    const antCounts = { all: heroAnts.length, final: antFinal, intermediate: antInter };
    dom.antChips.forEach(({ btn, countEl }, k) => {
      countEl.textContent = String(antCounts[k] || 0);
      btn.classList.toggle('active', state.antFilter === k);
    });

    const svCounts = { all: heroSvs.length, specific: svSpec, hybrid: svHyb, flex: svFlex };
    dom.svChips.forEach(({ btn, countEl }, k) => {
      countEl.textContent = String(svCounts[k] || 0);
      btn.classList.toggle('active', state.svFilter === k);
    });

    // Warm up the other tab's icons for the selected hero in background
    preloadUrls(heroSvs.map((sv) => sv.icon));
  }

  function renderStage() {
    const hero = state.data.heroes.find((h) => h.id === state.selectedHeroId) || state.data.heroes[0];
    if (!hero) return;

    updateStageBar(hero);
    const entry = getOrBuildPanel(hero, state.subtab);
    applyPanelFilter(entry);

    const host = el('stage-content');
    if (host.firstElementChild !== entry.root) {
      host.replaceChildren(entry.root);
    }
  }

  function readHash() {
    const m = /hero=([a-z0-9-]+)/i.exec(window.location.hash || '');
    if (m && state.data.heroes.some((h) => h.id === m[1])) {
      state.selectedHeroId = m[1];
    }
  }

  function bindEvents() {
    document.addEventListener('click', (ev) => {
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
    bindEvents();
    try {
      const res = await fetch(DATA_URL);
      state.data = await res.json();
      readHash();
      buildHeroRosterOnce();
      updateHeroRosterState();
      renderStage();
      setupStickyObserver();

      // Warm up all antique + component icons in idle time so hero switching has zero decode lag
      const warm = () => preloadUrls(collectAntiqueUrls(state.data.antiques));
      if ('requestIdleCallback' in window) window.requestIdleCallback(warm, { timeout: 1500 });
      else setTimeout(warm, 200);
    } catch (err) {
      el('stage-content').innerHTML = `<div class="empty-box">数据加载失败：${esc(err.message)}</div>`;
    }
  }

  init();
})();
