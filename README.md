# 一磅AI / 1Pound AI

Build in public 个人站。多页静态导出，部署到 GitHub Pages。

## 开发

```bash
npm install
npm run dev
```

打开 [http://localhost:3000](http://localhost:3000)。

## 构建

```bash
npm run build
```

产物在 `out/`。GitHub Actions 会在 push 到 `main`/`master` 时自动部署。

### 本地模拟 GitHub Pages 子路径

```bash
GITHUB_ACTIONS=true GITHUB_REPOSITORY=yipeng-git/personal-page npm run build
```

## 内容

文案与列表在 `content/`：

- `site.ts` — 品牌、导航、CTA、社交链接
- `works.ts` — 作品
- `now.ts` / `logs.ts` — 过程
- `lab.ts` — 实验

规划见 `PLAN.md`，设计见 `DESIGN.md`。
