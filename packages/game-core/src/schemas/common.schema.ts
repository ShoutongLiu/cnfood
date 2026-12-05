// packages/game-core/src/schemas/common.schema.ts
import { z } from 'zod';

export const LanguageSchema = z.enum(['zh', 'en']);
export type Language = z.infer<typeof LanguageSchema>;

export const LocalizedTextSchema = z.object({
  zh: z.string(),
  en: z.string(),
  pinyin: z.string().optional(),
});
export type LocalizedText = z.infer<typeof LocalizedTextSchema>;

export const ChapterIdSchema = z.enum([
  'ch1_beijing',
  'ch2_sichuan',
  'ch3_hunan',
  'ch4_canton',
  'ch5_jiangnan',
  'ch6_northwest',
  'ch7_yungui',
  'ch8_northeast',
]);
export type ChapterId = z.infer<typeof ChapterIdSchema>;

export const PlayableRecipeIdSchema = z.enum([
  'jianbing',
  'tomato_egg',
  'tanghulu',
  'peking_duck',
  'mapo_tofu',
  'dandan_noodles',
  'kung_pao_chicken',
  'brown_sugar_ciba',
  'chili_pork_stir_fry',
  'stinky_tofu',
  'tangyou_baba',
  'chopped_chili_fish_head',
  'har_gow',
  'beef_ho_fun',
  'rice_noodle_roll',
  'char_siu_claypot',
  'crab_xiaolongbao',
  'dongpo_pork',
  'osmanthus_lotus_root',
  'squirrel_mandarin_fish',
  'roujiamo',
  'lanzhou_beef_noodles',
  'biangbiang_noodles',
  'big_plate_chicken',
  'crossing_bridge_noodles',
  'kaili_sour_soup_fish',
  'rose_flower_cake',
  'steam_pot_chicken',
  'grilled_cold_noodles',
  'guobaorou',
  'candied_sweet_potato',
  'chicken_mushroom_stew',
]);
export type PlayableRecipeId = z.infer<typeof PlayableRecipeIdSchema>;

export const CondimentIdSchema = z.enum([
  'sweet_bean_sauce',
  'chili_oil',
  'scallion_cilantro',
  'cucumber_julienne',
  'salt',
  'sugar',
  'pixian_douban',
  'sichuan_peppercorn',
  'sesame_paste',
  'black_vinegar',
  'soy_sauce',
  'fermented_black_bean',
  'garlic_mash',
  'red_chopped_chili',
  'yellow_chili',
]);
export type CondimentId = z.infer<typeof CondimentIdSchema>;

export const OrderModifierSchema = z.enum([
  'no_spicy',
  'mild_spicy',
  'extra_spicy',
  'extra_numbing',
  'extra_scallion',
  'sweet_tooth',
  'savory_lover',
  'extra_vinegar',
  'extra_sauce',
  'high_wok_hei',
  'crispy_glaze',
  'extra_rich_topping',
]);
export type OrderModifier = z.infer<typeof OrderModifierSchema>;
