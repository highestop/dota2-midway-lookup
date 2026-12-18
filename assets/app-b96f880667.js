(function () {
  'use strict';

  const DATA_URL = window.__CODEX_DATA_URL__;
  const state = {
    data: null,
    tab: 'antiques', // antiques | souvenirs | heroes
    view: 'table',   // table | cards
    query: '',
    hero: '',
    antTier: 'all',  // all | final | intermediate
    svKind: 'all',   // all | specific | hybrid | flex | disabled
    selectedExplorerHero: '军团指挥官',
    expandedHeroes: new Set(),
  };

  const el = (id) => document.getElementById(id);

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatEffect(text) {
    const safe = esc(text || '');
    return safe.replace(/(【[^】]+】)/g, '<span class="effect-tag">$1</span>');
  }

  function renderHeroPills(itemKey, heroes, totalHeroes, kind) {
    if (kind === 'disabled' || (!heroes || heroes.length === 0)) {
      return '<span class="badge disabled">当前版本未启用（游戏文件内保留，未分配英雄池）</span>';
    }
    const isAll = heroes.length >= totalHeroes;
    const isExpanded = state.expandedHeroes.has(itemKey);
    const limit = 12;
    const shouldTruncate = heroes.length > 16 && !isExpanded && !state.hero;
    const shown = shouldTruncate ? heroes.slice(0, limit) : heroes;

    let summary = isAll
      ? `<div class="hero-summary-line"><strong>全 ${heroes.length} 位英雄通用</strong></div>`
      : `<div class="hero-summary-line">共 <strong>${heroes.length}</strong> 位英雄可获取</div>`;

    const pills = shown
      .map((h) => {
        const cls = state.hero === h ? 'hero-pill selected' : 'hero-pill';
        return `<button type="button" class="${cls}" data-pick-hero="${esc(h)}">${esc(h)}</button>`;
      })
      .join('');

    let toggle = '';
    if (heroes.length > 16 && !state.hero) {
      toggle = isExpanded
        ? `<button type="button" class="hero-toggle-btn" data-toggle-heroes="${esc(itemKey)}">收起列表</button>`
        : `<button type="button" class="hero-toggle-btn" data-toggle-heroes="${esc(itemKey)}">展开全部 ${heroes.length} 位英雄 ▾</button>`;
    }
    return `${summary}<div class="hero-pills">${pills}</div>${toggle}`;
  }

  function renderRecipeHtml(a) {
    const parts = (a.components || []).map((c) => `<span class="comp-chip">${esc(c)}</span>`);
    if (a.recipeCost > 0) {
      parts.push(`<span class="comp-chip scroll">卷轴（${a.recipeCost} 金）</span>`);
    } else {
      parts.push(`<span class="comp-chip scroll">无需卷轴</span>`);
    }
    const chain = parts.join('<span class="comp-plus">+</span>');
    const totalLine = a.cost ? `<div class="recipe-total">合成总价：<strong>${a.cost.toLocaleString()} 金</strong></div>` : '';
    const noteLine = a.recipeNote ? `<div class="recipe-note-small">${esc(a.recipeNote)}</div>` : '';
    return `<div class="recipe-chain">${chain}</div>${totalLine}${noteLine}`;
  }

  function filterAntiques() {
    const q = state.query.trim().toLowerCase();
    return state.data.antiques.filter((a) => {
      if (state.antTier !== 'all' && a.tier !== state.antTier) return false;
      if (state.hero && !a.heroes.includes(state.hero)) return false;
      if (!q) return true;
      const hay = [
        a.name,
        a.nameEn,
        a.effect,
        ...(a.components || []),
        a.recipeNote || '',
        ...(a.upgradesInto || []),
        ...a.heroes,
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }

  function filterSouvenirs() {
    const q = state.query.trim().toLowerCase();
    return state.data.souvenirs.filter((sv) => {
      if (state.svKind !== 'all' && sv.kind !== state.svKind) return false;
      if (state.hero && !sv.heroes.includes(state.hero)) return false;
      if (!q) return true;
      const hay = [sv.name, sv.nameEn, sv.kindLabel, sv.effect, ...sv.heroes].join(' ').toLowerCase();
      return hay.includes(q);
    });
  }

  function renderAntiques(list) {
    const totalH = state.data.heroes.length;
    if (!list.length) {
      return '<div class="empty-state">没有匹配的古董，请尝试调整搜索词或英雄筛选。</div>';
    }
    if (state.view === 'cards') {
      return (
        '<div class="cards-grid">' +
        list
          .map((a) => {
            const upNote = a.upgradesInto.length
              ? `<div class="upgrade-note">可进阶为：${esc(a.upgradesInto.join(' / '))}</div>`
              : '';
            return `
            <article class="codex-card">
              <div class="item-cell">
                <div class="icon-frame"><img src="${esc(a.icon)}" alt="${esc(a.name)}" loading="lazy"></div>
                <div>
                  <div class="item-name">${esc(a.name)}</div>
                  <div class="item-name-en">${esc(a.nameEn)}</div>
                  <div class="badge-row">
                    <span class="badge ${a.tier}">${esc(a.tierLabel)}</span>
                    ${a.countsForAchievement ? '<span class="badge final">计入成就</span>' : ''}
                    <span class="badge gold-cost">${a.cost.toLocaleString()} 金</span>
                  </div>
                </div>
              </div>
              <div>
                <div class="card-section-label">作用与属性</div>
                <div class="effect-text">${formatEffect(a.effect)}</div>
                ${upNote}
              </div>
              <div>
                <div class="card-section-label">合成配方</div>
                ${renderRecipeHtml(a)}
              </div>
              <div>
                <div class="card-section-label">可以合成的英雄</div>
                ${renderHeroPills('ant:' + a.id, a.heroes, totalH, a.tier)}
              </div>
            </article>`;
          })
          .join('') +
        '</div>'
      );
    }

    const rows = list
      .map((a, idx) => {
        const upNote = a.upgradesInto.length
          ? `<div class="upgrade-note">可进阶为：${esc(a.upgradesInto.join(' / '))}</div>`
          : '';
        return `
        <tr>
          <td class="col-idx">${idx + 1}</td>
          <td class="col-item">
            <div class="item-cell">
              <div class="icon-frame"><img src="${esc(a.icon)}" alt="${esc(a.name)}" loading="lazy"></div>
              <div>
                <div class="item-name">${esc(a.name)}</div>
                <div class="item-name-en">${esc(a.nameEn)}</div>
                <div class="badge-row">
                  <span class="badge ${a.tier}">${esc(a.tierLabel)}</span>
                  ${a.countsForAchievement ? '<span class="badge final">计入成就</span>' : ''}
                </div>
              </div>
            </div>
          </td>
          <td class="col-effect">
            <div class="effect-text">${formatEffect(a.effect)}</div>
            ${upNote}
          </td>
          <td class="col-recipe">${renderRecipeHtml(a)}</td>
          <td class="col-heroes">${renderHeroPills('ant:' + a.id, a.heroes, totalH, a.tier)}</td>
        </tr>`;
      })
      .join('');

    return `
      <div class="table-shell">
        <div class="table-scroll">
          <table class="codex-table">
            <thead>
              <tr>
                <th>#</th>
                <th>图标与名称</th>
                <th>作用与属性</th>
                <th>合成配方</th>
                <th>可以合成的英雄</th>
              </tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      </div>`;
  }

  function renderSouvenirs(list) {
    const totalH = state.data.heroes.length;
    if (!list.length) {
      return '<div class="empty-state">没有匹配的纪念品，请尝试调整搜索词或英雄筛选。</div>';
    }
    if (state.view === 'cards') {
      return (
        '<div class="cards-grid">' +
        list
          .map(
            (sv) => `
            <article class="codex-card">
              <div class="item-cell">
                <div class="icon-frame souvenir-icon"><img src="${esc(sv.icon)}" alt="${esc(sv.name)}" loading="lazy"></div>
                <div>
                  <div class="item-name">${esc(sv.name)}</div>
                  <div class="item-name-en">${esc(sv.nameEn)}</div>
                  <div class="badge-row">
                    <span class="badge ${sv.kind}">${esc(sv.kindLabel)}</span>
                  </div>
                </div>
              </div>
              <div>
                <div class="card-section-label">作用</div>
                <div class="effect-text">${formatEffect(sv.effect)}</div>
              </div>
              <div>
                <div class="card-section-label">可以拿到该纪念品的英雄</div>
                ${renderHeroPills('sv:' + sv.id, sv.heroes, totalH, sv.kind)}
              </div>
            </article>`
          )
          .join('') +
        '</div>'
      );
    }

    const rows = list
      .map(
        (sv, idx) => `
        <tr>
          <td class="col-idx">${idx + 1}</td>
          <td class="col-item">
            <div class="item-cell">
              <div class="icon-frame souvenir-icon"><img src="${esc(sv.icon)}" alt="${esc(sv.name)}" loading="lazy"></div>
              <div>
                <div class="item-name">${esc(sv.name)}</div>
                <div class="item-name-en">${esc(sv.nameEn)}</div>
                <div class="badge-row">
                  <span class="badge ${sv.kind}">${esc(sv.kindLabel)}</span>
                </div>
              </div>
            </div>
          </td>
          <td class="col-effect">
            <div class="effect-text">${formatEffect(sv.effect)}</div>
          </td>
          <td class="col-heroes">${renderHeroPills('sv:' + sv.id, sv.heroes, totalH, sv.kind)}</td>
        </tr>`
      )
      .join('');

    return `
      <div class="table-shell">
        <div class="table-scroll">
          <table class="codex-table">
            <thead>
              <tr>
                <th>#</th>
                <th>图标与名称</th>
                <th>作用</th>
                <th>可以拿到该纪念品的英雄</th>
              </tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      </div>`;
  }

  function renderHeroExplorer() {
    const heroes = state.data.heroes;
    const h = state.selectedExplorerHero;
    const heroAnts = state.data.antiques.filter((a) => a.heroes.includes(h));
    const heroSvs = state.data.souvenirs.filter((sv) => sv.heroes.includes(h));
    const specificSvs = heroSvs.filter((sv) => sv.kind === 'specific');
    const sharedSvs = heroSvs.filter((sv) => sv.kind !== 'specific');

    const selectorHtml = heroes
      .map((name) => {
        const ac = state.data.antiques.filter((a) => a.heroes.includes(name)).length;
        const sc = state.data.souvenirs.filter((sv) => sv.heroes.includes(name)).length;
        const active = name === h ? 'active' : '';
        return `
          <button type="button" class="hero-select-card ${active}" data-explorer-hero="${esc(name)}">
            <div class="hero-select-name">${esc(name)}</div>
            <div class="hero-select-meta">古董 ${ac} · 纪念品 ${sc}</div>
          </button>`;
      })
      .join('');

    const antRows = heroAnts
      .map(
        (a, i) => `
        <tr>
          <td class="col-idx">${i + 1}</td>
          <td class="col-item">
            <div class="item-cell">
              <div class="icon-frame"><img src="${esc(a.icon)}" alt="${esc(a.name)}" loading="lazy"></div>
              <div>
                <div class="item-name">${esc(a.name)}</div>
                <div class="item-name-en">${esc(a.nameEn)}</div>
                <div class="badge-row"><span class="badge ${a.tier}">${esc(a.tierLabel)}</span></div>
              </div>
            </div>
          </td>
          <td class="col-effect"><div class="effect-text">${formatEffect(a.effect)}</div></td>
          <td class="col-recipe">${renderRecipeHtml(a)}</td>
        </tr>`
      )
      .join('');

    const svRows = [...specificSvs, ...sharedSvs]
      .map(
        (sv, i) => `
        <tr>
          <td class="col-idx">${i + 1}</td>
          <td class="col-item">
            <div class="item-cell">
              <div class="icon-frame souvenir-icon"><img src="${esc(sv.icon)}" alt="${esc(sv.name)}" loading="lazy"></div>
              <div>
                <div class="item-name">${esc(sv.name)}</div>
                <div class="item-name-en">${esc(sv.nameEn)}</div>
                <div class="badge-row"><span class="badge ${sv.kind}">${esc(sv.kindLabel)}</span></div>
              </div>
            </div>
          </td>
          <td class="col-effect"><div class="effect-text">${formatEffect(sv.effect)}</div></td>
        </tr>`
      )
      .join('');

    return `
      <div class="hero-selector-grid">${selectorHtml}</div>
      <div class="hero-detail-panel">
        <section class="section-block">
          <h3>🏺 ${esc(h)} · 可合成古董（${heroAnts.length} 件）</h3>
          <div class="table-scroll">
            <table class="codex-table">
              <thead><tr><th>#</th><th>图标与名称</th><th>作用与属性</th><th>合成配方</th></tr></thead>
              <tbody>${antRows}</tbody>
            </table>
          </div>
        </section>
        <section class="section-block sv-block">
          <h3>🎭 ${esc(h)} · 可获取纪念品（共 ${heroSvs.length} 件：专属 ${specificSvs.length} + 共享/通用 ${sharedSvs.length}）</h3>
          <div class="table-scroll">
            <table class="codex-table">
              <thead><tr><th>#</th><th>图标与名称</th><th>作用</th></tr></thead>
              <tbody>${svRows}</tbody>
            </table>
          </div>
        </section>
      </div>`;
  }

  function renderSubfilters() {
    const box = el('subfilters');
    if (state.tab === 'antiques') {
      const m = state.data.meta;
      const opts = [
        ['all', `全部古董 (${m.totalAntiques})`],
        ['final', `终极古董·计入成就 (${m.finalAntiques})`],
        ['intermediate', `进阶前置古董 (${m.intermediateAntiques})`],
      ];
      box.innerHTML = opts
        .map(
          ([k, label]) =>
            `<button type="button" class="chip-btn ${state.antTier === k ? 'active' : ''}" data-ant-tier="${k}">${label}</button>`
        )
        .join('');
    } else if (state.tab === 'souvenirs') {
      const c = { specific: 0, hybrid: 0, flex: 0, disabled: 0 };
      state.data.souvenirs.forEach((s) => { c[s.kind] = (c[s.kind] || 0) + 1; });
      const opts = [
        ['all', `全部纪念品 (${state.data.souvenirs.length})`],
        ['specific', `英雄专属 (${c.specific})`],
        ['hybrid', `多英雄共享 (${c.hybrid})`],
        ['flex', `灵活通用池 (${c.flex})`],
        ['disabled', `未启用 (${c.disabled})`],
      ];
      box.innerHTML = opts
        .map(
          ([k, label]) =>
            `<button type="button" class="chip-btn ${state.svKind === k ? 'active' : ''}" data-sv-kind="${k}">${label}</button>`
        )
        .join('');
    } else {
      box.innerHTML = '';
    }
  }

  function render() {
    if (!state.data) return;
    document.body.classList.toggle('souvenirs-mode', state.tab === 'souvenirs');

    document.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tab === state.tab);
    });
    document.querySelectorAll('.view-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.view === state.view);
    });

    const toolbar = el('toolbar');
    const viewToggle = el('view-toggle');
    const metaBar = el('result-meta');
    const content = el('content');

    if (state.tab === 'heroes') {
      toolbar.style.display = 'none';
      viewToggle.style.display = 'none';
      metaBar.innerHTML = `<span>点击下方任意英雄，查看该英雄可合成的全部古董及可获取的全部纪念品</span>`;
      content.innerHTML = renderHeroExplorer();
      return;
    }

    toolbar.style.display = 'flex';
    viewToggle.style.display = 'inline-flex';
    renderSubfilters();
    el('hero-select').value = state.hero;
    el('search-clear').classList.toggle('visible', Boolean(state.query));

    if (state.tab === 'antiques') {
      const list = filterAntiques();
      const heroBanner = state.hero
        ? `<span class="active-hero-banner">当前英雄：${esc(state.hero)} <button type="button" data-clear-hero="1">清除 ×</button></span>`
        : '';
      metaBar.innerHTML = `<span>显示 <strong>${list.length}</strong> / ${state.data.antiques.length} 件古董（点击任意英雄标签可快速筛选）</span>${heroBanner}`;
      content.innerHTML = renderAntiques(list);
    } else {
      const list = filterSouvenirs();
      const heroBanner = state.hero
        ? `<span class="active-hero-banner">当前英雄：${esc(state.hero)} <button type="button" data-clear-hero="1">清除 ×</button></span>`
        : '';
      metaBar.innerHTML = `<span>显示 <strong>${list.length}</strong> / ${state.data.souvenirs.length} 件纪念品（点击任意英雄标签可快速筛选）</span>${heroBanner}`;
      content.innerHTML = renderSouvenirs(list);
    }
  }

  function bindEvents() {
    document.addEventListener('click', (ev) => {
      const tabBtn = ev.target.closest('[data-tab]');
      if (tabBtn) {
        state.tab = tabBtn.dataset.tab;
        render();
        return;
      }
      const viewBtn = ev.target.closest('[data-view]');
      if (viewBtn) {
        state.view = viewBtn.dataset.view;
        render();
        return;
      }
      const antBtn = ev.target.closest('[data-ant-tier]');
      if (antBtn) {
        state.antTier = antBtn.dataset.antTier;
        render();
        return;
      }
      const svBtn = ev.target.closest('[data-sv-kind]');
      if (svBtn) {
        state.svKind = svBtn.dataset.svKind;
        render();
        return;
      }
      const pickHero = ev.target.closest('[data-pick-hero]');
      if (pickHero) {
        const h = pickHero.dataset.pickHero;
        state.hero = state.hero === h ? '' : h;
        render();
        return;
      }
      const clearHero = ev.target.closest('[data-clear-hero]');
      if (clearHero) {
        state.hero = '';
        render();
        return;
      }
      const toggleH = ev.target.closest('[data-toggle-heroes]');
      if (toggleH) {
        const k = toggleH.dataset.toggleHeroes;
        if (state.expandedHeroes.has(k)) state.expandedHeroes.delete(k);
        else state.expandedHeroes.add(k);
        render();
        return;
      }
      const expHero = ev.target.closest('[data-explorer-hero]');
      if (expHero) {
        state.selectedExplorerHero = expHero.dataset.explorerHero;
        render();
        return;
      }
    });

    el('search-input').addEventListener('input', (ev) => {
      state.query = ev.target.value;
      render();
    });
    el('search-clear').addEventListener('click', () => {
      state.query = '';
      el('search-input').value = '';
      render();
    });
    el('hero-select').addEventListener('change', (ev) => {
      state.hero = ev.target.value;
      render();
    });
  }

  async function init() {
    bindEvents();
    try {
      const res = await fetch(DATA_URL);
      state.data = await res.json();
      const sel = el('hero-select');
      state.data.heroes.forEach((h) => {
        const opt = document.createElement('option');
        opt.value = h;
        opt.textContent = h;
        sel.appendChild(opt);
      });
      render();
    } catch (err) {
      el('content').innerHTML = `<div class="empty-state">数据加载失败：${esc(err.message)}</div>`;
    }
  }

  init();
})();
