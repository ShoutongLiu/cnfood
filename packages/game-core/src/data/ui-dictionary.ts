// packages/game-core/src/data/ui-dictionary.ts
import type { CondimentId, Language, LocalizedText, OrderModifier } from '../schemas/common.schema';

export const CONDIMENT_META: Record<CondimentId, { label: LocalizedText; color: string; emoji: string }> = {
  sweet_bean_sauce: { label: { zh: '甜面酱', en: 'Sweet Bean Sauce' }, color: '#5B2C1A', emoji: '🫘' },
  chili_oil: { label: { zh: '红油辣子', en: 'Chili Oil' }, color: '#C62828', emoji: '🌶️' },
  scallion_cilantro: { label: { zh: '葱花香菜', en: 'Scallion & Cilantro' }, color: '#4CAF50', emoji: '🌿' },
  cucumber_julienne: { label: { zh: '黄瓜丝', en: 'Cucumber Strips' }, color: '#7CB342', emoji: '🥒' },
  salt: { label: { zh: '盐', en: 'Salt' }, color: '#ECEFF1', emoji: '🧂' },
  sugar: { label: { zh: '白糖', en: 'Sugar' }, color: '#FFF8E1', emoji: '🍬' },
  pixian_douban: { label: { zh: '郫县豆瓣', en: 'Pixian Bean Paste' }, color: '#8E2A1B', emoji: '🥫' },
  sichuan_peppercorn: { label: { zh: '汉源花椒', en: 'Sichuan Peppercorn' }, color: '#7B3F2A', emoji: '🟤' },
  sesame_paste: { label: { zh: '芝麻酱', en: 'Sesame Paste' }, color: '#C8A165', emoji: '🥜' },
  black_vinegar: { label: { zh: '香醋', en: 'Black Vinegar' }, color: '#2B1B17', emoji: '🍶' },
  soy_sauce: { label: { zh: '酱油', en: 'Soy Sauce' }, color: '#3E2723', emoji: '🫗' },
  fermented_black_bean: { label: { zh: '浏阳豆豉', en: 'Fermented Black Beans' }, color: '#212121', emoji: '⚫' },
  garlic_mash: { label: { zh: '蒜蓉', en: 'Minced Garlic' }, color: '#F5F0E1', emoji: '🧄' },
  red_chopped_chili: { label: { zh: '红剁椒', en: 'Red Chopped Chili' }, color: '#D32F2F', emoji: '🔴' },
  yellow_chili: { label: { zh: '黄贡椒', en: 'Yellow Chili' }, color: '#F9A825', emoji: '🟡' },
};

export const MODIFIER_META: Record<OrderModifier, { label: LocalizedText; badgeColor: 'red' | 'teal' | 'gold' }> = {
  no_spicy: { label: { zh: '不要辣', en: 'No Spice' }, badgeColor: 'teal' },
  mild_spicy: { label: { zh: '微辣', en: 'Mild' }, badgeColor: 'red' },
  extra_spicy: { label: { zh: '特辣', en: 'Extra Hot' }, badgeColor: 'red' },
  extra_numbing: { label: { zh: '多麻', en: 'Extra Numbing' }, badgeColor: 'red' },
  extra_scallion: { label: { zh: '多葱花', en: 'Extra Scallion' }, badgeColor: 'teal' },
  sweet_tooth: { label: { zh: '甜口', en: 'Sweet Tooth' }, badgeColor: 'teal' },
  savory_lover: { label: { zh: '咸口', en: 'Savory Only' }, badgeColor: 'teal' },
  extra_vinegar: { label: { zh: '多醋', en: 'Extra Vinegar' }, badgeColor: 'teal' },
  extra_sauce: { label: { zh: '多酱', en: 'Extra Sauce' }, badgeColor: 'teal' },
  high_wok_hei: { label: { zh: '猛火锅气', en: 'Big Wok Hei' }, badgeColor: 'gold' },
  crispy_glaze: { label: { zh: '极致火候', en: 'Perfect Heat' }, badgeColor: 'gold' },
  extra_rich_topping: { label: { zh: '多加料', en: 'Extra Topping' }, badgeColor: 'gold' },
};

export const UI_TEXT = {
  gameTitle: { zh: '寻味小馆', en: 'Wok & Wander' },
  hud: {
    coins: { zh: '金币', en: 'Coins' },
    stars: { zh: '星星', en: 'Stars' },
    level: { zh: '第 {n} 关', en: 'Level {n}' },
    order: { zh: '订单 {i}/{total}', en: 'Order {i}/{total}' },
    step: { zh: '步骤 {i}/{total}', en: 'Step {i}/{total}' },
    mute: { zh: '静音', en: 'Mute' },
    unmute: { zh: '开启声音', en: 'Sound On' },
    language: { zh: 'EN', en: '中文' },
  },
  map: {
    title: { zh: '寻味地图', en: 'Flavor Map' },
    locked: { zh: '未解锁', en: 'Locked' },
    comingSoon: { zh: '敬请期待', en: 'Coming Soon' },
    unlockHint: { zh: '通关第 {n} 关解锁', en: 'Clear Level {n} to unlock' },
    play: { zh: '出摊', en: 'Open Stall' },
  },
  passport: {
    title: { zh: '风味护照', en: 'Flavor Passport' },
    collected: { zh: '已收集 {n}/{total}', en: 'Collected {n}/{total}' },
    bestGrade: { zh: '最佳评级', en: 'Best Grade' },
    cookedCount: { zh: '烹饪次数', en: 'Times Cooked' },
    homeTips: { zh: '在家复刻贴士', en: 'Cook It at Home' },
    lockedDish: { zh: '尚未品尝', en: 'Not Yet Tasted' },
  },
  result: {
    title: { zh: '本关结算', en: 'Level Complete' },
    failed: { zh: '再接再厉', en: 'Try Again' },
    avgScore: { zh: '平均分', en: 'Average Score' },
    earnedCoins: { zh: '获得金币', en: 'Coins Earned' },
    firstClearBonus: { zh: '首通奖励', en: 'First-Clear Bonus' },
    modifierTip: { zh: '口味达标小费', en: 'Taste Match Tip' },
    newStamp: { zh: '新印章！', en: 'New Stamp!' },
  },
  buttons: {
    start: { zh: '开始出摊', en: 'Start Cooking' },
    next: { zh: '下一关', en: 'Next Level' },
    retry: { zh: '再来一次', en: 'Retry' },
    serve: { zh: '上菜', en: 'Serve' },
    back: { zh: '返回', en: 'Back' },
    close: { zh: '关闭', en: 'Close' },
    continue: { zh: '继续', en: 'Continue' },
    addTopping: { zh: '加料！', en: 'Add More!' },
  },
} as const satisfies Record<string, LocalizedText | Record<string, LocalizedText>>;

export function t(text: LocalizedText, lang: Language): string {
  return text[lang] || text.zh;
}
