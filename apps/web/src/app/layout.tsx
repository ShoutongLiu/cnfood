// apps/web/src/app/layout.tsx
import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '寻味小馆 · Wok & Wander | 中华美食国潮网页小游戏',
  description:
    '一屏烟火气！在胡同、宽窄巷子与星城夜市亲手烹制12道中国经典名菜与街头小吃，点亮你的中华风味护照。',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body className="antialiased">{children}</body>
    </html>
  );
}
