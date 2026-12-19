(function () {
  'use strict';


  const I18N = {
    zh: {
      htmlLang: 'zh-CN',
      docTitle: '迷乱奇境速查 · 英雄古董、纪念品与技能强化',
      brandTitle: '迷乱奇境速查',
      patchBadge: '7.42a 版本',
      buildBadge: (m) => `数据 ${m.buildDate} · #${m.build}`,
      buildTitle: (m) => `游戏数据对应客户端构建 ${m.build}（${m.buildDate} 更新），点击查看该次更新记录`,
      rosterAria: '选择英雄',
      noHero: '没有匹配的英雄',
      loading: '正在加载英雄与物品图标…',
      loadError: '数据加载失败，请刷新页面重试：',
      tabAntiques: '古董',
      tabSouvenirs: '纪念品',
      tabAugments: '技能',
      tabAchievements: '成就墙',
      rarities: ['普通', '罕见', '稀有', '传说'],
      augCountFmt: (n) => (n ? `${n} 条` : '无词条'),
      emptyAugments: '暂无技能强化词条',
      svAugTitle: '专属强化',
      skillAugSection: '技能强化词条',
      skillSlot: { ultimate: '终极', innate: '先天', scepter: 'A 杖新增', shard: '魔晶新增' },
      modeBadge: { reworked: '奇境重做', changed: '奇境改动', numeric: '数值调整' },
      modeReplaces: (name) => `奇境改动 · 替换常规技能「${name}」`,
      modeNotePrefix: '奇境改动 · ',
      removedSkillsLabel: '奇境模式移除技能：',
      regPrefix: '常规',
      newStatTag: '奇境新增',
      dmgType: { physical: '物理伤害', magical: '魔法伤害', pure: '纯粹伤害' },
      pierceYes: '无视减益免疫',
      pierceNo: '不无视免疫',
      dispel: { yes: '可驱散', strong: '仅强驱散', no: '不可驱散' },
      vitalCd: '冷却',
      vitalMana: '魔法',
      vitalRange: '距离',
      vitalCharges: '充能',
      scepterTitle: '阿哈利姆神杖强化',
      scepterGranted: '阿哈利姆神杖新增技能',
      shardTitle: '阿哈利姆魔晶强化',
      shardGranted: '阿哈利姆魔晶新增技能',
      upgradeChanged: '奇境改动',
      footerSourceTitle: '公开数据来源：',
      footerSrcSteamDb: 'Valve 客户端解包追踪（SteamDB / Patch 7.42a）',
      footerSrcDotaApi: 'Dota 2 官网公开接口',
      footerSrcSteamCdn: 'Steam 公开静态图源',
      footerSrcMomen: '迷乱奇境中文社区图鉴',
      footerDisclaimer: '免责声明：本站为非营利社区参考工具，与 Valve Corporation 无关。Dota 2 及所有相关游戏图像、英雄与物品名称版权均归 Valve Corporation 所有。',
      all: '全部',
      popRecipe: '合成配方',
      popBuildsInto: '还可合成',
      popBasic: '基础物品，无需合成',
      popClose: '关闭',
      popEligibleHeroes: (n) => `适用英雄 · ${n}`,
      precursorBuilds: '可合成',
      svSpecific: '专属',
      svHybrid: '共享',
      svFlex: '通用',
      svKindLabel: { specific: '专属纪念品', hybrid: '共享纪念品', flex: '通用纪念品' },
      backHeroes: '↑ 换英雄',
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
      buildBadge: (m) => `Data ${m.buildDate} · #${m.build}`,
      buildTitle: (m) => `Game data matches client build ${m.build} (updated ${m.buildDate}). Click to view that update.`,
      rosterAria: 'Select hero',
      noHero: 'No matching heroes',
      loading: 'Loading hero portraits and item icons…',
      loadError: 'Failed to load data. Please reload the page: ',
      tabAntiques: 'Antiques',
      tabSouvenirs: 'Souvenirs',
      tabAugments: 'Skills',
      tabAchievements: 'Trophies',
      rarities: ['Common', 'Uncommon', 'Rare', 'Legendary'],
      augCountFmt: (n) => (n ? `${n}` : '0'),
      emptyAugments: 'No skill augments found',
      svAugTitle: 'Souvenir Augments',
      skillAugSection: 'Skill Augments',
      skillSlot: { ultimate: 'Ultimate', innate: 'Innate', scepter: 'Scepter', shard: 'Shard' },
      modeBadge: { reworked: 'Mode Rework', changed: 'Mode Changed', numeric: 'Mode Tuned' },
      modeReplaces: (name) => `Mode Change · Replaces ${name}`,
      modeNotePrefix: 'Mode Change · ',
      removedSkillsLabel: 'Removed in Dark Carnival: ',
      regPrefix: 'Reg',
      newStatTag: 'New',
      dmgType: { physical: 'Physical', magical: 'Magical', pure: 'Pure' },
      pierceYes: 'Pierces Debuff Immunity',
      pierceNo: 'Blocked by Immunity',
      dispel: { yes: 'Dispellable', strong: 'Strong Dispel Only', no: 'Undispellable' },
      vitalCd: 'CD',
      vitalMana: 'Mana',
      vitalRange: 'Range',
      vitalCharges: 'Charges',
      scepterTitle: "Aghanim's Scepter",
      scepterGranted: "Granted by Aghanim's Scepter",
      shardTitle: "Aghanim's Shard",
      shardGranted: "Granted by Aghanim's Shard",
      upgradeChanged: 'Mode Changed',
      footerSourceTitle: 'Public Data Sources:',
      footerSrcSteamDb: 'Valve Client Tracking (SteamDB / Patch 7.42a)',
      footerSrcDotaApi: 'Official Dota 2 Datafeed',
      footerSrcSteamCdn: 'Steam Static Image CDN',
      footerSrcMomen: 'Midway Community Guide',
      footerDisclaimer: 'Disclaimer: Unofficial non-commercial fan reference tool, not affiliated with Valve Corporation. Dota 2 and all related imagery and names are copyright Valve Corporation.',
      all: 'All',
      popRecipe: 'Recipe',
      popBuildsInto: 'Also builds into',
      popBasic: 'Basic item, no recipe',
      popClose: 'Close',
      popEligibleHeroes: (n) => `Eligible Heroes · ${n}`,
      precursorBuilds: 'Builds into',
      svSpecific: 'Hero',
      svHybrid: 'Shared',
      svFlex: 'Flex',
      svKindLabel: { specific: 'Hero-Specific', hybrid: 'Shared', flex: 'Flex Pool' },
      backHeroes: '↑ Heroes',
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
    sparkle: '<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 1.5l1.5 4 4 1.5-4 1.5L8 12.5l-1.5-4-4-1.5 4-1.5L8 1.5z"/><path d="M13 10.5l.6 1.4 1.4.6-1.4.6-.6 1.4-.6-1.4-1.4-.6 1.4-.6.6-1.4z" opacity=".7"/></svg>',
    cd: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="8" cy="8" r="5.8"/><path d="M8 4.6V8l2.4 1.6"/></svg>',
    mana: '<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 2.1C8 2.1 3.6 7 3.6 10a4.4 4.4 0 1 0 8.8 0C12.4 7 8 2.1 8 2.1z"/></svg>',
    range: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><circle cx="8" cy="8" r="4.5"/><path d="M8 1.6v2.2M8 12.2v2.2M1.6 8h2.2M12.2 8h2.2"/></svg>',
    charges: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="4.5" width="7.5" height="7.5" rx="1.6"/><path d="M6 4.5V3.4A1.4 1.4 0 0 1 7.4 2h5.2A1.4 1.4 0 0 1 14 3.4v5.2A1.4 1.4 0 0 1 12.6 10H10"/></svg>',
  };

  // Safely render skill descriptions while preserving <mark class="dc-change"> and <strong> tags.
  function formatSkillRichText(raw) {
    if (!raw) return '';
    const safe = esc(raw)
      .replace(/&lt;mark class=&quot;dc-change&quot;&gt;/g, '<mark class="dc-change">')
      .replace(/&lt;\/mark&gt;/g, '</mark>')
      .replace(/&lt;strong&gt;/g, '<strong>')
      .replace(/&lt;\/strong&gt;/g, '</strong>');
    return safe
      .split(/\n{2,}/)
      .map((para) => `<p>${para.replace(/\n/g, '<br>')}</p>`)
      .join('');
  }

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
    subtab: 'achievements',
  };

  // Remember per-tab scroll positions and sync with browser Back/Forward history.
  const tabScrollMap = new Map();
  let scrollSaveTimer = 0;
  let isRestoringScroll = false;

  function normalizeTab(raw) {
    const k = String(raw || '').toLowerCase();
    if (k === 'achievements' || k === 'skills' || k === 'souvenirs' || k === 'antiques') return k;
    if (k === 'heroes' || k === 'augments') return 'skills';
    return 'achievements';
  }

  function buildHash(heroId, subtab) {
    const tab = normalizeTab(subtab);
    return tab === 'achievements' ? '#tab=achievements' : `#hero=${heroId}&tab=${tab}`;
  }

  function snapshotScrollY() {
    return Math.max(0, Math.round(window.scrollY || window.pageYOffset || 0));
  }

  function saveCurrentScrollToHistory() {
    if (isRestoringScroll || !state.data) return;
    const y = snapshotScrollY();
    tabScrollMap.set(state.subtab, y);
    try {
      const hash = window.location.hash || buildHash(state.selectedHeroId, state.subtab);
      history.replaceState({ heroId: state.selectedHeroId, subtab: state.subtab, scrollY: y }, '', hash);
    } catch (_) {}
  }

  function pushNavHistory(nextHeroId, nextTab, initialScrollY = 0) {
    saveCurrentScrollToHistory();
    try {
      history.pushState(
        { heroId: nextHeroId, subtab: nextTab, scrollY: initialScrollY },
        '',
        buildHash(nextHeroId, nextTab)
      );
    } catch (_) {}
  }

  function restoreScrollY(targetY) {
    const y = Math.max(0, Math.round(targetY || 0));
    isRestoringScroll = true;
    window.scrollTo({ top: y, behavior: 'instant' });
    requestAnimationFrame(() => {
      window.scrollTo({ top: y, behavior: 'instant' });
      setTimeout(() => { isRestoringScroll = false; }, 60);
    });
  }

  const dom = {
    heroTiles: new Map(),   // heroId -> { btn, nameEl, imgEl, hero }
    tabsBound: false,
    tabAntBtn: null,
    tabAntLabel: null,
    tabAntCount: null,
    tabSvBtn: null,
    tabSvLabel: null,
    tabSvCount: null,
    tabAugBtn: null,
    tabAugLabel: null,
    tabAugCount: null,
    tabAchBtn: null,
    tabAchLabel: null,
    achHost: null,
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

  // Data build tag: client build number + date, linking to the tracked game-file update it was taken from.
  function renderBuildPill() {
    const pill = el('build-pill');
    const m = state.data && state.data.meta;
    if (!pill || !m || !m.build) return;
    const tr = t();
    pill.textContent = tr.buildBadge(m);
    pill.title = tr.buildTitle(m);
    pill.href = m.buildUrl;
    pill.hidden = false;
  }

  function applyStaticChromeLanguage() {
    const tr = t();
    document.documentElement.lang = tr.htmlLang;
    document.title = tr.docTitle;
    el('brand-title').textContent = tr.brandTitle;
    el('patch-pill').textContent = tr.patchBadge;
    renderBuildPill();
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

  function bindTabElsOnce() {
    if (dom.tabsBound) return;
    dom.tabAntBtn = el('tab-ant-btn');
    dom.tabAntLabel = el('tab-ant-label');
    dom.tabAntCount = el('tab-ant-count');
    dom.tabSvBtn = el('tab-sv-btn');
    dom.tabSvLabel = el('tab-sv-label');
    dom.tabSvCount = el('tab-sv-count');
    dom.tabAugBtn = el('tab-aug-btn');
    dom.tabAugLabel = el('tab-aug-label');
    dom.tabAugCount = el('tab-aug-count');
    dom.tabAchBtn = el('tab-ach-btn');
    dom.tabAchLabel = el('tab-ach-label');
    dom.tabsBound = true;
  }

  // ---------------------------------------------------------------------------
  // Cascading item popovers: hovering a page item shows a quick preview of its
  // attributes, recipe, and upgrades. Clicking a non-jump item inside a popover
  // (or on a card/workbench) opens the next level and pins the stack so it will
  // not close accidentally on mouseout. Antiques on the current page still jump
  // directly to their card on click.
  // ---------------------------------------------------------------------------
  const MAX_POP_DEPTH = 6;
  const pop = { levels: [], pinned: false, showTimer: 0, hideTimer: 0 };

  function antiqueById(id) {
    if (!state.antById) state.antById = new Map(state.data.antiques.map((a) => [a.id, a]));
    return state.antById.get(id);
  }

  function isCurrentHeroAntique(id) {
    const hero = state.data.heroes.find((h) => h.id === state.selectedHeroId);
    return Boolean(hero && heroAntiques(hero).some((x) => x.id === id));
  }

  function popItemNode(id, qty, inBuildsInto) {
    const a = antiqueById(id);
    const it = a || (state.data.items || {})[id];
    if (!it) return '';
    const label = primaryName(it);
    const unit = a ? a.cost : it.cost;
    const inHero = Boolean(a && isCurrentHeroAntique(id));
    const onPage = Boolean(a && document.getElementById(`ant-${id}`));
    let attrs;
    let extraCls = '';
    if (inBuildsInto && a && !inHero) {
      attrs = ` data-pop-heroes="${esc(id)}" role="button" tabindex="0"`;
    } else if (inHero || onPage) {
      extraCls = ' is-link';
      attrs = ` data-pop-item="${esc(id)}" data-jump-antique="${esc(id)}" role="link" tabindex="0"`;
    } else {
      attrs = ` data-pop-item="${esc(id)}" role="button" tabindex="0"`;
    }
    return `
      <div class="pop-node${a ? ' is-ant' : ''}${extraCls}"${attrs}>
        <div class="pop-icon"><img src="${esc(it.icon)}" alt="" decoding="async">${qty > 1 ? `<span class="qty-badge">×${qty}</span>` : ''}</div>
        <div class="pop-node-name">${esc(label)}</div>
        <div class="gold-tag"><span class="gold-dot"></span>${fmtGold(unit * (qty || 1))}</div>
      </div>`;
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

  // sourceId: the item whose card or popover the hovered icon sits in; it is left out of "Also builds into".
  function buildPopHtml(id, sourceId) {
    const tr = t();
    const a = antiqueById(id);
    const it = a || (state.data.items || {})[id];
    if (!it) return '';
    const plus = '<span class="pop-op">+</span>';

    // 1. Item attributes & effects (shown first, above recipe)
    const statsList = !a ? (state.lang === 'en' ? it.statsEn : it.stats) : null;
    const effectText = a
      ? (state.lang === 'en' ? a.effectEn : a.effect)
      : (state.lang === 'en' ? it.effectEn : it.effect);
    const statsHtml = (statsList && statsList.length)
      ? `<div class="pop-stats">${statsList.map((s) => `<span class="pop-stat">${esc(s)}</span>`).join('')}</div>`
      : '';
    const effectHtml = effectText ? `<div class="pop-effect">${formatEffect(effectText)}</div>` : '';
    const attrsHtml = (statsHtml || effectHtml)
      ? `<div class="pop-section pop-attrs">${statsHtml}${effectHtml}</div>`
      : '';

    // 2. Recipe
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

    // 3. Also builds into: only other Antiques whose recipe uses this item (excluding sourceId).
    const buildsInto = state.data.antiques
      .filter((x) => x.id !== sourceId && x.recipe.slots.some((sl) => (sl.type === 'item' ? [sl.item] : sl.options).some((o) => o.id === id)))
      .sort((x, y) => y.cost - x.cost)
      .map((x) => x.id);
    const buildsHtml = buildsInto.length
      ? `
      <div class="pop-section">
        <div class="pop-label">${esc(tr.popBuildsInto)}</div>
        <div class="pop-flow">${buildsInto.map((u) => popItemNode(u, 1, true)).join('<span class="pop-op is-gap" aria-hidden="true">+</span>')}</div>
      </div>`
      : '';

    return `
      <div class="pop-head">
        <div class="pop-head-icon${a ? ' is-ant' : ''}"><img src="${esc(it.icon)}" alt="" decoding="async"></div>
        <div class="pop-head-text">
          <div class="pop-title">${esc(primaryName(it))}</div>
          <div class="gold-tag"><span class="gold-dot"></span>${fmtGold(it.cost)}</div>
        </div>
        <button type="button" class="pop-close" data-pop-close="1" aria-label="${esc(tr.popClose)}">×</button>
      </div>
      ${attrsHtml}
      <div class="pop-section">
        <div class="pop-label">${esc(tr.popRecipe)}</div>
        ${recipeHtml}
      </div>
      ${buildsHtml}`;
  }

  function popLevelOf(node) {
    if (!node) return -1;
    for (let i = pop.levels.length - 1; i >= 0; i -= 1) {
      if (pop.levels[i].el.contains(node)) return i;
    }
    return -1;
  }

  function setPopPinned(flag) {
    pop.pinned = Boolean(flag);
    pop.levels.forEach((lvl) => lvl.el.classList.toggle('is-pinned', pop.pinned));
  }

  function closePopFrom(startLevel) {
    for (let i = pop.levels.length - 1; i >= startLevel; i -= 1) {
      const lvl = pop.levels[i];
      if (lvl.anchor && i > 0) lvl.anchor.classList.remove('is-pop-active');
      lvl.el.remove();
    }
    if (startLevel < pop.levels.length) pop.levels.length = startLevel;
    if (!pop.levels.length) pop.pinned = false;
  }

  function positionPopLevel(levelIdx, anchor, pEl) {
    const w = pEl.offsetWidth;
    const h = pEl.offsetHeight;
    const gap = 8;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    let left;
    let top;
    let placement = 'below';

    if (levelIdx === 0) {
      const box = anchor.getBoundingClientRect();
      if (box.bottom + gap + h <= vh - gap) {
        top = box.bottom + gap;
        placement = 'below';
        left = Math.max(gap, Math.min(box.left + box.width / 2 - w / 2, vw - w - gap));
      } else if (box.top - gap - h >= gap) {
        top = box.top - gap - h;
        placement = 'above';
        left = Math.max(gap, Math.min(box.left + box.width / 2 - w / 2, vw - w - gap));
      } else if (box.right + gap + w <= vw - gap) {
        left = box.right + gap;
        placement = 'right';
        top = Math.max(gap, Math.min(box.top - 12, vh - h - gap));
      } else if (box.left - gap - w >= gap) {
        left = box.left - gap - w;
        placement = 'left';
        top = Math.max(gap, Math.min(box.top - 12, vh - h - gap));
      } else {
        top = Math.max(gap, Math.min(box.bottom + gap, vh - h - gap));
        placement = 'below';
        left = Math.max(gap, Math.min(box.left + box.width / 2 - w / 2, vw - w - gap));
      }
    } else {
      const parentRect = pop.levels[levelIdx - 1].el.getBoundingClientRect();
      const box = anchor.getBoundingClientRect();
      const sideGap = 6;
      if (parentRect.right + sideGap + w <= vw - gap) {
        left = parentRect.right + sideGap;
        placement = 'right';
        top = Math.max(gap, Math.min(box.top - 12, vh - h - gap));
      } else if (parentRect.left - sideGap - w >= gap) {
        left = parentRect.left - sideGap - w;
        placement = 'left';
        top = Math.max(gap, Math.min(box.top - 12, vh - h - gap));
      } else {
        // Narrow viewport or deep chain: stack below/above the node inside viewport bounds.
        top = box.bottom + sideGap;
        if (top + h > vh - gap && box.top - sideGap - h >= gap) {
          top = box.top - sideGap - h;
          placement = 'above';
        }
        top = Math.max(gap, Math.min(top, vh - h - gap));
        left = Math.max(gap, Math.min(box.left + box.width / 2 - w / 2, vw - w - gap));
      }
    }

    pEl.style.left = `${Math.round(left)}px`;
    pEl.style.top = `${Math.round(top)}px`;
    pEl.style.zIndex = String(100 + levelIdx);
    pEl.dataset.placement = placement;
  }

  function buildHeroesPopHtml(antiqueId) {
    const tr = t();
    const a = antiqueById(antiqueId);
    if (!a) return '';
    const allowed = new Set(a.heroes || []);
    const heroes = state.data.heroes.filter((h) => allowed.has(h.name));
    if (!heroes.length) return '';
    const grid = heroes.map((h) => {
      const label = primaryName(h);
      return `
        <button type="button" class="pop-hero-btn" data-pop-select-hero="${esc(h.id)}" data-pop-target-antique="${esc(a.id)}" title="${esc(label)}">
          <div class="pop-hero-img"><img src="${esc(h.portrait)}" alt="${esc(label)}" decoding="async"></div>
          <div class="pop-hero-name">${esc(label)}</div>
        </button>`;
    }).join('');
    return `
      <div class="pop-head">
        <div class="pop-head-icon is-ant"><img src="${esc(a.icon)}" alt="" decoding="async"></div>
        <div class="pop-head-text">
          <div class="pop-title">${esc(primaryName(a))}</div>
          <div class="gold-tag"><span class="gold-dot"></span>${fmtGold(a.cost)}</div>
        </div>
        <button type="button" class="pop-close" data-pop-close="1" aria-label="${esc(tr.popClose)}">×</button>
      </div>
      <div class="pop-section">
        <div class="pop-label">${esc(tr.popEligibleHeroes(heroes.length))}</div>
        <div class="pop-hero-grid">${grid}</div>
      </div>`;
  }

  function showPopLevel(levelIdx, anchor, pin) {
    clearTimeout(pop.hideTimer);
    clearTimeout(pop.showTimer);
    if (levelIdx >= MAX_POP_DEPTH) levelIdx = MAX_POP_DEPTH - 1;
    const heroesAntId = anchor.dataset.popHeroes;
    const itemId = heroesAntId || anchor.dataset.popItem;
    if (!itemId) return;

    let sourceId = null;
    if (levelIdx === 0) {
      const owner = anchor.closest('.ant-card');
      sourceId = owner ? owner.id.replace(/^ant-/, '') : null;
    } else if (pop.levels[levelIdx - 1]) {
      sourceId = pop.levels[levelIdx - 1].itemId;
    }

    if (pop.levels[levelIdx] && pop.levels[levelIdx].anchor === anchor) {
      if (pin) setPopPinned(true);
      return;
    }

    const html = heroesAntId ? buildHeroesPopHtml(heroesAntId) : buildPopHtml(itemId, sourceId);
    if (!html) return;

    closePopFrom(levelIdx);

    const pEl = document.createElement('div');
    pEl.className = 'item-pop';
    pEl.dataset.popLevel = String(levelIdx);
    pEl.setAttribute('role', 'tooltip');
    pEl.innerHTML = html;
    document.body.appendChild(pEl);

    if (levelIdx > 0) anchor.classList.add('is-pop-active');
    pop.levels.push({ el: pEl, anchor, itemId, sourceId });
    if (pin || pop.pinned) setPopPinned(true);
    positionPopLevel(levelIdx, anchor, pEl);
    pEl.classList.add('is-open');
  }

  function hidePop() {
    clearTimeout(pop.showTimer);
    clearTimeout(pop.hideTimer);
    closePopFrom(0);
  }

  window.__hideItemPop = hidePop;

  function selectHeroAntiques(heroId, antiqueId) {
    if (!state.data.heroes.some((h) => h.id === heroId)) return;
    hidePop();
    pushNavHistory(heroId, 'antiques', 0);
    state.selectedHeroId = heroId;
    state.subtab = 'antiques';
    updateHeroRosterState();
    revealActiveHero();
    renderStage();
    if (antiqueId) {
      requestAnimationFrame(() => jumpToAntique(antiqueId));
    }
  }

  function flashElement(node) {
    if (!node) return;
    node.classList.remove('is-flash');
    void node.offsetWidth;
    node.classList.add('is-flash');
    clearTimeout(node._flashTimer);
    node._flashTimer = setTimeout(() => node.classList.remove('is-flash'), 1600);
  }

  function jumpToAntique(id) {
    if (state.subtab !== 'antiques') {
      state.subtab = 'antiques';
      renderStage();
    }
    const card = document.getElementById(`ant-${id}`);
    if (!card || !el('stage-content').contains(card)) return;
    hidePop();
    const offset = stickyMetrics.stageTop + 12;
    window.scrollTo({ top: card.getBoundingClientRect().top + window.scrollY - offset, behavior: 'smooth' });
    flashElement(card);
  }

  function jumpToSouvenir(id) {
    if (state.subtab !== 'souvenirs') {
      state.subtab = 'souvenirs';
      renderStage();
    }
    const card = document.getElementById(`sv-${id}`);
    if (!card || !el('stage-content').contains(card)) return;
    hidePop();
    const offset = stickyMetrics.stageTop + 12;
    window.scrollTo({ top: card.getBoundingClientRect().top + window.scrollY - offset, behavior: 'smooth' });
    flashElement(card);
  }

  function navigateFromAchievement(opts) {
    if (!opts) return;
    const { heroId, tab, targetId } = opts;
    const nextHeroId = (heroId && state.data.heroes.some((h) => h.id === heroId)) ? heroId : state.selectedHeroId;
    const normTab = normalizeTab(tab);
    const nextTab = (normTab === 'souvenirs' || normTab === 'antiques' || normTab === 'skills') ? normTab : 'skills';
    pushNavHistory(nextHeroId, nextTab, 0);
    state.selectedHeroId = nextHeroId;
    state.subtab = nextTab;
    updateHeroRosterState();
    renderStage();
    measureStickyTopbar();
    requestAnimationFrame(() => {
      revealActiveHero();
      if (state.subtab === 'souvenirs' && targetId) {
        jumpToSouvenir(targetId);
      } else if (state.subtab === 'antiques' && targetId) {
        jumpToAntique(targetId);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        const tile = dom.heroTiles.get(state.selectedHeroId);
        if (tile && tile.btn) flashElement(tile.btn);
      }
    });
  }

  function jumpToSkill(id) {
    const card = document.getElementById(`skill-${id}`);
    if (!card || !el('stage-content').contains(card)) return;
    const offset = stickyMetrics.stageTop + 12;
    window.scrollTo({ top: card.getBoundingClientRect().top + window.scrollY - offset, behavior: 'smooth' });
    flashElement(card);
  }

  function isPinnablePageAnchor(node) {
    if (!node || !node.hasAttribute('data-pop-item') || node.hasAttribute('data-jump-antique')) return false;
    return node.matches('.recipe-node, .ant-builds-chip.is-static, .sim-wb-item');
  }

  function activatePopNode(inLvl, anchor) {
    setPopPinned(true);
    if (pop.levels[inLvl + 1] && pop.levels[inLvl + 1].anchor === anchor) {
      closePopFrom(inLvl + 1);
    } else {
      showPopLevel(inLvl + 1, anchor, true);
    }
  }

  function bindPopEvents() {
    document.addEventListener('pointerover', (ev) => {
      if (ev.pointerType === 'touch') return;
      const inLvl = popLevelOf(ev.target);
      if (inLvl >= 0) {
        // Inside an open popover, hovering keeps it alive; nested levels open on click only.
        clearTimeout(pop.hideTimer);
        return;
      }
      if (pop.pinned) return;

      const anchor = ev.target.closest('[data-pop-item]');
      if (!anchor) return;
      clearTimeout(pop.hideTimer);
      if (pop.levels[0] && pop.levels[0].anchor === anchor) return;
      clearTimeout(pop.showTimer);
      pop.showTimer = setTimeout(() => showPopLevel(0, anchor, false), 90);
    });

    document.addEventListener('pointerout', (ev) => {
      if (ev.pointerType === 'touch' || pop.pinned) return;
      const fromInPop = popLevelOf(ev.target) >= 0;
      const fromAnchor = ev.target.closest('[data-pop-item]');
      if (!fromInPop && !fromAnchor) return;
      const to = ev.relatedTarget;
      if (to && (popLevelOf(to) >= 0 || (pop.levels[0] && pop.levels[0].anchor && pop.levels[0].anchor.contains(to)))) return;
      clearTimeout(pop.showTimer);
      pop.hideTimer = setTimeout(hidePop, 240);
    });

    document.addEventListener('click', (ev) => {
      const inLvl = popLevelOf(ev.target);
      if (inLvl >= 0) {
        if (ev.target.closest('[data-pop-close]')) {
          closePopFrom(inLvl);
          return;
        }
        const heroBtn = ev.target.closest('[data-pop-select-hero]');
        if (heroBtn && pop.levels[inLvl].el.contains(heroBtn)) {
          selectHeroAntiques(heroBtn.dataset.popSelectHero, heroBtn.dataset.popTargetAntique);
          return;
        }
        const node = ev.target.closest('[data-pop-item], [data-pop-heroes]');
        if (node && pop.levels[inLvl].el.contains(node) && !node.hasAttribute('data-jump-antique')) {
          activatePopNode(inLvl, node);
        }
        return;
      }

      const pageAnchor = ev.target.closest('[data-pop-item]');
      if (isPinnablePageAnchor(pageAnchor)) {
        if (pop.pinned && pop.levels[0] && pop.levels[0].anchor === pageAnchor) {
          hidePop();
        } else {
          showPopLevel(0, pageAnchor, true);
        }
      }
    });

    document.addEventListener('pointerdown', (ev) => {
      if (!pop.levels.length) return;
      if (popLevelOf(ev.target) >= 0) return;
      const pageAnchor = ev.target.closest('[data-pop-item]');
      if (isPinnablePageAnchor(pageAnchor)) return;
      if (!pop.pinned && pageAnchor) return;
      hidePop();
    });

    document.addEventListener('focusin', (ev) => {
      if (pop.pinned) return;
      const anchor = ev.target.closest && ev.target.closest('[data-pop-item]');
      if (anchor && popLevelOf(anchor) < 0) showPopLevel(0, anchor, false);
    });

    document.addEventListener('focusout', (ev) => {
      if (!pop.levels.length || pop.pinned) return;
      const to = ev.relatedTarget;
      if (to && (popLevelOf(to) >= 0 || (to.closest && to.closest('[data-pop-item]')))) return;
      if (ev.target.closest && (ev.target.closest('[data-pop-item]') || popLevelOf(ev.target) >= 0)) hidePop();
    });

    document.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape') { hidePop(); return; }
      if (ev.key !== 'Enter' && ev.key !== ' ') return;
      const j = ev.target.closest && ev.target.closest('[data-jump-antique][role="link"]');
      if (j) { ev.preventDefault(); jumpToAntique(j.dataset.jumpAntique); return; }
      const n = ev.target.closest && ev.target.closest('.pop-node[data-pop-item]:not([data-jump-antique]), .pop-node[data-pop-heroes]');
      if (n) {
        const inLvl = popLevelOf(n);
        if (inLvl >= 0) { ev.preventDefault(); activatePopNode(inLvl, n); }
      }
    });

    window.addEventListener('scroll', () => { if (pop.levels.length && !pop.pinned) hidePop(); }, { passive: true });
    window.addEventListener('resize', () => { if (pop.levels.length) hidePop(); });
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
        const buildsHtml = isPrecursor && (a.upgradesInto || []).length
          ? `<div class="ant-builds"><span class="ant-builds-label">${esc(tr.precursorBuilds)}</span>${a.upgradesInto
              .map((u) => (onPage.has(u.id)
                ? `<button type="button" class="ant-builds-chip" data-pop-item="${esc(u.id)}" data-jump-antique="${esc(u.id)}"><img src="${esc(u.icon)}" alt="" decoding="async">${esc(primaryName(u))}</button>`
                : `<span class="ant-builds-chip is-static" data-pop-item="${esc(u.id)}"><img src="${esc(u.icon)}" alt="" decoding="async">${esc(primaryName(u))}</span>`))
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
              <div class="item-title">${esc(primaryName(a))}</div>
            </div>
            ${buildsHtml}
          </div>
          <div>${renderRecipeFlow(a.recipe)}</div>
          <div class="effect-box">${formatEffect(effectText)}</div>`;
        cards.push(card);
        root.appendChild(card);
      });
      root.appendChild(emptyEl);
    } else if (subtab === 'skills') {
      root.className = 'augments-panel';
      const gridEl = document.createElement('div');
      gridEl.className = 'skills-grid';
      emptyEl.style.gridColumn = '1 / -1';
      emptyEl.textContent = tr.emptyAugments;

      const augSkills = (state.data.skillAugments && state.data.skillAugments[hero.id]) || [];
      const augBySkillId = new Map(augSkills.map((sk) => [sk.id, sk.augments || []]));
      const abilities = (state.data.heroAbilities && state.data.heroAbilities[hero.id]) || augSkills;
      const scepterIcon = state.data.meta && state.data.meta.scepterIcon;
      const shardIcon = state.data.meta && state.data.meta.shardIcon;

      // Top HUD skill-bar quick-jump strip with distinct visual styling for Innate / Regular / Shard / Scepter
      if (abilities.length) {
        const nav = document.createElement('nav');
        nav.className = 'skill-bar-nav';
        nav.setAttribute('aria-label', tr.tabAugments);
        nav.innerHTML = abilities.map((sk) => {
          const md = sk.modeDiff || null;
          const slot = sk.slot || 'basic';
          const keyLabel = sk.hotkey || (slot === 'innate' ? tr.skillSlot.innate : '');
          const keyCls = sk.hotkey ? `is-key origin-${esc(slot)}` : 'is-innate';
          const originBadge = (slot === 'scepter' || slot === 'shard')
            ? `<span class="skill-bar-origin origin-${esc(slot)}">${esc(tr.skillSlot[slot])}</span>`
            : '';
          const diffDot = md ? `<span class="skill-bar-dot mode-${esc(md.kind)}" aria-hidden="true"></span>` : '';
          return `<button type="button" class="skill-bar-btn origin-${esc(slot)}${md ? ` has-diff mode-${esc(md.kind)}` : ''}" data-jump-skill="${esc(sk.id)}" title="${esc(primaryName(sk))}">
            <span class="skill-bar-ico"><img src="${esc(sk.icon)}" alt="" decoding="async">${diffDot}</span>
            <span class="skill-bar-meta">
              ${keyLabel ? `<span class="skill-bar-key ${keyCls}">${esc(keyLabel)}</span>` : ''}
              <span class="skill-bar-name">${esc(primaryName(sk))}</span>
              ${originBadge}
            </span>
          </button>`;
        }).join('');
        root.appendChild(nav);
      }

      const removedList = (state.data.removedAbilities && state.data.removedAbilities[hero.id]) || [];
      if (removedList.length) {
        const notice = document.createElement('div');
        notice.className = 'removed-skills-banner';
        const names = removedList.map((r) => primaryName(r)).join('、');
        notice.innerHTML = `<span class="removed-skills-dot" aria-hidden="true"></span><span><strong>${esc(tr.removedSkillsLabel)}</strong>${esc(names)}</span>`;
        root.appendChild(notice);
      }

      abilities.forEach((sk) => {
        const augments = augBySkillId.get(sk.id) || sk.augments || [];
        const md = sk.modeDiff || null;
        const slot = sk.slot || 'basic';
        const card = document.createElement('article');
        const diffCls = md ? (md.kind === 'reworked' ? ' has-mode-diff is-reworked' : ' has-mode-diff') : '';
        card.className = `skill-card origin-${slot}${diffCls}`;
        card.id = `skill-${sk.id}`;
        card.dataset.filterKey = 'all';

        // Header tags (hotkey keycap + origin slot badge + Dark Carnival mode diff badge)
        const keycapHtml = sk.hotkey ? `<span class="skill-keycap origin-${esc(slot)}">${esc(sk.hotkey)}</span>` : '';
        const tags = [];
        if (slot !== 'basic' && tr.skillSlot[slot]) {
          const originIco = slot === 'scepter' && scepterIcon
            ? `<img class="skill-tag-ico" src="${esc(scepterIcon)}" alt="" decoding="async">`
            : (slot === 'shard' && shardIcon ? `<img class="skill-tag-ico" src="${esc(shardIcon)}" alt="" decoding="async">` : '');
          tags.push(`<span class="skill-tag slot-${esc(slot)}">${originIco}${esc(tr.skillSlot[slot])}</span>`);
        }
        if (md && tr.modeBadge[md.kind]) {
          tags.push(`<span class="skill-tag mode-${esc(md.kind)}">${esc(tr.modeBadge[md.kind])}</span>`);
        }
        const tagsHtml = tags.length ? `<div class="skill-tags">${tags.join('')}</div>` : '';

        // Mode diff callout (replaces regular skill / summary note)
        const diffNotes = [];
        if (md && md.replaces) {
          const repName = state.lang === 'en' ? (md.replacesEn || md.replaces) : md.replaces;
          diffNotes.push(tr.modeReplaces(repName));
        }
        if (md && md.note) {
          const noteText = state.lang === 'en' ? (md.noteEn || md.note) : md.note;
          diffNotes.push(`${tr.modeNotePrefix}${noteText}`);
        }
        const diffBannerHtml = diffNotes.length
          ? `<div class="skill-diff-banner">${diffNotes.map((n) => `<span>${esc(n)}</span>`).join('')}</div>`
          : '';

        // Skill description with <mark class="dc-change"> highlights
        const rawDesc = state.lang === 'en' ? (sk.descEn || sk.desc) : (sk.desc || sk.descEn);
        const descHtml = rawDesc ? `<div class="skill-desc">${formatSkillRichText(rawDesc)}</div>` : '';

        // Meta & vitals & base stats
        const m = sk.meta || {};
        const metaChips = [];
        const behList = state.lang === 'en' ? (m.behaviorEn || []) : (m.behavior || []);
        if (behList.length) metaChips.push(`<span class="skill-meta-chip">${esc(behList.join(' · '))}</span>`);
        if (m.damageType && tr.dmgType[m.damageType]) {
          metaChips.push(`<span class="skill-meta-chip dmg-${esc(m.damageType)}">${esc(tr.dmgType[m.damageType])}</span>`);
        }
        if (m.pierceImmunity !== undefined && m.pierceImmunity !== null) {
          metaChips.push(`<span class="skill-meta-chip${m.pierceImmunity ? ' is-pierce' : ''}">${esc(m.pierceImmunity ? tr.pierceYes : tr.pierceNo)}</span>`);
        }
        if (m.dispellable && tr.dispel[m.dispellable]) {
          metaChips.push(`<span class="skill-meta-chip">${esc(tr.dispel[m.dispellable])}</span>`);
        }

        const v = sk.vitals || {};
        const vitalItems = [];
        const pushVital = (obj, cls, svg, label) => {
          if (!obj || !obj.val) return;
          const regHtml = obj.reg ? `<span class="skill-reg-val">${esc(tr.regPrefix)} ${esc(obj.reg)}</span>` : '';
          vitalItems.push(`<span class="skill-vital ${cls}${obj.reg ? ' is-diff' : ''}" title="${esc(label)}">${svg}<span class="skill-vital-val">${esc(obj.val)}</span>${regHtml}</span>`);
        };
        pushVital(v.cooldown, 'v-cd', UI_SVGS.cd, tr.vitalCd);
        pushVital(v.mana, 'v-mana', UI_SVGS.mana, tr.vitalMana);
        pushVital(v.castRange, 'v-range', UI_SVGS.range, tr.vitalRange);
        pushVital(v.charges, 'v-charges', UI_SVGS.charges, tr.vitalCharges);

        const statList = sk.stats || [];
        const statsRowsHtml = statList.map((st) => {
          const k = state.lang === 'en' ? (st.labelEn || st.label) : (st.label || st.labelEn);
          const diffBadge = st.reg
            ? `<span class="skill-reg-val">${esc(tr.regPrefix)} ${esc(st.reg)}</span>`
            : (st.isNew ? `<span class="skill-new-tag">${esc(tr.newStatTag)}</span>` : '');
          const isDiff = Boolean(st.reg || st.isNew);
          return `<div class="skill-stat-row${isDiff ? ' is-diff' : ''}"><span class="skill-stat-k">${esc(k)}</span><span class="skill-stat-v"><span class="skill-stat-num">${esc(st.val)}</span>${diffBadge}</span></div>`;
        }).join('');

        const infoBoxHtml = (metaChips.length || vitalItems.length || statsRowsHtml)
          ? `<div class="skill-info-box">
              ${metaChips.length ? `<div class="skill-meta-chips">${metaChips.join('')}</div>` : ''}
              ${vitalItems.length ? `<div class="skill-vitals">${vitalItems.join('')}</div>` : ''}
              ${statsRowsHtml ? `<div class="skill-stats-list">${statsRowsHtml}</div>` : ''}
            </div>`
          : '';

        // Aghanim's Scepter & Aghanim's Shard upgrade blocks
        const renderUpgrade = (up, kind, iconUrl) => {
          if (!up) return '';
          const title = kind === 'scepter'
            ? (up.granted ? tr.scepterGranted : tr.scepterTitle)
            : (up.granted ? tr.shardGranted : tr.shardTitle);
          const upDescRaw = state.lang === 'en' ? (up.descEn || up.desc) : (up.desc || up.descEn);
          const showBody = Boolean(upDescRaw) && !(up.granted && upDescRaw === rawDesc);
          const iconHtml = iconUrl ? `<img class="skill-up-icon" src="${esc(iconUrl)}" alt="" decoding="async">` : '';
          const chgBadge = up.changed ? `<span class="skill-up-chg">${esc(tr.upgradeChanged)}</span>` : '';
          return `<div class="skill-upgrade is-${kind}${up.changed ? ' is-changed' : ''}">
            <div class="skill-up-head">${iconHtml}<span class="skill-up-title">${esc(title)}</span>${chgBadge}</div>
            ${showBody ? `<div class="skill-up-desc">${formatSkillRichText(upDescRaw)}</div>` : ''}
          </div>`;
        };
        const upgradesHtml = renderUpgrade(sk.scepter, 'scepter', scepterIcon) + renderUpgrade(sk.shard, 'shard', shardIcon);

        // Skill augments section (stacked vertically below skill info inside the card, with hover rarity tooltips)
        const augRowsHtml = augments
          .map((aug) => {
            const statRows = aug.stats
              .map((st) => {
                const lbl = state.lang === 'en' ? st.labelEn : st.label;
                const pills = st.tiers
                  .map((val, idx) => {
                    if (!val) return '';
                    const rName = tr.rarities[idx] || '';
                    return `<span class="tier-pill t${idx}" tabindex="0" aria-label="${esc(rName)} ${esc(val)}">${esc(val)}<span class="tier-tip t${idx}" role="tooltip">${esc(rName)}</span></span>`;
                  })
                  .join('');
                return `<div class="aug-stat-row"><span class="aug-stat-label">${esc(lbl)}</span><div class="tier-pills">${pills}</div></div>`;
              })
              .join('');
            return `<div class="aug-item">${statRows}</div>`;
          })
          .join('');

        const augSectionHtml = augRowsHtml
          ? `<div class="skill-aug-section">
              <div class="skill-aug-head">
                <span class="skill-aug-title">${UI_SVGS.sparkle}<span>${esc(tr.skillAugSection)}</span></span>
                <span class="skill-count-pill">${esc(tr.augCountFmt(augments.length))}</span>
              </div>
              <div class="aug-list">${augRowsHtml}</div>
            </div>`
          : '';

        card.innerHTML = `
          <div class="skill-head">
            <div class="skill-icon"><img src="${esc(sk.icon)}" alt="${esc(primaryName(sk))}" decoding="async"></div>
            <div class="skill-head-text">
              <div class="skill-title-row">${keycapHtml}<div class="item-title">${esc(primaryName(sk))}</div></div>
              ${tagsHtml}
            </div>
          </div>
          ${diffBannerHtml}
          ${descHtml}
          ${infoBoxHtml}
          ${upgradesHtml}
          ${augSectionHtml}`;

        cards.push(card);
        gridEl.appendChild(card);
      });
      gridEl.appendChild(emptyEl);
      root.appendChild(gridEl);
      const entry = { root, cards, emptyEl, subtab };
      dom.panelCache.set(key, entry);
      return entry;
    } else {
      root.className = 'souvenirs-grid';
      emptyEl.style.gridColumn = '1 / -1';
      emptyEl.textContent = tr.emptySouvenirs;
      const heroSvs = state.data.souvenirs.filter((sv) => sv.heroes.includes(hero.name));
      heroSvs.forEach((sv) => {
        const art = document.createElement('article');
        art.className = `sv-card ${sv.kind}`;
        art.id = `sv-${sv.id}`;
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
              </div>
              ${sv.augments.map((aug) => `
                <div class="sv-aug-item">
                  ${aug.stats.map((st) => {
                    const lbl = state.lang === 'en' ? st.labelEn : st.label;
                    const pills = st.tiers.map((val, idx) => {
                      if (!val) return '';
                      const rName = tr.rarities[idx] || '';
                      return `<span class="tier-pill t${idx}" tabindex="0" aria-label="${esc(rName)} ${esc(val)}">${esc(val)}<span class="tier-tip t${idx}" role="tooltip">${esc(rName)}</span></span>`;
                    }).join('');
                    return `<div class="aug-stat-row"><span class="aug-stat-label">${esc(lbl)}</span><div class="tier-pills">${pills}</div></div>`;
                  }).join('')}
                </div>`).join('')}
            </div>` : ''}`;
        cards.push(art);
        root.appendChild(art);
      });
      root.appendChild(emptyEl);
    }

    const entry = { root, cards, emptyEl, subtab };
    dom.panelCache.set(key, entry);
    return entry;
  }

  function updateTopTabs(hero) {
    bindTabElsOnce();
    const tr = t();

    dom.tabAntLabel.textContent = tr.tabAntiques;
    dom.tabSvLabel.textContent = tr.tabSouvenirs;
    dom.tabAugLabel.textContent = tr.tabAugments;
    if (dom.tabAchLabel) dom.tabAchLabel.textContent = tr.tabAchievements;

    const heroAnts = heroAntiques(hero);
    const heroSvs = state.data.souvenirs.filter((sv) => sv.heroes.includes(hero.name));
    const heroSkills = (state.data.skillAugments && state.data.skillAugments[hero.id]) || [];
    const augTotal = heroSkills.reduce((acc, sk) => acc + sk.augments.length, 0);

    dom.tabAntCount.textContent = String(heroAnts.length);
    dom.tabSvCount.textContent = String(heroSvs.length);
    dom.tabAugCount.textContent = String(augTotal);
    dom.tabAntBtn.classList.toggle('active', state.subtab === 'antiques');
    dom.tabSvBtn.classList.toggle('active', state.subtab === 'souvenirs');
    dom.tabAugBtn.classList.toggle('active', state.subtab === 'skills');
    if (dom.tabAchBtn) dom.tabAchBtn.classList.toggle('active', state.subtab === 'achievements');

    const heroAbs = (state.data.heroAbilities && state.data.heroAbilities[hero.id]) || heroSkills;
    preloadUrls(heroAbs.map((sk) => sk.icon));
    preloadUrls(heroSvs.map((sv) => sv.icon));
  }

  function renderStage() {
    hidePop();
    if (window.MidwayAchievements && window.MidwayAchievements.hidePop) {
      window.MidwayAchievements.hidePop();
    }
    const hero = state.data.heroes.find((h) => h.id === state.selectedHeroId) || state.data.heroes[0];
    if (!hero) return;

    updateTopTabs(hero);
    const roster = el('hero-roster');
    if (roster) roster.hidden = state.subtab === 'achievements';
    const stageEl = document.querySelector('.hero-stage');
    if (stageEl) stageEl.classList.toggle('is-achievements', state.subtab === 'achievements');

    const host = el('stage-content');
    if (state.subtab === 'achievements') {
      if (!dom.achHost) {
        dom.achHost = document.createElement('div');
      }
      if (host.firstElementChild !== dom.achHost) {
        host.replaceChildren(dom.achHost);
      }
      if (window.MidwayAchievements) {
        window.MidwayAchievements.render(dom.achHost, {
          data: state.data,
          lang: state.lang,
          onNavigate: navigateFromAchievement,
        });
      }
      return;
    }
    const entry = getOrBuildPanel(hero, state.subtab);
    entry.emptyEl.classList.toggle('is-hidden', entry.cards.length > 0);

    if (host.firstElementChild !== entry.root) {
      host.replaceChildren(entry.root);
    }
  }

  function readHash() {
    const h = window.location.hash || '';
    const m = /hero=([a-z0-9-]+)/i.exec(h);
    const hasHero = Boolean(m && state.data.heroes.some((x) => x.id === m[1]));
    if (hasHero) {
      state.selectedHeroId = m[1];
    }
    const tm = /tab=(antiques|souvenirs|skills|heroes|augments|achievements)/i.exec(h);
    if (tm) state.subtab = normalizeTab(tm[1]);
    else if (hasHero) state.subtab = 'skills';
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
      const jumpSk = ev.target.closest('[data-jump-skill]');
      if (jumpSk) {
        jumpToSkill(jumpSk.dataset.jumpSkill);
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
        const y = snapshotScrollY();
        try {
          history.replaceState({ heroId: state.selectedHeroId, subtab: state.subtab, scrollY: y }, '', buildHash(state.selectedHeroId, state.subtab));
        } catch (_) {}
        updateHeroRosterState();
        revealActiveHero();
        renderStage();
        return;
      }
      const tabBtn = ev.target.closest('[data-subtab]');
      if (tabBtn) {
        const nextTab = tabBtn.dataset.subtab;
        if (nextTab === state.subtab) return;
        const savedY = tabScrollMap.get(nextTab) || 0;
        pushNavHistory(state.selectedHeroId, nextTab, savedY);
        state.subtab = nextTab;
        renderStage();
        measureStickyTopbar();
        if (nextTab !== 'achievements') revealActiveHero();
        restoreScrollY(savedY);
        return;
      }
    });

    window.addEventListener('popstate', (ev) => {
      if (!state.data) return;
      const st = ev.state;
      if (st && st.subtab) {
        if (st.heroId && state.data.heroes.some((x) => x.id === st.heroId)) {
          state.selectedHeroId = st.heroId;
        }
        state.subtab = normalizeTab(st.subtab);
      } else {
        state.subtab = 'achievements';
        readHash();
      }
      const targetY = (st && typeof st.scrollY === 'number')
        ? st.scrollY
        : (tabScrollMap.get(state.subtab) || 0);
      tabScrollMap.set(state.subtab, targetY);
      updateHeroRosterState();
      renderStage();
      measureStickyTopbar();
      if (state.subtab !== 'achievements') revealActiveHero();
      restoreScrollY(targetY);
    });

    window.addEventListener('scroll', () => {
      if (isRestoringScroll || !state.data) return;
      if (scrollSaveTimer) clearTimeout(scrollSaveTimer);
      scrollSaveTimer = setTimeout(() => {
        scrollSaveTimer = 0;
        saveCurrentScrollToHistory();
      }, 120);
    }, { passive: true });
  }

  // Top bar is sticky; measure its visible pinned height for smooth scroll offsets.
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
    if (!topbar) return;
    let queued = false;
    const update = () => {
      queued = false;
      topbar.classList.toggle('is-stuck', window.scrollY > 2);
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
    if ('scrollRestoration' in history) {
      try { history.scrollRestoration = 'manual'; } catch (_) {}
    }
    applyStaticChromeLanguage();
    bindEvents();
    bindPopEvents();
    try {
      state.data = await window.__loadDataJson('CODEX_DATA_URL');
      renderBuildPill();
      readHash();
      try {
        history.replaceState(
          { heroId: state.selectedHeroId, subtab: state.subtab, scrollY: snapshotScrollY() },
          '',
          buildHash(state.selectedHeroId, state.subtab)
        );
      } catch (_) {}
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
