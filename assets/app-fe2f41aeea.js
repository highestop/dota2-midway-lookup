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

  function renderCompNode(item) {
    const qtyTag = item.qty > 1 ? `<span class="qty-badge">×${item.qty}</span>` : '';
    const cls = item.isAntique ? 'recipe-icon-wrap is-ant' : 'recipe-icon-wrap';
    const title = item.qty > 1
      ? `${item.name} ×${item.qty}（单价 ${fmtGold(item.unitCost)}，共 ${fmtGold(item.cost)} 金）`
      : `${item.name}（${fmtGold(item.cost)} 金）`;
    return `
      <div class="recipe-node" title="${esc(title)}">
        <div class="${cls}">
          <img src="${esc(item.icon)}" alt="${esc(item.name)}" loading="lazy">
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
            <img src="${esc(rec.recipeIcon)}" alt="卷轴" loading="lazy">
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

  function renderHeroRoster() {
    const q = state.heroQuery.trim().toLowerCase();
    const list = state.data.heroes.filter((h) => {
      if (!q) return true;
      return h.name.toLowerCase().includes(q) || h.nameEn.toLowerCase().includes(q);
    });

    el('hero-search-clear').classList.toggle('show', Boolean(state.heroQuery));

    if (!list.length) {
      el('hero-roster').innerHTML = '<div class="empty-box" style="grid-column:1/-1;margin:0">没有匹配的英雄</div>';
      return;
    }

    el('hero-roster').innerHTML = list
      .map((h) => {
        const active = h.id === state.selectedHeroId ? 'active' : '';
        return `
          <button type="button" class="hero-tile ${active}" data-hero-id="${esc(h.id)}" title="${esc(h.name)} (${esc(h.nameEn)}) · 古董 ${h.antiqueCount} / 纪念品 ${h.souvenirCount}">
            <div class="hero-tile-img">
              <img src="${esc(h.portrait)}" alt="${esc(h.name)}" loading="lazy">
            </div>
            <div class="hero-tile-meta">
              <span class="hero-tile-name">${esc(h.name)}</span>
              <span class="hero-tile-counts">${h.antiqueCount}/${h.souvenirCount}</span>
            </div>
          </button>`;
      })
      .join('');
  }

  function renderStage() {
    const hero = state.data.heroes.find((h) => h.id === state.selectedHeroId) || state.data.heroes[0];
    if (!hero) return;

    const heroAnts = state.data.antiques.filter((a) => a.heroes.includes(hero.name));
    const heroSvs = state.data.souvenirs.filter((sv) => sv.heroes.includes(hero.name));

    document.body.classList.toggle('sv-tab-active', state.subtab === 'souvenirs');

    const antFinal = heroAnts.filter((a) => a.tier === 'final').length;
    const antInter = heroAnts.length - antFinal;
    const svSpec = heroSvs.filter((s) => s.kind === 'specific').length;
    const svHyb = heroSvs.filter((s) => s.kind === 'hybrid').length;
    const svFlex = heroSvs.filter((s) => s.kind === 'flex').length;

    const miniFilters = state.subtab === 'antiques'
      ? [
          ['all', `全部 ${heroAnts.length}`],
          ['final', `🏆 终极 ${antFinal}`],
          ['intermediate', `⬆ 前置 ${antInter}`],
        ]
          .map(([k, lbl]) => `<button type="button" class="mini-chip ${state.antFilter === k ? 'active' : ''}" data-ant-filter="${k}">${lbl}</button>`)
          .join('')
      : [
          ['all', `全部 ${heroSvs.length}`],
          ['specific', `⭐ 专属 ${svSpec}`],
          ['hybrid', `👥 共享 ${svHyb}`],
          ['flex', `🌐 通用 ${svFlex}`],
        ]
          .map(([k, lbl]) => `<button type="button" class="mini-chip ${state.svFilter === k ? 'active' : ''}" data-sv-filter="${k}">${lbl}</button>`)
          .join('');

    el('stage-bar').innerHTML = `
      <div class="stage-hero">
        <div class="stage-portrait"><img src="${esc(hero.portrait)}" alt="${esc(hero.name)}"></div>
        <div>
          <div class="stage-hero-name">${esc(hero.name)}</div>
          <div class="stage-hero-en">${esc(hero.nameEn)}</div>
        </div>
      </div>
      <div class="stage-controls">
        <div class="subtab-group" role="tablist">
          <button type="button" class="subtab-btn ${state.subtab === 'antiques' ? 'active' : ''}" data-subtab="antiques">
            🏺 古董 <span class="subtab-num">${heroAnts.length}</span>
          </button>
          <button type="button" class="subtab-btn ${state.subtab === 'souvenirs' ? 'active' : ''}" data-subtab="souvenirs">
            🎭 纪念品 <span class="subtab-num">${heroSvs.length}</span>
          </button>
        </div>
        <div class="mini-chips">${miniFilters}</div>
      </div>`;

    if (state.subtab === 'antiques') {
      const shown = heroAnts.filter((a) => state.antFilter === 'all' || a.tier === state.antFilter);
      if (!shown.length) {
        el('stage-content').innerHTML = '<div class="empty-box">该分类下暂无古董</div>';
        return;
      }
      el('stage-content').innerHTML =
        '<div class="antiques-list">' +
        shown
          .map((a) => {
            const badges = a.tier === 'final'
              ? '<span class="pill ach">🏆 成就古董</span>'
              : '<span class="pill inter">⬆ 进阶前置</span>';
            const upStrip = a.upgradesInto && a.upgradesInto.length
              ? `<div class="upgrade-strip"><span>→</span>${a.upgradesInto
                  .map(
                    (t) =>
                      `<span class="upgrade-chip"><img src="${esc(t.icon)}" alt="${esc(t.name)}">${esc(t.name)}</span>`
                  )
                  .join('')}</div>`
              : '';
            return `
              <article class="ant-card ${a.tier}">
                <div>
                  <div class="ant-head">
                    <div class="item-icon"><img src="${esc(a.icon)}" alt="${esc(a.name)}" loading="lazy"></div>
                    <div>
                      <div class="item-title">${esc(a.name)}</div>
                      <div class="item-sub">${esc(a.nameEn)}</div>
                      <div class="tag-line">${badges}</div>
                    </div>
                  </div>
                  ${upStrip}
                </div>
                <div>${renderRecipeFlow(a.recipe)}</div>
                <div class="effect-box">${formatEffect(a.effect)}</div>
              </article>`;
          })
          .join('') +
        '</div>';
    } else {
      const shown = heroSvs.filter((sv) => state.svFilter === 'all' || sv.kind === state.svFilter);
      if (!shown.length) {
        el('stage-content').innerHTML = '<div class="empty-box">该分类下暂无纪念品</div>';
        return;
      }
      el('stage-content').innerHTML =
        '<div class="souvenirs-grid">' +
        shown
          .map((sv) => {
            const vals = (sv.values || []).length
              ? `<div class="stat-chips">${sv.values
                  .map((v) => `<span class="stat-chip">${esc(v.label)} <strong>${esc(v.value)}</strong></span>`)
                  .join('')}</div>`
              : '';
            return `
              <article class="sv-card ${sv.kind}">
                <div class="sv-head">
                  <div class="sv-icon"><img src="${esc(sv.icon)}" alt="${esc(sv.name)}" loading="lazy"></div>
                  <div class="sv-head-text">
                    <div class="sv-head-top">
                      <div class="item-title">${esc(sv.name)}</div>
                      <span class="pill ${sv.kind}">${esc(sv.kindLabel)}</span>
                    </div>
                    <div class="item-sub">${esc(sv.nameEn)}</div>
                  </div>
                </div>
                ${vals}
                <div class="effect-box">${formatEffect(sv.effect)}</div>
              </article>`;
          })
          .join('') +
        '</div>';
    }
  }

  function readHash() {
    const m = /hero=([a-z0-9-]+)/i.exec(window.location.hash || '');
    if (m && state.data.heroes.some((h) => h.id === m[1])) {
      state.selectedHeroId = m[1];
    }
  }

  function renderAll() {
    renderHeroRoster();
    renderStage();
  }

  function bindEvents() {
    document.addEventListener('click', (ev) => {
      const hBtn = ev.target.closest('[data-hero-id]');
      if (hBtn) {
        state.selectedHeroId = hBtn.dataset.heroId;
        state.antFilter = 'all';
        state.svFilter = 'all';
        history.replaceState(null, '', `#hero=${state.selectedHeroId}`);
        renderAll();
        return;
      }
      const tabBtn = ev.target.closest('[data-subtab]');
      if (tabBtn) {
        state.subtab = tabBtn.dataset.subtab;
        renderStage();
        return;
      }
      const af = ev.target.closest('[data-ant-filter]');
      if (af) {
        state.antFilter = af.dataset.antFilter;
        renderStage();
        return;
      }
      const sf = ev.target.closest('[data-sv-filter]');
      if (sf) {
        state.svFilter = sf.dataset.svFilter;
        renderStage();
        return;
      }
    });

    el('hero-search-input').addEventListener('input', (ev) => {
      state.heroQuery = ev.target.value;
      renderHeroRoster();
    });
    el('hero-search-clear').addEventListener('click', () => {
      state.heroQuery = '';
      el('hero-search-input').value = '';
      renderHeroRoster();
    });
  }

  async function init() {
    bindEvents();
    try {
      const res = await fetch(DATA_URL);
      state.data = await res.json();
      readHash();
      renderAll();
    } catch (err) {
      el('stage-content').innerHTML = `<div class="empty-box">数据加载失败：${esc(err.message)}</div>`;
    }
  }

  init();
})();
