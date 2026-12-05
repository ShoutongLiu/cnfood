// apps/web/src/app/page.tsx
import { GameStage } from '@/components/stage/GameStage';

export default function HomePage() {
  return (
    <>
      <section className="sr-only" aria-label="寻味小馆游戏简介">
        <h1>寻味小馆 · Wok &amp; Wander — 中华八大地域美食国潮烹饪模拟网页游戏</h1>
        <p>
          免费在线畅玩 8 大地域章节、32 道中华经典名菜与街头小吃，体验摊煎饼、切配、猛火颠勺、焖煮油炸、按克精准调味与装盘点缀 6 大 Canvas 2D 微操，解锁双语美食典故卷轴与中华风味护照。
        </p>
        <ul>
          <li>京津胡同：煎饼果子、番茄炒蛋、老北京冰糖葫芦、北京片皮烤鸭</li>
          <li>巴蜀百味：麻婆豆腐、成都担担面、宫保鸡丁、古法红糖糍粑</li>
          <li>潇湘火辣：农家辣椒炒肉、长沙臭豆腐、桂花糖油粑粑、双色剁椒鱼头</li>
          <li>岭南早茶：干炒牛河、蜜汁叉烧煲仔饭、水晶虾饺、广式布拉肠粉</li>
          <li>江南烟雨：松鼠鳜鱼、文火东坡肉、蟹粉小笼包、桂花糯米糖藕</li>
          <li>秦陇麦香：兰州牛肉拉面、大盘鸡、油泼 Biangbiang 面、腊汁肉夹馍</li>
          <li>云贵山野：凯里酸汤鱼、汽锅鸡、云南过桥米线、现烤玫瑰鲜花饼</li>
          <li>关东热炕：老式锅包肉、小鸡炖榛蘑、街边铁板烤冷面、拔丝地瓜</li>
        </ul>
      </section>
      <GameStage />
    </>
  );
}
