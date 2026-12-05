# 《寻味小馆 / Wok & Wander》

一款国潮风 **中华八大地域美食烹饪模拟网页游戏**（基于 Next.js App Router 静态导出，支持 Cloudflare Workers Static Assets / Pages 零服务端全球发布，预留 NestJS 云服务扩展架构）。

驾驶你的中华美食餐车走遍大江南北——从京津胡同、巴蜀夜市、潇湘星城、岭南骑楼、江南水巷、秦陇麦香，一路到云贵山野与关东热炕——亲手烹制 **8 大地域章节、32 道中华经典名菜与街头小吃**，在真实食材微操、自由控时与按克精准调味中点亮属于你的「中华风味护照」。

---

## 核心特性

- **8 大地域章节 · 32 道名菜与小吃（全 32 关自由畅玩）**：
  - **Ch.1 京津胡同**：煎饼果子、番茄炒蛋、老北京冰糖葫芦、北京片皮烤鸭
  - **Ch.2 巴蜀百味**：麻婆豆腐、成都担担面、宫保鸡丁、古法红糖糍粑
  - **Ch.3 潇湘火辣**：农家辣椒炒肉、长沙臭豆腐、桂花糖油粑粑、双色剁椒鱼头
  - **Ch.4 岭南早茶**：干炒牛河、蜜汁叉烧煲仔饭、水晶虾饺、广式布拉肠粉
  - **Ch.5 江南烟雨**：松鼠鳜鱼、文火东坡肉、蟹粉小笼包、桂花糯米糖藕
  - **Ch.6 秦陇麦香**：兰州牛肉拉面、大盘鸡、油泼 Biangbiang 面、腊汁肉夹馍
  - **Ch.7 云贵山野**：凯里酸汤鱼、汽锅鸡、云南过桥米线、现烤玫瑰鲜花饼
  - **Ch.8 关东热炕**：老式锅包肉、小鸡炖榛蘑、街边铁板烤冷面、拔丝地瓜
- **6 大参数化 Canvas 2D 真实食材微操**：画圈摊面（`SpreadGame`）、切配打蛋与片鸭（`ChopGame`）、猛火颠勺与轻推防碎（`StirFryGame`）、熬糖焖煮与油炸清蒸（`SteamSimmerGame`）、按克（g）精准投料调味（`SeasonGame`）、薄脆折叠与泼油装盘（`GarnishGame`）。
- **自由控时与专业厨艺反馈**：支持玩家自主把控火候时间与调味克重，结算阶段自动对比标准参考值并给出针对性改进建议，附带 S/A/B 国潮盖章与 F 级「暗黑料理」免费重做分支。
- **双轨国潮视觉与文化沉浸**：内置 **32 张真实菜品实拍图 + 46 张国潮矢量插画**、制作中中英双语典故卷轴、8 章分页「中华风味护照」及 3 步家庭复刻贴士。
- **Web Audio ASMR 音效与中英无刷新切换**：原生 Web Audio API 实时合成烟火滋啦声与五声音阶反馈，支持右上角 `中 / EN` 实时切换与本地存档自动持久化。
- **SEO 与静态化开箱即用**：内置 `robots.txt`、`sitemap.xml`、JSON-LD `VideoGame` 结构化数据、Open Graph / Twitter Card 及 Cloudflare 缓存与安全响应头（`_headers`）。

---

## Monorepo 目录结构

采用 `pnpm workspace` 模块化架构：

```text
wok-and-wander/
├── packages/
│   └── game-core/          # @repo/game-core — 零 UI 依赖的领域模型、8 章 32 菜谱/关卡数据、评分与进度引擎
├── apps/
│   ├── web/                # web — Next.js 15 (App Router 静态导出) + React 19 + Tailwind CSS v4 + Zustand 前端应用
│   └── api/                # @repo/api — 预留 NestJS 后端契约包（消费 @repo/game-core）
├── docs/                   # 策划与技术设计规范
├── .github/workflows/      # GitHub Actions CI（类型检查、单元测试、静态构建与可选 Cloudflare 自动部署）
├── wrangler.toml           # Cloudflare Workers Static Assets 部署配置
└── DEPLOY.md               # GitHub + Cloudflare 自动部署指南
```

---

## 技术栈

- **前端框架**：Next.js 15（App Router + `output: 'export'`）、React 19、TypeScript 5、Tailwind CSS v4
- **交互与状态**：HTML5 Canvas 2D、Web Audio API、Zustand 5、Lucide React
- **领域与校验**：Zod、Vitest 3（全仓 24 项单元测试覆盖核心引擎、数据完整性、音频与本地存储）
- **后端预留**：NestJS 契约包（`apps/api`）

---

## 快速开始

### 环境要求

- Node.js `>= 20`（推荐 `22`）
- pnpm `>= 10`

### 安装依赖与本地运行

```bash
# 1. 安装全仓依赖
pnpm install

# 2. 启动前端开发服务器（默认 http://localhost:3000）
pnpm dev
```

### 常用工程命令

```bash
# 全仓 TypeScript 静态类型检查
pnpm typecheck

# 全仓单元测试（packages/game-core + apps/web + apps/api）
pnpm test

# 生产静态导出构建（产物输出至 apps/web/out）
pnpm --filter web build
```

---

## 部署到 Cloudflare

项目已内置 `wrangler.toml`、`_headers`、`robots.txt`、`sitemap.xml` 与 GitHub Actions CI 工作流，推送到 `main` 分支即可自动构建并全球发布。详细步骤与环境变量说明请参阅 [DEPLOY.md](./DEPLOY.md)。
