// packages/game-core/src/data/customers.ts
import type { CustomerArchetype, CustomerArchetypeId } from '../schemas/level.schema';

export const CUSTOMERS: Record<CustomerArchetypeId, CustomerArchetype> = {
  grandpa_zhang: {
    id: 'grandpa_zhang',
    name: { zh: '张大爷', en: 'Grandpa Zhang', pinyin: 'Zhāng Dàye' },
    title: { zh: '胡同遛鸟老炮儿', en: 'Hutong Bird-Walking Veteran' },
    avatarAsset: '/assets/customers/grandpa-zhang.svg',
    reactions: {
      S: { zh: '嘿，这味儿正！比我家老伴儿做的还地道，给你点个赞！', en: 'Now THAT is the real deal! Better than my late wife\'s — a thumbs up from me!' },
      A: { zh: '不赖不赖，有那么点意思，明儿我还来。', en: 'Not bad at all, kid. I\'ll be back tomorrow.' },
      B: { zh: '凑合吃吧，火候还得再练练。', en: 'Edible. Your heat control needs more practice.' },
      F: { zh: '哎哟喂，这玩意儿能入口吗？重做重做！', en: 'Aiyo, who could eat this? Make it again!' },
    },
  },
  backpacker_leo: {
    id: 'backpacker_leo',
    name: { zh: '背包客里奥', en: 'Leo the Backpacker', pinyin: 'Lǐ\'ào' },
    title: { zh: '好奇心爆棚的外国食客', en: 'Wide-Eyed Foreign Foodie' },
    avatarAsset: '/assets/customers/backpacker-leo.svg',
    reactions: {
      S: { zh: '太不可思议了！这是我在中国吃过最棒的一口！', en: 'Unbelievable! This is the best bite I\'ve had in China!' },
      A: { zh: '哇哦，真好吃！我要拍照发给我妈。', en: 'Wow, delicious! I\'m sending a photo to my mom.' },
      B: { zh: '嗯……还行，不过我听说能更好吃？', en: 'Hmm... okay, but I heard it could be even better?' },
      F: { zh: '呃，这个……是挑战勇气的菜吗？', en: 'Uh... is this some kind of courage challenge?' },
    },
  },
  student_xiaoman: {
    id: 'student_xiaoman',
    name: { zh: '小满', en: 'Xiaoman', pinyin: 'Xiǎomǎn' },
    title: { zh: '元气满满的大学生', en: 'Bubbly College Student' },
    avatarAsset: '/assets/customers/student-xiaoman.svg',
    reactions: {
      S: { zh: '绝绝子！这味道直接封神，必须五星好评！', en: 'Absolutely god-tier! Five stars, no questions asked!' },
      A: { zh: '好吃好吃，下课我还要带室友来！', en: 'So yummy! I\'m bringing my roommates after class!' },
      B: { zh: '还可以啦，就是差点意思。', en: 'It\'s fine, just missing a little something.' },
      F: { zh: '呜呜，我的饭卡……这顿算我倒霉了。', en: 'Waaah, my meal card... that one\'s on me.' },
    },
  },
  spicy_duoduo: {
    id: 'spicy_duoduo',
    name: { zh: '辣妹子朵朵', en: 'Spicy Duoduo', pinyin: 'Duǒduo' },
    title: { zh: '无辣不欢川渝妹子', en: 'Chongqing Chili Queen' },
    avatarAsset: '/assets/customers/spicy-duoduo.svg',
    reactions: {
      S: { zh: '安逸得板！这麻辣够味，巴适惨了！', en: 'Ah-yi! The numbing heat is perfect — totally blissful!' },
      A: { zh: '要得要得，辣得过瘾，再来一碗米饭！', en: 'Great stuff! Fiery and satisfying — another bowl of rice!' },
      B: { zh: '有点温吞哦，辣椒不要客气嘛。', en: 'A bit tame. Don\'t be shy with the chilies!' },
      F: { zh: '你这个……辣都没辣明白，重来！', en: 'This isn\'t even properly spicy. Do it over!' },
    },
  },
  foodie_xiang: {
    id: 'foodie_xiang',
    name: { zh: '湘哥', en: 'Brother Xiang', pinyin: 'Xiāng gē' },
    title: { zh: '长沙夜宵老饕', en: 'Changsha Midnight Gourmand' },
    avatarAsset: '/assets/customers/foodie-xiang.svg',
    reactions: {
      S: { zh: '霸蛮！这个味道，我吃了二十年夜宵都服气！', en: 'Baman! After twenty years of midnight eats, I bow to this flavor!' },
      A: { zh: '蛮好吃咧，够辣够香，下饭！', en: 'Pretty tasty! Spicy, fragrant, great with rice!' },
      B: { zh: '一般般咯，辣味还没出来嘞。', en: 'So-so. The heat hasn\'t really kicked in.' },
      F: { zh: '这个不行咧，莫搞我，重做！', en: 'No good. Don\'t mess with me — redo it!' },
    },
  },
  vlogger_jay: {
    id: 'vlogger_jay',
    name: { zh: '探店博主阿杰', en: 'Vlogger Jay', pinyin: 'Ā Jié' },
    title: { zh: '百万粉丝美食博主', en: 'Million-Follower Food Vlogger' },
    avatarAsset: '/assets/customers/vlogger-jay.svg',
    reactions: {
      S: { zh: '家人们谁懂啊！这口直接封神，视频必爆！', en: 'Guys, you HAVE to try this! Instant viral video!' },
      A: { zh: '味道在线，镜头感也在线，给你点赞！', en: 'Great taste and great camera presence. Liked and subscribed!' },
      B: { zh: '中规中矩，剪辑的时候我得加点滤镜。', en: 'Decent. I\'ll need a filter in the edit.' },
      F: { zh: '这条……我还是别发了吧。', en: 'Yeah... I\'m not posting this one.' },
    },
  },
};
