# 《寻味小馆 / Wok & Wander》GitHub + Cloudflare 自动部署指南

本仓库已内置完整的 Next.js 静态导出（`output: 'export'`）、Cloudflare Workers Static Assets / Pages 缓存头与 GitHub Actions CI 校验配置，支持 **Push 到 `main` 分支即自动构建与全球发布**。

---

## 一、 推送代码到 GitHub

1. 在 GitHub 新建一个仓库（例如 `wok-and-wander`）。
2. 在项目根目录执行：

```bash
git remote add origin https://github.com/<你的用户名>/wok-and-wander.git
git push -u origin main
```

推送后，`.github/workflows/ci-deploy-pages.yml` 会自动触发，校验全仓 TypeScript 类型检查、单元测试与 Next.js 静态生产构建（产物输出至 `apps/web/out`）。

---

## 二、 在 Cloudflare 绑定 GitHub 自动部署（推荐原生集成）

1. 登录 [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages** → **Create** → **Import a repository / Connect to Git**。
2. 选择你的 GitHub 仓库 `wok-and-wander`，按以下参数填写：

| 配置项 | 填写值 |
| :--- | :--- |
| **Build command（构建命令）** | `pnpm --filter web build` |
| **Deploy command（部署命令，Workers 模式下保持默认）** | `npx wrangler deploy` |
| **Root directory（根目录）** | 留空（保持仓库根目录，根目录 `wrangler.toml` 已配置 `[assets] directory = "apps/web/out"`） |

> 如果你选择的是旧版 **Pages** 标签页（无 Deploy command 项），将 **Build output directory** 填写为 `apps/web/out` 即可。

3. 在 **Environment variables（环境变量）** 中添加：
   - `NODE_VERSION` = `22`
   - （可选，自定义正式域名时配置，用于 canonical / OG / JSON-LD）`NEXT_PUBLIC_SITE_URL` = `https://你的域名`
   - （可选，Google Search Console 站长验证）`NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` = `<你的验证码>`
4. 点击 **Save and Deploy**。此后每次向 `main` 推送代码，Cloudflare 都会自动重新构建并全球发布；向 PR 提交代码还会自动生成预览链接。

---

## 三、 可选：改用 GitHub Actions 主动推送部署

如果你更希望由 GitHub Actions 在测试全部通过后再触发部署（而不是由 Cloudflare 自动拉取），只需在 GitHub 仓库 **Settings → Secrets and variables → Actions** 中添加 2 个 Secret：
- `CLOUDFLARE_API_TOKEN`（需含 `Cloudflare Pages: Edit` 权限）
- `CLOUDFLARE_ACCOUNT_ID`

配置完成后，`.github/workflows/ci-deploy-pages.yml` 的最后一步会自动执行 `wrangler pages deploy apps/web/out --project-name=wok-and-wander --branch=main`。

---

## 四、 本地验证构建产物

```bash
pnpm install
pnpm -r typecheck
pnpm -r test
pnpm --filter web build
```

构建完成后，静态站点产物位于 `apps/web/out`（包含 `index.html`、`_next/static/*`、`assets/*` 与 `_headers`）。
