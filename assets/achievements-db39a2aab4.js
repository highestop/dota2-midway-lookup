(function () {
  'use strict';

  const STORAGE_KEY = 'midway_ach_v1';
  const POSTER_URL = './assets/ach-poster-52c25154.webp';
  const EMBLEM_URLS = {
    zh: './assets/ach-emblem-zh-cf4b7e61.webp',
    en: './assets/ach-emblem-en-dbece618.webp',
  };

  // Official Midway of Madness difficulty tiers (Patch 7.42a).
  const DIFFICULTIES = [
    {
      level: 1,
      name: '小丑',
      nameEn: 'Clown',
      desc: '在迷乱奇境中击败科里奥克奇，解锁后续难度。',
      descEn: 'Welcome to the Midway of Madness!',
    },
    {
      level: 2,
      name: '王牌小丑',
      nameEn: 'Joker',
      desc: '技能冷却时间在关卡结束后不再刷新，圣坛也不会将生命值恢复至满值。',
      descEn: "Cooldowns no longer refresh after stages and Shrines don't heal to full.",
    },
    {
      level: 3,
      name: '宫廷小丑',
      nameEn: 'Jester',
      desc: '开始出现邪异强化和纪念品。',
      descEn: 'Eldritch augments and souvenirs start appearing.',
    },
    {
      level: 4,
      name: '花衣小丑',
      nameEn: 'Harlequin',
      desc: '科里奥克奇更加强大。首领在生命值低于50%时获得邪异词缀。',
      descEn: 'Cogliacci is even stronger. Bosses get Eldritch modifiers when reaching 50% health.',
    },
    {
      level: 5,
      name: '木偶王',
      nameEn: 'Puppet King',
      desc: '邪异敌人的出现频率翻倍，而且拥有更强的词缀。',
      descEn: 'Eldritch enemies spawn twice as much and have harder modifiers.',
    },
    {
      level: 6,
      name: '疯魔',
      nameEn: 'Insanity',
      desc: '每次胜利都会无休止地增加下一次的难度。',
      descEn: 'Every victory raises the difficulty for the next run endlessly.',
      endless: true,
    },
  ];

  // Official 8x8 meta-upgrade tree from Valve's blessings.vdata (total = 146 pts).
  const UPGRADE_ROWS = [
    {
      id: 'power',
      label: '强化',
      labelEn: 'Power',
      nodes: [
        { cost: 1, icon: 'attr', zh: '主属性 +3', en: 'Primary Attribute +3' },
        { cost: 1, icon: 'attr', zh: '主属性 +3', en: 'Primary Attribute +3' },
        { cost: 1, icon: 'allstat', zh: '全属性 +2', en: 'All Attributes +2' },
        { cost: 3, icon: 'gear', zh: '起始强化：开局随机获得 1 个常规强化', en: 'Starting Augment: random Common Augment' },
        { cost: 2, icon: 'attr', zh: '主属性 +3', en: 'Primary Attribute +3' },
        { cost: 2, icon: 'gearup', zh: '起始强化升级：品质提升 1 阶', en: 'Starting Augment Upgrade (+1 rarity)' },
        { cost: 2, icon: 'allstat', zh: '全属性 +3', en: 'All Attributes +3' },
        { cost: 6, icon: 'gearup', zh: '起始强化升级：品质再提升 1 阶', en: 'Starting Augment Upgrade (+1 rarity)' },
      ],
    },
    {
      id: 'resources',
      label: '相关资源',
      labelEn: 'Resources',
      nodes: [
        { cost: 1, icon: 'hp', zh: '每级最大生命 +3', en: '+3 Max Health per level' },
        { cost: 1, icon: 'mana', zh: '每级最大魔法 +3', en: '+3 Max Mana per level' },
        { cost: 1, icon: 'potion', zh: '药水恢复效果 +5%', en: 'Potion Effectiveness +5%' },
        { cost: 3, icon: 'life', zh: '初始生命 +1', en: 'Extra Starting Life +1' },
        { cost: 2, icon: 'potion', zh: '药水恢复效果 +10%', en: 'Potion Effectiveness +10%' },
        { cost: 2, icon: 'mana', zh: '每级最大魔法 +6', en: '+6 Max Mana per level' },
        { cost: 2, icon: 'hp', zh: '每级最大生命 +6', en: '+6 Max Health per level' },
        { cost: 6, icon: 'maxlife', zh: '最大生命上限 +1', en: 'Max Lives +1' },
      ],
    },
    {
      id: 'attack',
      label: '进攻',
      labelEn: 'Attack',
      nodes: [
        { cost: 1, icon: 'dmg', zh: '攻击力 +4', en: 'Attack Damage +4' },
        { cost: 1, icon: 'as', zh: '攻击速度 +5', en: 'Attack Speed +5' },
        { cost: 1, icon: 'dmg', zh: '攻击力 +3', en: 'Attack Damage +3' },
        { cost: 3, icon: 'range', zh: '攻击距离 +80（近战减半）', en: 'Attack Range +80 (half for melee)' },
        { cost: 2, icon: 'as', zh: '攻击速度 +10', en: 'Attack Speed +10' },
        { cost: 2, icon: 'dmg', zh: '攻击力 +8', en: 'Attack Damage +8' },
        { cost: 2, icon: 'as', zh: '攻击速度 +5%', en: 'Attack Speed +5%' },
        { cost: 6, icon: 'lifesteal', zh: '攻击吸血 +8%', en: 'Lifesteal +8%' },
      ],
    },
    {
      id: 'spells',
      label: '技能',
      labelEn: 'Spells',
      nodes: [
        { cost: 1, icon: 'castrange', zh: '施法距离 +40', en: 'Cast Range +40' },
        { cost: 1, icon: 'spellamp', zh: '技能增强 +2%', en: 'Spell Amplification +2%' },
        { cost: 1, icon: 'castrange', zh: '施法距离 +40', en: 'Cast Range +40' },
        { cost: 3, icon: 'cdr', zh: '冷却时间减少 +5%', en: 'Cooldown Reduction +5%' },
        { cost: 2, icon: 'spellamp', zh: '技能增强 +2%', en: 'Spell Amplification +2%' },
        { cost: 4, icon: 'aoe', zh: '技能作用范围 +50', en: 'Area of Effect +50' },
        { cost: 2, icon: 'spellamp', zh: '技能增强 +2%', en: 'Spell Amplification +2%' },
        { cost: 6, icon: 'spellls', zh: '技能吸血 +8%', en: 'Spell Lifesteal +8%' },
      ],
    },
    {
      id: 'survival',
      label: '生存',
      labelEn: 'Survival',
      nodes: [
        { cost: 1, icon: 'mres', zh: '魔法抗性 +2%', en: 'Magic Resistance +2%' },
        { cost: 1, icon: 'ms', zh: '移动速度 +4', en: 'Movement Speed +4' },
        { cost: 1, icon: 'armor', zh: '护甲 +2', en: 'Armor +2' },
        { cost: 3, icon: 'evasion', zh: '闪避 +4%', en: 'Evasion +4%' },
        { cost: 2, icon: 'ms', zh: '移动速度 +4', en: 'Movement Speed +4' },
        { cost: 2, icon: 'mres', zh: '魔法抗性 +4%', en: 'Magic Resistance +4%' },
        { cost: 2, icon: 'ms', zh: '移动速度 +4', en: 'Movement Speed +4' },
        { cost: 6, icon: 'mspct', zh: '移动速度 +5%', en: 'Movement Speed +5%' },
      ],
    },
    {
      id: 'shop',
      label: '商店',
      labelEn: 'Shop',
      nodes: [
        { cost: 1, icon: 'gold', zh: '初始金币 +25', en: 'Starting Gold +25' },
        { cost: 1, icon: 'rerollcost', zh: '商店刷新费用 -5%', en: 'Shop Reroll Cost -5%' },
        { cost: 1, icon: 'gold', zh: '初始金币 +25', en: 'Starting Gold +25' },
        { cost: 3, icon: 'lto', zh: '限时优惠栏位 +1', en: 'Extra Limited Offer +1' },
        { cost: 2, icon: 'freereroll', zh: '免费刷新 +1 次', en: 'Free Reroll +1' },
        { cost: 2, icon: 'gold', zh: '初始金币 +50', en: 'Starting Gold +50' },
        { cost: 2, icon: 'freereroll', zh: '免费刷新 +1 次', en: 'Free Reroll +1' },
        { cost: 6, icon: 'shopslot', zh: '商店额外商品栏位 +1', en: 'Extra Shop Slot +1' },
      ],
    },
    {
      id: 'discounts',
      label: '折扣',
      labelEn: 'Discounts',
      nodes: [
        { cost: 1, icon: 'discount', zh: '折扣力度 +1%', en: 'Bigger Discounts +1%' },
        { cost: 1, icon: 'augcost', zh: '强化费用 -1%', en: 'Cheaper Augments -1%' },
        { cost: 1, icon: 'discount', zh: '折扣力度 +1%', en: 'Bigger Discounts +1%' },
        { cost: 3, icon: 'lifecost', zh: '生命费用 -15%', en: 'Cheaper Lives -15%' },
        { cost: 2, icon: 'augcost', zh: '强化费用 -2%', en: 'Cheaper Augments -2%' },
        { cost: 2, icon: 'discount', zh: '折扣力度 +3%', en: 'Bigger Discounts +3%' },
        { cost: 2, icon: 'augcost', zh: '强化费用 -2%', en: 'Cheaper Augments -2%' },
        { cost: 6, icon: 'moredisc', zh: '额外折扣概率 +50%', en: 'More Discounts +50%' },
      ],
    },
    {
      id: 'fortune',
      label: '运气',
      labelEn: 'Fortune',
      nodes: [
        { cost: 1, icon: 'luck', zh: '幸运护符（运气提升）', en: 'Lucky Charm (More luck)' },
        { cost: 1, icon: 'luck', zh: '幸运护符（运气提升）', en: 'Lucky Charm (More luck)' },
        { cost: 1, icon: 'luck', zh: '幸运护符（运气提升）', en: 'Lucky Charm (More luck)' },
        { cost: 3, icon: 'legendary', zh: '传说强化出现概率翻倍', en: 'Doubles chance for Legendary Augments' },
        { cost: 2, icon: 'luck', zh: '幸运护符（更多运气）', en: 'Lucky Charm (Even more luck)' },
        { cost: 2, icon: 'luck', zh: '幸运护符（更多运气）', en: 'Lucky Charm (Even more luck)' },
        { cost: 2, icon: 'luck', zh: '幸运护符（更多运气）', en: 'Lucky Charm (Even more luck)' },
        { cost: 6, icon: 'extraaug', zh: '商店额外带强化物品 +1', en: 'Extra Augments in shop +1' },
      ],
    },
  ];

  const MAX_UPGRADE_POINTS = UPGRADE_ROWS.reduce(
    (sum, row) => sum + row.nodes.reduce((a, n) => a + n.cost, 0),
    0
  );

  const I18N = {
    zh: {
      eyebrowMode: 'DOTA 2 · 暗黑狂欢 · 迷乱奇境',
      posterTitle: '迷乱奇境 · 成就墙',
      posterSub: '记录你的最高通关难度、升级加点与图鉴点亮进度，所有数据自动保存在当前浏览器',
      totalLabel: '图鉴收集进度',
      shareBtn: '生成分享图',
      shareGenerating: '生成分享图中…',
      resetBtn: '清空全部',
      resetConfirm: '再次点击确认清空',
      secDifficulty: '通关难度',
      secDifficultyTitle: '通关难度等级',
      secDifficultySub: '点击下方难度徽章标记最高通关等级，疯魔难度支持 6+ 无限递增',
      diffUnclear: '未通关',
      diffHighest: '已通关最高难度',
      diffLevelFmt: (lvl, name) => `${lvl} · ${name}`,
      secUpgrades: '升级点数',
      secUpgradesTitle: '升级点数',
      secUpgradesSub: '按行从左至右点击节点点亮升级效果，再次点击末尾节点可逐级取消',
      upgTotalFmt: (spent, max) => `升级点数（共 ${spent} / ${max} 点）`,
      upgShortFmt: (spent, max) => `${spent} / ${max} 点`,
      upgResetBtn: '重置加点',
      upgCostWord: (c) => `消耗 ${c} 点`,
      secHeroes: '英雄',
      secSouvenirs: '纪念品',
      secAntiques: '古董',
      secHeroesTitle: '英雄展示墙',
      secSouvenirsTitle: '纪念品展示墙',
      secAntiquesTitle: '古董展示墙',
      popSouvenirs: '可用纪念品',
      popAntiques: '可用古董',
      popHeroes: '适用英雄',
      popHint: '点击图标跳转定位',
      litWord: '已点亮',
      unlitWord: '未点亮',
      modalTitle: '成就墙分享图',
      modalHint: '已按当前难度、加点与点亮状态生成高清长图，支持直接下载或复制到剪贴板',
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
      eyebrowMode: 'DOTA 2 · Dark Carnival · Midway of Madness',
      posterTitle: 'Midway of Madness · Achievement Wall',
      posterSub: 'Track your cleared difficulty, upgrade points, and collection — saved locally in your browser.',
      totalLabel: 'Collection Progress',
      shareBtn: 'Share Image',
      shareGenerating: 'Generating…',
      resetBtn: 'Reset All',
      resetConfirm: 'Click again to clear',
      secDifficulty: 'Difficulty',
      secDifficultyTitle: 'Cleared Difficulty',
      secDifficultySub: 'Click any badge to set your highest cleared difficulty; Insanity supports endless 6+ levels.',
      diffUnclear: 'Not Cleared',
      diffHighest: 'Highest Cleared',
      diffLevelFmt: (lvl, name) => `${lvl} · ${name}`,
      secUpgrades: 'Upgrades',
      secUpgradesTitle: 'Upgrade Points',
      secUpgradesSub: 'Click nodes left-to-right in each track to allocate points; click the last lit node to step back.',
      upgTotalFmt: (spent, max) => `Upgrade Points: ${spent} / ${max} PTS`,
      upgShortFmt: (spent, max) => `${spent} / ${max} PTS`,
      upgResetBtn: 'Reset',
      upgCostWord: (c) => `Cost: ${c}`,
      secHeroes: 'Heroes',
      secSouvenirs: 'Souvenirs',
      secAntiques: 'Antiques',
      secHeroesTitle: 'Heroes Wall',
      secSouvenirsTitle: 'Souvenirs Wall',
      secAntiquesTitle: 'Antiques Wall',
      popSouvenirs: 'Souvenirs',
      popAntiques: 'Antiques',
      popHeroes: 'Eligible Heroes',
      popHint: 'Click icon to jump',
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
    diff: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true"><polygon points="8,1.8 14,6.1 11.7,13.6 4.3,13.6 2,6.1"/></svg>',
    upg: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="8" cy="8" r="2.6"/><path d="M8 1.8v1.6M8 12.6v1.6M1.8 8h1.6M12.6 8h1.6M3.6 3.6l1.1 1.1M11.3 11.3l1.1 1.1M12.4 3.6l-1.1 1.1M4.7 11.3l-1.1 1.1"/></svg>',
    hero: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="8" cy="5.4" r="2.7"/><path d="M2.8 13.6c.6-2.7 2.4-4 5.2-4s4.6 1.3 5.2 4"/></svg>',
    souvenir: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 4.5h12v2.2a1.5 1.5 0 0 0 0 2.6v2.2H2V9.3a1.5 1.5 0 0 0 0-2.6z"/><path d="M10.2 4.8v6.4" stroke-dasharray="1.2 1.6"/></svg>',
    antique: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5.8 1.8h4.4M6.4 1.8v2.4C4.4 5 3 6.9 3 9.2 3 12.1 5.2 14.2 8 14.2s5-2.1 5-5c0-2.3-1.4-4.2-3.4-5V1.8"/><path d="M3.4 8.2h9.2"/></svg>',
    download: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2.2v8.2M4.8 7.6 8 10.8l3.2-3.2M2.5 13.2h11"/></svg>',
    copy: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5.2" y="5.2" width="8" height="8" rx="1.6"/><path d="M10.8 5.2V3.6A1.4 1.4 0 0 0 9.4 2.2H3.6A1.4 1.4 0 0 0 2.2 3.6v5.8a1.4 1.4 0 0 0 1.4 1.4h1.6"/></svg>',
    close: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8"/></svg>',
  };

  // Compact vector silhouettes for the 8x8 upgrade nodes matching in-game iconography.
  const NODE_ICONS = {
    attr: '<circle cx="10" cy="10" r="5.2"/><path d="M10 4.8v10.4M4.8 10h10.4"/>',
    allstat: '<circle cx="10" cy="6.4" r="2.2"/><circle cx="6.8" cy="12.4" r="2.2"/><circle cx="13.2" cy="12.4" r="2.2"/>',
    gear: '<circle cx="10" cy="10" r="3"/><path d="M10 3.5v2M10 14.5v2M3.5 10h2M14.5 10h2M5.4 5.4l1.4 1.4M13.2 13.2l1.4 1.4M14.6 5.4l-1.4 1.4M6.8 13.2l-1.4 1.4"/>',
    gearup: '<circle cx="9.2" cy="10.8" r="2.6"/><path d="M9.2 5.4v1.8M9.2 14.4v1.8M3.8 10.8h1.8M12.8 10.8h1.8M14 4.2v3.6M12.2 6h3.6"/>',
    hp: '<path d="M10 15.6s-5.4-3.4-5.4-7.4a3.1 3.1 0 0 1 5.4-2.1 3.1 3.1 0 0 1 5.4 2.1c0 4-5.4 7.4-5.4 7.4z"/>',
    mana: '<path d="M10 3.6c0 0-4.6 5.1-4.6 8.2a4.6 4.6 0 1 0 9.2 0C14.6 8.7 10 3.6 10 3.6z"/>',
    potion: '<path d="M8.2 3.8h3.6M9 3.8v2.6l-3.6 5.6a2 2 0 0 0 1.7 3.1h5.8a2 2 0 0 0 1.7-3.1L11 6.4V3.8"/>',
    life: '<path d="M10 15.6s-5.2-3.3-5.2-7.1a3 3 0 0 1 5.2-2 3 3 0 0 1 5.2 2c0 3.8-5.2 7.1-5.2 7.1z"/><path d="M10 7.6v4M8 9.6h4"/>',
    maxlife: '<path d="M10 15.6s-5.2-3.3-5.2-7.1a3 3 0 0 1 5.2-2 3 3 0 0 1 5.2 2c0 3.8-5.2 7.1-5.2 7.1z"/><path d="M10 6.8v5.2M7.4 9.4h5.2"/>',
    dmg: '<path d="M4.8 15.2 14.6 5.4M10.8 4.8h4.4v4.4M5.6 11.4l3 3"/>',
    as: '<path d="M4.6 14.8 14.8 4.6M4.6 10.6l5-5M9.4 15.4l5-5"/>',
    range: '<path d="M5 15 15 5M9.5 5H15v5.5"/><path d="M4.5 9.5a5.5 5.5 0 0 1 6 6"/>',
    lifesteal: '<path d="M5 6.4 10 4l5 2.4v4.4c0 2.8-2.2 4.5-5 5.6-2.8-1.1-5-2.8-5-5.6V6.4z"/><path d="M7.5 9.6 10 12.2l2.5-2.6"/>',
    castrange: '<path d="M4 10h12M4 6.5v7M16 6.5v7M7 7.8 4.8 10 7 12.2M13 7.8 15.2 10 13 12.2"/>',
    spellamp: '<path d="M10 3.4 11.7 8.3 16.6 10 11.7 11.7 10 16.6 8.3 11.7 3.4 10 8.3 8.3z"/>',
    cdr: '<path d="M6.2 4.2h7.6M6.2 15.8h7.6M7 4.2c0 3.2 3 4.2 3 5.8s-3 2.6-3 5.8M13 4.2c0 3.2-3 4.2-3 5.8s3 2.6 3 5.8"/>',
    aoe: '<circle cx="10" cy="10" r="5.6" stroke-dasharray="2.4 2.2"/><circle cx="10" cy="10" r="2.2"/>',
    spellls: '<path d="M10 3.6c-3.2 1.8-5.2 4.4-5.2 7.4a5.2 5.2 0 1 0 10.4 0c0-3-2-5.6-5.2-7.4z"/><path d="M8.4 10.4h3.2M10 8.8v3.2"/>',
    mres: '<path d="M10 3.8 15.2 6v4.4c0 3.1-2.2 5-5.2 6.1-3-1.1-5.2-3-5.2-6.1V6L10 3.8z"/><circle cx="10" cy="9.8" r="1.8"/>',
    ms: '<path d="M5.2 14.4h9.6v-2.2l-3.4-1.4V6.2H7.6v4.6l-2.4 1.6v2z"/>',
    armor: '<path d="M6.2 4.8 10 3.6l3.8 1.2 1.4 3.2-2 1.2v6H6.8v-6l-2-1.2 1.4-3.2z"/>',
    evasion: '<path d="M4.6 10a5.4 5.4 0 0 1 9.2-3.8M15.4 10a5.4 5.4 0 0 1-9.2 3.8"/><circle cx="10" cy="10" r="1.8"/>',
    mspct: '<path d="M4.5 14.6h10.8v-2.2l-3.6-1.4V6H7.8v4.6L4.5 12.4v2.2zM13.5 5.4l2.2-1.6M13.5 8.2l2.4-.8"/>',
    gold: '<circle cx="8.6" cy="10.4" r="4.2"/><path d="M11.6 6.4a4.2 4.2 0 1 1 0 8"/>',
    rerollcost: '<path d="M4.4 9.6 10 4h5.4v5.4l-5.6 5.6-5.4-5.4z"/><circle cx="12.6" cy="6.8" r="1"/>',
    lto: '<path d="M10 3.8 12 7.6l4.2.7-3 3 .7 4.2-3.9-2-3.9 2 .7-4.2-3-3 4.2-.7z"/>',
    freereroll: '<path d="M14.6 8.2A5.2 5.2 0 0 0 5.4 6.6M5.4 11.8a5.2 5.2 0 0 0 9.2 1.6"/><path d="M5.4 4v2.8h2.8M14.6 16v-2.8h-2.8"/>',
    shopslot: '<rect x="3.8" y="6.2" width="12.4" height="7.6" rx="1.6"/><path d="M7.6 6.2v7.6M12.4 10h2.4M13.6 8.8v2.4"/>',
    discount: '<path d="M4.4 10 10 4.4h5.4v5.4L9.8 15.4 4.4 10z"/><path d="M9.6 11.2 12.6 8.2"/>',
    augcost: '<circle cx="10" cy="10" r="4.4"/><path d="M10 4v1.4M10 14.6V16M4 10h1.4M14.6 10H16M10 7.8v4.4M8.4 10h3.2"/>',
    lifecost: '<path d="M4.4 10 10 4.4h5.4v5.4L9.8 15.4 4.4 10z"/><path d="M10 8.2v3.6M8.2 10h3.6"/>',
    moredisc: '<path d="M4 10 9.4 4.6h5v5L9 15 4 10z"/><path d="M11.6 15.2 16 10.8"/>',
    luck: '<path d="M6.4 6.2a4.6 4.6 0 1 0 7.2 0"/><path d="M6.4 5.2v2.2M13.6 5.2v2.2"/>',
    legendary: '<path d="M10 3.2 11.8 7.4 16.4 8 13 11.1 13.9 15.6 10 13.4 6.1 15.6 7 11.1 3.6 8 8.2 7.4z"/>',
    extraaug: '<circle cx="10" cy="10" r="5.4" stroke-dasharray="3 2"/><path d="M10 7.4v5.2M7.4 10h5.2"/>',
  };

  const state = {
    lang: 'zh',
    data: null,
    host: null,
    difficulty: 0,
    upgrades: Object.fromEntries(UPGRADE_ROWS.map((r) => [r.id, 0])),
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
    onNavigate: null,
    popEl: null,
    popAnchor: null,
    popOpenTimer: 0,
    popCloseTimer: 0,
    popPendingBadge: null,
    grayCache: new Map(),
    grayQueue: [],
    grayRunning: false,
  };

  const POP_OPEN_MS = 150;
  const POP_CLOSE_MS = 220;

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

  function diffInfo(level) {
    if (!level || level <= 0) return null;
    const idx = Math.min(level, 6) - 1;
    const base = DIFFICULTIES[idx];
    return {
      level,
      name: state.lang === 'en' ? base.nameEn : base.name,
      desc: state.lang === 'en' ? base.descEn : base.desc,
    };
  }

  function getUpgradeStats() {
    let spent = 0;
    const byRow = {};
    for (let i = 0; i < UPGRADE_ROWS.length; i += 1) {
      const row = UPGRADE_ROWS[i];
      const lvl = Math.max(0, Math.min(row.nodes.length, state.upgrades[row.id] || 0));
      let rowSpent = 0;
      let rowMax = 0;
      for (let j = 0; j < row.nodes.length; j += 1) {
        rowMax += row.nodes[j].cost;
        if (j < lvl) rowSpent += row.nodes[j].cost;
      }
      byRow[row.id] = { level: lvl, spent: rowSpent, max: rowMax };
      spent += rowSpent;
    }
    return { spent, max: MAX_UPGRADE_POINTS, byRow };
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
      if (parsed && Number.isInteger(parsed.difficulty) && parsed.difficulty >= 0 && parsed.difficulty <= 99) {
        state.difficulty = parsed.difficulty;
      }
      if (parsed && parsed.upgrades && typeof parsed.upgrades === 'object') {
        UPGRADE_ROWS.forEach((row) => {
          const v = parsed.upgrades[row.id];
          if (Number.isInteger(v) && v >= 0 && v <= row.nodes.length) {
            state.upgrades[row.id] = v;
          }
        });
      }
    } catch (_) {
      // Ignore corrupt or blocked localStorage gracefully.
    }
  }

  function saveProgress() {
    try {
      const payload = {
        difficulty: state.difficulty,
        upgrades: { ...state.upgrades },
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
    const upg = getUpgradeStats();
    const hasAnyProgress = lit > 0 || state.difficulty > 0 || upg.spent > 0;
    return { hLit, hTot, sLit, sTot, aLit, aTot, lit, total, pct, upg, difficulty: state.difficulty, hasAnyProgress };
  }

  function updateProgressDom() {
    if (!state.host) return;
    const c = getCounts();
    const t = tr();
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

    const dInfo = diffInfo(state.difficulty);
    const diffText = dInfo ? t.diffLevelFmt(dInfo.level, dInfo.name) : t.diffUnclear;
    setText('[data-ach-stat="difficulty"]', diffText);
    setText('[data-ach-stat="upgrades"]', t.upgShortFmt(c.upg.spent, c.upg.max));
    setText('[data-ach-stat="heroes"]', `${c.hLit} / ${c.hTot}`);
    setText('[data-ach-stat="souvenirs"]', `${c.sLit} / ${c.sTot}`);
    setText('[data-ach-stat="antiques"]', `${c.aLit} / ${c.aTot}`);

    setText('[data-ach-sec-frac="heroes"]', `${c.hLit} / ${c.hTot}`);
    setText('[data-ach-sec-frac="souvenirs"]', `${c.sLit} / ${c.sTot}`);
    setText('[data-ach-sec-frac="antiques"]', `${c.aLit} / ${c.aTot}`);

    setWidth('[data-ach-sec-bar="heroes"]', c.hTot ? c.hLit / c.hTot : 0);
    setWidth('[data-ach-sec-bar="souvenirs"]', c.sTot ? c.sLit / c.sTot : 0);
    setWidth('[data-ach-sec-bar="antiques"]', c.aTot ? c.aLit / c.aTot : 0);

    // Update difficulty UI
    setText('[data-ach-diff-cur]', diffText);
    const stepWrap = state.host.querySelector('[data-ach-diff-stepper]');
    if (stepWrap) stepWrap.hidden = state.difficulty < 6;
    const endlessNum = state.host.querySelector('[data-ach-diff-num="6"]');
    if (endlessNum) endlessNum.textContent = String(state.difficulty >= 6 ? state.difficulty : 6);
    state.host.querySelectorAll('.ach-diff-card').forEach((card) => {
      const lvl = parseInt(card.dataset.achDiff, 10);
      const isCleared = state.difficulty >= lvl;
      const isTop = (lvl < 6 && state.difficulty === lvl) || (lvl === 6 && state.difficulty >= 6);
      card.classList.toggle('is-cleared', isCleared);
      card.classList.toggle('is-top', isTop);
      card.setAttribute('aria-pressed', isCleared ? 'true' : 'false');
    });

    // Update upgrades UI
    setText('[data-ach-upg-frac]', t.upgShortFmt(c.upg.spent, c.upg.max));
    setText('[data-ach-upg-total-num]', String(c.upg.spent));
    setText('[data-ach-upg-total-text]', t.upgTotalFmt(c.upg.spent, c.upg.max));
    setWidth('[data-ach-upg-bar]', c.upg.max ? c.upg.spent / c.upg.max : 0);
    const upgReset = state.host.querySelector('[data-ach-upg-reset]');
    if (upgReset) upgReset.disabled = c.upg.spent === 0;

    UPGRADE_ROWS.forEach((row) => {
      const st = c.upg.byRow[row.id];
      setText(`[data-ach-upg-row-pts="${row.id}"]`, `${st.spent}/${st.max}`);
      const rowEl = state.host.querySelector(`[data-ach-upg-row="${row.id}"]`);
      if (!rowEl) return;
      rowEl.querySelectorAll('.ach-upg-slot').forEach((slotEl) => {
        const idx = parseInt(slotEl.dataset.achUpgIdx, 10);
        const lit = idx <= st.level;
        const linkLit = idx < st.level;
        slotEl.classList.toggle('is-lit', lit);
        slotEl.classList.toggle('is-link-lit', linkLit);
        const btn = slotEl.querySelector('.ach-upg-node');
        if (btn) btn.setAttribute('aria-pressed', lit ? 'true' : 'false');
      });
    });

    const resetBtn = state.host.querySelector('[data-ach-reset]');
    if (resetBtn) {
      resetBtn.disabled = !c.hasAnyProgress;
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

  function buildDifficultySectionHtml() {
    const t = tr();
    const cur = diffInfo(state.difficulty);
    const curText = cur ? t.diffLevelFmt(cur.level, cur.name) : t.diffUnclear;

    const cardsHtml = DIFFICULTIES.map((d) => {
      const isCleared = state.difficulty >= d.level;
      const isTop = (d.level < 6 && state.difficulty === d.level) || (d.level === 6 && state.difficulty >= 6);
      const dispNum = d.level === 6 && state.difficulty >= 6 ? state.difficulty : d.level;
      const name = state.lang === 'en' ? d.nameEn : d.name;
      const desc = state.lang === 'en' ? d.descEn : d.desc;
      return `<button type="button" class="ach-diff-card${isCleared ? ' is-cleared' : ''}${isTop ? ' is-top' : ''}" data-ach-diff="${d.level}" aria-pressed="${isCleared ? 'true' : 'false'}">
        <span class="ach-diff-crest" aria-hidden="true">
          <svg viewBox="0 0 80 76" class="ach-diff-svg">
            <polygon class="crest-outer" points="40,3 76,28 62,72 18,72 4,28"/>
            <polygon class="crest-inner" points="40,9 70,30 58,66 22,66 10,30"/>
            <circle class="crest-swirl" cx="40" cy="40" r="19"/>
          </svg>
          <span class="ach-diff-num" data-ach-diff-num="${d.level}">${dispNum}</span>
        </span>
        <span class="ach-diff-ribbon">${esc(name)}</span>
        <span class="ach-diff-desc">${esc(desc)}</span>
      </button>`;
    }).join('');

    return `<section class="ach-section ach-sec-difficulty" id="ach-sec-difficulty">
      <div class="ach-sec-head">
        <div class="ach-sec-title-wrap">
          <span class="ach-sec-ico is-crimson">${SVGS.diff}</span>
          <h3 class="ach-sec-title">${esc(t.secDifficultyTitle)}</h3>
          <span class="ach-sec-sub">${esc(t.secDifficultySub)}</span>
        </div>
        <div class="ach-diff-head-right">
          <span class="ach-diff-badge" data-ach-diff-cur>${esc(curText)}</span>
          <span class="ach-diff-stepper" data-ach-diff-stepper ${state.difficulty < 6 ? 'hidden' : ''}>
            <button type="button" class="ach-step-btn" data-ach-diff-step="-1" aria-label="-">−</button>
            <button type="button" class="ach-step-btn" data-ach-diff-step="1" aria-label="+">+</button>
          </span>
        </div>
      </div>
      <div class="ach-diff-grid">${cardsHtml}</div>
    </section>`;
  }

  function buildUpgradesSectionHtml() {
    const t = tr();
    const upg = getUpgradeStats();
    const pct = upg.max ? (upg.spent / upg.max) * 100 : 0;

    const rowsHtml = UPGRADE_ROWS.map((row) => {
      const st = upg.byRow[row.id];
      const rowName = state.lang === 'en' ? row.labelEn : row.label;
      const nodesHtml = row.nodes.map((node, i) => {
        const idx = i + 1;
        const lit = idx <= st.level;
        const linkLit = idx < st.level;
        const isMajor = idx === 4 || idx === 8;
        const tipText = `${state.lang === 'en' ? node.en : node.zh} (${t.upgCostWord(node.cost)})`;
        const svgPath = NODE_ICONS[node.icon] || NODE_ICONS.gear;
        return `<div class="ach-upg-slot${isMajor ? ' is-major' : ''}${lit ? ' is-lit' : ''}${linkLit ? ' is-link-lit' : ''}" data-ach-upg-idx="${idx}">
          <button type="button" class="ach-upg-node" data-ach-upg-row-id="${row.id}" data-ach-upg-col="${idx}" aria-pressed="${lit ? 'true' : 'false'}" title="${esc(tipText)}">
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${svgPath}</svg>
          </button>
          <span class="ach-upg-cost">${node.cost}</span>
        </div>`;
      }).join('');

      return `<div class="ach-upg-row" data-ach-upg-row="${row.id}">
        <div class="ach-upg-row-label">
          <span class="ach-upg-row-name">${esc(rowName)}</span>
          <span class="ach-upg-row-pts" data-ach-upg-row-pts="${row.id}">${st.spent}/${st.max}</span>
        </div>
        <div class="ach-upg-track">${nodesHtml}</div>
      </div>`;
    }).join('');

    return `<section class="ach-section ach-sec-upgrades" id="ach-sec-upgrades">
      <div class="ach-sec-head">
        <div class="ach-sec-title-wrap">
          <span class="ach-sec-ico is-gold">${SVGS.upg}</span>
          <h3 class="ach-sec-title">${esc(t.secUpgradesTitle)}</h3>
          <span class="ach-sec-sub">${esc(t.secUpgradesSub)}</span>
        </div>
        <div class="ach-sec-progress">
          <span class="ach-sec-bar-track"><span class="ach-sec-bar-fill" data-ach-upg-bar style="width:${pct.toFixed(1)}%"></span></span>
          <span class="ach-sec-frac" data-ach-upg-frac>${esc(t.upgShortFmt(upg.spent, upg.max))}</span>
        </div>
      </div>
      <div class="ach-upg-tree">${rowsHtml}</div>
      <div class="ach-upg-foot">
        <span class="ach-upg-pill" data-ach-upg-total-num>${upg.spent}</span>
        <span class="ach-upg-summary" data-ach-upg-total-text>${esc(t.upgTotalFmt(upg.spent, upg.max))}</span>
        <button type="button" class="ach-upg-reset-btn" data-ach-upg-reset ${upg.spent === 0 ? 'disabled' : ''}>${esc(t.upgResetBtn)}</button>
      </div>
    </section>`;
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
    const dInfo = diffInfo(state.difficulty);
    const diffText = dInfo ? t.diffLevelFmt(dInfo.level, dInfo.name) : t.diffUnclear;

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
                  <button type="button" class="ach-stat-pill is-difficulty" data-ach-jump="difficulty">
                    <span class="ach-stat-dot"></span><span>${esc(t.secDifficulty)}</span><strong data-ach-stat="difficulty">${esc(diffText)}</strong>
                  </button>
                  <button type="button" class="ach-stat-pill is-upgrades" data-ach-jump="upgrades">
                    <span class="ach-stat-dot"></span><span>${esc(t.secUpgrades)}</span><strong data-ach-stat="upgrades">${esc(t.upgShortFmt(c.upg.spent, c.upg.max))}</strong>
                  </button>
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
                <button type="button" class="ach-reset-btn" data-ach-reset ${!c.hasAnyProgress ? 'disabled' : ''}>
                  ${SVGS.reset}<span data-ach-reset-label>${esc(t.resetBtn)}</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        ${buildDifficultySectionHtml()}
        ${buildUpgradesSectionHtml()}
        ${buildSectionHtml('heroes', t.secHeroesTitle, SVGS.hero, d.heroes, true)}
        ${buildSectionHtml('souvenirs', t.secSouvenirsTitle, SVGS.souvenir, d.souvenirs, false)}
        ${buildSectionHtml('antiques', t.secAntiquesTitle, SVGS.antique, d.antiques, false)}
      </div>`;

    state.built = true;
    state.lastRenderedLang = state.lang;
    hideAchPop();
    initGrayscaleBaking();
  }

  function buildRelations(data) {
    if (state.relations) return;
    const heroById = new Map();
    const heroIdByName = new Map();
    const svById = new Map();
    const antById = new Map();
    const heroToSouvenirs = new Map();
    const heroToAntiques = new Map();
    const souvenirToHeroes = new Map();
    const antiqueToHeroes = new Map();

    (data.heroes || []).forEach((h) => {
      heroById.set(h.id, h);
      heroIdByName.set(h.name, h.id);
      if (h.nameEn) heroIdByName.set(h.nameEn, h.id);
      heroToSouvenirs.set(h.id, []);
      heroToAntiques.set(h.id, []);
    });

    (data.souvenirs || []).forEach((sv) => {
      svById.set(sv.id, sv);
      const heroes = [];
      (sv.heroes || []).forEach((hn) => {
        const hid = heroIdByName.get(hn);
        if (hid) {
          heroes.push(heroById.get(hid));
          heroToSouvenirs.get(hid).push(sv);
        }
      });
      souvenirToHeroes.set(sv.id, heroes);
    });

    (data.antiques || []).forEach((ant) => {
      antById.set(ant.id, ant);
      const heroes = [];
      (ant.heroes || []).forEach((hn) => {
        const hid = heroIdByName.get(hn);
        if (hid) {
          heroes.push(heroById.get(hid));
          heroToAntiques.get(hid).push(ant);
        }
      });
      antiqueToHeroes.set(ant.id, heroes);
    });

    state.relations = { heroById, svById, antById, heroToSouvenirs, heroToAntiques, souvenirToHeroes, antiqueToHeroes };
  }

  function clearPopTimers() {
    if (state.popOpenTimer) {
      clearTimeout(state.popOpenTimer);
      state.popOpenTimer = 0;
    }
    if (state.popCloseTimer) {
      clearTimeout(state.popCloseTimer);
      state.popCloseTimer = 0;
    }
    state.popPendingBadge = null;
  }

  function hideAchPop() {
    clearPopTimers();
    state.popAnchor = null;
    if (state.popEl) {
      state.popEl.classList.remove('is-open');
      state.popEl.hidden = true;
    }
  }

  function ensureAchPop() {
    if (state.popEl) return state.popEl;
    const pop = document.createElement('div');
    pop.className = 'ach-pop';
    pop.hidden = true;
    pop.setAttribute('role', 'dialog');
    document.body.appendChild(pop);

    pop.addEventListener('pointerenter', () => {
      if (state.popCloseTimer) {
        clearTimeout(state.popCloseTimer);
        state.popCloseTimer = 0;
      }
    });
    pop.addEventListener('pointerleave', () => schedulePopClose());
    pop.addEventListener('click', (ev) => {
      const btn = ev.target.closest('[data-ach-nav-tab]');
      if (!btn) return;
      const tab = btn.dataset.achNavTab;
      const heroId = btn.dataset.achNavHero;
      const targetId = btn.dataset.achNavTarget || '';
      hideAchPop();
      if (typeof state.onNavigate === 'function') {
        state.onNavigate({ heroId, tab, targetId });
      }
    });

    state.popEl = pop;
    return pop;
  }

  function positionAchPop(pop, anchor) {
    const orb = anchor.querySelector('.ach-orb') || anchor;
    const r = orb.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const pad = 12;
    const gap = 10;

    pop.style.left = '0px';
    pop.style.top = '0px';
    const pw = pop.offsetWidth;
    const ph = pop.offsetHeight;

    let left = r.left + r.width / 2 - pw / 2;
    left = Math.max(pad, Math.min(vw - pw - pad, left));

    let top = r.bottom + gap;
    if (top + ph > vh - pad && r.top - gap - ph >= pad) {
      top = r.top - gap - ph;
    } else if (top + ph > vh - pad) {
      top = Math.max(pad, vh - ph - pad);
    }

    pop.style.left = `${Math.round(left)}px`;
    pop.style.top = `${Math.round(top)}px`;
  }

  function showAchPop(badge) {
    if (!badge || !state.relations) return;
    const cat = badge.dataset.achCat;
    const id = badge.dataset.achId;
    if (!cat || !id) return;

    const t = tr();
    const rel = state.relations;
    let title = '';
    let bodyHtml = '';

    const renderPopImg = (colorSrc, alt, isLit) => {
      if (isLit) return `<img src="${esc(colorSrc)}" alt="${esc(alt)}" decoding="async">`;
      const graySrc = state.grayCache.get(colorSrc);
      if (graySrc) return `<img class="is-baked-gray" src="${esc(graySrc)}" alt="${esc(alt)}" decoding="async">`;
      return `<img src="${esc(colorSrc)}" alt="${esc(alt)}" decoding="async">`;
    };

    if (cat === 'heroes') {
      const hero = rel.heroById.get(id);
      if (!hero) return;
      title = itemName(hero);
      const svs = rel.heroToSouvenirs.get(id) || [];
      const ants = rel.heroToAntiques.get(id) || [];
      if (!svs.length && !ants.length) return;

      if (svs.length) {
        let svLit = 0;
        const icons = svs.map((sv) => {
          const isLit = state.lit.souvenirs.has(sv.id);
          if (isLit) svLit += 1;
          const nm = itemName(sv);
          const kindCls = sv.kind ? ` kind-${sv.kind}` : '';
          const tip = `${nm} · ${isLit ? t.litWord : t.unlitWord}`;
          return `<button type="button" class="ach-pop-icon is-item${kindCls}${isLit ? ' is-lit' : ''}" data-ach-nav-tab="souvenirs" data-ach-nav-hero="${esc(id)}" data-ach-nav-target="${esc(sv.id)}" title="${esc(tip)}" aria-label="${esc(tip)}">${renderPopImg(sv.icon, nm, isLit)}</button>`;
        }).join('');
        bodyHtml += `<div class="ach-pop-group">
          <div class="ach-pop-ghead"><span>${esc(t.popSouvenirs)}</span><strong>${svLit} / ${svs.length}</strong></div>
          <div class="ach-pop-icons">${icons}</div>
        </div>`;
      }
      if (ants.length) {
        let antLit = 0;
        const icons = ants.map((ant) => {
          const isLit = state.lit.antiques.has(ant.id);
          if (isLit) antLit += 1;
          const nm = itemName(ant);
          const tip = `${nm} · ${isLit ? t.litWord : t.unlitWord}`;
          return `<button type="button" class="ach-pop-icon is-item is-antique${isLit ? ' is-lit' : ''}" data-ach-nav-tab="antiques" data-ach-nav-hero="${esc(id)}" data-ach-nav-target="${esc(ant.id)}" title="${esc(tip)}" aria-label="${esc(tip)}">${renderPopImg(ant.icon, nm, isLit)}</button>`;
        }).join('');
        bodyHtml += `<div class="ach-pop-group">
          <div class="ach-pop-ghead"><span>${esc(t.popAntiques)}</span><strong>${antLit} / ${ants.length}</strong></div>
          <div class="ach-pop-icons">${icons}</div>
        </div>`;
      }
    } else if (cat === 'souvenirs' || cat === 'antiques') {
      const item = cat === 'souvenirs' ? rel.svById.get(id) : rel.antById.get(id);
      const heroes = (cat === 'souvenirs' ? rel.souvenirToHeroes.get(id) : rel.antiqueToHeroes.get(id)) || [];
      if (!item || !heroes.length) return;
      title = itemName(item);
      let hLit = 0;
      const icons = heroes.map((h) => {
        const isLit = state.lit.heroes.has(h.id);
        if (isLit) hLit += 1;
        const nm = itemName(h);
        const tip = `${nm} · ${isLit ? t.litWord : t.unlitWord}`;
        return `<button type="button" class="ach-pop-icon is-hero${isLit ? ' is-lit' : ''}" data-ach-nav-tab="heroes" data-ach-nav-hero="${esc(h.id)}" data-ach-nav-target="${esc(h.id)}" title="${esc(tip)}" aria-label="${esc(tip)}">${renderPopImg(h.portrait, nm, isLit)}</button>`;
      }).join('');
      bodyHtml = `<div class="ach-pop-group">
        <div class="ach-pop-ghead"><span>${esc(t.popHeroes)}</span><strong>${hLit} / ${heroes.length}</strong></div>
        <div class="ach-pop-icons is-heroes">${icons}</div>
      </div>`;
    } else {
      return;
    }

    const pop = ensureAchPop();
    pop.classList.toggle('is-wide', cat === 'heroes');
    pop.innerHTML = `<div class="ach-pop-head">
      <span class="ach-pop-title">${esc(title)}</span>
      <span class="ach-pop-hint">${esc(t.popHint)}</span>
    </div>${bodyHtml}`;

    state.popAnchor = badge;
    pop.hidden = false;
    positionAchPop(pop, badge);
    pop.classList.add('is-open');
  }

  function schedulePopOpen(badge) {
    if (!badge) return;
    if (state.popCloseTimer) {
      clearTimeout(state.popCloseTimer);
      state.popCloseTimer = 0;
    }
    if (state.popAnchor === badge && state.popEl && !state.popEl.hidden) {
      if (state.popOpenTimer) {
        clearTimeout(state.popOpenTimer);
        state.popOpenTimer = 0;
      }
      state.popPendingBadge = null;
      return;
    }
    if (state.popPendingBadge === badge && state.popOpenTimer) return;
    if (state.popOpenTimer) clearTimeout(state.popOpenTimer);
    state.popPendingBadge = badge;
    state.popOpenTimer = setTimeout(() => {
      state.popOpenTimer = 0;
      const target = state.popPendingBadge;
      state.popPendingBadge = null;
      if (target && state.host && state.host.contains(target)) {
        showAchPop(target);
      }
    }, POP_OPEN_MS);
  }

  function schedulePopClose() {
    if (state.popOpenTimer) {
      clearTimeout(state.popOpenTimer);
      state.popOpenTimer = 0;
    }
    state.popPendingBadge = null;
    if (!state.popEl || state.popEl.hidden) return;
    if (state.popCloseTimer) return;
    state.popCloseTimer = setTimeout(() => {
      state.popCloseTimer = 0;
      hideAchPop();
    }, POP_CLOSE_MS);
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
    state.difficulty = 0;
    UPGRADE_ROWS.forEach((r) => { state.upgrades[r.id] = 0; });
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

  function handleDifficultyClick(lvl) {
    if (lvl === 6) {
      state.difficulty = state.difficulty >= 6 ? 5 : 6;
    } else {
      state.difficulty = state.difficulty === lvl ? lvl - 1 : lvl;
    }
    saveProgress();
    updateProgressDom();
    if (state.resetArmed) disarmReset();
  }

  function handleDifficultyStep(delta) {
    const next = Math.max(6, Math.min(99, (state.difficulty || 6) + delta));
    state.difficulty = next;
    saveProgress();
    updateProgressDom();
    if (state.resetArmed) disarmReset();
  }

  function handleUpgradeNodeClick(rowId, colIdx) {
    if (!(rowId in state.upgrades)) return;
    const cur = state.upgrades[rowId] || 0;
    state.upgrades[rowId] = cur === colIdx ? colIdx - 1 : colIdx;
    saveProgress();
    updateProgressDom();
    if (state.resetArmed) disarmReset();
  }

  function handleUpgradeReset() {
    UPGRADE_ROWS.forEach((r) => { state.upgrades[r.id] = 0; });
    saveProgress();
    updateProgressDom();
    if (state.resetArmed) disarmReset();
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
      const diffBtn = ev.target.closest('[data-ach-diff]');
      if (diffBtn) {
        handleDifficultyClick(parseInt(diffBtn.dataset.achDiff, 10));
        return;
      }
      const stepBtn = ev.target.closest('[data-ach-diff-step]');
      if (stepBtn) {
        handleDifficultyStep(parseInt(stepBtn.dataset.achDiffStep, 10));
        return;
      }
      const upgNode = ev.target.closest('[data-ach-upg-col]');
      if (upgNode) {
        handleUpgradeNodeClick(upgNode.dataset.achUpgRowId, parseInt(upgNode.dataset.achUpgCol, 10));
        return;
      }
      if (ev.target.closest('[data-ach-upg-reset]')) {
        handleUpgradeReset();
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

    // Floating icon-only popover on hover (zero wall-wide DOM mutations).
    host.addEventListener('pointerover', (ev) => {
      if (ev.pointerType === 'touch') return;
      const badge = ev.target.closest('.ach-badge');
      if (badge) schedulePopOpen(badge);
    });
    host.addEventListener('pointerout', (ev) => {
      if (ev.pointerType === 'touch') return;
      const badge = ev.target.closest('.ach-badge');
      if (!badge) return;
      const rel = ev.relatedTarget;
      if (rel && state.popEl && state.popEl.contains(rel)) return;
      const next = rel && rel.closest ? rel.closest('.ach-badge') : null;
      if (next !== badge) {
        if (next && host.contains(next)) schedulePopOpen(next);
        else schedulePopClose();
      }
    });
    host.addEventListener('pointerleave', (ev) => {
      if (ev.relatedTarget && state.popEl && state.popEl.contains(ev.relatedTarget)) return;
      schedulePopClose();
    });
    window.addEventListener('scroll', () => {
      if (state.popEl && !state.popEl.hidden) hideAchPop();
      else clearPopTimers();
    }, { passive: true });
    document.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape' && state.popEl && !state.popEl.hidden) hideAchPop();
    });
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

  function drawPentagonShield(ctx, cx, cy, r, cleared, isTop, numText, fontFamily) {
    const pts = [];
    for (let i = 0; i < 5; i += 1) {
      const ang = -Math.PI / 2 + (i * Math.PI * 2) / 5;
      pts.push([cx + Math.cos(ang) * r, cy + Math.sin(ang) * r]);
    }
    const trace = (scale) => {
      ctx.beginPath();
      for (let i = 0; i < 5; i += 1) {
        const px = cx + (pts[i][0] - cx) * scale;
        const py = cy + (pts[i][1] - cy) * scale;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
    };

    ctx.save();
    if (isTop) {
      ctx.shadowColor = 'rgba(220, 66, 76, 0.72)';
      ctx.shadowBlur = 18;
    }
    trace(1);
    const outerGrad = ctx.createLinearGradient(cx, cy - r, cx, cy + r);
    if (cleared) {
      outerGrad.addColorStop(0, '#f3d79b');
      outerGrad.addColorStop(1, '#8d6437');
    } else {
      outerGrad.addColorStop(0, '#494756');
      outerGrad.addColorStop(1, '#262430');
    }
    ctx.fillStyle = outerGrad;
    ctx.fill();
    ctx.shadowBlur = 0;

    trace(0.86);
    const innerGrad = ctx.createRadialGradient(cx, cy - r * 0.15, 2, cx, cy, r * 0.9);
    if (cleared) {
      innerGrad.addColorStop(0, '#b92b35');
      innerGrad.addColorStop(1, '#4c0f16');
    } else {
      innerGrad.addColorStop(0, '#2a2735');
      innerGrad.addColorStop(1, '#14121b');
    }
    ctx.fillStyle = innerGrad;
    ctx.fill();

    ctx.font = `900 ${Math.round(r * 0.72)}px ${fontFamily}`;
    ctx.fillStyle = cleared ? '#fff8ec' : '#7b748b';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(String(numText), cx, cy + 2);
    ctx.restore();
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
    const POSTER_H = 326;
    const DIFF_H = 226;
    const UPG_H = 496;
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
    let totalH = PAD + POSTER_H + GAP + DIFF_H + GAP + UPG_H + GAP;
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

    // Base dark background
    ctx.fillStyle = '#09080d';
    ctx.fillRect(0, 0, W, totalH);

    // ---- 1. Poster Banner ----
    let y = PAD;
    ctx.save();
    roundRectPath(ctx, PAD, y, CARD_W, POSTER_H, 22);
    ctx.clip();
    ctx.fillStyle = '#14111c';
    ctx.fillRect(PAD, y, CARD_W, POSTER_H);
    const posterImg = imgMap.get(POSTER_URL);
    if (posterImg) drawCoverImage(ctx, posterImg, PAD, y, CARD_W, POSTER_H, 0.24);
    const scrim = ctx.createLinearGradient(PAD, y, PAD + CARD_W, y);
    scrim.addColorStop(0, 'rgba(9, 8, 14, 0.94)');
    scrim.addColorStop(0.5, 'rgba(11, 10, 18, 0.8)');
    scrim.addColorStop(0.8, 'rgba(11, 10, 18, 0.34)');
    scrim.addColorStop(1, 'rgba(9, 8, 14, 0.24)');
    ctx.fillStyle = scrim;
    ctx.fillRect(PAD, y, CARD_W, POSTER_H);
    const bottomScrim = ctx.createLinearGradient(0, y + POSTER_H * 0.55, 0, y + POSTER_H);
    bottomScrim.addColorStop(0, 'rgba(9, 8, 14, 0)');
    bottomScrim.addColorStop(1, 'rgba(9, 8, 14, 0.78)');
    ctx.fillStyle = bottomScrim;
    ctx.fillRect(PAD, y, CARD_W, POSTER_H);
    ctx.restore();

    const emblemImg = imgMap.get(emblemUrl);
    if (emblemImg && emblemImg.naturalWidth && emblemImg.naturalHeight) {
      const ew = 300;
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

    ctx.save();
    roundRectPath(ctx, PAD + 0.75, y + 0.75, CARD_W - 1.5, POSTER_H - 1.5, 22);
    ctx.lineWidth = 1.6;
    ctx.strokeStyle = 'rgba(226, 189, 120, 0.46)';
    ctx.stroke();
    ctx.restore();

    const px = PAD + 36;
    let py = y + 34;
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

    py += 56;
    const titleGrad = ctx.createLinearGradient(px, py - 24, px, py + 16);
    titleGrad.addColorStop(0, '#fff5dc');
    titleGrad.addColorStop(1, '#e6be74');
    ctx.font = `800 36px ${fontFamily}`;
    ctx.fillStyle = titleGrad;
    ctx.fillText(t.posterTitle, px, py);

    py += 44;
    const barW = 560;
    ctx.font = `600 14px ${fontFamily}`;
    ctx.fillStyle = '#c8c0d4';
    ctx.fillText(t.totalLabel, px, py);
    ctx.font = `800 18px ${fontFamily}`;
    ctx.fillStyle = '#f5d998';
    ctx.textAlign = 'right';
    ctx.fillText(`${c.lit} / ${c.total}  (${c.pct}%)`, px + barW, py);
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

    py += 26;
    const dInfo = diffInfo(state.difficulty);
    const diffText = dInfo ? t.diffLevelFmt(dInfo.level, dInfo.name) : t.diffUnclear;
    const statItems = [
      { label: t.secDifficulty, val: diffText, dot: '#e05760' },
      { label: t.secUpgrades, val: t.upgShortFmt(c.upg.spent, c.upg.max), dot: '#f7d88b' },
      { label: t.secHeroes, val: `${c.hLit}/${c.hTot}`, dot: '#e2bd78' },
      { label: t.secSouvenirs, val: `${c.sLit}/${c.sTot}`, dot: '#b79cf7' },
      { label: t.secAntiques, val: `${c.aLit}/${c.aTot}`, dot: '#f5c86b' },
    ];
    let sx = px;
    let sy = py;
    statItems.forEach((st) => {
      ctx.font = `600 13px ${fontFamily}`;
      const lw = ctx.measureText(st.label).width;
      ctx.font = `800 13.5px ${fontFamily}`;
      const vw = ctx.measureText(st.val).width;
      const pillW = 26 + lw + 8 + vw + 14;
      if (sx + pillW > px + 760) {
        sx = px;
        sy += 40;
      }
      roundRectPath(ctx, sx, sy, pillW, 32, 10);
      ctx.fillStyle = 'rgba(12, 10, 19, 0.82)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
      ctx.lineWidth = 1.1;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(sx + 14, sy + 16, 4, 0, Math.PI * 2);
      ctx.fillStyle = st.dot;
      ctx.fill();

      ctx.font = `600 13px ${fontFamily}`;
      ctx.fillStyle = '#c8c0d4';
      ctx.fillText(st.label, sx + 24, sy + 16.5);

      ctx.font = `800 13.5px ${fontFamily}`;
      ctx.fillStyle = '#f5f0e8';
      ctx.fillText(st.val, sx + 24 + lw + 8, sy + 16.5);
      sx += pillW + 10;
    });

    y += POSTER_H + GAP;

    // Helper for card surface + top hairline + header
    const drawCardFrame = (cy, ch, accent, hairline, title, rightText) => {
      ctx.save();
      roundRectPath(ctx, PAD, cy, CARD_W, ch, 18);
      ctx.fillStyle = '#14111c';
      ctx.fill();
      ctx.lineWidth = 1.4;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
      ctx.stroke();
      const hl = ctx.createLinearGradient(PAD + 24, cy, PAD + CARD_W - 24, cy);
      hl.addColorStop(0, 'rgba(255,255,255,0)');
      hl.addColorStop(0.5, hairline);
      hl.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = hl;
      ctx.fillRect(PAD + 24, cy, CARD_W - 48, 1.5);
      ctx.restore();

      const hx = PAD + 26;
      const hy = cy + 32;
      ctx.beginPath();
      ctx.arc(hx + 5, hy, 5, 0, Math.PI * 2);
      ctx.fillStyle = accent;
      ctx.fill();
      ctx.font = `800 19px ${fontFamily}`;
      ctx.fillStyle = '#f3eee6';
      ctx.textBaseline = 'middle';
      ctx.textAlign = 'left';
      ctx.fillText(title, hx + 18, hy);

      if (rightText) {
        ctx.font = `800 16px ${fontFamily}`;
        ctx.fillStyle = accent;
        ctx.textAlign = 'right';
        ctx.fillText(rightText, PAD + CARD_W - 26, hy);
      }
      ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
      ctx.fillRect(PAD + 22, cy + 54, CARD_W - 44, 1);
    };

    // ---- 2. Cleared Difficulty Card ----
    drawCardFrame(y, DIFF_H, '#e56870', 'rgba(229, 104, 112, 0.72)', t.secDifficultyTitle, diffText);
    const diffInnerPad = 28;
    const diffCellW = (CARD_W - diffInnerPad * 2) / 6;
    DIFFICULTIES.forEach((df, idx) => {
      const cx = PAD + diffInnerPad + diffCellW * (idx + 0.5);
      const isCleared = state.difficulty >= df.level;
      const isTop = (df.level < 6 && state.difficulty === df.level) || (df.level === 6 && state.difficulty >= 6);
      const dispNum = df.level === 6 && state.difficulty >= 6 ? state.difficulty : df.level;

      if (isTop) {
        roundRectPath(ctx, PAD + diffInnerPad + diffCellW * idx + 6, y + 66, diffCellW - 12, DIFF_H - 80, 12);
        ctx.fillStyle = 'rgba(205, 58, 68, 0.14)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(229, 104, 112, 0.58)';
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }

      drawPentagonShield(ctx, cx, y + 112, 30, isCleared, isTop, dispNum, fontFamily);

      const dName = state.lang === 'en' ? df.nameEn : df.name;
      ctx.font = `800 14px ${fontFamily}`;
      ctx.fillStyle = isCleared ? '#f5e2ba' : '#7b748b';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      ctx.fillText(dName, cx, y + 150);

      const dDesc = state.lang === 'en' ? df.descEn : df.desc;
      ctx.font = `500 11px ${fontFamily}`;
      ctx.fillStyle = isCleared ? '#bcb4c8' : '#655f73';
      ctx.fillText(truncateText(ctx, dDesc, diffCellW - 22), cx, y + 174);
    });
    y += DIFF_H + GAP;

    // ---- 3. Upgrade Points 8x8 Tree Card ----
    drawCardFrame(y, UPG_H, '#f0cc84', 'rgba(245, 217, 152, 0.72)', t.secUpgradesTitle, t.upgShortFmt(c.upg.spent, c.upg.max));
    const upgLabelW = 148;
    const upgTrackX = PAD + 26 + upgLabelW;
    const upgTrackW = CARD_W - 52 - upgLabelW - 86;
    const upgStepX = upgTrackW / 7;
    const upgRowH = 51;

    UPGRADE_ROWS.forEach((row, rIdx) => {
      const ry = y + 86 + rIdx * upgRowH;
      const st = c.upg.byRow[row.id];
      const rName = state.lang === 'en' ? row.labelEn : row.label;

      ctx.font = `700 14px ${fontFamily}`;
      ctx.fillStyle = st.level > 0 ? '#f3eee6' : '#8a8298';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(rName, PAD + 28, ry);

      // Connecting track segments
      for (let j = 0; j < 7; j += 1) {
        const x1 = upgTrackX + j * upgStepX;
        const x2 = upgTrackX + (j + 1) * upgStepX;
        const litSeg = j + 1 < st.level;
        ctx.beginPath();
        ctx.moveTo(x1, ry);
        ctx.lineTo(x2, ry);
        ctx.lineWidth = litSeg ? 3 : 2;
        ctx.strokeStyle = litSeg ? '#e8c277' : 'rgba(255, 255, 255, 0.12)';
        ctx.stroke();
      }

      // 8 nodes
      row.nodes.forEach((node, nIdx) => {
        const nx = upgTrackX + nIdx * upgStepX;
        const lit = nIdx + 1 <= st.level;
        const isMajor = nIdx === 3 || nIdx === 7;
        const nr = isMajor ? 18 : 15;

        ctx.save();
        if (lit) {
          ctx.shadowColor = 'rgba(240, 200, 114, 0.7)';
          ctx.shadowBlur = 14;
        }
        ctx.beginPath();
        ctx.arc(nx, ry, nr, 0, Math.PI * 2);
        if (lit) {
          const ng = ctx.createRadialGradient(nx - 3, ry - 4, 2, nx, ry, nr);
          ng.addColorStop(0, '#fff7db');
          ng.addColorStop(0.65, '#e8bc63');
          ng.addColorStop(1, '#9d6d22');
          ctx.fillStyle = ng;
        } else {
          ctx.fillStyle = '#151926';
        }
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.lineWidth = isMajor ? 2.2 : 1.6;
        ctx.strokeStyle = lit ? '#fff0c4' : 'rgba(255, 255, 255, 0.22)';
        ctx.stroke();

        // Cost number right inside node on share card for crisp readability
        ctx.font = `800 ${isMajor ? 13 : 11.5}px ${fontFamily}`;
        ctx.fillStyle = lit ? '#241706' : '#857d94';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(String(node.cost), nx, ry + 0.5);
        ctx.restore();
      });

      // Row points on right
      ctx.font = `700 13px ${fontFamily}`;
      ctx.fillStyle = st.spent > 0 ? '#f0cc84' : '#6c657b';
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      ctx.fillText(`${st.spent}/${st.max}`, PAD + CARD_W - 28, ry);
    });
    y += UPG_H + GAP;

    // ---- 4. Three Circular Showcase Walls ----
    const svRing = {
      specific: { ring: '#f0cc84', glow: 'rgba(226, 189, 120, 0.56)' },
      hybrid: { ring: '#c6afff', glow: 'rgba(183, 156, 247, 0.54)' },
      flex: { ring: '#7ee6ba', glow: 'rgba(98, 211, 164, 0.54)' },
    };

    sections.forEach((sec) => {
      drawCardFrame(y, sec.cardH, sec.accent, sec.hairline, sec.title, `${sec.litCount} / ${sec.totCount}`);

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
        ctx.fillText(truncateText(ctx, itemName(item), cellW - 8), cx, cy + sec.radius + 7);
      });

      y += sec.cardH + GAP;
    });

    // ---- 5. Footer ----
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
    state.onNavigate = typeof opts.onNavigate === 'function' ? opts.onNavigate : state.onNavigate;
    hideAchPop();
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
    hidePop: hideAchPop,
  };
})();
