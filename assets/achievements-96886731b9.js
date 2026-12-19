(function () {
  'use strict';

  const STORAGE_KEY = 'midway_ach_v1';
  const POSTER_URL = './assets/ach-poster-52c25154.webp';
  const EMBLEM_URLS = {
    zh: './assets/ach-emblem-zh-cf4b7e61.webp',
    en: './assets/ach-emblem-en-dbece618.webp',
  };

  const I18N = {
    zh: {
      eyebrowMode: 'DOTA 2 · 暗黑狂欢 · 迷乱奇境',
      posterTitle: '迷乱奇境 · 成就墙',
      posterSub: '点击任意圆形图标点亮或熄灭收藏，进度自动保存在当前浏览器',
      totalLabel: '总收集进度',
      shareBtn: '生成分享图',
      shareGenerating: '生成分享图中…',
      resetBtn: '清空进度',
      resetConfirm: '再次点击确认清空',
      secHeroes: '英雄',
      secSouvenirs: '纪念品',
      secAntiques: '古董',
      secHeroesTitle: '英雄展示墙',
      secSouvenirsTitle: '纪念品展示墙',
      secAntiquesTitle: '古董展示墙',
      linkCountHero: (n) => `适用 ${n}`,
      linkCountItem: (n) => `可用 ${n}`,
      litWord: '已点亮',
      unlitWord: '未点亮',
      modalTitle: '成就墙分享图',
      modalHint: '已按当前点亮状态生成高清长图，支持直接下载或复制到剪贴板',
      downloadBtn: '下载 PNG',
      copyBtn: '复制图片',
      copiedBtn: '已复制 ✓',
      copyFailed: '当前浏览器不支持直接复制图片，请点击下载',
      closeBtn: '关闭',
      shareFooterSite: 'highestop.github.io/dota2-midway-of-madness',
      shareFileName: 'midway-of-madness-achievements.png',
      patchText: (m) => `${(m && m.patch) || '7.42a'} 版本`,
      svKind: { specific: '专属', hybrid: '共享', flex: '通用' },
    },
    en: {
      eyebrowMode: 'Dark Carnival · Midway of Madness',
      posterTitle: 'Midway of Madness · Achievement Wall',
      posterSub: 'Click any circular badge to light it up or dim it — progress is saved locally in your browser.',
      totalLabel: 'Overall Progress',
      shareBtn: 'Share Image',
      shareGenerating: 'Generating…',
      resetBtn: 'Reset',
      resetConfirm: 'Click again to clear',
      secHeroes: 'Heroes',
      secSouvenirs: 'Souvenirs',
      secAntiques: 'Antiques',
      secHeroesTitle: 'Heroes Wall',
      secSouvenirsTitle: 'Souvenirs Wall',
      secAntiquesTitle: 'Antiques Wall',
      linkCountHero: (n) => `${n} Eligible`,
      linkCountItem: (n) => `${n} Usable`,
      litWord: 'Collected',
      unlitWord: 'Uncollected',
      modalTitle: 'Achievement Wall Share Card',
      modalHint: 'High-resolution card generated from your current progress — download or copy directly.',
      downloadBtn: 'Download PNG',
      copyBtn: 'Copy Image',
      copiedBtn: 'Copied ✓',
      copyFailed: 'Clipboard image copy is not supported here — use Download PNG.',
      closeBtn: 'Close',
      shareFooterSite: 'highestop.github.io/dota2-midway-of-madness',
      shareFileName: 'midway-of-madness-achievements.png',
      patchText: (m) => `Patch ${(m && m.patch) || '7.42a'}`,
      svKind: { specific: 'Hero', hybrid: 'Shared', flex: 'Flex' },
    },
  };

  const SVGS = {
    camera: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.2 5.2A1.4 1.4 0 0 1 3.6 3.8h1.5l.9-1.4h4l.9 1.4h1.5a1.4 1.4 0 0 1 1.4 1.4v6.6a1.4 1.4 0 0 1-1.4 1.4H3.6a1.4 1.4 0 0 1-1.4-1.4V5.2z"/><circle cx="8" cy="8.4" r="2.5"/></svg>',
    reset: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.2 7.5a4.8 4.8 0 1 1 1.2 3.8"/><path d="M3.2 4.3v3.2h3.2"/></svg>',
    hero: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="8" cy="5.4" r="2.7"/><path d="M2.8 13.6c.6-2.7 2.4-4 5.2-4s4.6 1.3 5.2 4"/></svg>',
    souvenir: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 4.5h12v2.2a1.5 1.5 0 0 0 0 2.6v2.2H2V9.3a1.5 1.5 0 0 0 0-2.6z"/><path d="M10.2 4.8v6.4" stroke-dasharray="1.2 1.6"/></svg>',
    antique: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5.8 1.8h4.4M6.4 1.8v2.4C4.4 5 3 6.9 3 9.2 3 12.1 5.2 14.2 8 14.2s5-2.1 5-5c0-2.3-1.4-4.2-3.4-5V1.8"/><path d="M3.4 8.2h9.2"/></svg>',
    download: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2.2v8.2M4.8 7.6 8 10.8l3.2-3.2M2.5 13.2h11"/></svg>',
    copy: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5.2" y="5.2" width="8" height="8" rx="1.6"/><path d="M10.8 5.2V3.6A1.4 1.4 0 0 0 9.4 2.2H3.6A1.4 1.4 0 0 0 2.2 3.6v5.8a1.4 1.4 0 0 0 1.4 1.4h1.6"/></svg>',
    close: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8"/></svg>',
  };

  const state = {
    lang: 'zh',
    data: null,
    host: null,
    lit: {
      heroes: new Set(),
      souvenirs: new Set(),
      antiques: new Set(),
    },
    loadedFromStorage: false,
    resetArmed: false,
    resetTimer: 0,
    isGenerating: false,
    modalEl: null,
    modalBlob: null,
    modalObjUrl: '',
    lastRenderedLang: null,
    built: false,
    relations: null,
    badgeEls: { heroes: new Map(), souvenirs: new Map(), antiques: new Map() },
    secEls: { heroes: null, souvenirs: null, antiques: null },
    linkBadges: { heroes: null, souvenirs: null, antiques: null },
    activeSourceEl: null,
    activeLinkedEls: [],
    activeSecFocus: new Set(),
    hoverEnterTimer: 0,
    hoverLeaveTimer: 0,
    pendingHoverBadge: null,
    rafId: 0,
    rafAction: null,
    grayCache: new Map(),
    grayQueue: [],
    grayRunning: false,
  };

  const HOVER_ENTER_MS = 180;
  const HOVER_LEAVE_MS = 120;

  // Bake dimmed grayscale bitmaps once on idle so 246 badges require ZERO live CSS filter passes.
  const bakeCanvas = document.createElement('canvas');
  bakeCanvas.width = 112;
  bakeCanvas.height = 112;
  const bakeCtx = bakeCanvas.getContext('2d', { willReadFrequently: true });
  let supportsWebpEncode = null;

  function bakeGrayDataUrl(img, alignY) {
    if (!bakeCtx || !img || !img.naturalWidth || !img.naturalHeight) return '';
    bakeCtx.clearRect(0, 0, 112, 112);
    const ir = img.naturalWidth / img.naturalHeight;
    let sx = 0, sy = 0, sw = img.naturalWidth, sh = img.naturalHeight;
    if (ir > 1) {
      sw = img.naturalHeight;
      sx = (img.naturalWidth - sw) / 2;
    } else if (ir < 1) {
      sh = img.naturalWidth;
      sy = (img.naturalHeight - sh) * alignY;
    }
    bakeCtx.drawImage(img, sx, sy, sw, sh, 0, 0, 112, 112);
    try {
      const idata = bakeCtx.getImageData(0, 0, 112, 112);
      const p = idata.data;
      for (let i = 0; i < p.length; i += 4) {
        const lum = (0.299 * p[i] + 0.587 * p[i + 1] + 0.114 * p[i + 2]) * 0.42;
        p[i] = lum;
        p[i + 1] = lum * 0.98;
        p[i + 2] = lum * 1.06;
      }
      bakeCtx.putImageData(idata, 0, 0);
      if (supportsWebpEncode === null) {
        const probe = bakeCanvas.toDataURL('image/webp', 0.8);
        supportsWebpEncode = probe.startsWith('data:image/webp');
        if (supportsWebpEncode) return probe;
      }
      return supportsWebpEncode
        ? bakeCanvas.toDataURL('image/webp', 0.8)
        : bakeCanvas.toDataURL('image/jpeg', 0.8);
    } catch (_) {
      return '';
    }
  }

  function applyBadgeBitmap(btn, isLit) {
    const img = btn && btn.querySelector('.ach-orb img');
    if (!img) return;
    const colorSrc = img.dataset.colorSrc;
    if (!colorSrc) return;
    if (isLit) {
      if (img.getAttribute('src') !== colorSrc) img.src = colorSrc;
      img.classList.remove('is-baked-gray');
    } else {
      const graySrc = state.grayCache.get(colorSrc);
      if (graySrc) {
        if (img.getAttribute('src') !== graySrc) img.src = graySrc;
        img.classList.add('is-baked-gray');
      }
    }
  }

  function drainGrayQueue() {
    if (!state.grayQueue.length) {
      state.grayRunning = false;
      return;
    }
    const BATCH = 14;
    let processed = 0;
    while (state.grayQueue.length && processed < BATCH) {
      const item = state.grayQueue.shift();
      const { img, btn, alignY } = item;
      const colorSrc = img.dataset.colorSrc;
      if (!colorSrc) continue;
      let graySrc = state.grayCache.get(colorSrc);
      if (!graySrc) {
        if (!img.complete || !img.naturalWidth) continue;
        graySrc = bakeGrayDataUrl(img, alignY);
        if (graySrc) state.grayCache.set(colorSrc, graySrc);
      }
      if (graySrc && !btn.classList.contains('is-lit')) {
        img.src = graySrc;
        img.classList.add('is-baked-gray');
      }
      processed += 1;
    }
    if (state.grayQueue.length) {
      if ('requestIdleCallback' in window) {
        window.requestIdleCallback(drainGrayQueue, { timeout: 250 });
      } else {
        setTimeout(drainGrayQueue, 16);
      }
    } else {
      state.grayRunning = false;
    }
  }

  function scheduleGrayBake(img, btn, alignY) {
    state.grayQueue.push({ img, btn, alignY });
    if (state.grayRunning) return;
    state.grayRunning = true;
    if ('requestIdleCallback' in window) {
      window.requestIdleCallback(drainGrayQueue, { timeout: 250 });
    } else {
      setTimeout(drainGrayQueue, 16);
    }
  }

  function initGrayscaleBaking() {
    if (!state.host) return;
    state.grayQueue.length = 0;
    state.host.querySelectorAll('.ach-badge').forEach((btn) => {
      const img = btn.querySelector('.ach-orb img');
      if (!img) return;
      const colorSrc = img.dataset.colorSrc;
      if (!colorSrc) return;
      const alignY = btn.dataset.achCat === 'heroes' ? 0.18 : 0.5;
      const cached = state.grayCache.get(colorSrc);
      if (cached) {
        if (!btn.classList.contains('is-lit')) {
          img.src = cached;
          img.classList.add('is-baked-gray');
        }
        return;
      }
      if (img.complete && img.naturalWidth) {
        scheduleGrayBake(img, btn, alignY);
      } else {
        img.addEventListener('load', () => {
          if (!state.grayCache.has(colorSrc)) scheduleGrayBake(img, btn, alignY);
        }, { once: true });
      }
    });
  }

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function tr() {
    return I18N[state.lang] || I18N.zh;
  }

  function itemName(item) {
    return state.lang === 'en' ? (item.nameEn || item.name) : (item.name || item.nameEn);
  }

  function loadProgress(data) {
    if (state.loadedFromStorage) return;
    state.loadedFromStorage = true;
    const valid = {
      heroes: new Set((data.heroes || []).map((x) => x.id)),
      souvenirs: new Set((data.souvenirs || []).map((x) => x.id)),
      antiques: new Set((data.antiques || []).map((x) => x.id)),
    };
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      ['heroes', 'souvenirs', 'antiques'].forEach((cat) => {
        const arr = Array.isArray(parsed && parsed[cat]) ? parsed[cat] : [];
        arr.forEach((id) => {
          if (valid[cat].has(id)) state.lit[cat].add(id);
        });
      });
    } catch (_) {
      // Ignore corrupt or blocked localStorage gracefully.
    }
  }

  function saveProgress() {
    try {
      const payload = {
        heroes: Array.from(state.lit.heroes),
        souvenirs: Array.from(state.lit.souvenirs),
        antiques: Array.from(state.lit.antiques),
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch (_) {
      // Ignore storage quota or private mode restrictions.
    }
  }

  function getCounts() {
    const d = state.data || { heroes: [], souvenirs: [], antiques: [] };
    const hTot = d.heroes.length;
    const sTot = d.souvenirs.length;
    const aTot = d.antiques.length;
    const hLit = state.lit.heroes.size;
    const sLit = state.lit.souvenirs.size;
    const aLit = state.lit.antiques.size;
    const total = hTot + sTot + aTot;
    const lit = hLit + sLit + aLit;
    const pct = total ? Math.round((lit / total) * 100) : 0;
    return { hLit, hTot, sLit, sTot, aLit, aTot, lit, total, pct };
  }

  function updateProgressDom() {
    if (!state.host) return;
    const c = getCounts();
    const setText = (sel, text) => {
      const n = state.host.querySelector(sel);
      if (n) n.textContent = text;
    };
    const setWidth = (sel, ratio) => {
      const n = state.host.querySelector(sel);
      if (n) n.style.width = `${Math.max(0, Math.min(100, ratio * 100)).toFixed(1)}%`;
    };

    setText('[data-ach-total-frac]', `${c.lit} / ${c.total}`);
    setText('[data-ach-total-pct]', `${c.pct}%`);
    setWidth('[data-ach-total-bar]', c.total ? c.lit / c.total : 0);

    setText('[data-ach-stat="heroes"]', `${c.hLit} / ${c.hTot}`);
    setText('[data-ach-stat="souvenirs"]', `${c.sLit} / ${c.sTot}`);
    setText('[data-ach-stat="antiques"]', `${c.aLit} / ${c.aTot}`);

    setText('[data-ach-sec-frac="heroes"]', `${c.hLit} / ${c.hTot}`);
    setText('[data-ach-sec-frac="souvenirs"]', `${c.sLit} / ${c.sTot}`);
    setText('[data-ach-sec-frac="antiques"]', `${c.aLit} / ${c.aTot}`);

    setWidth('[data-ach-sec-bar="heroes"]', c.hTot ? c.hLit / c.hTot : 0);
    setWidth('[data-ach-sec-bar="souvenirs"]', c.sTot ? c.sLit / c.sTot : 0);
    setWidth('[data-ach-sec-bar="antiques"]', c.aTot ? c.aLit / c.aTot : 0);

    const resetBtn = state.host.querySelector('[data-ach-reset]');
    if (resetBtn) {
      resetBtn.disabled = c.lit === 0;
    }
  }

  function badgeTitle(cat, item, isLit) {
    const t = tr();
    const name = itemName(item);
    const status = isLit ? t.litWord : t.unlitWord;
    if (cat === 'souvenirs' && item.kind && t.svKind[item.kind]) {
      return `${name} · ${t.svKind[item.kind]} · ${status}`;
    }
    return `${name} · ${status}`;
  }

  function buildSectionHtml(cat, title, iconSvg, items, isHero) {
    const c = getCounts();
    const litCount = cat === 'heroes' ? c.hLit : (cat === 'souvenirs' ? c.sLit : c.aLit);
    const totCount = items.length;
    const pct = totCount ? (litCount / totCount) * 100 : 0;

    const gridHtml = items.map((item) => {
      const isLit = state.lit[cat].has(item.id);
      const imgUrl = isHero ? item.portrait : item.icon;
      const kindCls = cat === 'souvenirs' && item.kind ? ` kind-${item.kind}` : '';
      const name = itemName(item);
      return `<button type="button" class="ach-badge ach-cat-${cat}${kindCls}${isLit ? ' is-lit' : ''}" data-ach-cat="${cat}" data-ach-id="${esc(item.id)}" aria-pressed="${isLit ? 'true' : 'false'}" title="${esc(badgeTitle(cat, item, isLit))}">
        <span class="ach-orb"><img src="${esc(imgUrl)}" data-color-src="${esc(imgUrl)}" alt="${esc(name)}" loading="lazy" decoding="async"></span>
        <span class="ach-name">${esc(name)}</span>
      </button>`;
    }).join('');

    return `<section class="ach-section ach-sec-${cat}" id="ach-sec-${cat}">
      <div class="ach-sec-head">
        <div class="ach-sec-title-wrap">
          <span class="ach-sec-ico">${iconSvg}</span>
          <h3 class="ach-sec-title">${esc(title)}</h3>
          <span class="ach-link-pill" data-ach-link-pill="${cat}" aria-live="polite"></span>
        </div>
        <div class="ach-sec-progress">
          <span class="ach-sec-bar-track"><span class="ach-sec-bar-fill" data-ach-sec-bar="${cat}" style="width:${pct.toFixed(1)}%"></span></span>
          <span class="ach-sec-frac" data-ach-sec-frac="${cat}">${litCount} / ${totCount}</span>
        </div>
      </div>
      <div class="ach-grid ach-grid-${cat}">${gridHtml}</div>
    </section>`;
  }

  function renderWall() {
    const t = tr();
    const d = state.data;
    const c = getCounts();
    const meta = d.meta || {};
    const datePill = meta.buildDate ? `<span class="ach-meta-pill">${esc(meta.buildDate)}</span>` : '';
    const emblemUrl = EMBLEM_URLS[state.lang] || EMBLEM_URLS.zh;

    state.host.innerHTML = `
      <div class="ach-wall">
        <section class="ach-poster">
          <img class="ach-poster-bg" src="${POSTER_URL}" alt="" decoding="async">
          <div class="ach-poster-inner">
            <div class="ach-poster-copy">
              <div class="ach-eyebrow">
                <span class="ach-meta-pill is-gold">${esc(t.patchText(meta))}</span>
                ${datePill}
                <span class="ach-eyebrow-text">${esc(t.eyebrowMode)}</span>
              </div>
              <h2 class="ach-poster-title">${esc(t.posterTitle)}</h2>
              <p class="ach-poster-sub">${esc(t.posterSub)}</p>
              <div class="ach-total-box">
                <div class="ach-total-row">
                  <span class="ach-total-label">${esc(t.totalLabel)}</span>
                  <span class="ach-total-nums">
                    <strong data-ach-total-frac>${c.lit} / ${c.total}</strong>
                    <span class="ach-total-pct" data-ach-total-pct>${c.pct}%</span>
                  </span>
                </div>
                <div class="ach-total-track">
                  <div class="ach-total-fill" data-ach-total-bar style="width:${c.pct}%"></div>
                </div>
                <div class="ach-stat-pills">
                  <button type="button" class="ach-stat-pill is-heroes" data-ach-jump="heroes">
                    <span class="ach-stat-dot"></span><span>${esc(t.secHeroes)}</span><strong data-ach-stat="heroes">${c.hLit} / ${c.hTot}</strong>
                  </button>
                  <button type="button" class="ach-stat-pill is-souvenirs" data-ach-jump="souvenirs">
                    <span class="ach-stat-dot"></span><span>${esc(t.secSouvenirs)}</span><strong data-ach-stat="souvenirs">${c.sLit} / ${c.sTot}</strong>
                  </button>
                  <button type="button" class="ach-stat-pill is-antiques" data-ach-jump="antiques">
                    <span class="ach-stat-dot"></span><span>${esc(t.secAntiques)}</span><strong data-ach-stat="antiques">${c.aLit} / ${c.aTot}</strong>
                  </button>
                </div>
              </div>
            </div>
            <div class="ach-poster-right">
              <img class="ach-poster-emblem" src="${emblemUrl}" alt="${esc(t.eyebrowMode)}" decoding="async">
              <div class="ach-poster-actions">
                <button type="button" class="ach-share-btn" data-ach-share>
                  ${SVGS.camera}<span>${esc(t.shareBtn)}</span>
                </button>
                <button type="button" class="ach-reset-btn" data-ach-reset ${c.lit === 0 ? 'disabled' : ''}>
                  ${SVGS.reset}<span data-ach-reset-label>${esc(t.resetBtn)}</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        ${buildSectionHtml('heroes', t.secHeroesTitle, SVGS.hero, d.heroes, true)}
        ${buildSectionHtml('souvenirs', t.secSouvenirsTitle, SVGS.souvenir, d.souvenirs, false)}
        ${buildSectionHtml('antiques', t.secAntiquesTitle, SVGS.antique, d.antiques, false)}
      </div>`;

    state.built = true;
    state.lastRenderedLang = state.lang;
    indexDomCaches();
    initGrayscaleBaking();
  }

  function buildRelations(data) {
    if (state.relations) return;
    const heroIdByName = new Map();
    const heroToSouvenirs = new Map();
    const heroToAntiques = new Map();
    const souvenirToHeroes = new Map();
    const antiqueToHeroes = new Map();

    (data.heroes || []).forEach((h) => {
      heroIdByName.set(h.name, h.id);
      if (h.nameEn) heroIdByName.set(h.nameEn, h.id);
      heroToSouvenirs.set(h.id, []);
      heroToAntiques.set(h.id, []);
    });

    (data.souvenirs || []).forEach((sv) => {
      const hIds = [];
      (sv.heroes || []).forEach((hn) => {
        const hid = heroIdByName.get(hn);
        if (hid) {
          hIds.push(hid);
          heroToSouvenirs.get(hid).push(sv.id);
        }
      });
      souvenirToHeroes.set(sv.id, hIds);
    });

    (data.antiques || []).forEach((ant) => {
      const hIds = [];
      (ant.heroes || []).forEach((hn) => {
        const hid = heroIdByName.get(hn);
        if (hid) {
          hIds.push(hid);
          heroToAntiques.get(hid).push(ant.id);
        }
      });
      antiqueToHeroes.set(ant.id, hIds);
    });

    state.relations = { heroToSouvenirs, heroToAntiques, souvenirToHeroes, antiqueToHeroes };
  }

  function indexDomCaches() {
    clearCrossHighlight();
    ['heroes', 'souvenirs', 'antiques'].forEach((cat) => {
      state.badgeEls[cat].clear();
      state.secEls[cat] = state.host.querySelector(`#ach-sec-${cat}`);
      state.linkBadges[cat] = state.host.querySelector(`[data-ach-link-pill="${cat}"]`);
    });
    state.host.querySelectorAll('.ach-badge').forEach((btn) => {
      const cat = btn.dataset.achCat;
      const id = btn.dataset.achId;
      if (cat && id && state.badgeEls[cat]) {
        state.badgeEls[cat].set(id, btn);
      }
    });
  }

  function cancelHoverTimers() {
    if (state.hoverEnterTimer) {
      clearTimeout(state.hoverEnterTimer);
      state.hoverEnterTimer = 0;
    }
    if (state.hoverLeaveTimer) {
      clearTimeout(state.hoverLeaveTimer);
      state.hoverLeaveTimer = 0;
    }
    state.pendingHoverBadge = null;
  }

  function runInRaf(fn) {
    state.rafAction = fn;
    if (state.rafId) return;
    state.rafId = requestAnimationFrame(() => {
      state.rafId = 0;
      const act = state.rafAction;
      state.rafAction = null;
      if (act) act();
    });
  }

  function clearCrossHighlight() {
    cancelHoverTimers();
    if (state.activeSourceEl) {
      state.activeSourceEl.classList.remove('is-hover-source');
      state.activeSourceEl = null;
    }
    if (state.activeLinkedEls.length) {
      for (let i = 0; i < state.activeLinkedEls.length; i += 1) {
        state.activeLinkedEls[i].classList.remove('is-linked');
      }
      state.activeLinkedEls.length = 0;
    }
    if (state.activeSecFocus.size) {
      state.activeSecFocus.forEach((cat) => {
        const pill = state.linkBadges[cat];
        if (pill) {
          pill.classList.remove('is-shown');
          pill.textContent = '';
        }
      });
      state.activeSecFocus.clear();
    }
  }

  function applyCrossHighlightNow(badge) {
    if (!badge || !state.relations) return;
    if (state.activeSourceEl === badge) return;

    const cat = badge.dataset.achCat;
    const id = badge.dataset.achId;
    if (!cat || !id) return;

    const t = tr();
    const nextTargets = [];
    const nextFocusCats = new Set();

    if (cat === 'heroes') {
      nextFocusCats.add('souvenirs');
      nextFocusCats.add('antiques');
      nextTargets.push(['souvenirs', state.relations.heroToSouvenirs.get(id) || [], t.linkCountItem]);
      nextTargets.push(['antiques', state.relations.heroToAntiques.get(id) || [], t.linkCountItem]);
    } else if (cat === 'souvenirs') {
      nextFocusCats.add('heroes');
      nextTargets.push(['heroes', state.relations.souvenirToHeroes.get(id) || [], t.linkCountHero]);
    } else if (cat === 'antiques') {
      nextFocusCats.add('heroes');
      nextTargets.push(['heroes', state.relations.antiqueToHeroes.get(id) || [], t.linkCountHero]);
    }

    // Build next linked element set and diff against previous set to minimize DOM/style churn.
    const nextLinkedSet = new Set();
    const pillUpdates = [];
    for (let i = 0; i < nextTargets.length; i += 1) {
      const [targetCat, ids, labelFn] = nextTargets[i];
      const map = state.badgeEls[targetCat];
      let count = 0;
      for (let j = 0; j < ids.length; j += 1) {
        const el = map.get(ids[j]);
        if (el) {
          nextLinkedSet.add(el);
          count += 1;
        }
      }
      pillUpdates.push([targetCat, count > 0 ? labelFn(count) : '']);
    }

    if (state.activeSourceEl) {
      state.activeSourceEl.classList.remove('is-hover-source');
    }
    badge.classList.add('is-hover-source');
    state.activeSourceEl = badge;

    // Remove .is-linked only from elements no longer linked.
    const prevLinkedSet = new Set(state.activeLinkedEls);
    for (let i = 0; i < state.activeLinkedEls.length; i += 1) {
      const el = state.activeLinkedEls[i];
      if (!nextLinkedSet.has(el)) el.classList.remove('is-linked');
    }
    // Add .is-linked only to newly linked elements.
    const nextArr = [];
    nextLinkedSet.forEach((el) => {
      if (!prevLinkedSet.has(el)) el.classList.add('is-linked');
      nextArr.push(el);
    });
    state.activeLinkedEls = nextArr;

    // Sync section header count pills without touching section layout or 184 sibling badges.
    state.activeSecFocus.forEach((oldCat) => {
      if (!nextFocusCats.has(oldCat)) {
        const pill = state.linkBadges[oldCat];
        if (pill) {
          pill.classList.remove('is-shown');
          pill.textContent = '';
        }
      }
    });
    state.activeSecFocus = nextFocusCats;

    for (let i = 0; i < pillUpdates.length; i += 1) {
      const [targetCat, text] = pillUpdates[i];
      const pill = state.linkBadges[targetCat];
      if (pill) {
        pill.textContent = text;
        pill.classList.toggle('is-shown', Boolean(text));
      }
    }
  }

  function scheduleHoverEnter(badge) {
    if (!badge) return;
    if (state.hoverLeaveTimer) {
      clearTimeout(state.hoverLeaveTimer);
      state.hoverLeaveTimer = 0;
    }
    if (state.activeSourceEl === badge) {
      if (state.hoverEnterTimer) {
        clearTimeout(state.hoverEnterTimer);
        state.hoverEnterTimer = 0;
      }
      state.pendingHoverBadge = null;
      return;
    }
    if (state.pendingHoverBadge === badge && state.hoverEnterTimer) return;
    if (state.hoverEnterTimer) clearTimeout(state.hoverEnterTimer);
    state.pendingHoverBadge = badge;
    state.hoverEnterTimer = setTimeout(() => {
      state.hoverEnterTimer = 0;
      const target = state.pendingHoverBadge;
      state.pendingHoverBadge = null;
      if (target) runInRaf(() => applyCrossHighlightNow(target));
    }, HOVER_ENTER_MS);
  }

  function scheduleHoverClear() {
    if (state.hoverEnterTimer) {
      clearTimeout(state.hoverEnterTimer);
      state.hoverEnterTimer = 0;
    }
    state.pendingHoverBadge = null;
    if (!state.activeSourceEl && !state.activeLinkedEls.length) return;
    if (state.hoverLeaveTimer) return;
    state.hoverLeaveTimer = setTimeout(() => {
      state.hoverLeaveTimer = 0;
      runInRaf(() => clearCrossHighlight());
    }, HOVER_LEAVE_MS);
  }

  function disarmReset() {
    state.resetArmed = false;
    if (state.resetTimer) {
      clearTimeout(state.resetTimer);
      state.resetTimer = 0;
    }
    if (!state.host) return;
    const btn = state.host.querySelector('[data-ach-reset]');
    const lbl = state.host.querySelector('[data-ach-reset-label]');
    if (btn) btn.classList.remove('is-armed');
    if (lbl) lbl.textContent = tr().resetBtn;
  }

  function handleResetClick() {
    if (!state.resetArmed) {
      state.resetArmed = true;
      const btn = state.host.querySelector('[data-ach-reset]');
      const lbl = state.host.querySelector('[data-ach-reset-label]');
      if (btn) btn.classList.add('is-armed');
      if (lbl) lbl.textContent = tr().resetConfirm;
      state.resetTimer = setTimeout(disarmReset, 4000);
      return;
    }
    disarmReset();
    state.lit.heroes.clear();
    state.lit.souvenirs.clear();
    state.lit.antiques.clear();
    saveProgress();
    state.host.querySelectorAll('.ach-badge.is-lit').forEach((btn) => {
      btn.classList.remove('is-lit');
      btn.setAttribute('aria-pressed', 'false');
      applyBadgeBitmap(btn, false);
    });
    updateProgressDom();
  }

  function handleBadgeToggle(btn) {
    const cat = btn.dataset.achCat;
    const id = btn.dataset.achId;
    if (!cat || !id || !state.lit[cat]) return;
    const set = state.lit[cat];
    const nextLit = !set.has(id);
    if (nextLit) set.add(id);
    else set.delete(id);
    btn.classList.toggle('is-lit', nextLit);
    btn.setAttribute('aria-pressed', nextLit ? 'true' : 'false');
    applyBadgeBitmap(btn, nextLit);

    const list = state.data[cat] || [];
    const item = list.find((x) => x.id === id);
    if (item) btn.title = badgeTitle(cat, item, nextLit);

    saveProgress();
    updateProgressDom();
    if (state.resetArmed) disarmReset();
  }

  function bindHostEvents(host) {
    if (host.dataset.achBound === '1') return;
    host.dataset.achBound = '1';
    host.addEventListener('click', (ev) => {
      const badge = ev.target.closest('.ach-badge');
      if (badge) {
        handleBadgeToggle(badge);
        return;
      }
      const jump = ev.target.closest('[data-ach-jump]');
      if (jump) {
        const sec = document.getElementById(`ach-sec-${jump.dataset.achJump}`);
        if (sec) {
          const topOffset = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--stage-top')) || 64;
          const y = sec.getBoundingClientRect().top + window.scrollY - topOffset - 12;
          window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
        }
        return;
      }
      if (ev.target.closest('[data-ach-reset]')) {
        handleResetClick();
        return;
      }
      if (ev.target.closest('[data-ach-share]')) {
        openShareImage();
      }
    });

    // Debounced hover-intent cross-highlighting (avoids DOM/style churn during fast cursor sweeps).
    host.addEventListener('pointerover', (ev) => {
      if (ev.pointerType === 'touch') return;
      const badge = ev.target.closest('.ach-badge');
      if (badge) scheduleHoverEnter(badge);
    });
    host.addEventListener('pointerout', (ev) => {
      if (ev.pointerType === 'touch') return;
      const badge = ev.target.closest('.ach-badge');
      if (!badge) return;
      const next = ev.relatedTarget && ev.relatedTarget.closest ? ev.relatedTarget.closest('.ach-badge') : null;
      if (next !== badge) {
        if (next && host.contains(next)) scheduleHoverEnter(next);
        else scheduleHoverClear();
      }
    });
    host.addEventListener('pointerleave', () => scheduleHoverClear());
    host.addEventListener('focusin', (ev) => {
      const badge = ev.target.closest('.ach-badge');
      if (badge) scheduleHoverEnter(badge);
    });
    host.addEventListener('focusout', (ev) => {
      const next = ev.relatedTarget && ev.relatedTarget.closest ? ev.relatedTarget.closest('.ach-badge') : null;
      if (!next || !host.contains(next)) scheduleHoverClear();
    });
    window.addEventListener('scroll', () => {
      if (state.hoverEnterTimer) {
        clearTimeout(state.hoverEnterTimer);
        state.hoverEnterTimer = 0;
        state.pendingHoverBadge = null;
      }
    }, { passive: true });
  }

  /* ==========================================================================
     High-resolution whole-page share image generator (HTML5 Canvas)
     ========================================================================== */

  function loadImage(url) {
    return new Promise((resolve) => {
      const img = new Image();
      img.decoding = 'async';
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = url;
    });
  }

  function roundRectPath(ctx, x, y, w, h, r) {
    const rad = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.arcTo(x + w, y, x + w, y + h, rad);
    ctx.arcTo(x + w, y + h, x, y + h, rad);
    ctx.arcTo(x, y + h, x, y, rad);
    ctx.arcTo(x, y, x + w, y, rad);
    ctx.closePath();
  }

  function drawCoverImage(ctx, img, dx, dy, dw, dh, alignY = 0.5) {
    if (!img || !img.naturalWidth || !img.naturalHeight) return;
    const ir = img.naturalWidth / img.naturalHeight;
    const dr = dw / dh;
    let sx = 0, sy = 0, sw = img.naturalWidth, sh = img.naturalHeight;
    if (ir > dr) {
      sw = img.naturalHeight * dr;
      sx = (img.naturalWidth - sw) / 2;
    } else {
      sh = img.naturalWidth / dr;
      sy = (img.naturalHeight - sh) * alignY;
    }
    ctx.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);
  }

  function truncateText(ctx, text, maxW) {
    if (ctx.measureText(text).width <= maxW) return text;
    let s = text;
    while (s.length > 1 && ctx.measureText(`${s}…`).width > maxW) {
      s = s.slice(0, -1);
    }
    return `${s}…`;
  }

  // Pixel-accurate dimmed grayscale circle renderer (works identically across Chrome/Firefox/Safari).
  const grayScratch = document.createElement('canvas');
  grayScratch.width = 128;
  grayScratch.height = 128;
  const grayCtx = grayScratch.getContext('2d', { willReadFrequently: true });

  function drawCircleIcon(ctx, img, cx, cy, radius, isLit, alignY, ringColor, glowColor) {
    const diam = radius * 2;
    ctx.save();
    if (isLit) {
      ctx.shadowColor = glowColor;
      ctx.shadowBlur = 16;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fillStyle = '#0e0c14';
      ctx.fill();
      ctx.shadowBlur = 0;
    }

    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.closePath();
    ctx.clip();

    ctx.fillStyle = '#0d0b14';
    ctx.fillRect(cx - radius, cy - radius, diam, diam);

    if (img) {
      if (isLit) {
        drawCoverImage(ctx, img, cx - radius, cy - radius, diam, diam, alignY);
      } else {
        grayCtx.clearRect(0, 0, 128, 128);
        drawCoverImage(grayCtx, img, 0, 0, 128, 128, alignY);
        try {
          const idata = grayCtx.getImageData(0, 0, 128, 128);
          const p = idata.data;
          for (let i = 0; i < p.length; i += 4) {
            const lum = (0.299 * p[i] + 0.587 * p[i + 1] + 0.114 * p[i + 2]) * 0.42;
            p[i] = lum;
            p[i + 1] = lum * 0.98;
            p[i + 2] = lum * 1.06;
          }
          grayCtx.putImageData(idata, 0, 0);
          ctx.drawImage(grayScratch, cx - radius, cy - radius, diam, diam);
        } catch (_) {
          ctx.globalAlpha = 0.35;
          drawCoverImage(ctx, img, cx - radius, cy - radius, diam, diam, alignY);
          ctx.globalAlpha = 1;
        }
      }
    }
    ctx.restore();

    // Crisp outer ring
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, radius - 0.75, 0, Math.PI * 2);
    ctx.lineWidth = isLit ? 2.4 : 1.4;
    ctx.strokeStyle = isLit ? ringColor : 'rgba(255, 255, 255, 0.13)';
    ctx.stroke();
    ctx.restore();
  }

  async function buildShareCanvas() {
    const t = tr();
    const d = state.data;
    const c = getCounts();
    const meta = d.meta || {};
    const fontFamily = '-apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Segoe UI", sans-serif';

    // Preload poster + official emblem + all 246 icons concurrently
    const emblemUrl = EMBLEM_URLS[state.lang] || EMBLEM_URLS.zh;
    const urls = new Set([POSTER_URL, emblemUrl]);
    d.heroes.forEach((x) => urls.add(x.portrait));
    d.souvenirs.forEach((x) => urls.add(x.icon));
    d.antiques.forEach((x) => urls.add(x.icon));

    const imgMap = new Map();
    await Promise.all(Array.from(urls).map(async (u) => {
      const img = await loadImage(u);
      if (img) imgMap.set(u, img);
    }));

    const W = 1280;
    const PAD = 34;
    const CARD_W = W - PAD * 2;
    const POSTER_H = 310;
    const GAP = 22;

    const sections = [
      {
        cat: 'heroes',
        title: t.secHeroesTitle,
        items: d.heroes,
        isHero: true,
        cols: 11,
        radius: 34,
        rowH: 98,
        accent: '#e2bd78',
        accentGlow: 'rgba(226, 189, 120, 0.58)',
        hairline: 'rgba(245, 217, 152, 0.72)',
        litCount: c.hLit,
        totCount: c.hTot,
      },
      {
        cat: 'souvenirs',
        title: t.secSouvenirsTitle,
        items: d.souvenirs,
        isHero: false,
        cols: 12,
        radius: 29,
        rowH: 88,
        accent: '#b79cf7',
        accentGlow: 'rgba(183, 156, 247, 0.52)',
        hairline: 'rgba(183, 156, 247, 0.72)',
        litCount: c.sLit,
        totCount: c.sTot,
      },
      {
        cat: 'antiques',
        title: t.secAntiquesTitle,
        items: d.antiques,
        isHero: false,
        cols: 11,
        radius: 32,
        rowH: 96,
        accent: '#e2bd78',
        accentGlow: 'rgba(226, 189, 120, 0.58)',
        hairline: 'rgba(245, 217, 152, 0.72)',
        litCount: c.aLit,
        totCount: c.aTot,
      },
    ];

    const SEC_HEAD_H = 62;
    const SEC_PAD_B = 22;
    let totalH = PAD + POSTER_H + GAP;
    sections.forEach((sec) => {
      sec.rows = Math.ceil(sec.items.length / sec.cols);
      sec.cardH = SEC_HEAD_H + sec.rows * sec.rowH + SEC_PAD_B;
      totalH += sec.cardH + GAP;
    });
    const FOOTER_H = 44;
    totalH += FOOTER_H + 14;

    const SCALE = 1.5;
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(W * SCALE);
    canvas.height = Math.round(totalH * SCALE);
    const ctx = canvas.getContext('2d');
    ctx.scale(SCALE, SCALE);

    // Base dark canvas background with subtle carnival ambient glows
    ctx.fillStyle = '#09080d';
    ctx.fillRect(0, 0, W, totalH);

    const gTop = ctx.createRadialGradient(W * 0.16, 80, 10, W * 0.16, 80, 760);
    gTop.addColorStop(0, 'rgba(226, 189, 120, 0.08)');
    gTop.addColorStop(1, 'rgba(9, 8, 13, 0)');
    ctx.fillStyle = gTop;
    ctx.fillRect(0, 0, W, 900);

    const gRight = ctx.createRadialGradient(W * 0.88, 220, 10, W * 0.88, 220, 680);
    gRight.addColorStop(0, 'rgba(130, 96, 200, 0.09)');
    gRight.addColorStop(1, 'rgba(9, 8, 13, 0)');
    ctx.fillStyle = gRight;
    ctx.fillRect(0, 0, W, 900);

    // ---- 1. Poster Banner ----
    let y = PAD;
    ctx.save();
    roundRectPath(ctx, PAD, y, CARD_W, POSTER_H, 22);
    ctx.clip();
    ctx.fillStyle = '#14111c';
    ctx.fillRect(PAD, y, CARD_W, POSTER_H);
    const posterImg = imgMap.get(POSTER_URL);
    if (posterImg) {
      drawCoverImage(ctx, posterImg, PAD, y, CARD_W, POSTER_H, 0.24);
    }
    const scrim = ctx.createLinearGradient(PAD, y, PAD + CARD_W, y);
    scrim.addColorStop(0, 'rgba(9, 8, 14, 0.92)');
    scrim.addColorStop(0.46, 'rgba(11, 10, 18, 0.78)');
    scrim.addColorStop(0.76, 'rgba(11, 10, 18, 0.34)');
    scrim.addColorStop(1, 'rgba(9, 8, 14, 0.24)');
    ctx.fillStyle = scrim;
    ctx.fillRect(PAD, y, CARD_W, POSTER_H);
    const bottomScrim = ctx.createLinearGradient(0, y + POSTER_H * 0.55, 0, y + POSTER_H);
    bottomScrim.addColorStop(0, 'rgba(9, 8, 14, 0)');
    bottomScrim.addColorStop(1, 'rgba(9, 8, 14, 0.76)');
    ctx.fillStyle = bottomScrim;
    ctx.fillRect(PAD, y, CARD_W, POSTER_H);
    ctx.restore();

    // Official Dark Carnival emblem on right side of poster
    const emblemImg = imgMap.get(emblemUrl);
    if (emblemImg && emblemImg.naturalWidth && emblemImg.naturalHeight) {
      const ew = 310;
      const eh = ew * (emblemImg.naturalHeight / emblemImg.naturalWidth);
      const ex = PAD + CARD_W - ew - 34;
      const ey = y + (POSTER_H - eh) / 2;
      ctx.save();
      ctx.shadowColor = 'rgba(0, 0, 0, 0.75)';
      ctx.shadowBlur = 22;
      ctx.shadowOffsetY = 8;
      ctx.drawImage(emblemImg, ex, ey, ew, eh);
      ctx.restore();
    }

    // Poster gold border + top sheen
    ctx.save();
    roundRectPath(ctx, PAD + 0.75, y + 0.75, CARD_W - 1.5, POSTER_H - 1.5, 22);
    ctx.lineWidth = 1.6;
    ctx.strokeStyle = 'rgba(226, 189, 120, 0.46)';
    ctx.stroke();
    ctx.restore();

    // Poster text & progress
    const px = PAD + 36;
    let py = y + 36;

    // Patch pill
    const patchLabel = t.patchText(meta);
    ctx.font = `700 13px ${fontFamily}`;
    const patchW = ctx.measureText(patchLabel).width + 22;
    roundRectPath(ctx, px, py, patchW, 26, 13);
    ctx.fillStyle = 'rgba(226, 189, 120, 0.16)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(226, 189, 120, 0.58)';
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.fillStyle = '#f5d998';
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';
    ctx.fillText(patchLabel, px + 11, py + 13.5);

    ctx.font = `600 13px ${fontFamily}`;
    ctx.fillStyle = 'rgba(241, 236, 228, 0.72)';
    ctx.fillText(t.eyebrowMode, px + patchW + 14, py + 13.5);

    // Poster headline
    py += 58;
    const titleGrad = ctx.createLinearGradient(px, py - 24, px, py + 16);
    titleGrad.addColorStop(0, '#fff5dc');
    titleGrad.addColorStop(1, '#e6be74');
    ctx.font = `800 38px ${fontFamily}`;
    ctx.fillStyle = titleGrad;
    ctx.fillText(t.posterTitle, px, py);

    // Overall progress bar
    py += 44;
    const barW = 520;
    ctx.font = `600 14px ${fontFamily}`;
    ctx.fillStyle = '#c8c0d4';
    ctx.fillText(t.totalLabel, px, py);

    const fracStr = `${c.lit} / ${c.total}  (${c.pct}%)`;
    ctx.font = `800 18px ${fontFamily}`;
    ctx.fillStyle = '#f5d998';
    ctx.textAlign = 'right';
    ctx.fillText(fracStr, px + barW, py);
    ctx.textAlign = 'left';

    py += 18;
    roundRectPath(ctx, px, py, barW, 11, 5.5);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
    ctx.fill();
    if (c.total > 0 && c.lit > 0) {
      const fillW = Math.max(12, barW * (c.lit / c.total));
      const fillGrad = ctx.createLinearGradient(px, py, px + barW, py);
      fillGrad.addColorStop(0, '#62d3a4');
      fillGrad.addColorStop(0.55, '#e2bd78');
      fillGrad.addColorStop(1, '#ffd98a');
      roundRectPath(ctx, px, py, fillW, 11, 5.5);
      ctx.fillStyle = fillGrad;
      ctx.fill();
    }

    // 3 category pills inside poster
    py += 30;
    const statItems = [
      { label: t.secHeroes, val: `${c.hLit} / ${c.hTot}`, dot: '#e2bd78' },
      { label: t.secSouvenirs, val: `${c.sLit} / ${c.sTot}`, dot: '#b79cf7' },
      { label: t.secAntiques, val: `${c.aLit} / ${c.aTot}`, dot: '#f5c86b' },
    ];
    let sx = px;
    statItems.forEach((st) => {
      ctx.font = `600 13.5px ${fontFamily}`;
      const lw = ctx.measureText(st.label).width;
      ctx.font = `800 14px ${fontFamily}`;
      const vw = ctx.measureText(st.val).width;
      const pillW = 28 + lw + 10 + vw + 16;
      roundRectPath(ctx, sx, py, pillW, 34, 10);
      ctx.fillStyle = 'rgba(12, 10, 19, 0.78)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
      ctx.lineWidth = 1.1;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(sx + 15, py + 17, 4, 0, Math.PI * 2);
      ctx.fillStyle = st.dot;
      ctx.fill();

      ctx.font = `600 13.5px ${fontFamily}`;
      ctx.fillStyle = '#c8c0d4';
      ctx.fillText(st.label, sx + 26, py + 17.5);

      ctx.font = `800 14px ${fontFamily}`;
      ctx.fillStyle = '#f5f0e8';
      ctx.fillText(st.val, sx + 26 + lw + 10, py + 17.5);

      sx += pillW + 12;
    });

    y += POSTER_H + GAP;

    // ---- 2. Three Wall Sections ----
    const svRing = {
      specific: { ring: '#f0cc84', glow: 'rgba(226, 189, 120, 0.56)' },
      hybrid: { ring: '#c6afff', glow: 'rgba(183, 156, 247, 0.54)' },
      flex: { ring: '#7ee6ba', glow: 'rgba(98, 211, 164, 0.54)' },
    };

    sections.forEach((sec) => {
      // Section card surface
      ctx.save();
      roundRectPath(ctx, PAD, y, CARD_W, sec.cardH, 18);
      ctx.fillStyle = '#14111c';
      ctx.fill();
      ctx.lineWidth = 1.4;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
      ctx.stroke();

      // Subtle top hairline accent
      const hl = ctx.createLinearGradient(PAD + 24, y, PAD + CARD_W - 24, y);
      hl.addColorStop(0, 'rgba(255,255,255,0)');
      hl.addColorStop(0.5, sec.hairline);
      hl.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = hl;
      ctx.fillRect(PAD + 24, y, CARD_W - 48, 1.5);
      ctx.restore();

      // Section header
      const hx = PAD + 26;
      const hy = y + 32;
      ctx.beginPath();
      ctx.arc(hx + 5, hy, 5, 0, Math.PI * 2);
      ctx.fillStyle = sec.accent;
      ctx.fill();

      ctx.font = `800 19px ${fontFamily}`;
      ctx.fillStyle = '#f3eee6';
      ctx.textBaseline = 'middle';
      ctx.textAlign = 'left';
      ctx.fillText(sec.title, hx + 18, hy);

      // Right-side section progress bar + n/m
      const rx = PAD + CARD_W - 26;
      const frac = `${sec.litCount} / ${sec.totCount}`;
      ctx.font = `800 16px ${fontFamily}`;
      ctx.fillStyle = sec.accent;
      ctx.textAlign = 'right';
      ctx.fillText(frac, rx, hy);
      const fw = ctx.measureText(frac).width;

      const miniW = 140;
      const miniX = rx - fw - 16 - miniW;
      roundRectPath(ctx, miniX, hy - 4, miniW, 8, 4);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
      ctx.fill();
      if (sec.totCount > 0 && sec.litCount > 0) {
        roundRectPath(ctx, miniX, hy - 4, Math.max(8, miniW * (sec.litCount / sec.totCount)), 8, 4);
        ctx.fillStyle = sec.accent;
        ctx.fill();
      }

      // Divider below section header
      ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
      ctx.fillRect(PAD + 22, y + SEC_HEAD_H - 8, CARD_W - 44, 1);

      // Draw circular items in fixed order
      const innerPadX = 24;
      const cellW = (CARD_W - innerPadX * 2) / sec.cols;
      const litSet = state.lit[sec.cat];

      sec.items.forEach((item, idx) => {
        const col = idx % sec.cols;
        const row = Math.floor(idx / sec.cols);
        const cx = PAD + innerPadX + cellW * (col + 0.5);
        const cy = y + SEC_HEAD_H + row * sec.rowH + sec.radius + 6;
        const isLit = litSet.has(item.id);
        const img = imgMap.get(sec.isHero ? item.portrait : item.icon);
        let ringColor = sec.accent;
        let glowColor = sec.accentGlow;
        if (sec.cat === 'souvenirs' && item.kind && svRing[item.kind]) {
          ringColor = svRing[item.kind].ring;
          glowColor = svRing[item.kind].glow;
        }
        drawCircleIcon(ctx, img, cx, cy, sec.radius, isLit, sec.isHero ? 0.18 : 0.5, ringColor, glowColor);

        ctx.font = `${isLit ? 700 : 500} 11.5px ${fontFamily}`;
        ctx.fillStyle = isLit ? '#f3eee6' : '#736c82';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        const label = truncateText(ctx, itemName(item), cellW - 8);
        ctx.fillText(label, cx, cy + sec.radius + 7);
      });

      y += sec.cardH + GAP;
    });

    // ---- 3. Footer ----
    const today = new Date().toISOString().slice(0, 10);
    ctx.font = `600 13px ${fontFamily}`;
    ctx.fillStyle = '#8b8399';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(`${t.posterTitle} · ${t.patchText(meta)}`, PAD + 6, y + 14);

    ctx.textAlign = 'right';
    ctx.fillText(`${t.shareFooterSite}  ·  ${today}`, PAD + CARD_W - 6, y + 14);

    return canvas;
  }

  function closeModal() {
    if (state.modalEl) {
      state.modalEl.classList.remove('is-open');
      state.modalEl.hidden = true;
    }
    if (state.modalObjUrl) {
      URL.revokeObjectURL(state.modalObjUrl);
      state.modalObjUrl = '';
    }
    state.modalBlob = null;
  }

  function ensureModal() {
    if (state.modalEl) return state.modalEl;
    const el = document.createElement('div');
    el.className = 'ach-modal';
    el.hidden = true;
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    el.innerHTML = `
      <div class="ach-modal-backdrop" data-ach-modal-close></div>
      <div class="ach-modal-dialog">
        <div class="ach-modal-head">
          <div>
            <h3 class="ach-modal-title" data-ach-m-title></h3>
            <p class="ach-modal-hint" data-ach-m-hint></p>
          </div>
          <button type="button" class="ach-modal-close" data-ach-modal-close aria-label="Close">${SVGS.close}</button>
        </div>
        <div class="ach-modal-body">
          <img class="ach-modal-img" data-ach-m-img alt="">
        </div>
        <div class="ach-modal-foot">
          <span class="ach-modal-msg" data-ach-m-msg></span>
          <div class="ach-modal-btns">
            <button type="button" class="ach-btn-secondary" data-ach-copy>${SVGS.copy}<span data-ach-copy-lbl></span></button>
            <button type="button" class="ach-btn-primary" data-ach-download>${SVGS.download}<span data-ach-dl-lbl></span></button>
          </div>
        </div>
      </div>`;
    document.body.appendChild(el);

    el.addEventListener('click', async (ev) => {
      if (ev.target.closest('[data-ach-modal-close]')) {
        closeModal();
        return;
      }
      if (ev.target.closest('[data-ach-download]')) {
        if (!state.modalObjUrl) return;
        const a = document.createElement('a');
        a.href = state.modalObjUrl;
        a.download = tr().shareFileName;
        document.body.appendChild(a);
        a.click();
        a.remove();
        return;
      }
      if (ev.target.closest('[data-ach-copy]')) {
        const msg = el.querySelector('[data-ach-m-msg]');
        const lbl = el.querySelector('[data-ach-copy-lbl]');
        if (!state.modalBlob || !navigator.clipboard || typeof ClipboardItem === 'undefined') {
          if (msg) msg.textContent = tr().copyFailed;
          return;
        }
        try {
          await navigator.clipboard.write([new ClipboardItem({ 'image/png': state.modalBlob })]);
          if (lbl) lbl.textContent = tr().copiedBtn;
          if (msg) msg.textContent = '';
          setTimeout(() => { if (lbl) lbl.textContent = tr().copyBtn; }, 2200);
        } catch (_) {
          if (msg) msg.textContent = tr().copyFailed;
        }
      }
    });

    document.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape' && state.modalEl && !state.modalEl.hidden) {
        closeModal();
      }
    });

    state.modalEl = el;
    return el;
  }

  async function openShareImage() {
    if (state.isGenerating) return;
    state.isGenerating = true;
    const shareBtn = state.host && state.host.querySelector('[data-ach-share]');
    const shareSpan = shareBtn && shareBtn.querySelector('span');
    if (shareBtn) shareBtn.disabled = true;
    if (shareSpan) shareSpan.textContent = tr().shareGenerating;

    try {
      const canvas = await buildShareCanvas();
      const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
      if (!blob) throw new Error('Canvas export failed');
      const modal = ensureModal();
      if (state.modalObjUrl) URL.revokeObjectURL(state.modalObjUrl);
      state.modalBlob = blob;
      state.modalObjUrl = URL.createObjectURL(blob);

      const t = tr();
      modal.querySelector('[data-ach-m-title]').textContent = t.modalTitle;
      modal.querySelector('[data-ach-m-hint]').textContent = t.modalHint;
      modal.querySelector('[data-ach-copy-lbl]').textContent = t.copyBtn;
      modal.querySelector('[data-ach-dl-lbl]').textContent = t.downloadBtn;
      modal.querySelector('[data-ach-m-msg]').textContent = '';
      const img = modal.querySelector('[data-ach-m-img]');
      img.src = state.modalObjUrl;
      img.alt = t.posterTitle;

      modal.hidden = false;
      requestAnimationFrame(() => modal.classList.add('is-open'));
    } catch (_) {
      // Fail gracefully without crashing UI
    } finally {
      state.isGenerating = false;
      if (shareBtn) shareBtn.disabled = false;
      if (shareSpan) shareSpan.textContent = tr().shareBtn;
    }
  }

  function render(host, opts) {
    state.host = host;
    state.data = opts.data;
    state.lang = opts.lang === 'en' ? 'en' : 'zh';
    loadProgress(state.data);
    buildRelations(state.data);
    bindHostEvents(host);

    if (!state.built || state.lastRenderedLang !== state.lang || !host.firstElementChild) {
      disarmReset();
      renderWall();
    } else {
      updateProgressDom();
    }
  }

  window.MidwayAchievements = {
    render,
    getCounts,
  };
})();
