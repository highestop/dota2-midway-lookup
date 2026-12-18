(function () {
  'use strict';

  const SIM_I18N = {
    zh: {
      loading: '正在加载模拟器数据…',
      loadError: '模拟器数据加载失败：',
      scepter: '阿哈利姆神杖',
      scepterShort: 'A 杖',
      shard: '阿哈利姆魔晶',
      shardShort: '魔晶',
      stackMult: '全部叠乘',
      stackAdd: '词条先加算',
      demoBtn: '⚡ 演示配装',
      resetBtn: '清空',
      invTitle: '6 格装备栏',
      emptySlot: '点击选装',
      socketUnit: '槽',
      pickerTitle: '选择装备放入槽位',
      pickerSearch: '搜索装备…',
      catAll: '全部',
      catAntique: '古董',
      catRegular: '常规',
      closePicker: '收起',
      workbenchEmpty: '点击上方任意装备栏选择装备，再点击槽位镶嵌强化词条。',
      removeItem: '卸下',
      emptySocketHint: '点击选择强化词条',
      augPickerTitle: '为槽位选择强化词条',
      groupSupport: '通用 / 物品强化',
      rarityShort: ['普', '罕', '稀', '传'],
      rarityFull: ['普通', '罕见', '稀有', '传说'],
      skillsTitle: '技能实时面板',
      cooldown: '冷却时间',
      manaCost: '魔法消耗',
      castRange: '施法距离',
      level: '等级',
      sec: '秒',
      orderNote: '提示：相邻增幅器仅增幅同一装备内正上方和正下方紧邻的槽位，可用 ↑ / ↓ 调整槽位顺序。',
      itemStatBoosted: (pct) => `属性×${(1 + pct / 100).toFixed(2).replace(/\.00$/, '')}`,
      extraChargeTag: (n) => `+${n} 充能`,
      activeBoostTag: (pct) => `主动 +${pct}%`,
      noChangesHint: '选择装备并给槽位打上词条，或点击「⚡ 演示配装」快速体验。',
    },
    en: {
      loading: 'Loading simulator data…',
      loadError: 'Failed to load simulator data: ',
      scepter: "Aghanim's Scepter",
      scepterShort: 'Scepter',
      shard: "Aghanim's Shard",
      shardShort: 'Shard',
      stackMult: 'Multiplicative',
      stackAdd: 'Additive Augs',
      demoBtn: '⚡ Load Demo',
      resetBtn: 'Reset',
      invTitle: '6-Slot Inventory',
      emptySlot: 'Add Item',
      socketUnit: 's',
      pickerTitle: 'Select Item for Slot',
      pickerSearch: 'Search item…',
      catAll: 'All',
      catAntique: 'Antiques',
      catRegular: 'Regular',
      closePicker: 'Close',
      workbenchEmpty: 'Click any inventory slot above to equip an item, then click a socket to slot an augment.',
      removeItem: 'Remove',
      emptySocketHint: 'Click to choose augment',
      augPickerTitle: 'Choose Augment for Socket',
      groupSupport: 'Item & Support Augments',
      rarityShort: ['C', 'U', 'R', 'L'],
      rarityFull: ['Common', 'Uncommon', 'Rare', 'Legendary'],
      skillsTitle: 'Live Skill Stats',
      cooldown: 'Cooldown',
      manaCost: 'Mana Cost',
      castRange: 'Cast Range',
      level: 'Lv',
      sec: 's',
      orderNote: 'Tip: Adjacent Amplifier boosts only the sockets directly above and below it inside the same item; use ↑ / ↓ to reorder.',
      itemStatBoosted: (pct) => `Stats ×${(1 + pct / 100).toFixed(2).replace(/\.00$/, '')}`,
      extraChargeTag: (n) => `+${n} Charge`,
      activeBoostTag: (pct) => `Active +${pct}%`,
      noChangesHint: 'Equip items and socket augments, or click "⚡ Load Demo" for an instant example.',
    },
  };

  // Crisp bespoke SVG icons for the 5 item/support augments
  const SUPPORT_SVGS = {
    support_adjacent:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18"/><path d="M7 8l5-5 5 5"/><path d="M7 16l5 5 5-5"/></svg>',
    support_all:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4M4.9 4.9l2.8 2.8M16.3 16.3l2.8 2.8M19.1 4.9l-2.8 2.8M7.7 16.3l-2.8 2.8"/></svg>',
    item_stat_bonus:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 22 12 12 22 2 12 12 2"/><path d="M12 8v8M8 12h8"/></svg>',
    item_active_bonus:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
    item_extra_charge:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="6" width="12" height="14" rx="2"/><path d="M8 6V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-2"/><path d="M10 10v6M7 13h6"/></svg>',
  };

  let simDataPromise = null;
  let simData = null;
  const buildsByHero = new Map();

  function getBuild(heroId) {
    if (!buildsByHero.has(heroId)) {
      buildsByHero.set(heroId, {
        scepter: false,
        shard: false,
        stackMode: 'mult',
        slots: [null, null, null, null, null, null],
        activeSlot: 0,
        pickerSlot: null,
        pickerCat: 'all',
        pickerQuery: '',
        augPickerSocket: null, // index inside activeSlot being edited via visual icon picker
      });
    }
    return buildsByHero.get(heroId);
  }

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function fmtNum(v, decimals = 1) {
    if (!Number.isFinite(v)) return '0';
    const r = Number(v.toFixed(decimals));
    return Number.isInteger(r) ? String(r) : String(r);
  }

  function parseNumericTier(str) {
    if (!str) return 0;
    const m = /-?\d+(?:\.\d+)?/.exec(String(str));
    return m ? Math.abs(parseFloat(m[0])) : 0;
  }

  function parseSignedTier(str) {
    if (!str) return 0;
    const m = /-?\d+(?:\.\d+)?/.exec(String(str));
    return m ? parseFloat(m[0]) : 0;
  }

  function loadSimData() {
    if (simData) return Promise.resolve(simData);
    if (!simDataPromise) {
      simDataPromise = fetch(window.__SIM_DATA_URL__)
        .then((r) => r.json())
        .then((d) => {
          simData = d;
          return d;
        });
    }
    return simDataPromise;
  }

  function computeSocketMultipliers(sockets, supportById) {
    const n = sockets.length;
    const mults = new Array(n).fill(1);
    for (let i = 0; i < n; i++) {
      const s = sockets[i];
      if (!s || s.kind !== 'support') continue;
      const def = supportById.get(s.id);
      if (!def) continue;
      const bonusPct = def.tiers[s.tier] || 0;
      if (!bonusPct) continue;
      if (s.id === 'support_adjacent') {
        if (i - 1 >= 0 && sockets[i - 1] && sockets[i - 1].kind !== 'support') {
          mults[i - 1] += bonusPct / 100;
        }
        if (i + 1 < n && sockets[i + 1] && sockets[i + 1].kind !== 'support') {
          mults[i + 1] += bonusPct / 100;
        }
      } else if (s.id === 'support_all') {
        for (let j = 0; j < n; j++) {
          if (j !== i && sockets[j] && sockets[j].kind !== 'support') {
            mults[j] += bonusPct / 100;
          }
        }
      }
    }
    return mults;
  }

  function evaluateBuild(hero, lookupData, build, lang) {
    const itemsById = new Map(simData.items.map((x) => [x.id, x]));
    const supportById = new Map(simData.supportAugments.map((x) => [x.id, x]));
    const heroSkills = (lookupData.skillAugments && lookupData.skillAugments[hero.id]) || [];

    const augIndex = new Map();
    heroSkills.forEach((sk) => {
      sk.augments.forEach((aug) => augIndex.set(aug.id, { skillId: sk.id, aug }));
    });

    let totalCastRange = 0;
    let totalManaCostRed = 0;
    const itemCdrSources = [];
    const slotMeta = [];

    const skillMods = new Map();
    const ensureSkillMod = (sid) => {
      if (!skillMods.has(sid)) {
        skillMods.set(sid, { addLevels: 0, cdrPcts: [], manaPcts: [], castRangeAdd: 0, statAdds: new Map() });
      }
      return skillMods.get(sid);
    };

    build.slots.forEach((slot) => {
      if (!slot) {
        slotMeta.push(null);
        return;
      }
      const item = itemsById.get(slot.itemId);
      if (!item) {
        slotMeta.push(null);
        return;
      }
      const mults = computeSocketMultipliers(slot.sockets, supportById);

      let itemStatBonusPct = 0;
      let itemActiveBonusPct = 0;
      let itemExtraCharges = 0;

      slot.sockets.forEach((sock, idx) => {
        if (!sock) return;
        const m = mults[idx];
        if (sock.kind === 'item') {
          const def = supportById.get(sock.id);
          if (!def) return;
          const v = (def.tiers[sock.tier] || 0) * m;
          if (sock.id === 'item_stat_bonus') itemStatBonusPct += v;
          else if (sock.id === 'item_active_bonus') itemActiveBonusPct += v;
          else if (sock.id === 'item_extra_charge') itemExtraCharges += Math.round(def.tiers[sock.tier] || 0);
        } else if (sock.kind === 'skill') {
          const rec = augIndex.get(sock.id);
          if (!rec) return;
          const sm = ensureSkillMod(rec.skillId);
          rec.aug.stats.forEach((st) => {
            const raw = st.tiers[sock.tier];
            if (!raw) return;
            const skey = st.key || st.labelEn;
            const enL = (st.labelEn || '').toLowerCase();
            const isPct = String(raw).includes('%');
            if (skey === 'additional_levels' || enL === 'ability level') {
              sm.addLevels += Math.round(parseNumericTier(raw) * m);
            } else if (skey === 'AbilityCooldown' || enL === 'cooldown') {
              sm.cdrPcts.push({ pct: parseNumericTier(raw) * m, mult: m });
            } else if (skey === 'AbilityManaCost' || enL === 'mana cost') {
              sm.manaPcts.push({ pct: parseNumericTier(raw) * m, mult: m });
            } else if (skey === 'AbilityCastRange' || enL === 'cast range') {
              sm.castRangeAdd += parseNumericTier(raw) * m;
            } else {
              const signed = parseSignedTier(raw) * m;
              if (!sm.statAdds.has(skey)) {
                sm.statAdds.set(skey, { key: skey, label: st.label, labelEn: st.labelEn, isPct, delta: 0 });
              }
              sm.statAdds.get(skey).delta += signed;
            }
          });
        }
      });

      const statScale = 1 + itemStatBonusPct / 100;
      const mods = item.mods || {};
      const itemName = lang === 'en' ? item.nameEn : item.name;
      if (mods.cdrPct) {
        const effCdr = Math.min(85, mods.cdrPct * (mods.cdrScalesWithStat ? statScale : 1));
        itemCdrSources.push({ name: itemName, pct: effCdr });
      }
      if (mods.castRange) totalCastRange += mods.castRange * (mods.castRangeScalesWithStat ? statScale : 1);
      if (mods.manaCostRedPct) totalManaCostRed = 100 * (1 - (1 - totalManaCostRed / 100) * (1 - mods.manaCostRedPct / 100));

      slotMeta.push({ item, mults, itemStatBonusPct, itemActiveBonusPct, itemExtraCharges });
    });

    const skillResults = heroSkills.map((sk) => {
      const base = (simData.abilityBases && simData.abilityBases[sk.id]) || { maxLevel: 4, cooldowns: [], manaCosts: [], castRanges: [], durations: [], scepter: {}, shard: {}, specials: {} };
      const sm = skillMods.get(sk.id) || { addLevels: 0, cdrPcts: [], manaPcts: [], castRangeAdd: 0, statAdds: new Map() };
      const baseLvl = base.maxLevel || 4;
      const effLvl = baseLvl + sm.addLevels;

      function evalArray(arr, lvl) {
        if (!arr || !arr.length) return 0;
        if (arr.length === 1) return arr[0];
        if (lvl <= arr.length) return arr[Math.max(0, lvl - 1)];
        const step = arr[arr.length - 1] - arr[arr.length - 2];
        return Math.max(0, arr[arr.length - 1] + step * (lvl - arr.length));
      }

      const rawBaseCd = evalArray(base.cooldowns, baseLvl);
      let cdAfterLvl = evalArray(base.cooldowns, effLvl);
      const cdParts = [];
      let flatDelta = 0;
      if (build.scepter && base.scepter && base.scepter.AbilityCooldown) {
        flatDelta += parseFloat(base.scepter.AbilityCooldown) || 0;
      }
      if (build.shard && base.shard && base.shard.AbilityCooldown) {
        flatDelta += parseFloat(base.shard.AbilityCooldown) || 0;
      }
      if (flatDelta !== 0) cdAfterLvl = Math.max(0, cdAfterLvl + flatDelta);

      let finalCd = cdAfterLvl;
      if (rawBaseCd > 0) {
        const lvlNote = sm.addLevels > 0 || flatDelta !== 0
          ? ` (Lv${effLvl}${flatDelta ? ` ${flatDelta > 0 ? '+' : ''}${fmtNum(flatDelta)}s` : ''})`
          : '';
        cdParts.push(`${fmtNum(cdAfterLvl)}s${lvlNote}`);
        itemCdrSources.forEach((src) => {
          finalCd *= Math.max(0.05, 1 - src.pct / 100);
          cdParts.push(`× (1 - ${fmtNum(src.pct)}% ${src.name})`);
        });
        if (sm.cdrPcts.length) {
          if (build.stackMode === 'add_augs') {
            const sumPct = Math.min(90, sm.cdrPcts.reduce((acc, x) => acc + x.pct, 0));
            finalCd *= Math.max(0.05, 1 - sumPct / 100);
            cdParts.push(`× (1 - ${fmtNum(sumPct)}% [${sm.cdrPcts.length}×])`);
          } else {
            sm.cdrPcts.forEach((x) => {
              const clamped = Math.min(85, x.pct);
              finalCd *= Math.max(0.05, 1 - clamped / 100);
              cdParts.push(`× (1 - ${fmtNum(clamped)}%${x.mult > 1 ? `[×${fmtNum(x.mult, 2)}]` : ''})`);
            });
          }
        }
      }

      const rawBaseMana = evalArray(base.manaCosts, baseLvl);
      let finalMana = evalArray(base.manaCosts, effLvl);
      if (finalMana > 0) {
        if (build.scepter && base.scepter && base.scepter.AbilityManaCost) finalMana = Math.max(0, finalMana + (parseFloat(base.scepter.AbilityManaCost) || 0));
        if (build.shard && base.shard && base.shard.AbilityManaCost) finalMana = Math.max(0, finalMana + (parseFloat(base.shard.AbilityManaCost) || 0));
        if (totalManaCostRed > 0) finalMana *= (1 - totalManaCostRed / 100);
        if (build.stackMode === 'add_augs') {
          const sumM = Math.min(85, sm.manaPcts.reduce((a, x) => a + x.pct, 0));
          finalMana *= (1 - sumM / 100);
        } else {
          sm.manaPcts.forEach((x) => { finalMana *= Math.max(0.1, 1 - x.pct / 100); });
        }
      }

      const rawBaseRange = evalArray(base.castRanges, baseLvl);
      let rangeFlat = 0;
      if (build.scepter && base.scepter && base.scepter.AbilityCastRange) rangeFlat += parseFloat(base.scepter.AbilityCastRange) || 0;
      if (build.shard && base.shard && base.shard.AbilityCastRange) rangeFlat += parseFloat(base.shard.AbilityCastRange) || 0;
      const finalRange = rawBaseRange > 0 ? rawBaseRange + rangeFlat + totalCastRange + sm.castRangeAdd : 0;

      const extraStats = [];
      sm.statAdds.forEach((st) => {
        const arr = base.specials && base.specials[st.key];
        const baseVal = arr ? evalArray(arr, baseLvl) : null;
        let effVal = arr ? evalArray(arr, effLvl) : null;
        if (effVal != null && build.scepter && base.scepter && base.scepter[st.key]) effVal += parseFloat(base.scepter[st.key]) || 0;
        if (effVal != null && build.shard && base.shard && base.shard[st.key]) effVal += parseFloat(base.shard[st.key]) || 0;
        extraStats.push({
          label: lang === 'en' ? st.labelEn : st.label,
          baseVal,
          finalVal: effVal != null ? effVal + st.delta : null,
          delta: st.delta,
          isPct: st.isPct,
        });
      });

      const changed =
        sm.addLevels > 0 ||
        (rawBaseCd > 0 && Math.abs(finalCd - rawBaseCd) > 0.05) ||
        (rawBaseMana > 0 && Math.abs(finalMana - rawBaseMana) > 0.5) ||
        (rawBaseRange > 0 && Math.abs(finalRange - rawBaseRange) > 0.5) ||
        extraStats.length > 0;

      return {
        skill: sk,
        baseLvl,
        effLvl,
        rawBaseCd,
        finalCd,
        cdFormula: cdParts.length > 1 ? `${cdParts.join(' ')} = ${fmtNum(finalCd, 2)}s` : '',
        rawBaseMana,
        finalMana,
        rawBaseRange,
        finalRange,
        extraStats,
        changed,
      };
    });

    skillResults.sort((a, b) => Number(b.changed) - Number(a.changed));
    return { slotMeta, skillResults };
  }

  function loadDemoBuild(hero, lookupData, build) {
    const itemsById = new Map(simData.items.map((x) => [x.id, x]));
    const heroSkills = (lookupData.skillAugments && lookupData.skillAugments[hero.id]) || [];

    let primaryCdAug = null;
    let primaryLvlAug = null;
    let primaryDmgAug = null;

    const preferredSkills = hero.id === 'mars'
      ? heroSkills.slice().sort((a, b) => (a.id === 'mars_arena_of_blood_dc' ? -1 : b.id === 'mars_arena_of_blood_dc' ? 1 : 0))
      : heroSkills;

    for (const sk of preferredSkills) {
      for (const aug of sk.augments) {
        const isCd = aug.stats.some((s) => s.key === 'AbilityCooldown' || (s.labelEn || '').toLowerCase() === 'cooldown');
        const isLvl = aug.stats.some((s) => s.key === 'additional_levels' || (s.labelEn || '').toLowerCase() === 'ability level');
        if (!primaryCdAug && isCd) primaryCdAug = aug.id;
        if (!primaryLvlAug && isLvl) primaryLvlAug = aug.id;
        if (!primaryDmgAug && !isCd && !isLvl) primaryDmgAug = aug.id;
      }
      if (primaryCdAug) break;
    }

    const oct = itemsById.get('item_octarine_core');
    const prism = itemsById.get('item_dc_spell_prism');

    build.slots = [null, null, null, null, null, null];
    build.scepter = hero.id === 'mars';
    build.shard = false;
    build.pickerSlot = null;
    build.augPickerSocket = null;
    build.activeSlot = 0;

    if (oct) {
      const octSockets = new Array(oct.sockets).fill(null);
      if (primaryCdAug) octSockets[0] = { kind: 'skill', id: primaryCdAug, tier: 3 };
      if (octSockets.length > 1) octSockets[1] = { kind: 'support', id: 'support_adjacent', tier: 3 };
      if (primaryCdAug && octSockets.length > 2) octSockets[2] = { kind: 'skill', id: primaryCdAug, tier: 3 };
      if (octSockets.length > 3) octSockets[3] = { kind: 'item', id: 'item_stat_bonus', tier: 3 };
      if (primaryLvlAug && octSockets.length > 4) octSockets[4] = { kind: 'skill', id: primaryLvlAug, tier: 3 };
      build.slots[0] = { itemId: oct.id, socketCount: oct.sockets, sockets: octSockets };
    }
    if (prism) {
      const pSockets = new Array(prism.sockets).fill(null);
      if (primaryCdAug) pSockets[0] = { kind: 'skill', id: primaryCdAug, tier: 3 };
      if (pSockets.length > 1) pSockets[1] = { kind: 'support', id: 'support_all', tier: 3 };
      if (primaryDmgAug && pSockets.length > 2) pSockets[2] = { kind: 'skill', id: primaryDmgAug, tier: 3 };
      build.slots[1] = { itemId: prism.id, socketCount: prism.sockets, sockets: pSockets };
    }
  }

  function renderSimulator(container, ctx) {
    const { hero, data: lookupData, lang } = ctx;
    const tr = SIM_I18N[lang] || SIM_I18N.zh;
    const build = getBuild(hero.id);

    if (!simData) {
      container.innerHTML = `<div class="empty-box">${esc(tr.loading)}</div>`;
      loadSimData()
        .then(() => renderSimulator(container, ctx))
        .catch((e) => {
          container.innerHTML = `<div class="empty-box">${esc(tr.loadError + e.message)}</div>`;
        });
      return;
    }

    const res = evaluateBuild(hero, lookupData, build, lang);
    const heroSkills = (lookupData.skillAugments && lookupData.skillAugments[hero.id]) || [];
    const supportById = new Map(simData.supportAugments.map((x) => [x.id, x]));
    const augMap = new Map();
    heroSkills.forEach((sk) => sk.augments.forEach((a) => augMap.set(a.id, { sk, aug: a })));
    const iName = (x) => (lang === 'en' ? x.nameEn : x.name);

    // 1. 6-slot Inventory + Right-side Aghanim's Scepter & Shard Column (matching in-game HUD!)
    const invHtml = build.slots
      .map((slot, idx) => {
        const isSelected = build.activeSlot === idx && slot;
        const isPicking = build.pickerSlot === idx;
        if (!slot) {
          return `
            <button type="button" class="sim-inv-slot empty ${isPicking ? 'picking' : ''}" data-sim-slot="${idx}">
              <span class="sim-slot-plus">+</span>
              <span class="sim-slot-empty-lbl">${esc(tr.emptySlot)}</span>
            </button>`;
        }
        const meta = res.slotMeta[idx];
        const filled = slot.sockets.filter(Boolean).length;
        return `
          <button type="button" class="sim-inv-slot filled ${isSelected ? 'selected' : ''}" data-sim-slot="${idx}" title="${esc(iName(meta.item))}">
            <div class="sim-inv-icon"><img src="${esc(meta.item.icon)}" alt="${esc(iName(meta.item))}"></div>
            <div class="sim-inv-name">${esc(iName(meta.item))}</div>
            <div class="sim-inv-dots">${filled}/${slot.socketCount}${esc(tr.socketUnit)}</div>
          </button>`;
      })
      .join('');

    const aghsColHtml = `
      <div class="sim-aghs-col">
        <button type="button" class="sim-aghs-slot ${build.scepter ? 'active' : ''}" data-sim-toggle-scepter="1" title="${esc(tr.scepter)}">
          <div class="sim-aghs-icon"><img src="${esc(simData.scepterIcon)}" alt="${esc(tr.scepter)}"></div>
          <span class="sim-aghs-lbl">${esc(tr.scepterShort)}</span>
          <span class="sim-aghs-check">${build.scepter ? '✓' : ''}</span>
        </button>
        <button type="button" class="sim-aghs-slot shard ${build.shard ? 'active' : ''}" data-sim-toggle-shard="1" title="${esc(tr.shard)}">
          <div class="sim-aghs-icon"><img src="${esc(simData.shardIcon)}" alt="${esc(tr.shard)}"></div>
          <span class="sim-aghs-lbl">${esc(tr.shardShort)}</span>
          <span class="sim-aghs-check">${build.shard ? '✓' : ''}</span>
        </button>
      </div>`;

    // 2. Item Picker Drawer (if open)
    let pickerHtml = '';
    if (build.pickerSlot !== null) {
      const q = build.pickerQuery.trim().toLowerCase();
      const avail = simData.items.filter((it) => {
        if (it.heroes && !it.heroes.includes(hero.name)) return false;
        if (build.pickerCat === 'antique' && it.category === 'regular') return false;
        if (build.pickerCat === 'regular' && it.category !== 'regular') return false;
        if (q && !`${it.name} ${it.nameEn}`.toLowerCase().includes(q)) return false;
        return true;
      });
      const opts = avail
        .map((it) => {
          const badges = [];
          if (it.mods && it.mods.cdrPct) badges.push(`CD -${it.mods.cdrPct}%`);
          if (it.mods && it.mods.castRange) badges.push(`+${it.mods.castRange}`);
          return `
            <button type="button" class="sim-pick-item" data-sim-pick-item="${esc(it.id)}">
              <img src="${esc(it.icon)}" alt="${esc(iName(it))}">
              <div class="sim-pick-info">
                <div class="sim-pick-name">${esc(iName(it))}</div>
                <div class="sim-pick-meta">${it.sockets}${esc(tr.socketUnit)}${badges.length ? ' · ' + badges.join(' ') : ''}</div>
              </div>
            </button>`;
        })
        .join('');
      pickerHtml = `
        <div class="sim-picker">
          <div class="sim-picker-head">
            <strong>${esc(tr.pickerTitle)} #${build.pickerSlot + 1}</strong>
            <div class="sim-picker-tabs">
              <button type="button" class="mini-chip ${build.pickerCat === 'all' ? 'active' : ''}" data-sim-pcat="all">${esc(tr.catAll)}</button>
              <button type="button" class="mini-chip ${build.pickerCat === 'antique' ? 'active' : ''}" data-sim-pcat="antique">${esc(tr.catAntique)}</button>
              <button type="button" class="mini-chip ${build.pickerCat === 'regular' ? 'active' : ''}" data-sim-pcat="regular">${esc(tr.catRegular)}</button>
              <button type="button" class="sim-close-btn" data-sim-close-picker="1">${esc(tr.closePicker)}</button>
            </div>
          </div>
          <input type="text" class="sim-picker-search" id="sim-picker-search" value="${esc(build.pickerQuery)}" placeholder="${esc(tr.pickerSearch)}">
          <div class="sim-picker-grid">${opts || '<div class="sim-muted">—</div>'}</div>
        </div>`;
    }

    // 3. Socket Workbench + Visual Icon Augment Picker
    let workbenchHtml = `<div class="sim-wb-empty">${esc(tr.workbenchEmpty)}</div>`;
    const activeSlotObj = build.activeSlot !== null ? build.slots[build.activeSlot] : null;
    if (activeSlotObj && build.pickerSlot === null) {
      const meta = res.slotMeta[build.activeSlot];
      const item = meta.item;

      const itemBadges = [`<span class="sim-fixed-sock-pill">${activeSlotObj.socketCount} ${esc(tr.socketUnit)}</span>`];
      if (meta.itemStatBonusPct > 0) itemBadges.push(`<span class="pill ach">${esc(tr.itemStatBoosted(meta.itemStatBonusPct))}</span>`);
      if (meta.itemActiveBonusPct > 0) itemBadges.push(`<span class="pill inter">${esc(tr.activeBoostTag(Math.round(meta.itemActiveBonusPct)))}</span>`);
      if (meta.itemExtraCharges > 0) itemBadges.push(`<span class="pill flex">${esc(tr.extraChargeTag(meta.itemExtraCharges))}</span>`);

      const sockRows = activeSlotObj.sockets
        .map((sock, sIdx) => {
          const mult = meta.mults[sIdx] || 1;
          const isEditing = build.augPickerSocket === sIdx;
          let iconHtml = '<span class="sim-sock-empty-plus">+</span>';
          let titleText = tr.emptySocketHint;
          let validTiers = [false, false, false, false];
          let previewVal = '';
          let tierCls = '';

          if (sock) {
            tierCls = `t${sock.tier}`;
            if (sock.kind === 'support' || sock.kind === 'item') {
              const def = supportById.get(sock.id);
              if (def) {
                iconHtml = `<span class="sim-svg-ico ${sock.kind} ${tierCls}">${SUPPORT_SVGS[def.id] || ''}</span>`;
                titleText = iName(def);
                validTiers = def.tiers.map((v) => v > 0);
                const effV = (def.tiers[sock.tier] || 0) * mult;
                previewVal = `+${fmtNum(effV)}${def.unit}`;
              }
            } else if (sock.kind === 'skill') {
              const rec = augMap.get(sock.id);
              if (rec) {
                iconHtml = `<span class="sim-skill-ico ${tierCls}"><img src="${esc(rec.sk.icon)}" alt="${esc(iName(rec.sk))}"></span>`;
                titleText = rec.aug.stats.map((st) => (lang === 'en' ? st.labelEn : st.label)).join(' + ');
                validTiers = [0, 1, 2, 3].map((ti) => rec.aug.stats.some((st) => Boolean(st.tiers[ti])));
                previewVal = rec.aug.stats
                  .map((st) => {
                    const r = st.tiers[sock.tier];
                    if (!r) return '';
                    const num = parseSignedTier(r) * mult;
                    const isPct = String(r).includes('%');
                    return `${num > 0 ? '+' : ''}${fmtNum(num)}${isPct ? '%' : ''}`;
                  })
                  .filter(Boolean)
                  .join(' / ');
              }
            }
          }

          const rarityBtns = sock
            ? [0, 1, 2, 3]
                .map((ti) => {
                  const ok = validTiers[ti];
                  const act = sock.tier === ti ? 'active' : '';
                  return `<button type="button" class="sim-r-btn t${ti} ${act}" data-sim-rtier="${sIdx}:${ti}" ${ok ? '' : 'disabled'} title="${esc(tr.rarityFull[ti])}">${esc(tr.rarityShort[ti])}</button>`;
                })
                .join('')
            : '';

          const boostTag = mult > 1.001 ? `<span class="sim-boost-badge">×${fmtNum(mult, 2)}</span>` : '';

          return `
            <div class="sim-socket-row ${sock ? 'has-aug' : ''} ${mult > 1.001 ? 'boosted' : ''} ${isEditing ? 'editing' : ''}">
              <span class="sim-sock-idx">#${sIdx + 1}</span>
              <button type="button" class="sim-sock-trigger" data-sim-open-aug="${sIdx}">
                ${iconHtml}
                <span class="sim-sock-title ${sock ? '' : 'placeholder'}">${esc(titleText)}</span>
              </button>
              <div class="sim-sock-right">
                ${rarityBtns ? `<div class="sim-r-group">${rarityBtns}</div>` : ''}
                ${boostTag}
                ${previewVal ? `<span class="sim-sock-val">${esc(previewVal)}</span>` : ''}
                <div class="sim-sock-ops">
                  <button type="button" class="sim-op-btn" data-sim-move="${sIdx}:-1" ${sIdx === 0 ? 'disabled' : ''} title="↑">↑</button>
                  <button type="button" class="sim-op-btn" data-sim-move="${sIdx}:1" ${sIdx === activeSlotObj.sockets.length - 1 ? 'disabled' : ''} title="↓">↓</button>
                  ${sock ? `<button type="button" class="sim-op-btn clear" data-sim-clear-sock="${sIdx}" title="×">×</button>` : ''}
                </div>
              </div>
            </div>`;
        })
        .join('');

      // Visual Icon Augment Picker Panel (shown when user clicks a socket)
      let augPickerHtml = '';
      if (build.augPickerSocket !== null && build.augPickerSocket < activeSlotObj.sockets.length) {
        const curSock = activeSlotObj.sockets[build.augPickerSocket];
        const curKey = curSock ? `${curSock.kind}:${curSock.id}` : '';

        const supportTiles = simData.supportAugments
          .map((sa) => {
            const k = `${sa.kind}:${sa.id}`;
            const maxVal = sa.tiers[sa.tiers.length - 1];
            const desc = lang === 'en' ? sa.descEn : sa.desc;
            return `
              <button type="button" class="sim-aug-tile ${curKey === k ? 'active' : ''}" data-sim-choose-aug="${esc(k)}" title="${esc(desc)}">
                <span class="sim-svg-ico ${sa.kind} t3">${SUPPORT_SVGS[sa.id] || ''}</span>
                <div class="sim-aug-tile-txt">
                  <div class="sim-aug-tile-name">${esc(iName(sa))}</div>
                  <div class="sim-aug-tile-val">+${maxVal}${sa.unit}</div>
                </div>
              </button>`;
          })
          .join('');

        const skillGroups = heroSkills
          .map((sk) => {
            const tiles = sk.augments
              .map((aug) => {
                const k = `skill:${aug.id}`;
                const lbl = aug.stats.map((st) => (lang === 'en' ? st.labelEn : st.label)).join(' + ');
                const maxPreview = aug.stats
                  .map((st) => {
                    const last = [...st.tiers].reverse().find(Boolean);
                    return last || '';
                  })
                  .filter(Boolean)
                  .join(' / ');
                return `
                  <button type="button" class="sim-aug-tile ${curKey === k ? 'active' : ''}" data-sim-choose-aug="${esc(k)}" title="${esc(iName(sk))} · ${esc(lbl)}">
                    <span class="sim-skill-ico t3"><img src="${esc(sk.icon)}" alt="${esc(iName(sk))}"></span>
                    <div class="sim-aug-tile-txt">
                      <div class="sim-aug-tile-name">${esc(lbl)}</div>
                      <div class="sim-aug-tile-val">${esc(maxPreview)}</div>
                    </div>
                  </button>`;
              })
              .join('');
            return `
              <div class="sim-aug-group">
                <div class="sim-aug-group-head">
                  <img src="${esc(sk.icon)}" alt="${esc(iName(sk))}">
                  <span>${esc(iName(sk))}</span>
                </div>
                <div class="sim-aug-grid">${tiles}</div>
              </div>`;
          })
          .join('');

        augPickerHtml = `
          <div class="sim-aug-picker">
            <div class="sim-picker-head">
              <strong>${esc(tr.augPickerTitle)} #${build.augPickerSocket + 1}</strong>
              <button type="button" class="sim-close-btn" data-sim-close-aug="1">${esc(tr.closePicker)}</button>
            </div>
            <div class="sim-aug-group">
              <div class="sim-aug-group-head"><span>${esc(tr.groupSupport)}</span></div>
              <div class="sim-aug-grid">${supportTiles}</div>
            </div>
            ${skillGroups}
          </div>`;
      }

      workbenchHtml = `
        <div class="sim-workbench">
          <div class="sim-wb-head">
            <div class="sim-wb-item">
              <img src="${esc(item.icon)}" alt="${esc(iName(item))}">
              <div>
                <div class="item-title">${esc(iName(item))}</div>
                <div class="sim-wb-sub">${itemBadges.join(' ')}</div>
              </div>
            </div>
            <button type="button" class="sim-remove-btn" data-sim-remove-slot="${build.activeSlot}">${esc(tr.removeItem)}</button>
          </div>
          <div class="sim-socket-list">${sockRows}</div>
          ${augPickerHtml}
          <div class="sim-order-tip">${esc(tr.orderNote)}</div>
        </div>`;
    }

    // 4. Right Column — ONLY Live Hero Skill Stats Panel (with compact inline controls)
    const skillCardsHtml = res.skillResults
      .map((sr) => {
        const sk = sr.skill;
        const rows = [];
        if (sr.rawBaseCd > 0) {
          const diffPct = ((sr.rawBaseCd - sr.finalCd) / sr.rawBaseCd) * 100;
          const isMod = Math.abs(sr.finalCd - sr.rawBaseCd) > 0.05;
          rows.push(`
            <div class="sim-stat-line ${isMod ? 'mod' : ''}">
              <span>${esc(tr.cooldown)}</span>
              <span class="sim-stat-vals">
                <span class="sim-old">${fmtNum(sr.rawBaseCd)}${esc(tr.sec)}</span>
                ${isMod ? `<span class="sim-arr">→</span><strong class="sim-new">${fmtNum(sr.finalCd, 2)}${esc(tr.sec)}</strong><span class="sim-delta good">-${fmtNum(diffPct)}%</span>` : ''}
              </span>
            </div>
            ${sr.cdFormula ? `<div class="sim-formula-line">${esc(sr.cdFormula)}</div>` : ''}`);
        }
        if (sr.rawBaseMana > 0) {
          const isMod = Math.abs(sr.finalMana - sr.rawBaseMana) > 0.5;
          rows.push(`
            <div class="sim-stat-line ${isMod ? 'mod' : ''}">
              <span>${esc(tr.manaCost)}</span>
              <span class="sim-stat-vals">
                <span class="sim-old">${fmtNum(sr.rawBaseMana, 0)}</span>
                ${isMod ? `<span class="sim-arr">→</span><strong class="sim-new">${fmtNum(sr.finalMana, 0)}</strong>` : ''}
              </span>
            </div>`);
        }
        if (sr.rawBaseRange > 0) {
          const isMod = Math.abs(sr.finalRange - sr.rawBaseRange) > 0.5;
          rows.push(`
            <div class="sim-stat-line ${isMod ? 'mod' : ''}">
              <span>${esc(tr.castRange)}</span>
              <span class="sim-stat-vals">
                <span class="sim-old">${fmtNum(sr.rawBaseRange, 0)}</span>
                ${isMod ? `<span class="sim-arr">→</span><strong class="sim-new">${fmtNum(sr.finalRange, 0)}</strong><span class="sim-delta good">+${fmtNum(sr.finalRange - sr.rawBaseRange, 0)}</span>` : ''}
              </span>
            </div>`);
        }
        sr.extraStats.forEach((st) => {
          const suf = st.isPct ? '%' : '';
          const deltaStr = `${st.delta >= 0 ? '+' : ''}${fmtNum(st.delta)}${suf}`;
          rows.push(`
            <div class="sim-stat-line mod">
              <span>${esc(st.label)}</span>
              <span class="sim-stat-vals">
                ${st.baseVal != null ? `<span class="sim-old">${fmtNum(st.baseVal)}${suf}</span><span class="sim-arr">→</span><strong class="sim-new">${fmtNum(st.finalVal)}${suf}</strong>` : `<strong class="sim-new">${esc(deltaStr)}</strong>`}
                ${st.baseVal != null ? `<span class="sim-delta good">${esc(deltaStr)}</span>` : ''}
              </span>
            </div>`);
        });

        const lvlBadge = sr.effLvl > sr.baseLvl
          ? `<span class="pill ach">${esc(tr.level)} ${sr.baseLvl} → ${sr.effLvl}</span>`
          : `<span class="sim-lvl-tag">${esc(tr.level)} ${sr.baseLvl}</span>`;

        return `
          <article class="sim-skill-card ${sr.changed ? 'changed' : ''}">
            <div class="sim-skill-head">
              <img src="${esc(sk.icon)}" alt="${esc(iName(sk))}">
              <div class="item-title">${esc(iName(sk))}</div>
              ${lvlBadge}
            </div>
            <div class="sim-skill-stats">${rows.join('')}</div>
          </article>`;
      })
      .join('');

    const hasAny = build.slots.some(Boolean) || build.scepter || build.shard;

    container.innerHTML = `
      <div class="sim-shell">
        <div class="sim-columns">
          <section class="sim-left-col">
            <div class="sim-col-head">
              <span class="sim-panel-title">${esc(tr.invTitle)}</span>
              <div class="sim-head-btns">
                <button type="button" class="sim-demo-btn" data-sim-demo="1">${esc(tr.demoBtn)}</button>
                <button type="button" class="sim-reset-btn" data-sim-reset="1">${esc(tr.resetBtn)}</button>
              </div>
            </div>
            <div class="sim-inv-row">
              <div class="sim-inv-grid">${invHtml}</div>
              ${aghsColHtml}
            </div>
            ${pickerHtml}
            ${workbenchHtml}
          </section>

          <section class="sim-right-col">
            <div class="sim-col-head">
              <span class="sim-panel-title">${esc(tr.skillsTitle)}</span>
              <div class="sim-head-btns">
                <button type="button" class="mini-chip ${build.stackMode === 'mult' ? 'active' : ''}" data-sim-stack="mult">${esc(tr.stackMult)}</button>
                <button type="button" class="mini-chip ${build.stackMode === 'add_augs' ? 'active' : ''}" data-sim-stack="add_augs">${esc(tr.stackAdd)}</button>
              </div>
            </div>
            ${!hasAny ? `<div class="sim-hint-banner">${esc(tr.noChangesHint)}</div>` : ''}
            <div class="sim-skills-grid">${skillCardsHtml}</div>
          </section>
        </div>
      </div>`;

    bindSimContainer(container, ctx);
  }

  function bindSimContainer(container, ctx) {
    if (container.dataset.simBound === '1') {
      container._simCtx = ctx;
      return;
    }
    container.dataset.simBound = '1';
    container._simCtx = ctx;

    container.addEventListener('click', (ev) => {
      const c = container._simCtx;
      const build = getBuild(c.hero.id);

      if (ev.target.closest('[data-sim-toggle-scepter]')) {
        build.scepter = !build.scepter;
        renderSimulator(container, c);
        return;
      }
      if (ev.target.closest('[data-sim-toggle-shard]')) {
        build.shard = !build.shard;
        renderSimulator(container, c);
        return;
      }
      if (ev.target.closest('[data-sim-demo]')) {
        loadDemoBuild(c.hero, c.data, build);
        renderSimulator(container, c);
        return;
      }
      if (ev.target.closest('[data-sim-reset]')) {
        build.slots = [null, null, null, null, null, null];
        build.scepter = false;
        build.shard = false;
        build.pickerSlot = null;
        build.augPickerSocket = null;
        build.activeSlot = 0;
        renderSimulator(container, c);
        return;
      }
      const stackBtn = ev.target.closest('[data-sim-stack]');
      if (stackBtn) {
        build.stackMode = stackBtn.dataset.simStack;
        renderSimulator(container, c);
        return;
      }
      const slotBtn = ev.target.closest('[data-sim-slot]');
      if (slotBtn) {
        const idx = Number(slotBtn.dataset.simSlot);
        build.augPickerSocket = null;
        if (!build.slots[idx]) {
          build.pickerSlot = idx;
          build.pickerQuery = '';
        } else {
          build.activeSlot = idx;
          build.pickerSlot = null;
        }
        renderSimulator(container, c);
        return;
      }
      if (ev.target.closest('[data-sim-close-picker]')) {
        build.pickerSlot = null;
        renderSimulator(container, c);
        return;
      }
      const pcat = ev.target.closest('[data-sim-pcat]');
      if (pcat) {
        build.pickerCat = pcat.dataset.simPcat;
        renderSimulator(container, c);
        return;
      }
      const pickItem = ev.target.closest('[data-sim-pick-item]');
      if (pickItem && build.pickerSlot !== null) {
        const item = simData.items.find((x) => x.id === pickItem.dataset.simPickItem);
        if (item) {
          build.slots[build.pickerSlot] = {
            itemId: item.id,
            socketCount: item.sockets,
            sockets: new Array(item.sockets).fill(null),
          };
          build.activeSlot = build.pickerSlot;
          build.pickerSlot = null;
          build.augPickerSocket = null;
          renderSimulator(container, c);
        }
        return;
      }
      const remSlot = ev.target.closest('[data-sim-remove-slot]');
      if (remSlot) {
        const idx = Number(remSlot.dataset.simRemoveSlot);
        build.slots[idx] = null;
        build.augPickerSocket = null;
        const firstFilled = build.slots.findIndex(Boolean);
        build.activeSlot = firstFilled >= 0 ? firstFilled : 0;
        renderSimulator(container, c);
        return;
      }
      const openAug = ev.target.closest('[data-sim-open-aug]');
      if (openAug) {
        const si = Number(openAug.dataset.simOpenAug);
        build.augPickerSocket = build.augPickerSocket === si ? null : si;
        renderSimulator(container, c);
        return;
      }
      if (ev.target.closest('[data-sim-close-aug]')) {
        build.augPickerSocket = null;
        renderSimulator(container, c);
        return;
      }
      const chooseAug = ev.target.closest('[data-sim-choose-aug]');
      if (chooseAug && build.augPickerSocket !== null && build.slots[build.activeSlot]) {
        const [kind, id] = chooseAug.dataset.simChooseAug.split(':');
        build.slots[build.activeSlot].sockets[build.augPickerSocket] = { kind, id, tier: 3 };
        build.augPickerSocket = null;
        renderSimulator(container, c);
        return;
      }
      const clearSock = ev.target.closest('[data-sim-clear-sock]');
      if (clearSock && build.slots[build.activeSlot]) {
        const si = Number(clearSock.dataset.simClearSock);
        build.slots[build.activeSlot].sockets[si] = null;
        if (build.augPickerSocket === si) build.augPickerSocket = null;
        renderSimulator(container, c);
        return;
      }
      const rBtn = ev.target.closest('[data-sim-rtier]');
      if (rBtn && !rBtn.disabled && build.slots[build.activeSlot]) {
        const [si, ti] = rBtn.dataset.simRtier.split(':').map(Number);
        const sock = build.slots[build.activeSlot].sockets[si];
        if (sock) {
          sock.tier = ti;
          renderSimulator(container, c);
        }
        return;
      }
      const mvBtn = ev.target.closest('[data-sim-move]');
      if (mvBtn && !mvBtn.disabled && build.slots[build.activeSlot]) {
        const [si, dir] = mvBtn.dataset.simMove.split(':').map(Number);
        const arr = build.slots[build.activeSlot].sockets;
        const target = si + dir;
        if (target >= 0 && target < arr.length) {
          const tmp = arr[si];
          arr[si] = arr[target];
          arr[target] = tmp;
          if (build.augPickerSocket === si) build.augPickerSocket = target;
          else if (build.augPickerSocket === target) build.augPickerSocket = si;
          renderSimulator(container, c);
        }
        return;
      }
    });

    container.addEventListener('input', (ev) => {
      if (ev.target.id === 'sim-picker-search') {
        const c = container._simCtx;
        const build = getBuild(c.hero.id);
        build.pickerQuery = ev.target.value;
        renderSimulator(container, c);
        const inp = container.querySelector('#sim-picker-search');
        if (inp) {
          inp.focus();
          inp.setSelectionRange(inp.value.length, inp.value.length);
        }
      }
    });
  }

  window.MidwaySim = {
    render: renderSimulator,
    loadDemoForHero(hero, data) {
      return loadSimData().then(() => loadDemoBuild(hero, data, getBuild(hero.id)));
    },
    openAugPickerForTest(heroId, socketIdx) {
      getBuild(heroId).augPickerSocket = socketIdx;
    },
  };
})();
