// apps/web/src/app/layout.tsx
import type { Metadata, Viewport } from 'next';
import './globals.css';

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://cnfood.liuplay.com').replace(/\/$/, '');
const GOOGLE_SITE_VERIFICATION = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined;

const SITE_TITLE = '寻味小馆 · Wok & Wander — 中华美食国潮烹饪模拟网页游戏';
const SITE_DESCRIPTION =
  '《寻味小馆》(Wok & Wander) 是一款免费国潮风中华美食烹饪模拟网页小游戏。畅玩京津、川渝、湖湘、岭南粤菜、江南苏浙、秦陇西北、云贵、东北 8 大地域章节共 32 道中华经典名菜与街头小吃，体验 Canvas 2D 颠勺、切配、自由控时与按克精准调味，解锁中华风味护照与美食典故。Play a free Chinese street food and regional cuisine cooking browser game with 32 authentic dishes across 8 chapters.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: '%s | 寻味小馆 · Wok & Wander',
  },
  description: SITE_DESCRIPTION,
  applicationName: '寻味小馆 · Wok & Wander',
  keywords: [
    '寻味小馆',
    'Wok & Wander',
    '中华美食小游戏',
    '国潮烹饪游戏',
    '做饭网页游戏',
    '中国菜模拟器',
    '美食经营H5小游戏',
    '煎饼果子小游戏',
    '北京烤鸭',
    '麻婆豆腐',
    '宫保鸡丁',
    '剁椒鱼头',
    '锅包肉',
    'ASMR烹饪游戏',
    '中华风味护照',
    'Chinese cooking browser game',
    'Chinese street food game',
    'wok cooking simulator',
    'free H5 cooking game',
    'regional Chinese cuisine game',
  ],
  authors: [{ name: 'Wok & Wander Studio' }],
  creator: 'Wok & Wander Studio',
  publisher: 'Wok & Wander Studio',
  category: 'games',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  alternates: {
    canonical: '/',
    languages: {
      'zh-CN': '/',
      en: '/',
      'x-default': '/',
    },
  },
  icons: {
    icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }],
    shortcut: '/favicon.svg',
  },
  openGraph: {
    type: 'website',
    siteName: '寻味小馆 · Wok & Wander',
    url: SITE_URL,
    title: SITE_TITLE,
    description:
      '8 大地域章节、32 道中华名菜与地道小吃全关卡畅玩！亲手摊煎饼、片烤鸭、猛火颠勺、按克精准调味，点亮你的中华风味护照。Free 32-level Chinese cuisine cooking browser game.',
    locale: 'zh_CN',
    alternateLocale: ['en_US'],
    images: [
      {
        url: '/assets/photos/peking-duck.jpg',
        width: 1200,
        height: 800,
        alt: '寻味小馆 Wok & Wander — 中华八大地域美食国潮烹饪网页游戏',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: '寻味小馆 · Wok & Wander — Chinese Cuisine Cooking Browser Game',
    description:
      'Cook 32 iconic Chinese dishes & street foods across 8 regional chapters with tactile wok controls, gram-level seasoning feedback, and bilingual culinary lore.',
    images: ['/assets/photos/peking-duck.jpg'],
  },
  verification: GOOGLE_SITE_VERIFICATION
    ? {
        google: GOOGLE_SITE_VERIFICATION,
      }
    : undefined,
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#7A1C1C',
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      name: '寻味小馆 · Wok & Wander',
      alternateName: ['Wok & Wander', '寻味小馆'],
      url: `${SITE_URL}/`,
      inLanguage: ['zh-CN', 'en-US'],
    },
    {
      '@type': 'VideoGame',
      name: '寻味小馆 (Wok & Wander)',
      alternateName: 'Wok & Wander',
      url: `${SITE_URL}/`,
      image: `${SITE_URL}/assets/photos/peking-duck.jpg`,
      description: SITE_DESCRIPTION,
      genre: ['Simulation', 'Cooking', 'Casual', 'Educational'],
      applicationCategory: 'Game',
      operatingSystem: 'Web Browser (Windows, macOS, iOS, Android)',
      gamePlatform: ['Web Browser', 'Desktop', 'Mobile'],
      playMode: 'SinglePlayer',
      inLanguage: ['zh-CN', 'en-US'],
      numberOfPlayers: {
        '@type': 'QuantitativeValue',
        minValue: 1,
        maxValue: 1,
      },
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
      },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <head>
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1548401488337861"
          crossOrigin="anonymous"
        />
      </head>
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
