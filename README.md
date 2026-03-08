# 最后的人类公司（H5 Demo）

## 发布信息（2026-03-08）

- 本地目录：`/Users/levy/.openclaw/workspace/projects/agi-human-company-demo`
- 仓库地址：待创建并推送（预期 `https://github.com/levy0834/agi-human-company-demo`）
- Pages 地址：待 GitHub Actions 首次部署后可访问（预期 `https://levy0834.github.io/agi-human-company-demo/`）
- 本地运行：
  - `cd /Users/levy/.openclaw/workspace/projects/agi-human-company-demo`
  - `python3 -m http.server 4173`
  - 打开 `http://localhost:4173`

当前仓库已改为**零外部依赖可运行**的静态 H5 版本：
- 直接使用浏览器 ES module（`.js`）
- 不依赖 `npm install`、`vite`、`tsc` 才能预览
- 继续保留 `core / content / platform / ui` 分层，方便后续迁移微信小游戏

## 当前可玩闭环

- 新开局 / 重开
- 4 资源：`现金`、`算力`、`士气`、`人味`
- 12 季度推进（满足多季度）
- 每季度流程：`项目选择 -> 事件 -> 结算 -> 成长`
- 失败条件：任一资源 `<= 0`
- 结局判定：多结局 + 分数
- 季度日志回顾
- 本地存档（浏览器 localStorage）

## 内容样本（>=20）

- 项目卡：12
- 事件卡：10
- 成长卡：8
- 合计：30

## 目录与分层

- `src/core`：纯逻辑（状态机、结算、随机、结局）
- `src/content`：静态内容数据（项目/事件/成长）
- `src/platform`：平台能力封装（browser 实现 + wechat 占位）
- `src/ui`：DOM 渲染与交互

当前运行入口：
- `index.html` -> `./src/main.js`（静态可直跑）

保留文件：
- 仓库中仍保留原 `TypeScript` 文件（`.ts`）作为恢复 Vite/TS 方案的参考底稿。

## 零依赖运行（推荐）

方式 A（最稳妥，推荐）：

```bash
cd /Users/levy/.openclaw/workspace/projects/agi-human-company-demo
python3 -m http.server 4173
```

然后打开：
- `http://localhost:4173`

方式 B（视浏览器策略）：
- 直接双击 `index.html` 打开。
- 若浏览器拦截本地模块加载，请改用方式 A。

## 恢复 npm 网络后的两条路线

路线 1：继续保持静态方案（推荐用于快速迭代）
- 继续维护 `.js` 入口链路。
- 发布时直接走静态托管，不做构建。

路线 2：重新接回 Vite + TypeScript
1. 恢复可联网环境后执行：
   - `npm install`
2. 将 `index.html` 入口改回：
   - `<script type="module" src="/src/main.ts"></script>`
3. 再执行：
   - `npm run dev`
   - `npm run build`

建议：二选一作为长期主线，避免 `.ts` 与 `.js` 双维护产生漂移。

## 微信小游戏迁移复用建议

可直接复用：
- `src/core`（规则与状态流）
- `src/content`（内容卡池）
- `src/platform` 的抽象边界（继续扩展 `wechat` 适配）

需要替换/重写：
- `src/ui`（当前是 DOM UI，微信侧需改为小游戏渲染层与事件接入）

迁移顺序建议：
1. 在 `src/platform/wechat.*` 接入真实存档、时间、环境 API。
2. 保持 `core` API 不变，先打通“新开局 -> 季度推进 -> 结局”最小环。
3. 最后替换 UI 展示层，避免规则与渲染同时变动。

## 最短上线步骤（GitHub 不可用时）

若 `gh` token 或本地 `.git/index.lock` 仍受限，不要阻塞：

1. 直接把仓库目录作为静态站点部署到任意支持静态文件的平台。
2. 站点入口就是 `index.html`，无需构建产物。
3. 确保平台保留 `src/` 目录结构即可运行。

当 GitHub 恢复可用后，再补做仓库推送与 Pages 配置。
