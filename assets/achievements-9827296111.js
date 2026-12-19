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
        { cost: 1, icon: 'attr', titleZh: '属性', titleEn: 'Attributes', descZh: '主属性 +3；全才英雄改为全属性各 +1。', descEn: '+3 to your primary attribute, or a third as much to all attributes for Universal heroes.' },
        { cost: 1, icon: 'attr', titleZh: '属性', titleEn: 'Attributes', descZh: '主属性 +3；全才英雄改为全属性各 +1。', descEn: '+3 to your primary attribute, or a third as much to all attributes for Universal heroes.' },
        { cost: 1, icon: 'allstat', titleZh: '全属性', titleEn: 'All Attributes', descZh: '全属性 +2。', descEn: '+2 to all attributes.' },
        { cost: 3, major: true, icon: 'gear', titleZh: '初始强化', titleEn: 'Starting Augment', descZh: '每局游戏开始时随机获得 1 个普通品质的英雄强化。', descEn: 'Start each run with a random common Augment for your hero.' },
        { cost: 2, icon: 'attr', titleZh: '属性', titleEn: 'Attributes', descZh: '主属性 +3；全才英雄改为全属性各 +1。', descEn: '+3 to your primary attribute, or a third as much to all attributes for Universal heroes.' },
        { cost: 2, major: true, icon: 'gearup', titleZh: '初始强化升级', titleEn: 'Starting Augment Upgrade', descZh: '随机获得的初始强化品质提升 1 阶。', descEn: 'Your random starting Augment is upgraded one rarity.' },
        { cost: 2, icon: 'allstat', titleZh: '全属性', titleEn: 'All Attributes', descZh: '全属性 +3。', descEn: '+3 to all attributes.' },
        { cost: 6, capstone: true, icon: 'gearup', titleZh: '初始强化升级', titleEn: 'Starting Augment Upgrade', descZh: '随机获得的初始强化品质再提升 1 阶。', descEn: 'Your random starting Augment is upgraded one rarity.' },
      ],
    },
    {
      id: 'resources',
      label: '相关资源',
      labelEn: 'Resources',
      nodes: [
        { cost: 1, icon: 'hp', titleZh: '生命活力', titleEn: 'Vitality', descZh: '每级最大生命值 +3。', descEn: '+3 max health per level.' },
        { cost: 1, icon: 'mana', titleZh: '法力充沛', titleEn: 'Energy', descZh: '每级最大魔法值 +3。', descEn: '+3 max mana per level.' },
        { cost: 1, icon: 'potion', titleZh: '高效药水', titleEn: 'Potent Potions', descZh: '药水效果提升 5%。', descEn: 'Potions are 5% more effective.' },
        { cost: 3, major: true, icon: 'life', titleZh: '额外生命', titleEn: 'Extra Life', descZh: '每局游戏开始时额外获得 1 条生命。', descEn: 'Start each run with 1 additional life.' },
        { cost: 2, icon: 'potion', titleZh: '高效药水', titleEn: 'Potent Potions', descZh: '药水效果提升 10%。', descEn: 'Potions are 10% more effective.' },
        { cost: 2, icon: 'mana', titleZh: '法力充沛', titleEn: 'Energy', descZh: '每级最大魔法值 +6。', descEn: '+6 max mana per level.' },
        { cost: 2, icon: 'hp', titleZh: '生命活力', titleEn: 'Vitality', descZh: '每级最大生命值 +6。', descEn: '+6 max health per level.' },
        { cost: 6, capstone: true, icon: 'maxlife', titleZh: '额外最大生命', titleEn: 'Extra Max Life', descZh: '最大生命上限 +1，且每局游戏开始时额外获得 1 条生命。', descEn: '+1 max life, and start each run with 1 additional life.' },
      ],
    },
    {
      id: 'attack',
      label: '进攻',
      labelEn: 'Attack',
      nodes: [
        { cost: 1, icon: 'dmg', titleZh: '攻击力', titleEn: 'Attack Damage', descZh: '攻击力 +4。', descEn: '+4 attack damage.' },
        { cost: 1, icon: 'as', titleZh: '攻击速度', titleEn: 'Attack Speed', descZh: '攻击速度 +5。', descEn: '+5 attack speed.' },
        { cost: 1, icon: 'dmg', titleZh: '攻击力', titleEn: 'Attack Damage', descZh: '攻击力 +3。', descEn: '+3 attack damage.' },
        { cost: 3, major: true, icon: 'range', titleZh: '攻击距离', titleEn: 'Attack Range', descZh: '攻击距离 +80（近战英雄获得一半加成）。', descEn: '+80 attack range. Melee heroes gain half.' },
        { cost: 2, icon: 'as', titleZh: '攻击速度', titleEn: 'Attack Speed', descZh: '攻击速度 +10。', descEn: '+10 attack speed.' },
        { cost: 2, icon: 'dmg', titleZh: '攻击力', titleEn: 'Attack Damage', descZh: '攻击力 +8。', descEn: '+8 attack damage.' },
        { cost: 2, icon: 'as_pct', titleZh: '极速攻击', titleEn: 'Greater Attack Speed', descZh: '攻击速度 +5%。', descEn: '+5% attack speed.' },
        { cost: 6, capstone: true, icon: 'lifesteal', titleZh: '吸血', titleEn: 'Lifesteal', descZh: '攻击吸血 +8%。', descEn: '+8% lifesteal.' },
      ],
    },
    {
      id: 'spells',
      label: '技能',
      labelEn: 'Spells',
      nodes: [
        { cost: 1, icon: 'castrange', titleZh: '施法距离', titleEn: 'Cast Range', descZh: '施法距离 +40。', descEn: '+40 cast range.' },
        { cost: 1, icon: 'spellamp', titleZh: '技能增强', titleEn: 'Spell Amplification', descZh: '技能增强 +2%。', descEn: '+2% spell amplification.' },
        { cost: 1, icon: 'castrange', titleZh: '施法距离', titleEn: 'Cast Range', descZh: '施法距离 +40。', descEn: '+40 cast range.' },
        { cost: 3, major: true, icon: 'cdr', titleZh: '冷却时间减少', titleEn: 'Cooldown Reduction', descZh: '冷却时间减少 +5%。', descEn: '+5% cooldown reduction.' },
        { cost: 2, icon: 'spellamp', titleZh: '技能增强', titleEn: 'Spell Amplification', descZh: '技能增强 +2%。', descEn: '+2% spell amplification.' },
        { cost: 4, major: true, icon: 'aoe', titleZh: '作用范围', titleEn: 'Area of Effect', descZh: '技能作用范围加成 +50。', descEn: '+50 AoE bonus.' },
        { cost: 2, icon: 'spellamp', titleZh: '技能增强', titleEn: 'Spell Amplification', descZh: '技能增强 +2%。', descEn: '+2% spell amplification.' },
        { cost: 6, capstone: true, icon: 'spellls', titleZh: '技能吸血', titleEn: 'Spell Lifesteal', descZh: '技能吸血 +8%。', descEn: '+8% spell lifesteal.' },
      ],
    },
    {
      id: 'survival',
      label: '生存',
      labelEn: 'Survival',
      nodes: [
        { cost: 1, icon: 'mres', titleZh: '魔法抗性', titleEn: 'Magic Resistance', descZh: '魔法抗性 +2%。', descEn: '+2% magic resistance.' },
        { cost: 1, icon: 'ms', titleZh: '迅捷', titleEn: 'Swiftness', descZh: '移动速度 +4。', descEn: '+4 movement speed.' },
        { cost: 1, icon: 'armor', titleZh: '护甲', titleEn: 'Armor', descZh: '护甲 +2。', descEn: '+2 armor.' },
        { cost: 3, major: true, icon: 'evasion', titleZh: '闪避', titleEn: 'Evasion', descZh: '闪避 +4%。', descEn: '+4% evasion.' },
        { cost: 2, icon: 'ms', titleZh: '迅捷', titleEn: 'Swiftness', descZh: '移动速度 +4。', descEn: '+4 movement speed.' },
        { cost: 2, icon: 'mres', titleZh: '魔法抗性', titleEn: 'Magic Resistance', descZh: '魔法抗性 +4%。', descEn: '+4% magic resistance.' },
        { cost: 2, icon: 'ms', titleZh: '迅捷', titleEn: 'Swiftness', descZh: '移动速度 +4。', descEn: '+4 movement speed.' },
        { cost: 6, capstone: true, icon: 'mspct', titleZh: '极速迅捷', titleEn: 'Greater Swiftness', descZh: '移动速度 +5%。', descEn: '+5% movement speed.' },
      ],
    },
    {
      id: 'shop',
      label: '商店',
      labelEn: 'Shop',
      nodes: [
        { cost: 1, icon: 'gold', titleZh: '初始金钱', titleEn: 'Starting Gold', descZh: '每局游戏开始时额外获得 25 金钱。', descEn: 'Start each run with 25 additional gold.' },
        { cost: 1, icon: 'rerollcost', titleZh: '低价刷新', titleEn: 'Cheaper Rerolls', descZh: '商店刷新费用降低 5%。', descEn: 'Shop rerolls cost 5% less.' },
        { cost: 1, icon: 'gold', titleZh: '初始金钱', titleEn: 'Starting Gold', descZh: '每局游戏开始时额外获得 25 金钱。', descEn: 'Start each run with 25 additional gold.' },
        { cost: 3, major: true, icon: 'lto', titleZh: '额外限时优惠', titleEn: 'Extra Limited Offer', descZh: '商店额外提供 1 个限时优惠栏位。', descEn: 'The shop offers one additional Limited Offer.' },
        { cost: 2, icon: 'freereroll', titleZh: '免费刷新', titleEn: 'Free Reroll', descZh: '每局游戏获得 1 次免费刷新商店机会。', descEn: 'Gain 1 free shop reroll per run.' },
        { cost: 2, icon: 'gold', titleZh: '初始金钱', titleEn: 'Starting Gold', descZh: '每局游戏开始时额外获得 50 金钱。', descEn: 'Start each run with 50 additional gold.' },
        { cost: 2, icon: 'freereroll', titleZh: '免费刷新', titleEn: 'Free Reroll', descZh: '每局游戏获得 1 次免费刷新商店机会。', descEn: 'Gain 1 free shop reroll per run.' },
        { cost: 6, capstone: true, icon: 'shopslot', titleZh: '额外商品栏位', titleEn: 'Extra Shop Slot', descZh: '商店额外提供 1 件商品。', descEn: 'The shop offers one additional item.' },
      ],
    },
    {
      id: 'discounts',
      label: '折扣',
      labelEn: 'Discounts',
      nodes: [
        { cost: 1, icon: 'discount', titleZh: '更大折扣', titleEn: 'Bigger Discounts', descZh: '商店打折商品的折扣力度额外提升 1%。', descEn: 'Discounted shop items are an additional 1% off.' },
        { cost: 1, icon: 'augcost', titleZh: '低价强化', titleEn: 'Cheaper Augments', descZh: '商店中强化的金钱费用降低 1%。', descEn: 'Augments in the shop cost 1% less gold.' },
        { cost: 1, icon: 'discount', titleZh: '更大折扣', titleEn: 'Bigger Discounts', descZh: '商店打折商品的折扣力度额外提升 1%。', descEn: 'Discounted shop items are an additional 1% off.' },
        { cost: 3, major: true, icon: 'lifecost', titleZh: '低价生命', titleEn: 'Cheaper Lives', descZh: '购买生命的费用降低 15%。', descEn: 'Lives cost 15% less.' },
        { cost: 2, icon: 'augcost', titleZh: '低价强化', titleEn: 'Cheaper Augments', descZh: '商店中强化的金钱费用降低 2%。', descEn: 'Augments in the shop cost 2% less gold.' },
        { cost: 2, icon: 'discount', titleZh: '更大折扣', titleEn: 'Bigger Discounts', descZh: '商店打折商品的折扣力度额外提升 3%。', descEn: 'Discounted shop items are an additional 3% off.' },
        { cost: 2, icon: 'augcost', titleZh: '低价强化', titleEn: 'Cheaper Augments', descZh: '商店中强化的金钱费用降低 2%。', descEn: 'Augments in the shop cost 2% less gold.' },
        { cost: 6, capstone: true, icon: 'moredisc', titleZh: '更多折扣', titleEn: 'More Discounts', descZh: '每次商店刷新有 50% 几率额外使 1 件商品打折。', descEn: '50% chance for each shop roll to discount an additional item.' },
      ],
    },
    {
      id: 'fortune',
      label: '运气',
      labelEn: 'Fortune',
      nodes: [
        { cost: 1, icon: 'luck', titleZh: '幸运护符', titleEn: 'Lucky Charm', descZh: '运气提升。', descEn: 'More luck.' },
        { cost: 1, icon: 'luck', titleZh: '幸运护符', titleEn: 'Lucky Charm', descZh: '运气提升。', descEn: 'More luck.' },
        { cost: 1, icon: 'luck', titleZh: '幸运护符', titleEn: 'Lucky Charm', descZh: '运气提升。', descEn: 'More luck.' },
        { cost: 3, major: true, icon: 'legendary', titleZh: '传说强化', titleEn: 'Legendary Augments', descZh: '强化出现传说品质的概率翻倍。', descEn: 'Doubles chance for Augments to be Legendary.' },
        { cost: 2, icon: 'luck', titleZh: '幸运护符', titleEn: 'Lucky Charm', descZh: '更多运气提升。', descEn: 'Even more luck.' },
        { cost: 2, icon: 'luck', titleZh: '幸运护符', titleEn: 'Lucky Charm', descZh: '更多运气提升。', descEn: 'Even more luck.' },
        { cost: 2, icon: 'luck', titleZh: '幸运护符', titleEn: 'Lucky Charm', descZh: '更多运气提升。', descEn: 'Even more luck.' },
        { cost: 6, capstone: true, icon: 'extraaug', titleZh: '额外强化', titleEn: 'Extra Augments', descZh: '商店刷新时额外多出 1 件带有强化的物品组件。', descEn: 'Shop rolls 1 additional item component with an Augment.' },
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
      upgNodeFmt: (col) => `节点 ${col} / 8`,
      secHeroes: '英雄',
      secSouvenirs: '纪念品',
      secAntiques: '古董',
      secHeroesTitle: '英雄展示墙',
      secSouvenirsTitle: '纪念品展示墙',
      secAntiquesTitle: '古董展示墙',
      popSouvenirs: '可用纪念品',
      popAntiques: '可用古董',
      popHeroes: '适用英雄',
      popViewSkills: '查看技能',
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
      upgNodeFmt: (col) => `Node ${col} / 8`,
      secHeroes: 'Heroes',
      secSouvenirs: 'Souvenirs',
      secAntiques: 'Antiques',
      secHeroesTitle: 'Heroes Wall',
      secSouvenirsTitle: 'Souvenirs Wall',
      secAntiquesTitle: 'Antiques Wall',
      popSouvenirs: 'Souvenirs',
      popAntiques: 'Antiques',
      popHeroes: 'Eligible Heroes',
      popViewSkills: 'Skills',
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
    skill: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true"><path d="M7 2l1.3 3.7L12 7l-3.7 1.3L7 12l-1.3-3.7L2 7l3.7-1.3z"/><path d="M12.3 10.6l.6 1.5 1.5.6-1.5.6-.6 1.5-.6-1.5-1.5-.6 1.5-.6z" fill="currentColor" stroke-width="1"/></svg>',
    souvenir: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 4.5h12v2.2a1.5 1.5 0 0 0 0 2.6v2.2H2V9.3a1.5 1.5 0 0 0 0-2.6z"/><path d="M10.2 4.8v6.4" stroke-dasharray="1.2 1.6"/></svg>',
    antique: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5.8 1.8h4.4M6.4 1.8v2.4C4.4 5 3 6.9 3 9.2 3 12.1 5.2 14.2 8 14.2s5-2.1 5-5c0-2.3-1.4-4.2-3.4-5V1.8"/><path d="M3.4 8.2h9.2"/></svg>',
    download: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2.2v8.2M4.8 7.6 8 10.8l3.2-3.2M2.5 13.2h11"/></svg>',
    copy: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5.2" y="5.2" width="8" height="8" rx="1.6"/><path d="M10.8 5.2V3.6A1.4 1.4 0 0 0 9.4 2.2H3.6A1.4 1.4 0 0 0 2.2 3.6v5.8a1.4 1.4 0 0 0 1.4 1.4h1.6"/></svg>',
    close: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8"/></svg>',
  };

  // In-game-faithful filled vector glyphs (24x24) matching Valve's Dark Carnival upgrade icons.
  const NODE_ICONS = {
    // Power
    attr: '<path fill-rule="evenodd" d="M12 2.6a9.4 9.4 0 1 0 0 18.8 9.4 9.4 0 0 0 0-18.8zm0 2c1.1 0 2.1.2 3 .7-1.6.4-2.9 1.6-3.4 3.2-.6-1.4-1.8-2.5-3.2-3 .9-.6 2.2-.9 3.6-.9zm5.9 2.9c.9 1.2 1.5 2.7 1.5 4.4-1.2-1.2-2.9-1.7-4.5-1.3 1.1-1.1 2-2.2 3-3.1zm1.2 6.8c-.6 1.5-1.6 2.8-3 3.7.4-1.6-.1-3.4-1.2-4.6 1.5.5 3 .8 4.2.9zm-5.4 5c-1.6.2-3.3-.2-4.6-1 1.7-.4 3-1.6 3.5-3.2.5 1.5 1 2.9 1.1 4.2zm-6.5-2.6c-1.1-1.2-1.8-2.8-1.8-4.6 1.2 1.2 2.9 1.8 4.6 1.4-1.1 1.1-2 2.2-2.8 3.2zM5.6 9.6c.5-1.5 1.5-2.8 2.8-3.6-.4 1.6.1 3.3 1.3 4.5-1.5-.5-2.9-.8-4.1-.9zM12 10.2a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6z"/>',
    allstat: '<path fill-rule="evenodd" d="M12 2.5a9.5 9.5 0 1 0 0 19 9.5 9.5 0 0 0 0-19zm0 2.1a7.4 7.4 0 1 1 0 14.8 7.4 7.4 0 0 1 0-14.8z"/><path d="M12 5.6c2.2 0 3.7 1.6 3.5 3.6-.1 1-.7 1.8-1.5 2.2.3-1.2-.2-2.6-1.5-3.1-1.3-.5-2.6.1-3.4 1.1-.1-2.1 1.1-3.8 2.9-3.8zm5.5 9.5c-1.1 1.9-3.2 2.4-4.9 1.2-.8-.6-1.3-1.4-1.3-2.3 1 .8 2.4 1 3.5.1 1.1-.8 1.3-2.2.9-3.4 1.8.9 2.7 2.8 1.8 4.4zm-11 0c-.9-1.6 0-3.5 1.8-4.4-.4 1.2-.2 2.6.9 3.4 1.1.9 2.5.7 3.5-.1 0 .9-.5 1.7-1.3 2.3-1.7 1.2-3.8.7-4.9-1.2z"/>',
    gear: '<path fill-rule="evenodd" d="M10.4 2.4h3.2l.8 2.2 2.1.9 2.1-1.1 2.2 2.2-1.1 2.1.9 2.1 2.2.8v3.2l-2.2.8-.9 2.1 1.1 2.1-2.2 2.2-2.1-1.1-2.1.9-.8 2.2h-3.2l-.8-2.2-2.1-.9-2.1 1.1-2.2-2.2 1.1-2.1-.9-2.1-2.2-.8v-3.2l2.2-.8.9-2.1-1.1-2.1 2.2-2.2 2.1 1.1 2.1-.9.8-2.2zM12 7.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9z"/>',
    gearup: '<path fill-rule="evenodd" d="M9.6 2.5h2.8l.7 1.9 1.8.8 1.8-.9 1.9 1.9-.9 1.8.7 1.7 1.8.7v2.3a5.4 5.4 0 0 0-2-.4 5.3 5.3 0 0 0-5.3 5.3c0 .7.1 1.4.4 2l-.9.3-.7 1.8H9.6l-.7-1.9-1.8-.8-1.8.9-1.9-1.9.9-1.8-.8-1.8-1.9-.7v-2.8l1.9-.7.8-1.8-.9-1.8 1.9-1.9 1.8.9 1.8-.8.7-1.9zM11 7.2a4.3 4.3 0 1 0 0 8.6 4.3 4.3 0 0 0 0-8.6z"/><path fill-rule="evenodd" d="M18.1 13.7a4.3 4.3 0 1 0 0 8.6 4.3 4.3 0 0 0 0-8.6zm0 1.6 2.4 2.5h-1.5v2.7h-1.8v-2.7h-1.5l2.4-2.5z"/>',
    // Resources
    hp: '<path fill-rule="evenodd" d="M9.4 3h5.2v2.2h-1v2.1c2.7.7 4.7 3.1 4.7 6 0 3.5-2.8 6.3-6.3 6.3s-6.3-2.8-6.3-6.3c0-2.9 2-5.3 4.7-6V5.2h-1V3zm2.6 6.2a4.1 4.1 0 1 0 0 8.2 4.1 4.1 0 0 0 0-8.2zm-.9 1.7h1.8v1.5h1.5v1.8h-1.5v1.5h-1.8v-1.5H9.6v-1.8h1.5v-1.5z"/>',
    mana: '<path fill-rule="evenodd" d="M9.2 3h5.6v2h-1v3.7l4.3 9.2c.5 1.1-.3 2.3-1.5 2.3H7.4c-1.2 0-2-1.2-1.5-2.3l4.3-9.2V5h-1V3zm2 7.2L8.4 16h7.2l-2.8-5.8h-1.6z"/>',
    potion: '<path fill-rule="evenodd" d="M14.7 3.2 18.8 7.3l-1.3 1.3-.7-.7-1.7 1.7.7 6.8c.1 1.1-.8 2-1.9 1.9l-7.2-.8c-1-.1-1.6-1.3-1-2.2l5.2-7.8 2.4-2.4-.7-.7 2.1-1.2zm-2.3 7.1-3.8 5.5 5.1.5-.5-5.2-.8-.8z"/><circle cx="19.6" cy="4.2" r="1.2"/><circle cx="20.4" cy="9.8" r="1"/>',
    life: '<path fill-rule="evenodd" d="M12 20.6C7 16.9 3.2 13.6 3.2 8.8c0-3 2.3-5.2 5.1-5.2 1.7 0 3.1.8 3.7 2.1.6-1.3 2-2.1 3.7-2.1 2.8 0 5.1 2.2 5.1 5.2 0 4.8-3.8 8.1-8.8 11.8zM8.3 10.6h1.6V9h1.3v1.6h1.6v1.3h-1.6v1.6H9.9v-1.6H8.3v-1.3zm5.9-1.6h1.4v4.5h-1.3v-3.2l-1 .6-.6-1 1.5-.9z"/>',
    maxlife: '<path d="M11 19.3C6.6 16 3.2 13.1 3.2 8.8c0-2.7 2.1-4.7 4.7-4.7 1.5 0 2.8.8 3.4 1.9.6-1.1 1.9-1.9 3.4-1.9 2.5 0 4.6 1.9 4.7 4.5-1.1-.2-2.3.1-3.3.9-.6-.4-1.3-.6-2.1-.6-2.1 0-3.8 1.7-3.8 3.8 0 2.6 1.7 4.7 3.7 6.5l-2.9.1z"/><path d="M16.5 21.1c-2.6-2-4.6-3.7-4.6-6.2 0-1.6 1.2-2.8 2.7-2.8.9 0 1.6.4 1.9 1.1.3-.7 1-1.1 1.9-1.1 1.5 0 2.7 1.2 2.7 2.8 0 2.5-2 4.2-4.6 6.2z"/>',
    // Attack
    dmg: '<path d="M9.6 3.5c-2.5.7-4.7 2.5-5.7 5-.4 1-.6 2.1-.6 3.2l4.8 1 2.4-2.4 7.7 7.7-1.1 1.1 1.9 1.9 2-2-1.9-1.9-1 1-7.7-7.7 2.5-2.5L9.6 3.5z"/>',
    as: '<path d="M5 4.2 15.8 12.6l1.7-1.7 1.6 1.6-1.9 1.9 3.1 3.1-2.1 2.1-3.1-3.1-1.9 1.9-1.6-1.6 1.7-1.7L4.2 5l.8-.8z"/>',
    range: '<path d="M14.2 3.2c3.2 2.4 5.1 6.1 5.1 10.1 0 2.5-.8 5-2.2 7l-2.1-1.4c1.2-1.6 1.8-3.6 1.8-5.6 0-3.1-1.4-6-3.9-7.9l1.3-2.2z"/><path d="M4.2 4.2l6.4 1.2-1.7 1.7 10.1 10.1-1.8 1.8L7.1 8.9l-1.7 1.7-1.2-6.4z"/><path d="M13.3 5.2L6.6 18.6l1.5.8 6.7-13.4-1.5-.8z"/>',
    as_pct: '<path d="M6.4 6.2 15.5 13.4l1.4-1.4 1.5 1.5-1.6 1.6 2.7 2.7-1.9 1.9-2.7-2.7-1.6 1.6-1.5-1.5 1.4-1.4L5.6 7l.8-.8z"/><path d="M10.4 3.2c3.8.3 7.3 2.5 9.2 5.9l-1.9 1c-1.5-2.6-4.2-4.4-7.3-4.7v-2.2zm1.2 3.4c2.4.3 4.6 1.7 5.8 3.8l-1.8 1c-.9-1.5-2.4-2.5-4.1-2.7l.1-2.1z"/>',
    lifesteal: '<path fill-rule="evenodd" d="M12 3.2c-4.5 0-7.8 3.2-7.8 7.5 0 2.9 1.3 5.2 3.1 6.7l1.4 3.2 1.6-2.4 1.7 2.5 1.7-2.5 1.6 2.4 1.4-3.2c1.8-1.5 3.1-3.8 3.1-6.7 0-4.3-3.3-7.5-7.8-7.5zm-4.5 7.4c1.3-.3 2.6.2 3.3 1.3-1.2.8-2.6.8-3.8-.1l.5-1.2zm9 0 .5 1.2c-1.2.9-2.6.9-3.8.1.7-1.1 2-1.6 3.3-1.3zm-4.5 3.3 1.1 1.9h-2.2L12 13.9z"/>',
    // Spells
    castrange: '<path d="M3 6.2h2.2v11.6H3V6.2zm15.8 0H21v11.6h-2.2V6.2zM10.1 8.4v2.4h3.8V8.4l4.1 3.6-4.1 3.6v-2.4h-3.8v2.4L6 12l4.1-3.6z"/>',
    spellamp: '<path d="M10.2 6.8 11.7 11.2 16.1 12.7 11.7 14.2 10.2 18.6 8.7 14.2 4.3 12.7 8.7 11.2 10.2 6.8zm6.4-3.3.9 2.5 2.5.9-2.5.9-.9 2.5-.9-2.5-2.5-.9 2.5-.9.9-2.5zm1.2 10.7.7 1.9 1.9.7-1.9.7-.7 1.9-.7-1.9-1.9-.7 1.9-.7.7-1.9z"/>',
    cdr: '<path fill-rule="evenodd" d="M6.2 3.4h11.6v2.2h-1.1c-.1 2.7-1.5 5-3.4 6.4 1.9 1.4 3.3 3.7 3.4 6.4h1.1v2.2H6.2v-2.2h1.1c.1-2.7 1.5-5 3.4-6.4-1.9-1.4-3.3-3.7-3.4-6.4H6.2V3.4zm3.2 2.2c.2 2.1 1.2 3.8 2.6 4.7 1.4-.9 2.4-2.6 2.6-4.7H9.4zm2.6 8.1c-1.4.9-2.4 2.6-2.6 4.7h5.2c-.2-2.1-1.2-3.8-2.6-4.7z"/>',
    aoe: '<path fill-rule="evenodd" d="M12 6.8a5.2 5.2 0 1 0 0 10.4 5.2 5.2 0 0 0 0-10.4zm0 2a3.2 3.2 0 1 1 0 6.4 3.2 3.2 0 0 1 0-6.4z"/><circle cx="12" cy="12" r="8.4" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="2.1 2.3"/>',
    spellls: '<path fill-rule="evenodd" d="M5.2 4.2 8.2 7h2.4l1.4-2.6L13.4 7h2.4l3-2.8-.8 8.3c-.3 3.6-2.6 6.4-6 7.4-3.4-1-5.7-3.8-6-7.4l-.8-8.3zm4.3 5.9a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8zm5 0a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8zm-4.7 5.2h4.4l-.9 1.6h-2.6l-.9-1.6z"/>',
    // Survival
    mres: '<path fill-rule="evenodd" d="M12 3.2 19.2 6v5.7c0 4.4-3 7.6-7.2 9.1-4.2-1.5-7.2-4.7-7.2-9.1V6L12 3.2zm-1.1 4.1-.8 2.2-2.2.8 2.2.8.8 2.2.8-2.2 2.2-.8-2.2-.8-.8-2.2zm3.7 4.7-.5 1.4-1.4.5 1.4.5.5 1.4.5-1.4 1.4-.5-1.4-.5-.5-1.4z"/>',
    ms: '<path d="M8.6 4.4h5.4l-.7 6.8 4.4 2.8c1 .6 1.5 1.6 1.5 2.7v2.1H6.2v-3.2l2.1-3.3.3-7.9z"/>',
    armor: '<path fill-rule="evenodd" d="M7.6 4.4 10 5.4h4l2.4-1 3.2 2.8-2.2 3.6-1.4-.8v9.4H8V10l-1.4.8-2.2-3.6 3.2-2.8zm3.6 3.8v4.2h1.6V8.2h-1.6z"/>',
    evasion: '<path d="M12 3.4a8.6 8.6 0 0 1 7.6 4.6c-2-.9-4.5-.6-6.2 1-.3-2.1-1.5-3.9-3.4-5.2.6-.3 1.3-.4 2-.4zm8.5 8.1a8.6 8.6 0 0 1-7.8 9c1.9-1.4 2.9-3.7 2.4-6 1.9.8 4.1.6 5.9-.5-.1-.9-.3-1.7-.5-2.5zM10.8 20.5a8.6 8.6 0 0 1-7.1-9.4c1.3 1.9 3.6 3 6 2.8-.8 1.9-.6 4.1.5 5.9l.6.7zM4.2 8.7A8.6 8.6 0 0 1 9.6 3.8c-.9 2-.6 4.5 1 6.2-2.1.3-4.1 1.5-5.3 3.4-.8-1.4-1.2-3-1.1-4.7z"/>',
    mspct: '<path d="M10.6 4.6h5l-.6 6.4 4.1 2.6c.9.6 1.4 1.5 1.4 2.5V18H8.6v-3l1.8-3 .2-7.4zM3.6 6.2h5.2v1.8H3.6V6.2zm1 3.4h4v1.8h-4V9.6zm-1.4 3.4h4.4v1.8H3.2V13z"/>',
    // Shop
    gold: '<ellipse cx="9.6" cy="8.2" rx="4.6" ry="2.5"/><path d="M5 10.4c0 1.4 2.1 2.5 4.6 2.5s4.6-1.1 4.6-2.5v2c0 1.4-2.1 2.5-4.6 2.5S5 13.8 5 12.4v-2z"/><ellipse cx="14.8" cy="13.5" rx="4.4" ry="2.3"/><path d="M10.4 15.6c0 1.3 2 2.3 4.4 2.3s4.4-1 4.4-2.3v1.8c0 1.3-2 2.3-4.4 2.3s-4.4-1-4.4-2.3v-1.8z"/>',
    rerollcost: '<path fill-rule="evenodd" d="M12 3.2 20.8 12 12 20.8 3.2 12 12 3.2zm-.1 4.4a4.4 4.4 0 0 0-3.8 2.3l1.3.7a2.9 2.9 0 0 1 4.9-.5l-1 .9h3.1V7.9l-1 .9a4.4 4.4 0 0 0-3.5-1.2zm2.7 5.8a2.9 2.9 0 0 1-4.9.5l1-.9H7.6v3.1l1-.9a4.4 4.4 0 0 0 7.3-1.1l-1.3-.7z"/>',
    lto: '<path fill-rule="evenodd" d="M12 2.4 14.4 5l3.5-.4.6 3.5 3.1 1.7-1.6 3.1 1.6 3.1-3.1 1.7-.6 3.5-3.5-.4L12 21.6 9.6 19l-3.5.4-.6-3.5-3.1-1.7L4 11.1 2.4 8l3.1-1.7.6-3.5 3.5.4L12 2.4zm-1.4 5.2v3H7.6v2.8h3v3h2.8v-3h3v-2.8h-3v-3h-2.8z"/>',
    freereroll: '<path d="M12 4.2a7.8 7.8 0 0 1 6.7 3.8l1.6-1.5v5.3H15l1.8-1.7a5.2 5.2 0 0 0-9.3 1.1L5 10.1A7.8 7.8 0 0 1 12 4.2zm7 9.7A7.8 7.8 0 0 1 5.3 16l-1.6 1.5v-5.3H9l-1.8 1.7a5.2 5.2 0 0 0 9.3-1.1l2.5 1.1z"/>',
    shopslot: '<path fill-rule="evenodd" d="M3.4 7.4h2.1v9.2H3.4V7.4zm3.4 0h2.1v9.2H6.8V7.4zm3.4 0h2.1v9.2h-2.1V7.4zm3.4-1.2h7v11.6h-7V6.2zm2.6 2.8v2.1h-1.8v1.8h1.8V15H18v-2.1h1.8v-1.8H18V9h-1.8z"/>',
    // Discounts
    discount: '<path fill-rule="evenodd" d="M12.2 4h6.4v6.4l-2.4 2.4a5.1 5.1 0 0 0-5.4 5.2l-1.2 1.2-6-6L12.2 4zm3.2 2.4a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0-2.6z"/><path fill-rule="evenodd" d="M16.9 13.5a4.3 4.3 0 1 0 0 8.6 4.3 4.3 0 0 0 0-8.6zm0 1.6 2.3 2.4h-1.4v2.6h-1.8v-2.6h-1.4l2.3-2.4z"/>',
    augcost: '<path fill-rule="evenodd" d="M12.4 3.6h7.2v7.2l-9.2 9.2-7.2-7.2 9.2-9.2zm3.8 2.6a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4zm-5.4 3.4-.5 1.2-1.2.4-.7 1.4.8 1 .1 1.3 1.2.4.7 1.1 1.3-.3 1.2.5.9-1 1.2-.4-.1-1.3.7-1.1-.8-1 .2-1.3-1.2-.4-.7-1-1.3.3-1.1-.5-.7.7zm.6 2.2a1.7 1.7 0 1 1 0 3.4 1.7 1.7 0 0 1 0-3.4z"/>',
    lifecost: '<path fill-rule="evenodd" d="M12.4 3.6h7.2v7.2l-9.2 9.2-7.2-7.2 9.2-9.2zm3.8 2.6a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4zm-5.3 9.7c-1.8-1.3-3.1-2.5-3.1-4.1 0-1.1.8-1.9 1.8-1.9.6 0 1.1.3 1.3.8.2-.5.7-.8 1.3-.8 1 0 1.8.8 1.8 1.9 0 1.6-1.3 2.8-3.1 4.1z"/>',
    moredisc: '<path fill-rule="evenodd" d="M11.6 3.6h6.6v6.6l-8.4 8.4-6.6-6.6 8.4-8.4zm3.4 2.4a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2zm-4.5 2.7h1.2v.9c.7.1 1.2.5 1.4 1.1l-1 .4c-.1-.3-.4-.5-.8-.5-.5 0-.8.2-.8.5 0 .4.4.5 1.1.7 1 .3 1.6.7 1.6 1.6 0 .8-.5 1.4-1.5 1.6v.9h-1.2v-.9c-.8-.1-1.4-.6-1.6-1.3l1-.4c.2.4.5.7 1 .7.5 0 .9-.2.9-.6 0-.4-.3-.6-1.1-.8-1-.3-1.6-.7-1.6-1.6 0-.8.6-1.3 1.4-1.5v-.8z"/><path d="M19.8 7.8v4.6l-7.8 7.8-1.3-1.3 7.3-7.3V7.8h1.8z"/>',
    // Fortune
    luck: '<path fill-rule="evenodd" d="M13.6 3.8l4.8 2.8-.6 3.7-2.1 1.1a6.4 6.4 0 1 1-6.9-5.1l1.2-2.1 3.6-.4zm-.1 2.1-1.7.3-.9 1.6 2.9 1.7 1.6-.9.3-1.7-2.2-1zm-2.8 3.6a3.9 3.9 0 1 0 3.4 6.5 3.9 3.9 0 0 0-3.4-6.5z"/>',
    legendary: '<path fill-rule="evenodd" d="M10.4 3.4h3.2l.7 2 1.9.8 1.9-1 2 2-1 1.9.8 1.9 2 .7v3.2l-2 .7-.8 1.9 1 1.9-2 2-1.9-1-1.9.8-.7 2h-3.2l-.7-2-1.9-.8-1.9 1-2-2 1-1.9-.8-1.9-2-.7v-3.2l2-.7.8-1.9-1-1.9 2-2 1.9 1 1.9-.8.7-2zM12 8.2a3.8 3.8 0 1 0 0 7.6 3.8 3.8 0 0 0 0-7.6z"/><path d="M6.4 3.2 7.2 5.4 9.4 6.2 7.2 7 6.4 9.2 5.6 7 3.4 6.2 5.6 5.4 6.4 3.2zm11.8 11.4.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2z"/>',
    extraaug: '<path fill-rule="evenodd" d="M10.4 2.8h3.2l.8 2.1 2 .8 2-1 2.1 2.1-1 2 .8 2 2.1.8v3.2l-2.1.8-.8 2 1 2-2.1 2.1-2-1-2 .8-.8 2.1h-3.2l-.8-2.1-2-.8-2 1-2.1-2.1 1-2-.8-2-2.1-.8v-3.2l2.1-.8.8-2-1-2 2.1-2.1 2 1 2-.8.8-2.1zM12 7.2a4.8 4.8 0 1 0 0 9.6 4.8 4.8 0 0 0 0-9.6z"/><path d="M12 9a3 3 0 0 1 2.8 4l-2.1-.9A1.2 1.2 0 0 0 11 11l-.9-1.7c.6-.2 1.2-.3 1.9-.3z"/>',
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
    upgTipEl: null,
    upgTipAnchor: null,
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
        const sizeCls = node.capstone ? ' is-capstone' : (node.major ? ' is-major' : '');
        const nTitle = state.lang === 'en' ? node.titleEn : node.titleZh;
        const nDesc = state.lang === 'en' ? node.descEn : node.descZh;
        const ariaText = `${rowName} · ${nTitle}: ${nDesc} (${t.upgCostWord(node.cost)})`;
        const svgPath = NODE_ICONS[node.icon] || NODE_ICONS.gear;
        return `<div class="ach-upg-slot${sizeCls}${lit ? ' is-lit' : ''}${linkLit ? ' is-link-lit' : ''}" data-ach-upg-idx="${idx}">
          <button type="button" class="ach-upg-node" data-ach-upg-row-id="${row.id}" data-ach-upg-col="${idx}" aria-pressed="${lit ? 'true' : 'false'}" aria-label="${esc(ariaText)}">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${svgPath}</svg>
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

  function hideUpgTip() {
    state.upgTipAnchor = null;
    if (state.upgTipEl) {
      state.upgTipEl.classList.remove('is-open');
      state.upgTipEl.hidden = true;
    }
  }

  function ensureUpgTip() {
    if (state.upgTipEl) return state.upgTipEl;
    const tip = document.createElement('div');
    tip.className = 'ach-upg-tip';
    tip.hidden = true;
    tip.setAttribute('role', 'tooltip');
    document.body.appendChild(tip);
    state.upgTipEl = tip;
    return tip;
  }

  function showUpgTip(nodeBtn) {
    if (!nodeBtn) return;
    const rowId = nodeBtn.dataset.achUpgRowId;
    const col = parseInt(nodeBtn.dataset.achUpgCol, 10);
    const row = UPGRADE_ROWS.find((r) => r.id === rowId);
    const node = row && row.nodes[col - 1];
    if (!row || !node) return;

    const t = tr();
    const isLit = (state.upgrades[rowId] || 0) >= col;
    const rowName = state.lang === 'en' ? row.labelEn : row.label;
    const title = state.lang === 'en' ? node.titleEn : node.titleZh;
    const desc = state.lang === 'en' ? node.descEn : node.descZh;

    const tip = ensureUpgTip();
    tip.innerHTML = `<div class="ach-upg-tip-meta">
      <span>${esc(rowName)} · ${esc(t.upgNodeFmt(col))}</span>
      <span class="ach-upg-tip-state${isLit ? ' is-lit' : ''}">${esc(isLit ? t.litWord : t.unlitWord)}</span>
    </div>
    <div class="ach-upg-tip-head">
      <strong class="ach-upg-tip-title">${esc(title)}</strong>
      <span class="ach-upg-tip-cost">${esc(t.upgCostWord(node.cost))}</span>
    </div>
    <p class="ach-upg-tip-desc">${esc(desc)}</p>`;

    state.upgTipAnchor = nodeBtn;
    tip.hidden = false;
    positionAchPop(tip, nodeBtn);
    tip.classList.add('is-open');
  }

  function hideAchPop() {
    clearPopTimers();
    state.popAnchor = null;
    if (state.popEl) {
      state.popEl.classList.remove('is-open');
      state.popEl.hidden = true;
    }
    hideUpgTip();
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
        return `<button type="button" class="ach-pop-icon is-hero${isLit ? ' is-lit' : ''}" data-ach-nav-tab="skills" data-ach-nav-hero="${esc(h.id)}" data-ach-nav-target="${esc(h.id)}" title="${esc(tip)}" aria-label="${esc(tip)}">${renderPopImg(h.portrait, nm, isLit)}</button>`;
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
    const heroSkillBtn = cat === 'heroes'
      ? `<button type="button" class="ach-pop-jump-btn" data-ach-nav-tab="skills" data-ach-nav-hero="${esc(id)}" data-ach-nav-target="${esc(id)}">${SVGS.skill}<span>${esc(t.popViewSkills)}</span><span class="ach-pop-jump-arr" aria-hidden="true">→</span></button>`
      : '';
    pop.innerHTML = `<div class="ach-pop-head">
      <div class="ach-pop-title-row">
        <span class="ach-pop-title">${esc(title)}</span>
        ${heroSkillBtn}
      </div>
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
        if (state.upgTipAnchor === upgNode) showUpgTip(upgNode);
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

    // Floating icon-only popover on badge hover + instant rich tooltip on upgrade node hover.
    host.addEventListener('pointerover', (ev) => {
      if (ev.pointerType === 'touch') return;
      const upgNode = ev.target.closest('.ach-upg-node');
      if (upgNode) {
        showUpgTip(upgNode);
        return;
      }
      const badge = ev.target.closest('.ach-badge');
      if (badge) schedulePopOpen(badge);
    });
    host.addEventListener('pointerout', (ev) => {
      if (ev.pointerType === 'touch') return;
      const upgNode = ev.target.closest('.ach-upg-node');
      if (upgNode) {
        const nextUpg = ev.relatedTarget && ev.relatedTarget.closest ? ev.relatedTarget.closest('.ach-upg-node') : null;
        if (nextUpg !== upgNode) {
          if (nextUpg && host.contains(nextUpg)) showUpgTip(nextUpg);
          else hideUpgTip();
        }
        return;
      }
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
    host.addEventListener('focusin', (ev) => {
      const upgNode = ev.target.closest('.ach-upg-node');
      if (upgNode) showUpgTip(upgNode);
    });
    host.addEventListener('focusout', (ev) => {
      if (ev.target.closest && ev.target.closest('.ach-upg-node')) hideUpgTip();
    });
    host.addEventListener('pointerleave', (ev) => {
      hideUpgTip();
      if (ev.relatedTarget && state.popEl && state.popEl.contains(ev.relatedTarget)) return;
      schedulePopClose();
    });
    window.addEventListener('scroll', () => {
      if (state.upgTipEl && !state.upgTipEl.hidden) hideUpgTip();
      if (state.popEl && !state.popEl.hidden) hideAchPop();
      else clearPopTimers();
    }, { passive: true });
    document.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape') {
        if (state.upgTipEl && !state.upgTipEl.hidden) hideUpgTip();
        if (state.popEl && !state.popEl.hidden) hideAchPop();
      }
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
